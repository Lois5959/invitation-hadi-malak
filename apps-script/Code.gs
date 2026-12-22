/**
 * @OnlyCurrentDoc
 * Invitation Hadi & Malak – réception des réponses (RSVP).
 *
 * Un seul lien pour tous les invités. Chaque invité donne son numéro de téléphone :
 * c'est lui qui identifie la réponse (deux homonymes ont des numéros différents).
 *   - même numéro  -> la ligne de l'invité est mise à jour, jamais dupliquée ;
 *   - autre numéro -> nouvelle ligne ; si le nom existe déjà ailleurs (homonyme, ou déjà cité comme
 *                     accompagnant), la colonne « À vérifier » le signale. Rien n'est jamais écrasé.
 * Chaque réponse est aussi envoyée par mail au propriétaire du script (ou à l'adresse RSVP_TO).
 *
 * Installation : voir README.md, section « Réception des réponses ».
 * Déploiement  : Déployer > Nouveau déploiement > Application Web
 *                Exécuter en tant que : Moi   |   Qui a accès : Tout le monde
 * Mise à jour  : Déployer > Gérer les déploiements > crayon > Version : Nouvelle version
 */

var CONFIG = {
  SHEET_NAME: 'Réponses',
  MAX_PER_HOUR: 60,                                    // garde-fou si l'adresse du script est abusée
  LIMITS: { name: 120, phone: 25, companions: 300, message: 2000 },
  SENDER_NAME: 'Invitation Hadi & Malak',
  HEADER: ['Reçue le', 'Réponse', 'Invité(e)', 'Téléphone', 'Accompagnant(s)', 'Message', 'Langue', 'Modifiée le', 'À vérifier']
};
var COL = { received: 1, answer: 2, name: 3, phone: 4, companions: 5, message: 6, lang: 7, modified: 8, check: 9 };

/* ---------- points d'entrée ---------- */

function doPost(e) {
  try {
    var data = parseBody_(e);
    var errors = validate_(data);
    if (errors.length) return json_({ ok: false, error: 'invalid', fields: errors });
    if (data.botcheck) return json_({ ok: true });          // robot : ignoré sans le lui dire
    if (!underRateLimit_()) return json_({ ok: false, error: 'rate_limited' });

    var reply = normalize_(data, new Date());
    var saved = saveReply_(reply);                           // d'abord la feuille : la réponse n'est jamais perdue
    try {
      var mail = formatEmail_(reply, saved);
      MailApp.sendEmail({ to: recipient_(), subject: mail.subject, body: mail.body, name: CONFIG.SENDER_NAME });
    } catch (mailError) {
      console.error('Mail non envoyé (quota ?)', mailError);  // la réponse reste dans la feuille
    }
    return json_({ ok: true, updated: saved.updated });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

/* GET : simple test de santé, à ouvrir dans le navigateur après le déploiement */
function doGet() {
  return json_({ ok: true, service: 'rsvp', mailQuotaLeft: MailApp.getRemainingDailyQuota() });
}

/* ---------- fonctions internes (testées dans tests/apps-script.test.js) ---------- */

function parseBody_(e) {
  var raw = e && e.postData && e.postData.contents;
  if (!raw) throw new Error('empty body');
  return JSON.parse(raw);
}

function line_(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}

function text_(value, max) {
  return String(value == null ? '' : value).replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
}

/* « Sára  HADDAD » et « sara haddad » donnent la même clé (accents et voyelles arabes ignorés) */
function nameKey_(s) {
  return line_(String(s).replace(/^'/, ''), 200).toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, '');
}

/*
 * Clé du numéro : ses 7 derniers chiffres. Ainsi « +225 07 07 12 34 56 », « 0707123456 »
 * et « 00225 0707123456 » sont reconnus comme le même numéro (idem pour le Liban et la France).
 */
function phoneDigits_(p) {
  return String(p == null ? '' : p).replace(/\D/g, '');
}
function phoneKey_(p) {
  return phoneDigits_(p).slice(-7);
}

function validate_(d) {
  var errors = [];
  if (!d || (d.answer !== 'yes' && d.answer !== 'no')) errors.push('answer');
  if (!d || !line_(d.name, CONFIG.LIMITS.name)) errors.push('name');
  var digits = phoneDigits_(d && d.phone);
  if (digits.length < 8 || digits.length > 15) errors.push('phone');
  return errors;
}

function normalize_(d, now) {
  var yes = d.answer === 'yes';
  return {
    yes: yes,
    name: line_(d.name, CONFIG.LIMITS.name),
    phone: line_(d.phone, CONFIG.LIMITS.phone),
    companions: yes ? line_(d.companions, CONFIG.LIMITS.companions) : '',
    message: text_(d.message, CONFIG.LIMITS.message),
    lang: d.lang === 'ar' ? 'Arabe' : 'Français',
    at: now
  };
}

/* une cellule qui commence par = + - @ serait lue comme une formule : on la neutralise */
function safeCell_(s) {
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) return null;                                     // script créé hors d'une feuille : mail seulement
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME) || ss.insertSheet(CONFIG.SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(CONFIG.HEADER);
  return sheet;
}

/*
 * Ce qui mérite un coup d'œil, en comparant avec les AUTRES lignes (rows[i] = ligne i + 2) :
 * même nom (homonyme ?), invité déjà cité comme accompagnant, accompagnant ayant déjà répondu.
 */
function checks_(r, rows, selfRow) {
  var notes = [], key = nameKey_(r.name), mine = nameKey_(r.companions);
  for (var i = 0; i < rows.length; i++) {
    var rowNo = i + 2;
    if (rowNo === selfRow) continue;
    var other = nameKey_(rows[i][COL.name - 1]);
    var otherComp = nameKey_(rows[i][COL.companions - 1]);
    if (!other) continue;
    if (other === key) notes.push('Même nom que la ligne ' + rowNo + ' (homonyme ou 2e numéro ?)');
    else if (otherComp && otherComp.indexOf(key) !== -1) notes.push('Déjà cité(e) comme accompagnant(e) ligne ' + rowNo);
    if (mine && other !== key && mine.indexOf(other) !== -1) notes.push('Son accompagnant(e) « ' + line_(rows[i][COL.name - 1], 60).replace(/^'/, '') + ' » a déjà répondu ligne ' + rowNo);
  }
  return notes.join(' · ');
}

/*
 * Même numéro -> mise à jour de la ligne existante (date de 1re réponse conservée).
 * Sinon       -> nouvelle ligne.
 * Retourne { updated, row, check }.
 */
function saveReply_(r) {
  var sheet = sheet_();
  if (!sheet) return { updated: false, row: 0, check: '' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var last = sheet.getLastRow();
    var rows = last > 1 ? sheet.getRange(2, 1, last - 1, CONFIG.HEADER.length).getValues() : [];
    var pkey = phoneKey_(r.phone), found = 0;
    for (var i = 0; i < rows.length; i++) {
      if (phoneKey_(rows[i][COL.phone - 1]) === pkey) { found = i + 2; break; }
    }
    var check = checks_(r, rows, found);
    var values = function (received, modified) {
      return [received, r.yes ? 'Oui' : 'Non', safeCell_(r.name), safeCell_(r.phone), safeCell_(r.companions),
        safeCell_(r.message), r.lang, modified, check];
    };
    if (found) {
      var received = rows[found - 2][COL.received - 1];
      sheet.getRange(found, 1, 1, CONFIG.HEADER.length).setValues([values(received, r.at)]);
      return { updated: true, row: found, check: check };
    }
    sheet.appendRow(values(r.at, ''));
    return { updated: false, row: sheet.getLastRow(), check: check };
  } finally {
    lock.releaseLock();
  }
}

function formatEmail_(r, saved) {
  var s = saved || {};
  var subject = 'Réponse invitation : ' + (r.yes ? 'OUI' : 'NON') + ' – ' + r.name + (s.updated ? ' (modification)' : '');
  var lines = [
    'Réponse : ' + (r.yes ? 'Oui, avec plaisir' : 'Non, avec regret'),
    'Invité(e) : ' + r.name,
    'Téléphone : ' + r.phone,
    'Accompagnant(s) : ' + (r.companions || '—'),
    'Langue de la page : ' + r.lang,
    '',
    'Message :',
    r.message || '—',
    ''
  ];
  if (s.updated) lines.push('Cette réponse remplace la précédente de ce numéro (ligne ' + s.row + ' de la feuille).');
  if (s.check) lines.push('⚠ À vérifier : ' + s.check + '.');
  lines.push('— Toutes les réponses sont dans la feuille Google « ' + CONFIG.SHEET_NAME + ' ».');
  return { subject: subject, body: lines.join('\n') };
}

function recipient_() {
  return PropertiesService.getScriptProperties().getProperty('RSVP_TO') || Session.getEffectiveUser().getEmail();
}

function underRateLimit_() {
  var cache = CacheService.getScriptCache();
  var key = 'rsvp-' + Math.floor(Date.now() / 3600000);
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var n = Number(cache.get(key) || 0) + 1;
    cache.put(key, String(n), 3700);
    return n <= CONFIG.MAX_PER_HOUR;
  } finally {
    lock.releaseLock();
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
