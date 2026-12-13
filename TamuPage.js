function TamuPage({ app }) {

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
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-sm text-slate-900">Buku Tamu Lingkungan ({db.tamu.length})</div>
                      <p className="text-xs text-slate-500">Catat, ubah, atau hapus data kunjungan tamu.</p>
                    </div>
                    <button type="button" onClick={openAddTamu} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">
                      <Icon name="plus" className="w-4 h-4" /> Tambah Tamu
                    </button>
                  </div>

                  <div className="space-y-3">
                    {db.tamu.map(t => {
                      const canMod = canEditItemByOwner(t, 'pelapor');
                      return (
                        <div key={t.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="font-extrabold text-sm text-slate-900">{t.nama}</div>
                            <div className="text-xs text-slate-600">{t.keperluan}</div>
                            <div className="text-[11px] text-slate-500">
                              Tujuan: <strong>{t.tujuan}</strong> • Tgl: {t.tanggal} • Jam: {t.jam_masuk || '-'}
                            </div>
                          </div>
                          {canMod && (
                            <div className="flex items-center gap-1.5">
                              <button type="button" onClick={() => openEditTamu(t)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold">
                                <Icon name="edit" className="w-3.5 h-3.5" /> Edit
                              </button>
                              <button type="button" onClick={() => setDeletingTamu(t)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold">
                                <Icon name="trash" className="w-3.5 h-3.5" /> Hapus
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

  );
}
window.ERT = window.ERT || {};
window.ERT.TamuPage = TamuPage;
