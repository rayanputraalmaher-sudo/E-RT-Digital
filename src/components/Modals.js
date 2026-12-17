function Modals({ app }) {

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
    handleLogoUpload, handleQrisUpload, handleSaveAppSettings,
    qrisModalOpen, setQrisModalOpen, qrisSelectedMonths, setQrisSelectedMonths,
    qrisWargaId, setQrisWargaId, qrisCatatan, setQrisCatatan,
    openQrisModal, handleSubmitQrisPayment,
    qrisBuktiData, setQrisBuktiData, qrisBuktiName, setQrisBuktiName, handleQrisBuktiUpload,
    liveWargaReportRows, activeArchiveReport, activeArchiveRows, editingWargaAge, notify
  } = app;
  const {
    Icon, MONTHS, MONTH_KEYS, KODE_GS_TEMPLATE,
    formatRp, normalizeStatus, calculateAge, formatTTL, extractBirthDateFromNik,
    getAlamatDomisili, getAlamatKtp, makeUniqueUsername, findLinkedWargaUser
  } = window.ERT;

  return (
<>
          {/* MODAL LAPORAN SEMUA WARGA & SIMPAN KE ARSIP ADMIN */}
          {wargaReportModal && !isWarga && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
              <div className="bg-white max-w-5xl w-full rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 my-auto max-h-[92vh] overflow-y-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">Laporan Data Seluruh Warga ({settings.wilayah})</h3>
                    <p className="text-xs text-slate-500">Simpan rekap ke arsip akun admin, unduh CSV, atau cetak PDF.</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSaveWargaReportToAdmin}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-sm"
                    >
                      <Icon name="archive" className="w-4 h-4" /> Simpan ke Arsip Admin
                    </button>
                    <button
                      type="button"
                      onClick={() => exportWargaCSV(liveWargaReportRows, wargaReportTitle || 'Laporan_Data_Warga')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <Icon name="download" className="w-4 h-4" /> Unduh CSV
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePrintWargaReport(liveWargaReportRows, wargaReportTitle || `Laporan Data Warga ${settings.wilayah}`)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800"
                    >
                      <Icon name="print" className="w-4 h-4" /> Cetak / PDF
                    </button>
                    <button onClick={() => setWargaReportModal(false)} className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg">
                      <Icon name="close" />
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1">
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Judul / Keterangan Arsip Laporan</label>
                    <input
                      type="text"
                      value={wargaReportTitle}
                      onChange={e => setWargaReportTitle(e.target.value)}
                      placeholder="Contoh: Rekap Data Warga Bulan Desember 2026"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center shrink-0">
                    <div className="bg-white border border-slate-200 rounded-lg px-3 py-1.5">
                      <div className="text-[10px] text-slate-500">Total KK</div>
                      <div className="text-sm font-extrabold text-slate-900">{liveWargaReportRows.length} KK</div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg px-3 py-1.5">
                      <div className="text-[10px] text-slate-500">Total Jiwa</div>
                      <div className="text-sm font-extrabold text-teal-700">{totalJiwaWarga} Jiwa</div>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-x-auto bg-white">
                  <table className="w-full text-left text-[11px] border-collapse min-w-[920px]">
                    <thead className="bg-slate-100 border-b text-slate-600 uppercase">
                      <tr>
                        <th className="p-2.5 text-center">No</th>
                        <th className="p-2.5">Nama Kepala Keluarga</th>
                        <th className="p-2.5">No. KK &amp; No. KTP</th>
                        <th className="p-2.5">TTL &amp; Usia</th>
                        <th className="p-2.5">Alamat Sesuai KTP</th>
                        <th className="p-2.5">Alamat Domisili</th>
                        <th className="p-2.5 text-center">Anggota</th>
                        <th className="p-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {liveWargaReportRows.map(r => (
                        <tr key={r.id}>
                          <td className="p-2.5 text-center font-bold">{r.no}</td>
                          <td className="p-2.5 font-bold text-slate-900">
                            {r.kepala_keluarga}
                            <div className="font-normal text-[10px] text-slate-500">{r.telepon}</div>
                          </td>
                          <td className="p-2.5 font-mono text-[10px]">
                            <div>KK: {r.no_kk}</div>
                            <div className="text-slate-500">KTP: {r.no_ktp}</div>
                          </td>
                          <td className="p-2.5 whitespace-nowrap">
                            <div>{r.ttl}</div>
                            <div className="font-bold text-teal-700">{r.usia}</div>
                          </td>
                          <td className="p-2.5 max-w-[200px]">{r.alamat_ktp}</td>
                          <td className="p-2.5 max-w-[180px] font-semibold">{r.alamat_domisili}</td>
                          <td className="p-2.5 text-center">{r.anggota} Jiwa</td>
                          <td className="p-2.5">{r.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* MODAL ARSIP LAPORAN WARGA TERSIMPAN DI AKUN ADMIN */}
          {wargaArchiveModal && !isWarga && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
              <div className="bg-white max-w-5xl w-full rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 my-auto max-h-[92vh] overflow-y-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">Arsip Laporan Warga Tersimpan ({(db.laporan_warga || []).length})</h3>
                    <p className="text-xs text-slate-500">Riwayat snapshot laporan semua warga yang disimpan oleh admin/pengurus.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setWargaArchiveModal(false);
                        openWargaReportPreview();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800"
                    >
                      <Icon name="plus" className="w-4 h-4" /> Buat Laporan Baru
                    </button>
                    <button onClick={() => setWargaArchiveModal(false)} className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg">
                      <Icon name="close" />
                    </button>
                  </div>
                </div>

                {(db.laporan_warga || []).length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-2">
                    <div className="text-sm font-bold text-slate-700">Belum ada laporan warga yang tersimpan di arsip.</div>
                    <p className="text-xs text-slate-500">Klik tombol "Buat Laporan Baru" lalu pilih "Simpan ke Arsip Admin" untuk menyimpan rekap seluruh data warga.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-4 space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                      {(db.laporan_warga || []).map(rep => {
                        const isSelected = activeArchiveReport?.id === rep.id;
                        return (
                          <div
                            key={rep.id}
                            onClick={() => setSelectedSavedWargaReport(rep)}
                            className={`p-3 rounded-xl border cursor-pointer transition space-y-1 ${
                              isSelected ? 'bg-teal-50 border-teal-500 ring-1 ring-teal-500' : 'bg-white border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="font-bold text-xs text-slate-900">{rep.judul}</div>
                            <div className="text-[11px] text-slate-500">Disimpan: {rep.tanggal_label}</div>
                            <div className="text-[11px] text-teal-800 font-semibold">
                              {rep.total_kk} KK • {rep.total_jiwa} Jiwa
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-[10px] text-slate-400">Oleh: {rep.disimpan_oleh}</span>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteSavedWargaReport(rep.id);
                                  }}
                                  className="text-[10px] font-bold text-rose-600 hover:underline"
                                >
                                  Hapus
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      {activeArchiveReport && (
                        <>
                          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="font-extrabold text-sm text-slate-900">{activeArchiveReport.judul}</div>
                              <div className="text-[11px] text-slate-500">
                                Tersimpan {activeArchiveReport.tanggal_label} oleh {activeArchiveReport.disimpan_oleh} • {activeArchiveReport.total_kk} KK ({activeArchiveReport.total_jiwa} Jiwa)
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => exportWargaCSV(activeArchiveRows, activeArchiveReport.judul)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-700"
                              >
                                <Icon name="download" className="w-3.5 h-3.5" /> CSV
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handlePrintWargaReport(
                                    activeArchiveRows,
                                    activeArchiveReport.judul,
                                    `Arsip Tersimpan: ${activeArchiveReport.tanggal_label} • Oleh: ${activeArchiveReport.disimpan_oleh}`
                                  )
                                }
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold"
                              >
                                <Icon name="print" className="w-3.5 h-3.5" /> Cetak / PDF
                              </button>
                            </div>
                          </div>

                          <div className="border border-slate-200 rounded-xl overflow-x-auto bg-white max-h-[52vh]">
                            <table className="w-full text-left text-[11px] border-collapse min-w-[820px]">
                              <thead className="bg-slate-100 border-b text-slate-600 uppercase sticky top-0">
                                <tr>
                                  <th className="p-2 text-center">No</th>
                                  <th className="p-2">Nama &amp; NIK</th>
                                  <th className="p-2">TTL &amp; Usia</th>
                                  <th className="p-2">Alamat KTP</th>
                                  <th className="p-2">Alamat Domisili</th>
                                  <th className="p-2 text-center">Anggota</th>
                                  <th className="p-2">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {activeArchiveRows.map((r, i) => (
                                  <tr key={r.id || i}>
                                    <td className="p-2 text-center font-bold">{r.no || i + 1}</td>
                                    <td className="p-2">
                                      <div className="font-bold text-slate-900">{r.kepala_keluarga}</div>
                                      <div className="font-mono text-[10px] text-slate-500">NIK: {r.no_ktp}</div>
                                    </td>
                                    <td className="p-2 whitespace-nowrap">
                                      <div>{r.ttl}</div>
                                      <div className="font-bold text-teal-700">{r.usia}</div>
                                    </td>
                                    <td className="p-2 max-w-[180px]">{r.alamat_ktp}</td>
                                    <td className="p-2 max-w-[160px] font-semibold">{r.alamat_domisili}</td>
                                    <td className="p-2 text-center">{r.anggota} Jiwa</td>
                                    <td className="p-2">{r.status}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MODAL TAMBAH / EDIT INVENTARIS RT */}
          {editingInventaris && canManageInventory && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">{editingInventaris.id ? 'Edit Barang Inventaris' : 'Tambah Barang Inventaris'}</h3>
                  <button onClick={() => setEditingInventaris(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSaveInventaris} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Barang / Aset</label>
                    <input type="text" required value={editingInventaris.nama} onChange={e => setEditingInventaris(prev => ({ ...prev, nama: e.target.value }))} placeholder="Contoh: Tenda Lipat Kegiatan" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Jumlah</label>
                      <input type="number" min="0" required value={editingInventaris.jumlah} onChange={e => setEditingInventaris(prev => ({ ...prev, jumlah: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Kondisi</label>
                      <select value={editingInventaris.kondisi} onChange={e => setEditingInventaris(prev => ({ ...prev, kondisi: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white">
                        <option value="Baik">Baik</option>
                        <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                        <option value="Rusak">Rusak</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Lokasi Penyimpanan</label>
                    <input type="text" required value={editingInventaris.lokasi} onChange={e => setEditingInventaris(prev => ({ ...prev, lokasi: e.target.value }))} placeholder="Contoh: Gudang Balai Warga" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingInventaris(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Simpan Inventaris</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingInventaris && canManageInventory && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Barang Inventaris?</h3>
                <p className="text-xs text-slate-600">Barang <strong>{deletingInventaris.nama}</strong> akan dihapus dari daftar inventaris.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingInventaris(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeleteInventaris} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL TAMBAH / EDIT AKUN (KHUSUS ADMIN) */}
          {editingAkun && isAdmin && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">{editingAkun.id ? 'Edit Akun Pengguna' : 'Tambah Akun Pengurus'}</h3>
                    <p className="text-xs text-slate-500">{editingAkun.role === 'WARGA' ? 'Akun warga terikat ke data warga' : 'Atur peran pengurus RT'}</p>
                  </div>
                  <button onClick={() => setEditingAkun(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSaveAkun} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap</label>
                    <input type="text" required value={editingAkun.nama} onChange={e => setEditingAkun(prev => ({ ...prev, nama: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Username Login</label>
                    <input type="text" required value={editingAkun.username} onChange={e => setEditingAkun(prev => ({ ...prev, username: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Peran (Role)</label>
                      <select disabled={editingAkun.lockRole} value={editingAkun.role} onChange={e => setEditingAkun(prev => ({ ...prev, role: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white disabled:bg-slate-100">
                        <option value="BENDAHARA">BENDAHARA</option>
                        <option value="SEKRETARIS">SEKRETARIS</option>
                        <option value="ADMIN">ADMIN</option>
                        {editingAkun.role === 'WARGA' && <option value="WARGA">WARGA (Lihat Saja)</option>}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">PIN Keamanan</label>
                      <input type="text" required value={editingAkun.pin} onChange={e => setEditingAkun(prev => ({ ...prev, pin: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">No. KK Terikat</label>
                    <input type="text" readOnly={editingAkun.role === 'WARGA'} value={editingAkun.no_kk || ''} onChange={e => setEditingAkun(prev => ({ ...prev, no_kk: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm read-only:bg-slate-100" />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingAkun(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Simpan Akun</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingAkun && isAdmin && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Akun Pengguna?</h3>
                <p className="text-xs text-slate-600">Akun <strong>{deletingAkun.nama}</strong> ({deletingAkun.username}) akan dihapus.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingAkun(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeleteAkun} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL TAMBAH / EDIT WARGA (TERMASUK EDIT AKUN & PIN OLEH WARGA SENDIRI) */}
          {editingWarga && (canManageAdmin || isWarga) && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white max-w-lg w-full rounded-2xl p-5 shadow-2xl space-y-4 my-auto max-h-[92vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      {isWarga ? 'Edit Data Keluarga & Akun Login Saya' : (editingWarga.id ? 'Edit Data Warga & Akun' : 'Tambah Data Warga & Akun')}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isWarga ? 'Perbarui data keluarga, username login, serta PIN keamanan 6 digit Anda' : 'Data warga & akun WARGA tersinkron otomatis per ID warga'}
                    </p>
                  </div>
                  <button onClick={() => setEditingWarga(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSaveWarga} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Nomor Kartu Keluarga (No KK)</label>
                      <input
                        type="text"
                        required
                        readOnly={Boolean(isWarga)}
                        value={editingWarga.no_kk}
                        onChange={e => setEditingWarga(prev => ({ ...prev, no_kk: e.target.value }))}
                        placeholder="16 digit No. KK"
                        className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-mono read-only:bg-slate-100 read-only:text-slate-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Nomor KTP (NIK 16 Digit)</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={16}
                        required
                        value={editingWarga.no_ktp || ''}
                        onChange={e => {
                          const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
                          const autoDob = digits.length === 16 && !editingWarga.tanggal_lahir ? extractBirthDateFromNik(digits) : '';
                          setEditingWarga(prev => ({
                            ...prev,
                            no_ktp: digits,
                            tanggal_lahir: prev.tanggal_lahir || autoDob
                          }));
                        }}
                        placeholder="3175xxxxxxxxxxxx"
                        className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Kepala Keluarga (Nama Akun Warga)</label>
                    <input
                      type="text"
                      required
                      value={editingWarga.kepala_keluarga}
                      onChange={e => {
                        const val = e.target.value;
                        const existingLinked = editingWarga.id ? findLinkedWargaUser(db.users, editingWarga, db.warga) : null;
                        setEditingWarga(prev => ({
                          ...prev,
                          kepala_keluarga: val,
                          akunUsername: prev.isSelfEdit ? prev.akunUsername : makeUniqueUsername(val, db.users, existingLinked?.id)
                        }));
                      }}
                      placeholder="Nama sesuai KTP"
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-5">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Tempat Lahir</label>
                      <input
                        type="text"
                        required
                        value={editingWarga.tempat_lahir || ''}
                        onChange={e => setEditingWarga(prev => ({ ...prev, tempat_lahir: e.target.value }))}
                        placeholder="Kota kelahiran"
                        className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal Lahir</label>
                      <input
                        type="date"
                        required
                        value={editingWarga.tanggal_lahir || ''}
                        onChange={e => setEditingWarga(prev => ({ ...prev, tanggal_lahir: e.target.value }))}
                        className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Usia (Otomatis)</label>
                      <input
                        type="text"
                        readOnly
                        value={editingWargaAge !== null ? `${editingWargaAge} Tahun` : '-'}
                        className="w-full border border-teal-200 bg-teal-50/80 text-teal-900 font-extrabold rounded-xl px-3 py-2 text-sm text-center"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Sesuai KTP</label>
                    <textarea
                      rows="2"
                      required
                      value={editingWarga.alamat_ktp || ''}
                      onChange={e => setEditingWarga(prev => ({ ...prev, alamat_ktp: e.target.value }))}
                      placeholder="Alamat lengkap sesuai KTP (Jalan, Nomor, RT/RW, Kelurahan)"
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-slate-700">Alamat Domisili (Blok / No. Rumah Saat Ini)</label>
                      <button
                        type="button"
                        onClick={() => setEditingWarga(prev => ({ ...prev, alamat_domisili: prev.alamat_ktp || '', blok: prev.alamat_ktp || '' }))}
                        className="text-[11px] font-bold text-teal-700 hover:underline"
                      >
                        Sama dengan Alamat KTP
                      </button>
                    </div>
                    <textarea
                      rows="2"
                      required
                      value={editingWarga.alamat_domisili || ''}
                      onChange={e => setEditingWarga(prev => ({ ...prev, alamat_domisili: e.target.value, blok: e.target.value }))}
                      placeholder="Contoh: Blok A No. 01"
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Jumlah Anggota</label>
                      <input type="number" min="1" required value={editingWarga.anggota} onChange={e => setEditingWarga(prev => ({ ...prev, anggota: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Status Warga</label>
                      <select value={editingWarga.status} onChange={e => setEditingWarga(prev => ({ ...prev, status: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white">
                        <option value="Tetap">Tetap</option>
                        <option value="Kontrak">Kontrak</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">No. WhatsApp / Telepon</label>
                    <input type="text" value={editingWarga.telepon || ''} onChange={e => setEditingWarga(prev => ({ ...prev, telepon: e.target.value }))} placeholder="08xxxxxxxxxx" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>

                  {/* BAGIAN EDIT USERNAME & PIN OLEH WARGA SENDIRI SAAT LOGIN */}
                  {isWarga && (
                    <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-900">
                          <Icon name="lock" className="w-4 h-4 text-teal-700" />
                          <span>Akun Login Saya (Username &amp; PIN)</span>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-teal-800 border border-teal-200">
                          Ubah Mandiri
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">Username Akun</label>
                          <input
                            type="text"
                            required
                            value={editingWarga.selfUsername || ''}
                            onChange={e => setEditingWarga(prev => ({ ...prev, selfUsername: e.target.value }))}
                            placeholder="username_warga"
                            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">PIN Keamanan (6 Digit)</label>
                          <div className="relative">
                            <input
                              type={showSelfPin ? 'text' : 'password'}
                              inputMode="numeric"
                              maxLength={6}
                              required
                              value={editingWarga.selfPin || ''}
                              onChange={e => setEditingWarga(prev => ({ ...prev, selfPin: e.target.value.replace(/\D/g, '').slice(0, 6) }))}
                              placeholder="6 digit angka"
                              className="w-full bg-white border border-slate-300 rounded-xl pl-3 pr-9 py-2 text-xs font-mono tracking-widest"
                            />
                            <button
                              type="button"
                              onClick={() => setShowSelfPin(v => !v)}
                              className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-teal-700"
                            >
                              <Icon name={showSelfPin ? 'eyeOff' : 'eye'} className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] text-teal-800">
                        Gunakan username &amp; PIN 6 digit ini saat masuk ke Portal E-RT Digital berikutnya.
                      </p>
                    </div>
                  )}

                  {!isWarga && (
                    <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2.5">
                      <label className="flex items-center gap-2 text-xs font-bold text-teal-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(editingWarga.buatAkunWarga)}
                          onChange={e => setEditingWarga(prev => ({ ...prev, buatAkunWarga: e.target.checked }))}
                          className="rounded border-teal-400 text-teal-700"
                        />
                        Aktifkan Akun Login WARGA (Tersinkron ke Kelola Akun)
                      </label>
                      {editingWarga.buatAkunWarga && (
                        <div className="grid grid-cols-2 gap-2.5 pt-1">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Username Warga</label>
                            <input type="text" required value={editingWarga.akunUsername || ''} onChange={e => setEditingWarga(prev => ({ ...prev, akunUsername: e.target.value }))} className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">PIN Login</label>
                            <input type="text" required value={editingWarga.akunPin || ''} onChange={e => setEditingWarga(prev => ({ ...prev, akunPin: e.target.value }))} className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingWarga(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">
                      {isWarga ? 'Simpan Data & Akun Saya' : 'Simpan Data Warga'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingWarga && canManageAdmin && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Data Warga?</h3>
                <p className="text-xs text-slate-600">Data keluarga <strong>{deletingWarga.kepala_keluarga}</strong> beserta akun &amp; baris iurannya akan dihapus.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingWarga(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeleteWarga} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL TAMBAH / EDIT SURAT (WARGA & ADMIN) */}
          {editingSurat && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white max-w-lg w-full rounded-2xl p-5 shadow-2xl space-y-4 my-auto">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">{!isWarga ? 'Kelola & Siapkan Dokumen Surat' : (editingSurat.id ? 'Edit Pengajuan Surat' : 'Ajukan Surat Baru')}</h3>
                  <button onClick={() => setEditingSurat(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSaveSurat} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Surat</label>
                    <select value={editingSurat.jenis} onChange={e => setEditingSurat(prev => ({ ...prev, jenis: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white">
                      <option value="Surat Pengantar Domisili">Surat Pengantar Domisili</option>
                      <option value="Surat Pengantar KTP / KK">Surat Pengantar KTP / KK</option>
                      <option value="Surat Keterangan Usaha (SKU)">Surat Keterangan Usaha (SKU)</option>
                      <option value="Surat Keterangan Tidak Mampu (SKTM)">Surat Keterangan Tidak Mampu (SKTM)</option>
                      <option value="Surat Keterangan Pindah / Datang">Surat Keterangan Pindah / Datang</option>
                      <option value="Surat Pengantar SKCK">Surat Pengantar SKCK</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Keperluan Pengajuan</label>
                    <textarea rows="2" required value={editingSurat.keperluan} onChange={e => setEditingSurat(prev => ({ ...prev, keperluan: e.target.value }))} placeholder="Tuliskan keperluan surat..." className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>

                  {!isWarga && (
                    <>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Status Surat</label>
                          <select value={normalizeStatus(editingSurat.status)} onChange={e => setEditingSurat(prev => ({ ...prev, status: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white">
                            <option value="Diajukan">Diajukan</option>
                            <option value="Diproses">Diproses</option>
                            <option value="Selesai">Selesai</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Nomor Surat Resmi</label>
                          <input type="text" value={editingSurat.nomor_surat || ''} onChange={e => setEditingSurat(prev => ({ ...prev, nomor_surat: e.target.value }))} placeholder={`015/${settings.kodeSurat || "RT008-RW012"}/XII/2026`} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Ketik Isi Surat (Otomatis Siap Diunduh/Cetak Warga)</label>
                        <textarea rows="4" value={editingSurat.isi_surat || ''} onChange={e => setEditingSurat(prev => ({ ...prev, isi_surat: e.target.value }))} placeholder="Ketik redaksi isi surat resmi di sini agar warga bisa langsung mengunduhnya..." className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs" />
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <label className="block text-xs font-bold text-slate-700">Atau Unggah File Dokumen Surat (PDF / Word / Gambar)</label>
                        <input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={handleSuratFileUpload} className="text-xs w-full" />
                        {editingSurat.lampiran_nama && (
                          <div className="flex items-center justify-between text-xs text-teal-800 font-semibold">
                            <span>Terlampir: {editingSurat.lampiran_nama}</span>
                            <button type="button" onClick={() => setEditingSurat(prev => ({ ...prev, lampiran_nama: '', lampiran_data: '' }))} className="text-rose-600 underline">Hapus File</button>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingSurat(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Simpan Surat</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingSurat && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Data Surat?</h3>
                <p className="text-xs text-slate-600">Pengajuan <strong>{deletingSurat.jenis}</strong> milik <strong>{deletingSurat.pemohon}</strong> akan dihapus.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingSurat(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeleteSurat} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL TAMBAH / EDIT PENGUMUMAN & KEGIATAN */}
          {editingPengumuman && canManageAdmin && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">{editingPengumuman.id ? 'Edit Pengumuman' : 'Tambah Pengumuman Baru'}</h3>
                  <button onClick={() => setEditingPengumuman(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSavePengumuman} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal</label>
                      <input type="date" required value={editingPengumuman.tanggal} onChange={e => setEditingPengumuman(prev => ({ ...prev, tanggal: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                      <select value={editingPengumuman.kategori} onChange={e => setEditingPengumuman(prev => ({ ...prev, kategori: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white">
                        <option value="Umum">Umum</option>
                        <option value="Kegiatan">Kegiatan</option>
                        <option value="Lingkungan">Lingkungan</option>
                        <option value="Keuangan">Keuangan</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Judul Pengumuman</label>
                    <input type="text" required value={editingPengumuman.judul} onChange={e => setEditingPengumuman(prev => ({ ...prev, judul: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Isi Pengumuman (Notifikasi ke Warga)</label>
                    <textarea rows="3" required value={editingPengumuman.isi} onChange={e => setEditingPengumuman(prev => ({ ...prev, isi: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingPengumuman(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Publikasikan</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingPengumuman && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Pengumuman?</h3>
                <p className="text-xs text-slate-600">Pengumuman <strong>{deletingPengumuman.judul}</strong> akan dihapus.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingPengumuman(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeletePengumuman} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {editingKegiatan && canManageAdmin && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">{editingKegiatan.id ? 'Edit Agenda Kegiatan' : 'Tambah Agenda Kegiatan'}</h3>
                  <button onClick={() => setEditingKegiatan(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSaveKegiatan} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal</label>
                      <input type="date" required value={editingKegiatan.tanggal} onChange={e => setEditingKegiatan(prev => ({ ...prev, tanggal: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Waktu</label>
                      <input type="text" required value={editingKegiatan.waktu} onChange={e => setEditingKegiatan(prev => ({ ...prev, waktu: e.target.value }))} placeholder="07:00 WIB" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Kegiatan</label>
                    <input type="text" required value={editingKegiatan.nama} onChange={e => setEditingKegiatan(prev => ({ ...prev, nama: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Lokasi Kegiatan</label>
                    <input type="text" required value={editingKegiatan.lokasi} onChange={e => setEditingKegiatan(prev => ({ ...prev, lokasi: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Penanggung Jawab</label>
                    <input type="text" value={editingKegiatan.penanggung_jawab} onChange={e => setEditingKegiatan(prev => ({ ...prev, penanggung_jawab: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingKegiatan(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Simpan Kegiatan</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingKegiatan && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Agenda Kegiatan?</h3>
                <p className="text-xs text-slate-600">Agenda <strong>{deletingKegiatan.nama}</strong> akan dihapus.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingKegiatan(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeleteKegiatan} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL TAMBAH / EDIT PENGADUAN */}
          {editingPengaduan && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">
                    {!isWarga ? 'Tanggapi & Kelola Pengaduan' : (editingPengaduan.id ? 'Edit Pengaduan Saya' : 'Buat Pengaduan Warga')}
                  </h3>
                  <button onClick={() => setEditingPengaduan(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSavePengaduan} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Judul Pengaduan</label>
                    <input type="text" required value={editingPengaduan.judul} onChange={e => setEditingPengaduan(prev => ({ ...prev, judul: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Uraian Pengaduan</label>
                    <textarea rows="3" required value={editingPengaduan.deskripsi} onChange={e => setEditingPengaduan(prev => ({ ...prev, deskripsi: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  {!isWarga && (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Status Penanganan</label>
                        <select value={normalizeStatus(editingPengaduan.status)} onChange={e => setEditingPengaduan(prev => ({ ...prev, status: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white">
                          <option value="Diajukan">Diajukan</option>
                          <option value="Diproses">Diproses</option>
                          <option value="Selesai">Selesai</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Tanggapan Pengurus / Admin</label>
                        <textarea rows="3" value={editingPengaduan.tanggapan || ''} onChange={e => setEditingPengaduan(prev => ({ ...prev, tanggapan: e.target.value }))} placeholder="Tuliskan tanggapan atau tindak lanjut untuk warga..." className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                      </div>
                    </>
                  )}
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingPengaduan(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Simpan</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingPengaduan && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Pengaduan?</h3>
                <p className="text-xs text-slate-600">Pengaduan <strong>{deletingPengaduan.judul}</strong> akan dihapus permanen.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingPengaduan(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeletePengaduan} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL TAMBAH / EDIT BUKU TAMU */}
          {editingTamu && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">{editingTamu.id ? 'Edit Data Tamu' : 'Catat Tamu Baru'}</h3>
                  <button onClick={() => setEditingTamu(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <form onSubmit={handleSaveTamu} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal</label>
                      <input type="date" required value={editingTamu.tanggal} onChange={e => setEditingTamu(prev => ({ ...prev, tanggal: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Jam Masuk</label>
                      <input type="time" value={editingTamu.jam_masuk || ''} onChange={e => setEditingTamu(prev => ({ ...prev, jam_masuk: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Tamu</label>
                    <input type="text" required value={editingTamu.nama} onChange={e => setEditingTamu(prev => ({ ...prev, nama: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tujuan (Rumah / Blok)</label>
                    <input type="text" required value={editingTamu.tujuan} onChange={e => setEditingTamu(prev => ({ ...prev, tujuan: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Keperluan</label>
                    <input type="text" required value={editingTamu.keperluan} onChange={e => setEditingTamu(prev => ({ ...prev, keperluan: e.target.value }))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingTamu(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Simpan Data Tamu</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {deletingTamu && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-sm w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-slate-900">Hapus Data Tamu?</h3>
                <p className="text-xs text-slate-600">Data tamu <strong>{deletingTamu.nama}</strong> akan dihapus.</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeletingTamu(null)} className="px-4 py-2 rounded-xl border text-xs font-semibold">Batal</button>
                  <button type="button" onClick={handleConfirmDeleteTamu} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Ya, Hapus</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL EDIT MANUAL IURAN */}
          {editingIuran && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-lg w-full rounded-2xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">Edit Manual Iuran Warga</h3>
                    <p className="text-xs text-slate-500">{editingIuran.kepala_keluarga} • {editingIuran.blok}</p>
                  </div>
                  <button onClick={() => setEditingIuran(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-700 mb-2">1. Pilih Bulan Lunas (Januari – Desember)</div>
                  <div className="grid grid-cols-4 gap-2">
                    {MONTHS.map((m, idx) => {
                      const k = MONTH_KEYS[idx];
                      const active = Boolean(editingIuran[k]);
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setEditingIuran(prev => ({ ...prev, [k]: !prev[k] }))}
                          className={`py-2 rounded-xl text-xs font-bold border transition ${
                            active ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}
                        >
                          {m} {active ? '✓' : ''}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const all = {};
                        MONTH_KEYS.forEach(k => { all[k] = true; });
                        setEditingIuran(prev => ({ ...prev, ...all }));
                      }}
                      className="text-[11px] font-bold text-teal-700 hover:underline"
                    >
                      Centang Semua (12 Bulan)
                    </button>
                    <span className="text-slate-300">|</span>
                    <button
                      type="button"
                      onClick={() => {
                        const none = {};
                        MONTH_KEYS.forEach(k => { none[k] = false; });
                        setEditingIuran(prev => ({ ...prev, ...none }));
                      }}
                      className="text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      Kosongkan Semua
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">2. Nominal Total Kustom (Opsional)</label>
                  <input
                    type="number"
                    placeholder={`Otomatis: ${formatRp(MONTH_KEYS.filter(k => editingIuran[k]).length * (Number(settings.tarifIuran) || 0))}`}
                    value={editingIuran.manualNominal === null ? '' : editingIuran.manualNominal}
                    onChange={e => setEditingIuran(prev => ({ ...prev, manualNominal: e.target.value === '' ? null : Number(e.target.value) }))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">3. Catatan Bendahara</label>
                  <input
                    type="text"
                    placeholder="Contoh: Bayar tunai di pos kamling..."
                    value={editingIuran.catatan || ''}
                    onChange={e => setEditingIuran(prev => ({ ...prev, catatan: e.target.value }))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t">
                  <button onClick={() => setEditingIuran(null)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">Batal</button>
                  <button onClick={saveManualIuran} className="px-5 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Simpan Perubahan</button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL KARTU IURAN PER WARGA */}
          {kartuWarga && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">Kartu Iuran Warga</h3>
                    <p className="text-xs text-slate-500">{kartuWarga.kepala_keluarga} • {kartuWarga.blok}</p>
                  </div>
                  <button onClick={() => setKartuWarga(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {MONTHS.map((m, idx) => {
                    const paid = kartuWarga[MONTH_KEYS[idx]];
                    return (
                      <div key={m} className={`p-2 rounded-xl border text-center text-xs font-bold ${paid ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                        <div>{m}</div>
                        <div className="text-[10px] mt-0.5">{paid ? 'LUNAS ✓' : 'BELUM'}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-slate-50 p-3 rounded-xl text-xs space-y-1">
                  <div className="flex justify-between"><span>Bulan Lunas:</span><strong>{kartuWarga.paidMonths} / 12 Bulan ({kartuWarga.persen}%)</strong></div>
                  <div className="flex justify-between"><span>Total Dibayarkan:</span><strong className="text-teal-700">{formatRp(kartuWarga.totalBayar)}</strong></div>
                  {kartuWarga.catatan && <div className="text-slate-600 pt-1">Catatan: {kartuWarga.catatan}</div>}
                </div>

                <div className="flex justify-end gap-2">
                  {!isWarga && (
                    <button onClick={() => exportSingleWargaCSV(kartuWarga)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold">
                      <Icon name="download" className="w-4 h-4" /> Unduh CSV
                    </button>
                  )}
                  <button onClick={() => handlePrintKartuWarga(kartuWarga)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">
                    <Icon name="print" className="w-4 h-4" /> Cetak / PDF
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL LAPORAN KAS / IURAN */}
          {reportModal && !isWarga && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white max-w-4xl w-full rounded-2xl p-6 shadow-2xl space-y-5 my-auto max-h-[90vh] overflow-y-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">
                    {reportModal === 'kas' ? `Laporan Buku Kas Umum (${settings.wilayah})` : `Laporan Rekapitulasi Iuran Per Warga (${settings.wilayah})`}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button onClick={reportModal === 'kas' ? exportKasCSV : exportIuranCSV} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold">
                      <Icon name="download" className="w-4 h-4" /> Unduh CSV
                    </button>
                    <button onClick={reportModal === 'kas' ? handlePrintKas : handlePrintIuran} className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold">
                      <Icon name="print" className="w-4 h-4" /> Cetak / PDF
                    </button>
                    <button onClick={() => setReportModal(null)} className="p-1 text-slate-400"><Icon name="close" /></button>
                  </div>
                </div>

                {reportModal === 'kas' ? (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200"><div>Total Pemasukan</div><strong className="text-base text-emerald-800">{formatRp(kasSummary.masuk)}</strong></div>
                      <div className="p-3 bg-rose-50 rounded-xl border border-rose-200"><div>Total Pengeluaran</div><strong className="text-base text-rose-800">{formatRp(kasSummary.keluar)}</strong></div>
                      <div className="p-3 bg-teal-50 rounded-xl border border-teal-200"><div>Saldo Akhir</div><strong className="text-base text-teal-800">{formatRp(kasSummary.saldo)}</strong></div>
                    </div>
                    <table className="w-full border-collapse border border-slate-300 text-left">
                      <thead className="bg-slate-100">
                        <tr>
                          <th className="border border-slate-300 p-2">Tanggal</th>
                          <th className="border border-slate-300 p-2">Kategori</th>
                          <th className="border border-slate-300 p-2">Keterangan</th>
                          <th className="border border-slate-300 p-2 text-right">Masuk (+)</th>
                          <th className="border border-slate-300 p-2 text-right">Keluar (-)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {db.transaksi.map(t => (
                          <tr key={t.id}>
                            <td className="border border-slate-300 p-2">{t.tanggal}</td>
                            <td className="border border-slate-300 p-2">{t.kategori}</td>
                            <td className="border border-slate-300 p-2">{t.keterangan}</td>
                            <td className="border border-slate-300 p-2 text-right text-emerald-700">{t.tipe === 'MASUK' ? formatRp(t.jumlah) : '-'}</td>
                            <td className="border border-slate-300 p-2 text-right text-rose-700">{t.tipe === 'KELUAR' ? formatRp(t.jumlah) : '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-slate-50 rounded-xl border"><div>Total KK</div><strong className="text-base">{iuranTotals.totalKK} KK</strong></div>
                      <div className="p-3 bg-slate-50 rounded-xl border"><div>Kelengkapan</div><strong className="text-base">{iuranTotals.totalBulan} Bln ({iuranTotals.persen}%)</strong></div>
                      <div className="p-3 bg-teal-50 rounded-xl border border-teal-200"><div>Total Terkumpul</div><strong className="text-base text-teal-800">{formatRp(iuranTotals.totalUang)}</strong></div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-slate-300 text-left">
                        <thead className="bg-slate-100">
                          <tr>
                            <th className="border border-slate-300 p-2">Kepala Keluarga</th>
                            {MONTHS.map(m => <th key={m} className="border border-slate-300 p-1.5 text-center">{m}</th>)}
                            <th className="border border-slate-300 p-2 text-right">Total Bayar</th>
                          </tr>
                        </thead>
                        <tbody>
                          {iuranRows.map(r => (
                            <tr key={r.warga_id || r.id}>
                              <td className="border border-slate-300 p-2 font-bold">{r.kepala_keluarga}<div className="font-normal text-[10px] text-slate-500">{r.blok}</div></td>
                              {MONTH_KEYS.map(k => <td key={k} className="border border-slate-300 p-1.5 text-center">{r[k] ? '✓' : '-'}</td>)}
                              <td className="border border-slate-300 p-2 text-right font-bold">{formatRp(r.totalBayar)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MODAL INTEGRASI GOOGLE SHEETS & NOTIFIKASI */}
          {syncModalOpen && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white max-w-xl w-full rounded-2xl p-5 shadow-2xl space-y-4 my-auto max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-extrabold text-base text-slate-900">Pengaturan RT, Logo &amp; Integrasi Sheets</h3>
                  <button onClick={() => setSyncModalOpen(false)} className="p-1 text-slate-400"><Icon name="close" /></button>
                </div>
                <div className="space-y-4 text-xs">
                  {isAdmin && (
                    <form onSubmit={handleSaveAppSettings} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="font-extrabold text-sm text-slate-900">Identitas RT, Logo &amp; Kop Surat</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Nama Aplikasi</label>
                          <input type="text" value={settings.appName || ''} onChange={e => setSettings(s => ({ ...s, appName: e.target.value }))} placeholder="E-RT DIGITAL" className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Nama Wilayah (RT / RW)</label>
                          <input type="text" value={settings.wilayah || ''} onChange={e => setSettings(s => ({ ...s, wilayah: e.target.value }))} placeholder="RT 008 / RW 012" className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Kode Nomor Surat</label>
                          <input type="text" value={settings.kodeSurat || ''} onChange={e => setSettings(s => ({ ...s, kodeSurat: e.target.value }))} placeholder="RT008-RW012" className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Tarif Iuran / Bulan (Rp)</label>
                          <input type="number" min="0" value={settings.tarifIuran || 0} onChange={e => setSettings(s => ({ ...s, tarifIuran: Number(e.target.value) || 0 }))} className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Nama Ketua RT</label>
                          <input type="text" value={settings.ketuaRt || ''} onChange={e => setSettings(s => ({ ...s, ketuaRt: e.target.value }))} className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Nama Bendahara RT</label>
                          <input type="text" value={settings.bendaharaRt || ''} onChange={e => setSettings(s => ({ ...s, bendaharaRt: e.target.value }))} className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs" />
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-11 h-11 rounded-xl bg-teal-700 text-white flex items-center justify-center overflow-hidden shrink-0">
                            {settings.logoData ? (
                              <img src={settings.logoData} alt="Preview Logo" className="w-full h-full object-contain bg-white p-0.5" />
                            ) : (
                              <Icon name="home" className="w-5 h-5" />
                            )}
                          </div>
                          <div>
                            <div className="font-bold text-slate-800">Logo Tampilan &amp; Kop Surat</div>
                            <input type="file" accept="image/*" onChange={handleLogoUpload} className="text-[11px] mt-1 max-w-[200px]" />
                          </div>
                        </div>
                        {settings.logoData && (
                          <button type="button" onClick={() => setSettings(s => ({ ...s, logoData: '' }))} className="text-[11px] font-bold text-rose-600 hover:underline">
                            Reset Ikon Bawaan
                          </button>
                        )}
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-sky-200 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-14 h-14 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center overflow-hidden shrink-0">
                              {settings.qrisData ? (
                                <img src={settings.qrisData} alt="Preview QRIS" className="w-full h-full object-contain bg-white" />
                              ) : (
                                <Icon name="qris" className="w-6 h-6" />
                              )}
                            </div>
                            <div>
                              <div className="font-bold text-slate-800">QRIS Pembayaran Iuran (Non-Tunai)</div>
                              <div className="text-[10px] text-slate-500">Upload foto/screenshot QRIS RT agar warga bisa bayar iuran lewat tombol QRIS.</div>
                              <input type="file" accept="image/*" onChange={handleQrisUpload} className="text-[11px] mt-1 max-w-[210px]" />
                            </div>
                          </div>
                          {settings.qrisData && (
                            <button type="button" onClick={() => setSettings(s => ({ ...s, qrisData: '' }))} className="text-[11px] font-bold text-rose-600 hover:underline">
                              Hapus QRIS
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block font-bold text-slate-600 mb-0.5 text-[11px]">Nama Merchant QRIS (Opsional)</label>
                            <input type="text" value={settings.qrisMerchant || ''} onChange={e => setSettings(s => ({ ...s, qrisMerchant: e.target.value }))} placeholder={`KAS ${settings.wilayah || 'RT'}`} className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs" />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-600 mb-0.5 text-[11px]">Atau URL Gambar QRIS (Opsional)</label>
                            <input type="url" value={/^https?:\/\//i.test(settings.qrisData || '') ? settings.qrisData : ''} onChange={e => setSettings(s => ({ ...s, qrisData: e.target.value.trim() }))} placeholder="https://.../qris.png" className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs" />
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs">
                          Simpan Pengaturan, Logo &amp; QRIS
                        </button>
                      </div>
                    </form>
                  )}
                  <details className="group rounded-2xl border border-slate-200 bg-white overflow-hidden">
                    <summary className="cursor-pointer list-none px-4 py-3 flex items-center justify-between gap-2 bg-slate-50 hover:bg-slate-100 transition select-none">
                      <span className="font-bold text-slate-800">Pengaturan Lanjutan (Notifikasi, Google Sheets &amp; Kode.gs)</span>
                      <span className="text-[11px] font-bold text-teal-700 group-open:hidden">Tampilkan</span>
                      <span className="text-[11px] font-bold text-slate-500 hidden group-open:inline">Sembunyikan</span>
                    </summary>
                    <div className="p-3.5 space-y-3 border-t border-slate-200">
                      <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-200 flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-teal-900">Status Notifikasi Layar Utama HP</div>
                          <div className="text-slate-600 mt-0.5">
                            {notifPermission === 'granted'
                              ? 'Aktif — pengumuman admin & tanggapan pengaduan muncul di layar utama HP.'
                              : 'Belum aktif — izinkan notifikasi agar muncul di layar utama HP.'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={requestNotifPermission}
                          className="px-3 py-2 rounded-xl bg-teal-700 text-white font-bold shrink-0"
                        >
                          {notifPermission === 'granted' ? 'Uji Notifikasi' : 'Aktifkan'}
                        </button>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">URL Web App Google Apps Script (/exec)</label>
                        <input
                          type="url"
                          placeholder="https://script.google.com/macros/s/.../exec"
                          value={settings.gasUrl}
                          onChange={e => setSettings(s => ({ ...s, gasUrl: e.target.value.trim() }))}
                          className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={pullFromGas} className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold">Tarik Data (doGet)</button>
                        <button onClick={pushToGas} className="px-4 py-2 rounded-xl bg-teal-700 text-white font-bold">Kirim Data (doPost)</button>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-700">Kode Backend Kode.gs (OneSignal &amp; Sheet Settings)</span>
                          <button
                            onClick={() => {
                              navigator.clipboard?.writeText(KODE_GS_TEMPLATE);
                              notify('Kode.gs disalin ke clipboard.');
                            }}
                            className="text-teal-700 font-bold hover:underline"
                          >
                            Salin Kode.gs
                          </button>
                        </div>
                        <pre className="bg-slate-900 text-emerald-300 p-3 rounded-xl text-[11px] overflow-x-auto max-h-48">{KODE_GS_TEMPLATE}</pre>
                      </div>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          )}

          {qrisModalOpen && (() => {
            const selectedRow = (iuranRows || []).find(r => String(r.warga_id || r.id || '') === String(qrisWargaId)) || null;
            const tarif = Number(settings.tarifIuran) || 0;
            const validSelected = qrisSelectedMonths.filter(k => selectedRow && !selectedRow[k]);
            const totalBayarQris = validSelected.length * tarif;
            const toggleQrisMonth = (k) => {
              if (!selectedRow || selectedRow[k]) return;
              setQrisSelectedMonths(prev =>
                prev.includes(k) ? prev.filter(x => x !== k) : [...prev, k]
              );
            };
            return (
              <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                <form onSubmit={handleSubmitQrisPayment} className="bg-white w-full max-w-md rounded-2xl p-5 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center">
                        <Icon name="qris" className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-extrabold text-sm text-slate-900">Bayar Iuran via QRIS</h3>
                        <p className="text-[11px] text-slate-500">{settings.qrisMerchant || `KAS ${settings.wilayah}`}</p>
                      </div>
                    </div>
                    <button type="button" onClick={() => setQrisModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                      <Icon name="close" />
                    </button>
                  </div>

                  {settings.qrisData ? (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col items-center gap-2 text-center">
                      <img src={settings.qrisData} alt="QRIS RT" className="w-56 h-56 object-contain rounded-xl bg-white border border-slate-200 p-1" />
                      <div className="text-[11px] text-slate-600">
                        Scan dengan GoPay, OVO, DANA, ShopeePay, atau Mobile Banking.
                      </div>
                      <a
                        href={settings.qrisData}
                        download="QRIS-E-RT.jpg"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                      >
                        <Icon name="download" className="w-3.5 h-3.5" /> Simpan Gambar QRIS
                      </a>
                    </div>
                  ) : (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center space-y-2">
                      <div className="text-xs font-bold text-amber-900">Gambar QRIS belum disematkan oleh Admin.</div>
                      <p className="text-[11px] text-amber-800">
                        Admin dapat mengunggah gambar QRIS melalui menu <strong>Pengaturan RT, Logo &amp; QRIS</strong>.
                      </p>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => { setQrisModalOpen(false); setSyncModalOpen(true); }}
                          className="px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold"
                        >
                          Upload QRIS Sekarang
                        </button>
                      )}
                    </div>
                  )}

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Kartu Iuran Warga</label>
                      {isWarga ? (
                        <div className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold text-slate-800">
                          {selectedRow ? `${selectedRow.kepala_keluarga} (Blok ${selectedRow.blok || '-'})` : currentUser.nama}
                        </div>
                      ) : (
                        <select
                          value={qrisWargaId}
                          onChange={e => {
                            const nextId = e.target.value;
                            setQrisWargaId(nextId);
                            const nextRow = (iuranRows || []).find(r => String(r.warga_id || r.id || '') === nextId);
                            const firstUnpaid = nextRow ? MONTH_KEYS.find(k => !nextRow[k]) : null;
                            setQrisSelectedMonths(firstUnpaid ? [firstUnpaid] : []);
                          }}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 font-semibold"
                        >
                          {(iuranRows || []).map(r => (
                            <option key={String(r.warga_id || r.id)} value={String(r.warga_id || r.id)}>
                              {r.kepala_keluarga} (Blok {r.blok || '-'})
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1.5">
                        Pilih Bulan yang Dibayar ({formatRp(tarif)}/bulan)
                      </label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {MONTH_KEYS.map((mk, idx) => {
                          const isPaid = selectedRow && Boolean(selectedRow[mk]);
                          const isSelected = qrisSelectedMonths.includes(mk);
                          return (
                            <button
                              key={mk}
                              type="button"
                              disabled={isPaid}
                              onClick={() => toggleQrisMonth(mk)}
                              className={`py-2 px-1 rounded-xl text-[11px] font-bold border transition ${
                                isPaid
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-sky-500 border-sky-600 text-white shadow-sm'
                                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {MONTHS[idx]} {isPaid ? '✓' : ''}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200">
                      <span className="font-bold text-sky-900">Total Transfer QRIS</span>
                      <span className="text-base font-extrabold text-sky-700">{formatRp(totalBayarQris)}</span>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Catatan / Nama Pengirim (Opsional)</label>
                      <input
                        type="text"
                        value={qrisCatatan}
                        onChange={e => setQrisCatatan(e.target.value)}
                        placeholder="Misal: a.n. Budi via GoPay"
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-300 space-y-2">
                      <label className="block font-bold text-slate-700">Upload Bukti Transfer QRIS</label>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                          {qrisBuktiData ? (
                            <img src={qrisBuktiData} alt="Preview Bukti" className="w-full h-full object-cover" />
                          ) : (
                            <Icon name="upload" className="w-5 h-5 text-slate-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleQrisBuktiUpload}
                            className="text-[11px] w-full"
                          />
                          {qrisBuktiName && (
                            <div className="flex items-center justify-between gap-2 mt-1">
                              <span className="text-[10px] text-emerald-700 font-bold truncate">{qrisBuktiName}</span>
                              <button
                                type="button"
                                onClick={() => { setQrisBuktiData(''); setQrisBuktiName(''); }}
                                className="text-[10px] font-bold text-rose-600 hover:underline shrink-0"
                              >
                                Hapus
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={validSelected.length === 0}
                    className={`w-full py-2.5 rounded-xl font-extrabold text-xs text-white transition ${
                      validSelected.length === 0
                        ? 'bg-slate-300 cursor-not-allowed'
                        : 'bg-teal-700 hover:bg-teal-800 shadow-sm'
                    }`}
                  >
                    Saya Sudah Bayar • Catat ke Kartu Iuran
                  </button>
                  <p className="text-[10px] text-slate-500 text-center">
                    Setelah dikonfirmasi, bulan terpilih otomatis tercentang di Kartu Iuran, tercatat di Buku Kas, dan notifikasi dikirim ke Admin/Bendahara untuk verifikasi mutasi.
                  </p>
                </form>
              </div>
            );
          })()}

      </>
  );
}
window.ERT = window.ERT || {};
window.ERT.Modals = Modals;
