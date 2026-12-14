// Data Awal (Seed Data) & Template Google Apps Script
    const INITIAL_DB = {
      users: [
        { id: 'USR-01', warga_id: '', username: 'admin_rt', pin: '123456', nama: 'Purnomo Budi', role: 'ADMIN', no_kk: '3175080102030001' },
        { id: 'USR-02', warga_id: '', username: 'bendahara_rt', pin: '234567', nama: 'Abdul Hadi Saputra, SH', role: 'BENDAHARA', no_kk: '3175080102030002' },
        { id: 'USR-03', warga_id: '', username: 'sekretaris_rt', pin: '345678', nama: 'Hendra Gunawan', role: 'SEKRETARIS', no_kk: '3175080102030003' },
        { id: 'USR-04', warga_id: 'WRG-04', username: 'dewi_lestari', pin: '456789', nama: 'Dewi Lestari', role: 'WARGA', no_kk: '3175080102030004' },
        { id: 'USR-05', warga_id: 'WRG-05', username: 'budi_santoso', pin: '567890', nama: 'Budi Santoso', role: 'WARGA', no_kk: '3175080102030005' },
        { id: 'USR-06', warga_id: 'WRG-06', username: 'ahmad_fauzi', pin: '678901', nama: 'Ahmad Fauzi', role: 'WARGA', no_kk: '3175080102030006' }
      ],
      warga: [
        {
          id: 'WRG-01',
          no_kk: '3175080102030001',
          no_ktp: '3175081205800001',
          kepala_keluarga: 'Bambang Supriyadi',
          tempat_lahir: 'Jakarta',
          tanggal_lahir: '1980-05-12',
          alamat_ktp: 'Jl. Melati Blok A No. 01, RT 009 / RW 012',
          alamat_domisili: 'Blok A No. 01',
          blok: 'Blok A No. 01',
          anggota: 4,
          telepon: '081211112222',
          status: 'Tetap'
        },
        {
          id: 'WRG-02',
          no_kk: '3175080102030002',
          no_ktp: '3175085809850002',
          kepala_keluarga: 'Siti Aminah',
          tempat_lahir: 'Bandung',
          tanggal_lahir: '1985-09-18',
          alamat_ktp: 'Jl. Melati Blok A No. 02, RT 009 / RW 012',
          alamat_domisili: 'Blok A No. 02',
          blok: 'Blok A No. 02',
          anggota: 3,
          telepon: '081222223333',
          status: 'Tetap'
        },
        {
          id: 'WRG-03',
          no_kk: '3175080102030003',
          no_ktp: '3175082403780003',
          kepala_keluarga: 'Hendra Gunawan',
          tempat_lahir: 'Surabaya',
          tanggal_lahir: '1978-03-24',
          alamat_ktp: 'Jl. Anggrek Blok B No. 05, RT 009 / RW 012',
          alamat_domisili: 'Blok B No. 05',
          blok: 'Blok B No. 05',
          anggota: 5,
          telepon: '081233334444',
          status: 'Tetap'
        },
        {
          id: 'WRG-04',
          no_kk: '3175080102030004',
          no_ktp: '3275015507920004',
          kepala_keluarga: 'Dewi Lestari',
          tempat_lahir: 'Bekasi',
          tanggal_lahir: '1992-07-15',
          alamat_ktp: 'Jl. Ahmad Yani No. 45, Bekasi Selatan',
          alamat_domisili: 'Blok B No. 08',
          blok: 'Blok B No. 08',
          anggota: 2,
          telepon: '081244445555',
          status: 'Kontrak'
        },
        {
          id: 'WRG-05',
          no_kk: '3175080102030005',
          no_ktp: '3175080911830005',
          kepala_keluarga: 'Budi Santoso',
          tempat_lahir: 'Semarang',
          tanggal_lahir: '1983-11-09',
          alamat_ktp: 'Jl. Kenanga Blok C No. 12, RT 009 / RW 012',
          alamat_domisili: 'Blok C No. 12',
          blok: 'Blok C No. 12',
          anggota: 4,
          telepon: '081255556666',
          status: 'Tetap'
        },
        {
          id: 'WRG-06',
          no_kk: '3175080102030006',
          no_ktp: '3175082102890006',
          kepala_keluarga: 'Ahmad Fauzi',
          tempat_lahir: 'Tangerang',
          tanggal_lahir: '1989-02-21',
          alamat_ktp: 'Jl. Kenanga Blok C No. 15, RT 009 / RW 012',
          alamat_domisili: 'Blok C No. 15',
          blok: 'Blok C No. 15',
          anggota: 3,
          telepon: '081266667777',
          status: 'Tetap'
        }
      ],
      laporan_warga: [],
      iuran: [
        { id: 'IUR-01', warga_id: 'WRG-01', no_kk: '3175080102030001', kepala_keluarga: 'Bambang Supriyadi', blok: 'Blok A No. 01', jan: true, feb: true, mar: true, apr: true, mei: true, jun: true, jul: true, agu: true, sep: true, okt: true, nov: true, des: false, manualNominal: null, catatan: '' },
        { id: 'IUR-02', warga_id: 'WRG-02', no_kk: '3175080102030002', kepala_keluarga: 'Siti Aminah', blok: 'Blok A No. 02', jan: true, feb: true, mar: true, apr: true, mei: true, jun: true, jul: true, agu: true, sep: false, okt: false, nov: false, des: false, manualNominal: null, catatan: '' },
        { id: 'IUR-03', warga_id: 'WRG-03', no_kk: '3175080102030003', kepala_keluarga: 'Hendra Gunawan', blok: 'Blok B No. 05', jan: true, feb: true, mar: true, apr: true, mei: true, jun: true, jul: true, agu: true, sep: true, okt: true, nov: false, des: false, manualNominal: null, catatan: '' },
        { id: 'IUR-04', warga_id: 'WRG-04', no_kk: '3175080102030004', kepala_keluarga: 'Dewi Lestari', blok: 'Blok B No. 08', jan: true, feb: true, mar: true, apr: true, mei: false, jun: false, jul: false, agu: false, sep: false, okt: false, nov: false, des: false, manualNominal: null, catatan: '' },
        { id: 'IUR-05', warga_id: 'WRG-05', no_kk: '3175080102030005', kepala_keluarga: 'Budi Santoso', blok: 'Blok C No. 12', jan: true, feb: true, mar: true, apr: true, mei: true, jun: true, jul: true, agu: true, sep: true, okt: true, nov: true, des: true, manualNominal: null, catatan: 'Lunas 1 tahun penuh' },
        { id: 'IUR-06', warga_id: 'WRG-06', no_kk: '3175080102030006', kepala_keluarga: 'Ahmad Fauzi', blok: 'Blok C No. 15', jan: true, feb: true, mar: true, apr: true, mei: true, jun: true, jul: false, agu: false, sep: false, okt: false, nov: false, des: false, manualNominal: null, catatan: '' }
      ],
      transaksi: [
        { id: 'TRX-2026-001', tanggal: '2026-01-01', tipe: 'MASUK', kategori: 'Saldo Awal', keterangan: 'Saldo kas RT periode tahun sebelumnya', jumlah: 3500000 },
        { id: 'TRX-2026-002', tanggal: '2026-01-05', tipe: 'MASUK', kategori: 'Iuran Warga', keterangan: 'Iuran bulanan warga periode Januari (25 KK)', jumlah: 1250000 },
        { id: 'TRX-2026-003', tanggal: '2026-01-12', tipe: 'KELUAR', kategori: 'Kebersihan', keterangan: 'Honorarium petugas kebersihan & sampah Januari', jumlah: 650000 },
        { id: 'TRX-2026-004', tanggal: '2026-01-18', tipe: 'KELUAR', kategori: 'Keamanan', keterangan: 'Pembelian perlengkapan pos kamling & baterai senter', jumlah: 220000 },
        { id: 'TRX-2026-005', tanggal: '2026-01-25', tipe: 'MASUK', kategori: 'Sumbangan', keterangan: 'Sumbangan sukarela warga penerangan jalan gang B', jumlah: 500000 },
        { id: 'TRX-2026-006', tanggal: '2026-02-02', tipe: 'KELUAR', kategori: 'Operasional', keterangan: 'Penggantian bohlam lampu jalan gang A & sakelar', jumlah: 320000 },
        { id: 'TRX-2026-007', tanggal: '2026-02-05', tipe: 'MASUK', kategori: 'Iuran Warga', keterangan: 'Iuran bulanan warga periode Februari (22 KK)', jumlah: 1100000 },
        { id: 'TRX-2026-008', tanggal: '2026-02-20', tipe: 'KELUAR', kategori: 'Sosial', keterangan: 'Santunan duka warga Blok C', jumlah: 300000 }
      ],
      surat: [
        {
          id: 'SRT-001',
          tanggal: '2026-12-01',
          no_kk: '3175080102030004',
          pemohon: 'Dewi Lestari',
          jenis: 'Surat Pengantar Domisili',
          keperluan: 'Administrasi perpanjangan rekening bank',
          status: 'Selesai',
          nomor_surat: '014/RT009-RW012/XII/2026',
          isi_surat: 'Yang bertanda tangan di bawah ini Ketua RT 009 / RW 012 menerangkan bahwa nama tersebut benar berdomisili di Blok B No. 08 wilayah RT 009 / RW 012 dan berkelakuan baik.',
          lampiran_nama: '',
          lampiran_data: '',
          updated_at: '2026-12-01T10:00:00Z'
        },
        {
          id: 'SRT-002',
          tanggal: '2026-12-06',
          no_kk: '3175080102030006',
          pemohon: 'Ahmad Fauzi',
          jenis: 'Surat Keterangan Usaha (SKU)',
          keperluan: 'Pengajuan permodalan UMKM',
          status: 'Diproses',
          nomor_surat: '-',
          isi_surat: '',
          lampiran_nama: '',
          lampiran_data: '',
          updated_at: '2026-12-06T14:00:00Z'
        }
      ],
      pengumuman: [
        {
          id: 'PNG-001',
          tanggal: '2026-12-05',
          judul: 'Kerja Bakti Pembersihan Saluran Air',
          isi: 'Diharapkan kehadiran seluruh warga pada hari Minggu pukul 07.00 WIB di depan Pos Kamling Blok A.',
          kategori: 'Kegiatan',
          updated_at: '2026-12-05T08:00:00Z'
        },
        {
          id: 'PNG-002',
          tanggal: '2026-12-07',
          judul: 'Penyesuaian Jadwal Pengangkutan Sampah',
          isi: 'Pengangkutan sampah rutin dilaksanakan setiap hari Selasa, Kamis, dan Sabtu pagi.',
          kategori: 'Lingkungan',
          updated_at: '2026-12-07T09:00:00Z'
        }
      ],
      kegiatan: [
        {
          id: 'KGT-001',
          tanggal: '2026-12-13',
          waktu: '07:00 WIB',
          nama: 'Kerja Bakti & Fogging Lingkungan',
          lokasi: 'Seluruh Gang RT 009',
          penanggung_jawab: 'Seksi Lingkungan',
          updated_at: '2026-12-05T10:00:00Z'
        },
        {
          id: 'KGT-002',
          tanggal: '2026-12-20',
          waktu: '19:30 WIB',
          nama: 'Rapat Evaluasi Kas & Program Akhir Tahun',
          lokasi: 'Balai Warga RT 009',
          penanggung_jawab: 'Pengurus RT',
          updated_at: '2026-12-06T12:00:00Z'
        }
      ],
      inventaris: [
        { id: 'INV-001', nama: 'Tenda Lipat Kegiatan (4x6m)', jumlah: 2, kondisi: 'Baik', lokasi: 'Gudang Balai Warga' },
        { id: 'INV-002', nama: 'Kursi Plastik Warga', jumlah: 60, kondisi: 'Baik', lokasi: 'Gudang Balai Warga' },
        { id: 'INV-003', nama: 'HT Komunikasi Pos Kamling', jumlah: 4, kondisi: 'Baik', lokasi: 'Pos Kamling Utama' }
      ],
      tamu: [
        {
          id: 'TMU-001',
          tanggal: '2026-12-07',
          no_kk: '3175080102030005',
          pelapor: 'Budi Santoso',
          nama: 'Rudi Hartono',
          tujuan: 'Keluarga Budi Santoso (Blok C No. 12)',
          keperluan: 'Kunjungan keluarga menginap 2 hari',
          jam_masuk: '16:20',
          updated_at: '2026-12-07T16:20:00Z'
        }
      ],
      pengaduan: [
        {
          id: 'ADU-001',
          tanggal: '2026-12-04',
          no_kk: '3175080102030002',
          pelapor: 'Siti Aminah',
          judul: 'Lampu PJU Gang A Redup',
          deskripsi: 'Lampu penerangan di depan Blok A No. 04 berkedip saat malam hari.',
          status: 'Diproses',
          tanggapan: 'Sudah dijadwalkan penggantian lampu oleh seksi perlengkapan.',
          updated_at: '2026-12-05T11:00:00Z'
        }
      ],
      tokens: []
    };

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
}`;

window.ERT = window.ERT || {};
Object.assign(window.ERT, { INITIAL_DB, KODE_GS_TEMPLATE });
