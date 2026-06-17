/**
 * 334 Marine — booking receiver.
 *
 * Paste this into your master Google Sheet:
 *   Extensions → Apps Script → (replace everything) → paste → Save.
 * Then deploy it as a Web App (see SETUP.md) and send Braxton the URL.
 *
 * It writes each online booking as a new row on an "Online Bookings" tab
 * (created automatically the first time) so your existing Job Log / formulas
 * are never touched. Copy rows into the Job Log whenever you're ready.
 */

var SHEET_NAME = 'Online Bookings';
var HEADERS = ['Logged At', 'Name', 'Phone', 'Boat', 'Footage', 'Service',
               'Price', 'Date', 'Time', 'Marina', 'Slip / Directions', 'Source'];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(),
      data.name || '',
      data.phone || '',
      data.boat || '',
      data.footage || '',
      data.service || '',
      data.price || '',
      data.date || '',
      data.time || '',
      data.marina || '',
      data.slip || '',
      'Online booking'
    ]);
    return json({ result: 'success' });
  } catch (err) {
    return json({ result: 'error', error: String(err) });
  }
}

// A GET in a browser just confirms the script is live.
function doGet() {
  return json({ status: 'ok', message: '334 Marine booking endpoint is live.' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
