import { sb as supaJR } from './config.js';
import { supabaseClient as supaSCS } from './supabase.js';

let jrTransactions = [];
let f1Transactions = [];
let dbFeeCoach = [];
let dbFeeMarketing = [];
let dbMurid = []; 
let pendingInvoices = []; // 🚀 Array Global penyimpan data Antrean Tagihan

const dataPegawaiMap = {
    'ADIT': { nama: 'FAJAR ADITYA', nik: '3578010411910002' },
    'NISA': { nama: 'CHOIRUN NISA ARIFIANTI', nik: '3578046411010003' },
    'FADLUN': { nama: 'FADLUN NAJIH', nik: '3524141811010004' },
    'AMEL': { nama: 'AMELIA AINUR JULININGTIYAS', nik: '3578014107070003' },
    'AFFIX': { nama: 'AFFIX NUR RIZZA', nik: '3515182012010006' }
};

const AUTHORIZED_ADMINS = ['FAJAR', 'INDRA', 'AY'];

const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
};

const formatDate = (dateString) => {
    if(!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

// --- LOGIKA TAB & PAGE TRANSITION ---
window.switchTab = function(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('bg-slate-900', 'text-white', 'bg-blue-600', 'bg-red-600', 'bg-green-600', 'bg-purple-600');
        b.classList.add('text-slate-600', 'bg-transparent');
    });
    
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('block'));
    document.getElementById(tabId).classList.remove('hidden');
    document.getElementById(tabId).classList.add('block');
    
    const activeBtn = document.getElementById('btn-' + tabId.replace('tab-', ''));
    if(tabId === 'tab-tpi') activeBtn.classList.add('bg-slate-900', 'text-white');
    if(tabId === 'tab-jr') activeBtn.classList.add('bg-blue-600', 'text-white');
    if(tabId === 'tab-f1') activeBtn.classList.add('bg-red-600', 'text-white');
    if(tabId === 'tab-excel') activeBtn.classList.add('bg-green-600', 'text-white');
    if(tabId === 'tab-invoice') activeBtn.classList.add('bg-purple-600', 'text-white');
};

window.closeReport = function() {
    document.getElementById('page-report').classList.add('hidden');
    document.getElementById('page-dashboard').classList.remove('hidden');
    document.getElementById('page-dashboard').classList.add('block');
};

window.closeInvoicePrint = function() {
    document.getElementById('page-invoice-print').classList.add('hidden');
    document.getElementById('page-invoice-print').classList.remove('block');
    document.getElementById('page-dashboard').classList.remove('hidden');
    document.getElementById('page-dashboard').classList.add('block');
    if (typeof fetchSemuaData === "function") fetchSemuaData();
};

window.printSlipGaji = function() {
    const originalTitle = document.title;
    const namaPegawai = document.getElementById('rep-ttd-nama').innerText || 'Pegawai';
    const tglCetak = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    
    let docName = `Slip Gaji - ${namaPegawai} - ${tglCetak}`;
    if (namaPegawai === 'Pegawai') docName = `Rekap Gaji - Seluruh Pegawai - ${tglCetak}`;
    
    document.title = docName;
    window.print();
    setTimeout(() => { document.title = originalTitle; }, 500);
};

window.printInvoice = function() {
    const originalTitle = document.title;
    const noInvRaw = document.getElementById('print-inv-no').innerText || 'INV';
    const noInv = noInvRaw.replace('#', ''); 
    const namaCustomer = document.getElementById('print-inv-kepada').innerText || 'Customer';
    
    document.title = `Invoice - ${namaCustomer} - ${noInv}`;
    window.print();
    setTimeout(() => { document.title = originalTitle; }, 500);
};

function renderLaporanExcel() {
    const allTx = [...jrTransactions, ...f1Transactions];
    const posAkun = {};
    
    allTx.forEach(t => {
        const akun = t.jenis || 'Lain-lain';
        const nominal = Number(t.jumlah) || 0;
        const jenisStr = String(akun).toLowerCase();
        
        const isMasuk = jenisStr.includes('masuk') || jenisStr.includes('pendapatan') || jenisStr === 'spp' || jenisStr.includes('sponsor') || jenisStr.includes('fee');
        
        if (!posAkun[akun]) posAkun[akun] = { debet: 0, kredit: 0 };
        
        if (isMasuk) posAkun[akun].kredit += nominal; 
        else posAkun[akun].debet += nominal;
    });

    const tbodyPos = document.getElementById('tabel-pos-excel');
    if (tbodyPos) {
        tbodyPos.innerHTML = '';
        for (const [akun, mutasi] of Object.entries(posAkun)) {
            const net = mutasi.kredit - mutasi.debet;
            tbodyPos.innerHTML += `
                <tr class="border-b border-slate-200 hover:bg-slate-50 text-sm">
                    <td class="p-3 font-medium text-slate-800">${akun}</td>
                    <td class="p-3 text-right font-bold text-red-500">${mutasi.debet > 0 ? formatRp(mutasi.debet) : '-'}</td>
                    <td class="p-3 text-right font-bold text-emerald-500">${mutasi.kredit > 0 ? formatRp(mutasi.kredit) : '-'}</td>
                    <td class="p-3 text-right font-black ${net >= 0 ? 'text-emerald-700' : 'text-red-700'}">${formatRp(Math.abs(net))}</td>
                </tr>`;
        }
    }

    const containerLR = document.getElementById('laporan-lr-excel');
    if (containerLR) {
        let pendapatan = 0, beban = 0;
        let htmlLR = '<div class="text-xs font-bold text-slate-500 uppercase border-b pb-2 mb-2">Pemasukan</div>';
        
        for (const [akun, mutasi] of Object.entries(posAkun)) {
            if (mutasi.kredit > 0) {
                pendapatan += mutasi.kredit;
                htmlLR += `<div class="flex justify-between py-1"><span class="text-slate-600 pl-4">▸ ${akun}</span> <span class="font-medium">${formatRp(mutasi.kredit)}</span></div>`;
            }
        }
        htmlLR += `<div class="flex justify-between py-2 border-b mb-4"><span class="font-bold text-slate-800">Total Pemasukan</span> <span class="font-bold text-emerald-600">${formatRp(pendapatan)}</span></div>`;
        
        htmlLR += '<div class="text-xs font-bold text-slate-500 uppercase border-b pb-2 mb-2">Beban Operasional</div>';
        for (const [akun, mutasi] of Object.entries(posAkun)) {
            if (mutasi.debet > 0) {
                beban += mutasi.debet;
                htmlLR += `<div class="flex justify-between py-1"><span class="text-slate-600 pl-4">▸ ${akun}</span> <span class="font-medium">${formatRp(mutasi.debet)}</span></div>`;
            }
        }
        htmlLR += `<div class="flex justify-between py-2 border-b mb-4"><span class="font-bold text-slate-800">Total Pengeluaran</span> <span class="font-bold text-red-600">${formatRp(beban)}</span></div>`;
        
        const labaBersih = pendapatan - beban;
        htmlLR += `
            <div class="flex justify-between py-3 mt-2 bg-slate-100 px-3 rounded-lg border border-slate-200">
                <span class="font-black text-slate-800">Laba Bersih Konsolidasi</span>
                <span class="font-black text-lg ${labaBersih >= 0 ? 'text-emerald-600' : 'text-red-600'}">${formatRp(labaBersih)}</span>
            </div>`;
        containerLR.innerHTML = htmlLR;
    }

    const containerAK = document.getElementById('laporan-aruskas-excel');
    if (containerAK) {
        let kasMasuk = 0, kasKeluar = 0;
        for (const [akun, mutasi] of Object.entries(posAkun)) {
            if (mutasi.kredit > 0) kasMasuk += mutasi.kredit;
            if (mutasi.debet > 0) kasKeluar += mutasi.debet;
        }
        const mutasiKas = kasMasuk - kasKeluar;
        
        containerAK.innerHTML = `
            <div class="space-y-3">
                <div class="flex justify-between"><span class="text-slate-600">Arus Kas Masuk Operasi</span> <span class="font-medium text-emerald-600">${formatRp(kasMasuk)}</span></div>
                <div class="flex justify-between"><span class="text-slate-600">Arus Kas Keluar Operasi</span> <span class="font-medium text-red-600">(${formatRp(kasKeluar)})</span></div>
                <div class="border-t my-2 pt-2 flex justify-between font-bold text-slate-800">
                    <span>Kenaikan (Penurunan) Kas</span> 
                    <span>${formatRp(mutasiKas)}</span>
                </div>
                <div class="bg-blue-50 p-4 rounded-xl mt-4 text-center border border-blue-100">
                    <p class="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">Saldo Kas Akhir</p>
                    <p class="text-2xl font-black text-blue-900">${formatRp(mutasiKas)}</p>
                </div>
            </div>`;
    }
}

function renderJurnalUmum(allTx) {
    const tbodyJurnal = document.getElementById('tabel-jurnal-umum');
    if (!tbodyJurnal) return;

    let htmlJurnal = '';
    let totalDebet = 0;
    let totalKredit = 0;

    // Urutkan dari yang tertua ke terbaru untuk format jurnal standar
    const sortedTx = [...allTx].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

    sortedTx.forEach(t => {
        const nominal = Number(t.jumlah) || 0;
        const jenisStr = String(t.jenis || '').toLowerCase().trim();
        const isMasuk = jenisStr.includes('masuk') || jenisStr.includes('pendapatan') || jenisStr === 'spp' || jenisStr.includes('sponsor') || jenisStr.includes('fee');

        // STANDAR AKUNTANSI DOUBLE ENTRY:
        // Jika Pemasukan -> Debet: Kas/Bank, Kredit: Pendapatan (Jenis)
        // Jika Pengeluaran -> Debet: Beban (Jenis), Kredit: Kas/Bank
        let akunDebet = isMasuk ? 'Kas & Bank' : (t.jenis || 'Beban Operasional');
        let akunKredit = isMasuk ? (t.jenis || 'Pendapatan') : 'Kas & Bank';

        totalDebet += nominal;
        totalKredit += nominal;

        htmlJurnal += `
            <tr class="border-b border-slate-100 hover:bg-slate-50">
                <td class="p-3 text-xs text-slate-500 font-mono align-top pt-4" rowspan="2">${t.tanggal || '-'}</td>
                <td class="p-2 pt-4 font-bold text-slate-800">${akunDebet}</td>
                <td class="p-2 pt-4 text-right text-xs text-slate-400 align-top" rowspan="2">${t.keterangan || '-'}</td>
                <td class="p-2 pt-4 text-right font-bold text-blue-600">${formatRp(nominal)}</td>
                <td class="p-2 pt-4 text-right font-medium text-slate-400">-</td>
            </tr>
            <tr class="border-b-2 border-slate-200 hover:bg-slate-50">
                <td class="p-2 pb-4 pl-8 italic text-slate-600">${akunKredit}</td>
                <td class="p-2 pb-4 text-right font-medium text-slate-400">-</td>
                <td class="p-2 pb-4 text-right font-bold text-emerald-600">${formatRp(nominal)}</td>
            </tr>
        `;
    });

    tbodyJurnal.innerHTML = htmlJurnal || '<tr><td colspan="5" class="text-center p-4 italic text-slate-400">Tidak ada transaksi.</td></tr>';
    document.getElementById('tot-jurnal-debet').innerText = formatRp(totalDebet);
    document.getElementById('tot-jurnal-kredit').innerText = formatRp(totalKredit);
}

function renderUI() {
    let jrMasuk = 0, jrKeluar = 0;
    let f1Masuk = 0, f1Keluar = 0;

    const tBodyJR = document.getElementById('tabel-kas-jr'); 
    tBodyJR.innerHTML = '';
    
    jrTransactions.forEach(t => {
        const nominal = Number(t.jumlah) || 0;
        const jenisStr = String(t.jenis || '').toLowerCase().trim();
        const isMasuk = jenisStr.includes('masuk') || jenisStr.includes('pendapatan') || jenisStr === 'spp' || jenisStr.includes('sponsor');
        
        if(isMasuk) { jrMasuk += nominal; } else { jrKeluar += nominal; }

        const linkBukti = t.dokumen_url ? `<a href="${t.dokumen_url}" target="_blank" class="inline-block mt-1 text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold hover:bg-blue-200">📄 Lihat Bukti</a>` : '';

        tBodyJR.innerHTML += `
            <tr class="border-b border-slate-200 hover:bg-slate-50 text-sm">
                <td class="p-3 text-slate-500 font-mono text-xs">${t.tanggal || '-'}</td>
                <td class="p-3 font-medium text-slate-800">${t.keterangan || '-'}<br>${linkBukti}</td>
                <td class="p-3"><span class="px-2 py-1 rounded text-[10px] font-bold uppercase ${isMasuk ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}">${t.jenis || '-'}</span></td>
                <td class="p-3 text-right font-bold ${isMasuk ? 'text-emerald-600' : 'text-red-600'}">${formatRp(nominal)}</td>
                <td class="p-3 text-center">
                    <button onclick="editTransaksiJR(${t.id})" class="text-blue-500 hover:text-blue-700 bg-blue-50 p-1.5 rounded transition" title="Edit Transaksi">✏️</button>
                    <button onclick="hapusTransaksiJR(${t.id})" class="text-red-500 hover:text-red-700 bg-red-50 p-1.5 rounded transition ml-1" title="Hapus Transaksi">🗑️</button>
                </td>
            </tr>`;
    });

    const tBodyF1 = document.getElementById('tabel-kas-f1'); 
    tBodyF1.innerHTML = '';
    f1Transactions.forEach(t => {
        const nominal = Number(t.jumlah) || 0;
        const jenisStr = String(t.jenis || '').toLowerCase().trim();
        const isMasuk = jenisStr.includes('masuk') || jenisStr.includes('pendapatan') || jenisStr.includes('sponsor');
        
        if(isMasuk) { f1Masuk += nominal; } else { f1Keluar += nominal; }

        tBodyF1.innerHTML += `
            <tr class="border-b border-slate-200 hover:bg-slate-50 text-sm">
                <td class="p-3 text-slate-500 font-mono text-xs">${t.tanggal || '-'}</td>
                <td class="p-3 font-medium text-slate-800">${t.keterangan || '-'}</td>
                <td class="p-3"><span class="px-2 py-1 rounded text-[10px] font-bold uppercase ${isMasuk ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}">${t.jenis || '-'}</span></td>
                <td class="p-3 text-right font-bold ${isMasuk ? 'text-emerald-600' : 'text-red-600'}">${formatRp(nominal)}</td>
            </tr>`;
    });

    document.getElementById('ui-masuk-jr').innerText = formatRp(jrMasuk);
    document.getElementById('ui-keluar-jr').innerText = formatRp(jrKeluar);
    document.getElementById('ui-laba-jr').innerText = formatRp(jrMasuk - jrKeluar);

    document.getElementById('ui-masuk-f1').innerText = formatRp(f1Masuk);
    document.getElementById('ui-keluar-f1').innerText = formatRp(f1Keluar);
    document.getElementById('ui-laba-f1').innerText = formatRp(f1Masuk - f1Keluar);
    
    document.getElementById('ui-laba-tpi').innerText = formatRp((jrMasuk - jrKeluar) + (f1Masuk - f1Keluar));

    const listCoach = dbFeeCoach.map(c => c.nama_coach);
    const listAdmin = dbFeeMarketing.map(m => m.admin_id);
    const uniquePegawai = [...new Set([...listCoach, ...listAdmin])].filter(Boolean).sort();
    
    const selectCoach = document.getElementById('tutup-coach');
    selectCoach.innerHTML = '<option value="semua">-- Semua Pegawai --</option>';
    uniquePegawai.forEach(p => { selectCoach.innerHTML += `<option value="${p}">${p}</option>`; });

    renderLaporanExcel();
    
    // Render Jurnal Umum di Tab Laporan Akuntansi
    const allTx = [...jrTransactions, ...f1Transactions];
    renderJurnalUmum(allTx);
}

async function fetchSemuaData() {
    try {
        const { data: dataJR } = await supaJR.from('akunting').select('*').order('tanggal', { ascending: false });
        if (dataJR) jrTransactions = dataJR;
        
        const { data: dataFc } = await supaJR.from('fee_coach').select('*').order('tanggal', { ascending: false });
        if (dataFc) dbFeeCoach = dataFc;
        
        const { data: dataFm } = await supaJR.from('fee_marketing').select('*').order('tanggal_cair', { ascending: false });
        if (dataFm) dbFeeMarketing = dataFm;

        const { data: dataMurid } = await supaJR.from('murid').select('id_murid, nama_murid, no_wa').order('nama_murid', { ascending: true });
        if (dataMurid) {
            dbMurid = dataMurid;
            const selMurid = document.getElementById('inv-murid');
            if (selMurid) {
                selMurid.innerHTML = '<option value="">-- Pilih Customer / Murid --</option>';
                dataMurid.forEach(m => { selMurid.innerHTML += `<option value="${m.id_murid}">${m.nama_murid}</option>`; });
            }
        }
    } catch (error) { console.error("Error Fetch JR:", error); }

    try {
        const { data: dataF1 } = await supaSCS.from('akunting_f1').select('*').order('tanggal', { ascending: false });
        if (dataF1) f1Transactions = dataF1;
    } catch (error) { console.warn("F1 Belum Aktif."); }

    loadInvoiceManualQueue();
    renderUI();
}

window.editTransaksiJR = function(id) {
    const tx = jrTransactions.find(t => t.id === id);
    if (!tx) return;

    document.getElementById('jr-edit-id').value = tx.id;
    document.getElementById('jr-tgl').value = tx.tanggal || '';
    document.getElementById('jr-jenis').value = tx.jenis || '';
    document.getElementById('jr-ket').value = tx.keterangan || '';
    document.getElementById('jr-nominal').value = tx.jumlah || '';
    
    const btnSubmit = document.getElementById('btn-submit-jr');
    btnSubmit.innerText = "Update Transaksi";
    btnSubmit.classList.replace('w-full', 'w-2/3');
    btnSubmit.classList.replace('bg-blue-600', 'bg-amber-500');
    btnSubmit.classList.replace('hover:bg-blue-700', 'hover:bg-amber-600');
    
    document.getElementById('btn-batal-edit-jr').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.batalEditJR = function() {
    document.getElementById('form-jr-kas').reset();
    document.getElementById('jr-edit-id').value = '';
    
    const btnSubmit = document.getElementById('btn-submit-jr');
    btnSubmit.innerText = "Simpan Transaksi";
    btnSubmit.classList.replace('w-2/3', 'w-full');
    btnSubmit.classList.replace('bg-amber-500', 'bg-blue-600');
    btnSubmit.classList.replace('hover:bg-amber-600', 'hover:bg-blue-700');
    
    document.getElementById('btn-batal-edit-jr').classList.add('hidden');
};

window.hapusTransaksiJR = async function(id) {
    if (!confirm("⚠️ Yakin ingin menghapus transaksi ini?\nData yang dihapus akan merubah perhitungan kas dan tidak bisa dikembalikan!")) return;

    try {
        const { error } = await supaJR.from('akunting').delete().eq('id', id);
        if (error) throw error;
        alert("🗑️ Transaksi berhasil dihapus!");
        fetchSemuaData(); 
    } catch (err) {
        alert("Gagal menghapus data: " + err.message);
    }
};

document.getElementById('form-tutup-buku')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const cfStart = document.getElementById('tutup-cf-start').value;
    const cfEnd = document.getElementById('tutup-cf-end').value;
    const coachStart = document.getElementById('tutup-coach-start').value;
    const coachEnd = document.getElementById('tutup-coach-end').value;
    const coachSelected = document.getElementById('tutup-coach').value;

    const checkDate = (dateStr, startStr, endStr) => {
        if (!dateStr) return true;
        if (!startStr && !endStr) return true;
        const d = new Date(dateStr);
        const s = startStr ? new Date(startStr) : new Date('1900-01-01');
        const e = endStr ? new Date(endStr) : new Date('2100-01-01');
        return d >= s && d <= e;
    };

    if (coachSelected === 'semua') {
        document.getElementById('rep-title').innerText = 'LAPORAN TUTUP BUKU & CASHFLOW';
        document.getElementById('rep-subtitle').innerText = 'PT. Teknologi Prestasi Indonesia';
        document.getElementById('rep-periode-cf').classList.remove('hidden');
    } else {
        document.getElementById('rep-title').innerText = 'SLIP GAJI';
        document.getElementById('rep-subtitle').innerText = 'JR-ACADEMY';
        document.getElementById('rep-periode-cf').classList.add('hidden');
    }

    let namaCetakLengkap = coachSelected;
    let namaTTD = coachSelected;
    
    if (coachSelected === 'semua') {
        namaCetakLengkap = 'REKAP SELURUH PEGAWAI';
        namaTTD = 'Pegawai';
    } else if (dataPegawaiMap[coachSelected]) {
        const dataPgw = dataPegawaiMap[coachSelected];
        namaCetakLengkap = `${dataPgw.nama} | NIK: ${dataPgw.nik}`;
        namaTTD = dataPgw.nama;
    }
    
    document.getElementById('rep-pegawai').innerText = namaCetakLengkap;
    document.getElementById('rep-ttd-nama').innerText = namaTTD;

    let totalMasuk = 0; let totalKeluar = 0;
    if (coachSelected === 'semua') {
        document.getElementById('rep-cashflow-section').style.display = 'block';
        const filteredAkunting = jrTransactions.filter(t => checkDate(t.tanggal, cfStart, cfEnd));
        
        filteredAkunting.forEach(t => {
            const nominal = Number(t.jumlah) || 0;
            const jenisStr = String(t.jenis || '').toLowerCase().trim();
            if (jenisStr.includes('masuk') || jenisStr.includes('pendapatan') || jenisStr === 'spp') totalMasuk += nominal;
            else totalKeluar += nominal;
        });
        document.getElementById('rep-cf-masuk').innerText = formatRp(totalMasuk);
        document.getElementById('rep-cf-keluar').innerText = formatRp(totalKeluar);
        document.getElementById('rep-cf-laba').innerText = formatRp(totalMasuk - totalKeluar);
    } else {
        document.getElementById('rep-cashflow-section').style.display = 'none';
    }

    const filteredFc = dbFeeCoach.filter(t => {
        const matchDate = checkDate(t.tanggal, coachStart, coachEnd);
        const matchCoach = coachSelected === 'semua' || t.nama_coach === coachSelected;
        return matchDate && matchCoach;
    });

    const tbodyFc = document.getElementById('rep-body-coach'); tbodyFc.innerHTML = '';
    let sumFeeCoach = 0;
    filteredFc.forEach(t => {
        const fee = Number(t.total_fee) || 0; sumFeeCoach += fee;
        tbodyFc.innerHTML += `
            <tr class="hover:bg-slate-50">
                <td class="p-3 border-b border-slate-200 text-slate-500 font-mono text-xs">${formatDate(t.tanggal)}</td>
                <td class="p-3 border-b border-slate-200 font-bold text-slate-800">${t.nama_coach || '-'}</td>
                <td class="p-3 border-b border-slate-200">${t.nama_murid || '-'} <span class="text-xs text-slate-400 block">${t.jenis_sesi || ''}</span></td>
                <td class="p-3 border-b border-slate-200 text-center font-bold text-blue-600">${t.total_sesi || 0}</td>
                <td class="p-3 border-b border-slate-200 text-right font-bold text-slate-800">${formatRp(fee)}</td>
            </tr>`;
    });
    if (filteredFc.length === 0) tbodyFc.innerHTML = `<tr><td colspan="5" class="p-4 text-center text-slate-400 italic">Tidak ada data honor mengajar.</td></tr>`;

    const filteredFm = dbFeeMarketing.filter(t => {
        const matchDate = checkDate(t.tanggal_cair, coachStart, coachEnd);
        const matchAdmin = coachSelected === 'semua' || t.admin_id === coachSelected;
        return matchDate && matchAdmin;
    });

    const tbodyFm = document.getElementById('rep-body-marketing'); tbodyFm.innerHTML = '';
    let sumFeeMarketing = 0;
    filteredFm.forEach(t => {
        const fee = Number(t.fee) || 0; sumFeeMarketing += fee;
        tbodyFm.innerHTML += `
            <tr class="hover:bg-slate-50">
                <td class="p-3 border-b border-slate-200 text-slate-500 font-mono text-xs">${formatDate(t.tanggal_cair)}</td>
                <td class="p-3 border-b border-slate-200 font-bold text-slate-800">${t.admin_id || '-'}</td>
                <td class="p-3 border-b border-slate-200 text-slate-600">${t.no_invoice || '-'}</td>
                <td class="p-3 border-b border-slate-200 text-right font-bold text-emerald-600">${formatRp(fee)}</td>
            </tr>`;
    });
    if (filteredFm.length === 0) tbodyFm.innerHTML = `<tr><td colspan="4" class="p-4 text-center text-slate-400 italic">Tidak ada komisi marketing.</td></tr>`;

    const getText = (s, e) => {
        if(s && e) return `${formatDate(s)} s/d ${formatDate(e)}`;
        if(s && !e) return `Sejak ${formatDate(s)}`;
        if(!s && e) return `Sampai ${formatDate(e)}`;
        return 'Semua Waktu';
    };
    
    document.getElementById('rep-periode-cf').innerText = `Arus Kas: ${getText(cfStart, cfEnd)}`;
    document.getElementById('rep-periode-coach').innerText = `Gaji/Fee: ${getText(coachStart, coachEnd)}`;
    
    document.getElementById('rep-thp').innerText = formatRp(sumFeeCoach + sumFeeMarketing);

    document.getElementById('page-dashboard').classList.remove('block');
    document.getElementById('page-dashboard').classList.add('hidden');
    document.getElementById('page-report').classList.remove('hidden');
    document.getElementById('page-report').classList.add('block');
});

document.getElementById('form-jr-kas')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    const btnSubmit = document.getElementById('btn-submit-jr');
    const editId = document.getElementById('jr-edit-id').value;
    
    btnSubmit.innerText = editId ? "Mengupdate Data..." : "Mengupload & Menyimpan...";
    btnSubmit.disabled = true;

    const tanggal = document.getElementById('jr-tgl').value;
    const jenis = document.getElementById('jr-jenis').value; 
    const keterangan = document.getElementById('jr-ket').value;
    const jumlah = parseFloat(document.getElementById('jr-nominal').value);

    const fileInput = document.getElementById('jr-dokumen');
    let dokumen_url = null;
    let uploadSuccess = true;

    if (fileInput && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const fileExt = file.name.split('.').pop();
        const fileName = `berkas_${Date.now()}.${fileExt}`;
        
        const { error: uploadError } = await supaJR.storage
            .from('berkas_akunting')
            .upload(fileName, file, { cacheControl: '3600', upsert: false });
            
        if (uploadError) {
            alert("Gagal upload dokumen: " + uploadError.message);
            uploadSuccess = false;
        } else {
            const { data: publicUrlData } = supaJR.storage.from('berkas_akunting').getPublicUrl(fileName);
            dokumen_url = publicUrlData.publicUrl;
        }
    }

    if (!uploadSuccess) {
        btnSubmit.innerText = editId ? "Update Transaksi" : "Simpan Transaksi";
        btnSubmit.disabled = false;
        return;
    }

    const payload = { tanggal, jenis, keterangan, jumlah };
    if (dokumen_url) payload.dokumen_url = dokumen_url; 

    try {
        if (editId) {
            const { error } = await supaJR.from('akunting').update(payload).eq('id', editId);
            if (error) throw error;
            alert("✅ Transaksi berhasil diupdate!");
            window.batalEditJR(); 
        } else {
            const { error } = await supaJR.from('akunting').insert([payload]);
            if (error) throw error;
            this.reset();
        }
        await fetchSemuaData(); 
    } catch (err) {
        alert("Gagal menyimpan data: " + err.message);
    } finally {
        btnSubmit.disabled = false;
        if(!editId) btnSubmit.innerText = "Simpan Transaksi";
    }
});

document.getElementById('form-f1-kas')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    const btnSubmit = document.getElementById('btn-submit-f1');
    btnSubmit.innerText = "Menyimpan...";
    btnSubmit.disabled = true;

    const tanggal = document.getElementById('f1-tgl').value;
    const jenis = document.getElementById('f1-jenis').value;
    const keterangan = document.getElementById('f1-ket').value;
    const jumlah = parseFloat(document.getElementById('f1-nominal').value);

    const { error } = await supaSCS.from('akunting_f1').insert([{ tanggal, jenis, keterangan, jumlah }]);
    
    if (error) alert("Gagal Simpan F1: " + error.message);
    else { this.reset(); await fetchSemuaData(); }

    btnSubmit.innerText = "Simpan Transaksi";
    btnSubmit.disabled = false;
});

// ==========================================
// 🚀 INVOICE & ANTREAN MANUAL
// ==========================================
window.loadInvoiceManualQueue = async function() {
    const container = document.getElementById('queue-invoice-list');
    if(!container) return;
    
    container.innerHTML = '<p class="text-center text-sm text-slate-400 italic py-4">🔄 Menarik data antrean...</p>';

    try {
        const { data, error } = await supaJR.from('invoices')
            .select('*')
            .eq('status', 'Unpaid')
            .order('id', { ascending: false });

        if (error) throw error;

        if (!data || data.length === 0) {
            container.innerHTML = '<div class="bg-emerald-50 text-emerald-600 p-4 rounded-xl text-center text-sm font-bold border border-emerald-200">✨ Bersih! Tidak ada tagihan yang tertunda.</div>';
            return;
        }

        // 🚀 FIX: Simpan ke Global Array biar bisa dipanggil fungsi Cetak Ulang
        pendingInvoices = data;

        let html = '';
        data.forEach(inv => {
            let totalVal = inv.total || 0;
            
            html += `
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm transition hover:shadow-md hover:border-slate-300">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <strong class="text-sky-700 text-sm block">${inv.no_invoice}</strong>
                        <span class="text-xs font-black text-slate-800">👤 ${inv.nama_murid || 'Tanpa Nama'}</span>
                        <p class="text-[10px] text-slate-500 font-bold mt-1">📦 ${inv.paket || '-'}</p>
                    </div>
                    <div class="text-right">
                        <span class="bg-amber-100 text-amber-700 font-black text-sm px-2 py-1 rounded block mb-2">Rp ${totalVal.toLocaleString('id-ID')}</span>
                        <!-- 🚀 FITUR CETAK ULANG DARI ANTREAN -->
                        <button onclick="window.cetakUlangInvoice(${inv.id})" class="text-[10px] bg-slate-200 hover:bg-slate-300 text-slate-700 px-2 py-1.5 rounded font-bold transition shadow-sm border border-slate-300">🖨️ Cetak Ulang PDF</button>
                    </div>
                </div>
                
                <div class="flex gap-2 mt-3 pt-3 border-t border-slate-200">
                    <button onclick="lunasiInvoicePembukuan(${inv.id}, '${inv.no_invoice}', '${inv.nama_murid}', ${totalVal})" class="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-lg text-xs transition shadow-sm">
                        ✅ Tandai Lunas & Masuk ke Kas
                    </button>
                    <button onclick="window.hapusInvoicePembukuan(${inv.id})" class="bg-red-500 hover:bg-red-600 text-white font-bold px-3 py-2.5 rounded-lg text-xs transition shadow-sm" title="Hapus Invoice">
                        🗑️ Hapus
                    </button>
                </div>
            </div>`;
        });
        
        container.innerHTML = html;
    } catch(e) {
        console.error("Gagal memuat antrean:", e);
        container.innerHTML = '<p class="text-center text-xs text-red-500 py-2">Gagal memuat antrean.</p>';
    }
};

// 🚀 FUNGSI CETAK ULANG INVOICE (TANPA SAVE KE DB LAGI)
window.cetakUlangInvoice = function(idInvoice) {
    const inv = pendingInvoices.find(i => i.id === idInvoice);
    if(!inv) return alert('Data invoice tidak ditemukan di memori.');

    const dataMuridAsli = dbMurid.find(m => m.id_murid == inv.murid_id);
    const wa = dataMuridAsli ? dataMuridAsli.no_wa : '';
    
    document.getElementById('print-inv-no').innerText = inv.no_invoice;
    document.getElementById('print-inv-kepada').innerText = inv.nama_murid;
    document.getElementById('print-inv-wa').innerText = wa ? `WA: ${wa}` : '-';
    
    const tglTerbit = new Date(inv.tanggal_terbit);
    document.getElementById('print-inv-tgl').innerText = tglTerbit.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('print-inv-desk').innerText = inv.paket;
    
    const formatRupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
    
    document.getElementById('print-inv-nom').innerText = formatRupiah(inv.biaya);
    document.getElementById('print-inv-total').innerText = formatRupiah(inv.total);

    const rowDiskon = document.getElementById('print-inv-row-diskon');
    if (inv.diskon > 0) {
        rowDiskon.classList.remove('hidden');
        document.getElementById('print-inv-diskon').innerText = `- ${formatRupiah(inv.diskon)}`;
    } else {
        rowDiskon.classList.add('hidden');
    }

    document.getElementById('page-dashboard').classList.add('hidden');
    document.getElementById('page-dashboard').classList.remove('block');
    document.getElementById('page-invoice-print').classList.remove('hidden');
    document.getElementById('page-invoice-print').classList.add('block');
};

window.hapusInvoicePembukuan = async function(idInvoice) {
    const inv = pendingInvoices.find(i => i.id === idInvoice);
    const label = inv ? `${inv.no_invoice} (${inv.nama_murid})` : `#${idInvoice}`;
    if (!confirm(`🗑️ Yakin ingin menghapus invoice ${label}?\nData invoice akan dihapus permanen dari database!`)) return;

    try {
        const { error } = await supaJR.from('invoices').delete().eq('id', idInvoice);
        if (error) throw error;

        alert("🗑️ Invoice berhasil dihapus!");
        loadInvoiceManualQueue();
    } catch (e) {
        alert("Gagal menghapus invoice: " + e.message);
        console.error(e);
    }
};

window.lunasiInvoicePembukuan = async function(idInvoice, noInvoice, namaSiswa, total) {
    if (!confirm(`✅ Tandai Lunas ${noInvoice} (${namaSiswa})?\nUang sebesar Rp ${total.toLocaleString('id-ID')} akan OTOMATIS masuk ke pembukuan Kas (Pemasukan).`)) return;

    try {
        const { error: errInv } = await supaJR.from('invoices').update({ status: 'Paid' }).eq('id', idInvoice);
        if (errInv) throw errInv;

        const now = new Date();
        const tglHariIni = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
        
        const { error: errKas } = await supaJR.from('akunting').insert([{
            tanggal: tglHariIni,
            keterangan: `Pembayaran ${noInvoice} - ${namaSiswa}`,
            jenis: 'Pemasukan SPP', 
            jumlah: parseInt(total)
        }]);
        if (errKas) throw errKas;

        alert("🎉 Mantap! Invoice Lunas & Arus Kas otomatis bertambah!");
        
        loadInvoiceManualQueue();
        fetchSemuaData(); 

    } catch(e) {
        alert("Gagal memproses pembayaran: " + e.message);
        console.error(e);
    }
};

document.getElementById('form-invoice-manual')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-submit-inv');
    btn.innerText = "Mengamankan Data..."; btn.disabled = true;

    const tglTerbit = document.getElementById('inv-tgl').value;
    const invDateObj = new Date(tglTerbit);
    const bulan = String(invDateObj.getMonth() + 1).padStart(2, '0');
    const tahun = invDateObj.getFullYear();

    const muridId = document.getElementById('inv-murid').value;
    const elSelect = document.getElementById('inv-murid');
    const namaMurid = elSelect.options[elSelect.selectedIndex].text;
    
    const deskripsi = document.getElementById('inv-deskripsi').value;
    const nominal = parseFloat(document.getElementById('inv-nominal').value) || 0;
    const diskon = parseFloat(document.getElementById('inv-diskon').value) || 0;
    const totalBersih = nominal - diskon;

    const dataMuridAsli = dbMurid.find(m => m.id_murid == muridId);
    const wa = dataMuridAsli ? dataMuridAsli.no_wa : '';
    
    let noInv = `INV-0001-${bulan}-${tahun}`;

    try {
        const { data, error } = await supaJR.from('invoices')
            .select('no_invoice')
            .like('no_invoice', `INV-%-${bulan}-${tahun}`)
            .order('id', { ascending: false })
            .limit(1);

        if (data && data.length > 0 && data[0].no_invoice) {
            const parts = data[0].no_invoice.split('-');
            if (parts.length === 4) {
                const urut = parseInt(parts[1]) + 1;
                noInv = `INV-${String(urut).padStart(4, '0')}-${bulan}-${tahun}`;
            }
        }

        const payloadInvoice = {
            no_invoice: noInv,
            murid_id: parseInt(muridId),
            nama_murid: namaMurid,
            paket: deskripsi,
            biaya: nominal,
            diskon: diskon,
            total: totalBersih,
            status: 'Unpaid',
            admin_id: sessionStorage.getItem('pitching_name') || 'Super Admin',
            tanggal_terbit: tglTerbit
        };

        const { error: insertError } = await supaJR.from('invoices').insert([payloadInvoice]);

        if (insertError) throw insertError;

        document.getElementById('print-inv-no').innerText = `${noInv}`;
        document.getElementById('print-inv-kepada').innerText = namaMurid;
        document.getElementById('print-inv-wa').innerText = wa ? `WA: ${wa}` : '-';
        document.getElementById('print-inv-tgl').innerText = invDateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        document.getElementById('print-inv-desk').innerText = deskripsi;
        
        const formatRupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
        
        document.getElementById('print-inv-nom').innerText = formatRupiah(nominal);
        document.getElementById('print-inv-total').innerText = formatRupiah(totalBersih);

        const rowDiskon = document.getElementById('print-inv-row-diskon');
        if (diskon > 0) {
            rowDiskon.classList.remove('hidden');
            document.getElementById('print-inv-diskon').innerText = `- ${formatRupiah(diskon)}`;
        } else {
            rowDiskon.classList.add('hidden');
        }

        document.getElementById('page-dashboard').classList.add('hidden');
        document.getElementById('page-dashboard').classList.remove('block');
        document.getElementById('page-invoice-print').classList.remove('hidden');
        document.getElementById('page-invoice-print').classList.add('block');

        this.reset();
        document.getElementById('inv-diskon').value = 0; 
        loadInvoiceManualQueue();
    } catch(err) {
        console.error("Gagal buat invoice:", err);
        alert("Gagal memproses Invoice: " + err.message);
    } finally {
        btn.innerText = "Simpan & Cetak PDF 🖨️"; btn.disabled = false;
    }
});

// INIT JALANKAN PROGRAM DENGAN LOGIKA VIP GATEKEEPER
document.addEventListener('DOMContentLoaded', () => {
    const currentSession = sessionStorage.getItem('pitching_name');

    if (!currentSession || !AUTHORIZED_ADMINS.includes(currentSession.toUpperCase())) {
        const isInvestorAdmin = confirm("Masuk investor atau admin? \n(Klik OK untuk Y, Cancel untuk N)");
        
        if (!isInvestorAdmin) {
            return window.location.replace('/openinvest.html');
        }
        
        const namaInput = prompt("Silakan tulis nama Anda:");
        
        if (!namaInput || namaInput.trim() === '') {
            return window.location.replace('/openinvest.html');
        }
        
        const upperName = namaInput.trim().toUpperCase();

        if (AUTHORIZED_ADMINS.includes(upperName)) {
            sessionStorage.setItem('pitching_name', upperName);
            sessionStorage.setItem('pitching_role', 'Super Admin');
            alert(`Selamat datang Super Admin ${upperName}! Akses Database Terbuka.`);
        } else {
            alert("Akses Ditolak! Hubungi Vanessa 083146851999 untuk mendapat key akses halaman ini.");
            return window.location.replace('/openinvest.html');
        }
    }

    const today = new Date().toISOString().split('T')[0];
    const invTglInput = document.getElementById('inv-tgl');
    if(invTglInput) invTglInput.value = today;

    fetchSemuaData();
});
