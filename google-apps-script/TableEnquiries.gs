// Standalone Lagos Landing integration. Never point this at Solace's Sheet.
// Paste this entire file into the dedicated Apps Script project's Code.gs.
const HEADERS = ['Timestamp', 'First Name', 'Last Name', 'Email', 'WhatsApp', 'Event Date', 'Table Preference', 'Source', 'Type'];

// Run once from the editor after authorization. Safe to re-run: it keeps existing properties.
function setupLagosLanding() {
  const properties = PropertiesService.getScriptProperties();
  const existingId = properties.getProperty('GIDICRUISE_ENQUIRIES_SHEET_ID');
  if (existingId) {
    Logger.log('Already configured. Sheet ID: ' + existingId);
    try {
      Logger.log('Sheet URL: ' + SpreadsheetApp.openById(existingId).getUrl());
    } catch (error) {
      Logger.log('Sheet ID is stored but the spreadsheet could not be opened. Check Drive access.');
    }
    return;
  }
  const book = SpreadsheetApp.create('Lagos Landing table enquiries');
  const sheet = book.getSheets()[0];
  sheet.setName('Table Enquiries');
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  sheet.setFrozenRows(1);
  sheet.setColumnWidth(1, 190);
  sheet.setColumnWidths(2, HEADERS.length - 1, 160);
  const secret = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  properties.setProperties({
    GIDICRUISE_ENQUIRIES_SHEET_ID: book.getId(),
    GIDICRUISE_ENQUIRIES_SECRET: secret,
  });
  Logger.log('Sheet URL: ' + book.getUrl());
  Logger.log('Copy GIDICRUISE_ENQUIRIES_SECRET from Project Settings → Script properties into ignored .env.local. Never commit it.');
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

function safeCell(value) {
  return /^[\s]*[=+\-@]/.test(value) || /^['\t\r\n]/.test(value) ? "'" + value : value;
}

function doPost(e) {
  let lock;
  try {
    const config = PropertiesService.getScriptProperties();
    const secret = config.getProperty('GIDICRUISE_ENQUIRIES_SECRET');
    const sheetId = config.getProperty('GIDICRUISE_ENQUIRIES_SHEET_ID');
    if (!secret || secret.length < 32 || !sheetId) return jsonResponse({ ok: false, error: 'configuration' });
    if (!e || !e.postData || e.postData.contents.length > 4096) return jsonResponse({ ok: false, error: 'invalid_payload' });
    const data = JSON.parse(e.postData.contents);
    if (!data || data.secret !== secret) return jsonResponse({ ok: false, error: 'unauthorized' });
    if (['firstName', 'lastName', 'email', 'whatsapp', 'eventDate', 'tablePackage'].some(key => typeof data[key] !== 'string')) return jsonResponse({ ok: false, error: 'validation' });
    const firstName = data.firstName.trim();
    const lastName = data.lastName.trim();
    const email = data.email.trim().toLowerCase();
    const whatsapp = data.whatsapp.trim();
    const digits = whatsapp.replace(/\D/g, '');
    const date = data.eventDate;
    const preference = data.tablePackage;
    if (!firstName || firstName.length > 80 || !lastName || lastName.length > 80 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || whatsapp.length > 40 || !/^\+?[\d\s().-]+$/.test(whatsapp) || digits.length < 7 || digits.length > 15 || date !== '2026-12-16' || preference !== '' || [firstName, lastName, email, whatsapp].some(v => /[\u0000-\u001f\u007f]/.test(v)) || data.source !== 'gidicruise-website' || data.type !== 'table-enquiry') return jsonResponse({ ok: false, error: 'validation' });
    lock = LockService.getScriptLock();
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById(sheetId).getSheetByName('Table Enquiries');
    if (!sheet || sheet.getLastColumn() !== 9 || JSON.stringify(sheet.getRange(1, 1, 1, 9).getValues()[0]) !== JSON.stringify(HEADERS)) return jsonResponse({ ok: false, error: 'sheet_structure' });
    const count = sheet.getLastRow();
    const entries = count > 1 ? sheet.getRange(2, 4, count - 1, 4).getValues() : [];
    // A retry is the same enquiry only when email, event date and preference match.
    if (entries.some(row => String(row[0]).replace(/^'/, '').trim().toLowerCase() === email && String(row[2]) === date && String(row[3]) === preference)) return jsonResponse({ ok: true, status: 'existing' });
    const values = [firstName, lastName, email, whatsapp, date, preference, data.source, data.type].map(safeCell);
    sheet.getRange(count + 1, 2, 1, 8).setNumberFormat('@');
    sheet.getRange(count + 1, 1, 1, 9).setValues([[new Date(), ...values]]);
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true, status: 'saved' });
  } catch {
    return jsonResponse({ ok: false, error: 'save_failed' });
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}
