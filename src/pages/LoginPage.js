function LoginPage({ app }) {

  const {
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
    liveWargaReportRows, activeArchiveReport, activeArchiveRows, editingWargaAge, notify
  } = app;
  const {
    Icon, MONTHS, MONTH_KEYS, KODE_GS_TEMPLATE,
    formatRp, normalizeStatus, calculateAge, formatTTL, extractBirthDateFromNik,
    getAlamatDomisili, getAlamatKtp, makeUniqueUsername, findLinkedWargaUser
  } = window.ERT;

  return (
          <div className="min-h-screen login-pattern flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            {/* Aksen Gelombang / Lingkaran Lembut di Sudut */}
            <div className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full bg-emerald-300/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-teal-400/25 blur-3xl" />

            <div className="max-w-[420px] w-full bg-white/95 backdrop-blur-md rounded-[30px] shadow-[0_20px_50px_rgba(15,118,110,0.14)] border border-white overflow-hidden relative z-10">
              <div className="p-6 sm:p-8">
                {/* Logo & Judul */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className={`w-[74px] h-[74px] rounded-[22px] flex items-center justify-center overflow-hidden ${settings.logoData ? 'bg-white border border-teal-100 shadow-[0_12px_24px_rgba(13,148,136,0.22)]' : 'bg-gradient-to-br from-emerald-500 via-teal-600 to-teal-800 text-white shadow-[0_12px_24px_rgba(13,148,136,0.32)]'}`}>
                      {settings.logoData ? (
                        <img src={settings.logoData} alt="Logo RT" className="w-full h-full object-contain p-1.5" />
                      ) : (
                        <Icon name="home" className="w-10 h-10" />
                      )}
                    </div>
                    <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-white border border-teal-200 shadow-sm text-teal-700 flex items-center justify-center">
                      <Icon name="user" className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h1 className="text-[26px] font-extrabold text-slate-900 tracking-tight leading-tight">
                    {settings.appName || 'E-RT DIGITAL'}
                  </h1>
                  <p className="text-[13px] font-semibold text-slate-600 mt-1">
                    Sistem Informasi &amp; Pelayanan Warga {settings.wilayah}
                  </p>
                </div>

                {/* Divider Berikon Warga + Lencana Akses Terverifikasi */}
                <div className="mt-3.5 mb-5 flex flex-col items-center">
                  <div className="w-full flex items-center justify-center gap-3 mb-2.5">
                    <div className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-teal-600/50" />
                    <div className="text-teal-700">
                      <Icon name="users" className="w-5 h-5" />
                    </div>
                    <div className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-teal-600/50" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50/90 border border-emerald-200/80 shadow-2xs">
                    <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Icon name="check" className="w-2.5 h-2.5" />
                    </span>
                    <span className="text-[10.5px] font-extrabold tracking-wider text-teal-900 uppercase">
                      AKSES TERVERIFIKASI
                    </span>
                  </div>
                </div>

                {/* Form Login */}
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-1.5">
                      <Icon name="user" className="w-4 h-4 text-teal-700" />
                      <span>Username Akun</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Icon name="user" className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={loginUser}
                        onChange={e => setLoginUser(e.target.value)}
                        placeholder="Masukkan username akun"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-teal-700/35 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-1.5">
                      <Icon name="lock" className="w-4 h-4 text-teal-700" />
                      <span>PIN Keamanan (6 Digit)</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Icon name="lock" className="w-4 h-4" />
                      </span>
                      <input
                        type={showLoginPin ? 'text' : 'password'}
                        inputMode="numeric"
                        maxLength={6}
                        value={loginPin}
                        onChange={e => setLoginPin(e.target.value)}
                        placeholder="••••••"
                        className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-teal-700/35 bg-white text-sm tracking-widest text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPin(v => !v)}
                        aria-label={showLoginPin ? 'Sembunyikan PIN' : 'Tampilkan PIN'}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-teal-700"
                      >
                        <Icon name={showLoginPin ? 'eyeOff' : 'eye'} className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Sakelar Login Stanby */}
                  <div className="pt-0.5">
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={loginStandby}
                        onClick={() => setLoginStandby(v => !v)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none mt-0.5 ${
                          loginStandby ? 'bg-emerald-600' : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                            loginStandby ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-slate-800">Login Stanby</span>
                          <button
                            type="button"
                            onClick={() => setShowStandbyInfo(v => !v)}
                            className="text-slate-500 hover:text-teal-700"
                            title="Info Login Stanby"
                          >
                            <Icon name="info" className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                          Tetap tersambung untuk menerima notifikasi terbaru
                        </p>
                      </div>
                    </div>
                    {showStandbyInfo && (
                      <div className="mt-2 p-2.5 rounded-xl bg-teal-50/90 border border-teal-200/80 text-[11px] text-teal-900 leading-snug">
                        Saat <strong>Login Stanby</strong> aktif, sesi akun tetap tersimpan di perangkat ini sehingga Anda tidak perlu memasukkan PIN berulang kali dan langsung menerima pembaruan RT.
                      </div>
                    )}
                  </div>

                  {loginError && (
                    <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
                      {loginError}
                    </div>
                  )}

                  {/* Tombol Masuk Beraksen Emas */}
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-full gold-rim-btn text-white font-bold text-sm flex items-center justify-between transition active:scale-[0.99]"
                  >
                    <span className="w-6 flex items-center justify-center">
                      <Icon name="login" className="w-4 h-4" />
                    </span>
                    <span className="tracking-wide">Masuk ke Portal E-RT Digital</span>
                    <span className="w-6 flex items-center justify-center">
                      <Icon name="chevronRight" className="w-4 h-4" />
                    </span>
                  </button>
                </form>

                {/* Footer Bawah Kartu */}
                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    {settings.wilayah}
                  </span>
                  <span className="h-3.5 w-px bg-slate-300" />
                  <span className="inline-flex items-center gap-1">
                    <Icon name="shield" className="w-3.5 h-3.5 text-teal-700" />
                    Data Warga Terlindungi
                  </span>
                </div>
              </div>
            </div>
          </div>

  );
}
window.ERT = window.ERT || {};
window.ERT.LoginPage = LoginPage;
