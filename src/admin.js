import { supabaseClient } from './supabase.js';

// Variabel Global untuk Pagination Club
let currentClubPage = 1;
const clubsPerPage = 10;
let filteredClubsAdmin = [];

// Variabel Global untuk Pagination Atlet Tanpa Klub
let currentUnboundPage = 1;
const unboundPerPage = 10;
let filteredUnboundAthletes = [];

// Variabel Global untuk Pagination Events (God Mode)
let currentEventsGodPage = 1;
const eventsGodPerPage = 10;
let filteredEventsGod = [];

// State Modal God Mode Club
let activeGodClub = null;
let activeGodClubAthletes = [];

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', async () => {
    // ==========================================
    // 🪤 1. THE AZTEC SECRET (JEBAKAN BATMAN)
    // ==========================================
    if (sessionStorage.getItem('aztec_key') !== 'buka_sesame') {
        tendangUser();
        return;
    }

    // ==========================================
    // 🛡️ 2. TRUE SERVER-SIDE AUTH VERIFICATION
    // ==========================================
    const { data: { user }, error } = await supabaseClient.auth.getUser();

    if (error || !user) {
        window.location.replace('/auth.html');
        return;
    }

    // Daftar email dewa (Super Admin)
    const allowedAdmins = [
        'radityaraja@gmail.com',
        'fajar@f1swimming.com',
        'jagorenangakademi@gmail.com',
        'indra@f1swimming.com',
        'donybaktiar.me@gmail.com'
    ];

    // Kalau email user tidak ada di dalam daftar dewa, tendang!
    if (!allowedAdmins.includes(user.email)) {
        tendangUserAsing(user.email);
        return;
    }

    document.getElementById('btnAdminLogout').addEventListener('click', async () => {
        await supabaseClient.auth.signOut();
        window.location.replace('/auth.html');
    });

    loadAdminData();

    // ==========================================
    // 🔍 3. EVENT LISTENER SEARCH & PAGINATION CLUB
    // ==========================================
    const searchClubInput = document.getElementById('searchClub');
    if (searchClubInput) {
        searchClubInput.addEventListener('input', (e) => {
            const keyword = e.target.value.toLowerCase();
            if (!window.allClubsAdmin) return;
            
            filteredClubsAdmin = window.allClubsAdmin.filter(c => 
                (c.club_name && c.club_name.toLowerCase().includes(keyword)) ||
                (c.coach_name && c.coach_name.toLowerCase().includes(keyword)) ||
                (c.kota_asal && c.kota_asal.toLowerCase().includes(keyword)) ||
                (c.provinsi && c.provinsi.toLowerCase().includes(keyword))
            );
            
            currentClubPage = 1;
            renderClubs(filteredClubsAdmin);
        });
    }

    const btnPrev = document.getElementById('btnPrevClub');
    const btnNext = document.getElementById('btnNextClub');
    
    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            if (currentClubPage > 1) {
                currentClubPage--;
                renderClubs(filteredClubsAdmin);
            }
        });
    }
    
    if (btnNext) {
        btnNext.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredClubsAdmin.length / clubsPerPage);
            if (currentClubPage < totalPages) {
                currentClubPage++;
                renderClubs(filteredClubsAdmin);
            }
        });
    }

    // ==========================================
    // 🔗 4. EVENT LISTENER SEARCH & PAGINATION UNBOUND ATHLETES
    // ==========================================
    const searchUnboundInput = document.getElementById('searchUnboundAthlete');
    if (searchUnboundInput) {
        searchUnboundInput.addEventListener('input', (e) => {
            const keyword = e.target.value.toLowerCase();
            if (!window.allUnboundAthletes) return;

            filteredUnboundAthletes = window.allUnboundAthletes.filter(a =>
                (a.full_name && a.full_name.toLowerCase().includes(keyword)) ||
                (a.f1_id && a.f1_id.toLowerCase().includes(keyword))
            );

            currentUnboundPage = 1;
            renderUnboundAthletes(filteredUnboundAthletes);
        });
    }

    const btnPrevUnbound = document.getElementById('btnPrevUnbound');
    const btnNextUnbound = document.getElementById('btnNextUnbound');

    if (btnPrevUnbound) {
        btnPrevUnbound.addEventListener('click', () => {
            if (currentUnboundPage > 1) {
                currentUnboundPage--;
                renderUnboundAthletes(filteredUnboundAthletes);
            }
        });
    }

    if (btnNextUnbound) {
        btnNextUnbound.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredUnboundAthletes.length / unboundPerPage);
            if (currentUnboundPage < totalPages) {
                currentUnboundPage++;
                renderUnboundAthletes(filteredUnboundAthletes);
            }
        });
    }

    // ==========================================
    // 🏆 5. EVENT LISTENER SEARCH & PAGINATION ALL EVENTS (GOD MODE)
    // ==========================================
    const searchEventGodInput = document.getElementById('searchEventGod');
    if (searchEventGodInput) {
        searchEventGodInput.addEventListener('input', (e) => {
            const kw = e.target.value.toLowerCase();
            if (!window.allEventsGod) return;
            filteredEventsGod = window.allEventsGod.filter(ev =>
                (ev.event_name && ev.event_name.toLowerCase().includes(kw)) ||
                (ev.subdomain && ev.subdomain.toLowerCase().includes(kw)) ||
                (ev.kota && ev.kota.toLowerCase().includes(kw))
            );
            currentEventsGodPage = 1;
            renderEventsGod(filteredEventsGod);
        });
    }

    const btnPrevEv = document.getElementById('btnPrevEventsGod');
    const btnNextEv = document.getElementById('btnNextEventsGod');
    if (btnPrevEv) {
        btnPrevEv.addEventListener('click', () => {
            if (currentEventsGodPage > 1) {
                currentEventsGodPage--;
                renderEventsGod(filteredEventsGod);
            }
        });
    }
    if (btnNextEv) {
        btnNextEv.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredEventsGod.length / eventsGodPerPage);
            if (currentEventsGodPage < totalPages) {
                currentEventsGodPage++;
                renderEventsGod(filteredEventsGod);
            }
        });
    }

    // ==========================================
    // ⚡ 6. EVENT LISTENER MODAL GOD MODE CLUB
    // ==========================================
    const btnCloseModal = document.getElementById('btnCloseGodClubModal');
    const modalGodClub = document.getElementById('modalGodClub');
    if (btnCloseModal && modalGodClub) {
        btnCloseModal.addEventListener('click', () => {
            modalGodClub.classList.add('hidden');
            activeGodClub = null;
        });
    }

    const btnOpenDashModal = document.getElementById('btnGodOpenDashboardFromModal');
    if (btnOpenDashModal) {
        btnOpenDashModal.addEventListener('click', () => {
            if (activeGodClub) window.openClubDashboardGodMode(activeGodClub.id);
        });
    }

    const btnToggleTier = document.getElementById('btnGodToggleClubTier');
    if (btnToggleTier) {
        btnToggleTier.addEventListener('click', async () => {
            if (!activeGodClub) return;
            const currentIsPro = activeGodClub.event_tier === 'PRO';
            const nextTier = currentIsPro ? 'BASIC' : 'PRO';
            if (!confirm(`Ubah kasta klub "${activeGodClub.club_name}" menjadi ${nextTier}?`)) return;

            try {
                const { error } = await supabaseClient
                    .from('clubs')
                    .update({ event_tier: nextTier })
                    .eq('id', activeGodClub.id);
                if (error) throw error;

                activeGodClub.event_tier = nextTier;
                updateGodModalTierButton();
                await loadAdminData();
                alert(`✅ Kasta klub berhasil diubah menjadi ${nextTier}!`);
            } catch (err) {
                alert("Gagal ubah tier klub: " + err.message);
            }
        });
    }

    const btnSaveClubInfo = document.getElementById('btnGodSaveClubInfo');
    if (btnSaveClubInfo) {
        btnSaveClubInfo.addEventListener('click', async () => {
            if (!activeGodClub) return;
            const payload = {
                club_name: document.getElementById('godEditClubName').value.trim(),
                short_name: document.getElementById('godEditShortName').value.trim(),
                coach_name: document.getElementById('godEditCoachName').value.trim(),
                contact_wa: document.getElementById('godEditContactWa').value.trim(),
                kota_asal: document.getElementById('godEditKota').value.trim(),
                provinsi: document.getElementById('godEditProvinsi').value.trim()
            };
            if (!payload.club_name) return alert("Nama klub wajib diisi!");

            btnSaveClubInfo.disabled = true;
            btnSaveClubInfo.innerText = "⏳ Menyimpan...";
            try {
                const { error } = await supabaseClient
                    .from('clubs')
                    .update(payload)
                    .eq('id', activeGodClub.id);
                if (error) throw error;

                Object.assign(activeGodClub, payload);
                document.getElementById('godModalClubTitle').innerText = payload.club_name;
                await loadAdminData();
                alert("✅ Profil klub berhasil diperbarui!");
            } catch (err) {
                alert("Gagal menyimpan profil klub: " + err.message);
            } finally {
                btnSaveClubInfo.disabled = false;
                btnSaveClubInfo.innerText = "💾 Simpan Perubahan Klub";
            }
        });
    }

    const inputSearchClubAthlete = document.getElementById('godSearchClubAthlete');
    if (inputSearchClubAthlete) {
        inputSearchClubAthlete.addEventListener('input', (e) => {
            const kw = e.target.value.toLowerCase();
            const filtered = activeGodClubAthletes.filter(a =>
                (a.full_name && a.full_name.toLowerCase().includes(kw)) ||
                (a.f1_id && a.f1_id.toLowerCase().includes(kw))
            );
            renderGodClubAthletes(filtered);
        });
    }
});

function tendangUserAsing(email) {
    document.body.innerHTML = `
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:6rem;margin-bottom:20px;">🛑</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;margin-bottom:10px;">Akses Ditolak!</h1>
            <p style="color:#94a3b8;">Sistem mendeteksi email Anda (${email}) tidak terotorisasi.</p>
        </div>`;
    setTimeout(() => window.location.replace('/dashboard.html'), 3000);
}

function tendangUser() {
    document.body.innerHTML = `
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:6rem;margin-bottom:20px;">🗿</span>
            <h1 style="font-size:3rem;font-weight:900;text-transform:uppercase;">Boss Pintunya ga disini 🤣</h1>
        </div>`;
    setTimeout(() => window.location.replace('/dashboard.html'), 2500);
}

async function loadAdminData() {
    try {
        // --- 0. TARIK DATA TRANSAKSI UPGRADE PRO ---
        await loadUpgradeRequests();

        // --- A. TARIK DATA ANTREAN VERIFIKASI AWAL ---
        const { data: queues, error: errQ } = await supabaseClient
            .from('athletes')
            .select('*, clubs(club_name)')
            .eq('is_verified', false)
            .not('foto_url', 'is', null)
            .not('akta_url', 'is', null);
        if (errQ) throw errQ;
        renderQueues(queues);

        // --- B. TARIK DATA EDIT REQUESTS ---
        const { data: edits, error: errEdits } = await supabaseClient
            .from('f1_edit_requests')
            .select('*, athletes (full_name, dob, gender, clubs(club_name))')
            .eq('status', 'PENDING')
            .order('created_at', { ascending: false });
        if (errEdits) throw errEdits;
        renderEditQueues(edits);

        // --- C. TARIK DATA FULL CLUB MANAGER ---
        const { data: clubs, error: errC } = await supabaseClient
            .from('clubs')
            .select('*') 
            .order('id', { ascending: false });
        if (errC) throw errC;

        const clubsWithCount = await Promise.all(clubs.map(async (club) => {
            const { count, error: countErr } = await supabaseClient
                .from('athletes')
                .select('*', { count: 'exact', head: true })
                .eq('club_id', club.id);
            
            return { 
                ...club, 
                athlete_count: countErr ? 0 : (count || 0) 
            };
        }));

        window.allClubsAdmin = clubsWithCount || [];
        filteredClubsAdmin = [...window.allClubsAdmin];
        currentClubPage = 1;
        renderClubs(filteredClubsAdmin);

        // --- D. TARIK DATA ATLET BELUM TERIKAT CLUB ---
        const { data: unbound, error: errUnbound } = await supabaseClient
            .from('athletes')
            .select('*')
            .is('club_id', null)
            .order('full_name', { ascending: true });
        if (errUnbound) throw errUnbound;

        window.allUnboundAthletes = unbound || [];
        filteredUnboundAthletes = [...window.allUnboundAthletes];
        currentUnboundPage = 1;
        renderUnboundAthletes(filteredUnboundAthletes);

        // --- E. TARIK DATA ALL EVENTS (GOD MODE) ---
        const { data: allEvents, error: errEvents } = await supabaseClient
            .from('events')
            .select('*')
            .order('id', { ascending: false });
        if (!errEvents) {
            window.allEventsGod = allEvents || [];
            filteredEventsGod = [...window.allEventsGod];
            renderEventsGod(filteredEventsGod);
        }

    } catch (error) {
        console.error("Gagal memuat admin:", error);
    }
}

// Render Antrian Transaksi Upgrade PRO
async function loadUpgradeRequests() {
    const tbody = document.getElementById('upgradeQueueTableBody');
    try {
        const { data: upgrades, error } = await supabaseClient
            .from('event_transactions')
            .select('*, events(event_name)')
            .eq('status', 'PENDING')
            .order('created_at', { ascending: false });
        
        if (error) throw error;

        document.getElementById('badgeUpgradeQueue').innerText = `${upgrades ? upgrades.length : 0} Pending`;

        if (!upgrades || upgrades.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4" class="p-8 text-center text-slate-500 font-bold">Tidak ada pengajuan bayar PRO baru. Server aman! ☕</td></tr>`;
            return;
        }

        let html = '';
        upgrades.forEach(u => {
            const eventName = u.events?.event_name || 'Event ID: ' + u.event_id;
            const formattedNominal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(u.nominal);
            
            html += `
                <tr class="hover:bg-slate-800 transition-colors">
                    <td class="p-4">
                        <p class="font-extrabold text-white text-base">${eventName}</p>
                        <p class="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Trans ID: #${u.id} • ${u.jenis_transaksi}</p>
                    </td>
                    <td class="p-4">
                        <span class="text-sm font-black text-amber-400 bg-amber-900/30 px-3 py-1.5 rounded-lg border border-amber-700/50 shadow-inner">${formattedNominal}</span>
                    </td>
                    <td class="p-4">
                        <a href="${u.bukti_url}" target="_blank" class="px-4 py-2 bg-blue-900/50 text-blue-400 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition border border-blue-800 inline-flex items-center gap-2">
                            <span>📄</span> Cek Struk
                        </a>
                    </td>
                    <td class="p-4 text-center space-x-2">
                        <button onclick="rejectUpgrade(${u.id})" class="px-4 py-2 bg-slate-700 hover:bg-red-600 text-white font-bold rounded-lg text-xs shadow-lg transition">TOLAK</button>
                        <button onclick="approveUpgrade(${u.id}, ${u.event_id}, '${eventName}')" class="px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-black rounded-lg text-xs shadow-[0_0_15px_rgba(16,185,129,0.3)] transition transform hover:scale-105">✅ AKTIFKAN PRO</button>
                    </td>
                </tr>
            `;
        });
        tbody.innerHTML = html;
    } catch (err) {
        console.error("Gagal load upgrade requests:", err);
        tbody.innerHTML = `<tr><td colspan="4" class="p-8 text-center text-red-500 font-bold">Error memuat transaksi: ${err.message}</td></tr>`;
    }
}

// Logic Dewa Setuju Upgrade (HANYA UPDATE event_tier)
window.approveUpgrade = async (trans_id, event_id, event_name) => {
    if (!confirm(`Yakin ingin ACC pembayaran dan mengaktifkan kasta PRO/EMAS untuk event:\n\n👉 ${event_name}\n\nPastikan uang sudah masuk mutasi BCA!`)) return;
    
    try {
        const { data: upEv, error: errEvent } = await supabaseClient
            .from('events')
            .update({ event_tier: 'PRO' })
            .eq('id', Number(event_id))
            .select('id, event_tier');
        if (errEvent) throw errEvent;
        if (!upEv || upEv.length === 0) {
            throw new Error('0 baris terubah di tabel events saat ACC PRO. Cek RLS policy UPDATE tabel events di Supabase.');
        }

        const { data: upTrans, error: errTrans } = await supabaseClient
            .from('event_transactions')
            .update({ status: 'APPROVED' })
            .eq('id', Number(trans_id))
            .select('id, status');
        if (errTrans) throw errTrans;
        if (!upTrans || upTrans.length === 0) {
            throw new Error('Event sudah PRO, tetapi status event_transactions tidak berubah (0 baris). Cek RLS policy event_transactions.');
        }

        alert(`✅ BOOM! Transaksi sukses di-ACC.\nEvent "${event_name}" resmi menjadi PRO/EMAS!`);
        loadAdminData();
    } catch (err) {
        alert("Gagal menyetujui: " + err.message);
    }
};

// Logic Dewa Tolak Upgrade
window.rejectUpgrade = async (trans_id) => {
    if (!confirm(`Yakin ingin MENOLAK bukti bayar ini? Transaksi akan dibatalkan.`)) return;
    try {
        const { error } = await supabaseClient
            .from('event_transactions')
            .update({ status: 'REJECTED' })
            .eq('id', trans_id);
        if (error) throw error;
        
        loadAdminData();
    } catch (err) {
        alert("Gagal menolak transaksi: " + err.message);
    }
};

// Render Antrian Awal
function renderQueues(queues) {
    const tbody = document.getElementById('queueTableBody');
    document.getElementById('badgeQueue').innerText = `${queues ? queues.length : 0} Pending`;

    if (!queues || queues.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="p-8 text-center text-slate-500 font-bold">Tidak ada antrian verifikasi awal.</td></tr>`;
        return;
    }

    let html = '';
    queues.forEach(q => {
        const clubDisplay = q.clubs?.club_name 
            ? `<span class="text-slate-300 font-medium">${q.clubs.club_name}</span>`
            : `<span class="px-2 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/40 rounded text-[10px] font-bold">⚠️ Tanpa Klub</span>`;
        html += `
            <tr class="hover:bg-slate-800 transition-colors">
                <td class="p-4">
                    <p class="font-extrabold text-white">${q.full_name}</p>
                    <p class="text-xs font-mono text-emerald-400 mt-0.5">${q.f1_id}</p>
                </td>
                <td class="p-4">${clubDisplay}</td>
                <td class="p-4">
                    <div class="flex gap-2">
                        <a href="${q.foto_url}" target="_blank" class="px-2 py-1 bg-blue-900/50 text-blue-400 rounded text-[10px] font-bold hover:bg-blue-900 transition border border-blue-800">📸 Lihat Foto</a>
                        <a href="${q.akta_url}" target="_blank" class="px-2 py-1 bg-purple-900/50 text-purple-400 rounded text-[10px] font-bold hover:bg-purple-900 transition border border-purple-800">📄 Lihat Akta</a>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <button onclick="approveAthlete('${q.f1_id}')" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shadow-lg transition transform hover:scale-105">✅ APPROVE</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

// Render Edit Requests
function renderEditQueues(edits) {
    const tbody = document.getElementById('editQueueTableBody');
    document.getElementById('badgeEditQueue').innerText = `${edits ? edits.length : 0} Pending`;

    if (!edits || edits.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-slate-500 font-bold">Tidak ada usulan perubahan data. Server aman! ☕</td></tr>`;
        return;
    }

    let html = '';
    edits.forEach(e => {
        const oldData = e.athletes || {}; 
        const clubName = oldData?.clubs?.club_name || 'Tanpa Klub';
        
        html += `
            <tr class="hover:bg-slate-800 transition-colors">
                <td class="p-4">
                    <p class="font-mono font-bold text-amber-400">${e.f1_id}</p>
                    <p class="text-[10px] text-slate-500 mt-1">${clubName}</p>
                </td>
                <td class="p-4 bg-red-950/20 border-r border-slate-700">
                    <p class="text-sm font-bold text-slate-300 line-through">${oldData.full_name || 'N/A'}</p>
                    <p class="text-xs text-slate-500 mt-0.5">${oldData.gender || 'N/A'} • ${oldData.dob || 'N/A'}</p>
                </td>
                <td class="p-4 bg-emerald-950/20">
                    <p class="text-sm font-extrabold text-emerald-400">${e.new_name}</p>
                    <p class="text-xs text-emerald-600 mt-0.5">${e.new_gender} • ${e.new_dob}</p>
                </td>
                <td class="p-4">
                    <a href="${e.new_akta_url}" target="_blank" class="px-3 py-1.5 bg-purple-900/50 text-purple-400 rounded text-[10px] font-bold hover:bg-purple-900 transition border border-purple-800 inline-block">📄 Cek Akta</a>
                </td>
                <td class="p-4 text-center space-x-2">
                    <button onclick="rejectEdit(${e.id})" class="px-3 py-1.5 bg-slate-700 hover:bg-red-600 text-white font-bold rounded-lg text-xs shadow-lg transition">TOLAK</button>
                    <button onclick="approveEdit(${e.id}, '${e.f1_id}', '${e.new_name}', '${e.new_dob}', '${e.new_gender}', '${e.new_foto_url}', '${e.new_akta_url}')" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shadow-lg transition transform hover:scale-105">✅ ACC</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

// Render Atlet Belum Terikat Club
function renderUnboundAthletes(athletesArray) {
    const tbody = document.getElementById('unboundAthleteTableBody');
    const badge = document.getElementById('badgeUnboundQueue');
    const infoCount = document.getElementById('unboundCountInfo');
    const btnPrev = document.getElementById('btnPrevUnbound');
    const btnNext = document.getElementById('btnNextUnbound');
    const pageInfo = document.getElementById('pageInfoUnbound');

    const totalAllUnbound = window.allUnboundAthletes ? window.allUnboundAthletes.length : 0;
    if (badge) badge.innerText = `${totalAllUnbound} Atlet`;

    if (!athletesArray || athletesArray.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-slate-500 font-bold">Semua atlet sudah terikat ke club! 🎉</td></tr>`;
        if (infoCount) infoCount.innerText = "Menampilkan 0 atlet tanpa klub.";
        if (btnPrev) btnPrev.disabled = true;
        if (btnNext) btnNext.disabled = true;
        if (pageInfo) pageInfo.innerText = "Page 1 of 1";
        return;
    }

    const totalPages = Math.ceil(athletesArray.length / unboundPerPage);
    if (currentUnboundPage > totalPages) currentUnboundPage = totalPages;
    if (currentUnboundPage < 1) currentUnboundPage = 1;

    const startIndex = (currentUnboundPage - 1) * unboundPerPage;
    const endIndex = startIndex + unboundPerPage;
    const displayAthletes = athletesArray.slice(startIndex, endIndex);

    // Urutkan daftar klub A-Z untuk dropdown agar mudah dicari
    const sortedClubs = [...(window.allClubsAdmin || [])].sort((a, b) =>
        (a.club_name || '').localeCompare(b.club_name || '')
    );

    const clubOptionsHtml = sortedClubs.map(c => {
        const kotaTag = c.kota_asal ? ` (${c.kota_asal})` : '';
        return `<option value="${c.id}">${c.club_name}${kotaTag}</option>`;
    }).join('');

    let html = '';
    displayAthletes.forEach((a, index) => {
        const actualIndex = startIndex + index + 1;
        const statusBadge = a.is_verified
            ? `<span class="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded text-[10px] font-black uppercase tracking-wider">✅ Verified</span>`
            : `<span class="px-2.5 py-1 bg-slate-700/60 text-slate-400 border border-slate-600 rounded text-[10px] font-bold uppercase tracking-wider">⏳ Pending</span>`;

        html += `
            <tr class="hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-center text-slate-500 font-bold">${actualIndex}</td>
                <td class="p-4">
                    <a href="/f1-id.html?id=${a.f1_id}" target="_blank" class="font-extrabold text-white hover:text-cyan-400 transition-colors">${a.full_name}</a>
                    <div class="flex items-center gap-2 mt-0.5 text-xs">
                        <span class="font-mono text-cyan-400 font-bold">${a.f1_id}</span>
                        <span class="text-slate-600">•</span>
                        <span class="text-slate-400">${a.gender || '-'} (${a.dob || '-'})</span>
                    </div>
                </td>
                <td class="p-4 text-center">${statusBadge}</td>
                <td class="p-4">
                    <select id="clubSelect_${a.f1_id}" class="bg-slate-900 border border-slate-600 text-xs font-bold rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full min-w-[220px] p-2.5 text-white">
                        <option value="">-- Pilih Club Tujuan --</option>
                        ${clubOptionsHtml}
                    </select>
                </td>
                <td class="p-4 text-center">
                    <button id="btnLink_${a.f1_id}" onclick="linkAthleteToClub('${a.f1_id}')" class="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black rounded-lg text-xs shadow-lg transition transform hover:scale-105">
                        🔗 Tautkan
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;

    if (infoCount) {
        const endDisplay = Math.min(endIndex, athletesArray.length);
        infoCount.innerText = `Menampilkan ${startIndex + 1}-${endDisplay} dari total ${athletesArray.length} atlet tanpa klub.`;
    }
    if (pageInfo) pageInfo.innerText = `Page ${currentUnboundPage} of ${totalPages}`;
    if (btnPrev) btnPrev.disabled = currentUnboundPage === 1;
    if (btnNext) btnNext.disabled = currentUnboundPage === totalPages;
}

// Eksekusi Tautkan Atlet ke Club Terdaftar
window.linkAthleteToClub = async (f1Id) => {
    const selectEl = document.getElementById(`clubSelect_${f1Id}`);
    const btnEl = document.getElementById(`btnLink_${f1Id}`);
    if (!selectEl) return;

    const selectedClubId = selectEl.value;
    if (!selectedClubId) {
        alert("Pilih club tujuan terlebih dahulu!");
        selectEl.focus();
        return;
    }

    const targetClub = (window.allClubsAdmin || []).find(c => String(c.id) === String(selectedClubId));
    const targetAthlete = (window.allUnboundAthletes || []).find(a => a.f1_id === f1Id);

    if (!targetClub) {
        alert("Data club tidak ditemukan. Coba muat ulang halaman.");
        return;
    }

    const athleteLabel = targetAthlete ? `${targetAthlete.full_name} (${f1Id})` : f1Id;
    if (!confirm(`Yakin ingin menautkan atlet:\n\n🏊 ${athleteLabel}\n\nKe dalam club:\n🏢 ${targetClub.club_name}?`)) return;

    if (btnEl) {
        btnEl.disabled = true;
        btnEl.innerText = "⏳ Menautkan...";
    }

    try {
        const { error } = await supabaseClient
            .from('athletes')
            .update({
                club_id: targetClub.id,
                owner_id: targetClub.owner_id || null
            })
            .eq('f1_id', f1Id);

        if (error) throw error;

        alert(`✅ Berhasil! ${athleteLabel} kini resmi terdaftar di ${targetClub.club_name}.`);
        loadAdminData();
    } catch (err) {
        alert("Gagal menautkan atlet: " + err.message);
        if (btnEl) {
            btnEl.disabled = false;
            btnEl.innerText = "🔗 Tautkan";
        }
    }
};

function renderClubs(clubsArray) {
    const tbody = document.getElementById('clubTableBody');
    const infoCount = document.getElementById('clubCountInfo');
    const btnPrev = document.getElementById('btnPrevClub');
    const btnNext = document.getElementById('btnNextClub');
    const pageInfo = document.getElementById('pageInfoClub');
    
    if (!clubsArray || clubsArray.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-slate-500 font-bold">Tidak ada klub ditemukan.</td></tr>`;
        if (infoCount) infoCount.innerText = "Menampilkan 0 klub.";
        if (btnPrev) btnPrev.disabled = true;
        if (btnNext) btnNext.disabled = true;
        if (pageInfo) pageInfo.innerText = "Page 1 of 1";
        return;
    }

    const totalPages = Math.ceil(clubsArray.length / clubsPerPage);
    if (currentClubPage > totalPages) currentClubPage = totalPages;
    if (currentClubPage < 1) currentClubPage = 1;

    const startIndex = (currentClubPage - 1) * clubsPerPage;
    const endIndex = startIndex + clubsPerPage;
    const displayClubs = clubsArray.slice(startIndex, endIndex);
    
    let html = '';
    displayClubs.forEach((c, index) => {
        const actualIndex = startIndex + index + 1; 
        const location = c.kota_asal ? `${escapeHtml(c.kota_asal)}, ${escapeHtml(c.provinsi || '')}` : (escapeHtml(c.provinsi) || 'Belum diatur');
        const athleteCount = c.athlete_count || 0; 
        
        const isPro = c.event_tier === 'PRO';
        const badgeAkun = isPro 
            ? `<span class="px-2 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/50 rounded text-[10px] font-black tracking-widest uppercase">PRO</span>` 
            : `<span class="px-2 py-1 bg-slate-700/50 text-slate-400 border border-slate-600 rounded text-[10px] font-bold tracking-widest uppercase">BASIC</span>`;

        html += `
            <tr class="hover:bg-slate-700/50 transition-colors">
                <td class="p-4 text-center text-slate-500 font-bold">${actualIndex}</td>
                <td class="p-4">
                    <p class="font-extrabold text-white">${escapeHtml(c.club_name)}</p>
                    <p class="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">${escapeHtml(c.short_name) || 'NO-TAG'} • ID #${c.id}</p>
                </td>
                <td class="p-4 text-center font-mono font-bold text-emerald-400">${athleteCount} Atlet</td>
                <td class="p-4 text-slate-400 text-xs">${location}</td>
                <td class="p-4 text-slate-300 font-bold flex items-center gap-2">
                    <span class="text-lg">👤</span> ${escapeHtml(c.coach_name) || 'Belum diisi'}
                </td>
                <td class="p-4 text-center">${badgeAkun}</td>
                <td class="p-4 text-center">
                    <div class="inline-flex items-center gap-1.5">
                        <button onclick="openGodClubModal('${c.id}')" class="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 font-black rounded-lg text-xs transition">
                            ⚡ Kelola
                        </button>
                        <button onclick="openClubDashboardGodMode('${c.id}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-lg text-xs shadow transition">
                            👁️ Dashboard
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    if (infoCount) {
        const endDisplay = Math.min(endIndex, clubsArray.length);
        infoCount.innerText = `Menampilkan ${startIndex + 1}-${endDisplay} dari total ${clubsArray.length} klub.`;
    }
    
    if (pageInfo) pageInfo.innerText = `Page ${currentClubPage} of ${totalPages}`;
    if (btnPrev) btnPrev.disabled = currentClubPage === 1;
    if (btnNext) btnNext.disabled = currentClubPage === totalPages;
}

window.approveAthlete = async (f1_id) => {
    if (!confirm(`Yakin ingin ACC aktivasi F1 ID: ${f1_id}?`)) return;
    try {
        const { error } = await supabaseClient.from('athletes').update({ is_verified: true }).eq('f1_id', f1_id);
        if (error) throw error;
        alert("Boom! F1 ID berhasil diaktifkan.");
        loadAdminData(); 
    } catch (err) {
        alert("Gagal ACC: " + err.message);
    }
}

window.approveEdit = async (id, f1_id, new_name, new_dob, new_gender, new_foto_url, new_akta_url) => {
    if (!confirm(`Yakin ACC revisi untuk ${f1_id}? Sistem akan DITIMPA & F1 ID akan di-update otomatis!`)) return;

    try {
        let updated_f1_id = f1_id; 
        const newYearStr = new_dob.split('-')[0];
        
        if (newYearStr && newYearStr.length === 4) {
            const newYearCode = newYearStr.substring(2, 4);
            const uniqueSuffix = f1_id.substring(5);
            updated_f1_id = `F1-${newYearCode}${uniqueSuffix}`;
        }

        const namaSultan = String(new_name || '').replace(/👑/g, '').trim();

        const { error: errUpdate } = await supabaseClient
            .from('athletes')
            .update({
                f1_id: updated_f1_id,  
                full_name: namaSultan, 
                dob: new_dob,
                gender: new_gender,
                foto_url: new_foto_url,
                akta_url: new_akta_url,
                is_verified: true
            })
            .eq('f1_id', f1_id);

        if (errUpdate) throw errUpdate;

        const { error: errQueue } = await supabaseClient
            .from('f1_edit_requests')
            .update({ status: 'APPROVED' })
            .eq('id', id);

        if (errQueue) throw errQueue;

        alert(`BAM! Data berhasil diubah!\nF1 ID otomatis di-update menjadi: ${updated_f1_id}`);
        loadAdminData(); 
    } catch (err) {
        console.error(err);
        alert("Gagal ACC Edit: " + err.message);
    }
}

window.rejectEdit = async (id) => {
    if (!confirm(`Tolak pengajuan perubahan data ini?`)) return;
    try {
        const { error } = await supabaseClient.from('f1_edit_requests').update({ status: 'REJECTED' }).eq('id', id);
        if (error) throw error;
        loadAdminData();
    } catch (err) {
        alert("Gagal menolak: " + err.message);
    }
}


// ==========================================
// ⚡ GOD MODE FUNCTIONS (CLUB & EVENTS)
// ==========================================
window.openClubDashboardGodMode = (clubId) => {
    const club = (window.allClubsAdmin || []).find(c => String(c.id) === String(clubId));
    if (!club) return alert("Data klub tidak ditemukan.");

    sessionStorage.setItem('scs_god_club_id', String(club.id));
    sessionStorage.setItem('aztec_key', 'buka_sesame');
    window.open(`/dashboard.html?god_club_id=${encodeURIComponent(club.id)}`, '_blank');
};

function updateGodModalTierButton() {
    const btn = document.getElementById('btnGodToggleClubTier');
    if (!btn || !activeGodClub) return;
    const isPro = activeGodClub.event_tier === 'PRO';
    if (isPro) {
        btn.className = "px-4 py-2 bg-slate-700 hover:bg-slate-600 text-amber-300 border border-amber-500/40 font-black rounded-xl text-xs shadow transition";
        btn.innerText = "Status: PRO 👑 (Klik ubah ke BASIC)";
    } else {
        btn.className = "px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs shadow transition";
        btn.innerText = "Status: BASIC (Klik Upgrade PRO ⚡)";
    }
}

window.openGodClubModal = async (clubId) => {
    const club = (window.allClubsAdmin || []).find(c => String(c.id) === String(clubId));
    if (!club) return alert("Data klub tidak ditemukan.");

    activeGodClub = { ...club };
    const modal = document.getElementById('modalGodClub');
    if (!modal) return;

    document.getElementById('godModalClubIdTag').innerText = `ID #${club.id}`;
    document.getElementById('godModalClubTitle').innerText = club.club_name || 'Detail Klub';
    document.getElementById('godEditClubName').value = club.club_name || '';
    document.getElementById('godEditShortName').value = club.short_name || '';
    document.getElementById('godEditCoachName').value = club.coach_name || '';
    document.getElementById('godEditContactWa').value = club.contact_wa || '';
    document.getElementById('godEditKota').value = club.kota_asal || '';
    document.getElementById('godEditProvinsi').value = club.provinsi || '';
    document.getElementById('godSearchClubAthlete').value = '';
    updateGodModalTierButton();

    const listEl = document.getElementById('godClubAthletesList');
    listEl.innerHTML = '<p class="p-4 text-center text-xs text-slate-400">Memuat atlet klub...</p>';
    modal.classList.remove('hidden');

    try {
        const { data: athletes, error } = await supabaseClient
            .from('athletes')
            .select('*')
            .eq('club_id', club.id)
            .order('full_name', { ascending: true });

        if (error) throw error;
        activeGodClubAthletes = athletes || [];
        document.getElementById('godModalAthleteCount').innerText = activeGodClubAthletes.length;
        renderGodClubAthletes(activeGodClubAthletes);
    } catch (err) {
        listEl.innerHTML = `<p class="p-4 text-center text-xs text-red-400">Gagal memuat atlet: ${escapeHtml(err.message)}</p>`;
    }
};

function renderGodClubAthletes(list) {
    const listEl = document.getElementById('godClubAthletesList');
    if (!listEl) return;

    if (!list || list.length === 0) {
        listEl.innerHTML = '<p class="p-4 text-center text-xs text-slate-500">Belum ada atlet terdaftar di klub ini.</p>';
        return;
    }

    listEl.innerHTML = list.map(a => {
        const verBadge = a.is_verified
            ? '<span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold">✅ Verified</span>'
            : `<button onclick="godQuickVerifyAthlete('${a.f1_id}')" class="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded text-[10px] font-black transition">⚡ ACC Verify</button>`;

        return `
            <div class="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-900/80">
                <div>
                    <a href="/f1-id.html?id=${a.f1_id}" target="_blank" class="text-xs font-extrabold text-white hover:text-cyan-400">${escapeHtml(a.full_name)}</a>
                    <p class="text-[11px] font-mono text-slate-400">${a.f1_id} • ${a.gender || '-'} • ${a.dob || '-'}</p>
                </div>
                <div class="flex items-center gap-2">
                    ${verBadge}
                    <button onclick="godUnlinkAthlete('${a.f1_id}')" class="px-2.5 py-1 bg-red-500/20 hover:bg-red-600 text-red-300 hover:text-white rounded text-[10px] font-bold transition">
                        Lepas Klub
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

window.godQuickVerifyAthlete = async (f1Id) => {
    try {
        const { error } = await supabaseClient
            .from('athletes')
            .update({ is_verified: true })
            .eq('f1_id', f1Id);
        if (error) throw error;

        const target = activeGodClubAthletes.find(a => a.f1_id === f1Id);
        if (target) target.is_verified = true;
        renderGodClubAthletes(activeGodClubAthletes);
        loadAdminData();
    } catch (err) {
        alert("Gagal verifikasi atlet: " + err.message);
    }
};

window.godUnlinkAthlete = async (f1Id) => {
    if (!confirm(`Lepaskan atlet ${f1Id} dari klub ini? Atlet akan masuk ke daftar "Atlet Belum Terikat Club".`)) return;
    try {
        const { error } = await supabaseClient
            .from('athletes')
            .update({ club_id: null, owner_id: null })
            .eq('f1_id', f1Id);
        if (error) throw error;

        activeGodClubAthletes = activeGodClubAthletes.filter(a => a.f1_id !== f1Id);
        document.getElementById('godModalAthleteCount').innerText = activeGodClubAthletes.length;
        renderGodClubAthletes(activeGodClubAthletes);
        loadAdminData();
    } catch (err) {
        alert("Gagal melepas atlet: " + err.message);
    }
};

function renderEventsGod(eventsArray) {
    const tbody = document.getElementById('eventsGodTableBody');
    const infoCount = document.getElementById('eventsGodCountInfo');
    const btnPrev = document.getElementById('btnPrevEventsGod');
    const btnNext = document.getElementById('btnNextEventsGod');
    const pageInfo = document.getElementById('pageInfoEventsGod');
    if (!tbody) return;

    if (!eventsArray || eventsArray.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="p-8 text-center text-slate-500 font-bold">Tidak ada event ditemukan.</td></tr>';
        if (infoCount) infoCount.innerText = "Menampilkan 0 event.";
        if (btnPrev) btnPrev.disabled = true;
        if (btnNext) btnNext.disabled = true;
        if (pageInfo) pageInfo.innerText = "Page 1 of 1";
        return;
    }

    const totalPages = Math.ceil(eventsArray.length / eventsGodPerPage);
    if (currentEventsGodPage > totalPages) currentEventsGodPage = totalPages;
    if (currentEventsGodPage < 1) currentEventsGodPage = 1;

    const startIndex = (currentEventsGodPage - 1) * eventsGodPerPage;
    const endIndex = startIndex + eventsGodPerPage;
    const displayEvents = eventsArray.slice(startIndex, endIndex);

    tbody.innerHTML = displayEvents.map((ev, idx) => {
        const no = startIndex + idx + 1;
        const isPro = ev.event_tier === 'PRO';
        const isClosed = Boolean(ev.is_closed);
        const subUrl = ev.subdomain ? `https://${ev.subdomain}.f1swimming.com` : '#';

        const tierBtn = isPro
            ? `<button onclick="godToggleEventTier('${ev.id}', 'BASIC')" class="px-2.5 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/50 rounded text-[10px] font-black uppercase hover:bg-amber-500 hover:text-slate-950 transition">PRO 👑</button>`
            : `<button onclick="godToggleEventTier('${ev.id}', 'PRO')" class="px-2.5 py-1 bg-slate-700/60 text-slate-300 border border-slate-600 rounded text-[10px] font-bold uppercase hover:bg-amber-500 hover:text-slate-950 transition">BASIC</button>`;

        const statusBtn = isClosed
            ? `<button onclick="godToggleEventClosed('${ev.id}', false)" class="px-2.5 py-1 bg-red-500/20 text-red-400 border border-red-500/40 rounded text-[10px] font-black uppercase hover:bg-emerald-600 hover:text-white transition">⛔ TUTUP</button>`
            : `<button onclick="godToggleEventClosed('${ev.id}', true)" class="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded text-[10px] font-black uppercase hover:bg-red-600 hover:text-white transition">🟢 BUKA</button>`;

        return `
            <tr class="hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-center text-slate-500 font-bold">${no}</td>
                <td class="p-4">
                    <p class="font-extrabold text-white">${escapeHtml(ev.event_name)}</p>
                    <a href="${subUrl}" target="_blank" class="text-[11px] font-mono text-cyan-400 hover:underline">${escapeHtml(ev.subdomain || '-')}.f1swimming.com</a>
                    ${buildGodEventMetaHtml(ev)}
                </td>
                <td class="p-4 text-center">${tierBtn}</td>
                <td class="p-4 text-center">${statusBtn}</td>
                <td class="p-4 text-center">
                    <div class="inline-flex items-center gap-1.5">
                        <a href="/event-dashboard.html?id=${ev.id}" target="_blank" class="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-[11px] transition">Panel Event</a>
                        <a href="/event-peserta.html?id=${ev.id}" target="_blank" class="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-lg text-[11px] transition">Peserta</a>
                        <a href="/sponsor/simulation.html?id=${ev.id}" onclick="sessionStorage.setItem('aztec_key', 'buka_sesame')" target="_blank" class="px-2.5 py-1.5 bg-purple-600/80 hover:bg-purple-500 text-white font-bold rounded-lg text-[11px] transition">🧪 Simulasi</a>
                        <button type="button" onclick="openGodEditEventModal('${ev.id}')" class="px-2.5 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-lg text-[11px] transition cursor-pointer">✏️ Edit</button>
                        <button type="button" onclick="openGodImportEventModal('${ev.id}')" class="px-2.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-lg text-[11px] transition cursor-pointer">📥 Import</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    if (infoCount) {
        const endDisplay = Math.min(endIndex, eventsArray.length);
        infoCount.innerText = `Menampilkan ${startIndex + 1}-${endDisplay} dari total ${eventsArray.length} event.`;
    }
    if (pageInfo) pageInfo.innerText = `Page ${currentEventsGodPage} of ${totalPages}`;
    if (btnPrev) btnPrev.disabled = currentEventsGodPage === 1;
    if (btnNext) btnNext.disabled = currentEventsGodPage === totalPages;
}

window.godToggleEventTier = async (eventId, nextTier) => {
    if (!confirm(`Ubah kasta event ID #${eventId} menjadi ${nextTier}?`)) return;
    try {
        const numId = Number(eventId);
        const { data: updated, error } = await supabaseClient
            .from('events')
            .update({ event_tier: nextTier })
            .eq('id', Number.isFinite(numId) ? numId : eventId)
            .select('id, event_tier');
        if (error) throw error;
        if (!updated || updated.length === 0) {
            throw new Error('0 baris terubah di tabel events. Kemungkinan diblokir RLS policy UPDATE (tambahkan policy Super admin manage events di Supabase).');
        }
        alert(`✅ Kasta event #${eventId} berhasil diubah menjadi ${updated[0].event_tier}!`);
        await loadAdminData();
    } catch (err) {
        alert("Gagal ubah kasta event: " + err.message);
    }
};

window.godToggleEventClosed = async (eventId, nextClosed) => {
    const label = nextClosed ? 'MENUTUP' : 'MEMBUKA KEMBALI';
    if (!confirm(`Yakin ingin ${label} pendaftaran event ID #${eventId}?`)) return;
    try {
        const numId = Number(eventId);
        const { data: updated, error } = await supabaseClient
            .from('events')
            .update({ is_closed: nextClosed })
            .eq('id', Number.isFinite(numId) ? numId : eventId)
            .select('id, is_closed');
        if (error) throw error;
        if (!updated || updated.length === 0) {
            throw new Error('0 baris terubah di tabel events. Kemungkinan diblokir RLS policy UPDATE.');
        }
        await loadAdminData();
    } catch (err) {
        alert("Gagal ubah status pendaftaran event: " + err.message);
    }
};

// ==========================================
// ✏️ GOD MODE: EDIT DETAIL EVENT (NON-LOMBA)
// ==========================================
let activeGodEditEvent = null;
let godEditInProgress = false;
let godWilayahProvincesCache = null;
const godWilayahCitiesCache = new Map();
let godWilayahReqToken = 0;

const GOD_EDIT_CORE_KEYS = ['event_name', 'subdomain', 'provinsi', 'kota'];
const GOD_EDIT_EXCLUDED_RE = /(^id$|_id$|^created_at$|^updated_at$|^deleted_at$|^modified_at$|^config$|^config_|^event_tier$|^is_closed$|^owner_id$|^club_id$|kuota|tarif|harga|biaya|gaya|estafet|sertifikat|sponsor|banner|qris|rekening|deadline|batas|bayar|payment|close|tutup|open|buka)/i;
const GOD_EDIT_LOC_RE = /^(province|lokasi|venue|tempat|alamat|address|nama_kolam|kolam|penyelenggara|organizer|deskripsi|description)$/i;
const GOD_EDIT_DATE_RE = /(tanggal|tgl|date)/i;

function getGodEventEditableExtraKeys(ev) {
    if (!ev || typeof ev !== 'object') return [];
    const locKeys = [];
    const dateKeys = [];

    Object.keys(ev).forEach((key) => {
        if (GOD_EDIT_CORE_KEYS.includes(key)) return;
        if (GOD_EDIT_EXCLUDED_RE.test(key)) return;
        if (ev[key] !== null && typeof ev[key] === 'object') return;
        if (GOD_EDIT_LOC_RE.test(key)) locKeys.push(key);
        else if (GOD_EDIT_DATE_RE.test(key)) dateKeys.push(key);
    });

    return [
        ...locKeys.map((key) => ({ key, group: 'detail' })),
        ...dateKeys.map((key) => ({ key, group: 'date' }))
    ];
}

function formatGodEventFieldLabel(key) {
    const known = {
        provinsi: 'Provinsi',
        province: 'Provinsi',
        lokasi: 'Lokasi / Venue',
        venue: 'Venue',
        tempat: 'Tempat',
        alamat: 'Alamat',
        address: 'Alamat',
        nama_kolam: 'Nama Kolam',
        kolam: 'Kolam',
        penyelenggara: 'Penyelenggara',
        organizer: 'Penyelenggara',
        deskripsi: 'Deskripsi',
        description: 'Deskripsi',
        tanggal: 'Tanggal Event',
        tanggal_event: 'Tanggal Event',
        tanggal_lomba: 'Tanggal Lomba',
        tanggal_pelaksanaan: 'Tanggal Pelaksanaan',
        tanggal_mulai: 'Tanggal Mulai',
        tanggal_selesai: 'Tanggal Selesai',
        tgl_event: 'Tanggal Event',
        tgl_lomba: 'Tanggal Lomba',
        tgl_pelaksanaan: 'Tanggal Pelaksanaan',
        tgl_mulai: 'Tanggal Mulai',
        tgl_selesai: 'Tanggal Selesai',
        event_date: 'Tanggal Event',
        start_date: 'Tanggal Mulai',
        end_date: 'Tanggal Selesai',
        date_start: 'Tanggal Mulai',
        date_end: 'Tanggal Selesai',
        date: 'Tanggal Event'
    };
    if (known[key]) return known[key];
    return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function detectGodEventInputType(key, group) {
    if (group !== 'date') return 'text';
    const rows = Array.isArray(window.allEventsGod) ? window.allEventsGod : [];
    let sawIsoDateOnly = false;
    let sawOtherNonEmpty = false;

    rows.forEach((row) => {
        const val = row?.[key];
        if (val === null || val === undefined || String(val).trim() === '') return;
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(val).trim())) sawIsoDateOnly = true;
        else sawOtherNonEmpty = true;
    });

    return (sawIsoDateOnly && !sawOtherNonEmpty) ? 'date' : 'text';
}

function buildGodEventMetaHtml(ev) {
    const locParts = [ev.kota, ev.provinsi]
        .map((v) => String(v ?? '').trim())
        .filter(Boolean);
    const dateParts = getGodEventEditableExtraKeys(ev)
        .filter((f) => f.group === 'date' && ev[f.key] !== null && ev[f.key] !== undefined && String(ev[f.key]).trim() !== '')
        .map((f) => String(ev[f.key]).trim());

    const meta = [];
    if (locParts.length > 0) meta.push(`📍 ${locParts.join(', ')}`);
    if (dateParts.length > 0) meta.push(`📅 ${dateParts.join(' – ')}`);
    if (meta.length === 0) return '';
    return `<p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(meta.join(' • '))}</p>`;
}

function setGodEditEventStatus(msg, tone = 'info') {
    const box = document.getElementById('godEditEventStatus');
    if (!box) return;
    box.classList.remove('hidden', 'text-amber-300', 'text-emerald-300', 'text-red-300', 'border-slate-700', 'border-emerald-500/40', 'border-red-500/40');
    if (tone === 'ok') box.classList.add('text-emerald-300', 'border-emerald-500/40');
    else if (tone === 'error') box.classList.add('text-red-300', 'border-red-500/40');
    else box.classList.add('text-amber-300', 'border-slate-700');
    box.textContent = msg;
}

function setGodWilayahInfo(msg = '') {
    const info = document.getElementById('godEditWilayahInfo');
    if (!info) return;
    if (msg) {
        info.textContent = msg;
        info.classList.remove('hidden');
    } else {
        info.textContent = '';
        info.classList.add('hidden');
    }
}

async function fetchGodProvincesList() {
    if (Array.isArray(godWilayahProvincesCache) && godWilayahProvincesCache.length > 0) {
        return godWilayahProvincesCache;
    }
    const res = await fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Format provinsi tidak valid');
    godWilayahProvincesCache = data;
    return data;
}

async function fetchGodCitiesByProvId(provId) {
    if (godWilayahCitiesCache.has(provId)) return godWilayahCitiesCache.get(provId);
    const res = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${encodeURIComponent(provId)}.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Format kota tidak valid');
    godWilayahCitiesCache.set(provId, data);
    return data;
}

function fillSelectOptions(selectEl, placeholder, items, selectedValue = '', preserveLabel = false) {
    if (!selectEl) return null;
    selectEl.innerHTML = '';

    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = placeholder;
    selectEl.appendChild(defaultOpt);

    const targetNorm = String(selectedValue ?? '').trim().toUpperCase();
    let matchedItem = null;

    items.forEach((item) => {
        const opt = document.createElement('option');
        opt.value = item.name;
        opt.textContent = item.name;
        if (item.id !== undefined && item.id !== null) {
            opt.setAttribute('data-id', String(item.id));
        }
        if (targetNorm && String(item.name || '').trim().toUpperCase() === targetNorm) {
            opt.selected = true;
            matchedItem = item;
        }
        selectEl.appendChild(opt);
    });

    if (targetNorm && !matchedItem) {
        const legacyOpt = document.createElement('option');
        legacyOpt.value = String(selectedValue).trim();
        legacyOpt.textContent = preserveLabel
            ? `${String(selectedValue).trim()} (data lama)`
            : String(selectedValue).trim();
        legacyOpt.selected = true;
        selectEl.insertBefore(legacyOpt, selectEl.children[1] || null);
    }

    return matchedItem;
}

window.onGodEditProvinsiChange = async (preferredKota = '') => {
    const provSel = document.getElementById('godEditEventProvinsi');
    const kotaSel = document.getElementById('godEditEventKota');
    if (!provSel || !kotaSel) return;

    const reqToken = ++godWilayahReqToken;
    const selectedOpt = provSel.options[provSel.selectedIndex];
    const provId = selectedOpt ? selectedOpt.getAttribute('data-id') : '';
    const provVal = provSel.value.trim();

    if (!provVal) {
        fillSelectOptions(kotaSel, 'Pilih Provinsi Dulu', [], '');
        kotaSel.disabled = true;
        return;
    }

    if (!provId) {
        const keepKota = preferredKota || String(activeGodEditEvent?.kota || '').trim();
        fillSelectOptions(kotaSel, '-- Pilih Kota/Kab --', [], keepKota);
        kotaSel.disabled = !keepKota;
        return;
    }

    kotaSel.innerHTML = '<option value="">Memuat Kota...</option>';
    kotaSel.disabled = true;

    try {
        const cities = await fetchGodCitiesByProvId(provId);
        if (reqToken !== godWilayahReqToken) return;
        fillSelectOptions(kotaSel, '-- Pilih Kota/Kab --', cities, preferredKota, true);
        kotaSel.disabled = false;
        setGodWilayahInfo('');
    } catch (err) {
        if (reqToken !== godWilayahReqToken) return;
        fillSelectOptions(kotaSel, '-- Pilih Kota/Kab --', [], preferredKota, false);
        kotaSel.disabled = !preferredKota;
        setGodWilayahInfo('⚠️ Gagal memuat daftar Kota/Kabupaten dari API wilayah. Nilai lama tetap aman jika tidak diubah.');
    }
};

async function initGodEditWilayahDropdowns(currentProv, currentKota) {
    const provSel = document.getElementById('godEditEventProvinsi');
    const kotaSel = document.getElementById('godEditEventKota');
    if (!provSel || !kotaSel) return;

    const reqToken = ++godWilayahReqToken;
    const cleanProv = String(currentProv ?? '').trim();
    const cleanKota = String(currentKota ?? '').trim();

    setGodWilayahInfo('');
    fillSelectOptions(provSel, '-- Memuat Provinsi... --', [], cleanProv);
    fillSelectOptions(kotaSel, cleanKota ? cleanKota : 'Pilih Provinsi Dulu', [], cleanKota);
    kotaSel.disabled = true;

    try {
        const provinces = await fetchGodProvincesList();
        if (reqToken !== godWilayahReqToken) return;

        const matchedProv = fillSelectOptions(provSel, '-- Pilih Provinsi --', provinces, cleanProv, true);
        if (matchedProv && matchedProv.id !== undefined && matchedProv.id !== null) {
            await window.onGodEditProvinsiChange(cleanKota);
        } else if (cleanKota) {
            fillSelectOptions(kotaSel, '-- Pilih Kota/Kab --', [], cleanKota);
            kotaSel.disabled = false;
        } else {
            fillSelectOptions(kotaSel, 'Pilih Provinsi Dulu', [], '');
            kotaSel.disabled = true;
        }
    } catch (err) {
        if (reqToken !== godWilayahReqToken) return;
        fillSelectOptions(provSel, '-- API Provinsi Gagal --', [], cleanProv);
        if (cleanKota) {
            fillSelectOptions(kotaSel, '-- Pilih Kota/Kab --', [], cleanKota);
            kotaSel.disabled = false;
        }
        setGodWilayahInfo('⚠️ Gagal memuat API wilayah Indonesia (emsifa). Coba tutup lalu buka ulang modal jika ingin mengubah Provinsi/Kota.');
    }
}

window.updateGodEditSubdomainPreview = () => {
    const input = document.getElementById('godEditEventSubdomain');
    const preview = document.getElementById('godEditSubdomainPreview');
    const warn = document.getElementById('godEditSubdomainWarn');
    if (!input || !preview || !warn) return;

    const raw = input.value.trim();
    const clean = raw.toLowerCase();
    preview.textContent = `${clean || '-'}.f1swimming.com`;

    const warnings = [];
    if (raw && raw !== clean) {
        warnings.push(`Huruf besar akan disimpan sebagai huruf kecil: "${clean}".`);
    }
    if (clean && !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(clean)) {
        warnings.push('Subdomain hanya boleh huruf kecil (a-z), angka (0-9), dan tanda hubung (-).');
    }
    const oldSub = String(activeGodEditEvent?.subdomain || '').trim();
    if (oldSub && clean && clean !== oldSub) {
        warnings.push(`Subdomain berubah dari "${oldSub}" → "${clean}". Link lama tidak akan mengarah ke event ini lagi.`);
    }

    if (warnings.length > 0) {
        warn.textContent = `⚠️ ${warnings.join(' ')}`;
        warn.classList.remove('hidden');
    } else {
        warn.textContent = '';
        warn.classList.add('hidden');
    }
};

window.openGodEditEventModal = (eventId) => {
    const ev = (window.allEventsGod || []).find((e) => String(e.id) === String(eventId));
    if (!ev) return alert('Data event tidak ditemukan.');

    activeGodEditEvent = { ...ev };
    godEditInProgress = false;

    document.getElementById('godEditEventIdTag').textContent = `#${ev.id}`;
    document.getElementById('godEditEventTitle').textContent = ev.event_name || `Event #${ev.id}`;
    document.getElementById('godEditEventName').value = ev.event_name || '';
    document.getElementById('godEditEventSubdomain').value = ev.subdomain || '';

    const extraFields = getGodEventEditableExtraKeys(ev);
    const wrap = document.getElementById('godEditEventDynamicWrap');
    const container = document.getElementById('godEditEventDynamicFields');
    const dateNotice = document.getElementById('godEditEventDateNotice');

    if (extraFields.length > 0 && wrap && container) {
        container.innerHTML = extraFields.map((field) => {
            const label = formatGodEventFieldLabel(field.key);
            const rawVal = ev[field.key] ?? '';
            const isTextarea = /^(deskripsi|description)$/i.test(field.key);
            const inputType = detectGodEventInputType(field.key, field.group);

            if (isTextarea) {
                return `
                    <div class="sm:col-span-2">
                        <label class="block text-[11px] font-bold text-slate-300 mb-1">${escapeHtml(label)} <span class="font-mono text-[10px] text-slate-500">(${escapeHtml(field.key)})</span></label>
                        <textarea rows="3" data-god-edit-key="${escapeHtml(field.key)}" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">${escapeHtml(rawVal)}</textarea>
                    </div>
                `;
            }

            const safeVal = inputType === 'date'
                ? (/^\d{4}-\d{2}-\d{2}$/.test(String(rawVal).trim()) ? String(rawVal).trim() : '')
                : String(rawVal);
            const styleAttr = inputType === 'date' ? ' style="color-scheme: dark;"' : '';

            return `
                <div>
                    <label class="block text-[11px] font-bold text-slate-300 mb-1">${escapeHtml(label)} <span class="font-mono text-[10px] text-slate-500">(${escapeHtml(field.key)})</span></label>
                    <input type="${inputType}"${styleAttr} data-god-edit-key="${escapeHtml(field.key)}" value="${escapeHtml(safeVal)}" placeholder="${field.group === 'date' && inputType === 'text' ? 'misal: 2027-01-31' : ''}" class="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                </div>
            `;
        }).join('');
        wrap.classList.remove('hidden');
    } else if (wrap && container) {
        container.innerHTML = '';
        wrap.classList.add('hidden');
    }

    const hasDateField = extraFields.some((f) => f.group === 'date');
    if (dateNotice) {
        if (!hasDateField) {
            const cols = Object.keys(ev).filter((k) => !GOD_EDIT_EXCLUDED_RE.test(k)).join(', ');
            dateNotice.textContent = `ℹ️ Kolom tanggal belum terdeteksi di level utama tabel events (kolom non-lomba terbaca: ${cols || '-'}).`;
            dateNotice.classList.remove('hidden');
        } else {
            dateNotice.textContent = '';
            dateNotice.classList.add('hidden');
        }
    }

    const statusBox = document.getElementById('godEditEventStatus');
    if (statusBox) {
        statusBox.classList.add('hidden');
        statusBox.textContent = '';
    }

    window.updateGodEditSubdomainPreview();
    document.getElementById('modalGodEditEvent').classList.remove('hidden');
    initGodEditWilayahDropdowns(ev.provinsi, ev.kota);
};

window.closeGodEditEventModal = () => {
    if (godEditInProgress) {
        alert('Proses simpan sedang berjalan. Tunggu sampai selesai terlebih dahulu.');
        return;
    }
    const modal = document.getElementById('modalGodEditEvent');
    if (modal) modal.classList.add('hidden');
    godWilayahReqToken++;
    activeGodEditEvent = null;
};

window.saveGodEditEvent = async () => {
    if (godEditInProgress || !activeGodEditEvent) return;

    const targetId = activeGodEditEvent.id;
    const normCompare = (v) => (v === null || v === undefined) ? '' : String(v).trim();

    const nextName = document.getElementById('godEditEventName').value.trim();
    const nextSub = document.getElementById('godEditEventSubdomain').value.trim().toLowerCase();
    const nextProv = document.getElementById('godEditEventProvinsi').value.trim();
    const nextKota = document.getElementById('godEditEventKota').value.trim();

    if (!nextName) return alert('Nama event wajib diisi.');
    if (!nextSub) return alert('Subdomain wajib diisi.');
    if (nextSub.length > 63 || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(nextSub)) {
        return alert('Format subdomain tidak valid. Gunakan huruf kecil (a-z), angka (0-9), atau tanda hubung (-) tanpa spasi atau titik.');
    }

    const patch = {};
    const changes = [];

    if (normCompare(activeGodEditEvent.event_name) !== nextName) {
        patch.event_name = nextName;
        changes.push(`• Nama Event: "${normCompare(activeGodEditEvent.event_name) || '-'}" → "${nextName}"`);
    }
    if (normCompare(activeGodEditEvent.subdomain) !== nextSub) {
        patch.subdomain = nextSub;
        changes.push(`• Subdomain: "${normCompare(activeGodEditEvent.subdomain) || '-'}" → "${nextSub}"`);
    }
    if (normCompare(activeGodEditEvent.provinsi) !== nextProv) {
        patch.provinsi = nextProv === '' ? null : nextProv;
        changes.push(`• Provinsi: "${normCompare(activeGodEditEvent.provinsi) || '-'}" → "${nextProv || '(kosong)'}"`);
    }
    if (normCompare(activeGodEditEvent.kota) !== nextKota) {
        patch.kota = nextKota === '' ? null : nextKota;
        changes.push(`• Kota: "${normCompare(activeGodEditEvent.kota) || '-'}" → "${nextKota || '(kosong)'}"`);
    }

    if (Object.prototype.hasOwnProperty.call(patch, 'provinsi') && nextProv && !nextKota) {
        return alert('Pilih Kota / Kabupaten untuk provinsi yang dipilih terlebih dahulu.');
    }

    const extraInputs = document.querySelectorAll('#godEditEventDynamicFields [data-god-edit-key]');
    extraInputs.forEach((el) => {
        const key = el.dataset.godEditKey;
        if (!key || GOD_EDIT_CORE_KEYS.includes(key) || GOD_EDIT_EXCLUDED_RE.test(key)) return;
        const val = el.value.trim();
        if (normCompare(activeGodEditEvent[key]) !== val) {
            patch[key] = val === '' ? null : val;
            changes.push(`• ${formatGodEventFieldLabel(key)} (${key}): "${normCompare(activeGodEditEvent[key]) || '-'}" → "${val || '(kosong)'}"`);
        }
    });

    const nextStartDate = Object.prototype.hasOwnProperty.call(patch, 'event_date')
        ? (patch.event_date || '')
        : normCompare(activeGodEditEvent.event_date);
    const nextEndDate = Object.prototype.hasOwnProperty.call(patch, 'end_date')
        ? (patch.end_date || '')
        : normCompare(activeGodEditEvent.end_date);
    if (/^\d{4}-\d{2}-\d{2}$/.test(nextStartDate) && /^\d{4}-\d{2}-\d{2}$/.test(nextEndDate) && nextEndDate < nextStartDate) {
        return alert('Tanggal Selesai tidak boleh mendahului Tanggal Event!');
    }

    if (Object.keys(patch).length === 0) {
        return alert('Tidak ada perubahan data untuk disimpan.');
    }

    const btnSave = document.getElementById('btnSaveGodEditEvent');
    const btnCancel = document.getElementById('btnCancelGodEditEvent');
    const origSaveText = btnSave ? btnSave.innerText : '';

    const localDup = (window.allEventsGod || []).find(
        (e) => String(e.id) !== String(targetId) && String(e.subdomain || '').trim().toLowerCase() === nextSub
    );
    if (Object.prototype.hasOwnProperty.call(patch, 'subdomain') && localDup) {
        return alert(`Subdomain "${nextSub}" sudah dipakai oleh Event #${localDup.id} (${localDup.event_name}).`);
    }

    const subWarn = Object.prototype.hasOwnProperty.call(patch, 'subdomain')
        ? '\n\n⚠️ Subdomain ikut berubah — pastikan link publik yang dibagikan memakai subdomain baru.'
        : '';

    if (!confirm(`Simpan perubahan untuk Event #${targetId}?\n\n${changes.join('\n')}${subWarn}\n\nSetting lomba & config tetap aman.`)) {
        return;
    }

    godEditInProgress = true;
    if (btnSave) { btnSave.disabled = true; btnSave.innerText = '⏳ Menyimpan...'; }
    if (btnCancel) btnCancel.disabled = true;

    try {
        const numId = Number(targetId);
        const idVal = Number.isFinite(numId) ? numId : targetId;

        if (Object.prototype.hasOwnProperty.call(patch, 'subdomain')) {
            setGodEditEventStatus('Mengecek ketersediaan subdomain...');
            const { data: dupRows, error: errDup } = await supabaseClient
                .from('events')
                .select('id, event_name')
                .ilike('subdomain', nextSub)
                .neq('id', idVal)
                .limit(1);
            if (errDup) throw errDup;
            if (dupRows && dupRows.length > 0) {
                throw new Error(`Subdomain "${nextSub}" sudah digunakan oleh Event #${dupRows[0].id} (${dupRows[0].event_name}).`);
            }
        }

        setGodEditEventStatus('Menyimpan perubahan ke tabel events...');
        const { data: updated, error: errUp } = await supabaseClient
            .from('events')
            .update(patch)
            .eq('id', idVal)
            .select('id, event_name, subdomain, provinsi, kota');

        if (errUp) {
            if (errUp.code === '23505') {
                throw new Error(`Subdomain "${nextSub}" sudah dipakai event lain (unique constraint).`);
            }
            throw errUp;
        }
        if (!updated || updated.length === 0) {
            throw new Error('0 baris terubah di tabel events. Cek RLS policy UPDATE / WITH CHECK Super admin manage events di Supabase.');
        }

        const msg = `✅ Event #${targetId} berhasil diperbarui:\n${changes.join('\n')}`;
        setGodEditEventStatus(msg, 'ok');
        await loadAdminData();
        godEditInProgress = false;
        window.closeGodEditEventModal();
        alert(msg);
    } catch (err) {
        console.error('Gagal ubah detail event:', err);
        setGodEditEventStatus(`❌ Gagal: ${err.message}`, 'error');
        alert('Gagal ubah detail event: ' + err.message);
    } finally {
        godEditInProgress = false;
        if (btnSave) { btnSave.disabled = false; btnSave.innerText = origSaveText || '💾 Simpan Perubahan'; }
        if (btnCancel) btnCancel.disabled = false;
    }
};


// ==========================================
// 📥 GOD MODE: IMPORT SELEKTIF DARI EVENT
// ==========================================
let activeGodImportTargetEvent = null;
let godImportInProgress = false;

function cloneJsonSafe(val, fallback) {
    if (val === null || val === undefined) return fallback;
    try {
        return JSON.parse(JSON.stringify(val));
    } catch (_) {
        return fallback;
    }
}

function normalizeNomorLombaKey(nomorLomba) {
    const arr = Array.isArray(nomorLomba) ? nomorLomba : [];
    return arr
        .map(item => {
            if (typeof item === 'string') return item.trim().toLowerCase();
            if (item && typeof item === 'object') return String(item.gaya || '').trim().toLowerCase();
            return '';
        })
        .filter(Boolean)
        .sort()
        .join('||');
}

function buildGodRegDedupKey(r) {
    const f1 = String(r.f1_id || '').trim().toUpperCase();
    const nama = String(r.nama_peserta || '').trim().toLowerCase();
    const klub = String(r.klub_asal || '').trim().toLowerCase();
    const dob = String(r.tanggal_lahir || '').trim();
    const ku = String(r.kelompok_umur || '').trim().toLowerCase();
    const gender = String(r.gender || '').trim().toLowerCase();
    const nomorKey = normalizeNomorLombaKey(r.nomor_lomba);
    if (f1 && f1 !== 'ESTAFET-VVIP') {
        return `F1|${f1}|${ku}|${gender}|${nomorKey}`;
    }
    return `GUEST|${nama}|${klub}|${dob}|${ku}|${gender}|${nomorKey}`;
}

function getPaymentStatusRank(status) {
    const s = String(status ?? '').trim().toLowerCase();
    if (!s) return 0;
    if (s === 'lunas' || s === 'paid' || s === 'approved' || s === 'verified') return 3;
    if (s.includes('menunggu') || s.includes('konfirmasi') || s.includes('pending') || s.includes('review')) return 2;
    if (s.includes('belum') || s.includes('unpaid') || s.includes('tolak') || s.includes('reject') || s.includes('gagal')) return 1;
    return 2;
}

function buildGodRegSyncPatch(srcRow, tgtRow) {
    const patch = {};
    const fields = [];

    const srcStatus = String(srcRow?.status_pembayaran ?? '').trim();
    const tgtStatus = String(tgtRow?.status_pembayaran ?? '').trim();
    const srcRank = getPaymentStatusRank(srcStatus);
    const tgtRank = getPaymentStatusRank(tgtStatus);
    if (srcStatus && srcStatus !== tgtStatus && srcRank > tgtRank) {
        patch.status_pembayaran = srcStatus;
        fields.push('status');
    }

    const srcStruk = String(srcRow?.bukti_transfer_url ?? '').trim();
    const tgtStruk = String(tgtRow?.bukti_transfer_url ?? '').trim();
    const targetIsFinalWithStruk = tgtRank >= 3 && srcRank < tgtRank && Boolean(tgtStruk);
    if (srcStruk && srcStruk !== tgtStruk && !targetIsFinalWithStruk) {
        patch.bukti_transfer_url = srcStruk;
        fields.push('struk');
    }

    const srcAkta = String(srcRow?.akta_url ?? '').trim();
    const tgtAkta = String(tgtRow?.akta_url ?? '').trim();
    if (srcAkta && srcAkta !== tgtAkta) {
        patch.akta_url = srcAkta;
        fields.push('akta');
    }

    return { patch, fields };
}

function countActiveJarak(configGaya) {
    if (!Array.isArray(configGaya)) return 0;
    return configGaya.reduce((sum, g) => {
        const jarakArr = Array.isArray(g?.jarak) ? g.jarak : [];
        return sum + jarakArr.filter(j => j && j.aktif !== false).length;
    }, 0);
}

async function fetchAllRegsForImport(eventId, mode = 'full') {
    const cols = mode === 'dedup'
        ? 'id, f1_id, klub_asal, nama_peserta, tanggal_lahir, gender, kelompok_umur, nomor_lomba'
        : mode === 'sync'
            ? 'id, f1_id, klub_asal, nama_peserta, tanggal_lahir, gender, kelompok_umur, nomor_lomba, akta_url, status_pembayaran, bukti_transfer_url'
            : 'id, f1_id, klub_asal, nama_peserta, tanggal_lahir, gender, kelompok_umur, nomor_lomba, akta_url, total_biaya, status_pembayaran, bukti_transfer_url, whatsapp_tamu, created_at';
    const pageSize = 200;
    let lastId = null;
    let allRows = [];

    while (true) {
        let query = supabaseClient
            .from('event_registrations')
            .select(cols)
            .eq('event_id', eventId)
            .order('id', { ascending: true })
            .limit(pageSize);

        if (lastId !== null && lastId !== undefined) {
            query = query.gt('id', lastId);
        }

        const { data, error } = await query;
        if (error) throw error;
        const rows = data || [];
        allRows = allRows.concat(rows);
        if (rows.length < pageSize) break;
        lastId = rows[rows.length - 1].id;
    }

    if (mode === 'full') {
        allRows.sort((a, b) => {
            const rawA = a.created_at ? Date.parse(a.created_at) : 0;
            const rawB = b.created_at ? Date.parse(b.created_at) : 0;
            const ta = Number.isFinite(rawA) ? rawA : 0;
            const tb = Number.isFinite(rawB) ? rawB : 0;
            if (ta !== tb) return ta - tb;
            const na = Number(a.id);
            const nb = Number(b.id);
            if (Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
            if (String(a.id) < String(b.id)) return -1;
            if (String(a.id) > String(b.id)) return 1;
            return 0;
        });
    }
    return allRows;
}

async function deleteAllRegsForEventBatched(targetId, onProgress, initialBatchSize = 25) {
    let totalDeleted = 0;
    let batchNo = 0;
    let batchSize = initialBatchSize;
    const maxBatches = 1000;

    while (batchNo < maxBatches) {
        const { data: rows, error: errFetch } = await supabaseClient
            .from('event_registrations')
            .select('id')
            .eq('event_id', targetId)
            .order('id', { ascending: true })
            .limit(batchSize);

        if (errFetch) throw new Error(`Gagal ambil batch hapus ${batchNo + 1}: ${errFetch.message}`);
        if (!rows || rows.length === 0) break;

        batchNo++;
        const ids = rows.map(r => r.id).filter(v => v !== null && v !== undefined);
        if (ids.length === 0) break;

        if (typeof onProgress === 'function') {
            onProgress(`Menghapus peserta lama batch ${batchNo} (${totalDeleted} terhapus, ukuran ${ids.length})...`);
        }

        const { data: deleted, error: errDel } = await supabaseClient
            .from('event_registrations')
            .delete()
            .eq('event_id', targetId)
            .in('id', ids)
            .select('id');

        if (errDel) {
            const msg = String(errDel.message || '');
            const isTimeout = errDel.code === '57014' || /statement timeout/i.test(msg);
            if (isTimeout && batchSize > 5) {
                batchSize = batchSize > 10 ? 10 : 5;
                batchNo--;
                continue;
            }
            if (isTimeout && batchSize > 1) {
                batchSize = 1;
                batchNo--;
                continue;
            }
            throw new Error(`Gagal hapus batch ${batchNo} (ukuran ${ids.length}, ${totalDeleted} baris lama sudah terhapus): ${msg}`);
        }
        if (!deleted || deleted.length === 0) {
            throw new Error(`Hapus batch ${batchNo} menghasilkan 0 baris terhapus (cek RLS policy DELETE event_registrations).`);
        }

        totalDeleted += deleted.length;
    }

    if (batchNo >= maxBatches) {
        throw new Error(`Batas pengaman batch hapus tercapai (${totalDeleted} baris terhapus).`);
    }
    return totalDeleted;
}

function setGodImportStatus(msg, tone = 'info') {
    const box = document.getElementById('godImportStatusLog');
    if (!box) return;
    box.classList.remove('hidden', 'text-amber-300', 'text-emerald-300', 'text-red-300', 'border-slate-700', 'border-emerald-500/40', 'border-red-500/40');
    if (tone === 'ok') box.classList.add('text-emerald-300', 'border-emerald-500/40');
    else if (tone === 'error') box.classList.add('text-red-300', 'border-red-500/40');
    else box.classList.add('text-amber-300', 'border-slate-700');
    box.textContent = msg;
}

window.openGodImportEventModal = async (targetEventId) => {
    const ev = (window.allEventsGod || []).find(e => String(e.id) === String(targetEventId));
    if (!ev) return alert('Data event tujuan tidak ditemukan.');

    activeGodImportTargetEvent = { ...ev };
    godImportInProgress = false;

    document.getElementById('godImportTargetIdTag').innerText = `TARGET #${ev.id}`;
    document.getElementById('godImportTargetTitle').innerText = ev.event_name || `Event #${ev.id}`;
    document.getElementById('godImportTargetSubdomain').innerText = `${ev.subdomain || '-'}.f1swimming.com`;

    const warnEl = document.getElementById('godImportSubdomainWarn');
    if (warnEl) {
        const sub = String(ev.subdomain || '');
        if (sub && sub !== sub.toLowerCase()) {
            warnEl.classList.remove('hidden');
            warnEl.innerText = `⚠️ Perhatian: subdomain event tujuan "${sub}" mengandung huruf besar (disarankan huruf kecil, misal: ${sub.toLowerCase()}).`;
        } else {
            warnEl.classList.add('hidden');
            warnEl.innerText = '';
        }
    }

    const sourceEvents = [...(window.allEventsGod || [])]
        .filter(item => String(item.id) !== String(ev.id))
        .sort((a, b) => Number(b.id) - Number(a.id));

    const selectEl = document.getElementById('godImportSourceId');
    if (selectEl) {
        if (sourceEvents.length === 0) {
            selectEl.innerHTML = '<option value="">-- Belum ada event lain --</option>';
        } else {
            selectEl.innerHTML = '<option value="">-- Pilih Event Sumber --</option>' +
                sourceEvents.map(item =>
                    `<option value="${item.id}">#${item.id} — ${escapeHtml(item.event_name || 'Tanpa Nama')} (${escapeHtml(item.subdomain || '-')})</option>`
                ).join('');
        }
        selectEl.value = '';
    }

    document.getElementById('godImportCopyKu').checked = true;
    document.getElementById('godImportCopyLomba').checked = true;
    document.getElementById('godImportCopyRegs').checked = true;
    const chkSkip = document.getElementById('godImportSkipDup');
    if (chkSkip) { chkSkip.disabled = false; chkSkip.checked = true; }
    const chkSync = document.getElementById('godImportSyncDocs');
    if (chkSync) { chkSync.disabled = false; chkSync.checked = false; }
    document.getElementById('godImportResetPayment').checked = false;
    document.getElementById('godImportReplaceRegs').checked = false;

    const statusBox = document.getElementById('godImportStatusLog');
    if (statusBox) {
        statusBox.classList.add('hidden');
        statusBox.textContent = '';
    }

    const regOpts = document.getElementById('godImportRegOptions');
    if (regOpts) regOpts.classList.remove('hidden');

    document.getElementById('modalGodImportEvent').classList.remove('hidden');
    await window.previewGodImportSource();
};

window.closeGodImportEventModal = () => {
    if (godImportInProgress) {
        alert('Proses import sedang berjalan. Tunggu sampai selesai terlebih dahulu.');
        return;
    }
    const modal = document.getElementById('modalGodImportEvent');
    if (modal) modal.classList.add('hidden');
    activeGodImportTargetEvent = null;
};

window.previewGodImportSource = async () => {
    const previewBox = document.getElementById('godImportPreviewBox');
    const btnRun = document.getElementById('btnRunGodImport');
    if (!previewBox || !activeGodImportTargetEvent) return;

    const rawVal = document.getElementById('godImportSourceId')?.value || '';
    if (!rawVal) {
        previewBox.innerHTML = '<span class="text-slate-400">Pilih event sumber dari dropdown di atas untuk melihat ringkasan data.</span>';
        if (btnRun) btnRun.disabled = true;
        return;
    }

    const sourceId = parseInt(rawVal, 10);
    const targetId = Number(activeGodImportTargetEvent.id);

    if (!Number.isInteger(sourceId) || sourceId <= 0) {
        previewBox.innerHTML = '<span class="text-red-400 font-bold">Pilih event sumber yang valid.</span>';
        if (btnRun) btnRun.disabled = true;
        return;
    }

    if (sourceId === targetId) {
        previewBox.innerHTML = '<span class="text-red-400 font-bold">⛔ Event sumber tidak boleh sama dengan event tujuan.</span>';
        if (btnRun) btnRun.disabled = true;
        return;
    }

    previewBox.innerHTML = '<span class="text-slate-400">⏳ Mengecek data sumber &amp; tujuan (ringan)...</span>';
    if (btnRun) btnRun.disabled = true;

    try {
        const { data: srcEvent, error: errSrc } = await supabaseClient
            .from('events')
            .select('id, event_name, subdomain, config_ku, config_gaya, config_estafet')
            .eq('id', sourceId)
            .maybeSingle();

        if (errSrc) throw errSrc;
        if (!srcEvent) {
            previewBox.innerHTML = `<span class="text-red-400 font-bold">Event sumber #${sourceId} tidak ditemukan.</span>`;
            return;
        }

        const [{ count: srcRegCount, error: errCntSrc }, { count: tgtRegCount, error: errCntTgt }] = await Promise.all([
            supabaseClient.from('event_registrations').select('id', { count: 'exact', head: true }).eq('event_id', sourceId),
            supabaseClient.from('event_registrations').select('id', { count: 'exact', head: true }).eq('event_id', targetId)
        ]);

        if (errCntSrc) throw errCntSrc;
        if (errCntTgt) throw errCntTgt;

        const kuCount = Array.isArray(srcEvent.config_ku) ? srcEvent.config_ku.length : 0;
        const gayaCount = Array.isArray(srcEvent.config_gaya) ? srcEvent.config_gaya.length : 0;
        const jarakAktifCount = countActiveJarak(srcEvent.config_gaya);
        const estafetCount = Array.isArray(srcEvent.config_estafet) ? srcEvent.config_estafet.length : 0;

        previewBox.innerHTML = `
            <p class="font-extrabold text-white">${escapeHtml(srcEvent.event_name)} <span class="font-mono text-amber-400">(#${srcEvent.id})</span></p>
            <p class="font-mono text-[11px] text-cyan-400 mb-2">${escapeHtml(srcEvent.subdomain || '-')}.f1swimming.com</p>
            <div class="grid grid-cols-2 gap-1.5 text-[11px]">
                <div class="bg-slate-900 border border-slate-800 rounded-lg p-2">Blok KU: <strong class="text-white">${kuCount}</strong></div>
                <div class="bg-slate-900 border border-slate-800 rounded-lg p-2">Gaya / Jarak: <strong class="text-white">${gayaCount} / ${jarakAktifCount} aktif</strong></div>
                <div class="bg-slate-900 border border-slate-800 rounded-lg p-2">Estafet: <strong class="text-white">${estafetCount}</strong></div>
                <div class="bg-slate-900 border border-slate-800 rounded-lg p-2">Peserta Sumber: <strong class="text-emerald-400">${srcRegCount ?? 0}</strong></div>
            </div>
            <p class="text-[11px] text-slate-400 mt-2">Peserta saat ini di event tujuan (#${targetId}): <strong class="text-white">${tgtRegCount ?? 0}</strong> baris</p>
        `;
        if (btnRun) btnRun.disabled = false;
    } catch (err) {
        previewBox.innerHTML = `<span class="text-red-400 font-bold">Gagal cek data: ${escapeHtml(err.message)}</span>`;
    }
};

window.executeGodImportEvent = async () => {
    if (godImportInProgress || !activeGodImportTargetEvent) return;

    const rawVal = document.getElementById('godImportSourceId')?.value || '';
    const sourceId = parseInt(rawVal, 10);
    const targetId = Number(activeGodImportTargetEvent.id);
    const targetName = activeGodImportTargetEvent.event_name || `Event #${targetId}`;
    const targetSub = activeGodImportTargetEvent.subdomain || '-';

    const copyKu = document.getElementById('godImportCopyKu').checked;
    const copyLomba = document.getElementById('godImportCopyLomba').checked;
    const copyRegs = document.getElementById('godImportCopyRegs').checked;
    const skipDup = document.getElementById('godImportSkipDup').checked;
    const syncDocs = Boolean(document.getElementById('godImportSyncDocs')?.checked);
    const resetPayment = document.getElementById('godImportResetPayment').checked;
    const replaceRegs = document.getElementById('godImportReplaceRegs').checked;
    const effectiveSyncDocs = copyRegs && skipDup && !replaceRegs && !resetPayment && syncDocs;

    if (!Number.isInteger(sourceId) || sourceId <= 0) {
        return alert('Pilih event sumber terlebih dahulu.');
    }
    if (sourceId === targetId) {
        return alert('Event sumber tidak boleh sama dengan event tujuan.');
    }
    if (!copyKu && !copyLomba && !copyRegs) {
        return alert('Centang minimal satu jenis data yang ingin disalin.');
    }

    const bagianList = [
        copyKu ? '• Blok KU (config_ku)' : null,
        copyLomba ? '• Nomor Lomba & Estafet (config_gaya & config_estafet)' : null,
        copyRegs ? `• Data Peserta (event_registrations)${replaceRegs ? ' [REPLACE]' : (skipDup ? (effectiveSyncDocs ? ' [Skip Duplikat + Sync Bayar/Akta/Struk]' : ' [Skip Duplikat]') : '')}${resetPayment ? ' [Reset ke Belum Bayar]' : ''}` : null
    ].filter(Boolean).join('\n');

    if (!confirm(`Salin data dari Event #${sourceId} ke:\n👉 ${targetName} (#${targetId} • ${targetSub}.f1swimming.com)\n\nYang disalin:\n${bagianList}\n\nIdentitas, banner, config, form origin & sertifikat tujuan TETAP aman.\n\nLanjutkan?`)) {
        return;
    }

    if (copyRegs && replaceRegs) {
        if (!confirm(`⚠️ KONFIRMASI HAPUS!\n\nMode Replace aktif: SEMUA peserta lama di "${targetName}" (#${targetId}) akan dihapus permanen sebelum salinan dari Event #${sourceId} dimasukkan.\n\nYakin lanjut?`)) {
            return;
        }
    }

    const btnRun = document.getElementById('btnRunGodImport');
    const btnCancel = document.getElementById('btnCancelGodImport');
    const btnPreview = document.getElementById('btnGodImportPreview');
    const origRunText = btnRun ? btnRun.innerText : '';

    godImportInProgress = true;
    if (btnRun) { btnRun.disabled = true; btnRun.innerText = '⏳ Memproses...'; }
    if (btnCancel) btnCancel.disabled = true;
    if (btnPreview) btnPreview.disabled = true;

    let currentStep = 'Baca event sumber';
    let deletedCount = 0;

    try {
        setGodImportStatus(`Mengambil data Event #${sourceId}...`);
        const { data: srcEvent, error: errSrc } = await supabaseClient
            .from('events')
            .select('id, event_name, config_ku, config_gaya, config_estafet')
            .eq('id', sourceId)
            .maybeSingle();

        if (errSrc) throw errSrc;
        if (!srcEvent) throw new Error(`Event sumber #${sourceId} tidak ditemukan.`);

        let srcRegs = [];
        if (copyRegs) {
            currentStep = 'Baca peserta sumber';
            setGodImportStatus(`Membaca daftar peserta Event #${sourceId}...`);
            srcRegs = await fetchAllRegsForImport(sourceId, 'full');
        }

        const eventPatch = {};
        if (copyKu) {
            eventPatch.config_ku = Array.isArray(srcEvent.config_ku) ? cloneJsonSafe(srcEvent.config_ku, []) : [];
        }
        if (copyLomba) {
            eventPatch.config_gaya = Array.isArray(srcEvent.config_gaya) ? cloneJsonSafe(srcEvent.config_gaya, []) : [];
            eventPatch.config_estafet = Array.isArray(srcEvent.config_estafet) ? cloneJsonSafe(srcEvent.config_estafet, []) : [];
        }

        if (Object.keys(eventPatch).length > 0) {
            currentStep = 'Update config event tujuan';
            setGodImportStatus('Menyalin Blok KU & Nomor Lomba ke event tujuan...');
            const { data: updatedRows, error: errUpEv } = await supabaseClient
                .from('events')
                .update(eventPatch)
                .eq('id', targetId)
                .select('id');

            if (errUpEv) throw errUpEv;
            if (!updatedRows || updatedRows.length === 0) {
                throw new Error('Update tabel events tidak mengubah baris apa pun. Cek RLS policy UPDATE tabel events di Supabase.');
            }
        }

        let insertedCount = 0;
        let skippedCount = 0;
        let syncedCount = 0;
        let syncedStatusCount = 0;
        let syncedStrukCount = 0;
        let syncedAktaCount = 0;
        const syncUpdates = [];

        if (copyRegs) {
            let rowsToInsert = srcRegs;

            if (replaceRegs) {
                currentStep = 'Backup peserta lama tujuan';
                setGodImportStatus(`Menyimpan backup sementara peserta Event #${targetId}...`);
                const oldBackup = await fetchAllRegsForImport(targetId, 'full');
                window.__godImportLastBackup = {
                    targetId,
                    savedAt: new Date().toISOString(),
                    rows: oldBackup
                };

                currentStep = 'Hapus peserta lama tujuan';
                deletedCount = await deleteAllRegsForEventBatched(
                    targetId,
                    (msg) => setGodImportStatus(msg),
                    25
                );
            } else if (skipDup && srcRegs.length > 0) {
                currentStep = effectiveSyncDocs ? 'Cek duplikat & diff sync' : 'Cek duplikat tujuan';
                setGodImportStatus(`Memeriksa duplikat${effectiveSyncDocs ? ' & perubahan bayar/akta/struk' : ''} di Event #${targetId}...`);
                const existingRows = await fetchAllRegsForImport(targetId, effectiveSyncDocs ? 'sync' : 'dedup');
                const existingBuckets = new Map();
                existingRows.forEach(row => {
                    const k = buildGodRegDedupKey(row);
                    if (!existingBuckets.has(k)) existingBuckets.set(k, []);
                    existingBuckets.get(k).push(row);
                });

                rowsToInsert = [];
                srcRegs.forEach(row => {
                    const k = buildGodRegDedupKey(row);
                    const bucket = existingBuckets.get(k);
                    if (bucket && bucket.length > 0) {
                        if (effectiveSyncDocs) {
                            let matchIdx = bucket.length > 1
                                ? bucket.findIndex(t =>
                                    String(t.status_pembayaran || '').trim() === String(row.status_pembayaran || '').trim() &&
                                    String(t.bukti_transfer_url || '').trim() === String(row.bukti_transfer_url || '').trim() &&
                                    String(t.akta_url || '').trim() === String(row.akta_url || '').trim()
                                )
                                : 0;
                            if (matchIdx < 0) matchIdx = 0;
                            const [targetRow] = bucket.splice(matchIdx, 1);
                            const { patch, fields } = buildGodRegSyncPatch(row, targetRow);
                            if (fields.length > 0) {
                                syncUpdates.push({ id: targetRow.id, patch, fields });
                            } else {
                                skippedCount++;
                            }
                        } else {
                            bucket.shift();
                            skippedCount++;
                        }
                    } else {
                        rowsToInsert.push(row);
                    }
                });
            }

            const payloadRows = rowsToInsert.map(r => {
                const obj = {
                    event_id: targetId,
                    f1_id: r.f1_id ?? null,
                    klub_asal: r.klub_asal,
                    nama_peserta: r.nama_peserta,
                    tanggal_lahir: r.tanggal_lahir,
                    gender: r.gender,
                    kelompok_umur: r.kelompok_umur,
                    nomor_lomba: Array.isArray(r.nomor_lomba) ? cloneJsonSafe(r.nomor_lomba, []) : [],
                    akta_url: r.akta_url ?? null,
                    total_biaya: Number.isFinite(Number(r.total_biaya)) ? Math.round(Number(r.total_biaya)) : 0,
                    status_pembayaran: resetPayment ? 'Belum Bayar' : (r.status_pembayaran ?? 'Menunggu Konfirmasi'),
                    bukti_transfer_url: resetPayment ? null : (r.bukti_transfer_url ?? null),
                    whatsapp_tamu: r.whatsapp_tamu ?? null
                };
                if (r.created_at) obj.created_at = r.created_at;
                return obj;
            });

            currentStep = 'Insert peserta baru';
            const batchSize = 50;
            const totalBatch = Math.ceil(payloadRows.length / batchSize);
            for (let i = 0; i < payloadRows.length; i += batchSize) {
                const batch = payloadRows.slice(i, i + batchSize);
                const batchNo = Math.floor(i / batchSize) + 1;
                setGodImportStatus(`Menyalin peserta batch ${batchNo}/${totalBatch} (${Math.min(i + batchSize, payloadRows.length)}/${payloadRows.length})...`);
                const { error: errIns } = await supabaseClient
                    .from('event_registrations')
                    .insert(batch);
                if (errIns) {
                    throw new Error(`Gagal insert batch ${batchNo} (${insertedCount} baris sebelumnya sudah masuk): ${errIns.message}`);
                }
                insertedCount += batch.length;
            }

            if (effectiveSyncDocs && syncUpdates.length > 0) {
                currentStep = 'Sync status bayar, akta & struk';
                const syncBatchSize = 5;
                const totalSyncBatch = Math.ceil(syncUpdates.length / syncBatchSize);
                for (let i = 0; i < syncUpdates.length; i += syncBatchSize) {
                    const chunk = syncUpdates.slice(i, i + syncBatchSize);
                    const batchNo = Math.floor(i / syncBatchSize) + 1;
                    setGodImportStatus(`Menyinkronkan bayar/akta/struk batch ${batchNo}/${totalSyncBatch} (${Math.min(i + syncBatchSize, syncUpdates.length)}/${syncUpdates.length})...`);
                    const results = await Promise.allSettled(chunk.map(async (item) => {
                        const { data: updatedRow, error: errSync } = await supabaseClient
                            .from('event_registrations')
                            .update(item.patch)
                            .eq('event_id', targetId)
                            .eq('id', item.id)
                            .select('id');
                        if (errSync) {
                            throw new Error(`#${item.id}: ${errSync.message}`);
                        }
                        if (!updatedRow || updatedRow.length === 0) {
                            throw new Error(`#${item.id}: 0 baris terubah (cek RLS policy UPDATE event_registrations)`);
                        }
                        return item;
                    }));

                    const firstFail = results.find(r => r.status === 'rejected');
                    results.forEach(r => {
                        if (r.status === 'fulfilled') {
                            syncedCount++;
                            if (r.value.fields.includes('status')) syncedStatusCount++;
                            if (r.value.fields.includes('struk')) syncedStrukCount++;
                            if (r.value.fields.includes('akta')) syncedAktaCount++;
                        }
                    });
                    if (firstFail) {
                        throw new Error(`Gagal sync batch ${batchNo} (${syncedCount} baris sebelumnya sudah tersync): ${firstFail.reason?.message || firstFail.reason}`);
                    }
                }
            }
        }

        const ringkasan = [
            `✅ Import selesai dari Event #${sourceId} ke ${targetName} (#${targetId})`,
            copyKu ? `• Blok KU: tersalin (${Array.isArray(srcEvent.config_ku) ? srcEvent.config_ku.length : 0})` : null,
            copyLomba ? `• Nomor Lomba: tersalin (${Array.isArray(srcEvent.config_gaya) ? srcEvent.config_gaya.length : 0} gaya, ${Array.isArray(srcEvent.config_estafet) ? srcEvent.config_estafet.length : 0} estafet)` : null,
            copyRegs ? (
                effectiveSyncDocs
                    ? `• Peserta: ${insertedCount} ditambahkan, ${syncedCount} di-sync (Status: ${syncedStatusCount}, Struk: ${syncedStrukCount}, Akta: ${syncedAktaCount}), ${skippedCount} dilewati (sudah sama)`
                    : `• Peserta: ${replaceRegs ? `${deletedCount} lama dihapus, ` : ''}${insertedCount} ditambahkan, ${skippedCount} dilewati (duplikat)`
            ) : null
        ].filter(Boolean).join('\n');

        setGodImportStatus(ringkasan, 'ok');
        await loadAdminData();
        godImportInProgress = false;
        await window.previewGodImportSource();
        alert(ringkasan);
    } catch (err) {
        const extra = deletedCount > 0 ? ` (backup lama tersimpan di window.__godImportLastBackup)` : '';
        const detail = `[Tahap: ${currentStep}] ${err.message}${extra}`;
        console.error('Gagal import event:', detail, err);
        setGodImportStatus(`❌ Gagal: ${detail}`, 'error');
        alert('Gagal import event: ' + detail);
    } finally {
        godImportInProgress = false;
        if (btnRun) { btnRun.disabled = false; btnRun.innerText = origRunText || '🚀 Jalankan Import'; }
        if (btnCancel) btnCancel.disabled = false;
        if (btnPreview) btnPreview.disabled = false;
    }
};

function bindGodImportUiToggles() {
    const chkCopyRegs = document.getElementById('godImportCopyRegs');
    const regOpts = document.getElementById('godImportRegOptions');
    const chkReplace = document.getElementById('godImportReplaceRegs');
    const chkSkipDup = document.getElementById('godImportSkipDup');
    const chkSyncDocs = document.getElementById('godImportSyncDocs');
    const chkResetPay = document.getElementById('godImportResetPayment');

    const syncUiState = () => {
        if (!chkSyncDocs) return;
        const blocked = Boolean(chkReplace?.checked || chkResetPay?.checked);
        if (blocked || (chkSkipDup && !chkSkipDup.checked)) {
            chkSyncDocs.checked = false;
            chkSyncDocs.disabled = true;
        } else {
            chkSyncDocs.disabled = false;
        }
    };

    if (chkCopyRegs && regOpts && !chkCopyRegs.dataset.bound) {
        chkCopyRegs.dataset.bound = '1';
        chkCopyRegs.addEventListener('change', () => {
            regOpts.classList.toggle('hidden', !chkCopyRegs.checked);
        });
    }
    if (chkReplace && chkSkipDup && !chkReplace.dataset.bound) {
        chkReplace.dataset.bound = '1';
        chkReplace.addEventListener('change', () => {
            if (chkReplace.checked) {
                chkSkipDup.checked = false;
                chkSkipDup.disabled = true;
            } else {
                chkSkipDup.disabled = false;
                chkSkipDup.checked = true;
            }
            syncUiState();
        });
    }
    if (chkSkipDup && !chkSkipDup.dataset.boundSync) {
        chkSkipDup.dataset.boundSync = '1';
        chkSkipDup.addEventListener('change', syncUiState);
    }
    if (chkResetPay && !chkResetPay.dataset.boundSync) {
        chkResetPay.dataset.boundSync = '1';
        chkResetPay.addEventListener('change', syncUiState);
    }
    syncUiState();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindGodImportUiToggles);
} else {
    bindGodImportUiToggles();
}
