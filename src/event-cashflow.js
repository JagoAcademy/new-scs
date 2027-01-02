import { supabaseClient } from './supabase.js';

let currentEventId = null;
let currentUserId = null;
let isEventMaker = false;
let eventTitle = '';
let currentEventData = null;
let allCashflows = [];
let allRegistrations = [];
let clubSummaries = [];
let expandedClubKeys = new Set();
let totalRegistrasiLunasRp = 0;
let totalRefundRp = 0;
let unlinkedRefundRp = 0;
let refundSummariesByRegId = new Map();
let expandedRefundRegIds = new Set();
let currentRefundModalReg = null;
const REFUND_TAG_RE = /\[REFUND_REG:([^\]]+)\]/i;

function getTodayLocalIso() {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split('T')[0];
}

function extractRefundRegId(item) {
    const m = String(item?.keterangan || '').match(REFUND_TAG_RE);
    return m ? m[1].trim() : null;
}

function stripRefundTag(text) {
    return String(text || '').replace(REFUND_TAG_RE, '').trim();
}

function getRegRefundInfo(regId) {
    return refundSummariesByRegId.get(String(regId)) || { totalRefund: 0, entries: [] };
}

function getLunasRegistrations() {
    return allRegistrations
        .filter((r) => String(r.status_pembayaran || '').trim() === 'Lunas')
        .sort((a, b) => {
            const nameCmp = String(a.nama_peserta || '').localeCompare(String(b.nama_peserta || ''), 'id', { sensitivity: 'base' });
            if (nameCmp !== 0) return nameCmp;
            return String(a.klub_asal || '').localeCompare(String(b.klub_asal || ''), 'id', { sensitivity: 'base' });
        });
}

function computeRefundIndex() {
    refundSummariesByRegId = new Map();
    totalRefundRp = 0;
    unlinkedRefundRp = 0;

    const lunasIdSet = new Set(getLunasRegistrations().map((r) => String(r.id)));

    (allCashflows || []).forEach((item) => {
        if (String(item.tipe || '').trim() !== 'KELUAR') return;
        const nominal = Number(item.nominal) || 0;
        const linkedId = extractRefundRegId(item);
        const isRefundCat = String(item.kategori || '').trim().toLowerCase() === 'refund peserta';

        if (linkedId) {
            const key = String(linkedId);
            if (!refundSummariesByRegId.has(key)) {
                refundSummariesByRegId.set(key, { totalRefund: 0, entries: [] });
            }
            const bucket = refundSummariesByRegId.get(key);
            bucket.totalRefund += nominal;
            bucket.entries.push(item);
            totalRefundRp += nominal;
            if (!lunasIdSet.has(key)) {
                unlinkedRefundRp += nominal;
            }
        } else if (isRefundCat) {
            totalRefundRp += nominal;
            unlinkedRefundRp += nominal;
        }
    });
}

function getRefundStatusInfo(biaya, refundedRp) {
    if (refundedRp <= 0) {
        return {
            key: 'BELUM',
            label: 'Belum Refund',
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">Belum Refund</span>`
        };
    }
    if (biaya <= 0 || refundedRp > biaya) {
        return {
            key: 'FULL',
            label: 'Over Refund',
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">Over Refund</span>`
        };
    }
    if (refundedRp >= biaya) {
        return {
            key: 'FULL',
            label: 'Sudah Refund',
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">Sudah Refund</span>`
        };
    }
    return {
        key: 'SEBAGIAN',
        label: 'Refund Sebagian',
        badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">Refund Sebagian</span>`
    };
}

function populateRefundClubFilter() {
    const sel = document.getElementById('filterRefundClub');
    if (!sel) return;
    const prevVal = sel.value || 'ALL';
    const clubs = new Set();
    getLunasRegistrations().forEach((r) => {
        clubs.add(String(r.klub_asal || '').trim() || 'Tanpa Nama Klub');
    });
    const sorted = Array.from(clubs).sort((a, b) => a.localeCompare(b, 'id', { sensitivity: 'base' }));

    sel.innerHTML = `<option value="ALL">Semua Klub (${sorted.length})</option>` +
        sorted.map((club) => `<option value="${escapeHtml(club)}">${escapeHtml(club)}</option>`).join('');

    if (prevVal === 'ALL' || sorted.includes(prevVal)) {
        sel.value = prevVal;
    } else {
        sel.value = 'ALL';
    }
}

function getFilteredRefundRegistrations() {
    const statusFilter = document.getElementById('filterRefundStatus')?.value || 'ALL';
    const clubFilter = document.getElementById('filterRefundClub')?.value || 'ALL';
    const keyword = (document.getElementById('searchRefundName')?.value || '').toLowerCase().trim();

    return getLunasRegistrations().filter((r) => {
        const biaya = Number(r.total_biaya) || 0;
        const rf = getRegRefundInfo(r.id);
        const stKey = getRefundStatusInfo(biaya, rf.totalRefund).key;
        const klub = String(r.klub_asal || '').trim() || 'Tanpa Nama Klub';

        if (statusFilter === 'BELUM' && stKey !== 'BELUM') return false;
        if (statusFilter === 'SUDAH_ADA' && rf.totalRefund <= 0) return false;
        if (statusFilter === 'SEBAGIAN' && stKey !== 'SEBAGIAN') return false;
        if (statusFilter === 'FULL' && stKey !== 'FULL') return false;
        if (clubFilter !== 'ALL' && klub !== clubFilter) return false;

        if (keyword) {
            const matchName = String(r.nama_peserta || '').toLowerCase().includes(keyword);
            const matchClub = klub.toLowerCase().includes(keyword);
            const matchF1 = String(r.f1_id || '').toLowerCase().includes(keyword);
            if (!matchName && !matchClub && !matchF1) return false;
        }
        return true;
    });
}

window.toggleRefundDetail = function(encodedRegId) {
    const regId = decodeURIComponent(encodedRegId);
    if (expandedRefundRegIds.has(regId)) {
        expandedRefundRegIds.delete(regId);
    } else {
        expandedRefundRegIds.add(regId);
    }
    renderRefundLunasTable();
};

function renderRefundLunasTable() {
    const tbody = document.getElementById('refundLunasTableBody');
    const tfoot = document.getElementById('refundLunasTableFoot');
    const badge = document.getElementById('refundSummaryBadge');
    if (!tbody || !tfoot) return;

    const allLunas = getLunasRegistrations();
    let globalBiayaLunas = 0;
    let globalLinkedRefund = 0;
    let globalCountFull = 0;
    let globalCountPartial = 0;

    allLunas.forEach((r) => {
        const biaya = Number(r.total_biaya) || 0;
        const rf = getRegRefundInfo(r.id);
        const stKey = getRefundStatusInfo(biaya, rf.totalRefund).key;
        globalBiayaLunas += biaya;
        globalLinkedRefund += rf.totalRefund;
        if (stKey === 'FULL') globalCountFull++;
        if (stKey === 'SEBAGIAN') globalCountPartial++;
    });

    const lunasRpEl = document.getElementById('refundStatTotalLunasRp');
    const lunasSubEl = document.getElementById('refundStatTotalLunasSub');
    const refundRpEl = document.getElementById('refundStatTotalRefundRp');
    const refundSubEl = document.getElementById('refundStatTotalRefundSub');
    const netRpEl = document.getElementById('refundStatNetLunasRp');
    const netSubEl = document.getElementById('refundStatNetLunasSub');

    if (lunasRpEl) lunasRpEl.innerText = formatRupiah(globalBiayaLunas);
    if (lunasSubEl) lunasSubEl.innerText = `${allLunas.length} registrasi lunas`;
    if (refundRpEl) refundRpEl.innerText = formatRupiah(totalRefundRp);
    if (refundSubEl) {
        let sub = `${globalCountFull} full • ${globalCountPartial} sebagian`;
        if (unlinkedRefundRp > 0) sub += ` (+ ${formatRupiah(unlinkedRefundRp)} tanpa tautan nama)`;
        refundSubEl.innerText = sub;
    }
    if (netRpEl) netRpEl.innerText = formatRupiah(globalBiayaLunas - totalRefundRp);
    if (netSubEl) netSubEl.innerText = `Lunas (${formatRupiah(globalBiayaLunas)}) - Refund`;

    const filtered = getFilteredRefundRegistrations();
    if (badge) badge.innerText = `${filtered.length} Nama`;

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="p-8 text-center text-slate-400 font-bold">Belum ada peserta berstatus Lunas yang sesuai filter.</td></tr>`;
        tfoot.innerHTML = '';
        return;
    }

    let sumBiaya = 0;
    let sumRefund = 0;
    let sumNet = 0;
    let countFull = 0;
    let countPartial = 0;

    let html = '';
    filtered.forEach((r, idx) => {
        const biaya = Number(r.total_biaya) || 0;
        const rf = getRegRefundInfo(r.id);
        const refunded = rf.totalRefund;
        const sisa = Math.max(0, biaya - refunded);
        const net = biaya - refunded;
        const stInfo = getRefundStatusInfo(biaya, refunded);
        const klub = String(r.klub_asal || '').trim() || 'Tanpa Nama Klub';
        const nomorList = formatNomorLombaList(r.nomor_lomba);
        const safeId = encodeKeySafe(String(r.id));
        const hasHistory = rf.entries.length > 0;
        const isExpanded = expandedRefundRegIds.has(String(r.id));

        sumBiaya += biaya;
        sumRefund += refunded;
        sumNet += net;
        if (stInfo.key === 'FULL') countFull++;
        if (stInfo.key === 'SEBAGIAN') countPartial++;

        const histBtnHtml = hasHistory
            ? `<button type="button" onclick="window.toggleRefundDetail('${safeId}')" class="mt-1 inline-block text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30 px-2 py-0.5 rounded-md border border-rose-200 dark:border-rose-800 cursor-pointer">${isExpanded ? 'Tutup Log ▲' : `Log (${rf.entries.length}) ▾`}</button>`
            : '';

        let actionParts = [];
        if (isEventMaker && sisa > 0) {
            actionParts.push(`<button type="button" onclick="window.openRefundModal('${safeId}')" class="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-black transition cursor-pointer">💸 Refund</button>`);
        } else if (sisa <= 0 && refunded > 0) {
            actionParts.push(`<span class="inline-block px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 text-[10px] font-black border border-rose-200 dark:border-rose-800">Selesai</span>`);
        } else if (!isEventMaker && !hasHistory) {
            actionParts.push(`<span class="text-[11px] text-slate-400">${biaya <= 0 ? 'Rp 0' : 'Read-only'}</span>`);
        } else if (biaya <= 0 && !hasHistory) {
            actionParts.push(`<span class="text-[11px] text-slate-400">Rp 0</span>`);
        }
        if (hasHistory) {
            actionParts.push(`<button type="button" onclick="window.openRefundReceiptByReg('${safeId}')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[11px] font-black transition cursor-pointer" title="Buka Nota Refund / Save PDF / WA">🧾 Nota</button>`);
            actionParts.push(`<button type="button" onclick="window.copyRefundWa('${safeId}')" class="px-2 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-black cursor-pointer" title="Salin konfirmasi WA">📋 WA</button>`);
        }

        html += `
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${idx + 1}</td>
                <td class="p-4">
                    <div class="text-xs font-black text-slate-800 dark:text-slate-100 uppercase">${escapeHtml(r.nama_peserta)}</div>
                    <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${escapeHtml(r.f1_id || 'TAMU')}</span>
                        ${histBtnHtml}
                    </div>
                </td>
                <td class="p-4 text-xs font-bold text-slate-700 dark:text-slate-200">${escapeHtml(klub)}</td>
                <td class="p-4 whitespace-normal max-w-[220px]">
                    <div class="text-[11px] font-bold text-slate-700 dark:text-slate-200">${escapeHtml(r.kelompok_umur || '-')} • ${escapeHtml(r.gender || '-')}</div>
                    <div class="text-[10px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">${escapeHtml(nomorList)}</div>
                </td>
                <td class="p-4 text-right font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">${formatRupiah(biaya)}</td>
                <td class="p-4 text-right font-mono text-xs font-black ${refunded > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400'}">${refunded > 0 ? '-' : ''}${formatRupiah(refunded)}</td>
                <td class="p-4 text-right font-mono text-xs font-black ${net < 0 ? 'text-purple-600 dark:text-purple-400' : 'text-slate-800 dark:text-slate-100'}">${formatRupiah(net)}</td>
                <td class="p-4 text-center">${stInfo.badgeHtml}</td>
                <td class="p-4 text-center">
                    <div class="flex items-center justify-center gap-1.5">${actionParts.join('')}</div>
                </td>
            </tr>
        `;

        if (isExpanded && hasHistory) {
            const logRowsHtml = rf.entries.map((entry) => {
                const cleanKet = stripRefundTag(entry.keterangan);
                const buktiHtml = entry.bukti_url
                    ? `<a href="${escapeHtml(entry.bukti_url)}" target="_blank" class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded text-[10px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Bukti</a>`
                    : `<span class="text-[10px] text-slate-400">-</span>`;
                const safeEntryId = escapeHtml(String(entry.id));
                const safeEntryParam = encodeKeySafe(String(entry.id));
                const aksiEntry = isEventMaker
                    ? `<td class="py-2 px-3 text-center space-x-1 whitespace-nowrap">
                            <button type="button" onclick="window.openRefundReceiptByCashflow('${safeEntryParam}')" class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded text-[10px] font-bold cursor-pointer" title="Nota Refund">🧾</button>
                            <button type="button" onclick="window.editCashflow('${safeEntryId}')" class="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded text-[10px] font-bold cursor-pointer">✏️</button>
                            <button type="button" onclick="window.deleteCashflow('${safeEntryId}')" class="px-2 py-0.5 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded text-[10px] font-bold cursor-pointer">🗑️</button>
                       </td>`
                    : '';
                const collabLogNotaBtn = !isEventMaker
                    ? `<button type="button" onclick="window.openRefundReceiptByCashflow('${safeEntryParam}')" class="ml-2 px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded text-[9px] font-black cursor-pointer">🧾 Nota</button>`
                    : '';
                return `
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0 text-[11px]">
                        <td class="py-2 px-3 font-mono font-bold text-slate-600 dark:text-slate-300">${escapeHtml(entry.tanggal)}</td>
                        <td class="py-2 px-3 text-slate-700 dark:text-slate-200 whitespace-normal max-w-md">${escapeHtml(cleanKet)}${collabLogNotaBtn}</td>
                        <td class="py-2 px-3 text-slate-600 dark:text-slate-300 font-bold">${escapeHtml(entry.metode || '-')}</td>
                        <td class="py-2 px-3 text-center">${buktiHtml}</td>
                        <td class="py-2 px-3 text-right font-mono font-black text-rose-600 dark:text-rose-400">-${formatRupiah(entry.nominal)}</td>
                        ${aksiEntry}
                    </tr>
                `;
            }).join('');

            html += `
                <tr class="bg-rose-50/40 dark:bg-slate-900/60">
                    <td colspan="9" class="p-3 sm:p-4">
                        <div class="text-[10px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-2">
                            Riwayat Transaksi Refund — ${escapeHtml(r.nama_peserta)} (${rf.entries.length} transaksi)
                        </div>
                        <div class="rounded-xl border border-rose-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-100/80 dark:bg-slate-900/70 text-[10px] uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th class="py-2 px-3 font-bold">Tanggal</th>
                                        <th class="py-2 px-3 font-bold">Keterangan</th>
                                        <th class="py-2 px-3 font-bold">Metode</th>
                                        <th class="py-2 px-3 font-bold text-center">Bukti</th>
                                        <th class="py-2 px-3 font-bold text-right">Nominal</th>
                                        ${isEventMaker ? '<th class="py-2 px-3 font-bold text-center">Aksi</th>' : ''}
                                    </tr>
                                </thead>
                                <tbody>${logRowsHtml}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `;
        }
    });

    tbody.innerHTML = html;
    tfoot.innerHTML = `
        <tr>
            <td colspan="4" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${filtered.length} Nama Lunas)</td>
            <td class="p-4 text-right font-mono text-xs text-emerald-600 dark:text-emerald-400">${formatRupiah(sumBiaya)}</td>
            <td class="p-4 text-right font-mono text-xs text-rose-600 dark:text-rose-400">${sumRefund > 0 ? '-' : ''}${formatRupiah(sumRefund)}</td>
            <td class="p-4 text-right font-mono text-xs text-slate-900 dark:text-white">${formatRupiah(sumNet)}</td>
            <td colspan="2" class="p-4 text-center text-[11px] text-slate-600 dark:text-slate-300">${countFull} Full • ${countPartial} Sebagian</td>
        </tr>
    `;
}

window.openRefundModal = function(encodedRegId) {
    if (!isEventMaker) {
        alert("Hanya pembuat event (Event Maker) yang dapat memproses refund.");
        return;
    }
    const regId = decodeURIComponent(encodedRegId);
    const reg = allRegistrations.find((r) => String(r.id) === String(regId));
    if (!reg || String(reg.status_pembayaran || '').trim() !== 'Lunas') {
        alert("Data pendaftaran berstatus Lunas tidak ditemukan.");
        return;
    }

    const biaya = Number(reg.total_biaya) || 0;
    const rf = getRegRefundInfo(reg.id);
    const sisa = Math.max(0, biaya - rf.totalRefund);
    if (sisa <= 0) {
        alert("Pendaftaran ini sudah direfund penuh (sisa Rp 0).");
        return;
    }

    currentRefundModalReg = { reg, biaya, refunded: rf.totalRefund, sisa };

    document.getElementById('refundRegId').value = reg.id;
    document.getElementById('refundInfoNama').innerText = reg.nama_peserta || '-';
    document.getElementById('refundInfoMeta').innerText = `${reg.klub_asal || 'Tanpa Nama Klub'} • ID: ${reg.f1_id || 'TAMU'} • ${reg.kelompok_umur || '-'} (${reg.gender || '-'})`;
    document.getElementById('refundInfoBiaya').innerText = formatRupiah(biaya);
    document.getElementById('refundInfoSudah').innerText = formatRupiah(rf.totalRefund);
    document.getElementById('refundInfoSisa').innerText = formatRupiah(sisa);
    document.getElementById('refundTanggal').value = getTodayLocalIso();
    document.getElementById('refundMetode').value = 'Transfer Bank';

    const nomInput = document.getElementById('refundNominal');
    nomInput.value = sisa;
    nomInput.max = sisa;
    document.getElementById('refundNominalHint').innerText = `Maksimal refund: ${formatRupiah(sisa)}`;
    document.getElementById('refundRekening').value = '';
    document.getElementById('refundAlasan').value = '';
    document.getElementById('refundBuktiFile').value = '';

    document.getElementById('refundModal').classList.remove('hidden');
};

function closeRefundModal() {
    document.getElementById('refundModal')?.classList.add('hidden');
    currentRefundModalReg = null;
}

function setupRefundModalEvents() {
    const modal = document.getElementById('refundModal');
    const form = document.getElementById('formRefund');
    if (!modal || !form) return;

    document.getElementById('btnCloseRefundModal')?.addEventListener('click', closeRefundModal);
    document.getElementById('btnCancelRefundModal')?.addEventListener('click', closeRefundModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeRefundModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeRefundModal();
        }
    });

    document.getElementById('btnRefundPresetFull')?.addEventListener('click', () => {
        if (!currentRefundModalReg) return;
        document.getElementById('refundNominal').value = currentRefundModalReg.sisa;
    });

    document.getElementById('btnRefundPresetHalf')?.addEventListener('click', () => {
        if (!currentRefundModalReg) return;
        document.getElementById('refundNominal').value = Math.max(1, Math.round(currentRefundModalReg.sisa / 2));
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!isEventMaker) {
            alert("Hanya pembuat event yang dapat menyimpan refund.");
            return;
        }
        if (!currentRefundModalReg) return;

        const { reg, sisa } = currentRefundModalReg;
        const tanggal = document.getElementById('refundTanggal').value;
        const metode = document.getElementById('refundMetode').value;
        const nominal = parseFloat(document.getElementById('refundNominal').value);
        const rekening = document.getElementById('refundRekening').value.trim();
        const alasan = document.getElementById('refundAlasan').value.trim();
        const fileInput = document.getElementById('refundBuktiFile').files[0];

        if (!tanggal || !alasan || isNaN(nominal) || nominal <= 0) {
            alert("Lengkapi tanggal, nominal valid, dan alasan refund.");
            return;
        }
        if (nominal > sisa) {
            alert(`Nominal refund melebihi sisa yang bisa direfund (${formatRupiah(sisa)}).`);
            return;
        }
        if (fileInput && fileInput.size > 2 * 1024 * 1024) {
            alert("Ukuran file bukti maksimal 2MB.");
            return;
        }

        const btnSubmit = document.getElementById('btnSubmitRefund');
        btnSubmit.disabled = true;
        btnSubmit.innerText = '⏳ Menyimpan...';

        try {
            let buktiUrl = null;
            if (fileInput) {
                const fileExt = (fileInput.name.split('.').pop() || 'jpg').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
                const safeRegPart = String(reg.id).replace(/[^a-zA-Z0-9_-]/g, '');
                const fileName = `refund_${currentEventId}_${safeRegPart}_${Date.now()}.${fileExt}`;
                const { error: upErr } = await supabaseClient.storage.from('bukti-transaksi').upload(fileName, fileInput);
                if (upErr) throw upErr;
                const { data: urlData } = supabaseClient.storage.from('bukti-transaksi').getPublicUrl(fileName);
                buktiUrl = urlData.publicUrl;
            }

            const klub = String(reg.klub_asal || '').trim() || 'Tanpa Nama Klub';
            const parts = [`[REFUND_REG:${reg.id}] Refund ${reg.nama_peserta} (${klub})`];
            if (rekening) parts.push(`Tujuan: ${rekening}`);
            parts.push(`Alasan: ${alasan}`);

            const payload = {
                event_id: currentEventId,
                tanggal,
                tipe: 'KELUAR',
                kategori: 'Refund Peserta',
                keterangan: parts.join(' | '),
                nominal,
                metode,
                bukti_url: buktiUrl,
                created_by: currentUserId
            };

            const { error: insErr } = await supabaseClient
                .from('event_cashflows')
                .insert([payload]);
            if (insErr) throw insErr;

            expandedRefundRegIds.add(String(reg.id));
            closeRefundModal();
            await loadCashflows();
            alert(`Refund ${formatRupiah(nominal)} untuk ${reg.nama_peserta} berhasil dicatat.`);
        } catch (err) {
            alert("Gagal menyimpan refund: " + err.message);
        } finally {
            btnSubmit.disabled = false;
            btnSubmit.innerText = '💾 Simpan Refund';
        }
    });
}

window.copyRefundWa = async function(encodedRegId) {
    const regId = decodeURIComponent(encodedRegId);
    const reg = allRegistrations.find((r) => String(r.id) === String(regId));
    if (!reg) return;

    const biaya = Number(reg.total_biaya) || 0;
    const rf = getRegRefundInfo(reg.id);
    const stInfo = getRefundStatusInfo(biaya, rf.totalRefund);
    const issuerName = (document.getElementById('invoiceCustomIssuer')?.value || '').trim() || `Panitia ${eventTitle || 'Event'}`;

    const lines = [
        `*KONFIRMASI REFUND PESERTA*`,
        `Event: *${eventTitle}*`,
        `Nama Atlet: *${reg.nama_peserta}* (ID: ${reg.f1_id || 'TAMU'})`,
        `Klub: ${reg.klub_asal || 'Tanpa Nama Klub'}`,
        `KU / Gender: ${reg.kelompok_umur || '-'} • ${reg.gender || '-'}`,
        `Nomor Lomba: ${formatNomorLombaList(reg.nomor_lomba)}`,
        ``,
        `• Biaya Lunas: ${formatRupiah(biaya)}`,
        `• Total Refund: *${formatRupiah(rf.totalRefund)}*`,
        `• Sisa Bersih: ${formatRupiah(biaya - rf.totalRefund)}`,
        `• Status: ${stInfo.label}`
    ];

    if (rf.entries.length > 0) {
        lines.push(``);
        lines.push(`*Rincian Transaksi Refund:*`);
        rf.entries.forEach((entry, i) => {
            lines.push(`${i + 1}. ${entry.tanggal} — ${formatRupiah(entry.nominal)} (${entry.metode || '-'}) | ${stripRefundTag(entry.keterangan)}`);
        });
    }

    lines.push(``);
    lines.push(`Salam,\n${issuerName}`);

    const ok = await copyTextToClipboard(lines.join('\n'));
    if (ok) {
        alert(`Konfirmasi refund "${reg.nama_peserta}" berhasil disalin untuk WhatsApp.`);
    } else {
        alert('Gagal menyalin otomatis ke clipboard.');
    }
};

function setupExportRefundExcel() {
    const btn = document.getElementById('btnExportRefundExcel');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const list = getLunasRegistrations();
        if (list.length === 0) {
            alert('Belum ada peserta berstatus Lunas untuk di-export.');
            return;
        }
        const wb = XLSX.utils.book_new();
        const refundRows = list.map((r, idx) => {
            const biaya = Number(r.total_biaya) || 0;
            const rf = getRegRefundInfo(r.id);
            const st = getRefundStatusInfo(biaya, rf.totalRefund).label;
            return {
                'No': idx + 1,
                'Nama Atlet': r.nama_peserta || '-',
                'F1 ID': r.f1_id || 'TAMU',
                'Klub': r.klub_asal || 'Tanpa Nama Klub',
                'KU': r.kelompok_umur || '-',
                'Gender': r.gender || '-',
                'Nomor Lomba': formatNomorLombaList(r.nomor_lomba),
                'Biaya Lunas (Rp)': biaya,
                'Total Refund (Rp)': rf.totalRefund,
                'Sisa Bersih (Rp)': biaya - rf.totalRefund,
                'Status Refund': st,
                'Jml Transaksi Refund': rf.entries.length,
                'Rincian Refund': rf.entries.map((e) => `${e.tanggal} ${formatRupiah(e.nominal)} (${e.metode || '-'}): ${stripRefundTag(e.keterangan)}`).join(' || ') || '-'
            };
        });
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(refundRows), 'Refund_Per_Nama_Lunas');

        const logRows = (allCashflows || [])
            .filter((item) => item.tipe === 'KELUAR' && (extractRefundRegId(item) || String(item.kategori || '').trim().toLowerCase() === 'refund peserta'))
            .map((item, idx) => ({
                'No': idx + 1,
                'Tanggal': item.tanggal,
                'ID Registrasi': extractRefundRegId(item) || '-',
                'Keterangan': stripRefundTag(item.keterangan),
                'Metode': item.metode || '-',
                'Nominal Refund (Rp)': Number(item.nominal) || 0,
                'Link Bukti': item.bukti_url || '-'
            }));
        if (logRows.length > 0) {
            XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(logRows), 'Log_Transaksi_Refund');
        }

        const safeTitle = (eventTitle || `Event_${currentEventId}`).replace(/[^a-zA-Z0-9_-]/g, '_');
        XLSX.writeFile(wb, `Refund_Lunas_${safeTitle}.xlsx`);
    });
}

// State Modal Nota / Invoice
let invoiceModalContext = {
    type: 'club', // 'club' | 'all_clubs' | 'refund_reg' | 'refund_entry'
    clubKey: null,
    mode: 'ALL',  // 'ALL' | 'LUNAS' | 'UNPAID'
    regId: null,
    cashflowId: null
};

function formatRupiah(num) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(Number(num) || 0);
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function encodeKeySafe(str) {
    return encodeURIComponent(String(str || '')).replace(/'/g, '%27');
}

function formatTanggalIndo(dateVal, includeWeekday = false) {
    if (!dateVal) return '-';
    const d = new Date(dateVal);
    if (isNaN(d.getTime())) return String(dateVal);
    const opts = { day: 'numeric', month: 'long', year: 'numeric' };
    if (includeWeekday) opts.weekday = 'long';
    return d.toLocaleDateString('id-ID', opts);
}

function getAthleteUniqueKey(r) {
    const f1 = String(r.f1_id || '').trim().toUpperCase();
    if (f1 && f1 !== 'ESTAFET-VVIP') {
        return `F1:${f1}`;
    }
    const nama = String(r.nama_peserta || '').trim().toLowerCase();
    const klub = String(r.klub_asal || '').trim().toLowerCase();
    const ku = String(r.kelompok_umur || '').trim().toLowerCase();
    const gender = String(r.gender || '').trim().toLowerCase();
    return `GUEST:${nama}|${klub}|${ku}|${gender}`;
}

function formatNomorLombaList(nomorField) {
    if (!Array.isArray(nomorField) || nomorField.length === 0) return '-';
    return nomorField
        .map((n) => (typeof n === 'object' && n !== null ? n.gaya : n))
        .filter(Boolean)
        .join(', ') || '-';
}

function getRegistrationStatusMeta(rawStatus) {
    const st = String(rawStatus || '').trim();
    if (st === 'Lunas') {
        return {
            key: 'LUNAS',
            label: 'Lunas',
            sortOrder: 1,
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">Lunas</span>`,
            darkBadgeHtml: `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">Lunas</span>`
        };
    }
    if (st === 'Menunggu Konfirmasi') {
        return {
            key: 'MENUNGGU',
            label: 'Menunggu Konfirmasi',
            sortOrder: 2,
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">Menunggu Konfirmasi</span>`,
            darkBadgeHtml: `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">Menunggu Konfirmasi</span>`
        };
    }
    return {
        key: 'KERANJANG',
        label: 'Belum Bayar / Keranjang',
        sortOrder: 3,
        badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">Belum Bayar</span>`,
        darkBadgeHtml: `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Keranjang</span>`
    };
}

function getDefaultPaymentNote() {
    const cfg = currentEventData?.config || {};
    const bank = cfg.nama_bank || cfg.bank_name || cfg.bank || '';
    const rek = cfg.no_rekening || cfg.rekening || cfg.bank_account || '';
    const an = cfg.atas_nama || cfg.nama_rekening || cfg.account_name || '';
    if (bank || rek || an) {
        return `Pembayaran transfer ke: ${[bank, rek, an ? `a.n. ${an}` : ''].filter(Boolean).join(' - ')}`;
    }
    if (cfg.info_pembayaran) {
        return String(cfg.info_pembayaran).trim();
    }
    return '';
}

function getEventLocationText() {
    const cfg = currentEventData?.config || {};
    const kotaProv = [currentEventData?.kota, currentEventData?.provinsi].filter(Boolean).join(', ');
    return [cfg.nama_kolam || '', kotaProv].filter(Boolean).join(' - ');
}

function getEventDateText() {
    const start = currentEventData?.start_date || currentEventData?.event_date || currentEventData?.tanggal;
    const end = currentEventData?.end_date;
    if (!start) return '';
    if (end && end !== start) {
        return `${formatTanggalIndo(start)} s/d ${formatTanggalIndo(end)}`;
    }
    return formatTanggalIndo(start, true);
}

function buildInvoiceNumber(label, mode, isAllClubs = false) {
    const year = new Date().getFullYear();
    const safeEvent = String(currentEventId || 'EV').replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase() || 'EV';
    if (isAllClubs) {
        return `RKP/${year}/${safeEvent}/ALL`;
    }
    const safeClub = String(label || 'CLUB').replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase() || 'CLUB';
    const prefix = mode === 'LUNAS' ? 'KWT' : (mode === 'UNPAID' ? 'TAG' : 'INV');
    return `${prefix}/${year}/${safeEvent}/${safeClub}`;
}

function getClubPaymentStatus(club) {
    const pendingRp = club.menungguRp + club.keranjangRp;
    if (club.lunasRp > 0 && pendingRp === 0 && club.unpaidAthletes.size === 0) {
        return {
            key: 'LUNAS',
            label: 'LUNAS',
            stampClass: 'border-emerald-600 text-emerald-700 bg-emerald-50',
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">LUNAS</span>`
        };
    }
    if (club.lunasRp > 0 && (pendingRp > 0 || club.unpaidAthletes.size > 0)) {
        return {
            key: 'SEBAGIAN',
            label: 'SEBAGIAN LUNAS',
            stampClass: 'border-blue-600 text-blue-700 bg-blue-50',
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-blue-100 text-blue-800 border border-blue-200">SEBAGIAN LUNAS</span>`
        };
    }
    if (club.menungguRp > 0 && club.keranjangRp === 0) {
        return {
            key: 'MENUNGGU',
            label: 'MENUNGGU VERIFIKASI',
            stampClass: 'border-amber-600 text-amber-700 bg-amber-50',
            badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">MENUNGGU VERIFIKASI</span>`
        };
    }
    return {
        key: 'BELUM',
        label: 'BELUM LUNAS',
        stampClass: 'border-rose-600 text-rose-700 bg-rose-50',
        badgeHtml: `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">BELUM LUNAS</span>`
    };
}

function getFilteredClubSummaries() {
    const statusFilter = document.getElementById('filterClubRevenueStatus')?.value || 'ALL';
    const keyword = (document.getElementById('searchClubRevenue')?.value || '').toLowerCase().trim();

    return clubSummaries.filter((c) => {
        const pendingTotal = c.menungguRp + c.keranjangRp;
        if (statusFilter === 'LUNAS_ADA' && c.lunasRp <= 0) return false;
        if (statusFilter === 'BELUM_LUNAS' && pendingTotal <= 0 && c.unpaidAthletes.size === 0) return false;

        if (keyword) {
            const matchClub = c.clubName.toLowerCase().includes(keyword);
            const matchAthlete = c.registrations.some((r) => String(r.nama_peserta || '').toLowerCase().includes(keyword));
            if (!matchClub && !matchAthlete) return false;
        }
        return true;
    });
}

async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (_) {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
        ok = document.execCommand('copy');
    } catch (_) {
        ok = false;
    }
    document.body.removeChild(ta);
    return ok;
}

document.addEventListener('DOMContentLoaded', async () => {
    // ==========================================
    // TOGGLE DESKTOP/MOBILE VIEW
    // ==========================================
    const btnToggleView = document.getElementById('btnToggleView');
    const viewportMeta = document.getElementById('viewportMeta');
    const iconDesktop = document.getElementById('iconDesktop');
    const iconMobile = document.getElementById('iconMobile');

    let isDesktopMode = localStorage.getItem('scs_desktop_mode') === 'true';

    function applyViewportMode() {
        if (isDesktopMode) {
            viewportMeta.setAttribute('content', 'width=1280');
            if (iconDesktop) iconDesktop.classList.add('hidden');
            if (iconMobile) iconMobile.classList.remove('hidden');
        } else {
            viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1.0');
            if (iconDesktop) iconDesktop.classList.remove('hidden');
            if (iconMobile) iconMobile.classList.add('hidden');
        }
    }
    applyViewportMode();

    if (btnToggleView) {
        btnToggleView.addEventListener('click', () => {
            isDesktopMode = !isDesktopMode;
            localStorage.setItem('scs_desktop_mode', isDesktopMode);
            applyViewportMode();
        });
    }

    // ==========================================
    // TOGGLE DARK MODE
    // ==========================================
    const btnToggleDark = document.getElementById('btnToggleDark');
    const iconMoon = document.getElementById('iconMoon');
    const iconSun = document.getElementById('iconSun');

    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        if (iconMoon) iconMoon.classList.add('hidden');
        if (iconSun) iconSun.classList.remove('hidden');
    }

    if (btnToggleDark) {
        btnToggleDark.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            const isDark = document.documentElement.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            if (iconMoon) iconMoon.classList.toggle('hidden', isDark);
            if (iconSun) iconSun.classList.toggle('hidden', !isDark);
        });
    }

    // ==========================================
    // VALIDASI PARAMETER & AUTH SESSION
    // ==========================================
    const urlParams = new URLSearchParams(window.location.search);
    currentEventId = urlParams.get('id');

    if (!currentEventId) {
        alert("ID Event tidak ditemukan! Mengembalikan ke Dashboard Utama.");
        window.location.replace('/dashboard.html');
        return;
    }

    const btnBack = document.getElementById('btnBackToEvent');
    if (btnBack) btnBack.href = `/event-dashboard.html?id=${currentEventId}`;

    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session) {
            alert("Akses ditolak! Silakan login terlebih dahulu.");
            window.location.replace('/auth.html');
            return;
        }

        currentUserId = session.user.id;
        const currentUserEmail = session.user.email;

        // Ambil detail event
        const { data: eventData, error: eventErr } = await supabaseClient
            .from('events')
            .select('*')
            .eq('id', currentEventId)
            .single();

        if (eventErr || !eventData) throw new Error("Event tidak ditemukan.");
        currentEventData = eventData;

        // Cek apakah user adalah ID Maker Event (Owner langsung atau Owner Club pembuat event)
        if (eventData.owner_id === currentUserId) {
            isEventMaker = true;
        } else if (eventData.club_id) {
            const { data: clubOwner } = await supabaseClient
                .from('clubs')
                .select('owner_id')
                .eq('id', eventData.club_id)
                .maybeSingle();
            if (clubOwner && clubOwner.owner_id === currentUserId) {
                isEventMaker = true;
            }
        }

        // Cek apakah user adalah Kolaborator Event
        let isCollab = false;
        let collabRole = 'Kolaborator';
        const { data: collabData } = await supabaseClient
            .from('event_collaborators')
            .select('id, role')
            .eq('event_id', currentEventId)
            .eq('user_id', currentUserId)
            .maybeSingle();

        if (collabData) {
            isCollab = true;
            collabRole = collabData.role || 'Kolaborator';
        }

        const isSuperAdmin = currentUserEmail === 'radityaraja@gmail.com';
        const canView = isEventMaker || isCollab || isSuperAdmin;

        if (!canView) {
            alert("🛑 Akses Ditolak! Hanya pembuat event dan kolaborator terdaftar yang dapat melihat cashflow event ini.");
            window.location.replace('/dashboard.html');
            return;
        }

        // Tampilkan Header Event
        eventTitle = eventData.event_name;
        document.getElementById('cfEventName').innerText = eventData.event_name;
        document.getElementById('cfEventSubdomain').innerText = `${eventData.subdomain}.f1swimming.com`;

        // Atur UI berdasarkan Hak Akses (Maker vs Kolaborator)
        const roleBadge = document.getElementById('roleBadge');
        const sectionInput = document.getElementById('sectionInputCashflow');
        const collabNotice = document.getElementById('collabReadOnlyNotice');
        const thAksi = document.getElementById('thAksiCashflow');

        if (isEventMaker) {
            roleBadge.innerText = "👑 Event Maker (Full Akses)";
            roleBadge.className = "px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800";
            sectionInput.classList.remove('hidden');
            thAksi.classList.remove('hidden');
            document.getElementById('cfTanggal').value = new Date().toISOString().split('T')[0];
        } else {
            roleBadge.innerText = `👁️ Mode Lihat (${collabRole})`;
            roleBadge.className = "px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800";
            sectionInput.classList.add('hidden');
            thAksi.classList.add('hidden');
            collabNotice.classList.remove('hidden');
        }

        // Setup Filter & Search Cashflow
        document.getElementById('filterTipeCashflow').addEventListener('change', renderCashflowTable);
        document.getElementById('searchCashflow').addEventListener('input', renderCashflowTable);

        // Setup Filter & Search Rekap Klub
        document.getElementById('filterClubRevenueStatus').addEventListener('change', renderClubRevenueTable);
        document.getElementById('searchClubRevenue').addEventListener('input', renderClubRevenueTable);

        // Setup Filter, Search, Modal & Export Refund Per Nama (Status Lunas)
        document.getElementById('filterRefundStatus')?.addEventListener('change', renderRefundLunasTable);
        document.getElementById('filterRefundClub')?.addEventListener('change', renderRefundLunasTable);
        document.getElementById('searchRefundName')?.addEventListener('input', renderRefundLunasTable);
        setupRefundModalEvents();
        setupExportRefundExcel();

        // Setup Modal Nota / Invoice
        setupInvoiceModalEvents();

        // Setup Form Submit (Hanya aktif untuk Event Maker)
        if (isEventMaker) {
            setupCashflowForm();
        }

        // Setup Export Excel
        setupExportExcel();

        // Muat Data
        await loadRegistrationAnalytics();
        await loadCashflows();

    } catch (err) {
        console.error(err);
        alert("Gagal memuat halaman cashflow: " + err.message);
    }
});

async function loadRegistrationAnalytics() {
    const tbodyClub = document.getElementById('clubRevenueTableBody');
    try {
        const { data, error } = await supabaseClient
            .from('event_registrations')
            .select('id, f1_id, nama_peserta, klub_asal, kelompok_umur, gender, nomor_lomba, total_biaya, status_pembayaran, created_at')
            .eq('event_id', currentEventId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        allRegistrations = data || [];
        computeQuotaAndClubStats();
        computeRefundIndex();
        updateSummaryCards();
        renderClubRevenueTable();
        populateRefundClubFilter();
        renderRefundLunasTable();
    } catch (e) {
        console.error('Gagal memuat analitik pendaftaran:', e);
        if (tbodyClub) {
            tbodyClub.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-red-500 font-bold">Gagal memuat data pendaftaran atlet: ${escapeHtml(e.message)}</td></tr>`;
        }
    }
}

function computeQuotaAndClubStats() {
    // 1. Hitung Statistik Terjual, Menunggu Konfirmasi, dan Keranjang
    let terjualRp = 0;
    let terjualNomor = 0;
    const terjualAthletes = new Set();

    let menungguRp = 0;
    let menungguNomor = 0;
    const menungguAthletes = new Set();

    let keranjangRp = 0;
    let keranjangNomor = 0;
    const keranjangAthletes = new Set();

    let slotIndividuBooked = 0; // Lunas + Menunggu Konfirmasi (individu)
    let slotIndividuKeranjang = 0;

    // Map agregasi per klub
    const clubMap = new Map();

    allRegistrations.forEach((reg) => {
        const biaya = Number(reg.total_biaya) || 0;
        const nomorArr = Array.isArray(reg.nomor_lomba) ? reg.nomor_lomba : [];
        const jmlNomor = nomorArr.length;
        const athleteKey = getAthleteUniqueKey(reg);
        const isEstafet = String(reg.gender || '').trim() === 'Regu/Tim' || String(reg.f1_id || '').trim().toUpperCase() === 'ESTAFET-VVIP';
        const status = String(reg.status_pembayaran || '').trim();

        const isLunas = status === 'Lunas';
        const isMenunggu = status === 'Menunggu Konfirmasi';

        if (isLunas) {
            terjualRp += biaya;
            terjualNomor += jmlNomor;
            terjualAthletes.add(athleteKey);
            if (!isEstafet) slotIndividuBooked += jmlNomor;
        } else if (isMenunggu) {
            menungguRp += biaya;
            menungguNomor += jmlNomor;
            menungguAthletes.add(athleteKey);
            if (!isEstafet) slotIndividuBooked += jmlNomor;
        } else {
            keranjangRp += biaya;
            keranjangNomor += jmlNomor;
            keranjangAthletes.add(athleteKey);
            if (!isEstafet) slotIndividuKeranjang += jmlNomor;
        }

        // Grouping per Klub
        const rawKlub = String(reg.klub_asal || '').trim() || 'Tanpa Nama Klub';
        const clubKey = rawKlub.toLowerCase();

        if (!clubMap.has(clubKey)) {
            clubMap.set(clubKey, {
                clubKey,
                clubName: rawKlub,
                uniqueAthletes: new Set(),
                lunasAthletes: new Set(),
                unpaidAthletes: new Set(),
                totalNomor: 0,
                lunasNomor: 0,
                menungguNomor: 0,
                keranjangNomor: 0,
                lunasRp: 0,
                menungguRp: 0,
                keranjangRp: 0,
                totalRp: 0,
                registrations: []
            });
        }

        const cEntry = clubMap.get(clubKey);
        cEntry.uniqueAthletes.add(athleteKey);
        cEntry.totalNomor += jmlNomor;
        cEntry.totalRp += biaya;
        cEntry.registrations.push(reg);

        if (isLunas) {
            cEntry.lunasRp += biaya;
            cEntry.lunasNomor += jmlNomor;
            cEntry.lunasAthletes.add(athleteKey);
        } else if (isMenunggu) {
            cEntry.menungguRp += biaya;
            cEntry.menungguNomor += jmlNomor;
            cEntry.unpaidAthletes.add(athleteKey);
        } else {
            cEntry.keranjangRp += biaya;
            cEntry.keranjangNomor += jmlNomor;
            cEntry.unpaidAthletes.add(athleteKey);
        }
    });

    totalRegistrasiLunasRp = terjualRp;

    // Update Kartu Kuota Terjual (Rp)
    document.getElementById('statKuotaTerjualRp').innerText = formatRupiah(terjualRp);
    let terjualSub = `${terjualAthletes.size} atlet • ${terjualNomor} nomor lunas`;
    if (menungguRp > 0) {
        terjualSub += ` (+ ${formatRupiah(menungguRp)} menunggu konfirmasi)`;
    }
    document.getElementById('statKuotaTerjualSub').innerText = terjualSub;

    // Update Kartu Kuota Keranjang (Rp)
    document.getElementById('statKuotaKeranjangRp').innerText = formatRupiah(keranjangRp);
    document.getElementById('statKuotaKeranjangSub').innerText = `${keranjangAthletes.size} atlet • ${keranjangNomor} nomor di keranjang`;

    // 2. Hitung Kapasitas Total Kuota Lomba & Kuota Bisa Dijual (Rp)
    const configGaya = Array.isArray(currentEventData?.config_gaya) ? currentEventData.config_gaya : [];
    const configKU = Array.isArray(currentEventData?.config_ku) ? currentEventData.config_ku : [];
    const cfg = currentEventData?.config || {};

    let totalKuotaSlot = 0;
    configGaya.forEach((gaya) => {
        const jarakList = Array.isArray(gaya.jarak) ? gaya.jarak : [];
        jarakList.forEach((jrk) => {
            if (jrk.aktif === false) return;
            const kuotaVal = Number(jrk.kuota || 0);
            if (kuotaVal <= 0) return;

            const tipeKuota = jrk.tipe_kuota || 'per_ku_gender';
            if (tipeKuota === 'total_nomor') {
                totalKuotaSlot += kuotaVal;
            } else {
                const blacklist = Array.isArray(jrk.blacklist_ku)
                    ? jrk.blacklist_ku.map((b) => String(b || '').trim().toLowerCase())
                    : [];
                const eligibleKUs = configKU.filter((ku) => !blacklist.includes(String(ku.nama || '').trim().toLowerCase()));
                const kuCount = eligibleKUs.length > 0 ? eligibleKUs.length : 1;
                totalKuotaSlot += kuotaVal * kuCount * 2; // 2 = Putra & Putri
            }
        });
    });

    // Tentukan tarif satuan per nomor dari config
    let hargaPerNomor = Number(cfg.tarif_tambahan ?? cfg.biaya_normal ?? 0) || 0;
    if (hargaPerNomor <= 0 && Array.isArray(cfg.tarif_individu) && cfg.tarif_individu.length > 0) {
        const validTarifs = cfg.tarif_individu
            .map((t) => ({ qty: Number(t.qty) || 0, price: Number(t.price) || 0 }))
            .filter((t) => t.qty > 0 && t.price > 0)
            .sort((a, b) => a.qty - b.qty);
        if (validTarifs.length > 0) {
            hargaPerNomor = Math.round(validTarifs[0].price / validTarifs[0].qty);
        }
    }

    const bisaDijualEl = document.getElementById('statKuotaBisaDijualRp');
    const bisaDijualSubEl = document.getElementById('statKuotaBisaDijualSub');

    if (totalKuotaSlot > 0) {
        const sisaSlot = Math.max(0, totalKuotaSlot - slotIndividuBooked);
        const sisaPotensiRp = sisaSlot * hargaPerNomor;
        bisaDijualEl.innerText = formatRupiah(sisaPotensiRp);

        let subText = `Sisa ${sisaSlot} dari ${totalKuotaSlot} slot (@ ${formatRupiah(hargaPerNomor)})`;
        if (slotIndividuKeranjang > 0) {
            subText += ` • ${slotIndividuKeranjang} di keranjang`;
        }
        bisaDijualSubEl.innerText = subText;
    } else {
        bisaDijualEl.innerText = formatRupiah(0);
        bisaDijualSubEl.innerText = 'Kuota nomor belum diatur di Settings Lomba';
    }

    // Simpan hasil agregasi klub terurut berdasarkan Bayar Lunas terbesar -> Total Tagihan terbesar
    clubSummaries = Array.from(clubMap.values()).sort((a, b) => {
        if (b.lunasRp !== a.lunasRp) return b.lunasRp - a.lunasRp;
        if (b.totalRp !== a.totalRp) return b.totalRp - a.totalRp;
        return a.clubName.localeCompare(b.clubName, 'id');
    });
}

window.toggleClubDetail = function(encodedKey) {
    const clubKey = decodeURIComponent(encodedKey);
    if (expandedClubKeys.has(clubKey)) {
        expandedClubKeys.delete(clubKey);
    } else {
        expandedClubKeys.add(clubKey);
    }
    renderClubRevenueTable();
};

function renderClubRevenueTable() {
    const tbody = document.getElementById('clubRevenueTableBody');
    const tfoot = document.getElementById('clubRevenueTableFoot');
    const badge = document.getElementById('clubRevenueSummaryBadge');
    if (!tbody || !tfoot) return;

    const filteredClubs = getFilteredClubSummaries();

    if (badge) {
        badge.innerText = `${filteredClubs.length} Klub`;
    }

    if (filteredClubs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400 font-bold">Belum ada data pendaftaran atlet/klub yang sesuai.</td></tr>`;
        tfoot.innerHTML = '';
        return;
    }

    let sumAthletes = 0;
    let sumNomor = 0;
    let sumLunasRp = 0;
    let sumPendingRp = 0;
    let sumTotalRp = 0;

    let html = '';
    filteredClubs.forEach((c, idx) => {
        const totalAthletes = c.uniqueAthletes.size;
        const pendingRp = c.menungguRp + c.keranjangRp;
        const isExpanded = expandedClubKeys.has(c.clubKey);
        const safeKey = encodeKeySafe(c.clubKey);
        const lunasCountRows = c.registrations.filter((r) => String(r.status_pembayaran || '').trim() === 'Lunas').length;
        const unpaidCountRows = c.registrations.length - lunasCountRows;

        sumAthletes += totalAthletes;
        sumNomor += c.totalNomor;
        sumLunasRp += c.lunasRp;
        sumPendingRp += pendingRp;
        sumTotalRp += c.totalRp;

        html += `
            <tr onclick="window.toggleClubDetail('${safeKey}')" class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors cursor-pointer">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${idx + 1}</td>
                <td class="p-4">
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-black text-slate-800 dark:text-slate-100">${escapeHtml(c.clubName)}</span>
                        <span class="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">
                            ${isExpanded ? 'Tutup ▲' : 'Detail Atlet ▾'}
                        </span>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-black bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                        ${totalAthletes} Atlet
                    </span>
                    <div class="text-[10px] text-slate-400 mt-1 font-medium">
                        ${c.lunasAthletes.size} Lunas${c.unpaidAthletes.size > 0 ? ` • ${c.unpaidAthletes.size} Belum` : ''}
                    </div>
                </td>
                <td class="p-4 text-center text-xs font-bold text-slate-600 dark:text-slate-300">${c.totalNomor} Nomor</td>
                <td class="p-4 text-right font-mono text-sm font-black text-emerald-600 dark:text-emerald-400">${formatRupiah(c.lunasRp)}</td>
                <td class="p-4 text-right font-mono text-xs font-bold ${pendingRp > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'}">${formatRupiah(pendingRp)}</td>
                <td class="p-4 text-right font-mono text-sm font-black text-slate-800 dark:text-slate-100">${formatRupiah(c.totalRp)}</td>
                <td class="p-4 text-center">
                    <button type="button" onclick="event.stopPropagation(); window.openClubInvoice('${safeKey}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[11px] font-black transition cursor-pointer">
                        🖨️ Nota
                    </button>
                </td>
            </tr>
        `;

        if (isExpanded) {
            const athleteRowsHtml = c.registrations.map((r) => {
                const stMeta = getRegistrationStatusMeta(r.status_pembayaran);
                const nomorList = formatNomorLombaList(r.nomor_lomba);
                const isLunasRow = String(r.status_pembayaran || '').trim() === 'Lunas';
                const rf = getRegRefundInfo(r.id);
                const biayaRow = Number(r.total_biaya) || 0;
                const sisaRow = Math.max(0, biayaRow - rf.totalRefund);
                const safeRegId = encodeKeySafe(String(r.id));
                const refundTagHtml = rf.totalRefund > 0
                    ? `<div class="mt-1 text-[9px] font-black text-rose-600 dark:text-rose-400">Refund: -${formatRupiah(rf.totalRefund)}</div>`
                    : '';
                const refundBtnHtml = (isEventMaker && isLunasRow && sisaRow > 0)
                    ? `<button type="button" onclick="event.stopPropagation(); window.openRefundModal('${safeRegId}')" class="mt-1 px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white text-[9px] font-black cursor-pointer">💸 Refund</button>`
                    : '';

                return `
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0">
                        <td class="py-2 px-3 text-xs font-bold text-slate-800 dark:text-slate-200">
                            ${escapeHtml(r.nama_peserta)}
                            <span class="ml-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${escapeHtml(r.f1_id || 'TAMU')}</span>
                        </td>
                        <td class="py-2 px-3 text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(r.kelompok_umur || '-')} • ${escapeHtml(r.gender || '-')}</td>
                        <td class="py-2 px-3 text-[11px] text-slate-600 dark:text-slate-300 whitespace-normal max-w-xs">${escapeHtml(nomorList)}</td>
                        <td class="py-2 px-3 text-center">${stMeta.darkBadgeHtml}${refundTagHtml}${refundBtnHtml}</td>
                        <td class="py-2 px-3 text-right font-mono text-xs font-black text-slate-700 dark:text-slate-200">${formatRupiah(r.total_biaya)}</td>
                    </tr>
                `;
            }).join('');

            html += `
                <tr class="bg-slate-50/80 dark:bg-slate-900/50">
                    <td colspan="8" class="p-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span class="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Dokumen Pembayaran: ${escapeHtml(c.clubName)}
                            </span>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <button type="button" onclick="window.openClubInvoice('${safeKey}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-[11px] font-black cursor-pointer">
                                    🖨️ Nota Gabungan (${c.registrations.length})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${safeKey}', 'LUNAS')" ${lunasCountRows === 0 ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg ${lunasCountRows > 0 ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer' : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'} text-[11px] font-black">
                                    ✅ Kwitansi Lunas (${lunasCountRows})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${safeKey}', 'UNPAID')" ${unpaidCountRows === 0 ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg ${unpaidCountRows > 0 ? 'bg-rose-600 hover:bg-rose-700 text-white cursor-pointer' : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'} text-[11px] font-black">
                                    ⏳ Invoice Belum Bayar (${unpaidCountRows})
                                </button>
                                <button type="button" onclick="window.copyClubWaQuick('${safeKey}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-black cursor-pointer">
                                    📋 Salin WA
                                </button>
                            </div>
                        </div>

                        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-100/80 dark:bg-slate-900/70 text-[10px] uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th class="py-2 px-3 font-bold">Nama Atlet</th>
                                        <th class="py-2 px-3 font-bold">KU & Gender</th>
                                        <th class="py-2 px-3 font-bold">Nomor Lomba</th>
                                        <th class="py-2 px-3 font-bold text-center">Status</th>
                                        <th class="py-2 px-3 font-bold text-right">Biaya (Rp)</th>
                                    </tr>
                                </thead>
                                <tbody>${athleteRowsHtml}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `;
        }
    });

    tbody.innerHTML = html;
    tfoot.innerHTML = `
        <tr>
            <td colspan="2" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${filteredClubs.length} Klub)</td>
            <td class="p-4 text-center text-slate-800 dark:text-slate-100">${sumAthletes} Atlet</td>
            <td class="p-4 text-center text-slate-700 dark:text-slate-300">${sumNomor} Nomor</td>
            <td class="p-4 text-right font-mono text-sm text-emerald-600 dark:text-emerald-400">${formatRupiah(sumLunasRp)}</td>
            <td class="p-4 text-right font-mono text-xs text-amber-600 dark:text-amber-400">${formatRupiah(sumPendingRp)}</td>
            <td class="p-4 text-right font-mono text-sm text-slate-900 dark:text-white">${formatRupiah(sumTotalRp)}</td>
            <td class="p-4 text-center">
                <button type="button" onclick="window.openAllClubsReport()" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-[10px] font-black cursor-pointer">
                    Rekap
                </button>
            </td>
        </tr>
    `;
}

// ==========================================
// MODAL CETAK NOTA / INVOICE & REKAP KLUB
// ==========================================
function setupInvoiceModalEvents() {
    const modal = document.getElementById('invoiceModal');
    const btnClose = document.getElementById('btnCloseInvoiceModal');
    const btnPrintAll = document.getElementById('btnPrintAllClubsReport');
    const btnTriggerPrint = document.getElementById('btnTriggerPrintInvoice');
    const btnCopyWa = document.getElementById('btnCopyInvoiceWa');
    const inpIssuer = document.getElementById('invoiceCustomIssuer');
    const inpNote = document.getElementById('invoiceCustomNote');

    if (!modal) return;

    const closeModal = () => {
        modal.classList.add('hidden');
        document.body.classList.remove('invoice-modal-open');
    };

    btnClose?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    btnPrintAll?.addEventListener('click', () => window.openAllClubsReport());

    document.querySelectorAll('[data-inv-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (invoiceModalContext.type !== 'club') return;
            invoiceModalContext.mode = btn.getAttribute('data-inv-mode') || 'ALL';
            renderInvoiceModalContent();
        });
    });

    inpIssuer?.addEventListener('input', () => renderInvoiceModalContent());
    inpNote?.addEventListener('input', () => renderInvoiceModalContent());

    const inpTargetWa = document.getElementById('invoiceTargetWa');
    const btnSendWa = document.getElementById('btnSendInvoiceWa');

    inpTargetWa?.addEventListener('input', () => {
        const keys = getRefundWaStorageKeys();
        if (keys.primary) localStorage.setItem(keys.primary, inpTargetWa.value.trim());
    });

    btnSendWa?.addEventListener('click', () => {
        const text = buildCurrentInvoiceWaText();
        if (!text) return;
        const rawPhone = (inpTargetWa?.value || '').trim();
        const normPhone = normalizeWaPhone(rawPhone);
        const keys = getRefundWaStorageKeys();
        if (keys.primary && rawPhone) localStorage.setItem(keys.primary, rawPhone);
        const url = normPhone
            ? `https://wa.me/${normPhone}?text=${encodeURIComponent(text)}`
            : `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });

    btnTriggerPrint?.addEventListener('click', () => {
        document.body.classList.add('invoice-modal-open');
        const prevTitle = document.title;
        if (invoiceModalContext.type === 'refund_reg' || invoiceModalContext.type === 'refund_entry') {
            const rfData = resolveRefundReceiptData();
            if (rfData) document.title = buildRefundPrintTitle(rfData);
        }
        const restoreTitle = () => { document.title = prevTitle; };
        window.addEventListener('afterprint', restoreTitle, { once: true });
        setTimeout(restoreTitle, 3000);
        window.print();
    });

    btnCopyWa?.addEventListener('click', async () => {
        const text = buildCurrentInvoiceWaText();
        if (!text) return;
        const ok = await copyTextToClipboard(text);
        if (ok) {
            const orig = btnCopyWa.innerHTML;
            btnCopyWa.innerHTML = '✅ Disalin!';
            setTimeout(() => { btnCopyWa.innerHTML = orig; }, 1600);
        } else {
            alert('Gagal menyalin otomatis. Silakan gunakan tombol Cetak / PDF.');
        }
    });
}

function hydrateInvoiceDefaultFields() {
    const inpIssuer = document.getElementById('invoiceCustomIssuer');
    const inpNote = document.getElementById('invoiceCustomNote');
    if (inpIssuer && !inpIssuer.dataset.initialized) {
        inpIssuer.value = `Panitia ${eventTitle || 'Event'}`;
        inpIssuer.dataset.initialized = '1';
    }
    if (inpNote && !inpNote.dataset.initialized) {
        inpNote.value = getDefaultPaymentNote();
        inpNote.dataset.initialized = '1';
    }
}

window.openClubInvoice = function(encodedKey, mode = 'ALL') {
    const clubKey = decodeURIComponent(encodedKey);
    const club = clubSummaries.find((c) => c.clubKey === clubKey);
    if (!club) {
        alert('Data klub tidak ditemukan.');
        return;
    }

    hydrateInvoiceDefaultFields();
    restoreDefaultClubNoteIfNeeded();
    invoiceModalContext = { type: 'club', clubKey, mode, regId: null, cashflowId: null };

    const modal = document.getElementById('invoiceModal');
    modal.classList.remove('hidden');
    document.body.classList.add('invoice-modal-open');
    renderInvoiceModalContent();
};

window.openAllClubsReport = function() {
    const filtered = getFilteredClubSummaries();
    if (filtered.length === 0) {
        alert('Belum ada data klub yang sesuai filter untuk dicetak.');
        return;
    }

    hydrateInvoiceDefaultFields();
    restoreDefaultClubNoteIfNeeded();
    invoiceModalContext = { type: 'all_clubs', clubKey: null, mode: 'ALL', regId: null, cashflowId: null };

    const modal = document.getElementById('invoiceModal');
    modal.classList.remove('hidden');
    document.body.classList.add('invoice-modal-open');
    renderInvoiceModalContent();
};

window.copyClubWaQuick = async function(encodedKey) {
    const clubKey = decodeURIComponent(encodedKey);
    const club = clubSummaries.find((c) => c.clubKey === clubKey);
    if (!club) return;

    hydrateInvoiceDefaultFields();
    const text = buildClubWaText(club, 'ALL');
    const ok = await copyTextToClipboard(text);
    if (ok) {
        alert(`Ringkasan pembayaran "${club.clubName}" berhasil disalin untuk WhatsApp.`);
    } else {
        alert('Gagal menyalin otomatis ke clipboard.');
    }
};

function updateInvoiceModeButtons(mode) {
    document.querySelectorAll('[data-inv-mode]').forEach((btn) => {
        const isActive = btn.getAttribute('data-inv-mode') === mode;
        btn.className = isActive
            ? 'px-3 py-1.5 rounded-lg text-[11px] font-black bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs cursor-pointer'
            : 'px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer';
    });
}

function getFilteredClubRegistrations(club, mode) {
    const list = club.registrations.filter((r) => {
        const isLunas = String(r.status_pembayaran || '').trim() === 'Lunas';
        if (mode === 'LUNAS') return isLunas;
        if (mode === 'UNPAID') return !isLunas;
        return true;
    });

    return [...list].sort((a, b) => {
        const sa = getRegistrationStatusMeta(a.status_pembayaran).sortOrder;
        const sb = getRegistrationStatusMeta(b.status_pembayaran).sortOrder;
        if (sa !== sb) return sa - sb;
        return String(a.nama_peserta || '').localeCompare(String(b.nama_peserta || ''), 'id');
    });
}

function renderInvoiceModalContent() {
    const area = document.getElementById('invoicePrintArea');
    const titleEl = document.getElementById('invoiceModalTitle');
    const subEl = document.getElementById('invoiceModalSubtitle');
    const modeBar = document.getElementById('invoiceModeBar');
    const refundWaBar = document.getElementById('invoiceRefundWaBar');
    if (!area) return;

    const issuerName = (document.getElementById('invoiceCustomIssuer')?.value || '').trim() || `Panitia ${eventTitle || 'Event'}`;
    const customNote = (document.getElementById('invoiceCustomNote')?.value || '').trim();
    const todayStr = formatTanggalIndo(new Date(), true);
    const eventDateStr = getEventDateText();
    const eventLocStr = getEventLocationText();
    const subdomainStr = currentEventData?.subdomain ? `${currentEventData.subdomain}.f1swimming.com` : 'f1swimming.com';

    if (invoiceModalContext.type === 'refund_reg' || invoiceModalContext.type === 'refund_entry') {
        modeBar?.classList.add('hidden');
        refundWaBar?.classList.remove('hidden');
        renderRefundReceiptModal(area, titleEl, subEl, { issuerName, todayStr, eventDateStr, eventLocStr, subdomainStr });
        return;
    }

    refundWaBar?.classList.add('hidden');

    if (invoiceModalContext.type === 'all_clubs') {
        modeBar?.classList.add('hidden');
        const clubs = getFilteredClubSummaries();
        const refNo = buildInvoiceNumber('ALL', 'ALL', true);
        const filterLabelMap = {
            ALL: 'Semua Klub',
            LUNAS_ADA: 'Klub dengan Pembayaran Lunas',
            BELUM_LUNAS: 'Klub dengan Tagihan / Belum Lunas'
        };
        const activeFilterVal = document.getElementById('filterClubRevenueStatus')?.value || 'ALL';
        const activeFilterLabel = filterLabelMap[activeFilterVal] || 'Semua Klub';

        titleEl.innerText = 'Rekap Status Pembayaran Semua Klub';
        subEl.innerText = `${clubs.length} Klub • ${activeFilterLabel}`;

        let sumAthletes = 0;
        let sumLunasAthletes = 0;
        let sumUnpaidAthletes = 0;
        let sumNomor = 0;
        let sumLunasRp = 0;
        let sumMenungguRp = 0;
        let sumKeranjangRp = 0;
        let sumTotalRp = 0;

        const rowsHtml = clubs.map((c, i) => {
            const pendingRp = c.menungguRp + c.keranjangRp;
            const st = getClubPaymentStatus(c);
            sumAthletes += c.uniqueAthletes.size;
            sumLunasAthletes += c.lunasAthletes.size;
            sumUnpaidAthletes += c.unpaidAthletes.size;
            sumNomor += c.totalNomor;
            sumLunasRp += c.lunasRp;
            sumMenungguRp += c.menungguRp;
            sumKeranjangRp += c.keranjangRp;
            sumTotalRp += c.totalRp;

            return `
                <tr class="border-b border-slate-200 text-xs">
                    <td class="py-2 px-2 text-center text-slate-500 font-mono">${i + 1}</td>
                    <td class="py-2 px-2 font-bold text-slate-900">${escapeHtml(c.clubName)}</td>
                    <td class="py-2 px-2 text-center">${c.uniqueAthletes.size}<span class="block text-[10px] text-slate-500">${c.lunasAthletes.size}L / ${c.unpaidAthletes.size}B</span></td>
                    <td class="py-2 px-2 text-center">${c.totalNomor}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold text-emerald-700">${formatRupiah(c.lunasRp)}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold ${pendingRp > 0 ? 'text-rose-700' : 'text-slate-400'}">${formatRupiah(pendingRp)}</td>
                    <td class="py-2 px-2 text-right font-mono font-black text-slate-900">${formatRupiah(c.totalRp)}</td>
                    <td class="py-2 px-2 text-center">${st.badgeHtml}</td>
                </tr>
            `;
        }).join('');

        const totalPendingRp = sumMenungguRp + sumKeranjangRp;

        area.innerHTML = `
            <div class="flex flex-wrap justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
                <div>
                    <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${escapeHtml(subdomainStr)}</p>
                    <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight mt-0.5">${escapeHtml(eventTitle)}</h1>
                    ${(eventDateStr || eventLocStr) ? `<p class="text-xs font-semibold text-slate-600 mt-1">${escapeHtml([eventDateStr, eventLocStr].filter(Boolean).join(' • '))}</p>` : ''}
                </div>
                <div class="text-left sm:text-right">
                    <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">REKAP STATUS PEMBAYARAN</span>
                    <p class="text-xs font-mono font-bold text-slate-700 mt-1.5">No: ${escapeHtml(refNo)}</p>
                    <p class="text-[11px] text-slate-500">Cetak: ${escapeHtml(todayStr)}</p>
                </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center invoice-avoid-break">
                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <p class="text-[10px] font-black uppercase text-slate-500">Total Klub</p>
                    <p class="text-base font-black text-slate-900 mt-0.5">${clubs.length}</p>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <p class="text-[10px] font-black uppercase text-emerald-700">Sudah Lunas</p>
                    <p class="text-sm sm:text-base font-black text-emerald-800 mt-0.5">${formatRupiah(sumLunasRp)}</p>
                </div>
                <div class="p-3 rounded-lg bg-rose-50 border border-rose-200">
                    <p class="text-[10px] font-black uppercase text-rose-700">Belum Lunas</p>
                    <p class="text-sm sm:text-base font-black text-rose-800 mt-0.5">${formatRupiah(totalPendingRp)}</p>
                </div>
                <div class="p-3 rounded-lg bg-slate-100 border border-slate-300">
                    <p class="text-[10px] font-black uppercase text-slate-600">Total Tagihan</p>
                    <p class="text-sm sm:text-base font-black text-slate-900 mt-0.5">${formatRupiah(sumTotalRp)}</p>
                </div>
            </div>

            <p class="text-[11px] font-semibold text-slate-600">Filter aktif: <strong>${escapeHtml(activeFilterLabel)}</strong> (L = Lunas, B = Belum Lunas / Menunggu Konfirmasi).</p>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                            <th class="py-2 px-2 text-center w-8">No</th>
                            <th class="py-2 px-2">Nama Klub</th>
                            <th class="py-2 px-2 text-center">Atlet</th>
                            <th class="py-2 px-2 text-center">No.</th>
                            <th class="py-2 px-2 text-right">Lunas</th>
                            <th class="py-2 px-2 text-right">Belum Bayar</th>
                            <th class="py-2 px-2 text-right">Total</th>
                            <th class="py-2 px-2 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                    <tfoot>
                        <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                            <td colspan="2" class="py-2.5 px-2 uppercase">Grand Total (${clubs.length} Klub)</td>
                            <td class="py-2.5 px-2 text-center">${sumAthletes}<span class="block text-[10px] font-bold text-slate-600">${sumLunasAthletes}L / ${sumUnpaidAthletes}B</span></td>
                            <td class="py-2.5 px-2 text-center">${sumNomor}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-emerald-700">${formatRupiah(sumLunasRp)}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-rose-700">${formatRupiah(totalPendingRp)}</td>
                            <td class="py-2.5 px-2 text-right font-mono">${formatRupiah(sumTotalRp)}</td>
                            <td class="py-2.5 px-2 text-center">-</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            ${customNote ? `
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 invoice-avoid-break">
                    <span class="font-black uppercase text-[10px] tracking-wider block mb-0.5">Catatan Tambahan / Info Rekening</span>
                    <p class="font-medium whitespace-pre-line">${escapeHtml(customNote)}</p>
                </div>` : ''}

            <div class="pt-4 border-t border-slate-200 flex justify-between items-end text-xs invoice-avoid-break">
                <p class="text-[10px] text-slate-500">Dokumen dicetak dari sistem f1swimming.com • ${escapeHtml(todayStr)}</p>
                <div class="text-center min-w-[160px]">
                    <p class="text-[11px] font-semibold text-slate-600">Hormat kami,</p>
                    <div class="h-12"></div>
                    <p class="font-black text-slate-900 border-t border-slate-400 pt-1">${escapeHtml(issuerName)}</p>
                </div>
            </div>
        `;
        return;
    }

    // SINGLE CLUB INVOICE / KWITANSI
    modeBar?.classList.remove('hidden');
    const club = clubSummaries.find((c) => c.clubKey === invoiceModalContext.clubKey);
    if (!club) return;

    const mode = invoiceModalContext.mode || 'ALL';
    updateInvoiceModeButtons(mode);

    const rows = getFilteredClubRegistrations(club, mode);
    const refNo = buildInvoiceNumber(club.clubName, mode, false);
    const pendingRp = club.menungguRp + club.keranjangRp;

    let docTitle = 'NOTA / REKAP PEMBAYARAN';
    let stampText = getClubPaymentStatus(club).label;
    let stampClass = getClubPaymentStatus(club).stampClass;
    let modeDesc = 'Rincian keseluruhan atlet & nomor lomba yang sudah dibayar (Lunas) maupun yang belum dibayar / menunggu konfirmasi.';

    if (mode === 'LUNAS') {
        docTitle = 'KWITANSI PEMBAYARAN (LUNAS)';
        stampText = 'LUNAS';
        stampClass = 'border-emerald-600 text-emerald-700 bg-emerald-50';
        modeDesc = 'Bukti pendaftaran yang telah dibayarkan dan terverifikasi LUNAS oleh panitia.';
    } else if (mode === 'UNPAID') {
        docTitle = 'INVOICE TAGIHAN (BELUM BAYAR)';
        stampText = 'BELUM LUNAS';
        stampClass = 'border-rose-600 text-rose-700 bg-rose-50';
        modeDesc = 'Rincian pendaftaran yang masih berstatus Menunggu Konfirmasi atau Belum Bayar / Keranjang.';
    }

    titleEl.innerText = `${docTitle} — ${club.clubName}`;
    subEl.innerText = `No: ${refNo} • ${rows.length} baris atlet ditampilkan`;

    const uniqueRowsAthletes = new Set(rows.map(getAthleteUniqueKey)).size;
    let filteredNomor = 0;
    let filteredTotalRp = 0;

    const rowsHtml = rows.length === 0
        ? `<tr><td colspan="6" class="py-8 px-4 text-center text-xs font-bold text-slate-400">Tidak ada data pendaftaran pada kategori "${escapeHtml(mode === 'LUNAS' ? 'Sudah Lunas' : 'Belum Bayar')}".</td></tr>`
        : rows.map((r, idx) => {
            const stMeta = getRegistrationStatusMeta(r.status_pembayaran);
            const jmlNomor = Array.isArray(r.nomor_lomba) ? r.nomor_lomba.length : 0;
            const biaya = Number(r.total_biaya) || 0;
            filteredNomor += jmlNomor;
            filteredTotalRp += biaya;

            return `
                <tr class="border-b border-slate-200 text-xs align-top">
                    <td class="py-2.5 px-2 text-center font-mono text-slate-500">${idx + 1}</td>
                    <td class="py-2.5 px-2">
                        <p class="font-bold text-slate-900 uppercase leading-snug">${escapeHtml(r.nama_peserta)}</p>
                        <p class="text-[10px] font-mono text-slate-500 mt-0.5">ID: ${escapeHtml(r.f1_id || 'TAMU')}</p>
                    </td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 whitespace-nowrap">${escapeHtml(r.kelompok_umur || '-')}<span class="block text-[10px] text-slate-500">${escapeHtml(r.gender || '-')}</span></td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 leading-snug">${escapeHtml(formatNomorLombaList(r.nomor_lomba))} <span class="text-[10px] text-slate-500 font-bold">(${jmlNomor} no.)</span></td>
                    <td class="py-2.5 px-2 text-center whitespace-nowrap">${stMeta.badgeHtml}</td>
                    <td class="py-2.5 px-2 text-right font-mono font-bold text-slate-900 whitespace-nowrap">${formatRupiah(biaya)}</td>
                </tr>
            `;
        }).join('');

    let keteranganStatus = '';
    if (mode === 'LUNAS') {
        keteranganStatus = `Pembayaran sebesar <strong>${formatRupiah(club.lunasRp)}</strong> untuk <strong>${club.lunasAthletes.size} atlet (${club.lunasNomor} nomor)</strong> telah diterima dan terverifikasi <strong>LUNAS</strong>.${pendingRp > 0 ? ` Sisa tagihan klub yang belum lunas sebesar <strong>${formatRupiah(pendingRp)}</strong>.` : ''}`;
    } else if (mode === 'UNPAID') {
        keteranganStatus = `Terdapat sisa tagihan sebesar <strong>${formatRupiah(pendingRp)}</strong> untuk <strong>${club.unpaidAthletes.size} atlet (${club.menungguNomor + club.keranjangNomor} nomor)</strong>${club.menungguRp > 0 ? `, termasuk ${formatRupiah(club.menungguRp)} menunggu verifikasi transfer panitia` : ''}. Mohon segera menyelesaikan pembayaran/konfirmasi.`;
    } else if (pendingRp === 0 && club.lunasRp > 0) {
        keteranganStatus = `Seluruh pendaftaran kontingen <strong>${escapeHtml(club.clubName)}</strong> sejumlah <strong>${formatRupiah(club.totalRp)}</strong> telah dibayarkan dan dinyatakan <strong>LUNAS</strong>.`;
    } else if (club.lunasRp > 0 && pendingRp > 0) {
        keteranganStatus = `Sudah terbayar (Lunas): <strong>${formatRupiah(club.lunasRp)}</strong>. Sisa belum dibayar / menunggu konfirmasi: <strong>${formatRupiah(pendingRp)}</strong>.`;
    } else {
        keteranganStatus = `Belum terdapat pembayaran terverifikasi Lunas. Total tagihan yang harus diselesaikan sebesar <strong>${formatRupiah(pendingRp)}</strong>.`;
    }

    area.innerHTML = `
        <!-- Header Dokumen -->
        <div class="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${escapeHtml(subdomainStr)}</p>
                <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight">${escapeHtml(eventTitle)}</h1>
                ${(eventDateStr || eventLocStr) ? `<p class="text-xs font-semibold text-slate-600">${escapeHtml([eventDateStr, eventLocStr].filter(Boolean).join(' • '))}</p>` : ''}
                <p class="text-[11px] font-bold text-slate-500 pt-1">Diterbitkan oleh: ${escapeHtml(issuerName)}</p>
            </div>
            <div class="text-left sm:text-right shrink-0">
                <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">${escapeHtml(docTitle)}</span>
                <p class="text-xs font-mono font-bold text-slate-800 mt-1.5">No: ${escapeHtml(refNo)}</p>
                <p class="text-[11px] text-slate-500">Tanggal: ${escapeHtml(todayStr)}</p>
            </div>
        </div>

        <!-- Identitas Klub & Stempel Status -->
        <div class="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 invoice-avoid-break">
            <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500">Ditujukan Kepada Kontingen / Klub</p>
                <h2 class="text-lg font-black text-slate-900 uppercase mt-0.5">${escapeHtml(club.clubName)}</h2>
                <p class="text-[11px] font-semibold text-slate-600 mt-0.5">
                    Menampilkan: ${uniqueRowsAthletes} Atlet (${rows.length} baris registrasi) • ${filteredNomor} Nomor Lomba
                </p>
            </div>
            <div class="px-4 py-2 rounded-lg border-2 font-black text-xs sm:text-sm uppercase tracking-widest ${stampClass}">
                ${escapeHtml(stampText)}
            </div>
        </div>

        <p class="text-[11px] text-slate-600">${escapeHtml(modeDesc)}</p>

        <!-- Tabel Rincian Atlet -->
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                        <th class="py-2 px-2 text-center w-8">No</th>
                        <th class="py-2 px-2">Nama Atlet &amp; ID</th>
                        <th class="py-2 px-2">KU / Gender</th>
                        <th class="py-2 px-2">Nomor Lomba</th>
                        <th class="py-2 px-2 text-center">Status</th>
                        <th class="py-2 px-2 text-right">Biaya (Rp)</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
                ${rows.length > 0 ? `
                <tfoot>
                    <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                        <td colspan="4" class="py-2.5 px-2 uppercase text-right">Subtotal Ditampilkan (${filteredNomor} Nomor)</td>
                        <td class="py-2.5 px-2 text-center">${mode === 'LUNAS' ? 'LUNAS' : (mode === 'UNPAID' ? 'BELUM LUNAS' : 'SEMUA')}</td>
                        <td class="py-2.5 px-2 text-right font-mono">${formatRupiah(filteredTotalRp)}</td>
                    </tr>
                </tfoot>` : ''}
            </table>
        </div>

        <!-- Ringkasan Rekonsiliasi Pembayaran Klub -->
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start pt-1 invoice-avoid-break">
            <div class="sm:col-span-7 space-y-2.5">
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Keterangan Pembayaran</span>
                    <p>${keteranganStatus}</p>
                </div>
                ${customNote ? `
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-amber-800 mb-1">Info Rekening / Catatan Panitia</span>
                    <p class="font-semibold whitespace-pre-line">${escapeHtml(customNote)}</p>
                </div>` : ''}
            </div>

            <div class="sm:col-span-5 rounded-xl border border-slate-300 overflow-hidden text-xs">
                <div class="bg-slate-900 text-white px-3.5 py-2 text-[10px] font-black uppercase tracking-wider">
                    Ringkasan Klub Keseluruhan
                </div>
                <div class="p-3.5 space-y-2 bg-white">
                    <div class="flex justify-between gap-2">
                        <span class="text-slate-600 font-semibold">Total Tagihan Klub</span>
                        <span class="font-mono font-bold text-slate-900">${formatRupiah(club.totalRp)}</span>
                    </div>
                    <div class="flex justify-between gap-2 text-emerald-700">
                        <span class="font-bold">Sudah Dibayar (Lunas)</span>
                        <span class="font-mono font-black">${formatRupiah(club.lunasRp)}</span>
                    </div>
                    ${club.menungguRp > 0 ? `
                    <div class="flex justify-between gap-2 text-amber-700">
                        <span class="font-semibold">Menunggu Konfirmasi</span>
                        <span class="font-mono font-bold">${formatRupiah(club.menungguRp)}</span>
                    </div>` : ''}
                    ${club.keranjangRp > 0 ? `
                    <div class="flex justify-between gap-2 text-rose-700">
                        <span class="font-semibold">Keranjang / Belum Bayar</span>
                        <span class="font-mono font-bold">${formatRupiah(club.keranjangRp)}</span>
                    </div>` : ''}
                    <div class="flex justify-between gap-2 pt-2 border-t-2 border-slate-900 text-sm font-black ${pendingRp > 0 ? 'text-rose-700' : 'text-emerald-700'}">
                        <span>Sisa Harus Dibayar</span>
                        <span class="font-mono">${formatRupiah(pendingRp)}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tanda Tangan -->
        <div class="pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-center text-xs invoice-avoid-break">
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Perwakilan Kontingen / Klub,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8 uppercase">${escapeHtml(club.clubName)}</p>
            </div>
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Diterbitkan oleh,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8">${escapeHtml(issuerName)}</p>
            </div>
        </div>

        <p class="text-[10px] text-center text-slate-400 pt-2">
            Dokumen ini dibuat secara otomatis oleh sistem manajemen event ${escapeHtml(subdomainStr)} pada ${escapeHtml(todayStr)}.
        </p>
    `;
}

function buildClubWaText(club, mode = 'ALL') {
    const refNo = buildInvoiceNumber(club.clubName, mode, false);
    const issuerName = (document.getElementById('invoiceCustomIssuer')?.value || '').trim() || `Panitia ${eventTitle || 'Event'}`;
    const customNote = (document.getElementById('invoiceCustomNote')?.value || '').trim();
    const pendingRp = club.menungguRp + club.keranjangRp;
    const rows = getFilteredClubRegistrations(club, mode);

    const headerLabel = mode === 'LUNAS'
        ? 'KWITANSI PEMBAYARAN (LUNAS)'
        : (mode === 'UNPAID' ? 'INVOICE TAGIHAN (BELUM BAYAR)' : 'NOTA / REKAP PEMBAYARAN');

    const lines = [
        `*${headerLabel}*`,
        `Event: *${eventTitle}*`,
        `Klub: *${club.clubName}*`,
        `No. Ref: ${refNo}`,
        `Tanggal: ${formatTanggalIndo(new Date())}`,
        ``,
        `*Ringkasan Klub:*`,
        `• Total Tagihan: ${formatRupiah(club.totalRp)}`,
        `• Sudah Dibayar (Lunas): ${formatRupiah(club.lunasRp)} (${club.lunasAthletes.size} atlet)`
    ];

    if (club.menungguRp > 0) {
        lines.push(`• Menunggu Konfirmasi: ${formatRupiah(club.menungguRp)}`);
    }
    if (club.keranjangRp > 0) {
        lines.push(`• Keranjang / Belum Bayar: ${formatRupiah(club.keranjangRp)}`);
    }
    lines.push(`• *Sisa Harus Dibayar: ${formatRupiah(pendingRp)}*`);
    lines.push(``);
    lines.push(`*Rincian Atlet (${rows.length} registrasi):*`);

    if (rows.length === 0) {
        lines.push(`(Tidak ada data pada filter ini)`);
    } else {
        rows.forEach((r, idx) => {
            const st = getRegistrationStatusMeta(r.status_pembayaran).label;
            const icon = st === 'Lunas' ? '✅' : (st === 'Menunggu Konfirmasi' ? '⏳' : '❌');
            lines.push(`${idx + 1}. ${r.nama_peserta} (${r.kelompok_umur || '-'}, ${r.gender || '-'}) — ${formatRupiah(r.total_biaya)} ${icon} ${st}`);
        });
    }

    if (customNote) {
        lines.push(``);
        lines.push(`*Catatan / Rekening:*`);
        lines.push(customNote);
    }

    lines.push(``);
    lines.push(`Salam,\n${issuerName}`);
    return lines.join('\n');
}

function normalizeWaPhone(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    if (!digits) return '';
    if (digits.startsWith('62')) return digits;
    if (digits.startsWith('0')) return '62' + digits.slice(1);
    if (digits.startsWith('8')) return '62' + digits;
    return digits;
}

function formatDateOnlyIndo(dateVal, includeWeekday = false) {
    if (!dateVal) return '-';
    const s = String(dateVal).trim();
    const d = /^\d{4}-\d{2}-\d{2}$/.test(s) ? new Date(`${s}T00:00:00`) : new Date(s);
    if (isNaN(d.getTime())) return s;
    const opts = { day: 'numeric', month: 'long', year: 'numeric' };
    if (includeWeekday) opts.weekday = 'long';
    return d.toLocaleDateString('id-ID', opts);
}

function parseRefundDetails(rawKet) {
    const clean = stripRefundTag(rawKet);
    const segments = clean.split('|').map((s) => s.trim()).filter(Boolean);
    let tujuan = '';
    let alasan = '';
    let header = '';
    const extras = [];

    segments.forEach((seg) => {
        if (/^tujuan\s*:/i.test(seg)) {
            tujuan = seg.replace(/^tujuan\s*:\s*/i, '').trim();
        } else if (/^alasan\s*:/i.test(seg)) {
            alasan = seg.replace(/^alasan\s*:\s*/i, '').trim();
        } else if (!header) {
            header = seg;
        } else {
            extras.push(seg);
        }
    });

    const anMatch = tujuan.match(/a\.?\s*n\.?\s*([^()|,]+)/i);
    const penerimaNama = anMatch ? anMatch[1].trim() : '';

    return { cleanText: clean, header, tujuan, alasan, extras, penerimaNama };
}

function getRefundWaStorageKeys(ctx = invoiceModalContext) {
    if (ctx.type === 'refund_entry' && ctx.cashflowId) {
        const primary = `scs_refund_wa_${currentEventId}_cf_${ctx.cashflowId}`;
        const entry = allCashflows.find((c) => String(c.id) === String(ctx.cashflowId));
        const linkedRegId = entry ? extractRefundRegId(entry) : null;
        return {
            primary,
            fallback: linkedRegId ? `scs_refund_wa_${currentEventId}_reg_${linkedRegId}` : ''
        };
    }
    if (ctx.type === 'refund_reg' && ctx.regId) {
        return {
            primary: `scs_refund_wa_${currentEventId}_reg_${ctx.regId}`,
            fallback: ''
        };
    }
    return { primary: '', fallback: '' };
}

function prepareRefundModalFields() {
    hydrateInvoiceDefaultFields();
    const inpNote = document.getElementById('invoiceCustomNote');
    if (inpNote) {
        const defNote = getDefaultPaymentNote();
        if (defNote && inpNote.value.trim() === defNote) {
            inpNote.value = '';
            inpNote.dataset.wasDefaultCleared = '1';
        }
    }
    const inpWa = document.getElementById('invoiceTargetWa');
    if (inpWa) {
        const keys = getRefundWaStorageKeys();
        const saved = (keys.primary && localStorage.getItem(keys.primary))
            || (keys.fallback && localStorage.getItem(keys.fallback))
            || '';
        inpWa.value = saved;
    }
}

function restoreDefaultClubNoteIfNeeded() {
    const inpNote = document.getElementById('invoiceCustomNote');
    if (inpNote && inpNote.dataset.wasDefaultCleared === '1') {
        if (!inpNote.value.trim()) {
            inpNote.value = getDefaultPaymentNote();
        }
        delete inpNote.dataset.wasDefaultCleared;
    }
}

function resolveRefundReceiptData() {
    if (invoiceModalContext.type === 'refund_entry') {
        const entry = allCashflows.find((c) => String(c.id) === String(invoiceModalContext.cashflowId));
        if (!entry) return null;
        const linkedRegId = extractRefundRegId(entry);
        const reg = linkedRegId ? (allRegistrations.find((r) => String(r.id) === String(linkedRegId)) || null) : null;
        const nominalShown = Number(entry.nominal) || 0;
        const biayaLunas = reg ? (Number(reg.total_biaya) || 0) : 0;
        const totalRefundKumulatif = reg ? getRegRefundInfo(reg.id).totalRefund : nominalShown;
        const sisaBersih = reg ? (biayaLunas - totalRefundKumulatif) : 0;
        let statusLabel = 'REFUND SELESAI';
        let stampClass = 'border-rose-600 text-rose-700 bg-rose-50';
        if (reg) {
            if (biayaLunas > 0 && totalRefundKumulatif > biayaLunas) {
                statusLabel = 'OVER REFUND';
                stampClass = 'border-purple-600 text-purple-700 bg-purple-50';
            } else if (biayaLunas > 0 && totalRefundKumulatif >= biayaLunas) {
                statusLabel = 'REFUND FULL';
                stampClass = 'border-rose-600 text-rose-700 bg-rose-50';
            } else {
                statusLabel = 'REFUND SEBAGIAN';
                stampClass = 'border-amber-600 text-amber-700 bg-amber-50';
            }
        }
        return {
            mode: 'entry',
            focusEntry: entry,
            entries: [entry],
            reg,
            nominalShown,
            biayaLunas,
            totalRefundKumulatif,
            sisaBersih,
            statusLabel,
            stampClass,
            primaryDate: entry.tanggal || getTodayLocalIso(),
            primaryParsed: parseRefundDetails(entry.keterangan)
        };
    }

    if (invoiceModalContext.type === 'refund_reg') {
        const reg = allRegistrations.find((r) => String(r.id) === String(invoiceModalContext.regId));
        if (!reg) return null;
        const rf = getRegRefundInfo(reg.id);
        const entries = [...rf.entries].sort((a, b) => {
            const cmp = String(a.tanggal || '').localeCompare(String(b.tanggal || ''));
            if (cmp !== 0) return cmp;
            return String(a.id || '').localeCompare(String(b.id || ''));
        });
        if (entries.length === 0) return null;
        const biayaLunas = Number(reg.total_biaya) || 0;
        const totalRefundKumulatif = rf.totalRefund;
        const sisaBersih = biayaLunas - totalRefundKumulatif;
        let statusLabel = 'REFUND FULL';
        let stampClass = 'border-rose-600 text-rose-700 bg-rose-50';
        if (biayaLunas > 0 && totalRefundKumulatif > biayaLunas) {
            statusLabel = 'OVER REFUND';
            stampClass = 'border-purple-600 text-purple-700 bg-purple-50';
        } else if (totalRefundKumulatif < biayaLunas) {
            statusLabel = 'REFUND SEBAGIAN';
            stampClass = 'border-amber-600 text-amber-700 bg-amber-50';
        }
        const latest = entries[entries.length - 1];
        return {
            mode: 'reg',
            focusEntry: latest,
            entries,
            reg,
            nominalShown: totalRefundKumulatif,
            biayaLunas,
            totalRefundKumulatif,
            sisaBersih,
            statusLabel,
            stampClass,
            primaryDate: latest.tanggal || getTodayLocalIso(),
            primaryParsed: parseRefundDetails(latest.keterangan)
        };
    }

    return null;
}

function buildRefundReceiptNo(data) {
    const year = new Date().getFullYear();
    const safeEvent = String(currentEventId || 'EV').replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase() || 'EV';
    if (data.mode === 'entry' && data.focusEntry) {
        const safeTx = String(data.focusEntry.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase() || 'TX';
        return `RFD/${year}/${safeEvent}/TX${safeTx}`;
    }
    const f1 = data.reg?.f1_id ? String(data.reg.f1_id).replace(/[^a-zA-Z0-9]/g, '').slice(-7).toUpperCase() : '';
    const regPart = String(data.reg?.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase();
    return `RFD/${year}/${safeEvent}/${f1 || regPart || 'REF'}`;
}

function buildRefundPrintTitle(data) {
    const baseName = data.reg?.nama_peserta || data.primaryParsed?.penerimaNama || data.primaryParsed?.header || 'Peserta';
    const safeName = String(baseName).replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'Peserta';
    const tgl = data.primaryDate || getTodayLocalIso();
    return `Nota_Refund_${safeName}_${tgl}`;
}

window.openRefundReceiptByReg = function(encodedRegId) {
    const regId = decodeURIComponent(encodedRegId);
    const rf = getRegRefundInfo(regId);
    if (!rf || rf.entries.length === 0) {
        alert('Belum ada transaksi refund untuk peserta ini.');
        return;
    }
    invoiceModalContext = { type: 'refund_reg', clubKey: null, mode: 'ALL', regId, cashflowId: null };
    prepareRefundModalFields();
    document.getElementById('invoiceModal').classList.remove('hidden');
    document.body.classList.add('invoice-modal-open');
    renderInvoiceModalContent();
};

window.openRefundReceiptByCashflow = function(encodedCashflowId) {
    const cashflowId = decodeURIComponent(encodedCashflowId);
    const entry = allCashflows.find((c) => String(c.id) === String(cashflowId));
    if (!entry) {
        alert('Data transaksi refund tidak ditemukan.');
        return;
    }
    invoiceModalContext = { type: 'refund_entry', clubKey: null, mode: 'ALL', regId: null, cashflowId: entry.id };
    prepareRefundModalFields();
    document.getElementById('invoiceModal').classList.remove('hidden');
    document.body.classList.add('invoice-modal-open');
    renderInvoiceModalContent();
};

function renderRefundReceiptModal(area, titleEl, subEl, ctx) {
    const data = resolveRefundReceiptData();
    if (!data) {
        area.innerHTML = `<div class="p-8 text-center text-sm font-bold text-slate-500">Data transaksi refund tidak ditemukan.</div>`;
        return;
    }

    const refNo = buildRefundReceiptNo(data);
    const rawNote = (document.getElementById('invoiceCustomNote')?.value || '').trim();
    const customNote = (rawNote && rawNote !== getDefaultPaymentNote()) ? rawNote : '';
    const reg = data.reg;
    const p = data.primaryParsed;
    const namaSubjek = reg ? reg.nama_peserta : (p.header || 'Peserta / Transaksi Refund');
    const recipientSignLabel = p.penerimaNama || (reg ? reg.nama_peserta : 'Penerima Refund');

    titleEl.innerText = `Nota Refund — ${namaSubjek}`;
    subEl.innerText = `No: ${refNo} • ${data.entries.length} transaksi • Siap Save PDF / Kirim WA`;

    const detailRowsHtml = data.entries.map((e, idx) => {
        const ep = parseRefundDetails(e.keterangan);
        const uraianParts = [];
        if (ep.header && !reg) uraianParts.push(ep.header);
        else if (reg) uraianParts.push(`Pengembalian dana pendaftaran ${reg.nama_peserta} (${formatNomorLombaList(reg.nomor_lomba)})`);
        if (ep.tujuan) uraianParts.push(`Tujuan: ${ep.tujuan}`);
        if (ep.alasan) uraianParts.push(`Alasan: ${ep.alasan}`);
        ep.extras.forEach((ex) => uraianParts.push(ex));
        const uraianHtml = uraianParts.map((line, li) => li === 0
            ? `<p class="font-bold text-slate-900 leading-snug">${escapeHtml(line)}</p>`
            : `<p class="text-[11px] text-slate-600 mt-0.5 leading-snug">${escapeHtml(line)}</p>`
        ).join('');

        return `
            <tr class="border-b border-slate-200 text-xs align-top">
                <td class="py-2.5 px-2 text-center font-mono text-slate-500">${idx + 1}</td>
                <td class="py-2.5 px-2 whitespace-nowrap font-semibold text-slate-800">${escapeHtml(formatDateOnlyIndo(e.tanggal))}</td>
                <td class="py-2.5 px-2">${uraianHtml}</td>
                <td class="py-2.5 px-2 whitespace-nowrap font-semibold text-slate-700">${escapeHtml(e.metode || '-')}</td>
                <td class="py-2.5 px-2 text-right font-mono font-black text-rose-700 whitespace-nowrap">${formatRupiah(e.nominal)}</td>
            </tr>
        `;
    }).join('');

    const proofEntries = data.entries.filter((e) => e.bukti_url);
    const proofHtml = proofEntries.length > 0 ? `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 invoice-avoid-break">
            <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500">Bukti Transfer Refund</span>
            <div class="grid grid-cols-1 ${proofEntries.length > 1 ? 'sm:grid-cols-2' : ''} gap-3">
                ${proofEntries.map((e, i) => {
                    const url = String(e.bukti_url || '').trim();
                    const isPdf = /\.pdf(\?|$)/i.test(url);
                    const caption = proofEntries.length > 1
                        ? `Bukti #${i + 1} • ${formatDateOnlyIndo(e.tanggal)} (${formatRupiah(e.nominal)})`
                        : `Bukti Transfer • ${formatDateOnlyIndo(e.tanggal)} (${formatRupiah(e.nominal)})`;
                    if (isPdf) {
                        return `
                            <div class="p-3 rounded-lg bg-white border border-slate-200 text-xs">
                                <p class="font-bold text-slate-700 mb-1">${escapeHtml(caption)}</p>
                                <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="text-blue-700 font-bold underline break-all">📄 Buka File Bukti (PDF)</a>
                            </div>
                        `;
                    }
                    return `
                        <div class="p-2.5 rounded-lg bg-white border border-slate-200 text-center space-y-1.5">
                            <img src="${escapeHtml(url)}" alt="Bukti Transfer Refund" onerror="this.style.display='none'" class="max-h-72 max-w-full mx-auto rounded-md border border-slate-100 object-contain">
                            <p class="text-[10px] font-bold text-slate-600">${escapeHtml(caption)}</p>
                            <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="no-print inline-block text-[10px] font-bold text-blue-700 underline">Buka ukuran penuh</a>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    area.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${escapeHtml(ctx.subdomainStr)}</p>
                <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight">${escapeHtml(eventTitle)}</h1>
                ${(ctx.eventDateStr || ctx.eventLocStr) ? `<p class="text-xs font-semibold text-slate-600">${escapeHtml([ctx.eventDateStr, ctx.eventLocStr].filter(Boolean).join(' • '))}</p>` : ''}
                <p class="text-[11px] font-bold text-slate-500 pt-1">Diterbitkan oleh: ${escapeHtml(ctx.issuerName)}</p>
            </div>
            <div class="text-left sm:text-right shrink-0">
                <span class="inline-block px-3 py-1 rounded-md bg-rose-700 text-white text-[11px] font-black uppercase tracking-wider">NOTA PENGEMBALIAN DANA</span>
                <p class="text-xs font-mono font-bold text-slate-800 mt-1.5">No: ${escapeHtml(refNo)}</p>
                <p class="text-[11px] text-slate-500">Tanggal Transaksi: ${escapeHtml(formatDateOnlyIndo(data.primaryDate, true))}</p>
            </div>
        </div>

        <div class="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 invoice-avoid-break">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500">${reg ? 'Data Atlet &amp; Pendaftaran' : 'Penerima Pengembalian Dana'}</p>
                <h2 class="text-lg font-black text-slate-900 uppercase leading-tight">${escapeHtml(namaSubjek)}</h2>
                ${reg ? `
                    <p class="text-[11px] font-bold text-slate-700">
                        ID: <span class="font-mono">${escapeHtml(reg.f1_id || 'TAMU')}</span> • Klub: ${escapeHtml(reg.klub_asal || 'Tanpa Nama Klub')}
                    </p>
                    <p class="text-[11px] font-semibold text-slate-600">
                        ${escapeHtml(reg.kelompok_umur || '-')} • ${escapeHtml(reg.gender || '-')} • Nomor: ${escapeHtml(formatNomorLombaList(reg.nomor_lomba))}
                    </p>
                ` : (p.tujuan ? `<p class="text-[11px] font-semibold text-slate-600">Tujuan: ${escapeHtml(p.tujuan)}</p>` : '')}
            </div>
            <div class="px-4 py-2 rounded-lg border-2 font-black text-xs sm:text-sm uppercase tracking-widest ${data.stampClass}">
                ${escapeHtml(data.statusLabel)}
            </div>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                        <th class="py-2 px-2 text-center w-8">No</th>
                        <th class="py-2 px-2">Tanggal</th>
                        <th class="py-2 px-2">Uraian Pengembalian Dana</th>
                        <th class="py-2 px-2">Metode</th>
                        <th class="py-2 px-2 text-right">Nominal Refund</th>
                    </tr>
                </thead>
                <tbody>${detailRowsHtml}</tbody>
                <tfoot>
                    <tr class="bg-rose-50 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                        <td colspan="4" class="py-2.5 px-2 uppercase text-right">Total Dana Dikembalikan ${data.mode === 'entry' && data.entries.length === 1 ? '(Transaksi Ini)' : `(${data.entries.length} Transaksi)`}</td>
                        <td class="py-2.5 px-2 text-right font-mono text-rose-700">${formatRupiah(data.nominalShown)}</td>
                    </tr>
                </tfoot>
            </table>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start invoice-avoid-break">
            <div class="sm:col-span-7 space-y-2.5">
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Pernyataan Pengembalian Dana</span>
                    <p>Dana sebesar <strong>${formatRupiah(data.nominalShown)}</strong> telah dikembalikan oleh panitia${p.tujuan ? ` ke rekening/tujuan <strong>${escapeHtml(p.tujuan)}</strong>` : ''}${p.alasan ? ` dengan alasan: <strong>${escapeHtml(p.alasan)}</strong>` : ''}.</p>
                </div>
                ${customNote ? `
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-amber-800 mb-1">Catatan Tambahan Panitia</span>
                    <p class="font-semibold whitespace-pre-line">${escapeHtml(customNote)}</p>
                </div>` : ''}
            </div>

            <div class="sm:col-span-5 rounded-xl border border-slate-300 overflow-hidden text-xs">
                <div class="bg-slate-900 text-white px-3.5 py-2 text-[10px] font-black uppercase tracking-wider">
                    Ringkasan Refund
                </div>
                <div class="p-3.5 space-y-2 bg-white">
                    ${reg ? `
                    <div class="flex justify-between gap-2">
                        <span class="text-slate-600 font-semibold">Biaya Awal (Lunas)</span>
                        <span class="font-mono font-bold text-slate-900">${formatRupiah(data.biayaLunas)}</span>
                    </div>` : ''}
                    <div class="flex justify-between gap-2 text-rose-700">
                        <span class="font-bold">Refund Nota Ini</span>
                        <span class="font-mono font-black">${formatRupiah(data.nominalShown)}</span>
                    </div>
                    ${(reg && data.mode === 'entry' && data.totalRefundKumulatif !== data.nominalShown) ? `
                    <div class="flex justify-between gap-2 text-rose-800">
                        <span class="font-semibold">Total Refund Kumulatif</span>
                        <span class="font-mono font-bold">${formatRupiah(data.totalRefundKumulatif)}</span>
                    </div>` : ''}
                    ${reg ? `
                    <div class="flex justify-between gap-2 pt-2 border-t-2 border-slate-900 text-sm font-black text-slate-900">
                        <span>Sisa Bersih Registrasi</span>
                        <span class="font-mono">${formatRupiah(data.sisaBersih)}</span>
                    </div>` : ''}
                </div>
            </div>
        </div>

        ${proofHtml}

        <div class="pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-center text-xs invoice-avoid-break">
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Penerima Refund,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8 uppercase">${escapeHtml(recipientSignLabel)}</p>
            </div>
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Diterbitkan oleh,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8">${escapeHtml(ctx.issuerName)}</p>
            </div>
        </div>

        <p class="text-[10px] text-center text-slate-400 pt-2">
            Nota refund ini dibuat otomatis oleh sistem ${escapeHtml(ctx.subdomainStr)} • Dicetak pada ${escapeHtml(ctx.todayStr)}.
        </p>
    `;
}

function buildRefundReceiptWaText(data) {
    const refNo = buildRefundReceiptNo(data);
    const issuerName = (document.getElementById('invoiceCustomIssuer')?.value || '').trim() || `Panitia ${eventTitle || 'Event'}`;
    const rawNote = (document.getElementById('invoiceCustomNote')?.value || '').trim();
    const customNote = (rawNote && rawNote !== getDefaultPaymentNote()) ? rawNote : '';
    const reg = data.reg;
    const p = data.primaryParsed;
    const sapaan = p.penerimaNama ? `Ibu/Bapak ${p.penerimaNama}` : 'Ibu/Bapak';

    const lines = [
        `Halo ${sapaan},`,
        `Berikut kami sampaikan *Nota Pengembalian Dana (Refund)* untuk event *${eventTitle}*:`,
        ``,
        `No. Nota: *${refNo}*`,
        `Status: *${data.statusLabel}*`
    ];

    if (reg) {
        lines.push(`Nama Atlet: *${reg.nama_peserta}* (${reg.f1_id || 'TAMU'})`);
        lines.push(`Klub: ${reg.klub_asal || 'Tanpa Nama Klub'}`);
        lines.push(`KU / Gender: ${reg.kelompok_umur || '-'} • ${reg.gender || '-'}`);
        lines.push(`Nomor Lomba: ${formatNomorLombaList(reg.nomor_lomba)}`);
    } else if (p.header) {
        lines.push(`Uraian: ${p.header}`);
    }

    lines.push(``);
    lines.push(`*Rincian Refund:*`);
    if (reg) {
        lines.push(`• Biaya Awal (Lunas): ${formatRupiah(data.biayaLunas)}`);
    }
    lines.push(`• Nominal Refund${data.mode === 'entry' && data.totalRefundKumulatif !== data.nominalShown ? ' (Transaksi Ini)' : ''}: *${formatRupiah(data.nominalShown)}*`);
    if (reg && data.mode === 'entry' && data.totalRefundKumulatif !== data.nominalShown) {
        lines.push(`• Total Refund Kumulatif: ${formatRupiah(data.totalRefundKumulatif)}`);
    }
    if (reg) {
        lines.push(`• Sisa Bersih Registrasi: ${formatRupiah(data.sisaBersih)}`);
    }

    if (data.entries.length === 1) {
        const e = data.entries[0];
        lines.push(`• Tanggal: ${formatDateOnlyIndo(e.tanggal)}`);
        lines.push(`• Metode: ${e.metode || '-'}`);
        if (p.tujuan) lines.push(`• Rekening Tujuan: ${p.tujuan}`);
        if (p.alasan) lines.push(`• Alasan: ${p.alasan}`);
        if (e.bukti_url) lines.push(`• Bukti Transfer: ${e.bukti_url}`);
    } else if (data.entries.length > 1) {
        lines.push(``);
        lines.push(`*Riwayat Transaksi Refund:*`);
        data.entries.forEach((e, idx) => {
            const ep = parseRefundDetails(e.keterangan);
            lines.push(`${idx + 1}. ${formatDateOnlyIndo(e.tanggal)} — ${formatRupiah(e.nominal)} (${e.metode || '-'})${ep.tujuan ? ` | ${ep.tujuan}` : ''}${ep.alasan ? ` | ${ep.alasan}` : ''}`);
            if (e.bukti_url) lines.push(`   Bukti: ${e.bukti_url}`);
        });
    }

    if (customNote) {
        lines.push(``);
        lines.push(`*Catatan Panitia:*`);
        lines.push(customNote);
    }

    lines.push(``);
    lines.push(`Mohon dicek kembali mutasi rekeningnya. Terima kasih atas pengertiannya.`);
    lines.push(`Salam,\n${issuerName}`);
    return lines.join('\n');
}

function buildCurrentInvoiceWaText() {
    if (invoiceModalContext.type === 'refund_reg' || invoiceModalContext.type === 'refund_entry') {
        const data = resolveRefundReceiptData();
        return data ? buildRefundReceiptWaText(data) : '';
    }
    if (invoiceModalContext.type === 'club') {
        const club = clubSummaries.find((c) => c.clubKey === invoiceModalContext.clubKey);
        return club ? buildClubWaText(club, invoiceModalContext.mode) : '';
    }

    const clubs = getFilteredClubSummaries();
    const lines = [
        `*REKAP PEMBAYARAN KLUB*`,
        `Event: *${eventTitle}*`,
        `Tanggal: ${formatTanggalIndo(new Date())}`,
        ``
    ];
    let sumLunas = 0;
    let sumPending = 0;
    clubs.forEach((c, idx) => {
        const pending = c.menungguRp + c.keranjangRp;
        sumLunas += c.lunasRp;
        sumPending += pending;
        const st = getClubPaymentStatus(c).label;
        lines.push(`${idx + 1}. *${c.clubName}* (${c.uniqueAthletes.size} atlet) | Lunas: ${formatRupiah(c.lunasRp)} | Belum: ${formatRupiah(pending)} [${st}]`);
    });
    lines.push(``);
    lines.push(`*Total Lunas:* ${formatRupiah(sumLunas)}`);
    lines.push(`*Total Belum Lunas:* ${formatRupiah(sumPending)}`);
    return lines.join('\n');
}

async function loadCashflows() {
    const tbody = document.getElementById('cashflowTableBody');
    try {
        const { data, error } = await supabaseClient
            .from('event_cashflows')
            .select('*')
            .eq('event_id', currentEventId)
            .order('tanggal', { ascending: false })
            .order('id', { ascending: false });

        if (error) throw error;

        allCashflows = data || [];
        computeRefundIndex();
        updateSummaryCards();
        renderClubRevenueTable();
        populateRefundClubFilter();
        renderRefundLunasTable();
        renderCashflowTable();
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-red-500 font-bold">Gagal memuat data cashflow: ${escapeHtml(err.message)}</td></tr>`;
    }
}

function updateSummaryCards() {
    let totalMasukManual = 0;
    let totalKeluar = 0;

    allCashflows.forEach((item) => {
        const val = Number(item.nominal) || 0;
        if (item.tipe === 'MASUK') totalMasukManual += val;
        if (item.tipe === 'KELUAR') totalKeluar += val;
    });

    const totalMasuk = totalRegistrasiLunasRp + totalMasukManual;
    const saldo = totalMasuk - totalKeluar;

    document.getElementById('statTotalMasuk').innerText = formatRupiah(totalMasuk);

    const refRegEl = document.getElementById('statRefRegistrasi');
    if (refRegEl) {
        refRegEl.innerText = totalMasukManual > 0
            ? `Pendaftaran Lunas: ${formatRupiah(totalRegistrasiLunasRp)} + Manual: ${formatRupiah(totalMasukManual)}`
            : `Otomatis dari Pendaftaran Lunas: ${formatRupiah(totalRegistrasiLunasRp)}`;
    }

    document.getElementById('statTotalKeluar').innerText = formatRupiah(totalKeluar);
    document.getElementById('statJumlahTransaksi').innerText = totalRefundRp > 0
        ? `${allCashflows.length} transaksi • Termasuk Refund: ${formatRupiah(totalRefundRp)}`
        : `${allCashflows.length} transaksi tercatat`;

    const saldoEl = document.getElementById('statSaldoBersih');
    saldoEl.innerText = formatRupiah(saldo);
    if (saldo < 0) {
        saldoEl.className = "text-2xl font-black text-rose-600 dark:text-rose-400";
    } else {
        saldoEl.className = "text-2xl font-black text-blue-600 dark:text-blue-400";
    }
}

function renderCashflowTable() {
    const tbody = document.getElementById('cashflowTableBody');
    const filterTipe = document.getElementById('filterTipeCashflow').value;
    const keyword = document.getElementById('searchCashflow').value.toLowerCase().trim();

    const filtered = allCashflows.filter((item) => {
        const matchTipe = filterTipe === 'ALL' || item.tipe === filterTipe;
        const matchKeyword = !keyword ||
            (item.keterangan && item.keterangan.toLowerCase().includes(keyword)) ||
            (item.kategori && item.kategori.toLowerCase().includes(keyword)) ||
            (item.metode && item.metode.toLowerCase().includes(keyword));
        return matchTipe && matchKeyword;
    });

    if (filtered.length === 0) {
        const colSpan = isEventMaker ? 6 : 5;
        tbody.innerHTML = `<tr><td colspan="${colSpan}" class="p-8 text-center text-slate-400 font-bold">Belum ada catatan arus kas yang sesuai.</td></tr>`;
        return;
    }

    let html = '';
    filtered.forEach((item) => {
        const isMasuk = item.tipe === 'MASUK';
        const badgeTipe = isMasuk
            ? `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 mr-1.5">MASUK</span>`
            : `<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 mr-1.5">KELUAR</span>`;

        const nominalClass = isMasuk
            ? 'text-emerald-600 dark:text-emerald-400 font-mono font-black'
            : 'text-rose-600 dark:text-rose-400 font-mono font-black';
        const nominalPrefix = isMasuk ? '+ ' : '- ';

        const buktiHtml = item.bukti_url
            ? `<a href="${escapeHtml(item.bukti_url)}" target="_blank" class="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg text-[11px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Lihat</a>`
            : `<span class="text-xs text-slate-400">-</span>`;

        const isRefundItem = !isMasuk && (Boolean(extractRefundRegId(item)) || String(item.kategori || '').trim().toLowerCase() === 'refund peserta');
        const safeCashflowParam = encodeKeySafe(String(item.id));
        const notaRefundBtnMaker = isRefundItem
            ? `<button type="button" onclick="window.openRefundReceiptByCashflow('${safeCashflowParam}')" class="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition cursor-pointer" title="Buka Nota Refund / Save PDF / WA">🧾 Nota</button>`
            : '';
        const notaRefundBtnCollab = (!isEventMaker && isRefundItem)
            ? `<button type="button" onclick="window.openRefundReceiptByCashflow('${safeCashflowParam}')" class="ml-2 px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded text-[10px] font-black hover:bg-blue-600 hover:text-white transition cursor-pointer">🧾 Nota</button>`
            : '';

        const aksiHtml = isEventMaker
            ? `<td class="p-4 text-center space-x-1.5 whitespace-nowrap">
                    ${notaRefundBtnMaker}
                    <button onclick="window.editCashflow(${item.id})" class="px-2.5 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded-lg text-xs font-bold hover:bg-amber-500 hover:text-white transition cursor-pointer">✏️</button>
                    <button onclick="window.deleteCashflow(${item.id})" class="px-2.5 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition cursor-pointer">🗑️</button>
               </td>`
            : '';

        html += `
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">${escapeHtml(item.tanggal)}</td>
                <td class="p-4">
                    <div class="flex flex-wrap items-center gap-y-1">
                        ${badgeTipe}
                        <span class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${escapeHtml(item.kategori)}</span>
                        ${notaRefundBtnCollab}
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 whitespace-normal max-w-md">${escapeHtml(item.keterangan)}</p>
                </td>
                <td class="p-4 text-xs font-bold text-slate-600 dark:text-slate-300">${escapeHtml(item.metode || '-')}</td>
                <td class="p-4 text-center">${buktiHtml}</td>
                <td class="p-4 text-right text-sm ${nominalClass}">${nominalPrefix}${formatRupiah(item.nominal)}</td>
                ${aksiHtml}
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

function setupCashflowForm() {
    const form = document.getElementById('formCashflow');
    const btnSubmit = document.getElementById('btnSubmitCashflow');
    const btnCancelEdit = document.getElementById('btnCancelEdit');

    btnCancelEdit.addEventListener('click', resetFormCashflow);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!isEventMaker) {
            alert("Hanya pembuat event yang dapat mengisi atau mengubah data cashflow.");
            return;
        }

        const editId = document.getElementById('editCashflowId').value;
        const tanggal = document.getElementById('cfTanggal').value;
        const tipe = document.getElementById('cfTipe').value;
        const kategori = document.getElementById('cfKategori').value;
        const keterangan = document.getElementById('cfKeterangan').value.trim();
        const nominal = parseFloat(document.getElementById('cfNominal').value);
        const metode = document.getElementById('cfMetode').value;
        const fileInput = document.getElementById('cfBuktiFile').files[0];

        if (!tanggal || !keterangan || isNaN(nominal) || nominal <= 0) {
            alert("Lengkapi tanggal, keterangan, dan nominal yang valid.");
            return;
        }

        if (fileInput && fileInput.size > 2 * 1024 * 1024) {
            alert("Ukuran file bukti maksimal 2MB.");
            return;
        }

        btnSubmit.disabled = true;
        btnSubmit.innerText = "⏳ Menyimpan...";

        try {
            let buktiUrl = null;
            if (editId) {
                const existing = allCashflows.find((c) => String(c.id) === String(editId));
                buktiUrl = existing ? existing.bukti_url : null;
            }

            if (fileInput) {
                const fileExt = fileInput.name.split('.').pop();
                const fileName = `cashflow_${currentEventId}_${Date.now()}.${fileExt}`;
                const { error: upErr } = await supabaseClient.storage.from('bukti-transaksi').upload(fileName, fileInput);
                if (upErr) throw upErr;

                const { data: urlData } = supabaseClient.storage.from('bukti-transaksi').getPublicUrl(fileName);
                buktiUrl = urlData.publicUrl;
            }

            const payload = {
                event_id: currentEventId,
                tanggal,
                tipe,
                kategori,
                keterangan,
                nominal,
                metode,
                bukti_url: buktiUrl
            };

            if (editId) {
                const { error: updErr } = await supabaseClient
                    .from('event_cashflows')
                    .update(payload)
                    .eq('id', editId)
                    .eq('event_id', currentEventId);
                if (updErr) throw updErr;
            } else {
                payload.created_by = currentUserId;
                const { error: insErr } = await supabaseClient
                    .from('event_cashflows')
                    .insert([payload]);
                if (insErr) throw insErr;
            }

            resetFormCashflow();
            await loadCashflows();
        } catch (err) {
            alert("Gagal menyimpan transaksi: " + err.message);
        } finally {
            btnSubmit.disabled = false;
            btnSubmit.innerText = document.getElementById('editCashflowId').value ? "💾 Simpan Perubahan" : "💾 Simpan Transaksi";
        }
    });
}

function resetFormCashflow() {
    document.getElementById('editCashflowId').value = '';
    document.getElementById('cfTanggal').value = new Date().toISOString().split('T')[0];
    document.getElementById('cfTipe').value = 'MASUK';
    document.getElementById('cfKategori').value = 'Pendaftaran Peserta';
    document.getElementById('cfKeterangan').value = '';
    document.getElementById('cfNominal').value = '';
    document.getElementById('cfMetode').value = 'Transfer Bank';
    document.getElementById('cfBuktiFile').value = '';
    document.getElementById('formCashflowTitle').innerHTML = '<span>➕</span> Catat Arus Kas Event';
    document.getElementById('btnSubmitCashflow').innerText = '💾 Simpan Transaksi';
    document.getElementById('btnCancelEdit').classList.add('hidden');
}

window.editCashflow = function(id) {
    if (!isEventMaker) return;
    const item = allCashflows.find((c) => String(c.id) === String(id));
    if (!item) return;

    document.getElementById('editCashflowId').value = item.id;
    document.getElementById('cfTanggal').value = item.tanggal;
    document.getElementById('cfTipe').value = item.tipe;
    document.getElementById('cfKategori').value = item.kategori;
    document.getElementById('cfKeterangan').value = item.keterangan;
    document.getElementById('cfNominal').value = item.nominal;
    document.getElementById('cfMetode').value = item.metode || 'Transfer Bank';
    document.getElementById('cfBuktiFile').value = '';

    document.getElementById('formCashflowTitle').innerHTML = '<span>✏️</span> Edit Transaksi Cashflow';
    document.getElementById('btnSubmitCashflow').innerText = '💾 Simpan Perubahan';
    document.getElementById('btnCancelEdit').classList.remove('hidden');
    document.getElementById('sectionInputCashflow').scrollIntoView({ behavior: 'smooth' });
};

window.deleteCashflow = async function(id) {
    if (!isEventMaker) return;
    if (!confirm("Yakin ingin menghapus catatan transaksi ini?")) return;

    try {
        const { error } = await supabaseClient
            .from('event_cashflows')
            .delete()
            .eq('id', id)
            .eq('event_id', currentEventId);

        if (error) throw error;
        await loadCashflows();
    } catch (err) {
        alert("Gagal menghapus transaksi: " + err.message);
    }
};

function setupExportExcel() {
    const btnExport = document.getElementById('btnExportCashflowExcel');
    if (!btnExport) return;

    btnExport.addEventListener('click', () => {
        if ((!allCashflows || allCashflows.length === 0) && (!clubSummaries || clubSummaries.length === 0)) {
            alert("Belum ada data cashflow maupun pendaftaran atlet untuk di-export.");
            return;
        }

        const wb = XLSX.utils.book_new();

        let totalMasukManual = 0;
        let totalKeluar = 0;
        (allCashflows || []).forEach((item) => {
            const val = Number(item.nominal) || 0;
            if (item.tipe === 'MASUK') totalMasukManual += val;
            if (item.tipe === 'KELUAR') totalKeluar += val;
        });
        const totalMasuk = totalRegistrasiLunasRp + totalMasukManual;
        const saldoAkhir = totalMasuk - totalKeluar;

        const summaryRows = [
            { 'Komponen Cashflow': 'Pemasukan Otomatis (Pendaftaran Lunas)', 'Nominal (Rp)': totalRegistrasiLunasRp },
            { 'Komponen Cashflow': 'Pemasukan Manual (Input Cashflow)', 'Nominal (Rp)': totalMasukManual },
            { 'Komponen Cashflow': 'TOTAL PEMASUKAN', 'Nominal (Rp)': totalMasuk },
            { 'Komponen Cashflow': 'TOTAL PENGELUARAN', 'Nominal (Rp)': totalKeluar },
            { 'Komponen Cashflow': 'SALDO AKHIR (NET)', 'Nominal (Rp)': saldoAkhir },
            { 'Komponen Cashflow': 'Info: Total Refund Peserta (dalam Pengeluaran)', 'Nominal (Rp)': totalRefundRp },
            { 'Komponen Cashflow': 'Info: Net Pendaftaran Lunas (Lunas - Refund)', 'Nominal (Rp)': totalRegistrasiLunasRp - totalRefundRp }
        ];
        const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
        XLSX.utils.book_append_sheet(wb, wsSummary, "Ringkasan_Arus_Kas");

        if (allCashflows && allCashflows.length > 0) {
            const rows = allCashflows.map((item, idx) => ({
                'No': idx + 1,
                'Tanggal': item.tanggal,
                'Jenis': item.tipe === 'MASUK' ? 'Pemasukan' : 'Pengeluaran',
                'Kategori': item.kategori,
                'Keterangan': item.keterangan,
                'Metode': item.metode || '-',
                'Nominal': Number(item.nominal) || 0,
                'Link Bukti': item.bukti_url || '-'
            }));
            const ws = XLSX.utils.json_to_sheet(rows);
            XLSX.utils.book_append_sheet(wb, ws, "Cashflow_Event");
        }

        if (clubSummaries && clubSummaries.length > 0) {
            const clubRows = clubSummaries.map((c, idx) => ({
                'No': idx + 1,
                'Nama Klub': c.clubName,
                'Total Atlet': c.uniqueAthletes.size,
                'Atlet Lunas': c.lunasAthletes.size,
                'Atlet Belum Lunas': c.unpaidAthletes.size,
                'Total Nomor Lomba': c.totalNomor,
                'Bayar Lunas (Rp)': c.lunasRp,
                'Keranjang / Pending (Rp)': c.menungguRp + c.keranjangRp,
                'Total Tagihan (Rp)': c.totalRp
            }));
            const wsClub = XLSX.utils.json_to_sheet(clubRows);
            XLSX.utils.book_append_sheet(wb, wsClub, "Pendapatan_Per_Klub");

            const athleteDetailRows = allRegistrations.map((r, idx) => ({
                'No': idx + 1,
                'Klub': r.klub_asal || '-',
                'Nama Atlet': r.nama_peserta || '-',
                'F1 ID': r.f1_id || 'TAMU',
                'KU': r.kelompok_umur || '-',
                'Gender': r.gender || '-',
                'Jumlah Nomor': Array.isArray(r.nomor_lomba) ? r.nomor_lomba.length : 0,
                'Nomor Lomba': formatNomorLombaList(r.nomor_lomba),
                'Status Pembayaran': r.status_pembayaran || 'Belum Bayar',
                'Biaya (Rp)': Number(r.total_biaya) || 0
            }));
            const wsDetail = XLSX.utils.json_to_sheet(athleteDetailRows);
            XLSX.utils.book_append_sheet(wb, wsDetail, "Detail_Register_Atlet");
        }

        const lunasExportRows = getLunasRegistrations().map((r, idx) => {
            const biaya = Number(r.total_biaya) || 0;
            const rf = getRegRefundInfo(r.id);
            return {
                'No': idx + 1,
                'Nama Atlet': r.nama_peserta || '-',
                'F1 ID': r.f1_id || 'TAMU',
                'Klub': r.klub_asal || 'Tanpa Nama Klub',
                'KU': r.kelompok_umur || '-',
                'Gender': r.gender || '-',
                'Nomor Lomba': formatNomorLombaList(r.nomor_lomba),
                'Biaya Lunas (Rp)': biaya,
                'Total Refund (Rp)': rf.totalRefund,
                'Sisa Bersih (Rp)': biaya - rf.totalRefund,
                'Status Refund': getRefundStatusInfo(biaya, rf.totalRefund).label
            };
        });
        if (lunasExportRows.length > 0) {
            const wsRefund = XLSX.utils.json_to_sheet(lunasExportRows);
            XLSX.utils.book_append_sheet(wb, wsRefund, "Refund_Per_Nama_Lunas");
        }

        const safeTitle = (eventTitle || `Event_${currentEventId}`).replace(/[^a-zA-Z0-9_-]/g, '_');
        XLSX.writeFile(wb, `Cashflow_${safeTitle}.xlsx`);
    });
}
