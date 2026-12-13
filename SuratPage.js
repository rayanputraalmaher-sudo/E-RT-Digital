function SuratPage({ app }) {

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
                      <div className="font-bold text-sm text-slate-900">Layanan Pengajuan &amp; Dokumen Surat ({db.surat.length})</div>
                      <p className="text-xs text-slate-500">
                        {isWarga ? 'Ajukan surat baru dan unduh dokumen surat yang sudah tersedia.' : 'Kelola pengajuan surat: ketik isi surat langsung atau unggah file dokumen untuk warga.'}
                      </p>
                    </div>
                    <button type="button" onClick={openAddSurat} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">
                      <Icon name="plus" className="w-4 h-4" /> Ajukan Surat
                    </button>
                  </div>

                  <div className="space-y-3">
                    {db.surat.map(s => {
                      const st = normalizeStatus(s.status);
                      const unread = isItemUnread('surat', s);
                      const canDownload = st === 'Selesai' || Boolean(s.isi_surat) || Boolean(s.lampiran_data) || !isWarga;
                      return (
                        <div key={s.id} className={`bg-white p-4 rounded-2xl border shadow-sm space-y-2.5 ${unread ? 'border-amber-400 ring-2 ring-amber-200/60' : 'border-slate-200'}`}>
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-extrabold text-sm text-slate-900">{s.jenis}</span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusBadgeClass(st)}`}>{st}</span>
                                {unread && <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-600 text-white">{isWarga ? 'Baru Diperbarui' : 'Pengajuan Baru'}</span>}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                Pemohon: <strong>{s.pemohon}</strong> • Tgl: {s.tanggal} • No. Surat: <span className="font-mono">{s.nomor_surat || '-'}</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {canDownload && (
                                <button type="button" onClick={() => handleDownloadSurat(s)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 text-xs font-bold">
                                  <Icon name="download" className="w-3.5 h-3.5" /> Unduh Surat
                                </button>
                              )}
                              {(!isWarga || canEditItemByOwner(s, 'pemohon')) && (
                                <button type="button" onClick={() => openEditSurat(s)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold">
                                  <Icon name="edit" className="w-3.5 h-3.5" /> {!isWarga ? 'Kelola / Isi Surat' : 'Edit'}
                                </button>
                              )}
                              {!isWarga && (
                                <button type="button" onClick={() => setDeletingSurat(s)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold">
                                  <Icon name="trash" className="w-3.5 h-3.5" /> Hapus
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="text-xs text-slate-700"><strong>Keperluan:</strong> {s.keperluan}</div>
                          {s.isi_surat && (
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700 whitespace-pre-line">
                              <div className="font-bold text-[11px] text-slate-500 mb-1">Isi Surat Ketikan Admin:</div>
                              {s.isi_surat}
                            </div>
                          )}
                          {s.lampiran_nama && (
                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50/80 border border-teal-200 px-3 py-1.5 rounded-xl">
                              <Icon name="doc" className="w-4 h-4" /> Dokumen Terlampir: {s.lampiran_nama}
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
window.ERT.SuratPage = SuratPage;
