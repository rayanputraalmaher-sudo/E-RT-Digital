function WargaPage({ app }) {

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
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="text-xs text-slate-500">{isWarga ? 'KK Saya' : 'Total Kepala Keluarga'}</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1">{visibleWarga.length} KK</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="text-xs text-slate-500">{isWarga ? 'Anggota Keluarga Saya' : 'Total Jiwa Tercatat'}</div>
                      <div className="text-xl font-extrabold text-teal-700 mt-1">{totalJiwaWarga} Jiwa</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm col-span-2 sm:col-span-1">
                      <div className="text-xs text-slate-500">{!isWarga ? 'Arsip Laporan Warga Admin' : 'Akun Login Saya'}</div>
                      {!isWarga ? (
                        <div className="flex items-center justify-between gap-2 mt-1.5">
                          <span className="text-sm font-extrabold text-slate-900">{(db.laporan_warga || []).length} Laporan</span>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSavedWargaReport((db.laporan_warga || [])[0] || null);
                              setWargaArchiveModal(true);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-bold hover:bg-teal-100"
                          >
                            Buka Arsip
                          </button>
                        </div>
                      ) : (
                        <div className="mt-1">
                          <div className="text-xs font-extrabold text-teal-800 font-mono">@{currentUser.username}</div>
                          <div className="text-[11px] text-slate-500">Ubah username &amp; PIN di tombol Edit Data</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="flex flex-col sm:flex-row gap-2 flex-1">
                      <input
                        type="text"
                        value={wargaSearch}
                        onChange={e => setWargaSearch(e.target.value)}
                        placeholder="Cari nama KK, No KK, No KTP, TTL, atau alamat..."
                        className="w-full sm:max-w-xs border border-slate-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                      <select
                        value={wargaStatusFilter}
                        onChange={e => setWargaStatusFilter(e.target.value)}
                        className="border border-slate-300 rounded-xl px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                      >
                        <option value="SEMUA">Semua Status</option>
                        <option value="Tetap">Warga Tetap</option>
                        <option value="Kontrak">Warga Kontrak</option>
                      </select>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {!isWarga && (
                        <>
                          <button
                            type="button"
                            onClick={openWargaReportPreview}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold transition"
                          >
                            <Icon name="print" className="w-4 h-4 text-teal-700" /> Laporan &amp; Simpan Arsip
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSavedWargaReport((db.laporan_warga || [])[0] || null);
                              setWargaArchiveModal(true);
                            }}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
                          >
                            <Icon name="archive" className="w-4 h-4 text-teal-700" /> Arsip ({(db.laporan_warga || []).length})
                          </button>
                        </>
                      )}
                      {canManageAdmin && (
                        <button type="button" onClick={openAddWarga} className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition shrink-0">
                          <Icon name="plus" className="w-4 h-4" /> Tambah Warga &amp; Akun
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
                    <div className="p-4 border-b border-slate-100 font-bold text-sm">
                      {isWarga ? 'Data Keluarga & Akun Login Saya' : `Daftar Kepala Keluarga (${filteredWarga.length} KK)`}
                    </div>
                    <table className="w-full text-left text-xs min-w-[1080px]">
                      <thead className="bg-slate-50 border-b text-slate-500 uppercase text-[11px]">
                        <tr>
                          <th className="p-3">No KK &amp; No KTP</th>
                          <th className="p-3">Kepala Keluarga</th>
                          <th className="p-3">TTL &amp; Usia</th>
                          <th className="p-3">Alamat Sesuai KTP</th>
                          <th className="p-3">Alamat Domisili</th>
                          <th className="p-3">Anggota</th>
                          <th className="p-3">Akun Login</th>
                          <th className="p-3">Status</th>
                          {(canManageAdmin || isWarga) && <th className="p-3 text-right">Aksi</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredWarga.map(w => {
                          const linkedAcc = findLinkedWargaUser(db.users, w, db.warga) || (isWarga ? currentUser : null);
                          const canModWarga = canEditWargaRecord(w);
                          const usia = calculateAge(w.tanggal_lahir);
                          const domisili = getAlamatDomisili(w);
                          const alamatKtp = getAlamatKtp(w);
                          return (
                            <tr key={w.id} className="hover:bg-slate-50/70">
                              <td className="p-3 font-mono text-slate-600 whitespace-nowrap">
                                <div className="font-semibold text-slate-800">KK: {w.no_kk}</div>
                                <div className="text-[11px] text-slate-500">KTP: {w.no_ktp || '-'}</div>
                              </td>
                              <td className="p-3 font-bold text-slate-900">
                                {w.kepala_keluarga}
                                {w.telepon && <div className="text-[10px] font-normal text-slate-500">WA: {w.telepon}</div>}
                              </td>
                              <td className="p-3 whitespace-nowrap">
                                <div className="text-slate-800 font-medium">{formatTTL(w.tempat_lahir, w.tanggal_lahir)}</div>
                                <div className="mt-0.5">
                                  {usia !== null ? (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-bold">
                                      Usia: {usia} Tahun
                                    </span>
                                  ) : (
                                    <span className="text-[10px] text-slate-400 italic">TTL belum diisi</span>
                                  )}
                                </div>
                              </td>
                              <td className="p-3 max-w-[200px]">
                                <div className="text-slate-700 leading-snug">{alamatKtp || '-'}</div>
                              </td>
                              <td className="p-3 max-w-[180px]">
                                <div className="font-semibold text-slate-900 leading-snug">{domisili || '-'}</div>
                              </td>
                              <td className="p-3 whitespace-nowrap">{w.anggota} Jiwa</td>
                              <td className="p-3 whitespace-nowrap">
                                {linkedAcc ? (
                                  <div>
                                    <span className="font-mono font-semibold text-teal-800">{linkedAcc.username}</span>
                                    <div className="text-[10px] text-slate-400">PIN: {linkedAcc.pin}</div>
                                  </div>
                                ) : (
                                  <span className="text-[11px] text-slate-400 italic">Belum ada akun</span>
                                )}
                              </td>
                              <td className="p-3 whitespace-nowrap">
                                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${w.status === 'Kontrak' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                  {w.status}
                                </span>
                              </td>
                              {(canManageAdmin || isWarga) && (
                                <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                                  {canModWarga && (
                                    <button type="button" onClick={() => openEditWarga(w)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[11px]">
                                      <Icon name="edit" className="w-3.5 h-3.5" /> {isWarga ? 'Edit Data & Akun' : 'Edit'}
                                    </button>
                                  )}
                                  {canManageAdmin && (
                                    <button type="button" onClick={() => setDeletingWarga(w)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[11px]">
                                      <Icon name="trash" className="w-3.5 h-3.5" /> Hapus
                                    </button>
                                  )}
                                </td>
                              )}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

  );
}
window.ERT = window.ERT || {};
window.ERT.WargaPage = WargaPage;
