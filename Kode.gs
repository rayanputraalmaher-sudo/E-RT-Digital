// Google Apps Script Backend untuk E-RT DIGITAL (Mendukung OneSignal Push + Sheet Settings)
// Deploy sebagai Web App -> Execute as: Me -> Who has access: Anyone
//
// Script Properties yang wajib diisi (Project Settings -> Script Properties):
// - ONESIGNAL_APP_ID  : b1f309f5-4586-459d-909a-e6ebbae65386
// - ONESIGNAL_API_KEY : (salin App API Key / REST API Key dari Dashboard OneSignal)

const SHEETS = [
  'Users', 'Warga', 'Laporan_warga', 'Iuran', 'Transaksi',
  'Surat', 'Pengumuman', 'Kegiatan', 'Inventaris', 'Tamu',
  'Pengaduan', 'Tokens', 'Settings'
];

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const data = {};
  SHEETS.forEach(name => {
    const sheet = ss.getSheetByName(name);
    if (!sheet) { data[name.toLowerCase()] = []; return; }
    const rows = sheet.getDataRange().getValues();
    if (rows.length < 2) { data[name.toLowerCase()] = []; return; }
    const headers = rows[0].map(h => String(h).trim());
    data[name.toLowerCase()] = rows.slice(1).map(r => {
      const obj = {};
      headers.forEach((h, i) => {
        let val = r[i];
        if (val === 'TRUE' || val === true) val = true;
        else if (val === 'FALSE' || val === false) val = false;
        obj[h] = val;
      });
      return obj;
    });
  });

  const payload = JSON.stringify({ status: 'ok', data });
  if (e && e.parameter && e.parameter.callback) {
    return ContentService.createTextOutput(e.parameter.callback + '(' + payload + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(payload).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const body = JSON.parse(e.postData.contents);
  const db = body.data || {};
  Object.keys(db).forEach(key => {
    const sheetName = key.charAt(0).toUpperCase() + key.slice(1);
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) sheet = ss.insertSheet(sheetName);
    const list = db[key];
    sheet.clearContents();
    if (Array.isArray(list) && list.length > 0) {
      const headers = Object.keys(list[0]);
      const rows = [headers, ...list.map(item => headers.map(h => item[h] ?? ''))];
      sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
    }
  });

  if (body.push && body.push.roles && body.push.title) {
    sendOneSignalPushToRoles_(
      body.push.roles,
      body.push.title,
      body.push.body || '',
      body.push.url || './'
    );
  }

  return ContentService.createTextOutput(JSON.stringify({ status: 'saved' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function sendOneSignalPushToRoles_(roles, title, body, targetUrl) {
  const props = PropertiesService.getScriptProperties();
  const appId = props.getProperty('ONESIGNAL_APP_ID');
  const apiKey = props.getProperty('ONESIGNAL_API_KEY');
  if (!appId || !apiKey || !Array.isArray(roles) || roles.length === 0) return;

  const filters = [];
  roles.forEach((role, idx) => {
    if (idx > 0) filters.push({ operator: 'OR' });
    filters.push({
      field: 'tag',
      key: 'role',
      relation: '=',
      value: String(role).trim().toUpperCase()
    });
  });

  const fullUrl = 'https://rayanputraalmaher-sudo.github.io/E-RT-Digital/' +
    String(targetUrl || './').replace(/^\.\//, '');

  try {
    UrlFetchApp.fetch('https://api.onesignal.com/notifications', {
      method: 'post',
      contentType: 'application/json; charset=utf-8',
      headers: { Authorization: 'Key ' + apiKey },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        app_id: appId,
        target_channel: 'push',
        headings: { id: title, en: title },
        contents: { id: body, en: body },
        url: fullUrl,
        priority: 10,
        ttl: 86400,
        android_sound: 'default',
        ios_sound: 'default',
        filters: filters
      })
    });
  } catch (err) {
    Logger.log('OneSignal error: ' + err.message);
  }
}
