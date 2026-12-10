/**
 * OBJECTSCADA landing — contact form handler (Google Apps Script web app).
 *
 * Receives the "Request a demo" form, appends a row to the bound Google Sheet
 * and emails the request to RECIPIENT. No server of our own is needed.
 * Setup: see README.md in this folder.
 */

/** Where requests are emailed. */
var RECIPIENT = 'serhii.kudlai@gmail.com';

/** Sheet tab that collects the requests (created on first request). */
var SHEET_NAME = 'Requests';

var HEADERS = ['Received (UTC)', 'Name', 'Company', 'Email', 'Phone', 'Source', 'Language', 'Page', 'Message'];

var SOURCE_LABELS = {
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  search: 'Поисковик',
  community: 'Инженерный форум или сообщество',
  event: 'Выставка или мероприятие',
  referral: 'Рекомендация коллеги',
  blog: 'Блог на сайте',
  other: 'Другое',
};

function doPost(e) {
  var data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return reply_({ error: 'Bad request.' });
  }

  // Honeypot: the "website" field is hidden from people; bots fill it in.
  if (clean_(data.website, 200)) return reply_({ status: 'ok' });

  var r = {
    name: clean_(data.name, 200),
    company: clean_(data.company, 200),
    email: clean_(data.email, 254),
    phone: clean_(data.phone, 50),
    source: clean_(data.source, 100),
    lang: clean_(data.lang, 10),
    page: clean_(data.page, 300),
    message: clean_(data.message, 5000),
  };

  if (!r.name || !r.email || r.email.indexOf('@') < 1) {
    return reply_({ error: 'Name and email are required.' });
  }

  // The same email cannot send more than 5 requests in 10 minutes.
  var cache = CacheService.getScriptCache();
  var key = 'n:' + r.email.toLowerCase();
  var count = Number(cache.get(key) || 0);
  if (count >= 5) return reply_({ error: 'Too many requests. Please try again later.' });
  cache.put(key, String(count + 1), 600);

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([
      new Date().toISOString().replace('T', ' ').slice(0, 19),
      r.name, r.company, r.email, r.phone, SOURCE_LABELS[r.source] || r.source, r.lang, r.page, r.message,
    ].map(safeCell_));
  } finally {
    lock.releaseLock();
  }

  try {
    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: r.email,
      subject: 'Заявка с сайта OBJECTSCADA — ' + r.name + (r.company ? ' (' + r.company + ')' : ''),
      body: [
        'Новая заявка с сайта OBJECTSCADA',
        '========================================',
        '',
        'Имя:       ' + r.name,
        'Компания:  ' + (r.company || 'не указана'),
        'Email:     ' + r.email,
        'Телефон:   ' + (r.phone || 'не указан'),
        'Источник:  ' + (SOURCE_LABELS[r.source] || r.source || 'не указан'),
        'Язык:      ' + (r.lang || '—'),
        'Страница:  ' + (r.page || '—'),
        '',
        'Описание задачи:',
        r.message || 'не указано',
      ].join('\n'),
    });
  } catch (err) {
    // The request is already in the sheet, so the visitor does not need to resend it.
    console.error('Mail failed: ' + err);
  }

  return reply_({ status: 'ok' });
}

/** Lets you open the web app URL in a browser to check that it is deployed. */
function doGet() {
  return reply_({ status: 'ok', service: 'objectscada-contact-form' });
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function clean_(value, limit) {
  return String(value == null ? '' : value).trim().slice(0, limit);
}

/** Stops a value from being read as a spreadsheet formula. */
function safeCell_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Manual test from the Apps Script editor: choose "testDoPost" and press Run.
 * Adds a test row to the sheet and sends the email, exactly as a real request would.
 */
function testDoPost() {
  var result = doPost({
    postData: {
      contents: JSON.stringify({
        name: 'Test request',
        company: 'Test company',
        email: Session.getActiveUser().getEmail() || 'test@example.com',
        source: 'other',
        lang: 'en',
        page: '/test',
        message: 'Test from the Apps Script editor',
      }),
    },
  });
  console.log(result.getContent());
}
