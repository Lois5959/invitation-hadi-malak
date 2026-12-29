/*
 * Reply form → Google Apps Script web app (apps-script/Code.gs) → Google Sheet + e-mail.
 * The guest's phone number identifies the reply: one line per number in the sheet.
 * Pure functions (validate, buildPayload) are unit-tested in tests/rsvp.test.js.
 * Works in the browser (window.RSVP) and in Node (module.exports) for the tests.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.RSVP = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const LIMITS = { name: 120, phone: 25, companions: 300, message: 2000 };
  const ENDPOINT_RE = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;

  function line(value, max) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
  }
  function text(value, max) {
    return String(value == null ? '' : value).replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
  }
  /* Arabic-Indic (٠-٩) and Persian (۰-۹) digits, as typed on an Arabic keyboard, become 0-9 */
  function latinDigits(p) {
    return String(p == null ? '' : p).replace(/[\u0660-\u0669\u06F0-\u06F9]/g, c => String((c.charCodeAt(0) & 0xF) % 10));
  }
  function phoneDigits(p) {
    return latinDigits(p).replace(/\D/g, '');
  }
  /* keeps what people type (+, spaces, digits), drops anything else */
  function cleanPhone(p) {
    return line(latinDigits(p).replace(/[^\d+ ]/g, ' '), LIMITS.phone);
  }

  /* returns the list of invalid fields: [] when the reply can be sent */
  function validate(d) {
    const errors = [];
    if (!d || (d.answer !== 'yes' && d.answer !== 'no')) errors.push('answer');
    if (!d || !line(d.name, LIMITS.name)) errors.push('name');
    const n = phoneDigits(d && d.phone).length;
    if (n < 8 || n > 15) errors.push('phone');
    return errors;
  }

  /* what the page sends; the Apps Script checks it again and formats the e-mail */
  function buildPayload(d) {
    const yes = d.answer === 'yes';
    return {
      answer: yes ? 'yes' : 'no',
      name: line(d.name, LIMITS.name),
      phone: cleanPhone(d.phone),
      companions: yes ? line(d.companions, LIMITS.companions) : '',
      message: text(d.message, LIMITS.message),
      lang: d.lang === 'ar' ? 'ar' : 'fr',
      botcheck: false
    };
  }

  function isEndpoint(url) {
    return ENDPOINT_RE.test(String(url || ''));
  }

  /*
   * POST as text/plain: no CORS preflight, which Apps Script does not answer.
   * Resolves with the JSON answer, rejects with an Error.
   */
  async function send(payload, endpoint, opts) {
    const o = opts || {};
    if (!isEndpoint(endpoint)) throw new Error('invalid endpoint');
    const doFetch = o.fetch || (typeof fetch !== 'undefined' ? fetch : null);
    if (!doFetch) throw new Error('fetch unavailable');
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), o.timeoutMs || 20000) : null;
    try {
      const res = await doFetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        redirect: 'follow',
        signal: ctrl ? ctrl.signal : undefined
      });
      let json = {};
      try { json = await res.json(); } catch (e) { /* non-JSON answer */ }
      if (!res.ok || json.ok !== true) throw new Error(json.error || 'HTTP ' + res.status);
      return json;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  return { LIMITS, validate, buildPayload, isEndpoint, send };
});
