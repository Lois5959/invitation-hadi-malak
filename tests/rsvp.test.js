// Page side of the reply form. Run with: npm test   (Node 20+, no dependency)
const test = require('node:test');
const assert = require('node:assert/strict');
const RSVP = require('../js/rsvp.js');

const URL_OK = 'https://script.google.com/macros/s/AKfycbx_TEST-123/exec';
const OK = { answer: 'yes', name: 'Sara', phone: '+225 07 07 12 34 56' };

test('validate: a reply needs an answer, a name and a phone number', () => {
  assert.deepEqual(RSVP.validate(OK), []);
  assert.deepEqual(RSVP.validate({ ...OK, answer: 'no', name: '  Karim ' }), []);
  assert.deepEqual(RSVP.validate({ ...OK, answer: undefined }), ['answer']);
  assert.deepEqual(RSVP.validate({ ...OK, answer: 'maybe' }), ['answer']);
  assert.deepEqual(RSVP.validate({ ...OK, name: '   ' }), ['name']);
  assert.deepEqual(RSVP.validate({ ...OK, phone: '' }), ['phone']);
  assert.deepEqual(RSVP.validate({ ...OK, phone: '12 34' }), ['phone']);          // too short
  assert.deepEqual(RSVP.validate({ ...OK, phone: '1'.repeat(16) }), ['phone']);   // too long
  assert.deepEqual(RSVP.validate(null), ['answer', 'name', 'phone']);
});

test('validate: Ivorian, Lebanese and French formats are accepted', () => {
  for (const phone of ['0707123456', '+961 3 123 456', '03 123 456', '06 12 34 56 78', '00225 07 07 12 34 56']) {
    assert.deepEqual(RSVP.validate({ ...OK, phone }), [], phone);
  }
});

test('buildPayload: yes keeps companions, text and phone are tidied', () => {
  const p = RSVP.buildPayload({ answer: 'yes', name: ' Sara  Haddad ', phone: ' +225  07-07 12.34.56 ', companions: 'Omar', message: 'Félicitations !', lang: 'fr' });
  assert.deepEqual(p, { answer: 'yes', name: 'Sara Haddad', phone: '+225 07 07 12 34 56', companions: 'Omar', message: 'Félicitations !', lang: 'fr', botcheck: false });
});

test('buildPayload: no drops companions, Arabic page is kept', () => {
  const p = RSVP.buildPayload({ answer: 'no', name: 'كريم', phone: '03123456', companions: 'ignored', lang: 'ar' });
  assert.equal(p.companions, '');
  assert.equal(p.lang, 'ar');
});

test('buildPayload: long inputs are capped, message keeps line breaks', () => {
  const p = RSVP.buildPayload({ ...OK, name: 'x'.repeat(500), message: 'a\r\n\r\n\r\n\r\nb'.padEnd(5000, 'c') });
  assert.equal(p.name.length, RSVP.LIMITS.name);
  assert.equal(p.message.length, RSVP.LIMITS.message);
  assert.ok(p.message.startsWith('a\n\nb'));
});

test('isEndpoint: only an Apps Script web app URL is accepted', () => {
  assert.equal(RSVP.isEndpoint(URL_OK), true);
  assert.equal(RSVP.isEndpoint('https://evil.example/exec'), false);
  assert.equal(RSVP.isEndpoint('http://script.google.com/macros/s/abc/exec'), false);
  assert.equal(RSVP.isEndpoint(''), false);
});

test('send: posts text/plain JSON and resolves when the script answers ok', async () => {
  let call;
  const fakeFetch = async (url, init) => { call = { url, init }; return { ok: true, status: 200, json: async () => ({ ok: true, updated: false }) }; };
  const out = await RSVP.send({ a: 1 }, URL_OK, { fetch: fakeFetch });
  assert.equal(out.ok, true);
  assert.equal(call.url, URL_OK);
  assert.equal(call.init.method, 'POST');
  assert.match(call.init.headers['Content-Type'], /^text\/plain/);
  assert.deepEqual(JSON.parse(call.init.body), { a: 1 });
});

test('send: rejects with the script error', async () => {
  const fakeFetch = async () => ({ ok: true, status: 200, json: async () => ({ ok: false, error: 'rate_limited' }) });
  await assert.rejects(RSVP.send({}, URL_OK, { fetch: fakeFetch }), /rate_limited/);
});

test('send: rejects on HTTP error and on network error', async () => {
  await assert.rejects(RSVP.send({}, URL_OK, { fetch: async () => ({ ok: false, status: 500, json: async () => { throw new Error('html'); } }) }), /HTTP 500/);
  await assert.rejects(RSVP.send({}, URL_OK, { fetch: async () => { throw new TypeError('Failed to fetch'); } }), /Failed to fetch/);
});

test('send: refuses an endpoint that is not an Apps Script web app', async () => {
  await assert.rejects(RSVP.send({}, 'https://example.com/x', { fetch: async () => ({}) }), /invalid endpoint/);
});

test('Arabic-Indic digits typed in the Arabic version are accepted and sent as 0-9', () => {
  assert.deepEqual(RSVP.validate({ ...OK, phone: '+٢٢٥ ٠٧ ٠٧ ١٢ ٣٤ ٥٦' }), []);
  assert.deepEqual(RSVP.validate({ ...OK, phone: '۰۷۰۷۱۲۳۴۵۶' }), []);   // Persian digits
  assert.equal(RSVP.buildPayload({ ...OK, phone: '+٢٢٥ ٠٧ ٠٧ ١٢ ٣٤ ٥٦' }).phone, '+225 07 07 12 34 56');
});
