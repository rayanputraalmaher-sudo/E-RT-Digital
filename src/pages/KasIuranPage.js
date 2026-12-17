function KasIuranPage({ app }) {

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
<>
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="text-xs font-bold uppercase text-slate-400">Saldo Akhir Kas RT</div>
                      <div className="text-2xl font-extrabold text-teal-700 mt-1">{formatRp(kasSummary.saldo)}</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="text-xs font-bold uppercase text-slate-400">Total Pemasukan</div>
                      <div className="text-2xl font-extrabold text-emerald-600 mt-1">{formatRp(kasSummary.masuk)}</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="text-xs font-bold uppercase text-slate-400">Total Pengeluaran</div>
                      <div className="text-2xl font-extrabold text-rose-600 mt-1">{formatRp(kasSummary.keluar)}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setKasTab('buku')}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition ${kasTab === 'buku' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                      >
                        Buku Kas Umum ({db.transaksi.length})
                      </button>
                      <button
                        onClick={() => setKasTab('matriks')}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition ${kasTab === 'matriks' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                      >
                        {isWarga ? 'Iuran Keluarga Saya' : `Matriks Iuran Warga (${iuranTotals.totalKK} KK • ${iuranTotals.persen}%)`}
                      </button>
                    </div>

                    {!isWarga && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button onClick={() => setReportModal('kas')} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50">
                          <Icon name="print" className="w-4 h-4 text-teal-700" /> Laporan Kas
                        </button>
                        <button onClick={() => setReportModal('iuran')} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800">
                          <Icon name="print" className="w-4 h-4" /> Laporan Iuran Per Warga
                        </button>
                      </div>
                    )}
                  </div>

                  {kasTab === 'matriks' ? (
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="text-slate-600">Tarif Iuran Wajib:</span>
                            {canManageFinance ? (
                              <div className="inline-flex items-center gap-1 bg-teal-50 border border-teal-200 rounded-lg px-2 py-1">
                                <span className="text-xs font-bold text-teal-800">Rp</span>
                                <input
                                  type="number"
                                  value={settings.tarifIuran}
                                  onChange={e => setSettings(s => ({ ...s, tarifIuran: Number(e.target.value) || 0 }))}
                                  className="w-24 bg-transparent font-extrabold text-teal-900 text-sm focus:outline-none"
                                />
                                <span className="text-xs text-teal-700">/ KK / Bulan</span>
                              </div>
                            ) : (
                              <strong className="text-teal-800">{formatRp(settings.tarifIuran)} / KK / Bulan</strong>
                            )}
                          </div>
                          <div className="text-sm font-extrabold text-slate-900 mt-1.5">
                            Total Terkumpul: <span className="text-teal-700">{formatRp(iuranTotals.totalUang)}</span> ({iuranTotals.totalKK} KK • {iuranTotals.totalBulan} bulan lunas)
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Urutan &amp; jumlah warga mengikuti Data Warga. Geser ke atas/bawah atau kiri/kanan pada tabel.
                          </div>
                        </div>
                        {!isWarga && (
                          <button onClick={exportIuranCSV} className="self-start sm:self-center flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800">
                            <Icon name="download" className="w-4 h-4" /> Unduh CSV Matriks
                          </button>
                        )}
                      </div>

                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm matrix-scroll">
                        <table className="w-full text-left border-collapse min-w-[920px]">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold text-slate-500 uppercase">
                              <th className="p-3 bg-slate-50">No &amp; Kepala Keluarga</th>
                              {MONTHS.map(m => <th key={m} className="p-2 text-center bg-slate-50">{m}</th>)}
                              <th className="p-3 text-right bg-slate-50">Total Bayar</th>
                              <th className="p-3 text-center bg-slate-50">Aksi</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs">
                            {iuranRows.map((r, rowIdx) => (
                              <tr key={r.warga_id || r.id} className="hover:bg-slate-50/80">
                                <td className="p-3 bg-white border-r border-slate-100">
                                  <div className="font-bold text-slate-900">
                                    <span className="text-[11px] font-extrabold text-teal-700 mr-1.5">{rowIdx + 1}.</span>
                                    {r.kepala_keluarga}
                                  </div>
                                  <div className="text-[11px] text-slate-500 pl-4">{r.blok}</div>
                                </td>
                                {MONTH_KEYS.map(k => (
                                  <td key={k} className="p-1 text-center">
                                    <button
                                      type="button"
                                      disabled={!canManageFinance}
                                      onClick={() => toggleMonth(r, k)}
                                      className={`tap-cell w-8 h-8 rounded-lg inline-flex items-center justify-center transition active:scale-95 ${
                                        r[k] ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-400'
                                      } ${canManageFinance ? 'hover:bg-slate-200 cursor-pointer' : 'cursor-default opacity-90'}`}
                                    >
                                      {r[k] ? <Icon name="check" className="w-4 h-4" /> : '-'}
                                    </button>
                                  </td>
                                ))}
                                <td className="p-3 text-right font-extrabold text-slate-900 whitespace-nowrap">
                                  {formatRp(r.totalBayar)}
                                  <div className="text-[10px] font-normal text-slate-500">{r.paidMonths}/12 bln ({r.persen}%)</div>
                                </td>
                                <td className="p-3 text-center whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1">
                                    {canManageFinance && (
                                      <button onClick={() => setEditingIuran({ ...r })} className="px-2.5 py-1.5 rounded-lg bg-teal-50 text-teal-800 hover:bg-teal-100 font-bold text-[11px]">
                                        Edit Manual
                                      </button>
                                    )}
                                    <button onClick={() => setKartuWarga(r)} className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-[11px]">
                                      Kartu
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 bg-white p-4 rounded-2xl border border-slate-200">
                        <div className="text-sm font-bold text-slate-800">Rincian Transaksi Kas RT</div>
                        <div className="flex items-center gap-2">
                          {!isWarga && (
                            <button onClick={exportKasCSV} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-800">
                              <Icon name="download" className="w-4 h-4" /> Unduh CSV Kas
                            </button>
                          )}
                          {canManageFinance && (
                            <button onClick={() => setShowNewTrx(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">
                              <Icon name="plus" className="w-4 h-4" /> Tambah Transaksi
                            </button>
                          )}
                        </div>
                      </div>

                      {showNewTrx && canManageFinance && (
                        <div className="bg-white p-4 rounded-2xl border border-teal-200 space-y-3">
                          <div className="font-bold text-sm text-teal-900">Catat Transaksi Kas Baru</div>
                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                            <input type="date" value={newTrx.tanggal} onChange={e => setNewTrx({ ...newTrx, tanggal: e.target.value })} className="border rounded-xl px-3 py-2 text-xs" />
                            <select value={newTrx.tipe} onChange={e => setNewTrx({ ...newTrx, tipe: e.target.value })} className="border rounded-xl px-3 py-2 text-xs">
                              <option value="MASUK">Pemasukan (+)</option>
                              <option value="KELUAR">Pengeluaran (-)</option>
                            </select>
                            <input type="text" placeholder="Kategori" value={newTrx.kategori} onChange={e => setNewTrx({ ...newTrx, kategori: e.target.value })} className="border rounded-xl px-3 py-2 text-xs" />
                            <input type="number" placeholder="Nominal (Rp)" value={newTrx.jumlah} onChange={e => setNewTrx({ ...newTrx, jumlah: e.target.value })} className="border rounded-xl px-3 py-2 text-xs" />
                          </div>
                          <input type="text" placeholder="Keterangan transaksi..." value={newTrx.keterangan} onChange={e => setNewTrx({ ...newTrx, keterangan: e.target.value })} className="w-full border rounded-xl px-3 py-2 text-xs" />
                          <div className="flex justify-end gap-2">
                            <button onClick={() => setShowNewTrx(false)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600">Batal</button>
                            <button
                              onClick={() => {
                                if (!newTrx.keterangan || !newTrx.jumlah) return;
                                const item = { ...newTrx, id: 'TRX-' + Date.now().toString().slice(-5), jumlah: Number(newTrx.jumlah) };
                                const nextDb = { ...db, transaksi: [...db.transaksi, item] };
                                setShowNewTrx(false);
                                setNewTrx({ tanggal: '2026-12-08', tipe: 'MASUK', kategori: 'Iuran Warga', keterangan: '', jumlah: '' });
                                commitDb(nextDb, 'Transaksi kas ditambahkan.');
                              }}
                              className="px-4 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold"
                            >
                              Simpan Transaksi
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                            <tr>
                              <th className="p-3">Tanggal</th>
                              <th className="p-3">Kategori</th>
                              <th className="p-3">Keterangan</th>
                              <th className="p-3 text-right">Nominal</th>
                              {canManageFinance && <th className="p-3 text-center">Hapus</th>}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {db.transaksi.map(t => (
                              <tr key={t.id}>
                                <td className="p-3 whitespace-nowrap">{t.tanggal}</td>
                                <td className="p-3 font-semibold">{t.kategori}</td>
                                <td className="p-3">{t.keterangan}</td>
                                <td className={`p-3 text-right font-extrabold whitespace-nowrap ${t.tipe === 'MASUK' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                  {t.tipe === 'MASUK' ? '+ ' : '- '}{formatRp(t.jumlah)}
                                </td>
                                {canManageFinance && (
                                  <td className="p-3 text-center">
                                    <button
                                      onClick={() => commitDb({ ...db, transaksi: db.transaksi.filter(x => x.id !== t.id) }, 'Transaksi dihapus.')}
                                      className="p-1 text-rose-500 hover:bg-rose-50 rounded"
                                    >
                                      <Icon name="trash" className="w-4 h-4" />
                                    </button>
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {kasTab === 'matriks' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 mt-4">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-extrabold text-slate-900">Riwayat Transaksi Kas RT</h3>
                          <p className="text-[11px] text-slate-500">Catatan pemasukan &amp; pengeluaran kas terbaru.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setKasTab('buku')}
                          className="text-xs font-bold text-teal-700 hover:underline shrink-0"
                        >
                          Lihat Semua
                        </button>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {[...(db.transaksi || [])].reverse().slice(0, 8).map(trx => (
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
                                  Bukti
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                        {(!db.transaksi || db.transaksi.length === 0) && (
                          <div className="py-4 text-center text-xs text-slate-400">Belum ada riwayat transaksi kas.</div>
                        )}
                      </div>
                    </div>
                  )}
                </>

      </>
  );
}
window.ERT = window.ERT || {};
window.ERT.KasIuranPage = KasIuranPage;
