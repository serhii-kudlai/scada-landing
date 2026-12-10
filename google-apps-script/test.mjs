/**
 * Local test of contact-form.gs without Google: runs the script in Node with
 * stand-ins for SpreadsheetApp, MailApp, CacheService, LockService and ContentService.
 *   npm run test:form-script
 */
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import assert from 'node:assert/strict';

const rows = [];
const mails = [];
const cacheStore = {};
let mailFails = false;

const sheet = { getLastRow: () => rows.length, appendRow: (r) => rows.push(r), setFrozenRows() {} };
const ctx = createContext({
  console: { log() {}, error() {} },
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => (rows.length ? sheet : null), insertSheet: () => sheet }) },
  MailApp: { sendEmail: (m) => { if (mailFails) throw new Error('quota'); mails.push(m); } },
  CacheService: { getScriptCache: () => ({ get: (k) => cacheStore[k] ?? null, put: (k, v) => { cacheStore[k] = v; } }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  Session: { getActiveUser: () => ({ getEmail: () => '' }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ setMimeType: () => JSON.parse(t) }) },
});
runInContext(readFileSync(new URL('./contact-form.gs', import.meta.url), 'utf8'), ctx);
const post = (d) => ctx.doPost({ postData: { contents: typeof d === 'string' ? d : JSON.stringify(d) } });
const request = { name: 'Jan', email: 'jan@firma.pl', company: 'ACME', source: 'linkedin', lang: 'pl', page: '/pl/', message: '=SUM(A1)' };

const checks = [
  ['valid request is saved and emailed', () => {
    assert.deepEqual(post(request), { status: 'ok' });
    assert.equal(rows.length, 2); // header + row
    assert.equal(mails.length, 1);
    assert.equal(mails[0].replyTo, 'jan@firma.pl');
    assert.equal(rows[1][5], 'LinkedIn');
  }],
  ['formula-like values are escaped', () => assert.equal(rows[1][8], "'=SUM(A1)")],
  ['bot (honeypot) is ignored', () => {
    assert.deepEqual(post({ ...request, website: 'spam' }), { status: 'ok' });
    assert.equal(rows.length, 2);
  }],
  ['missing email is rejected', () => assert.ok(post({ name: 'X' }).error)],
  ['broken JSON is rejected', () => assert.ok(post('{oops').error)],
  ['request is kept when email fails', () => {
    mailFails = true;
    assert.deepEqual(post({ ...request, email: 'b@x.com' }), { status: 'ok' });
    assert.equal(rows.length, 3);
    mailFails = false;
  }],
  ['6th request from one email in 10 minutes is rejected', () => {
    for (let i = 0; i < 5; i++) post({ ...request, email: 'flood@x.com' });
    assert.ok(post({ ...request, email: 'flood@x.com' }).error);
  }],
  ['GET answers that the script is deployed', () => assert.equal(ctx.doGet().status, 'ok')],
];

let failed = 0;
for (const [name, fn] of checks) {
  try { fn(); console.log(`✓ ${name}`); } catch (e) { failed++; console.log(`✗ ${name}\n  ${e.message}`); }
}
process.exit(failed ? 1 : 0);
