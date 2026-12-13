    const KODE_GS_TEMPLATE = `// Google Apps Script Backend untuk E-RT DIGITAL
// Deploy sebagai Web App -> Execute as: Me -> Who has access: Anyone

const SHEETS = ['Users', 'Warga', 'Laporan_warga', 'Iuran', 'Transaksi', 'Surat', 'Pengumuman', 'Kegiatan', 'Inventaris', 'Tamu', 'Pengaduan', 'Tokens'];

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
    sendFcmPushToRoles_(body.push.roles, body.push.title, body.push.body || '', body.push.url || './');
  }

  return ContentService.createTextOutput(JSON.stringify({ status: 'saved' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getFcmAccessToken_() {
  const props = PropertiesService.getScriptProperties();
  const email = props.getProperty('FCM_CLIENT_EMAIL');
  const rawKey = props.getProperty('FCM_PRIVATE_KEY');
  if (!email || !rawKey) return null;

  const key = rawKey.replace(/\\\\n/g, '\\n');
  const now = Math.floor(Date.now() / 1000);
  const header = Utilities.base64EncodeWebSafe(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = Utilities.base64EncodeWebSafe(JSON.stringify({
    iss: email,
    scope: 'https://www.googleapis.com/auth/firebase.messaging',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));
  const signature = Utilities.base64EncodeWebSafe(
    Utilities.computeRsaSha256Signature(header + '.' + claim, key)
  );
  const jwt = header + '.' + claim + '.' + signature;

  const res = UrlFetchApp.fetch('https://oauth2.googleapis.com/token', {
    method: 'post',
    contentType: 'application/x-www-form-urlencoded',
    payload: 'grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=' + jwt
  });
  return JSON.parse(res.getContentText()).access_token;
}

function sendFcmPushToRoles_(roles, title, body, targetUrl) {
  const projectId = PropertiesService.getScriptProperties().getProperty('FCM_PROJECT_ID');
  const accessToken = getFcmAccessToken_();
  if (!projectId || !accessToken) return;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tokenSheet = ss.getSheetByName('Tokens');
  if (!tokenSheet || tokenSheet.getLastRow() < 2) return;

  const rows = tokenSheet.getDataRange().getValues();
  const headers = rows[0].map(h => String(h).trim());
  const roleIdx = headers.indexOf('role');
  const tokenIdx = headers.indexOf('fcm_token');
  if (roleIdx === -1 || tokenIdx === -1) return;

  const targetTokens = [...new Set(
    rows.slice(1)
      .filter(r => roles.includes(String(r[roleIdx] || '').trim().toUpperCase()))
      .map(r => String(r[tokenIdx] || '').trim())
      .filter(Boolean)
  )];

  const endpoint = 'https://fcm.googleapis.com/v1/projects/' + projectId + '/messages:send';
  targetTokens.forEach(token => {
    try {
      UrlFetchApp.fetch(endpoint, {
        method: 'post',
        contentType: 'application/json',
        headers: { Authorization: 'Bearer ' + accessToken },
        muteHttpExceptions: true,
        payload: JSON.stringify({
          message: {
            token: token,
            notification: { title: title, body: body },
            data: { url: targetUrl || './' },
            webpush: { fcm_options: { link: targetUrl || './' } }
          }
        })
      });
    } catch (err) {
      Logger.log('FCM error: ' + err.message);
    }
  });
