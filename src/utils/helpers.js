// Fungsi Bantu: Format Rupiah, Hitung Usia, Ekstrak NIK, Normalisasi
    const formatRp = (num) => {
      const n = Number(num) || 0;
      return 'Rp ' + n.toLocaleString('id-ID');
    };

    const normalizeStatus = (st) => {
      const s = String(st || '').trim();
      if (!s || s === 'Diajukan' || s === 'Baru') return 'Diajukan';
      if (s === 'Diproses' || s === 'Ditindaklanjuti') return 'Diproses';
      if (s === 'Selesai') return 'Selesai';
      return s;
    };

    // --- HELPER HITUNG USIA & FORMAT TTL ---
    const normalizeDateInput = (dateStr) => {
      if (!dateStr) return '';
      const raw = String(dateStr).trim();
      if (!raw) return '';
      const pad = (n) => String(n).padStart(2, '0');
      // Jika sudah YYYY-MM-DD murni
      if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
      // Jika ISO UTC dari Google Sheets (misal 1989-06-14T17:00:00.000Z) -> konversi ke tanggal lokal WIB
      if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) {
        const dt = new Date(raw);
        if (!isNaN(dt.getTime())) {
          return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
        }
        return raw.slice(0, 10);
      }
      // Jika format DD-MM-YYYY atau DD/MM/YYYY
      const dmy = raw.match(/^(\d{1,2})[-\/](\d{1,2})[-\/](\d{4})$/);
      if (dmy) {
        return `${dmy[3]}-${pad(dmy[2])}-${pad(dmy[1])}`;
      }
      return raw;
    };

    const calculateAge = (birthDateStr) => {
      const normalized = normalizeDateInput(birthDateStr);
      if (!normalized) return null;
      const parts = normalized.split('-');
      if (parts.length !== 3) return null;
      const year = Number(parts[0]);
      const month = Number(parts[1]) - 1;
      const day = Number(parts[2]);
      if (isNaN(year) || isNaN(month) || isNaN(day) || year < 1900) return null;

      const birth = new Date(year, month, day);
      if (isNaN(birth.getTime())) return null;

      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const monthDiff = today.getMonth() - birth.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      return age >= 0 ? age : 0;
    };

    const formatTanggalIndo = (dateStr) => {
      const normalized = normalizeDateInput(dateStr);
      if (!normalized) return '';
      const parts = normalized.split('-');
      if (parts.length !== 3) return normalized;
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    };

    const formatTTL = (tempatLahir, tanggalLahir) => {
      const tempat = String(tempatLahir || '').trim();
      const tgl = formatTanggalIndo(tanggalLahir);
      if (tempat && tgl) return `${tempat}, ${tgl}`;
      if (tempat) return tempat;
      if (tgl) return tgl;
      return '-';
    };

    const extractBirthDateFromNik = (nikStr) => {
      const digits = String(nikStr || '').replace(/\D/g, '');
      if (digits.length !== 16) return '';
      let dd = parseInt(digits.slice(6, 8), 10);
      const mm = parseInt(digits.slice(8, 10), 10);
      const yy = parseInt(digits.slice(10, 12), 10);
      if (dd > 40) dd -= 40;
      if (dd < 1 || dd > 31 || mm < 1 || mm > 12) return '';
      const currentTwoDigitYear = new Date().getFullYear() % 100;
      const fullYear = yy <= currentTwoDigitYear ? 2000 + yy : 1900 + yy;
      const pad = (n) => String(n).padStart(2, '0');
      const testDate = new Date(fullYear, mm - 1, dd);
      if (testDate.getFullYear() !== fullYear || testDate.getMonth() !== mm - 1 || testDate.getDate() !== dd) {
        return '';
      }
      return `${fullYear}-${pad(mm)}-${pad(dd)}`;
    };

    const getAlamatDomisili = (w) => String(w?.alamat_domisili || w?.blok || '').trim();
    const getAlamatKtp = (w) => String(w?.alamat_ktp || w?.alamat_domisili || w?.blok || '').trim();

    const slugUsername = (name) => {
      const clean = String(name || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
      return clean || ('warga_' + Date.now().toString().slice(-4));
    };

    const makeUniqueUsername = (baseName, usersList, currentUserId) => {
      const base = slugUsername(baseName);
      let candidate = base;
      let counter = 2;
      while (
        usersList.some(
          u => String(u.username || '').toLowerCase() === candidate.toLowerCase() && u.id !== currentUserId
        )
      ) {
        candidate = `${base}_${counter}`;
        counter += 1;
      }
      return candidate;
    };

    const escapeHtml = (str) =>
      String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const normalizeKey = (val) => String(val || '').replace(/[^a-zA-Z0-9]/g, '').trim().toLowerCase();

    const findLinkedWargaUser = (usersList, wargaItem, allWargaList = []) => {
      if (!wargaItem) return null;
      if (wargaItem.id) {
        const byId = usersList.find(u => u.role === 'WARGA' && String(u.warga_id || '') === String(wargaItem.id));
        if (byId) return byId;
      }
      const cleanName = String(wargaItem.kepala_keluarga || '').trim().toLowerCase();
      if (cleanName && cleanName !== 'belum terdaftar') {
        const byName = usersList.find(
          u => u.role === 'WARGA' && !u.warga_id && String(u.nama || '').trim().toLowerCase() === cleanName
        );
        if (byName) return byName;
      }
      const cleanKK = normalizeKey(wargaItem.no_kk);
      if (cleanKK) {
        const sameKKCount = allWargaList.filter(w => normalizeKey(w.no_kk) === cleanKK).length;
        if (sameKKCount <= 1) {
          const byKK = usersList.find(u => u.role === 'WARGA' && !u.warga_id && normalizeKey(u.no_kk) === cleanKK);
          if (byKK) return byKK;
        }
      }
      return null;
    };

window.ERT = window.ERT || {};
Object.assign(window.ERT, {
  formatRp, normalizeStatus, normalizeDateInput, calculateAge, formatTanggalIndo, formatTTL,
  extractBirthDateFromNik, getAlamatDomisili, getAlamatKtp,
  slugUsername, makeUniqueUsername, escapeHtml, normalizeKey, findLinkedWargaUser
});
