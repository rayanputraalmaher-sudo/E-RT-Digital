// Aplikasi Utama E-RT Digital (State, Navigasi, dan Layout)
const { useState, useEffect, useMemo, useRef } = React;
const {
  FIREBASE_CONFIG, FCM_VAPID_KEY, MONTHS, MONTH_KEYS,
  INITIAL_DB, KODE_GS_TEMPLATE,
  AppErrorBoundary, Icon, registerFcmToken,
  formatRp, normalizeStatus, normalizeDateInput, calculateAge, formatTanggalIndo, formatTTL,
  extractBirthDateFromNik, getAlamatDomisili, getAlamatKtp,
  slugUsername, makeUniqueUsername, escapeHtml, normalizeKey, findLinkedWargaUser,
  LoginPage, DashboardPage, WargaPage, KasIuranPage, SuratPage,
  PengumumanPage, KegiatanPage, InventarisPage, TamuPage, PengaduanPage, KelolaAkunPage, Modals
} = window.ERT;

    function ERTDigitalApp() {
      const [db, setDb] = useState(() => {
        try {
          const saved = localStorage.getItem('ert_digital_db_v3');
          if (!saved) return INITIAL_DB;
          const parsed = JSON.parse(saved);
          return {
            ...INITIAL_DB,
            ...parsed,
            users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : INITIAL_DB.users,
            warga: Array.isArray(parsed.warga) && parsed.warga.length > 0 ? parsed.warga : INITIAL_DB.warga,
            laporan_warga: Array.isArray(parsed.laporan_warga) ? parsed.laporan_warga : [],
            iuran: Array.isArray(parsed.iuran) ? parsed.iuran : INITIAL_DB.iuran,
            surat: Array.isArray(parsed.surat) ? parsed.surat : INITIAL_DB.surat,
            pengumuman: Array.isArray(parsed.pengumuman) ? parsed.pengumuman : INITIAL_DB.pengumuman,
            kegiatan: Array.isArray(parsed.kegiatan) ? parsed.kegiatan : INITIAL_DB.kegiatan,
            inventaris: Array.isArray(parsed.inventaris) ? parsed.inventaris : INITIAL_DB.inventaris,
            tamu: Array.isArray(parsed.tamu) ? parsed.tamu : INITIAL_DB.tamu,
            pengaduan: Array.isArray(parsed.pengaduan) ? parsed.pengaduan : INITIAL_DB.pengaduan,
            tokens: Array.isArray(parsed.tokens) ? parsed.tokens : []
          };
        } catch {
          return INITIAL_DB;
        }
      });

      const DEFAULT_SETTINGS = {
        appName: 'E-RT DIGITAL',
        wilayah: 'RT 008 / RW 012',
        kodeSurat: 'RT008-RW012',
        ketuaRt: 'Purnomo Budi',
        bendaharaRt: 'Abdul Hadi Saputra, SH',
        tarifIuran: 50000,
        logoData: '',
        qrisData: '',
        qrisMerchant: '',
        gasUrl: 'https://script.google.com/macros/s/AKfycbxp6mHoLv96ACeLXPdskh2aVgKBpG6J6BcyuHDONQwj6dpfgF4XNKpu3yTADqaxC5FMbQ/exec'
      };

      const [settings, setSettings] = useState(() => {
        try {
          const saved = localStorage.getItem('ert_digital_settings_v3');
          if (!saved) return DEFAULT_SETTINGS;
          const parsed = JSON.parse(saved);
          return { ...DEFAULT_SETTINGS, ...parsed, gasUrl: parsed.gasUrl || DEFAULT_SETTINGS.gasUrl };
        } catch {
          return DEFAULT_SETTINGS;
        }
      });

      const [seenUpdates, setSeenUpdates] = useState(() => {
        try {
          const saved = localStorage.getItem('ert_digital_seen_v3');
          return saved ? JSON.parse(saved) : {};
        } catch {
          return {};
        }
      });

      const [notifPermission, setNotifPermission] = useState(() =>
        typeof Notification !== 'undefined' ? Notification.permission : 'default'
      );

      // Login & Session Standby
      const [loginStandby, setLoginStandby] = useState(() => {
        try {
          const val = localStorage.getItem('ert_digital_standby_v3');
          return val === null ? true : val === 'true';
        } catch {
          return true;
        }
      });

      const [currentUser, setCurrentUser] = useState(() => {
        try {
          const standby = localStorage.getItem('ert_digital_standby_v3');
          if (standby === 'false') return null;
          const savedSession = localStorage.getItem('ert_digital_session_v3');
          return savedSession ? JSON.parse(savedSession) : null;
        } catch {
          return null;
        }
      });

      const [loginUser, setLoginUser] = useState('');
      const [loginPin, setLoginPin] = useState('');
      const [showLoginPin, setShowLoginPin] = useState(false);
      const [showStandbyInfo, setShowStandbyInfo] = useState(false);
      const [loginError, setLoginError] = useState('');

      const [activeMenu, setActiveMenu] = useState('kas');
      const [sidebarOpen, setSidebarOpen] = useState(false);
      const [kasTab, setKasTab] = useState('matriks');
      const [toast, setToast] = useState('');
      const [syncStatus, setSyncStatus] = useState('Lokal Siap');
      const prevNotifTotalRef = useRef(0);
      const isSavingRef = useRef(false);
      const lastSaveTimeRef = useRef(0);

      // CRUD Akun State (Khusus ADMIN)
      const [akunSearch, setAkunSearch] = useState('');
      const [editingAkun, setEditingAkun] = useState(null);
      const [deletingAkun, setDeletingAkun] = useState(null);

      // CRUD Warga State
      const [wargaSearch, setWargaSearch] = useState('');
      const [wargaStatusFilter, setWargaStatusFilter] = useState('SEMUA');
      const [editingWarga, setEditingWarga] = useState(null);
      const [showSelfPin, setShowSelfPin] = useState(false);
      const [deletingWarga, setDeletingWarga] = useState(null);

      // Laporan & Arsip Semua Warga (Khusus Admin / Pengurus)
      const [wargaReportModal, setWargaReportModal] = useState(false);
      const [wargaArchiveModal, setWargaArchiveModal] = useState(false);
      const [wargaReportTitle, setWargaReportTitle] = useState('');
      const [selectedSavedWargaReport, setSelectedSavedWargaReport] = useState(null);

      // CRUD Pengaduan State
      const [editingPengaduan, setEditingPengaduan] = useState(null);
      const [deletingPengaduan, setDeletingPengaduan] = useState(null);

      // CRUD Buku Tamu State
      const [editingTamu, setEditingTamu] = useState(null);
      const [deletingTamu, setDeletingTamu] = useState(null);

      // CRUD Layanan Surat State
      const [editingSurat, setEditingSurat] = useState(null);
      const [deletingSurat, setDeletingSurat] = useState(null);

      // CRUD Pengumuman State
      const [editingPengumuman, setEditingPengumuman] = useState(null);
      const [deletingPengumuman, setDeletingPengumuman] = useState(null);

      // CRUD Agenda Kegiatan State
      const [editingKegiatan, setEditingKegiatan] = useState(null);
      const [deletingKegiatan, setDeletingKegiatan] = useState(null);

      // CRUD Inventaris RT State
      const [editingInventaris, setEditingInventaris] = useState(null);
      const [deletingInventaris, setDeletingInventaris] = useState(null);

      // Kas & Laporan Modals
      const [editingIuran, setEditingIuran] = useState(null);
      const [qrisModalOpen, setQrisModalOpen] = useState(false);
      const [qrisSelectedMonths, setQrisSelectedMonths] = useState([]);
      const [qrisWargaId, setQrisWargaId] = useState('');
      const [qrisCatatan, setQrisCatatan] = useState('');
      const [qrisBuktiData, setQrisBuktiData] = useState('');
      const [qrisBuktiName, setQrisBuktiName] = useState('');
      const [profilEditOpen, setProfilEditOpen] = useState(false);
      const [profilForm, setProfilForm] = useState({ foto: '', telepon: '', username: '', pin: '', showPin: false });
      const [reportModal, setReportModal] = useState(null);
      const [kartuWarga, setKartuWarga] = useState(null);
      const [syncModalOpen, setSyncModalOpen] = useState(false);
      const [showNewTrx, setShowNewTrx] = useState(false);
      const [newTrx, setNewTrx] = useState({ tanggal: '2026-12-08', tipe: 'MASUK', kategori: 'Iuran Warga', keterangan: '', jumlah: '' });

      useEffect(() => {
        try { localStorage.setItem('ert_digital_db_v3', JSON.stringify(db)); } catch {}
      }, [db]);

      useEffect(() => {
        try { localStorage.setItem('ert_digital_settings_v3', JSON.stringify(settings)); } catch {}
        try {
          document.title = `${settings.appName || 'E-RT DIGITAL'} — ${settings.wilayah || ''}`;
        } catch {}
      }, [settings]);

      const handleLogoUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 192;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL('image/png');
            setSettings(prev => ({ ...prev, logoData: dataUrl }));
            notify('Logo siap! Klik "Simpan Pengaturan" untuk menerapkan.');
          };
          img.src = String(reader.result || '');
        };
        reader.readAsDataURL(file);
      };

      const handleQrisUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 420;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            let dataUrl = canvas.toDataURL('image/jpeg', 0.78);
            if (dataUrl.length > 44000) {
              dataUrl = canvas.toDataURL('image/jpeg', 0.58);
            }
            if (dataUrl.length > 48000) {
              notify('Ukuran gambar QRIS masih terlalu besar untuk Google Sheets. Gunakan gambar lebih kecil atau URL.');
              return;
            }
            setSettings(prev => ({ ...prev, qrisData: dataUrl }));
            notify('Gambar QRIS siap! Klik "Simpan Pengaturan, Logo & QRIS" untuk menerapkan.');
          };
          img.src = String(reader.result || '');
        };
        reader.readAsDataURL(file);
      };

      const findLinkedWargaForUser = (userObj) => {
        if (!userObj) return null;
        const list = db.warga || [];
        if (userObj.warga_id) {
          const byId = list.find(w => String(w.id || '') === String(userObj.warga_id));
          if (byId) return byId;
        }
        if (userObj.no_kk) {
          const byKK = list.find(w => normalizeKey(w.no_kk) === normalizeKey(userObj.no_kk));
          if (byKK) return byKK;
        }
        const nm = String(userObj.nama || '').trim().toLowerCase();
        if (nm) {
          const byName = list.find(w => String(w.kepala_keluarga || '').trim().toLowerCase() === nm);
          if (byName) return byName;
        }
        return null;
      };

      const openProfilEdit = () => {
        if (!currentUser) return;
        const linked = findLinkedWargaForUser(currentUser);
        setProfilForm({
          foto: currentUser.foto || linked?.foto || '',
          telepon: linked?.telepon || currentUser.telepon || '',
          username: currentUser.username || '',
          pin: currentUser.pin || '',
          showPin: false
        });
        setProfilEditOpen(true);
      };

      const handleProfilFotoUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const size = 192;
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            // Center-crop square
            const minSide = Math.min(img.width, img.height);
            const sx = (img.width - minSide) / 2;
            const sy = (img.height - minSide) / 2;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, size, size);
            ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
            setProfilForm(prev => ({ ...prev, foto: dataUrl }));
            notify('Foto profil siap! Klik "Simpan Profil" untuk menyimpan.');
          };
          img.src = String(reader.result || '');
        };
        reader.readAsDataURL(file);
      };

      const handleSaveProfil = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!currentUser) return;
        const cleanUser = String(profilForm.username || '').trim().replace(/\s+/g, '_').toLowerCase();
        const cleanPin = String(profilForm.pin || '').trim();
        const cleanTelp = String(profilForm.telepon || '').trim();
        const cleanFoto = profilForm.foto || '';

        if (!cleanUser) {
          notify('Username akun tidak boleh kosong.');
          return;
        }
        if (!cleanPin) {
          notify('Password / PIN tidak boleh kosong.');
          return;
        }
        const duplicate = (db.users || []).some(
          u => String(u.id) !== String(currentUser.id) && String(u.username || '').toLowerCase() === cleanUser
        );
        if (duplicate) {
          notify(`Username "@${cleanUser}" sudah dipakai akun lain.`);
          return;
        }

        const linkedWarga = findLinkedWargaForUser(currentUser);
        const updatedUser = {
          ...currentUser,
          username: cleanUser,
          pin: cleanPin,
          telepon: cleanTelp,
          foto: cleanFoto,
          warga_id: currentUser.warga_id || (linkedWarga ? linkedWarga.id : '')
        };

        const nextUsers = (db.users || []).map(u =>
          String(u.id) === String(currentUser.id) ? updatedUser : u
        );

        const nextWarga = linkedWarga
          ? (db.warga || []).map(w =>
              String(w.id) === String(linkedWarga.id)
                ? { ...w, telepon: cleanTelp, foto: cleanFoto }
                : w
            )
          : db.warga;

        setCurrentUser(updatedUser);
        try { localStorage.setItem('ert_digital_session_v3', JSON.stringify(updatedUser)); } catch {}
        commitDb(
          { ...db, users: nextUsers, warga: nextWarga },
          linkedWarga
            ? 'Profil, foto, telepon & password disimpan dan otomatis disinkronkan ke Data Warga!'
            : 'Profil, foto, telepon & password berhasil disimpan!'
        );
        setProfilEditOpen(false);
      };

      const handleSaveAppSettings = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!isAdmin) return;
        const cfgRow = {
          id: 'CFG-01',
          appName: String(settings.appName || 'E-RT DIGITAL').trim() || 'E-RT DIGITAL',
          wilayah: String(settings.wilayah || 'RT 008 / RW 012').trim() || 'RT 008 / RW 012',
          kodeSurat: String(settings.kodeSurat || 'RT008-RW012').trim() || 'RT008-RW012',
          ketuaRt: String(settings.ketuaRt || '').trim(),
          bendaharaRt: String(settings.bendaharaRt || '').trim(),
          tarifIuran: Number(settings.tarifIuran) || 0,
          logoData: settings.logoData || '',
          qrisData: settings.qrisData || '',
          qrisMerchant: String(settings.qrisMerchant || '').trim()
        };
        setSettings(prev => ({ ...prev, ...cfgRow }));
        commitDb({ ...db, settings: [cfgRow] }, 'Pengaturan identitas, logo & tampilan RT disimpan.');
      };

      useEffect(() => {
        try { localStorage.setItem('ert_digital_seen_v3', JSON.stringify(seenUpdates)); } catch {}
      }, [seenUpdates]);

      useEffect(() => {
        try {
          localStorage.setItem('ert_digital_standby_v3', String(loginStandby));
          if (loginStandby && currentUser) {
            localStorage.setItem('ert_digital_session_v3', JSON.stringify(currentUser));
          } else {
            localStorage.removeItem('ert_digital_session_v3');
          }
        } catch {}
      }, [loginStandby, currentUser]);

      // Tangkap pesan dari Service Worker saat notifikasi diketuk
      useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const menuParam = params.get('menu');
        if (menuParam) setActiveMenu(menuParam);

        if ('serviceWorker' in navigator) {
          const handler = (event) => {
            if (event.data?.type === 'OPEN_MENU_URL' && event.data?.url) {
              try {
                const u = new URL(event.data.url, window.location.origin);
                const target = u.searchParams.get('menu');
                if (target) setActiveMenu(target);
              } catch {}
            }
          };
          navigator.serviceWorker.addEventListener('message', handler);
          return () => navigator.serviceWorker.removeEventListener('message', handler);
        }
      }, []);

      const notify = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 3500);
      };

      const playNotifRing = () => {
        try {
          if (navigator.vibrate) {
            navigator.vibrate([250, 100, 250, 100, 350]);
          }
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          [880, 1175, 880, 1175].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.18);
            gain.gain.setValueAtTime(0.001, now + i * 0.18);
            gain.gain.exponentialRampToValueAtTime(0.28, now + i * 0.18 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.18 + 0.16);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.18);
            osc.stop(now + i * 0.18 + 0.17);
          });
        } catch {}
      };

      const triggerBrowserNotif = async (title, body, url = './') => {
        playNotifRing();
        if (typeof Notification === 'undefined') {
          notify('Browser ini tidak mendukung notifikasi pop-up.');
          return;
        }
        if (Notification.permission !== 'granted') {
          notify('Izin notifikasi browser belum aktif (status: ' + Notification.permission + ').');
          return;
        }
        try {
          if ('serviceWorker' in navigator) {
            let reg = await navigator.serviceWorker.getRegistration('/E-RT-Digital/');
            if (!reg) reg = await navigator.serviceWorker.getRegistration('./');
            if (!reg) reg = await navigator.serviceWorker.getRegistration();
            if (!reg) {
              reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
              await Promise.race([
                navigator.serviceWorker.ready,
                new Promise((resolve) => setTimeout(resolve, 2000))
              ]);
            }
            if (reg && reg.showNotification) {
              await reg.showNotification(title, {
                body,
                icon: './icon-192.png',
                badge: './badge-96.png',
                vibrate: [250, 100, 250, 100, 350],
                tag: 'ert-notif-' + Date.now(),
                renotify: true,
                requireInteraction: false,
                data: {
                  url: /^https?:\/\//i.test(url || '')
                    ? url
                    : 'https://rayanputraalmaher-sudo.github.io/E-RT-Digital/' + String(url || './').replace(/^\.\//, '')
                }
              });
              return;
            }
          }
          notify('Service Worker tidak tersedia untuk pop-up di Chrome Android.');
        } catch (err) {
          notify('Pop-up gagal: ' + (err?.message || 'Service Worker bermasalah'));
        }
      };

      const savePushTokenForUser = async (userObj) => {
        if (!userObj || !window.OneSignalDeferred) return;
        window.OneSignalDeferred.push(async function(OneSignal) {
          try {
            await OneSignal.User.addTags({
              role: String(userObj.role || 'WARGA').toUpperCase(),
              username: String(userObj.username || '')
            });
          } catch {}
        });
      };

      const requestNotifPermission = async () => {
        const showTestPopup = () => {
          triggerBrowserNotif(
            `Tes Notifikasi ${settings.appName || 'E-RT DIGITAL'}`,
            `Notifikasi layar utama ${settings.wilayah} aktif & berdering!`,
            './?menu=pengumuman'
          );
        };

        // 1. Minta izin browser native langsung (tidak terblokir antrean OneSignal)
        let perm = typeof Notification !== 'undefined' ? Notification.permission : 'denied';
        if (perm === 'default' && typeof Notification !== 'undefined') {
          try {
            perm = await Notification.requestPermission();
          } catch {}
        }
        setNotifPermission(perm);

        if (perm !== 'granted') {
          playNotifRing();
          notify('Izin notifikasi ditolak/belum aktif di browser HP Anda.');
          return;
        }

        // 2. Langsung bunyikan dering + tampilkan pop-up lokal & toast seketika
        showTestPopup();
        notify('Tes pop-up & dering dikirim! Menghubungkan ke OneSignal...');

        // 3. Sinkronkan tag ke OneSignal dengan batas waktu aman (tidak bikin macet)
        if (window.OneSignalDeferred) {
          let osDone = false;
          const osTimeout = setTimeout(() => {
            if (!osDone) {
              notify('Pop-up lokal berhasil! (SDK OneSignal belum merespons — cek jaringan/sw.js)');
            }
          }, 4000);

          window.OneSignalDeferred.push(async function(OneSignal) {
            osDone = true;
            clearTimeout(osTimeout);
            try {
              if (!OneSignal.Notifications.permission) {
                await OneSignal.Notifications.requestPermission();
              }
              if (currentUser) {
                await OneSignal.User.addTags({
                  role: String(currentUser.role || 'WARGA').toUpperCase(),
                  username: String(currentUser.username || '')
                });
              }
              if (OneSignal.User?.PushSubscription?.optIn) {
                await OneSignal.User.PushSubscription.optIn();
              }
              if (settings.gasUrl) {
                fetch(`${settings.gasUrl}?action=testnotif`).catch(() => {});
              }
              notify('Pop-up lokal & tes OneSignal berhasil dikirim!');
            } catch (err) {
              notify('Pop-up lokal tampil! (OneSignal error: ' + (err?.message || 'gagal') + ')');
            }
          });
        } else if (settings.gasUrl) {
          fetch(`${settings.gasUrl}?action=testnotif`).catch(() => {});
        }
      };

      useEffect(() => {
        if (currentUser && notifPermission === 'granted') {
          savePushTokenForUser(currentUser);
        }
      }, [currentUser, notifPermission]);

      useEffect(() => {
        if (!window.OneSignalDeferred) return;
        window.OneSignalDeferred.push(function(OneSignal) {
          try {
            OneSignal.Notifications.addEventListener('foregroundWillDisplay', () => {
              playNotifRing();
            });
          } catch {}
        });
      }, []);

      const isAdmin = currentUser && currentUser.role === 'ADMIN';
      const isWarga = currentUser && currentUser.role === 'WARGA';
      const canManageFinance = currentUser && !isWarga && (currentUser.role === 'ADMIN' || currentUser.role === 'BENDAHARA');
      const canManageAdmin = currentUser && !isWarga && (currentUser.role === 'ADMIN' || currentUser.role === 'SEKRETARIS');
      const canManageInventory = currentUser && !isWarga;

      useEffect(() => {
        if (isWarga && activeMenu === 'akun') {
          setActiveMenu('warga');
        }
      }, [isWarga, activeMenu]);

      const pushDbSnapshot = async (nextDb, successMsg, notifInfo = null, pushPayload = null) => {
        if (notifInfo) {
          triggerBrowserNotif(notifInfo.title, notifInfo.body, notifInfo.url || './');
        }
        if (!settings.gasUrl) {
          if (successMsg) notify(successMsg);
          return;
        }
        isSavingRef.current = true;
        lastSaveTimeRef.current = Date.now();
        setSyncStatus('Menyimpan...');
        try {
          await fetch(settings.gasUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ data: nextDb, push: pushPayload })
          });
          setSyncStatus('Tersinkron ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
          if (successMsg) notify(successMsg + ' (Tersinkron ke Sheets)');
        } catch {
          setSyncStatus('Lokal (Antre)');
          if (successMsg) notify(successMsg + ' (Tersimpan lokal)');
        } finally {
          lastSaveTimeRef.current = Date.now();
          setTimeout(() => {
            isSavingRef.current = false;
          }, 4000);
        }
      };

      const commitDb = (nextDb, successMsg, notifInfo = null, pushPayload = null) => {
        setDb(nextDb);
        pushDbSnapshot(nextDb, successMsg, notifInfo, pushPayload);
      };

      // --- NOTIFIKASI INFORMASI ADMIN & PENGADUAN WARGA ---
      const notifCounts = useMemo(() => {
        if (!currentUser) return { surat: 0, pengumuman: 0, kegiatan: 0, pengaduan: 0, total: 0 };
        const userSeen = seenUpdates[currentUser.id] || {};
        const myKK = normalizeKey(currentUser.no_kk);

        const suratCount = db.surat.filter(s => {
          const stamp = s.updated_at || s.tanggal || '';
          if (!isWarga) {
            return normalizeStatus(s.status) === 'Diajukan' && userSeen[`surat:${s.id}`] !== stamp;
          }
          const isMine = (myKK && normalizeKey(s.no_kk) === myKK) || s.pemohon === currentUser.nama;
          if (!isMine) return false;
          const hasUpdate = Boolean(s.isi_surat || s.lampiran_data || normalizeStatus(s.status) !== 'Diajukan');
          return hasUpdate && userSeen[`surat:${s.id}`] !== stamp;
        }).length;

        const pengumumanCount = db.pengumuman.filter(p => {
          const stamp = p.updated_at || p.tanggal || '';
          return userSeen[`pengumuman:${p.id}`] !== stamp;
        }).length;

        const kegiatanCount = db.kegiatan.filter(k => {
          const stamp = k.updated_at || k.tanggal || '';
          return userSeen[`kegiatan:${k.id}`] !== stamp;
        }).length;

        const pengaduanCount = db.pengaduan.filter(a => {
          const stamp = a.updated_at || a.tanggal || '';
          if (!isWarga) {
            return userSeen[`pengaduan:${a.id}`] !== stamp;
          }
          const isMine = (myKK && normalizeKey(a.no_kk) === myKK) || a.pelapor === currentUser.nama;
          if (!isMine) return false;
          const hasResponse = Boolean(a.tanggapan) || normalizeStatus(a.status) !== 'Diajukan';
          return hasResponse && userSeen[`pengaduan:${a.id}`] !== stamp;
        }).length;

        return {
          surat: suratCount,
          pengumuman: pengumumanCount,
          kegiatan: kegiatanCount,
          pengaduan: pengaduanCount,
          total: suratCount + pengumumanCount + kegiatanCount + pengaduanCount
        };
      }, [currentUser, isWarga, db.surat, db.pengumuman, db.kegiatan, db.pengaduan, seenUpdates]);

      useEffect(() => {
        if (!currentUser) return;
        if (notifCounts.total > prevNotifTotalRef.current && prevNotifTotalRef.current > 0) {
          const title = isWarga ? `Informasi Baru ${settings.wilayah}` : `Pengaduan / Update Warga`;
          const body = `Ada ${notifCounts.total} pembaruan belum dibaca.`;
          triggerBrowserNotif(title, body, isWarga ? './?menu=pengumuman' : './?menu=pengaduan');
        }
        prevNotifTotalRef.current = notifCounts.total;
      }, [notifCounts.total, currentUser, isWarga, settings.wilayah]);

      // Auto-pull awal saat aplikasi dibuka (termasuk SEBELUM login, agar warga baru langsung bisa login)
      useEffect(() => {
        if (!settings.gasUrl) return;
        let cancelled = false;
        (async () => {
          try {
            const res = await fetch(settings.gasUrl);
            const json = await res.json();
            if (!cancelled && json && json.data && !isSavingRef.current) {
              setDb(prev => ({
                ...prev,
                ...json.data,
                users: Array.isArray(json.data.users) && json.data.users.length > 0 ? json.data.users : prev.users,
                warga: Array.isArray(json.data.warga) && json.data.warga.length > 0 ? json.data.warga.map(w => ({ ...w, tanggal_lahir: normalizeDateInput(w.tanggal_lahir) })) : prev.warga,
                laporan_warga: Array.isArray(json.data.laporan_warga) ? json.data.laporan_warga : prev.laporan_warga,
                iuran: Array.isArray(json.data.iuran) ? json.data.iuran : prev.iuran
              }));
              if (Array.isArray(json.data.settings) && json.data.settings[0]) {
                const rc = json.data.settings[0];
                setSettings(prev => ({
                  ...prev,
                  appName: rc.appName || prev.appName,
                  wilayah: rc.wilayah || prev.wilayah,
                  kodeSurat: rc.kodeSurat || prev.kodeSurat,
                  ketuaRt: rc.ketuaRt || prev.ketuaRt,
                  bendaharaRt: rc.bendaharaRt || prev.bendaharaRt,
                  tarifIuran: rc.tarifIuran !== undefined && rc.tarifIuran !== '' ? Number(rc.tarifIuran) : prev.tarifIuran,
                  logoData: rc.logoData !== undefined ? rc.logoData : prev.logoData,
                  qrisData: rc.qrisData !== undefined ? rc.qrisData : prev.qrisData,
                  qrisMerchant: rc.qrisMerchant !== undefined ? rc.qrisMerchant : prev.qrisMerchant
                }));
              }
              setSyncStatus('Live ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
            }
          } catch {}
        })();
        return () => { cancelled = true; };
      }, [settings.gasUrl]);

      // Auto-poll dari Google Apps Script tiap 25 detik
      useEffect(() => {
        if (!currentUser || !settings.gasUrl) return;
        const timer = setInterval(async () => {
          if (isSavingRef.current || Date.now() - lastSaveTimeRef.current < 8000) return;
          try {
            const res = await fetch(settings.gasUrl);
            const json = await res.json();
            if (json && json.data && !isSavingRef.current) {
              setDb(prev => ({
                ...prev,
                ...json.data,
                users: Array.isArray(json.data.users) && json.data.users.length > 0 ? json.data.users : prev.users,
                warga: Array.isArray(json.data.warga) && json.data.warga.length > 0 ? json.data.warga.map(w => ({ ...w, tanggal_lahir: normalizeDateInput(w.tanggal_lahir) })) : prev.warga,
                laporan_warga: Array.isArray(json.data.laporan_warga) ? json.data.laporan_warga : prev.laporan_warga,
                iuran: Array.isArray(json.data.iuran) ? json.data.iuran : prev.iuran
              }));
              if (Array.isArray(json.data.settings) && json.data.settings[0]) {
                const rc = json.data.settings[0];
                setSettings(prev => ({
                  ...prev,
                  appName: rc.appName || prev.appName,
                  wilayah: rc.wilayah || prev.wilayah,
                  kodeSurat: rc.kodeSurat || prev.kodeSurat,
                  ketuaRt: rc.ketuaRt || prev.ketuaRt,
                  bendaharaRt: rc.bendaharaRt || prev.bendaharaRt,
                  tarifIuran: rc.tarifIuran !== undefined && rc.tarifIuran !== '' ? Number(rc.tarifIuran) : prev.tarifIuran,
                  logoData: rc.logoData !== undefined ? rc.logoData : prev.logoData,
                  qrisData: rc.qrisData !== undefined ? rc.qrisData : prev.qrisData,
                  qrisMerchant: rc.qrisMerchant !== undefined ? rc.qrisMerchant : prev.qrisMerchant
                }));
              }
              setSyncStatus('Live ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
            }
          } catch {}
        }, 25000);
        return () => clearInterval(timer);
      }, [currentUser, settings.gasUrl]);

      const markMenuAsSeen = (menuId) => {
        if (!currentUser) return;
        const nextForUser = { ...(seenUpdates[currentUser.id] || {}) };
        if (menuId === 'surat') {
          db.surat.forEach(s => { nextForUser[`surat:${s.id}`] = s.updated_at || s.tanggal || ''; });
        } else if (menuId === 'pengumuman') {
          db.pengumuman.forEach(p => { nextForUser[`pengumuman:${p.id}`] = p.updated_at || p.tanggal || ''; });
        } else if (menuId === 'kegiatan') {
          db.kegiatan.forEach(k => { nextForUser[`kegiatan:${k.id}`] = k.updated_at || k.tanggal || ''; });
        } else if (menuId === 'pengaduan') {
          db.pengaduan.forEach(a => { nextForUser[`pengaduan:${a.id}`] = a.updated_at || a.tanggal || ''; });
        }
        setSeenUpdates(prev => ({ ...prev, [currentUser.id]: nextForUser }));
      };

      const handleSelectMenu = (menuId) => {
        setActiveMenu(menuId);
        setSidebarOpen(false);
        markMenuAsSeen(menuId);
      };

      const isItemUnread = (category, item) => {
        if (!currentUser) return false;
        const stamp = item.updated_at || item.tanggal || '';
        const seenStamp = (seenUpdates[currentUser.id] || {})[`${category}:${item.id}`];
        if (seenStamp === stamp) return false;
        if (!isWarga) return category === 'pengaduan' || category === 'surat';
        if (category === 'pengumuman' || category === 'kegiatan') return true;
        if (category === 'pengaduan') return Boolean(item.tanggapan) || normalizeStatus(item.status) !== 'Diajukan';
        if (category === 'surat') return Boolean(item.isi_surat || item.lampiran_data) || normalizeStatus(item.status) !== 'Diajukan';
        return false;
      };

      // --- FILE HELPER ---
      const downloadFile = (filename, content, mime = 'text/csv;charset=utf-8;') => {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      };

      const triggerDataUrlDownload = (dataUrl, filename) => {
        if (!dataUrl) return;
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = filename || 'dokumen_surat';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      };

      const printReportHtml = (title, bodyHtml, fallbackFilename, landscape = false) => {
        const fullHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: A4 ${landscape ? 'landscape' : 'portrait'}; margin: 12mm; }
    body { font-family: Arial, sans-serif; color: #1e293b; font-size: 11px; margin: 0; padding: 14px; }
    .kop { text-align: center; border-bottom: 2px solid #0f766e; padding-bottom: 10px; margin-bottom: 14px; }
    .kop h3 { margin: 0; font-size: 11px; color: #0f766e; letter-spacing: 1px; }
    .kop h1 { margin: 4px 0; font-size: 16px; }
    .kop p { margin: 0; font-size: 10px; color: #64748b; }
    .cards { display: flex; gap: 10px; margin-bottom: 14px; }
    .card { flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; background: #f8fafc; }
    .card small { display: block; color: #64748b; font-size: 10px; }
    .card strong { font-size: 13px; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 10px; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 6px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; font-weight: bold; }
    .box-surat { border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; background: #ffffff; line-height: 1.65; margin: 14px 0; white-space: pre-line; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
    .ttd { display: flex; justify-content: space-between; margin-top: 28px; page-break-inside: avoid; }
    .ttd div { width: 42%; text-align: center; }
    .ttd .space { height: 50px; }
    .toolbar { background: #0f766e; color: white; padding: 10px 14px; border-radius: 8px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; }
    .toolbar button { background: white; color: #0f766e; border: none; padding: 6px 12px; border-radius: 6px; font-weight: bold; cursor: pointer; }
    @media print { .toolbar { display: none !important; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="toolbar">
    <span>Dokumen Siap Cetak / Simpan sebagai PDF</span>
    <button onclick="window.print()">Cetak / Simpan PDF</button>
  </div>
  ${bodyHtml}
</body>
</html>`;

        try {
          const win = window.open('', '_blank');
          if (win && win.document) {
            win.document.open();
            win.document.write(fullHtml);
            win.document.close();
            setTimeout(() => {
              try { win.focus(); win.print(); } catch {}
            }, 400);
            notify('Jendela cetak PDF dibuka. Pilih "Simpan sebagai PDF".');
            return;
          }
        } catch {}

        downloadFile(fallbackFilename, fullHtml, 'text/html;charset=utf-8;');
        notify('Popup diblokir browser: file dokumen cetak (.html) diunduh—buka lalu pilih Print / Save as PDF.');
      };

      const handleDownloadSurat = (s) => {
        if (s.lampiran_data) {
          triggerDataUrlDownload(s.lampiran_data, s.lampiran_nama || `${s.id}_dokumen`);
          notify(`Dokumen "${s.lampiran_nama || s.jenis}" diunduh.`);
          return;
        }
        const defaultBody = `Kepada Yth.\n${s.pemohon}\nNo. KK: ${s.no_kk || '-'}\n\nDengan hormat,\nPengurus ${settings.wilayah} menerangkan bahwa permohonan ${s.jenis} untuk keperluan "${s.keperluan}" telah diproses dengan status: ${normalizeStatus(s.status)}.`;
        const bodyHtml = `
          <div class="kop">
            ${settings.logoData ? `<img src="${settings.logoData}" alt="Logo" style="height:52px;margin:0 auto 6px;display:block;object-fit:contain;" />` : ''}
            <h3>PENGURUS ${escapeHtml(settings.wilayah.toUpperCase())}</h3>
            <h1>${escapeHtml(s.jenis.toUpperCase())}</h1>
            <p>Nomor Surat: <strong>${escapeHtml(s.nomor_surat || '-')}</strong> • Tanggal: ${escapeHtml(s.tanggal)}</p>
          </div>
          <p><strong>Pemohon:</strong> ${escapeHtml(s.pemohon)} &nbsp;|&nbsp; <strong>No. KK:</strong> ${escapeHtml(s.no_kk || '-')} &nbsp;|&nbsp; <strong>Status:</strong> ${escapeHtml(normalizeStatus(s.status))}</p>
          <div class="box-surat">${escapeHtml(s.isi_surat || defaultBody)}</div>
          <div class="ttd">
            <div><p>Pemohon,</p><div class="space"></div><strong>${escapeHtml(s.pemohon)}</strong></div>
            <div><p>Mengetahui,<br/>Ketua ${escapeHtml(settings.wilayah)}</p><div class="space"></div><strong>${escapeHtml(settings.ketuaRt)}</strong></div>
          </div>`;
        printReportHtml(s.jenis, bodyHtml, `Surat_${s.id}_${slugUsername(s.pemohon)}.html`);
      };

      // --- CRUD AKUN PENGURUS (KHUSUS ADMIN) ---
      const openAddAkunPengurus = () => {
        if (!isAdmin) {
          notify('Hanya ADMIN yang dapat menambah akun pengurus.');
          return;
        }
        setEditingAkun({ id: null, warga_id: '', username: '', pin: '', nama: '', role: 'BENDAHARA', no_kk: '', lockRole: false });
      };

      const openEditAkun = (acc) => {
        if (!isAdmin) {
          notify('Hanya ADMIN yang dapat mengedit akun pengguna.');
          return;
        }
        setEditingAkun({ ...acc, lockRole: acc.role === 'WARGA' });
      };

      const handleSaveAkun = (e) => {
        e.preventDefault();
        if (!isAdmin || !editingAkun) return;
        const username = String(editingAkun.username || '').trim();
        const pin = String(editingAkun.pin || '').trim();
        const nama = String(editingAkun.nama || '').trim();
        const role = ['ADMIN', 'BENDAHARA', 'SEKRETARIS', 'WARGA'].includes(editingAkun.role) ? editingAkun.role : 'BENDAHARA';
        const noKK = String(editingAkun.no_kk || '').trim();

        if (!username || !pin || !nama) {
          notify('Nama lengkap, username, dan PIN wajib diisi.');
          return;
        }
        if (db.users.some(u => u.username.toLowerCase() === username.toLowerCase() && u.id !== editingAkun.id)) {
          notify('Username tersebut sudah dipakai akun lain.');
          return;
        }

        const isNew = !editingAkun.id;
        const record = {
          id: editingAkun.id || ('USR-' + Date.now().toString().slice(-5)),
          warga_id: editingAkun.warga_id || '',
          username,
          pin,
          nama,
          role,
          no_kk: noKK || '-'
        };
        const nextUsers = isNew ? [...db.users, record] : db.users.map(u => (u.id === record.id ? record : u));
        const nextWarga = role === 'WARGA' && record.warga_id
          ? db.warga.map(w => (String(w.id) === String(record.warga_id) ? { ...w, kepala_keluarga: nama } : w))
          : db.warga;
        const nextIuran = role === 'WARGA' && record.warga_id
          ? db.iuran.map(i => (String(i.warga_id) === String(record.warga_id) ? { ...i, kepala_keluarga: nama } : i))
          : db.iuran;

        const nextDb = { ...db, users: nextUsers, warga: nextWarga, iuran: nextIuran };
        if (currentUser && currentUser.id === record.id) setCurrentUser(record);
        setEditingAkun(null);
        commitDb(nextDb, isNew ? 'Akun pengguna baru ditambahkan.' : 'Data akun pengguna diperbarui.');
      };

      const handleConfirmDeleteAkun = () => {
        if (!isAdmin || !deletingAkun) return;
        if (currentUser && deletingAkun.id === currentUser.id) {
          notify('Akun yang sedang digunakan tidak bisa dihapus.');
          setDeletingAkun(null);
          return;
        }
        const target = deletingAkun;
        const nextDb = { ...db, users: db.users.filter(u => u.id !== target.id) };
        setDeletingAkun(null);
        commitDb(nextDb, `Akun ${target.nama} (${target.username}) dihapus.`);
      };

      const filteredAkun = useMemo(() => {
        const q = akunSearch.trim().toLowerCase();
        return db.users.filter(u => {
          if (!q) return true;
          return (
            String(u.nama || '').toLowerCase().includes(q) ||
            String(u.username || '').toLowerCase().includes(q) ||
            String(u.role || '').toLowerCase().includes(q) ||
            String(u.no_kk || '').toLowerCase().includes(q)
          );
        });
      }, [db.users, akunSearch]);

      // --- CRUD WARGA + EDIT DATA, USERNAME & PIN SENDIRI OLEH WARGA ---
      const canEditWargaRecord = (w) => {
        if (!currentUser) return false;
        if (canManageAdmin) return true;
        if (isWarga) {
          if (currentUser.warga_id && String(w.id) === String(currentUser.warga_id)) return true;
          const myKK = normalizeKey(currentUser.no_kk);
          return (myKK && normalizeKey(w.no_kk) === myKK) || w.kepala_keluarga === currentUser.nama;
        }
        return false;
      };

      const openAddWarga = () => {
        if (!canManageAdmin) {
          notify('Hanya akun ADMIN atau SEKRETARIS yang dapat menambah data warga baru.');
          return;
        }
        setShowSelfPin(false);
        setEditingWarga({
          id: null,
          originalNoKK: '',
          no_kk: '',
          no_ktp: '',
          kepala_keluarga: '',
          tempat_lahir: '',
          tanggal_lahir: '',
          alamat_ktp: '',
          alamat_domisili: '',
          blok: '',
          anggota: 3,
          telepon: '',
          status: 'Tetap',
          isSelfEdit: false,
          buatAkunWarga: true,
          akunUsername: '',
          akunPin: '123456',
          selfUsername: '',
          selfPin: ''
        });
      };

      const openEditWarga = (w) => {
        if (!canEditWargaRecord(w)) {
          notify('Anda hanya dapat melengkapi atau mengubah data keluarga Anda sendiri.');
          return;
        }
        const linkedUser = findLinkedWargaUser(db.users, w, db.warga) || (isWarga ? currentUser : null);
        const domisili = getAlamatDomisili(w);
        const ktp = getAlamatKtp(w);
        setShowSelfPin(false);
        setEditingWarga({
          ...w,
          no_ktp: w.no_ktp || '',
          tempat_lahir: w.tempat_lahir || '',
          tanggal_lahir: normalizeDateInput(w.tanggal_lahir || ''),
          alamat_ktp: ktp,
          alamat_domisili: domisili,
          blok: domisili,
          originalNoKK: w.no_kk,
          isSelfEdit: Boolean(isWarga),
          buatAkunWarga: Boolean(linkedUser),
          akunUsername: linkedUser ? linkedUser.username : makeUniqueUsername(w.kepala_keluarga, db.users, null),
          akunPin: linkedUser ? linkedUser.pin : '123456',
          selfUsername: linkedUser ? linkedUser.username : (currentUser?.username || ''),
          selfPin: linkedUser ? linkedUser.pin : (currentUser?.pin || '')
        });
      };

      const handleSaveWarga = (e) => {
        e.preventDefault();
        if (!editingWarga || !currentUser) return;
        const noKK = isWarga ? String(editingWarga.originalNoKK || editingWarga.no_kk || '').trim() : String(editingWarga.no_kk || '').trim();
        const noKTP = String(editingWarga.no_ktp || '').replace(/\D/g, '').trim();
        const kepala = String(editingWarga.kepala_keluarga || '').trim();
        const tempatLahir = String(editingWarga.tempat_lahir || '').trim();
        const tanggalLahir = String(editingWarga.tanggal_lahir || '').trim();
        const alamatKtp = String(editingWarga.alamat_ktp || '').trim();
        const alamatDomisili = String(editingWarga.alamat_domisili || editingWarga.blok || '').trim();
        const anggota = Math.max(1, Number(editingWarga.anggota) || 1);
        const telepon = String(editingWarga.telepon || '').trim();
        const status = editingWarga.status === 'Kontrak' ? 'Kontrak' : 'Tetap';

        if (!noKK || !noKTP || !kepala || !tempatLahir || !tanggalLahir || !alamatKtp || !alamatDomisili) {
          notify('No KK, No KTP, Nama, TTL, Alamat KTP, dan Alamat Domisili wajib diisi.');
          return;
        }
        if (noKTP.length !== 16) {
          notify('Nomor KTP (NIK) harus 16 digit angka.');
          return;
        }
        const duplicateNik = db.warga.find(
          item => String(item.no_ktp || '').replace(/\D/g, '') === noKTP && item.id !== editingWarga.id
        );
        if (duplicateNik) {
          notify(`No. KTP sudah terdaftar atas nama ${duplicateNik.kepala_keluarga}.`);
          return;
        }

        const isNew = !editingWarga.id && canManageAdmin;
        const record = {
          id: editingWarga.id || ('WRG-' + Date.now().toString().slice(-5)),
          no_kk: noKK,
          no_ktp: noKTP,
          kepala_keluarga: kepala,
          tempat_lahir: tempatLahir,
          tanggal_lahir: tanggalLahir,
          alamat_ktp: alamatKtp,
          alamat_domisili: alamatDomisili,
          blok: alamatDomisili,
          anggota,
          telepon,
          status
        };

        const nextWarga = isNew ? [...db.warga, record] : db.warga.map(item => (item.id === record.id ? record : item));

        // Sinkronisasi baris iuran berdasarkan warga_id
        const existingMatch = db.iuran.find(i => String(i.warga_id || '') === String(record.id));
        const baseIuran = existingMatch || {
          id: 'IUR-' + record.id,
          warga_id: record.id,
          jan: false, feb: false, mar: false, apr: false, mei: false, jun: false,
          jul: false, agu: false, sep: false, okt: false, nov: false, des: false,
          manualNominal: null, catatan: ''
        };

        const updatedIuranRow = {
          ...baseIuran,
          id: existingMatch ? existingMatch.id : ('IUR-' + record.id),
          warga_id: record.id,
          no_kk: record.no_kk,
          kepala_keluarga: record.kepala_keluarga,
          blok: record.alamat_domisili
        };

        const nextIuran = existingMatch
          ? db.iuran.map(i => (String(i.warga_id || '') === String(record.id) ? updatedIuranRow : i))
          : [...db.iuran, updatedIuranRow];

        let nextUsers = db.users;
        if (isWarga) {
          const cleanSelfUser = String(editingWarga.selfUsername || currentUser.username || '').trim().toLowerCase().replace(/\s+/g, '_');
          const cleanSelfPin = String(editingWarga.selfPin || currentUser.pin || '').trim();

          if (!cleanSelfUser) {
            notify('Username akun warga wajib diisi.');
            return;
          }
          if (!/^\d{6}$/.test(cleanSelfPin)) {
            notify('PIN keamanan harus 6 digit angka.');
            return;
          }
          const usernameTaken = db.users.some(
            u => String(u.username || '').toLowerCase() === cleanSelfUser && u.id !== currentUser.id
          );
          if (usernameTaken) {
            notify('Username tersebut sudah dipakai warga/pengurus lain. Silakan pilih username lain.');
            return;
          }

          nextUsers = db.users.map(u => {
            const matchSelf = u.id === currentUser.id || (u.role === 'WARGA' && String(u.warga_id || '') === String(record.id));
            return matchSelf
              ? { ...u, warga_id: record.id, nama: kepala, username: cleanSelfUser, pin: cleanSelfPin }
              : u;
          });

          if (currentUser.role === 'WARGA') {
            setCurrentUser(prev =>
              prev ? { ...prev, warga_id: record.id, nama: kepala, username: cleanSelfUser, pin: cleanSelfPin } : prev
            );
          }
        } else {
          const wantAccount = Boolean(editingWarga.buatAkunWarga);
          const existingLinkedUser = findLinkedWargaUser(db.users, record, db.warga);
          const chosenUsername = makeUniqueUsername(editingWarga.akunUsername || kepala, db.users, existingLinkedUser?.id);
          const chosenPin = String(editingWarga.akunPin || '').trim();

          if (wantAccount) {
            if (!chosenPin) {
              notify('PIN akun warga wajib diisi.');
              return;
            }
            if (existingLinkedUser) {
              nextUsers = db.users.map(u =>
                u.id === existingLinkedUser.id
                  ? { ...u, warga_id: record.id, nama: kepala, username: chosenUsername, pin: chosenPin, role: 'WARGA', no_kk: noKK }
                  : u
              );
            } else {
              nextUsers = [
                ...db.users,
                {
                  id: 'USR-' + Date.now().toString().slice(-5) + '-' + Math.floor(Math.random() * 90 + 10),
                  warga_id: record.id,
                  username: chosenUsername,
                  pin: chosenPin,
                  nama: kepala,
                  role: 'WARGA',
                  no_kk: noKK
                }
              ];
            }
          } else if (existingLinkedUser) {
            nextUsers = db.users.filter(u => u.id !== existingLinkedUser.id);
          }
        }

        const nextDb = { ...db, warga: nextWarga, iuran: nextIuran, users: nextUsers };
        setEditingWarga(null);
        commitDb(nextDb, isWarga ? 'Data keluarga, username & PIN Anda berhasil diperbarui.' : (isNew ? 'Data warga & akun ditambahkan.' : 'Data warga diperbarui.'));
      };

      const handleConfirmDeleteWarga = () => {
        if (!deletingWarga || !canManageAdmin) return;
        const target = deletingWarga;
        const linkedUser = findLinkedWargaUser(db.users, target, db.warga);
        const nextDb = {
          ...db,
          warga: db.warga.filter(item => item.id !== target.id),
          iuran: db.iuran.filter(item => String(item.warga_id || '') !== String(target.id)),
          users: linkedUser ? db.users.filter(u => u.id !== linkedUser.id) : db.users
        };
        setDeletingWarga(null);
        commitDb(nextDb, `Data warga ${target.kepala_keluarga} dihapus.`);
      };

      // --- LAPORAN & SIMPAN ARSIP SEMUA WARGA DI AKUN ADMIN ---
      const openWargaReportPreview = () => {
        if (isWarga) return;
        const todayLabel = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
        setWargaReportTitle(`Laporan Data Seluruh Warga - ${todayLabel}`);
        setWargaReportModal(true);
      };

      const buildWargaSnapshotRows = (sourceWargaList) => {
        return sourceWargaList.map((w, idx) => {
          const usia = calculateAge(w.tanggal_lahir);
          return {
            no: idx + 1,
            id: w.id,
            no_kk: w.no_kk || '-',
            no_ktp: w.no_ktp || '-',
            kepala_keluarga: w.kepala_keluarga || '-',
            tempat_lahir: w.tempat_lahir || '',
            tanggal_lahir: w.tanggal_lahir || '',
            ttl: formatTTL(w.tempat_lahir, w.tanggal_lahir),
            usia: usia !== null ? `${usia} Tahun` : '-',
            alamat_ktp: getAlamatKtp(w) || '-',
            alamat_domisili: getAlamatDomisili(w) || '-',
            anggota: Number(w.anggota) || 0,
            telepon: w.telepon || '-',
            status: w.status || 'Tetap'
          };
        });
      };

      const handleSaveWargaReportToAdmin = () => {
        if (!currentUser || isWarga) return;
        const rows = buildWargaSnapshotRows(db.warga);
        const totalKK = rows.length;
        const totalJiwa = rows.reduce((s, r) => s + (Number(r.anggota) || 0), 0);
        const wargaTetap = rows.filter(r => r.status === 'Tetap').length;
        const wargaKontrak = rows.filter(r => r.status === 'Kontrak').length;
        const now = new Date();
        const defaultTitle = `Laporan Data Warga (${now.toLocaleDateString('id-ID')})`;

        const snapshot = {
          id: 'LAP-WRG-' + Date.now().toString().slice(-6),
          judul: String(wargaReportTitle || defaultTitle).trim() || defaultTitle,
          tanggal_simpan: now.toISOString(),
          tanggal_label: now.toLocaleString('id-ID', {
            day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
          }),
          disimpan_oleh: `${currentUser.nama} (${currentUser.role})`,
          wilayah: settings.wilayah,
          total_kk: totalKK,
          total_jiwa: totalJiwa,
          warga_tetap: wargaTetap,
          warga_kontrak: wargaKontrak,
          data_json: JSON.stringify(rows)
        };

        const nextDb = {
          ...db,
          laporan_warga: [snapshot, ...(db.laporan_warga || [])]
        };
        commitDb(nextDb, 'Laporan seluruh data warga berhasil disimpan ke arsip akun admin.');
        setWargaReportModal(false);
        setSelectedSavedWargaReport(snapshot);
        setWargaArchiveModal(true);
      };

      const handleDeleteSavedWargaReport = (repId) => {
        if (!isAdmin) {
          notify('Hanya ADMIN yang dapat menghapus arsip laporan.');
          return;
        }
        const nextList = (db.laporan_warga || []).filter(r => r.id !== repId);
        if (selectedSavedWargaReport?.id === repId) {
          setSelectedSavedWargaReport(nextList[0] || null);
        }
        commitDb({ ...db, laporan_warga: nextList }, 'Arsip laporan warga dihapus.');
      };

      const exportWargaCSV = (rowsList, reportLabel = 'Laporan_Data_Warga') => {
        const lines = [
          [`${reportLabel.toUpperCase()} - ${settings.wilayah}`],
          [`Ketua RT: ${settings.ketuaRt}`, `Dicetak: ${new Date().toLocaleDateString('id-ID')}`],
          [],
          ['No', 'No KK', 'No KTP (NIK)', 'Nama Kepala Keluarga', 'Tempat Tanggal Lahir (TTL)', 'Usia', 'Alamat Sesuai KTP', 'Alamat Domisili', 'Jumlah Anggota', 'No WA/Telepon', 'Status']
        ];
        rowsList.forEach((r, idx) => {
          lines.push([
            idx + 1,
            r.no_kk,
            r.no_ktp,
            `"${String(r.kepala_keluarga || '').replace(/"/g, '""')}"`,
            `"${String(r.ttl || '').replace(/"/g, '""')}"`,
            `"${String(r.usia || '').replace(/"/g, '""')}"`,
            `"${String(r.alamat_ktp || '').replace(/"/g, '""')}"`,
            `"${String(r.alamat_domisili || '').replace(/"/g, '""')}"`,
            r.anggota,
            r.telepon || '-',
            r.status
          ]);
        });
        const safeName = reportLabel.replace(/[^a-zA-Z0-9]+/g, '_');
        downloadFile(`${safeName}_${settings.wilayah.replace(/[^a-zA-Z0-9]/g, '')}.csv`, lines.map(x => x.join(',')).join('\n'));
        notify('File CSV Laporan Seluruh Warga diunduh.');
      };

      const handlePrintWargaReport = (rowsList, titleText, metaInfo = '') => {
        const totalKK = rowsList.length;
        const totalJiwa = rowsList.reduce((s, r) => s + (Number(r.anggota) || 0), 0);
        const tetapCount = rowsList.filter(r => r.status === 'Tetap').length;
        const kontrakCount = rowsList.filter(r => r.status === 'Kontrak').length;

        const rowsHtml = rowsList.map((r, idx) => `<tr>
          <td class="text-center">${idx + 1}</td>
          <td><strong>${escapeHtml(r.kepala_keluarga)}</strong><br/><small style="color:#64748b">KK: ${escapeHtml(r.no_kk)}<br/>NIK: ${escapeHtml(r.no_ktp)}</small></td>
          <td>${escapeHtml(r.ttl)}<br/><strong>Usia: ${escapeHtml(r.usia)}</strong></td>
          <td>${escapeHtml(r.alamat_ktp)}</td>
          <td>${escapeHtml(r.alamat_domisili)}</td>
          <td class="text-center">${escapeHtml(String(r.anggota))} Jiwa<br/><small>${escapeHtml(r.status)}</small></td>
          <td>${escapeHtml(r.telepon || '-')}</td>
        </tr>`).join('');

        const bodyHtml = `
          <div class="kop">
            ${settings.logoData ? `<img src="${settings.logoData}" alt="Logo" style="height:52px;margin:0 auto 6px;display:block;object-fit:contain;" />` : ''}
            <h3>PENGURUS ${escapeHtml(settings.wilayah.toUpperCase())}</h3>
            <h1>${escapeHtml(titleText.toUpperCase())}</h1>
            <p>${escapeHtml(metaInfo || `Dicetak pada: ${new Date().toLocaleDateString('id-ID')} • Ketua RT: ${settings.ketuaRt}`)}</p>
          </div>
          <div class="cards">
            <div class="card"><small>Total Kepala Keluarga</small><strong>${totalKK} KK</strong></div>
            <div class="card"><small>Total Jiwa Tercatat</small><strong style="color:#0f766e">${totalJiwa} Jiwa</strong></div>
            <div class="card"><small>Status Tetap / Kontrak</small><strong>${tetapCount} Tetap • ${kontrakCount} Kontrak</strong></div>
          </div>
          <table>
            <thead>
              <tr>
                <th class="text-center">No</th>
                <th>Nama / No. KK / No. KTP</th>
                <th>TTL & Usia</th>
                <th>Alamat Sesuai KTP</th>
                <th>Alamat Domisili</th>
                <th class="text-center">Anggota & Status</th>
                <th>No. HP/WA</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div class="ttd">
            <div><p>Mengetahui,<br/>Ketua ${escapeHtml(settings.wilayah)}</p><div class="space"></div><strong>${escapeHtml(settings.ketuaRt)}</strong></div>
            <div><p>Administrasi Data Warga,<br/>Pengurus ${escapeHtml(settings.wilayah)}</p><div class="space"></div><strong>${escapeHtml(currentUser?.nama || settings.ketuaRt)}</strong></div>
          </div>`;

        printReportHtml(titleText, bodyHtml, `Laporan_Data_Warga_${settings.wilayah.replace(/[^a-zA-Z0-9]/g, '')}.html`, true);
      };

      // --- CRUD PENGADUAN ---
      const canEditItemByOwner = (item, ownerNameField = 'pelapor') => {
        if (!currentUser) return false;
        if (!isWarga) return true;
        const myKK = normalizeKey(currentUser.no_kk);
        return (myKK && normalizeKey(item.no_kk) === myKK) || item[ownerNameField] === currentUser.nama;
      };

      const openAddPengaduan = () => {
        setEditingPengaduan({
          id: null,
          tanggal: '2026-12-08',
          no_kk: currentUser?.no_kk || '',
          pelapor: currentUser?.nama || '',
          judul: '',
          deskripsi: '',
          status: 'Diajukan',
          tanggapan: ''
        });
      };

      const openEditPengaduan = (item) => {
        if (!canEditItemByOwner(item, 'pelapor')) {
          notify('Anda hanya dapat mengubah pengaduan milik Anda sendiri.');
          return;
        }
        setEditingPengaduan({ ...item, status: normalizeStatus(item.status) });
      };

      const handleSavePengaduan = (e) => {
        e.preventDefault();
        if (!editingPengaduan || !currentUser) return;
        const judul = String(editingPengaduan.judul || '').trim();
        const deskripsi = String(editingPengaduan.deskripsi || '').trim();
        if (!judul || !deskripsi) {
          notify('Judul dan uraian pengaduan wajib diisi.');
          return;
        }
        const isNew = !editingPengaduan.id;
        const nextStatus = isWarga ? (isNew ? 'Diajukan' : normalizeStatus(editingPengaduan.status)) : normalizeStatus(editingPengaduan.status);
        const record = {
          id: editingPengaduan.id || ('ADU-' + Date.now().toString().slice(-5)),
          tanggal: editingPengaduan.tanggal || '2026-12-08',
          no_kk: editingPengaduan.no_kk || currentUser.no_kk || '-',
          pelapor: isNew ? currentUser.nama : (editingPengaduan.pelapor || currentUser.nama),
          judul,
          deskripsi,
          status: nextStatus,
          tanggapan: isWarga ? (editingPengaduan.tanggapan || '') : String(editingPengaduan.tanggapan || '').trim(),
          updated_at: new Date().toISOString()
        };
        const nextList = isNew ? [record, ...db.pengaduan] : db.pengaduan.map(x => (x.id === record.id ? record : x));
        setEditingPengaduan(null);
        const notifInfo = isWarga && isNew
          ? { title: `Pengaduan Warga: ${judul}`, body: `Dari ${record.pelapor}`, url: './?menu=pengaduan' }
          : (!isWarga && record.tanggapan
              ? { title: `Tanggapan Pengaduan: ${judul}`, body: record.tanggapan, url: './?menu=pengaduan' }
              : null);
        const pushPayload = isWarga && isNew
          ? { roles: ['ADMIN', 'BENDAHARA', 'SEKRETARIS'], title: `Pengaduan Warga: ${judul}`, body: `Dari ${record.pelapor}`, url: './?menu=pengaduan' }
          : (!isWarga && record.tanggapan
              ? { roles: ['WARGA'], title: `Tanggapan Pengaduan: ${judul}`, body: record.tanggapan, url: './?menu=pengaduan' }
              : null);
        commitDb({ ...db, pengaduan: nextList }, isNew ? 'Pengaduan berhasil dikirim.' : 'Pengaduan & tanggapan diperbarui.', notifInfo, pushPayload);
      };

      const handleQuickStatusPengaduan = (item, statusBaru) => {
        if (isWarga) return;
        const nextList = db.pengaduan.map(x =>
          x.id === item.id ? { ...x, status: statusBaru, updated_at: new Date().toISOString() } : x
        );
        commitDb({ ...db, pengaduan: nextList }, `Status pengaduan diubah ke "${statusBaru}".`);
      };

      const handleConfirmDeletePengaduan = () => {
        if (!deletingPengaduan) return;
        const target = deletingPengaduan;
        const nextDb = { ...db, pengaduan: db.pengaduan.filter(x => x.id !== target.id) };
        setDeletingPengaduan(null);
        commitDb(nextDb, 'Pengaduan dihapus.');
      };

      // --- CRUD BUKU TAMU ---
      const openAddTamu = () => {
        setEditingTamu({
          id: null,
          tanggal: '2026-12-08',
          no_kk: currentUser?.no_kk || '',
          pelapor: currentUser?.nama || '',
          nama: '',
          tujuan: '',
          keperluan: '',
          jam_masuk: new Date().toTimeString().slice(0, 5)
        });
      };

      const openEditTamu = (item) => {
        if (!canEditItemByOwner(item, 'pelapor')) {
          notify('Anda hanya dapat mengubah entri buku tamu yang Anda catat.');
          return;
        }
        setEditingTamu({ ...item });
      };

      const handleSaveTamu = (e) => {
        e.preventDefault();
        if (!editingTamu || !currentUser) return;
        const nama = String(editingTamu.nama || '').trim();
        const tujuan = String(editingTamu.tujuan || '').trim();
        const keperluan = String(editingTamu.keperluan || '').trim();
        if (!nama || !tujuan || !keperluan) {
          notify('Nama tamu, tujuan, dan keperluan wajib diisi.');
          return;
        }
        const isNew = !editingTamu.id;
        const record = {
          id: editingTamu.id || ('TMU-' + Date.now().toString().slice(-5)),
          tanggal: editingTamu.tanggal || '2026-12-08',
          no_kk: editingTamu.no_kk || currentUser.no_kk || '-',
          pelapor: isNew ? currentUser.nama : (editingTamu.pelapor || currentUser.nama),
          nama,
          tujuan,
          keperluan,
          jam_masuk: editingTamu.jam_masuk || '08:00',
          updated_at: new Date().toISOString()
        };
        const nextList = isNew ? [record, ...db.tamu] : db.tamu.map(x => (x.id === record.id ? record : x));
        setEditingTamu(null);
        commitDb({ ...db, tamu: nextList }, isNew ? 'Data tamu ditambahkan.' : 'Data tamu diperbarui.');
      };

      const handleConfirmDeleteTamu = () => {
        if (!deletingTamu) return;
        const target = deletingTamu;
        const nextDb = { ...db, tamu: db.tamu.filter(x => x.id !== target.id) };
        setDeletingTamu(null);
        commitDb(nextDb, 'Data tamu dihapus.');
      };

      // --- CRUD LAYANAN SURAT ---
      const openAddSurat = () => {
        setEditingSurat({
          id: null,
          tanggal: '2026-12-08',
          no_kk: currentUser?.no_kk || '',
          pemohon: currentUser?.nama || '',
          jenis: 'Surat Pengantar Domisili',
          keperluan: '',
          status: 'Diajukan',
          nomor_surat: '',
          isi_surat: '',
          lampiran_nama: '',
          lampiran_data: ''
        });
      };

      const openEditSurat = (item) => {
        if (isWarga && !canEditItemByOwner(item, 'pemohon')) {
          notify('Anda hanya dapat mengubah pengajuan surat milik Anda.');
          return;
        }
        setEditingSurat({ ...item, status: normalizeStatus(item.status) });
      };

      const handleSuratFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 2.5 * 1024 * 1024) {
          notify('Ukuran file maksimal 2,5 MB agar penyimpanan tetap ringan.');
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          setEditingSurat(prev => ({
            ...prev,
            lampiran_nama: file.name,
            lampiran_data: String(reader.result || ''),
            status: prev.status === 'Diajukan' ? 'Selesai' : prev.status
          }));
          notify(`Dokumen "${file.name}" siap dilampirkan.`);
        };
        reader.readAsDataURL(file);
      };

      const handleSaveSurat = (e) => {
        e.preventDefault();
        if (!editingSurat || !currentUser) return;
        const jenis = String(editingSurat.jenis || '').trim();
        const keperluan = String(editingSurat.keperluan || '').trim();
        if (!jenis || !keperluan) {
          notify('Jenis surat dan keperluan wajib diisi.');
          return;
        }
        const isNew = !editingSurat.id;
        const nextStatus = isWarga ? (isNew ? 'Diajukan' : normalizeStatus(editingSurat.status)) : normalizeStatus(editingSurat.status);
        const record = {
          id: editingSurat.id || ('SRT-' + Date.now().toString().slice(-5)),
          tanggal: editingSurat.tanggal || '2026-12-08',
          no_kk: editingSurat.no_kk || currentUser.no_kk || '-',
          pemohon: isNew ? currentUser.nama : (editingSurat.pemohon || currentUser.nama),
          jenis,
          keperluan,
          status: nextStatus,
          nomor_surat: isWarga ? (editingSurat.nomor_surat || '-') : (String(editingSurat.nomor_surat || '').trim() || (nextStatus === 'Selesai' ? `0${Math.floor(10 + Math.random() * 89)}/${settings.kodeSurat || 'RT008-RW012'}/XII/2026` : '-')),
          isi_surat: isWarga ? (editingSurat.isi_surat || '') : String(editingSurat.isi_surat || ''),
          lampiran_nama: editingSurat.lampiran_nama || '',
          lampiran_data: editingSurat.lampiran_data || '',
          updated_at: new Date().toISOString()
        };
        const nextList = isNew ? [record, ...db.surat] : db.surat.map(x => (x.id === record.id ? record : x));
        setEditingSurat(null);
        const pushPayload = isWarga && isNew
          ? { roles: ['ADMIN', 'SEKRETARIS'], title: `Pengajuan Surat: ${jenis}`, body: `Pemohon: ${record.pemohon}`, url: './?menu=surat' }
          : (!isWarga && nextStatus === 'Selesai'
              ? { roles: ['WARGA'], title: `Surat Selesai: ${jenis}`, body: `Surat untuk ${record.pemohon} sudah tersedia.`, url: './?menu=surat' }
              : null);
        commitDb({ ...db, surat: nextList }, isNew ? 'Pengajuan surat dikirim.' : 'Data surat diperbarui.', null, pushPayload);
      };

      const handleConfirmDeleteSurat = () => {
        if (!deletingSurat) return;
        const target = deletingSurat;
        const nextDb = { ...db, surat: db.surat.filter(x => x.id !== target.id) };
        setDeletingSurat(null);
        commitDb(nextDb, 'Data surat dihapus.');
      };

      // --- CRUD PENGUMUMAN & AGENDA KEGIATAN ---
      const openAddPengumuman = () => {
        if (!canManageAdmin) return;
        setEditingPengumuman({ id: null, tanggal: '2026-12-08', judul: '', isi: '', kategori: 'Umum' });
      };

      const handleSavePengumuman = (e) => {
        e.preventDefault();
        if (!canManageAdmin || !editingPengumuman) return;
        const judul = String(editingPengumuman.judul || '').trim();
        const isi = String(editingPengumuman.isi || '').trim();
        if (!judul || !isi) {
          notify('Judul dan isi pengumuman wajib diisi.');
          return;
        }
        const isNew = !editingPengumuman.id;
        const record = {
          id: editingPengumuman.id || ('PNG-' + Date.now().toString().slice(-5)),
          tanggal: editingPengumuman.tanggal || '2026-12-08',
          judul,
          isi,
          kategori: editingPengumuman.kategori || 'Umum',
          updated_at: new Date().toISOString()
        };
        const nextList = isNew ? [record, ...db.pengumuman] : db.pengumuman.map(x => (x.id === record.id ? record : x));
        setEditingPengumuman(null);
        commitDb(
          { ...db, pengumuman: nextList },
          isNew ? 'Pengumuman dipublikasikan.' : 'Pengumuman diperbarui.',
          { title: `Pengumuman ${settings.wilayah}: ${judul}`, body: isi, url: './?menu=pengumuman' },
          { roles: ['WARGA', 'ADMIN', 'BENDAHARA', 'SEKRETARIS'], title: `Pengumuman ${settings.wilayah}: ${judul}`, body: isi, url: './?menu=pengumuman' }
        );
      };

      const handleConfirmDeletePengumuman = () => {
        if (!deletingPengumuman) return;
        const nextDb = { ...db, pengumuman: db.pengumuman.filter(x => x.id !== deletingPengumuman.id) };
        setDeletingPengumuman(null);
        commitDb(nextDb, 'Pengumuman dihapus.');
      };

      const openAddKegiatan = () => {
        if (!canManageAdmin) return;
        setEditingKegiatan({ id: null, tanggal: '2026-12-15', waktu: '08:00 WIB', nama: '', lokasi: '', penanggung_jawab: 'Pengurus RT' });
      };

      const handleSaveKegiatan = (e) => {
        e.preventDefault();
        if (!canManageAdmin || !editingKegiatan) return;
        const nama = String(editingKegiatan.nama || '').trim();
        const lokasi = String(editingKegiatan.lokasi || '').trim();
        if (!nama || !lokasi) {
          notify('Nama kegiatan dan lokasi wajib diisi.');
          return;
        }
        const isNew = !editingKegiatan.id;
        const record = {
          id: editingKegiatan.id || ('KGT-' + Date.now().toString().slice(-5)),
          tanggal: editingKegiatan.tanggal || '2026-12-15',
          waktu: editingKegiatan.waktu || '08:00 WIB',
          nama,
          lokasi,
          penanggung_jawab: editingKegiatan.penanggung_jawab || 'Pengurus RT',
          updated_at: new Date().toISOString()
        };
        const nextList = isNew ? [record, ...db.kegiatan] : db.kegiatan.map(x => (x.id === record.id ? record : x));
        setEditingKegiatan(null);
        commitDb(
          { ...db, kegiatan: nextList },
          isNew ? 'Agenda kegiatan ditambahkan.' : 'Agenda kegiatan diperbarui.',
          { title: `Agenda Kegiatan: ${nama}`, body: `${record.tanggal} • ${lokasi}`, url: './?menu=kegiatan' },
          { roles: ['WARGA', 'ADMIN', 'BENDAHARA', 'SEKRETARIS'], title: `Agenda Kegiatan: ${nama}`, body: `${record.tanggal} • ${lokasi}`, url: './?menu=kegiatan' }
        );
      };

      const handleConfirmDeleteKegiatan = () => {
        if (!deletingKegiatan) return;
        const nextDb = { ...db, kegiatan: db.kegiatan.filter(x => x.id !== deletingKegiatan.id) };
        setDeletingKegiatan(null);
        commitDb(nextDb, 'Agenda kegiatan dihapus.');
      };

      // --- CRUD INVENTARIS RT ---
      const openAddInventaris = () => {
        if (!canManageInventory) return;
        setEditingInventaris({ id: null, nama: '', jumlah: 1, kondisi: 'Baik', lokasi: 'Gudang Balai Warga' });
      };

      const handleSaveInventaris = (e) => {
        e.preventDefault();
        if (!canManageInventory || !editingInventaris) return;
        const nama = String(editingInventaris.nama || '').trim();
        const jumlah = Math.max(0, Number(editingInventaris.jumlah) || 0);
        const lokasi = String(editingInventaris.lokasi || '').trim();
        const kondisi = editingInventaris.kondisi || 'Baik';
        if (!nama || !lokasi) {
          notify('Nama barang dan lokasi wajib diisi.');
          return;
        }
        const isNew = !editingInventaris.id;
        const record = {
          id: editingInventaris.id || ('INV-' + Date.now().toString().slice(-5)),
          nama,
          jumlah,
          kondisi,
          lokasi
        };
        const nextList = isNew ? [...db.inventaris, record] : db.inventaris.map(x => (x.id === record.id ? record : x));
        setEditingInventaris(null);
        commitDb({ ...db, inventaris: nextList }, isNew ? 'Barang inventaris ditambahkan.' : 'Barang inventaris diperbarui.');
      };

      const handleConfirmDeleteInventaris = () => {
        if (!deletingInventaris || !canManageInventory) return;
        const nextDb = { ...db, inventaris: db.inventaris.filter(x => x.id !== deletingInventaris.id) };
        setDeletingInventaris(null);
        commitDb(nextDb, 'Barang inventaris dihapus.');
      };

      // --- WARGA & KAS ---
      const visibleWarga = useMemo(() => {
        if (!currentUser) return [];
        if (isWarga) {
          if (currentUser.warga_id) {
            const byId = db.warga.filter(w => String(w.id) === String(currentUser.warga_id));
            if (byId.length > 0) return byId;
          }
          const myKK = normalizeKey(currentUser.no_kk);
          return db.warga.filter(w => (myKK && normalizeKey(w.no_kk) === myKK) || w.kepala_keluarga === currentUser.nama);
        }
        return db.warga;
      }, [db.warga, currentUser, isWarga]);

      const filteredWarga = useMemo(() => {
        const q = wargaSearch.trim().toLowerCase();
        return visibleWarga.filter(w => {
          const matchStatus = wargaStatusFilter === 'SEMUA' || w.status === wargaStatusFilter;
          const domisili = getAlamatDomisili(w).toLowerCase();
          const ktp = getAlamatKtp(w).toLowerCase();
          const matchQuery =
            !q ||
            String(w.no_kk || '').toLowerCase().includes(q) ||
            String(w.no_ktp || '').toLowerCase().includes(q) ||
            String(w.kepala_keluarga || '').toLowerCase().includes(q) ||
            String(w.tempat_lahir || '').toLowerCase().includes(q) ||
            domisili.includes(q) ||
            ktp.includes(q);
          return matchStatus && matchQuery;
        });
      }, [visibleWarga, wargaSearch, wargaStatusFilter]);

      const totalJiwaWarga = useMemo(() => visibleWarga.reduce((sum, w) => sum + (Number(w.anggota) || 0), 0), [visibleWarga]);

      const kasSummary = useMemo(() => {
        let masuk = 0, keluar = 0;
        db.transaksi.forEach(t => {
          const jml = Number(t.jumlah) || 0;
          if (t.tipe === 'MASUK') masuk += jml;
          else keluar += jml;
        });
        return { masuk, keluar, saldo: masuk - keluar };
      }, [db.transaksi]);

      const iuranRows = useMemo(() => {
        const tarif = Number(settings.tarifIuran) || 0;

        return visibleWarga.map((w, idx) => {
          const wargaId = String(w.id || `WRG-IDX-${idx}`);
          const domisili = getAlamatDomisili(w);
          let matched = db.iuran.find(row => String(row.warga_id || '') === wargaId);
          if (!matched) {
            matched = db.iuran.find(row => !row.warga_id && String(row.id || '') === `IUR-${wargaId}`);
          }
          if (!matched) {
            const cleanKK = normalizeKey(w.no_kk);
            const sameKKCount = db.warga.filter(x => normalizeKey(x.no_kk) === cleanKK).length;
            if (cleanKK && sameKKCount <= 1) {
              matched = db.iuran.find(row => !row.warga_id && normalizeKey(row.no_kk) === cleanKK);
            }
          }

          const rowData = {
            id: matched?.id || `IUR-${wargaId}`,
            warga_id: wargaId,
            no_kk: w.no_kk,
            kepala_keluarga: w.kepala_keluarga,
            blok: domisili,
            jan: Boolean(matched?.jan),
            feb: Boolean(matched?.feb),
            mar: Boolean(matched?.mar),
            apr: Boolean(matched?.apr),
            mei: Boolean(matched?.mei),
            jun: Boolean(matched?.jun),
            jul: Boolean(matched?.jul),
            agu: Boolean(matched?.agu),
            sep: Boolean(matched?.sep),
            okt: Boolean(matched?.okt),
            nov: Boolean(matched?.nov),
            des: Boolean(matched?.des),
            manualNominal: matched?.manualNominal ?? null,
            catatan: matched?.catatan || ''
          };

          const paidMonths = MONTH_KEYS.filter(k => Boolean(rowData[k])).length;
          const hasCustom = rowData.manualNominal !== null && rowData.manualNominal !== '' && !isNaN(Number(rowData.manualNominal));
          const totalBayar = hasCustom ? Number(rowData.manualNominal) : paidMonths * tarif;
          return { ...rowData, paidMonths, hasCustom, totalBayar, persen: Math.round((paidMonths / 12) * 100) };
        });
      }, [visibleWarga, db.iuran, db.warga, settings.tarifIuran]);

      const iuranTotals = useMemo(() => {
        const totalKK = iuranRows.length;
        const totalBulan = iuranRows.reduce((acc, r) => acc + r.paidMonths, 0);
        const totalUang = iuranRows.reduce((acc, r) => acc + r.totalBayar, 0);
        const persen = totalKK > 0 ? Math.round((totalBulan / (totalKK * 12)) * 100) : 0;
        return { totalKK, totalBulan, totalUang, persen };
      }, [iuranRows]);

      const upsertIuranRow = (rowObj, shouldSync = true) => {
        const targetWargaId = String(rowObj.warga_id || '');
        setDb(prev => {
          const exists = prev.iuran.some(
            item => (targetWargaId && String(item.warga_id || '') === targetWargaId) || item.id === rowObj.id
          );
          const cleanRow = {
            id: rowObj.id || `IUR-${targetWargaId}`,
            warga_id: targetWargaId,
            no_kk: rowObj.no_kk,
            kepala_keluarga: rowObj.kepala_keluarga,
            blok: rowObj.blok,
            jan: Boolean(rowObj.jan),
            feb: Boolean(rowObj.feb),
            mar: Boolean(rowObj.mar),
            apr: Boolean(rowObj.apr),
            mei: Boolean(rowObj.mei),
            jun: Boolean(rowObj.jun),
            jul: Boolean(rowObj.jul),
            agu: Boolean(rowObj.agu),
            sep: Boolean(rowObj.sep),
            okt: Boolean(rowObj.okt),
            nov: Boolean(rowObj.nov),
            des: Boolean(rowObj.des),
            manualNominal: rowObj.manualNominal ?? null,
            catatan: rowObj.catatan || ''
          };
          const nextIuran = exists
            ? prev.iuran.map(item =>
                (targetWargaId && String(item.warga_id || '') === targetWargaId) || item.id === cleanRow.id
                  ? { ...item, ...cleanRow, id: item.id || cleanRow.id }
                  : item
              )
            : [...prev.iuran, cleanRow];
          const nextDb = { ...prev, iuran: nextIuran };
          if (shouldSync) {
            pushDbSnapshot(nextDb, null);
          }
          return nextDb;
        });
      };

      const toggleMonth = (rowObj, monthKey) => {
        if (!canManageFinance) {
          notify('Akun WARGA bersifat lihat saja. Perubahan iuran hanya untuk Admin atau Bendahara.');
          return;
        }
        upsertIuranRow({ ...rowObj, [monthKey]: !rowObj[monthKey] }, true);
      };

      const saveManualIuran = () => {
        if (!canManageFinance || !editingIuran) return;
        upsertIuranRow(editingIuran, true);
        setEditingIuran(null);
        notify('Data iuran warga berhasil diperbarui.');
      };

      const openQrisModal = (targetRow = null) => {
        const list = iuranRows || [];
        let chosen = targetRow;
        if (!chosen) {
          if (currentUser?.warga_id) {
            chosen = list.find(r => String(r.warga_id || '') === String(currentUser.warga_id));
          }
          if (!chosen && currentUser?.no_kk) {
            chosen = list.find(r => normalizeKey(r.no_kk) === normalizeKey(currentUser.no_kk));
          }
          if (!chosen) chosen = list[0] || null;
        }
        const chosenId = chosen ? String(chosen.warga_id || chosen.id || '') : '';
        setQrisWargaId(chosenId);
        const firstUnpaid = chosen ? MONTH_KEYS.find(k => !chosen[k]) : 'jan';
        setQrisSelectedMonths(firstUnpaid ? [firstUnpaid] : []);
        setQrisCatatan('');
        setQrisBuktiData('');
        setQrisBuktiName('');
        setQrisModalOpen(true);
      };

      const handleQrisBuktiUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 420;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            let dataUrl = canvas.toDataURL('image/jpeg', 0.72);
            if (dataUrl.length > 44000) {
              dataUrl = canvas.toDataURL('image/jpeg', 0.55);
            }
            if (dataUrl.length > 48000) {
              notify('Ukuran foto bukti terlalu besar. Gunakan foto/screenshot lebih kecil.');
              return;
            }
            setQrisBuktiData(dataUrl);
            setQrisBuktiName(file.name || 'bukti-qris.jpg');
            notify('Bukti transfer siap dilampirkan.');
          };
          img.src = String(reader.result || '');
        };
        reader.readAsDataURL(file);
      };

      const handleSubmitQrisPayment = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const targetRow = iuranRows.find(r => String(r.warga_id || r.id || '') === String(qrisWargaId));
        if (!targetRow) {
          notify('Data warga untuk kartu iuran tidak ditemukan.');
          return;
        }
        const validMonths = qrisSelectedMonths.filter(k => MONTH_KEYS.includes(k) && !targetRow[k]);
        if (validMonths.length === 0) {
          notify('Pilih minimal 1 bulan iuran yang belum lunas.');
          return;
        }
        const tarif = Number(settings.tarifIuran) || 0;
        const totalNominal = validMonths.length * tarif;
        const today = new Date().toISOString().slice(0, 10);
        const monthLabels = validMonths.map(k => MONTHS[MONTH_KEYS.indexOf(k)] || k.toUpperCase()).join(', ');
        const noteExtra = String(qrisCatatan || '').trim();
        const updatedCatatan = [targetRow.catatan, `QRIS ${today} (${monthLabels}${noteExtra ? ' - ' + noteExtra : ''}${qrisBuktiData ? ' • Bukti terlampir' : ''})`].filter(Boolean).join('; ');

        const updatedIuran = {
          id: targetRow.id || `IUR-${targetRow.warga_id}`,
          warga_id: String(targetRow.warga_id || ''),
          no_kk: targetRow.no_kk,
          kepala_keluarga: targetRow.kepala_keluarga,
          blok: targetRow.blok,
          jan: Boolean(targetRow.jan),
          feb: Boolean(targetRow.feb),
          mar: Boolean(targetRow.mar),
          apr: Boolean(targetRow.apr),
          mei: Boolean(targetRow.mei),
          jun: Boolean(targetRow.jun),
          jul: Boolean(targetRow.jul),
          agu: Boolean(targetRow.agu),
          sep: Boolean(targetRow.sep),
          okt: Boolean(targetRow.okt),
          nov: Boolean(targetRow.nov),
          des: Boolean(targetRow.des),
          manualNominal: targetRow.manualNominal ?? null,
          catatan: updatedCatatan
        };
        validMonths.forEach(k => { updatedIuran[k] = true; });

        const targetWargaId = String(updatedIuran.warga_id || '');
        const exists = db.iuran.some(
          item => (targetWargaId && String(item.warga_id || '') === targetWargaId) || item.id === updatedIuran.id
        );
        const nextIuran = exists
          ? db.iuran.map(item =>
              (targetWargaId && String(item.warga_id || '') === targetWargaId) || item.id === updatedIuran.id
                ? { ...item, ...updatedIuran, id: item.id || updatedIuran.id }
                : item
            )
          : [...db.iuran, updatedIuran];

        const trxRow = {
          id: `TRX-QRIS-${Date.now()}`,
          warga_id: String(targetRow.warga_id || ''),
          tanggal: today,
          tipe: 'MASUK',
          kategori: 'Iuran Warga (QRIS)',
          keterangan: `QRIS - ${targetRow.kepala_keluarga} (${monthLabels})${noteExtra ? ' • ' + noteExtra : ''}${qrisBuktiData ? ' [Bukti]' : ''}`,
          jumlah: totalNominal,
          bukti_qris: qrisBuktiData || ''
        };

        const nextDb = {
          ...db,
          iuran: nextIuran,
          transaksi: [...db.transaksi, trxRow]
        };

        commitDb(
          nextDb,
          `Pembayaran QRIS ${monthLabels} (${formatRp(totalNominal)}) otomatis tercatat di Kartu Iuran & Buku Kas!`,
          null,
          {
            roles: ['ADMIN', 'BENDAHARA'],
            title: `Pembayaran QRIS Baru (${targetRow.kepala_keluarga})`,
            body: `${monthLabels} • ${formatRp(totalNominal)} — cek mutasi & Kartu Iuran.`,
            url: './?menu=kas'
          }
        );

        setQrisModalOpen(false);
        setQrisBuktiData('');
        setQrisBuktiName('');
        setActiveMenu('kas');
        setKasTab('matriks');
      };

      const exportKasCSV = () => {
        let running = 0;
        const lines = [
          [`LAPORAN BUKU KAS UMUM - ${settings.wilayah}`],
          [`Ketua RT: ${settings.ketuaRt}`, `Bendahara RT: ${settings.bendaharaRt}`],
          [],
          ['ID', 'Tanggal', 'Tipe', 'Kategori', 'Keterangan', 'Pemasukan', 'Pengeluaran', 'Saldo']
        ];
        db.transaksi.forEach(t => {
          const jml = Number(t.jumlah) || 0;
          if (t.tipe === 'MASUK') running += jml;
          else running -= jml;
          lines.push([t.id, t.tanggal, t.tipe, t.kategori, `"${(t.keterangan || '').replace(/"/g, '""')}"`, t.tipe === 'MASUK' ? jml : 0, t.tipe === 'KELUAR' ? jml : 0, running]);
        });
        downloadFile(`Laporan_Kas_Umum_${settings.wilayah.replace(/[^a-zA-Z0-9]/g, '')}.csv`, lines.map(r => r.join(',')).join('\n'));
        notify('File CSV Buku Kas Umum diunduh.');
      };

      const exportIuranCSV = () => {
        const lines = [
          [`LAPORAN IURAN PER WARGA - ${settings.wilayah}`],
          [`Tarif Wajib: ${settings.tarifIuran}`, `Ketua RT: ${settings.ketuaRt}`, `Bendahara RT: ${settings.bendaharaRt}`],
          [],
          ['No KK', 'Kepala Keluarga', 'Blok', ...MONTHS, 'Bulan Lunas', 'Nominal Kustom', 'Total Bayar', 'Catatan']
        ];
        iuranRows.forEach(r => {
          lines.push([
            r.no_kk, `"${r.kepala_keluarga}"`, `"${r.blok}"`,
            ...MONTH_KEYS.map(k => (r[k] ? 'Lunas' : '-')),
            `${r.paidMonths}/12`, r.hasCustom ? r.manualNominal : '', r.totalBayar, `"${(r.catatan || '').replace(/"/g, '""')}"`
          ]);
        });
        downloadFile(`Laporan_Iuran_Warga_${settings.wilayah.replace(/[^a-zA-Z0-9]/g, '')}.csv`, lines.map(r => r.join(',')).join('\n'));
        notify('File CSV Laporan Iuran Per Warga diunduh.');
      };

      const exportSingleWargaCSV = (r) => {
        const lines = [
          [`KARTU IURAN WARGA - ${settings.wilayah}`],
          [`Kepala Keluarga: ${r.kepala_keluarga}`, `Blok: ${r.blok}`, `No KK: ${r.no_kk}`],
          [],
          ['Bulan', 'Status'],
          ...MONTHS.map((m, idx) => [m, r[MONTH_KEYS[idx]] ? 'LUNAS' : 'BELUM LUNAS']),
          [],
          ['Total Bulan Lunas', `${r.paidMonths} Bulan`],
          ['Total Dibayarkan', r.totalBayar]
        ];
        downloadFile(`Kartu_Iuran_${r.kepala_keluarga.replace(/\s+/g, '_')}.csv`, lines.map(x => x.join(',')).join('\n'));
        notify(`Kartu CSV ${r.kepala_keluarga} diunduh.`);
      };

      const handlePrintKas = () => {
        let saldo = 0;
        const rowsHtml = db.transaksi.map(t => {
          const jml = Number(t.jumlah) || 0;
          if (t.tipe === 'MASUK') saldo += jml;
          else saldo -= jml;
          return `<tr>
            <td>${escapeHtml(t.tanggal)}<br/><small style="color:#64748b">${escapeHtml(t.id)}</small></td>
            <td>${escapeHtml(t.kategori)}</td>
            <td>${escapeHtml(t.keterangan)}</td>
            <td class="text-right" style="color:#047857">${t.tipe === 'MASUK' ? formatRp(jml) : '-'}</td>
            <td class="text-right" style="color:#be123c">${t.tipe === 'KELUAR' ? formatRp(jml) : '-'}</td>
            <td class="text-right"><strong>${formatRp(saldo)}</strong></td>
          </tr>`;
        }).join('');

        const bodyHtml = `
          <div class="kop">
            ${settings.logoData ? `<img src="${settings.logoData}" alt="Logo" style="height:52px;margin:0 auto 6px;display:block;object-fit:contain;" />` : ''}
            <h3>PENGURUS ${escapeHtml(settings.wilayah.toUpperCase())}</h3>
            <h1>LAPORAN BUKU KAS UMUM (${escapeHtml(settings.wilayah)})</h1>
            <p>Dicetak pada: ${new Date().toLocaleDateString('id-ID')} • Bendahara: ${escapeHtml(settings.bendaharaRt)}</p>
          </div>
          <div class="cards">
            <div class="card"><small>Total Pemasukan Kas</small><strong style="color:#047857">${formatRp(kasSummary.masuk)}</strong></div>
            <div class="card"><small>Total Pengeluaran Kas</small><strong style="color:#be123c">${formatRp(kasSummary.keluar)}</strong></div>
            <div class="card"><small>Saldo Akhir Kas RT</small><strong style="color:#0f766e">${formatRp(kasSummary.saldo)}</strong></div>
          </div>
          <table>
            <thead><tr><th>Tanggal / ID</th><th>Kategori</th><th>Keterangan</th><th class="text-right">Masuk (+)</th><th class="text-right">Keluar (-)</th><th class="text-right">Saldo</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div class="ttd">
            <div><p>Mengetahui,<br/>Ketua ${escapeHtml(settings.wilayah)}</p><div class="space"></div><strong>${escapeHtml(settings.ketuaRt)}</strong></div>
            <div><p>Pengelola Keuangan,<br/>Bendahara ${escapeHtml(settings.wilayah)}</p><div class="space"></div><strong>${escapeHtml(settings.bendaharaRt)}</strong></div>
          </div>`;

        printReportHtml(`Laporan Kas ${settings.wilayah}`, bodyHtml, `Cetak_Laporan_Kas_${settings.wilayah.replace(/[^a-zA-Z0-9]/g, '')}.html`);
      };

      const handlePrintIuran = () => {
        const rowsHtml = iuranRows.map(r => `<tr>
          <td><strong>${escapeHtml(r.kepala_keluarga)}</strong><br/><small style="color:#64748b">${escapeHtml(r.blok)}</small></td>
          ${MONTH_KEYS.map(k => `<td class="text-center">${r[k] ? '✓' : '-'}</td>`).join('')}
          <td class="text-center">${r.paidMonths}/12 (${r.persen}%)</td>
          <td class="text-right"><strong>${formatRp(r.totalBayar)}</strong></td>
        </tr>`).join('');

        const bodyHtml = `
          <div class="kop">
            ${settings.logoData ? `<img src="${settings.logoData}" alt="Logo" style="height:52px;margin:0 auto 6px;display:block;object-fit:contain;" />` : ''}
            <h3>PENGURUS ${escapeHtml(settings.wilayah.toUpperCase())}</h3>
            <h1>LAPORAN REKAPITULASI IURAN PER WARGA (KK)</h1>
            <p>Tarif Wajib Aktif: ${formatRp(settings.tarifIuran)} / KK / Bulan • Dicetak: ${new Date().toLocaleDateString('id-ID')}</p>
          </div>
          <div class="cards">
            <div class="card"><small>Jumlah Kepala Keluarga</small><strong>${iuranTotals.totalKK} KK</strong></div>
            <div class="card"><small>Total Bulan Lunas</small><strong>${iuranTotals.totalBulan} Bulan</strong></div>
            <div class="card"><small>Kelengkapan Tahunan</small><strong>${iuranTotals.persen}%</strong></div>
            <div class="card"><small>Total Iuran Terkumpul</small><strong style="color:#0f766e">${formatRp(iuranTotals.totalUang)}</strong></div>
          </div>
          <table>
            <thead><tr><th>Kepala Keluarga & Blok</th>${MONTHS.map(m => `<th class="text-center">${m}</th>`).join('')}<th class="text-center">Lunas</th><th class="text-right">Total Bayar</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div class="ttd">
            <div><p>Mengetahui,<br/>Ketua ${escapeHtml(settings.wilayah)}</p><div class="space"></div><strong>${escapeHtml(settings.ketuaRt)}</strong></div>
            <div><p>Pengelola Iuran,<br/>Bendahara ${escapeHtml(settings.wilayah)}</p><div class="space"></div><strong>${escapeHtml(settings.bendaharaRt)}</strong></div>
          </div>`;

        printReportHtml(`Laporan Iuran ${settings.wilayah}`, bodyHtml, `Cetak_Laporan_Iuran_${settings.wilayah.replace(/[^a-zA-Z0-9]/g, '')}.html`);
      };

      const handlePrintKartuWarga = (r) => {
        const monthsGrid = MONTHS.map((m, idx) => `<tr>
          <td>${m} 2026</td>
          <td class="text-center"><strong>${r[MONTH_KEYS[idx]] ? 'LUNAS (✓)' : 'BELUM LUNAS'}</strong></td>
          <td class="text-right">${r[MONTH_KEYS[idx]] && !r.hasCustom ? formatRp(settings.tarifIuran) : '-'}</td>
        </tr>`).join('');

        const bodyHtml = `
          <div class="kop">
            ${settings.logoData ? `<img src="${settings.logoData}" alt="Logo" style="height:52px;margin:0 auto 6px;display:block;object-fit:contain;" />` : ''}
            <h3>PENGURUS ${escapeHtml(settings.wilayah.toUpperCase())}</h3>
            <h1>KARTU BUKTI PEMBAYARAN IURAN WARGA</h1>
            <p>Nama KK: <strong>${escapeHtml(r.kepala_keluarga)}</strong> • Alamat: ${escapeHtml(r.blok)} • No. KK: ${escapeHtml(r.no_kk)}</p>
          </div>
          <div class="cards">
            <div class="card"><small>Status Kelengkapan</small><strong>${r.paidMonths} / 12 Bulan (${r.persen}%)</strong></div>
            <div class="card"><small>Tarif Wajib / Bulan</small><strong>${formatRp(settings.tarifIuran)}</strong></div>
            <div class="card"><small>Total Iuran Dibayarkan</small><strong style="color:#0f766e">${formatRp(r.totalBayar)}</strong></div>
          </div>
          ${r.catatan ? `<p style="background:#f8fafc;padding:8px;border:1px solid #cbd5e1;border-radius:6px;"><strong>Catatan Bendahara:</strong> ${escapeHtml(r.catatan)}</p>` : ''}
          <table>
            <thead><tr><th>Bulan</th><th class="text-center">Status Pembayaran</th><th class="text-right">Keterangan Nominal</th></tr></thead>
            <tbody>${monthsGrid}</tbody>
          </table>
          <div class="ttd">
            <div><p>Kepala Keluarga,</p><div class="space"></div><strong>${escapeHtml(r.kepala_keluarga)}</strong></div>
            <div><p>Bendahara ${escapeHtml(settings.wilayah)},</p><div class="space"></div><strong>${escapeHtml(settings.bendaharaRt)}</strong></div>
          </div>`;

        printReportHtml(`Kartu Iuran ${r.kepala_keluarga}`, bodyHtml, `Kartu_Iuran_${r.kepala_keluarga.replace(/\s+/g, '_')}.html`);
      };

      const pullFromGas = async () => {
        if (!settings.gasUrl) {
          notify('Masukkan URL Web App Google Apps Script (/exec) terlebih dahulu.');
          return;
        }
        setSyncStatus('Menarik data...');
        try {
          const res = await fetch(settings.gasUrl);
          const json = await res.json();
          if (json && json.data) {
            setDb(prev => ({
              ...prev,
              ...json.data,
              users: Array.isArray(json.data.users) && json.data.users.length > 0 ? json.data.users : prev.users,
              warga: Array.isArray(json.data.warga) && json.data.warga.length > 0 ? json.data.warga.map(w => ({ ...w, tanggal_lahir: normalizeDateInput(w.tanggal_lahir) })) : prev.warga,
              laporan_warga: Array.isArray(json.data.laporan_warga) ? json.data.laporan_warga : prev.laporan_warga,
              iuran: Array.isArray(json.data.iuran) ? json.data.iuran : prev.iuran
            }));
            if (Array.isArray(json.data.settings) && json.data.settings[0]) {
              const rc = json.data.settings[0];
              setSettings(prev => ({
                ...prev,
                appName: rc.appName || prev.appName,
                wilayah: rc.wilayah || prev.wilayah,
                kodeSurat: rc.kodeSurat || prev.kodeSurat,
                ketuaRt: rc.ketuaRt || prev.ketuaRt,
                bendaharaRt: rc.bendaharaRt || prev.bendaharaRt,
                tarifIuran: rc.tarifIuran !== undefined && rc.tarifIuran !== '' ? Number(rc.tarifIuran) : prev.tarifIuran,
                logoData: rc.logoData !== undefined ? rc.logoData : prev.logoData,
                qrisData: rc.qrisData !== undefined ? rc.qrisData : prev.qrisData,
                qrisMerchant: rc.qrisMerchant !== undefined ? rc.qrisMerchant : prev.qrisMerchant
              }));
            }
            setSyncStatus('Tersinkron ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
            notify('Data berhasil ditarik dari Google Sheets.');
          }
        } catch {
          setSyncStatus('Gagal tarik');
          notify('Gagal terhubung ke URL Apps Script.');
        }
      };

      const pushToGas = async () => {
        if (!settings.gasUrl) {
          setSyncModalOpen(true);
          return;
        }
        await pushDbSnapshot(db, 'Perubahan dikirim ke Google Sheets.');
      };

      const handleLogin = async (e) => {
        e.preventDefault();
        const uKey = loginUser.trim().toLowerCase();
        const pKey = String(loginPin).trim();
        let found = (db.users || []).find(
          u => String(u.username || '').trim().toLowerCase() === uKey && String(u.pin || '').trim() === pKey
        );
        if (found) {
          setCurrentUser(found);
          setLoginError('');
          return;
        }
        // Jika belum ketemu di cache lokal (HP baru install), tarik otomatis dari Google Sheets
        if (settings.gasUrl) {
          setLoginError('Memeriksa akun terbaru dari server...');
          try {
            const res = await fetch(settings.gasUrl);
            const json = await res.json();
            if (json && json.data) {
              const liveUsers = Array.isArray(json.data.users) && json.data.users.length > 0 ? json.data.users : db.users;
              setDb(prev => ({
                ...prev,
                ...json.data,
                users: liveUsers,
                warga: Array.isArray(json.data.warga) && json.data.warga.length > 0 ? json.data.warga.map(w => ({ ...w, tanggal_lahir: normalizeDateInput(w.tanggal_lahir) })) : prev.warga,
                laporan_warga: Array.isArray(json.data.laporan_warga) ? json.data.laporan_warga : prev.laporan_warga,
                iuran: Array.isArray(json.data.iuran) ? json.data.iuran : prev.iuran
              }));
              if (Array.isArray(json.data.settings) && json.data.settings[0]) {
                const rc = json.data.settings[0];
                setSettings(prev => ({
                  ...prev,
                  appName: rc.appName || prev.appName,
                  wilayah: rc.wilayah || prev.wilayah,
                  kodeSurat: rc.kodeSurat || prev.kodeSurat,
                  ketuaRt: rc.ketuaRt || prev.ketuaRt,
                  bendaharaRt: rc.bendaharaRt || prev.bendaharaRt,
                  tarifIuran: rc.tarifIuran !== undefined && rc.tarifIuran !== '' ? Number(rc.tarifIuran) : prev.tarifIuran,
                  logoData: rc.logoData !== undefined ? rc.logoData : prev.logoData,
                  qrisData: rc.qrisData !== undefined ? rc.qrisData : prev.qrisData,
                  qrisMerchant: rc.qrisMerchant !== undefined ? rc.qrisMerchant : prev.qrisMerchant
                }));
              }
              found = liveUsers.find(
                u => String(u.username || '').trim().toLowerCase() === uKey && String(u.pin || '').trim() === pKey
              );
              if (found) {
                setCurrentUser(found);
                setLoginError('');
                return;
              }
            }
          } catch {}
        }
        setLoginError('Username atau PIN keamanan tidak cocok.');
      };

      const handleLogout = () => {
        setCurrentUser(null);
        try { localStorage.removeItem('ert_digital_session_v3'); } catch {}
      };

      const statusBadgeClass = (st) => {
        const s = normalizeStatus(st);
        if (s === 'Selesai') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
        if (s === 'Diproses') return 'bg-amber-100 text-amber-800 border-amber-200';
        return 'bg-sky-100 text-sky-800 border-sky-200';
      };

      const kondisiBadgeClass = (kondisi) => {
        if (kondisi === 'Rusak') return 'bg-rose-100 text-rose-800 border-rose-200';
        if (kondisi === 'Perlu Perbaikan') return 'bg-amber-100 text-amber-800 border-amber-200';
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      };



  const app = {
    db, setDb, settings, setSettings, currentUser, setCurrentUser,
    loginUser, setLoginUser, loginPin, setLoginPin, showLoginPin, setShowLoginPin,
    loginStandby, setLoginStandby, showStandbyInfo, setShowStandbyInfo, loginError, handleLogin,
    activeMenu, setActiveMenu, sidebarOpen, setSidebarOpen, kasTab, setKasTab,
    toast, syncStatus, notifPermission, requestNotifPermission,
    isAdmin, isWarga, canManageFinance, canManageAdmin, canManageInventory,
    commitDb, notifCounts, markMenuAsSeen, handleSelectMenu, isItemUnread,
    handleDownloadSurat, openAddAkunPengurus, openEditAkun, handleSaveAkun, handleConfirmDeleteAkun,
    akunSearch, setAkunSearch, editingAkun, setEditingAkun, deletingAkun, setDeletingAkun, filteredAkun,
    canEditWargaRecord, openAddWarga, openEditWarga, handleSaveWarga, handleConfirmDeleteWarga,
    wargaSearch, setWargaSearch, wargaStatusFilter, setWargaStatusFilter, editingWarga, setEditingWarga,
    showSelfPin, setShowSelfPin, deletingWarga, setDeletingWarga,
    wargaReportModal, setWargaReportModal, wargaArchiveModal, setWargaArchiveModal,
    wargaReportTitle, setWargaReportTitle, selectedSavedWargaReport, setSelectedSavedWargaReport,
    openWargaReportPreview, buildWargaSnapshotRows, handleSaveWargaReportToAdmin,
    handleDeleteSavedWargaReport, exportWargaCSV, handlePrintWargaReport,
    canEditItemByOwner, openAddPengaduan, openEditPengaduan, handleSavePengaduan,
    handleQuickStatusPengaduan, handleConfirmDeletePengaduan, editingPengaduan, setEditingPengaduan,
    deletingPengaduan, setDeletingPengaduan,
    openAddTamu, openEditTamu, handleSaveTamu, handleConfirmDeleteTamu,
    editingTamu, setEditingTamu, deletingTamu, setDeletingTamu,
    openAddSurat, openEditSurat, handleSuratFileUpload, handleSaveSurat, handleConfirmDeleteSurat,
    editingSurat, setEditingSurat, deletingSurat, setDeletingSurat,
    openAddPengumuman, handleSavePengumuman, handleConfirmDeletePengumuman,
    editingPengumuman, setEditingPengumuman, deletingPengumuman, setDeletingPengumuman,
    openAddKegiatan, handleSaveKegiatan, handleConfirmDeleteKegiatan,
    editingKegiatan, setEditingKegiatan, deletingKegiatan, setDeletingKegiatan,
    openAddInventaris, handleSaveInventaris, handleConfirmDeleteInventaris,
    editingInventaris, setEditingInventaris, deletingInventaris, setDeletingInventaris,
    visibleWarga, filteredWarga, totalJiwaWarga, kasSummary, iuranRows, iuranTotals,
    toggleMonth, saveManualIuran, editingIuran, setEditingIuran,
    kartuWarga, setKartuWarga, reportModal, setReportModal,
    syncModalOpen, setSyncModalOpen, showNewTrx, setShowNewTrx, newTrx, setNewTrx,
    exportKasCSV, exportIuranCSV, exportSingleWargaCSV, handlePrintKas, handlePrintIuran, handlePrintKartuWarga,
    pullFromGas, pushToGas, handleLogout, statusBadgeClass, kondisiBadgeClass,
    handleLogoUpload, handleQrisUpload, handleSaveAppSettings, notify,
    qrisModalOpen, setQrisModalOpen, qrisSelectedMonths, setQrisSelectedMonths,
    qrisWargaId, setQrisWargaId, qrisCatatan, setQrisCatatan,
    openQrisModal, handleSubmitQrisPayment,
    qrisBuktiData, setQrisBuktiData, qrisBuktiName, setQrisBuktiName, handleQrisBuktiUpload
  };

  if (!currentUser) {
    return <LoginPage app={app} />;
  }

      const MENUS = [
        { id: 'dashboard', label: 'Dashboard', icon: 'home', badge: 0 },
        { id: 'warga', label: 'Data Warga', icon: 'users', badge: 0 },
        { id: 'kas', label: 'Kas & Iuran', icon: 'wallet', badge: 0 },
        { id: 'surat', label: 'Layanan Surat', icon: 'doc', badge: notifCounts.surat },
        { id: 'pengumuman', label: 'Pengumuman', icon: 'megaphone', badge: notifCounts.pengumuman },
        { id: 'kegiatan', label: 'Agenda Kegiatan', icon: 'calendar', badge: notifCounts.kegiatan },
        { id: 'inventaris', label: 'Inventaris RT', icon: 'box', badge: 0 },
        { id: 'tamu', label: 'Buku Tamu', icon: 'book', badge: 0 },
        { id: 'pengaduan', label: 'Pengaduan', icon: 'alert', badge: notifCounts.pengaduan },
        ...(isAdmin ? [{ id: 'akun', label: 'Kelola Akun', icon: 'shield', badge: 0 }] : [])
      ];

      const liveWargaReportRows = buildWargaSnapshotRows(db.warga);
      const activeArchiveReport = selectedSavedWargaReport || (db.laporan_warga || [])[0] || null;
      const activeArchiveRows = (() => {
        if (!activeArchiveReport) return [];
        try {
          const parsed = JSON.parse(activeArchiveReport.data_json || '[]');
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      })();

      const editingWargaAge = editingWarga ? calculateAge(editingWarga.tanggal_lahir) : null;



  app.liveWargaReportRows = liveWargaReportRows;
  app.activeArchiveReport = activeArchiveReport;
  app.activeArchiveRows = activeArchiveRows;
  app.editingWargaAge = editingWargaAge;

  return (
        <div className="min-h-screen flex bg-slate-50 text-slate-800">
          {toast && (
            <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[9999] bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg max-w-[90vw] text-center">
              {toast}
            </div>
          )}

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
          )}
          <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center overflow-hidden">
                  {settings.logoData ? (
                    <img src={settings.logoData} alt="Logo RT" className="w-full h-full object-contain bg-white p-0.5" />
                  ) : (
                    <Icon name="home" className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-extrabold text-slate-900">{settings.appName || 'E-RT DIGITAL'}</div>
                  <div className="text-[11px] text-teal-700 font-semibold">{settings.wilayah}</div>
                </div>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 text-slate-500">
                <Icon name="close" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {MENUS.map(m => (
                <button
                  key={m.id}
                  onClick={() => handleSelectMenu(m.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                    activeMenu === m.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon name={m.icon} className="w-4 h-4 shrink-0" />
                    <span className="truncate">{m.label}</span>
                  </span>
                  {m.badge > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      activeMenu === m.id ? 'bg-white text-teal-800' : 'bg-rose-600 text-white'
                    }`}>
                      {m.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>

            <div className="p-3 border-t border-slate-100 space-y-2">
              {notifPermission !== 'granted' && (
                <button
                  type="button"
                  onClick={requestNotifPermission}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-bold"
                >
                  <Icon name="bell" className="w-3.5 h-3.5" /> Aktifkan Notifikasi HP
                </button>
              )}
              {isAdmin && (
                <>
                  <div className="text-[11px] font-semibold text-slate-400 px-2">Ganti Peran Cepat (Admin)</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {db.users.slice(0, 4).map(u => (
                      <button
                        key={u.id}
                        onClick={() => setCurrentUser(u)}
                        className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border truncate ${
                          currentUser.id === u.id ? 'bg-teal-50 border-teal-600 text-teal-800' : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {u.role}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => { setSyncModalOpen(true); setSidebarOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
                >
                  <Icon name="edit" className="w-3.5 h-3.5 text-teal-700" /> Pengaturan RT &amp; Logo
                </button>
              )}
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                <Icon name="logout" className="w-4 h-4" /> Keluar Akun
              </button>
            </div>
          </aside>

          <div className="flex-1 flex flex-col min-w-0">
            <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white px-4 py-3 flex items-center justify-between gap-2 shadow-sm">
              <div className="flex items-center gap-2.5 min-w-0">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl text-slate-200 hover:bg-slate-800 relative">
                  <Icon name="menu" />
                  {notifCounts.total > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-slate-900" />
                  )}
                </button>
                <div className="min-w-0">
                  <h2 className="text-base font-extrabold text-white truncate">
                    {MENUS.find(m => m.id === activeMenu)?.label || (activeMenu === 'riwayat' ? 'Riwayat & Layanan' : activeMenu === 'profil' ? 'Profil & Pengaturan' : 'E-RT Digital')}
                  </h2>
                  <p className="text-[11px] text-sky-300 font-semibold truncate">{settings.wilayah}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {notifCounts.total > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetMenu = !isWarga
                        ? (notifCounts.pengaduan > 0 ? 'pengaduan' : 'surat')
                        : (notifCounts.pengumuman > 0 ? 'pengumuman' : notifCounts.pengaduan > 0 ? 'pengaduan' : notifCounts.surat > 0 ? 'surat' : 'kegiatan');
                      handleSelectMenu(targetMenu);
                    }}
                    className="relative flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/40 text-xs font-bold"
                  >
                    <Icon name="bell" className="w-4 h-4" />
                    <span>{notifCounts.total}</span>
                  </button>
                )}
                <button
                  onClick={() => setSyncModalOpen(true)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/30 text-xs font-semibold"
                >
                  <Icon name="cloud" className="w-4 h-4" />
                  <span className="hidden sm:inline">{syncStatus}</span>
                </button>
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold text-white">{currentUser.nama}</div>
                  <div className="text-[10px] text-slate-400">@{currentUser.username}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-purple-500/25 text-purple-200 border border-purple-400/30">
                  {currentUser.role}
                </span>
              </div>
            </header>

            <main className="flex-1 p-4 sm:p-6 pb-28 max-w-6xl w-full mx-auto space-y-5">



              {activeMenu === 'kas' && <KasIuranPage app={app} />}
              {activeMenu === 'dashboard' && (
                <div className="space-y-3.5">
                  <DashboardPage app={app} />
                  <div className="bg-white border border-slate-200/90 shadow-sm rounded-2xl p-4 sm:p-5 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">Layanan &amp; Informasi RT</h3>
                        <p className="text-[11px] text-slate-500 mt-0.5">Akses cepat layanan warga &amp; info lingkungan</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                      {[
                        { id: 'surat', label: 'Surat', desc: 'Pengajuan', icon: 'doc', badge: notifCounts.surat, color: 'bg-teal-50 text-teal-700 border-teal-100' },
                        { id: 'pengumuman', label: 'Pengumuman', desc: 'Info RT', icon: 'megaphone', badge: notifCounts.pengumuman, color: 'bg-amber-50 text-amber-700 border-amber-100' },
                        { id: 'kegiatan', label: 'Kegiatan', desc: 'Agenda', icon: 'calendar', badge: notifCounts.kegiatan, color: 'bg-sky-50 text-sky-700 border-sky-100' },
                        { id: 'pengaduan', label: 'Pengaduan', desc: 'Laporan', icon: 'alert', badge: notifCounts.pengaduan, color: 'bg-rose-50 text-rose-700 border-rose-100' },
                        { id: 'tamu', label: 'Buku Tamu', desc: 'Kunjungan', icon: 'book', badge: 0, color: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
                        { id: 'inventaris', label: 'Inventaris', desc: 'Aset RT', icon: 'box', badge: 0, color: 'bg-emerald-50 text-emerald-700 border-emerald-100' }
                      ].map(item => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectMenu(item.id)}
                          className="relative group py-3 px-1.5 sm:px-3 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-teal-300 hover:shadow-sm transition flex flex-col items-center justify-center text-center gap-1.5 active:scale-[0.97]"
                        >
                          <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 transition group-hover:scale-105 ${item.color}`}>
                            <Icon name={item.icon} className="w-5 h-5" />
                          </div>
                          <div className="space-y-0.5">
                            <div className="text-[11.5px] font-bold text-slate-800 leading-tight">{item.label}</div>
                            <div className="text-[9.5px] font-medium text-slate-500 leading-tight">{item.desc}</div>
                          </div>
                          {item.badge > 0 && (
                            <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full text-[9.5px] font-extrabold bg-rose-600 text-white shadow-sm">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {activeMenu === 'warga' && <WargaPage app={app} />}
              {activeMenu === 'akun' && isAdmin && <KelolaAkunPage app={app} />}
              {activeMenu === 'surat' && <SuratPage app={app} />}
              {activeMenu === 'pengumuman' && <PengumumanPage app={app} />}
              {activeMenu === 'kegiatan' && <KegiatanPage app={app} />}
              {activeMenu === 'tamu' && <TamuPage app={app} />}
              {activeMenu === 'pengaduan' && <PengaduanPage app={app} />}
              {activeMenu === 'inventaris' && <InventarisPage app={app} />}
              {activeMenu === 'riwayat' && (
                <div className="space-y-5">


                  <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-extrabold text-slate-900">
                          {isWarga ? 'Riwayat Transaksi Pribadi Saya' : 'Riwayat Transaksi & Iuran Terbaru'}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {isWarga
                            ? `Khusus pembayaran iuran atas nama ${currentUser.nama}.`
                            : 'Seluruh pembayaran QRIS dan transaksi kas RT terbaru.'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const list = iuranRows || [];
                          let targetRow = null;
                          if (currentUser?.warga_id) {
                            targetRow = list.find(r => String(r.warga_id || '') === String(currentUser.warga_id));
                          }
                          if (!targetRow && currentUser?.no_kk) {
                            targetRow = list.find(r => normalizeKey(r.no_kk) === normalizeKey(currentUser.no_kk));
                          }
                          if (!targetRow) {
                            const nm = String(currentUser?.nama || '').trim().toLowerCase();
                            targetRow = list.find(r => String(r.kepala_keluarga || '').trim().toLowerCase() === nm);
                          }
                          if (!targetRow) targetRow = list[0] || null;
                          if (targetRow) {
                            setKartuWarga(targetRow);
                          } else {
                            notify('Data kartu iuran tidak ditemukan.');
                          }
                        }}
                        className="text-xs font-bold text-teal-700 hover:underline shrink-0"
                      >
                        Lihat Kartu Iuran
                      </button>
                    </div>
                    {(() => {
                      const myWarga = (db.warga || []).find(w =>
                        (currentUser.warga_id && String(w.id) === String(currentUser.warga_id)) ||
                        (currentUser.no_kk && normalizeKey(w.no_kk) === normalizeKey(currentUser.no_kk))
                      );
                      const myName = String(myWarga?.kepala_keluarga || currentUser.nama || '').trim().toLowerCase();
                      const myId = String(myWarga?.id || currentUser.warga_id || '');
                      const filteredTrx = [...(db.transaksi || [])].reverse().filter(trx => {
                        if (!isWarga) return true;
                        if (myId && String(trx.warga_id || '') === myId) return true;
                        const ket = String(trx.keterangan || '').toLowerCase();
                        return myName && ket.includes(myName);
                      }).slice(0, 15);
                      return (
                        <div className="divide-y divide-slate-100">
                          {filteredTrx.map(trx => (
                            <div key={trx.id} className="py-2.5 flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-800 truncate">{trx.keterangan || trx.kategori}</div>
                                <div className="text-[11px] text-slate-500">{String(trx.tanggal || '').slice(0, 10)} • {trx.kategori}</div>
                              </div>
                              <div className="text-right shrink-0 space-y-1">
                                <div className={`text-xs font-extrabold ${trx.tipe === 'MASUK' ? 'text-emerald-700' : 'text-rose-600'}`}>
                                  {trx.tipe === 'MASUK' ? '+' : '-'}{formatRp(trx.jumlah)}
                                </div>
                                {trx.bukti_qris && (
                                  <a
                                    href={trx.bukti_qris}
                                    download={`Bukti-QRIS-${trx.id}.jpg`}
                                    className="inline-block text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full hover:bg-sky-100"
                                  >
                                    Bukti Transfer
                                  </a>
                                )}
                              </div>
                            </div>
                          ))}
                          {filteredTrx.length === 0 && (
                            <div className="py-6 text-center text-xs text-slate-400">
                              {isWarga ? 'Belum ada riwayat transaksi pribadi Anda.' : 'Belum ada riwayat transaksi.'}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {activeMenu === 'profil' && (() => {
                const linkedWarga = findLinkedWargaForUser(currentUser);
                const displayFoto = currentUser.foto || linkedWarga?.foto || '';
                const displayTelp = linkedWarga?.telepon || currentUser.telepon || '';
                return (
                <div className="space-y-4">
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={openProfilEdit}
                      title="Ubah foto & profil"
                      className="relative w-16 h-16 rounded-2xl bg-teal-700 text-white flex items-center justify-center overflow-hidden shrink-0 border-2 border-teal-100 shadow-sm hover:opacity-90 transition"
                    >
                      {displayFoto ? (
                        <img src={displayFoto} alt="Foto Profil" className="w-full h-full object-cover" />
                      ) : (
                        <Icon name="user" className="w-8 h-8" />
                      )}
                      <span className="absolute bottom-0 inset-x-0 bg-black/50 text-[9px] font-bold py-0.5 text-center">Edit</span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-extrabold text-slate-900 truncate">{currentUser.nama}</div>
                      <div className="text-xs text-slate-500 truncate">@{currentUser.username} • {settings.wilayah}</div>
                      {displayTelp && (
                        <div className="text-[11px] font-semibold text-teal-700 mt-0.5 truncate">{displayTelp}</div>
                      )}
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-purple-800">
                        {currentUser.role}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => (profilEditOpen ? setProfilEditOpen(false) : openProfilEdit())}
                      className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800 text-xs font-bold shrink-0"
                    >
                      {profilEditOpen ? 'Tutup' : 'Edit Profil'}
                    </button>
                  </div>

                  {profilEditOpen && (
                    <form onSubmit={handleSaveProfil} className="bg-white border border-teal-200 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-sm">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <div>
                          <div className="text-sm font-extrabold text-slate-900">Edit Profil &amp; Akun</div>
                          <div className="text-[11px] text-slate-500">
                            {linkedWarga
                              ? `Terhubung otomatis dengan Data Warga (${linkedWarga.kepala_keluarga}).`
                              : 'Perbarui foto, nomor telepon, username & password akun Anda.'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="w-14 h-14 rounded-2xl bg-teal-700 text-white flex items-center justify-center overflow-hidden shrink-0">
                          {profilForm.foto ? (
                            <img src={profilForm.foto} alt="Preview Foto" className="w-full h-full object-cover" />
                          ) : (
                            <Icon name="user" className="w-7 h-7" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="text-xs font-bold text-slate-800">Foto Profil</div>
                          <input type="file" accept="image/*" onChange={handleProfilFotoUpload} className="text-[11px] w-full" />
                          {profilForm.foto && (
                            <button
                              type="button"
                              onClick={() => setProfilForm(prev => ({ ...prev, foto: '' }))}
                              className="text-[10px] font-bold text-rose-600 hover:underline"
                            >
                              Hapus Foto
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="sm:col-span-2">
                          <label className="block font-bold text-slate-700 mb-1">Nomor Telepon / WhatsApp</label>
                          <input
                            type="tel"
                            value={profilForm.telepon}
                            onChange={e => setProfilForm(prev => ({ ...prev, telepon: e.target.value }))}
                            placeholder="Contoh: 081234567890"
                            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Username Akun</label>
                          <input
                            type="text"
                            value={profilForm.username}
                            onChange={e => setProfilForm(prev => ({ ...prev, username: e.target.value }))}
                            placeholder="username"
                            required
                            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Password / PIN</label>
                          <div className="relative">
                            <input
                              type={profilForm.showPin ? 'text' : 'password'}
                              value={profilForm.pin}
                              onChange={e => setProfilForm(prev => ({ ...prev, pin: e.target.value }))}
                              placeholder="Password / PIN"
                              required
                              className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 pr-10 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => setProfilForm(prev => ({ ...prev, showPin: !prev.showPin }))}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                            >
                              <Icon name={profilForm.showPin ? 'eyeOff' : 'eye'} className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setProfilEditOpen(false)}
                          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs"
                        >
                          Simpan Profil
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => handleSelectMenu('warga')}
                      className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 text-left"
                    >
                      <span className="flex items-center gap-3 text-sm font-bold text-slate-800">
                        <Icon name={isWarga ? 'user' : 'users'} className="w-4 h-4 text-teal-700" /> {isWarga ? 'Data Warga (Pribadi)' : 'Data Warga'}
                      </span>
                      <Icon name="chevronRight" className="w-4 h-4 text-slate-400" />
                    </button>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleSelectMenu('akun')}
                        className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 text-left"
                      >
                        <span className="flex items-center gap-3 text-sm font-bold text-slate-800">
                          <Icon name="shield" className="w-4 h-4 text-teal-700" /> Kelola Akun Pengguna
                        </span>
                        <Icon name="chevronRight" className="w-4 h-4 text-slate-400" />
                      </button>
                    )}
                    {!isWarga && (
                      <button
                        type="button"
                        onClick={() => setSyncModalOpen(true)}
                        className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 text-left"
                      >
                        <span className="flex items-center gap-3 text-sm font-bold text-slate-800">
                          <Icon name="edit" className="w-4 h-4 text-teal-700" /> {isAdmin ? 'Pengaturan RT, Logo & QRIS' : 'Status Sinkron & Notifikasi'}
                        </span>
                        <Icon name="chevronRight" className="w-4 h-4 text-slate-400" />
                      </button>
                    )}
                    {!isWarga && (
                      <button
                        type="button"
                        onClick={requestNotifPermission}
                        className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 text-left"
                      >
                        <span className="flex items-center gap-3 text-sm font-bold text-slate-800">
                          <Icon name="bell" className="w-4 h-4 text-teal-700" /> {notifPermission === 'granted' ? 'Uji Notifikasi HP (Aktif)' : 'Aktifkan Notifikasi HP'}
                        </span>
                        <Icon name="chevronRight" className="w-4 h-4 text-slate-400" />
                      </button>
                    )}
                  </div>

                  {isAdmin && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                      <div className="text-xs font-bold text-slate-500">Ganti Peran Cepat (Admin)</div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {db.users.slice(0, 4).map(u => (
                          <button
                            key={u.id}
                            onClick={() => setCurrentUser(u)}
                            className={`px-3 py-2 rounded-xl text-xs font-bold border truncate ${
                              currentUser.id === u.id ? 'bg-teal-50 border-teal-600 text-teal-800' : 'border-slate-200 text-slate-600'
                            }`}
                          >
                            {u.role}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-extrabold text-sm flex items-center justify-center gap-2"
                  >
                    <Icon name="logout" className="w-4 h-4" /> Keluar Akun
                  </button>
                </div>
                );
              })()}
            </main>
          </div>

          <nav className="fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 text-slate-300 lg:pl-64">
            <div className="max-w-lg mx-auto px-2 h-16 grid grid-cols-5 items-center relative">
              <button
                type="button"
                onClick={() => handleSelectMenu('dashboard')}
                className="flex flex-col items-center justify-center gap-0.5 py-1 transition"
              >
                <span className={`px-3.5 py-1 rounded-full transition ${activeMenu === 'dashboard' ? 'bg-sky-500/20 text-sky-400' : 'text-slate-400'}`}>
                  <Icon name="home" className="w-5 h-5" />
                </span>
                <span className={`text-[10px] font-bold ${activeMenu === 'dashboard' ? 'text-white' : 'text-slate-400'}`}>Beranda</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMenu('kas')}
                className="flex flex-col items-center justify-center gap-0.5 py-1 transition"
              >
                <span className={`px-3.5 py-1 rounded-full transition ${activeMenu === 'kas' ? 'bg-sky-500/20 text-sky-400' : 'text-slate-400'}`}>
                  <Icon name="wallet" className="w-5 h-5" />
                </span>
                <span className={`text-[10px] font-bold ${activeMenu === 'kas' ? 'text-white' : 'text-slate-400'}`}>Keuangan</span>
              </button>

              <button
                type="button"
                onClick={() => openQrisModal()}
                className="flex flex-col items-center justify-end h-full pb-1.5 relative group"
              >
                <span
                  className="absolute -top-7 w-[68px] h-[54px] rounded-[24px] flex items-center justify-center p-1.5 transition active:scale-95"
                  style={{
                    background: 'linear-gradient(180deg, #334155 0%, #0f172a 100%)',
                    boxShadow: '0 -3px 10px rgba(15, 23, 42, 0.55), 0 8px 18px rgba(0, 0, 0, 0.55)'
                  }}
                >
                  <span
                    className="w-full h-full rounded-[18px] flex items-center justify-center text-white"
                    style={{
                      background: 'radial-gradient(circle at 50% 25%, #7dd3fc 0%, #25a5e8 48%, #0284c7 100%)',
                      boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.55), inset 0 -4px 6px rgba(3, 105, 161, 0.65), 0 4px 12px rgba(14, 165, 233, 0.45)'
                    }}
                  >
                    <svg className="w-7 h-7 drop-shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 9V7a3 3 0 013-3h2M15 4h2a3 3 0 013 3v2M20 15v2a3 3 0 01-3 3h-2M9 20H7a3 3 0 01-3-3v-2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16" />
                    </svg>
                  </span>
                </span>
                <span className="text-[10px] font-extrabold text-sky-300 mt-auto">QRIS</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMenu('riwayat')}
                className="relative flex flex-col items-center justify-center gap-0.5 py-1 transition"
              >
                <span className={`relative px-3.5 py-1 rounded-full transition ${activeMenu === 'riwayat' ? 'bg-sky-500/20 text-sky-400' : 'text-slate-400'}`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12l2-1.5L9 19l3-1.5L15 19l2-1.5L19 19V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 11h6M9 15h4" />
                  </svg>
                  {notifCounts.total > 0 && (
                    <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-rose-500" />
                  )}
                </span>
                <span className={`text-[10px] font-bold ${activeMenu === 'riwayat' ? 'text-white' : 'text-slate-400'}`}>Riwayat</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMenu('profil')}
                className="flex flex-col items-center justify-center gap-0.5 py-1 transition"
              >
                <span className={`px-3.5 py-1 rounded-full transition ${activeMenu === 'profil' ? 'bg-sky-500/20 text-sky-400' : 'text-slate-400'}`}>
                  <Icon name="user" className="w-5 h-5" />
                </span>
                <span className={`text-[10px] font-bold ${activeMenu === 'profil' ? 'text-white' : 'text-slate-400'}`}>Profil</span>
              </button>
            </div>
          </nav>

          <Modals app={app} />
        </div>
  );
}


    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(
      <AppErrorBoundary>
        <ERTDigitalApp />
      </AppErrorBoundary>
    );

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
      });
    }
