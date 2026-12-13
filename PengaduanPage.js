function PengaduanPage({ app }) {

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
                      <div className="font-bold text-sm text-slate-900">Pengaduan Warga ({db.pengaduan.length})</div>
                      <p className="text-xs text-slate-500">
                        {isWarga ? 'Sampaikan/ubah pengaduan Anda dan pantau tanggapan serta status dari pengurus.' : 'Tanggapi pengaduan warga dan atur status Diajukan / Diproses / Selesai.'}
                      </p>
                    </div>
                    <button type="button" onClick={openAddPengaduan} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">
                      <Icon name="plus" className="w-4 h-4" /> Buat Pengaduan
                    </button>
                  </div>

                  <div className="space-y-3">
                    {db.pengaduan.map(a => {
                      const st = normalizeStatus(a.status);
                      const unread = isItemUnread('pengaduan', a);
                      const canMod = canEditItemByOwner(a, 'pelapor');
                      return (
                        <div key={a.id} className={`bg-white p-4 rounded-2xl border shadow-sm space-y-2.5 ${unread ? 'border-amber-400 ring-2 ring-amber-200/60' : 'border-slate-200'}`}>
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-extrabold text-sm text-slate-900">{a.judul}</span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusBadgeClass(st)}`}>{st}</span>
                                {unread && <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-600 text-white">{isWarga ? 'Ada Tanggapan / Update' : 'Pengaduan Baru'}</span>}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">Pelapor: <strong>{a.pelapor}</strong> • {a.tanggal}</div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {!isWarga && (
                                <select
                                  value={st}
                                  onChange={e => handleQuickStatusPengaduan(a, e.target.value)}
                                  className="border border-slate-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-slate-50"
                                >
                                  <option value="Diajukan">Diajukan</option>
                                  <option value="Diproses">Diproses</option>
                                  <option value="Selesai">Selesai</option>
                                </select>
                              )}
                              {canMod && (
                                <button type="button" onClick={() => openEditPengaduan(a)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold">
                                  <Icon name="edit" className="w-3.5 h-3.5" /> {!isWarga ? 'Tanggapi / Edit' : 'Edit'}
                                </button>
                              )}
                              {canMod && (
                                <button type="button" onClick={() => setDeletingPengaduan(a)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold">
                                  <Icon name="trash" className="w-3.5 h-3.5" /> Hapus
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-slate-700">{a.deskripsi}</p>

                          <div className="bg-teal-50/70 border border-teal-200/80 rounded-xl p-3 text-xs">
                            <div className="font-bold text-[11px] text-teal-900 mb-0.5">Kolom Tanggapan Pengurus / Admin:</div>
                            <div className="text-slate-700">{a.tanggapan ? a.tanggapan : <span className="italic text-slate-400">Belum ada tanggapan.</span>}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

  );
}
window.ERT = window.ERT || {};
window.ERT.PengaduanPage = PengaduanPage;
