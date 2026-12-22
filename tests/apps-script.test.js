// Google side (apps-script/Code.gs), run in Node with fake Google services.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SOURCE = fs.readFileSync(path.join(__dirname, '..', 'apps-script', 'Code.gs'), 'utf8');

/* in-memory sheet: rows[0] is the header, like a real sheet. Like Sheets, a leading ' marks text and is not stored. */
function fakeSheet() {
  const rows = [];
  const store = (v) => (typeof v === 'string' && v.startsWith("'") ? v.slice(1) : v);
  return {
    rows,
    getLastRow: () => rows.length,
    appendRow: (r) => rows.push(r.map(store)),
    getRange: (row, col, nr = 1, nc = 1) => ({
      getValues: () => rows.slice(row - 1, row - 1 + nr).map((r) => r.slice(col - 1, col - 1 + nc)),
      setValues: (vals) => vals.forEach((v, i) => v.forEach((x, j) => { rows[row - 1 + i][col - 1 + j] = store(x); }))
    })
  };
}

function makeScript(opts = {}) {
  const mails = [];
  const cache = new Map();
  const sheet = fakeSheet();
  const ctx = {
    console: { error: () => {} },
    MailApp: {
      sendEmail: (m) => { if (opts.mailFails) throw new Error('quota'); mails.push(m); },
      getRemainingDailyQuota: () => 100
    },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => sheet, insertSheet: () => sheet }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k === 'RSVP_TO' ? opts.to || null : null) }) },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'owner@gmail.com' }) },
    CacheService: { getScriptCache: () => ({ get: (k) => cache.get(k) || null, put: (k, v) => cache.set(k, v) }) },
    LockService: { getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }) },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (s) => ({ body: s, setMimeType() { return this; } })
    }
  };
  vm.createContext(ctx);
  vm.runInContext(SOURCE, ctx);
  const post = (data) => JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(data) } }).body);
  return { ctx, post, mails, rows: sheet.rows };
}

const SARA = { answer: 'yes', name: 'Sara Haddad', phone: '+225 07 07 12 34 56', companions: 'Omar Haddad', message: 'Mabrouk !', lang: 'fr', botcheck: false };
const plain = (o) => JSON.parse(JSON.stringify(o));   // objects from the vm context compared as plain data
const C = { answer: 1, name: 2, phone: 3, companions: 4, modified: 7, check: 8 };   // 0-based columns

test('a first reply adds a row, then is e-mailed', () => {
  const s = makeScript();
  assert.deepEqual(s.post(SARA), { ok: true, updated: false });
  assert.equal(s.rows.length, 2);
  assert.deepEqual(plain(s.rows[0]), ['Reçue le', 'Réponse', 'Invité(e)', 'Téléphone', 'Accompagnant(s)', 'Message', 'Langue', 'Modifiée le', 'À vérifier']);
  assert.deepEqual(plain(s.rows[1].slice(1)), ['Oui', 'Sara Haddad', '+225 07 07 12 34 56', 'Omar Haddad', 'Mabrouk !', 'Français', '', '']);
  assert.equal(s.mails[0].to, 'owner@gmail.com');
  assert.equal(s.mails[0].subject, 'Réponse invitation : OUI – Sara Haddad');
  assert.match(s.mails[0].body, /Téléphone : \+225 07 07 12 34 56/);
});

test('same number, written differently: the same row is updated, never duplicated', () => {
  const s = makeScript();
  s.post(SARA);
  const firstDate = s.rows[1][0];
  assert.deepEqual(s.post({ ...SARA, phone: '0707123456', answer: 'no' }), { ok: true, updated: true });
  assert.deepEqual(s.post({ ...SARA, phone: '00225 0707 123 456', answer: 'yes' }), { ok: true, updated: true });
  assert.equal(s.rows.length, 2);
  assert.equal(s.rows[1][0], firstDate);
  assert.ok(s.rows[1][C.modified]);
  assert.equal(s.mails[1].subject, 'Réponse invitation : NON – Sara Haddad (modification)');
  assert.match(s.mails[1].body, /remplace la précédente de ce numéro/);
});

test('Lebanese local and international formats are the same number', () => {
  const s = makeScript();
  s.post({ ...SARA, phone: '03 123 456' });
  assert.equal(s.post({ ...SARA, phone: '+961 3 123 456' }).updated, true);
  assert.equal(s.rows.length, 2);
});

test('homonyms (same name, different numbers) get two rows, flagged, nothing overwritten', () => {
  const s = makeScript();
  s.post({ ...SARA, name: 'Ali Koteich', companions: '' });
  s.post({ ...SARA, name: 'ali  KOTEICH', phone: '+961 70 123 456', companions: '' });
  assert.equal(s.rows.length, 3);
  assert.equal(s.rows[1][C.answer], 'Oui');
  assert.match(s.rows[2][C.check], /Même nom que la ligne 2/);
  assert.match(s.mails[1].body, /À vérifier : Même nom que la ligne 2/);
});

test('a guest already listed as companion by someone else is flagged (double counting)', () => {
  const s = makeScript();
  s.post(SARA);                                                       // Sara comes with Omar Haddad
  s.post({ ...SARA, name: 'Omar Haddad', phone: '+225 05 55 66 77 88', companions: '' });
  assert.match(s.rows[2][C.check], /Déjà cité\(e\) comme accompagnant\(e\) ligne 2/);
});

test('a companion who already replied himself is flagged', () => {
  const s = makeScript();
  s.post({ ...SARA, name: 'Omar Haddad', companions: '' });
  s.post({ ...SARA, phone: '+225 05 55 66 77 88', companions: 'Omar Haddad' });
  assert.match(s.rows[2][C.check], /Son accompagnant\(e\) « Omar Haddad » a déjà répondu ligne 2/);
});

test('different guests with different numbers: two clean rows', () => {
  const s = makeScript();
  s.post(SARA);
  s.post({ ...SARA, name: 'Karim Khalil', phone: '+961 3 999 888', companions: '' });
  assert.equal(s.rows.length, 3);
  assert.equal(s.rows[2][C.check], '');
});

test('RSVP_TO overrides the recipient; Arabic page is reported', () => {
  const s = makeScript({ to: 'maries@example.com' });
  s.post({ ...SARA, lang: 'ar' });
  assert.equal(s.mails[0].to, 'maries@example.com');
  assert.match(s.mails[0].body, /Langue de la page : Arabe/);
});

test('an invalid reply is refused and nothing is stored or sent', () => {
  const s = makeScript();
  assert.deepEqual(s.post({ answer: 'maybe', name: '' }), { ok: false, error: 'invalid', fields: ['answer', 'name', 'phone'] });
  assert.deepEqual(s.post({ ...SARA, phone: '12 34' }), { ok: false, error: 'invalid', fields: ['phone'] });
  assert.equal(s.rows.length + s.mails.length, 0);
});

test('a robot (honeypot ticked) gets ok but nothing happens', () => {
  const s = makeScript();
  assert.deepEqual(s.post({ ...SARA, botcheck: true }), { ok: true });
  assert.equal(s.rows.length + s.mails.length, 0);
});

test('a broken body answers a clean error', () => {
  const s = makeScript();
  assert.deepEqual(JSON.parse(s.ctx.doPost({ postData: { contents: '{not json' } }).body), { ok: false, error: 'server' });
});

test('cells that look like formulas are neutralised (the leading quote is sent to Sheets)', () => {
  const s = makeScript();
  let sent;
  const sheet = s.ctx.SpreadsheetApp.getActiveSpreadsheet().getSheetByName();
  const orig = sheet.appendRow;
  sheet.appendRow = (r) => { if (s.rows.length) sent = r; orig(r); };
  s.post({ ...SARA, name: '=HYPERLINK("http://x")', message: '+33 6 00' });
  assert.equal(sent[C.name], '\'=HYPERLINK("http://x")');
  assert.equal(sent[C.phone], "'+225 07 07 12 34 56");
  assert.equal(sent[5], "'+33 6 00");
});

test('if the mail quota is reached, the reply is still saved and the guest gets ok', () => {
  const s = makeScript({ mailFails: true });
  assert.equal(s.post(SARA).ok, true);
  assert.equal(s.rows.length, 2);
});

test('more than 60 replies in an hour are refused', () => {
  const s = makeScript();
  for (let i = 0; i < 60; i++) assert.equal(s.post(SARA).ok, true);
  assert.deepEqual(s.post(SARA), { ok: false, error: 'rate_limited' });
});
