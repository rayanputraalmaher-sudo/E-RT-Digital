function DashboardPage({ app }) {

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

  const suratSelesai = db.surat.filter(s => normalizeStatus(s.status) === 'Selesai').length;

  return (
    <div className="space-y-3.5">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-800 to-emerald-700 text-white p-4 sm:p-5 rounded-2xl shadow-md">
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
        <div className="absolute right-6 -bottom-10 w-24 h-24 rounded-full bg-sky-400/15 pointer-events-none" />
        <div className="relative space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-teal-100">
            Selamat Datang, {currentUser.nama}
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold leading-snug tracking-tight">
            Portal Layanan &amp; Keuangan {settings.wilayah}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-teal-50/90 pt-0.5">
            <span>Ketua RT: <strong className="text-white font-semibold">{settings.ketuaRt}</strong></span>
            <span className="opacity-50">•</span>
            <span>Bendahara: <strong className="text-white font-semibold">{settings.bendaharaRt}</strong></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between min-h-[82px]">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500">{isWarga ? 'KK Terdaftar' : 'Total KK'}</span>
            <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <Icon name="users" className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums whitespace-nowrap mt-1.5">
            {visibleWarga.length} KK
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between min-h-[82px]">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500">Saldo Kas RT</span>
            <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
              <Icon name="wallet" className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-base sm:text-lg font-extrabold text-teal-700 tabular-nums whitespace-nowrap tracking-tight mt-1.5">
            {formatRp(kasSummary.saldo)}
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between min-h-[82px]">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500">Surat Terbit</span>
            <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Icon name="doc" className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-emerald-600 tabular-nums whitespace-nowrap mt-1.5">
            {suratSelesai}
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between min-h-[82px]">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500">Pengaduan</span>
            <span className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Icon name="alert" className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-amber-600 tabular-nums whitespace-nowrap mt-1.5">
            {db.pengaduan.length}
          </div>
        </div>
      </div>
    </div>
  );
}
window.ERT = window.ERT || {};
window.ERT.DashboardPage = DashboardPage;
