import { supabaseClient } from './supabase.js';

let eventsData = [];
let filteredEvents = [];
let currentSelectedEventId = null;
let masterSponsors = [];
let eventSponsorTiers = {};

const SPONSOR_TIER_META = {
    main: {
        label: 'MAIN SPONSOR',
        short: '👑 Main',
        quota: 2,
        rank: 1,
        badgeCls: 'bg-amber-400 text-slate-950 border-amber-300',
        cardCls: 'border-amber-400 ring-1 ring-amber-400/50',
        hint: 'Placement XL: Presented By di Cover Buku Acara & Handbook, Header Halaman Isi Buku Acara, Jembatan Start, Jersey, Merch, Entrance 3D, UPP Booth, Umbul-umbul, Free Booth 3x3m VIP.'
    },
    platinum: {
        label: 'PLATINUM',
        short: '💎 Platinum',
        quota: 4,
        rank: 2,
        badgeCls: 'bg-cyan-400 text-slate-950 border-cyan-300',
        cardCls: 'border-cyan-400/80',
        hint: 'Placement L: Platinum Partners Cover Buku Acara & Handbook, Banner Sesi, Live Result & Medal Standing semua nomor, Jembatan Start, Jersey, Entrance 3D, UPP Booth, Free Booth 3x3m.'
    },
    gold: {
        label: 'GOLD',
        short: '🥇 Gold',
        quota: 8,
        rank: 3,
        badgeCls: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
        cardCls: 'border-yellow-500/60',
        hint: 'Placement M: Gold Partners Buku Acara & Handbook, Live Result & Medal Standing (50% nomor), Jersey Panitia, Entrance 3D, UPP Booth, Umbul-umbul, + Free Booth 3x3m.'
    },
    silver: {
        label: 'SILVER',
        short: '🥈 Silver',
        quota: 16,
        rank: 4,
        badgeCls: 'bg-slate-600 text-slate-100 border-slate-400/50',
        cardCls: 'border-slate-500',
        hint: 'Placement S: Supporting Partner Buku Acara & Handbook, Live Result (5-10 nomor), Wall of Fame Entrance 3D, UPP Booth, Umbul-umbul Venue, & Adlibs MC 4x.'
    },
    bronze: {
        label: 'BRONZE (IN-KIND)',
        short: '🥉 Bronze',
        quota: 32,
        rank: 5,
        badgeCls: 'bg-orange-900/60 text-orange-200 border-orange-500/40',
        cardCls: 'border-orange-500/50',
        hint: 'Produk In-Kind / Konsumsi / Voucher: Logo Supporting Partner di Buku Acara, Sticky Bar Live Result, Entrance 3D, UPP Booth, & Adlibs MC 2x.'
    }
};

function normalizeTierKey(raw) {
    const k = String(raw || '').toLowerCase().trim();
    return SPONSOR_TIER_META[k] ? k : 'silver';
}

function getTierQuotaCounts() {
    const counts = { main: 0, platinum: 0, gold: 0, silver: 0, bronze: 0 };
    Object.values(eventSponsorTiers || {}).forEach(t => {
        const key = normalizeTierKey(t);
        counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
}

function updateTierFormHelper() {
    const sel = document.getElementById('inputSponsorTier');
    const hintEl = document.getElementById('tierPlacementHint');
    const quotaEl = document.getElementById('tierQuotaSummary');
    if (!sel) return;
    const key = normalizeTierKey(sel.value);
    const meta = SPONSOR_TIER_META[key];
    const counts = getTierQuotaCounts();
    if (hintEl) hintEl.textContent = meta.hint;
    if (quotaEl) {
        const used = counts[key] || 0;
        const isFull = used >= meta.quota;
        quotaEl.textContent = `Terisi: ${used} / ${meta.quota} Slot${isFull ? ' (PENUH)' : ''}`;
        quotaEl.className = isFull ? 'text-[10px] font-black text-red-400' : 'text-[10px] font-bold text-emerald-400';
    }
}

function ensureTierSelectorUI() {
    if (document.getElementById('inputSponsorTier')) return;
    const urlInput = document.getElementById('inputSponsorUrl');
    const anchor = urlInput ? (urlInput.closest('div') || urlInput) : null;
    if (!anchor || !anchor.parentNode) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'mt-3 bg-slate-900/90 border border-amber-500/40 rounded-xl p-3 space-y-2';
    wrapper.innerHTML = `
        <div class="flex items-center justify-between gap-2">
            <label for="inputSponsorTier" class="block text-xs font-black text-amber-400 uppercase tracking-wider">
                🏆 Pilih Tier Sponsorship (5 Paket)
            </label>
            <span id="tierQuotaSummary" class="text-[10px] font-bold text-slate-400"></span>
        </div>
        <select id="inputSponsorTier" class="w-full px-3 py-2.5 bg-slate-800 border border-slate-600 rounded-lg text-xs font-black text-white outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer">
            <option value="main">👑 1. MAIN SPONSOR (2 Slot • Presented By / Cover XL)</option>
            <option value="platinum">💎 2. PLATINUM SPONSOR (4 Slot • Co-Sponsor / Logo L)</option>
            <option value="gold">🥇 3. GOLD SPONSOR (8 Slot • Official Partner / Free Booth 3×3m)</option>
            <option value="silver" selected>🥈 4. SILVER SPONSOR (16 Slot • Supporting Partner / Logo S)</option>
            <option value="bronze">🥉 5. BRONZE SPONSOR (32 Slot • Produk In-Kind / Konsumsi)</option>
        </select>
        <p id="tierPlacementHint" class="text-[10px] text-slate-400 leading-relaxed"></p>
    `;
    anchor.parentNode.insertBefore(wrapper, anchor.nextSibling);
    document.getElementById('inputSponsorTier').addEventListener('change', updateTierFormHelper);
    updateTierFormHelper();
}

async function persistEventSponsorState(eventId, sponsorIds, tierMap) {
    const cleanMap = {};
    (sponsorIds || []).forEach(id => {
        cleanMap[String(id)] = normalizeTierKey(tierMap[String(id)]);
    });

    const sortedIds = [...(sponsorIds || [])].sort((a, b) => {
        const ra = SPONSOR_TIER_META[cleanMap[String(a)]]?.rank ?? 9;
        const rb = SPONSOR_TIER_META[cleanMap[String(b)]]?.rank ?? 9;
        return ra - rb;
    });

    const { data: linkData } = await supabaseClient
        .from('event_sponsors')
        .select('*')
        .eq('event_id', eventId)
        .maybeSingle();

    if (linkData) {
        const { error: upErr } = await supabaseClient
            .from('event_sponsors')
            .update({ sponsor_ids: sortedIds, sponsor_tiers: cleanMap })
            .eq('id', linkData.id);
        if (upErr) {
            await supabaseClient
                .from('event_sponsors')
                .update({ sponsor_ids: sortedIds })
                .eq('id', linkData.id);
        }
    } else if (sortedIds.length > 0) {
        const { error: insErr } = await supabaseClient
            .from('event_sponsors')
            .insert([{ event_id: eventId, sponsor_ids: sortedIds, sponsor_tiers: cleanMap }]);
        if (insErr) {
            await supabaseClient
                .from('event_sponsors')
                .insert([{ event_id: eventId, sponsor_ids: sortedIds }]);
        }
    }

    const { data: evRow } = await supabaseClient
        .from('events')
        .select('config')
        .eq('id', eventId)
        .single();
    const nextConfig = {
        ...(evRow?.config || {}),
        sponsor_tiers: cleanMap
    };
    await supabaseClient
        .from('events')
        .update({ config: nextConfig })
        .eq('id', eventId);

    eventSponsorTiers = cleanMap;
    return sortedIds;
}

// Variabel Kontrol Filter Bank Sponsor
let bankSearchQuery = '';
let bankFilterType = 'default';

let reusedLogoUrl = null;
let reusedCoverUrl = null;

document.addEventListener('DOMContentLoaded', async () => {
    
    if (sessionStorage.getItem('aztec_key') !== 'buka_sesame') {
        document.body.innerHTML = `
            <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#fbbf24;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
                <span style="font-size:6rem;margin-bottom:20px;">🛑</span>
                <h1 style="font-size:3rem;font-weight:900;text-transform:uppercase;">Boss pliss jangan lewat sini 🤣</h1>
            </div>`;
        setTimeout(() => window.location.replace('/dashboard.html'), 2500);
        return;
    }

    try {
        const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
        if (sessionError || !session) return window.location.replace('/auth.html');


        // 1. Tarik Events
        const { data: events, error: errEvents } = await supabaseClient
            .from('events')
            .select('id, event_name, subdomain, kota, provinsi')
            .order('id', { ascending: false });

        if (errEvents) throw errEvents;

        // 2. Tarik Event Sponsors (Arsitektur Baru)
        const { data: eventSponsors, error: errSponsors } = await supabaseClient
            .from('event_sponsors')
            .select('*');

        // 3. Gabungkan hitungan sponsor ke eventsData
        eventsData = events.map(ev => {
            const link = eventSponsors?.find(es => es.event_id === ev.id);
            ev.sponsor_count = (link && link.sponsor_ids) ? link.sponsor_ids.length : 0;
            return ev;
        });

        filteredEvents = [...eventsData];
        renderEventTable();
        
        // Listener untuk Search & Filter Bank
        document.getElementById('searchSponsorBank').addEventListener('input', (e) => {
            bankSearchQuery = e.target.value.toLowerCase();
            renderMasterBank();
        });

        document.getElementById('filterSponsorBank').addEventListener('change', (e) => {
            bankFilterType = e.target.value;
            renderMasterBank();
        });

        await loadMasterBank();
        ensureTierSelectorUI();

    } catch (err) {
        alert("Sistem Error: " + err.message);
    }
});

document.getElementById('searchEvent').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    filteredEvents = eventsData.filter(ev => 
        (ev.event_name && ev.event_name.toLowerCase().includes(query)) ||
        (ev.kota && ev.kota.toLowerCase().includes(query)) ||
        (ev.subdomain && ev.subdomain.toLowerCase().includes(query))
    );
    renderEventTable();
});

function renderEventTable() {
    const tbody = document.getElementById('eventTableBody');
    tbody.innerHTML = '';

    if (filteredEvents.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-slate-500 italic">Tidak ada event yang ditemukan.</td></tr>`;
        return;
    }

    filteredEvents.forEach((ev, index) => {
        const statusBadge = ev.sponsor_count > 0 
            ? `<span class="bg-emerald-900/40 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest">${ev.sponsor_count} SPONSOR</span>`
            : `<span class="bg-slate-800 text-slate-500 border border-slate-700 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest">KOSONG</span>`;
        
        const isSelected = currentSelectedEventId == ev.id;
        const rowClass = isSelected 
            ? "bg-amber-900/20 border-l-4 border-amber-500 transition-colors" 
            : "hover:bg-slate-800/50 transition-colors cursor-pointer border-l-4 border-transparent";

        const tr = document.createElement('tr');
        tr.className = rowClass;
        tr.onclick = () => window.pilihEventLomba(ev.id);
        
        tr.innerHTML = `
            <td class="p-4 text-center text-slate-500 font-bold">${index + 1}</td>
            <td class="p-4">
                <p class="font-bold text-slate-200 text-sm truncate max-w-[300px]">${ev.event_name}</p>
            </td>
            <td class="p-4">
                <div class="flex flex-col gap-0.5">
                    <span class="text-[10px] text-blue-400 font-mono bg-blue-900/20 px-1.5 py-0.5 rounded w-fit">${ev.subdomain}.funswimming.my.id</span>
                    <span class="text-[10px] text-slate-500 font-medium">${ev.kota || ''}, ${ev.provinsi || ''}</span>
                </div>
            </td>
            <td class="p-4 text-center">${statusBadge}</td>
            <td class="p-4 text-center">
                <button class="bg-slate-700 hover:bg-amber-600 text-white font-bold py-1.5 px-3 rounded-lg text-xs transition-colors shadow-sm">
                    ${isSelected ? 'Dipilih' : 'Suntik'}
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.pilihEventLomba = function(eventId) {
    currentSelectedEventId = eventId;
    renderEventTable(); 

    const event = eventsData.find(ev => ev.id == eventId);
    if (!event) return;

    document.getElementById('labelSelectedEvent').innerText = event.event_name;

    reusedLogoUrl = null;
    reusedCoverUrl = null;
    document.getElementById('inputSponsorName').value = '';
    document.getElementById('inputSponsorUrl').value = '';
    document.getElementById('uploadLogo').value = '';
    document.getElementById('uploadCover').value = '';
    document.getElementById('previewLogo').classList.add('hidden');
    document.getElementById('previewCover').classList.add('hidden');
    document.getElementById('statusMsg').classList.add('hidden');
    ensureTierSelectorUI();
    const tierSel = document.getElementById('inputSponsorTier');
    if (tierSel) tierSel.value = 'silver';

    renderActiveSponsors();

    const workspace = document.getElementById('adsWorkspace');
    workspace.classList.remove('hidden');
    workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

async function renderActiveSponsors() {
    const grid = document.getElementById('activeSponsorsGrid');
    grid.innerHTML = '<p class="text-xs text-slate-500 col-span-full">Memuat...</p>';

    const [{ data: linkData }, { data: evData }] = await Promise.all([
        supabaseClient.from('event_sponsors').select('*').eq('event_id', currentSelectedEventId).maybeSingle(),
        supabaseClient.from('events').select('config').eq('id', currentSelectedEventId).maybeSingle()
    ]);

    if (!linkData || !linkData.sponsor_ids || linkData.sponsor_ids.length === 0) {
        eventSponsorTiers = {};
        updateTierFormHelper();
        grid.innerHTML = '<p class="text-xs text-slate-500 italic col-span-full">Belum ada sponsor yang disuntikkan ke event ini.</p>';
        return;
    }

    const storedTiers = {
        ...(evData?.config?.sponsor_tiers || {}),
        ...(linkData?.sponsor_tiers || {})
    };

    const activeIds = linkData.sponsor_ids;
    eventSponsorTiers = {};
    activeIds.forEach(id => {
        eventSponsorTiers[String(id)] = normalizeTierKey(storedTiers[String(id)]);
    });
    updateTierFormHelper();

    const activeSponsors = masterSponsors
        .filter(s => activeIds.includes(s.id))
        .sort((a, b) => {
            const ra = SPONSOR_TIER_META[eventSponsorTiers[String(a.id)]]?.rank ?? 9;
            const rb = SPONSOR_TIER_META[eventSponsorTiers[String(b.id)]]?.rank ?? 9;
            return ra - rb;
        });

    const counts = getTierQuotaCounts();
    grid.innerHTML = `
        <div class="col-span-full bg-slate-900/90 border border-slate-700 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <span class="font-black text-slate-300 uppercase tracking-wider">Kuota Terisi:</span>
            <div class="flex flex-wrap gap-1.5 font-black">
                <span class="px-2 py-0.5 rounded bg-amber-400 text-slate-950">👑 Main: ${counts.main}/2</span>
                <span class="px-2 py-0.5 rounded bg-cyan-400 text-slate-950">💎 Platinum: ${counts.platinum}/4</span>
                <span class="px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">🥇 Gold: ${counts.gold}/8</span>
                <span class="px-2 py-0.5 rounded bg-slate-700 text-slate-200">🥈 Silver: ${counts.silver}/16</span>
                <span class="px-2 py-0.5 rounded bg-orange-900/60 text-orange-200 border border-orange-500/40">🥉 Bronze: ${counts.bronze}/32</span>
            </div>
        </div>
    `;

    activeSponsors.forEach(sponsor => {
        const tierKey = eventSponsorTiers[String(sponsor.id)] || 'silver';
        const meta = SPONSOR_TIER_META[tierKey];
        const tierOpts = Object.entries(SPONSOR_TIER_META).map(([k, m]) =>
            `<option value="${k}" ${k === tierKey ? 'selected' : ''}>${m.short}</option>`
        ).join('');

        grid.innerHTML += `
            <div class="relative bg-slate-800 rounded-lg p-2 border ${meta.cardCls} shadow-md flex flex-col justify-between gap-1.5">
                <button onclick="removeSponsorFromEvent(${sponsor.id})" class="absolute -top-2 -right-2 bg-red-600 hover:bg-red-500 text-white p-1 rounded-full z-10 shadow" title="Cabut dari Event">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                <div class="text-center">
                    <span class="inline-block px-1.5 py-0.5 rounded border text-[8px] font-black uppercase tracking-wider ${meta.badgeCls}">${meta.label}</span>
                </div>
                <div class="h-10 w-full flex items-center justify-center overflow-hidden bg-white rounded">
                    <img src="${sponsor.logo_url || '/images/logo.png'}" class="h-full w-full object-contain p-1">
                </div>
                <p class="text-[9px] font-black text-slate-200 truncate text-center">${sponsor.sponsor_name}</p>
                <select onchange="window.updateActiveSponsorTier(${sponsor.id}, this.value)" class="w-full bg-slate-900 border border-slate-600 rounded px-1.5 py-1 text-[9px] font-black text-amber-300 outline-none cursor-pointer">
                    ${tierOpts}
                </select>
            </div>
        `;
    });
}

window.updateActiveSponsorTier = async function(sponsorId, newTier) {
    if (!currentSelectedEventId) return;
    try {
        const { data: linkData } = await supabaseClient.from('event_sponsors').select('*').eq('event_id', currentSelectedEventId).single();
        if (!linkData) return;
        const nextMap = { ...eventSponsorTiers, [String(sponsorId)]: normalizeTierKey(newTier) };
        await persistEventSponsorState(currentSelectedEventId, linkData.sponsor_ids || [], nextMap);
        await renderActiveSponsors();
    } catch (e) {
        alert("Gagal mengubah tier sponsor: " + e.message);
    }
};

window.removeSponsorFromEvent = async function(sponsorId) {
    if(!confirm("Cabut sponsor ini dari event?")) return;
    try {
        const { data: linkData } = await supabaseClient.from('event_sponsors').select('*').eq('event_id', currentSelectedEventId).single();
        if (linkData) {
            const newIds = (linkData.sponsor_ids || []).filter(id => id !== sponsorId);
            const nextMap = { ...eventSponsorTiers };
            delete nextMap[String(sponsorId)];
            await persistEventSponsorState(currentSelectedEventId, newIds, nextMap);

            const eventIndex = eventsData.findIndex(ev => ev.id == currentSelectedEventId);
            if (eventIndex !== -1) eventsData[eventIndex].sponsor_count = newIds.length;

            renderActiveSponsors();
            renderEventTable();
        }
    } catch(e) { alert("Error: " + e.message); }
}

async function loadMasterBank() {
    try {
        const { data, error } = await supabaseClient
            .from('master_sponsors')
            .select('*')
            .order('id', { ascending: false });
            
        if (error) throw error;
        masterSponsors = data || [];
        
        document.getElementById('bankCounter').innerText = `${masterSponsors.length} Total Brand`;
        
        // Panggil render terpisah biar bisa dipake buat filter
        renderMasterBank();
    } catch (err) { console.error("Gagal load Master Bank:", err); }
}

function renderMasterBank() {
    const container = document.getElementById('sponsorBankContainer');
    
    // LOGIKA FILTER DAN SEARCH
    let filtered = masterSponsors.filter(sp => {
        let matchType = false;
        
        // 1. Cek Kasta
        if (bankFilterType === 'default') {
            matchType = (sp.sponsor_type === 'scs_partner' || sp.sponsor_type === 'corporate');
        } else if (bankFilterType === 'all') {
            matchType = true;
        } else {
            matchType = (sp.sponsor_type === bankFilterType);
        }

        // 2. Cek Search Query
        let matchSearch = true;
        if (bankSearchQuery) {
            matchSearch = sp.sponsor_name && sp.sponsor_name.toLowerCase().includes(bankSearchQuery);
        }

        return matchType && matchSearch;
    });

    if (filtered.length === 0) {
        container.innerHTML = '<p class="text-sm text-slate-500 italic col-span-full py-4 text-center">Tidak ada brand yang sesuai dengan filter/pencarian Anda.</p>';
        return;
    }

    container.innerHTML = '';
    filtered.forEach(sponsor => {
        const sponsorDataString = encodeURIComponent(JSON.stringify(sponsor));
        
        // Kasih titik warna kecil di ujung kartu biar admin tau kasta-nya walau lagi di filter All
        let dotColor = 'bg-slate-500';
        if (sponsor.sponsor_type === 'scs_partner') dotColor = 'bg-emerald-500';
        else if (sponsor.sponsor_type === 'corporate') dotColor = 'bg-blue-500';
        else if (sponsor.sponsor_type === 'high_potential') dotColor = 'bg-amber-500';

        container.innerHTML += `
            <div class="relative bg-slate-800 rounded-xl p-2 hover:ring-2 hover:ring-amber-500 transition-all shadow-md group border border-slate-700">
                <div class="absolute top-0 left-0 ${dotColor} w-2 h-2 rounded-full m-2 shadow-sm z-10" title="Kasta: ${sponsor.sponsor_type}"></div>
                <button onclick="hapusMasterSponsor(${sponsor.id}, '${sponsor.sponsor_name}', event)" class="absolute top-1 right-1 bg-red-600/90 hover:bg-red-500 text-white p-1 rounded z-20 opacity-0 group-hover:opacity-100 transition-opacity shadow" title="Hapus Sponsor dari Bank">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
                <div onclick="useMasterSponsor('${sponsorDataString}')" class="cursor-pointer">
                    <div class="h-14 w-full flex items-center justify-center mb-2 overflow-hidden bg-slate-900 rounded border border-slate-800 pt-2">
                        <img src="${sponsor.logo_url || '/images/logo.png'}" class="h-full w-full object-contain opacity-50 group-hover:opacity-100 transition-all">
                    </div>
                    <p class="text-[10px] font-black text-slate-300 truncate text-center">${sponsor.sponsor_name}</p>
                </div>
            </div>
        `;
    });
}

window.hapusMasterSponsor = async function(id, nama, event) {
    event.stopPropagation();
    if(!confirm(`PERHATIAN: Menghapus dari Master Bank tidak akan mencabut iklan yang sudah tayang di event.\n\nYakin hapus ${nama}?`)) return;
    try {
        const { error } = await supabaseClient.from('master_sponsors').delete().eq('id', id);
        if (error) throw error;
        await loadMasterBank(); 
    } catch (err) { alert("Gagal menghapus: " + err.message); }
};

window.useMasterSponsor = function(encodedData) {
    if (!currentSelectedEventId) {
        alert("Pilih Target Event di tabel atas terlebih dahulu!");
        return;
    }
    const sponsor = JSON.parse(decodeURIComponent(encodedData));
    
    document.getElementById('inputSponsorName').value = sponsor.sponsor_name || '';
    document.getElementById('inputSponsorUrl').value = sponsor.link_url || '';
    
    document.getElementById('uploadLogo').value = '';
    document.getElementById('uploadCover').value = '';
    
    reusedLogoUrl = sponsor.logo_url || '';
    reusedCoverUrl = sponsor.cover_url || '';
    
    const previewLogo = document.getElementById('previewLogo');
    if (reusedLogoUrl) {
        previewLogo.src = reusedLogoUrl;
        previewLogo.classList.remove('hidden');
    } else {
        previewLogo.src = '';
        previewLogo.classList.add('hidden');
    }
    
    const previewCover = document.getElementById('previewCover');
    if (reusedCoverUrl) {
        previewCover.src = reusedCoverUrl;
        previewCover.classList.remove('hidden');
    } else {
        previewCover.src = '';
        previewCover.classList.add('hidden');
    }

    ensureTierSelectorUI();
    const tierEl = document.getElementById('inputSponsorTier');
    if (tierEl) {
        tierEl.value = eventSponsorTiers[String(sponsor.id)] || 'silver';
        updateTierFormHelper();
    }
    document.getElementById('adsWorkspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    const statusMsg = document.getElementById('statusMsg');
    statusMsg.classList.remove('hidden');
    statusMsg.innerHTML = `✅ Form diisi dengan <b>${sponsor.sponsor_name}</b>. Klik tombol SUNTIKKAN di bawah!`;
    statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-emerald-900/30 text-emerald-400 block mt-4 border border-emerald-500/30";
};

function setupPreview(inputId, imgId, type) {
    document.getElementById(inputId).addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = document.getElementById(imgId);
                img.src = event.target.result;
                img.classList.remove('hidden');
                if (type === 'logo') reusedLogoUrl = null;
                if (type === 'cover') reusedCoverUrl = null;
                document.getElementById('statusMsg').classList.add('hidden');
            }
            reader.readAsDataURL(file);
        }
    });
}
setupPreview('uploadLogo', 'previewLogo', 'logo');
setupPreview('uploadCover', 'previewCover', 'cover');

async function uploadAdAsset(file, brandName, type) {
    const fileExt = file.name.split('.').pop();
    const fileName = `brand_${brandName.replace(/\s+/g, '_')}_${type}_${Date.now()}.${fileExt}`;
    const { error: uploadError } = await supabaseClient.storage.from('sponsor-ads').upload(fileName, file);
    if (uploadError) throw uploadError;
    const { data: urlData } = supabaseClient.storage.from('sponsor-ads').getPublicUrl(fileName);
    return urlData.publicUrl;
}

document.getElementById('btnSaveAds').addEventListener('click', async () => {
    if (!currentSelectedEventId) return alert("Pilih event dari tabel dulu!");

    const valName = document.getElementById('inputSponsorName').value.trim();
    const valLink = document.getElementById('inputSponsorUrl').value.trim();
    const fileLogo = document.getElementById('uploadLogo').files[0];
    const fileCover = document.getElementById('uploadCover').files[0];

    if (!valName) return alert("Nama sponsor wajib diisi!");

    const btn = document.getElementById('btnSaveAds');
    const statusMsg = document.getElementById('statusMsg');

    btn.innerHTML = "⏳ MENGUNGGAH & MENYUNTIK...";
    btn.disabled = true;
    btn.classList.add('opacity-50', 'cursor-not-allowed');
    statusMsg.classList.remove('hidden');
    statusMsg.innerText = "Memproses aset...";
    statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-amber-900/30 text-amber-400 block mt-4 border border-amber-500/30";

    try {
        let finalLogoUrl = reusedLogoUrl || '';
        let finalCoverUrl = reusedCoverUrl || '';

        if (fileLogo) finalLogoUrl = await uploadAdAsset(fileLogo, valName, 'logo');
        if (fileCover) finalCoverUrl = await uploadAdAsset(fileCover, valName, 'cover');

        // 1. Cek atau Bikin di Master Bank
        let insertedMasterId = null;
        let existingSponsor = masterSponsors.find(s => s.sponsor_name.toLowerCase() === valName.toLowerCase());

        if (existingSponsor) {
            let updateData = { link_url: valLink };
            if (fileLogo) updateData.logo_url = finalLogoUrl;
            if (fileCover) updateData.cover_url = finalCoverUrl;

            await supabaseClient.from('master_sponsors').update(updateData).eq('id', existingSponsor.id);
            insertedMasterId = existingSponsor.id;
        } else {
            const { data: newSponsor, error: insertErr } = await supabaseClient.from('master_sponsors').insert([{
                sponsor_name: valName, link_url: valLink, logo_url: finalLogoUrl, cover_url: finalCoverUrl
            }]).select().single();

            if (insertErr) throw insertErr;
            insertedMasterId = newSponsor.id;
        }

        // 2. Hubungkan ke event_sponsors & simpan Tier Sponsorship
        const selectedTier = normalizeTierKey(document.getElementById('inputSponsorTier')?.value || 'silver');
        const { data: linkData } = await supabaseClient.from('event_sponsors').select('*').eq('event_id', currentSelectedEventId).maybeSingle();

        let currentIds = linkData?.sponsor_ids ? [...linkData.sponsor_ids] : [];
        if (!currentIds.includes(insertedMasterId)) {
            currentIds.push(insertedMasterId);
        }
        const nextTierMap = {
            ...eventSponsorTiers,
            [String(insertedMasterId)]: selectedTier
        };
        const sortedIds = await persistEventSponsorState(currentSelectedEventId, currentIds, nextTierMap);
        const newCount = sortedIds.length;

        // 3. Refresh UI
        await loadMasterBank(); 
        
        const eventIndex = eventsData.findIndex(ev => ev.id == currentSelectedEventId);
        if (eventIndex !== -1) eventsData[eventIndex].sponsor_count = newCount;
        
        renderActiveSponsors();
        renderEventTable();

        statusMsg.innerText = "✅ BOOM! Sponsor berhasil ditambahkan ke Event!";
        statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-emerald-900/30 text-emerald-400 block mt-4 border border-emerald-500/30";

        // Reset input form
        document.getElementById('inputSponsorName').value = '';
        document.getElementById('inputSponsorUrl').value = '';
        document.getElementById('previewLogo').classList.add('hidden');
        document.getElementById('previewCover').classList.add('hidden');
        reusedLogoUrl = null;
        reusedCoverUrl = null;

    } catch (err) {
        console.error(err);
        statusMsg.innerText = "❌ Error: " + err.message;
        statusMsg.className = "text-sm font-bold text-center rounded-lg p-3 bg-red-900/30 text-red-400 block mt-4 border border-red-500/30";
    } finally {
        btn.innerHTML = "🚀 TAMBAHKAN SPONSOR KE EVENT";
        btn.disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
    }
});