# E-RT Digital — Versi Modular (Siap GitHub Pages)

Paket ini memecah file `index.html` yang sebelumnya satu file besar menjadi beberapa modul terpisah agar mudah dirawat dan ditambah fitur baru tanpa perlu install Node.js/Vite.

## 1. Cara Upload ke GitHub (`rt009rw012-glitch/e-rt-digital`)
**PENTING:** Jangan hapus file PWA yang sudah ada di repositori Anda (`.well-known/`, `.nojekyll`, `icon-192.png`, `icon-512.png`, `manifest.json`, `sw.js`).

1. Buka repositori `e-rt-digital` di GitHub.
2. Klik **Add file** > **Upload files**.
3. Ekstrak file ZIP ini di perangkat Anda, lalu seret/unggah:
   - `index.html` (menimpa `index.html` lama)
   - Folder `src/` (beserta seluruh isinya)
   - Folder `backend/` *(opsional, sebagai arsip kode Google Apps Script `Kode.gs`)*
4. Klik **Commit changes** ke branch `main`.
5. Tunggu ~1 menit hingga GitHub Pages selesai deploy.

## 2. Cara Menambah Fitur Baru di Masa Depan
Misal ingin menambah menu **"Jadwal Ronda"**:
1. Buat file baru `src/pages/RondaPage.js` (contohnya bisa menyalin pola `src/pages/KegiatanPage.js`).
2. Daftarkan `<script type="text/babel" src="./src/pages/RondaPage.js"></script>` di `index.html`.
3. Tambahkan menu baru di array `MENUS` dan `<RondaPage app={app} />` di `src/App.js`.
4. Jika butuh tabel baru di Google Sheets, tambahkan `'Ronda'` di `INITIAL_DB` (`src/data/initialDb.js`) dan di array `SHEETS` pada `backend/Kode.gs`.
