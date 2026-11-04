/**
 * MAI Body waitlist -> Google Sheets
 * Paste this into Extensions > Apps Script on the waitlist sheet, then deploy as a Web app.
 */
const SHEET_ID = '12yMLDLwHasNoyPzN9vY-n4QBj9S3T_JL1ye_qYo3eCc';
const SHEET_NAME = 'Waitlist';
const HEADERS = ['Timestamp', 'Name', 'Email', 'Phone', 'Page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const name = String(p.name || '').trim();
    const email = String(p.email || '').trim().toLowerCase();
    const phone = String(p.phone || '').trim();
    if (!email) return json({ ok: false, error: 'missing email' });

    // Leading apostrophe stops Sheets dropping the 0 or + from phone numbers
    sheet.appendRow([new Date(), name, email, "'" + phone, p.page || '']);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the /exec URL in a browser shows this, handy for checking the deploy is live
function doGet() {
  return json({ ok: true, message: 'MAI Body waitlist endpoint is live' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
