function KelolaAkunPage({ app }) {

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
                  <div className="bg-teal-50/80 border border-teal-200 rounded-2xl p-3.5 text-xs text-teal-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <strong>Aturan Input Akun:</strong> Akun <strong>WARGA</strong> diinput langsung di menu <strong>Data Warga</strong>. Tombol <strong>+ Tambah Akun Pengurus</strong> di sini khusus akun pengurus/admin.
                    </div>
                    <button type="button" onClick={() => handleSelectMenu('warga')} className="px-3 py-1.5 rounded-xl bg-white border border-teal-300 text-teal-800 font-bold text-[11px] shrink-0">
                      Ke Data Warga
                    </button>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <input
                      type="text"
                      value={akunSearch}
                      onChange={e => setAkunSearch(e.target.value)}
                      placeholder="Cari nama, username, peran, atau No. KK..."
                      className="w-full sm:max-w-xs border border-slate-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <button type="button" onClick={openAddAkunPengurus} className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition shrink-0">
                      <Icon name="plus" className="w-4 h-4" /> Tambah Akun Pengurus
                    </button>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
                    <div className="p-4 border-b border-slate-100 font-bold text-sm">Data Akun ({filteredAkun.length} Entri)</div>
                    <table className="w-full text-left text-xs min-w-[680px]">
                      <thead className="bg-slate-50 border-b text-slate-500 uppercase text-[11px]">
                        <tr>
                          <th className="p-3">Nama &amp; Username</th>
                          <th className="p-3">Peran (Role)</th>
                          <th className="p-3">No. KK Terikat</th>
                          <th className="p-3">PIN</th>
                          <th className="p-3 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredAkun.map(acc => (
                          <tr key={acc.id} className="hover:bg-slate-50/70">
                            <td className="p-3">
                              <div className="font-bold text-slate-900">{acc.nama}</div>
                              <div className="text-[11px] text-slate-500">{acc.username}</div>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                acc.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                                acc.role === 'BENDAHARA' ? 'bg-emerald-100 text-emerald-800' :
                                acc.role === 'SEKRETARIS' ? 'bg-sky-100 text-sky-800' :
                                'bg-amber-100 text-amber-800'
                              }`}>
                                {acc.role}
                              </span>
                            </td>
                            <td className="p-3 font-mono text-slate-600">{acc.no_kk || '-'}</td>
                            <td className="p-3 font-mono font-bold text-teal-700">{acc.pin}</td>
                            <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                              <button type="button" onClick={() => openEditAkun(acc)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[11px]">
                                <Icon name="edit" className="w-3.5 h-3.5" /> Edit
                              </button>
                              <button type="button" onClick={() => setDeletingAkun(acc)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[11px]">
                                <Icon name="trash" className="w-3.5 h-3.5" /> Hapus
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

  );
}
window.ERT = window.ERT || {};
window.ERT.KelolaAkunPage = KelolaAkunPage;
