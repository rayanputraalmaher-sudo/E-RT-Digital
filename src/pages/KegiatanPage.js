function KegiatanPage({ app }) {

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
                      <div className="font-bold text-sm text-slate-900">Agenda Kegiatan RT ({db.kegiatan.length})</div>
                      <p className="text-xs text-slate-500">Jadwal kerja bakti, rapat, dan kegiatan warga.</p>
                    </div>
                    {canManageAdmin && (
                      <button type="button" onClick={openAddKegiatan} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">
                        <Icon name="plus" className="w-4 h-4" /> Tambah Kegiatan
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {db.kegiatan.map(k => {
                      const unread = isItemUnread('kegiatan', k);
                      return (
                        <div key={k.id} className={`bg-white p-4 rounded-2xl border shadow-sm space-y-2 ${unread ? 'border-amber-400 ring-2 ring-amber-200/60' : 'border-slate-200'}`}>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-extrabold text-sm text-slate-900">{k.nama}</span>
                                {unread && <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-600 text-white">Baru</span>}
                              </div>
                              <div className="text-xs text-teal-700 font-semibold mt-0.5">{k.tanggal} • {k.waktu}</div>
                            </div>
                            {canManageAdmin && (
                              <div className="flex items-center gap-1">
                                <button type="button" onClick={() => setEditingKegiatan({ ...k })} className="p-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700">
                                  <Icon name="edit" className="w-3.5 h-3.5" />
                                </button>
                                <button type="button" onClick={() => setDeletingKegiatan(k)} className="p-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700">
                                  <Icon name="trash" className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                          <div className="text-xs text-slate-600">Lokasi: <strong>{k.lokasi}</strong></div>
                          <div className="text-[11px] text-slate-500">PJ: {k.penanggung_jawab}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

  );
}
window.ERT = window.ERT || {};
window.ERT.KegiatanPage = KegiatanPage;
