import { supabaseClient } from './supabase.js';

let currentEventId = null;
let eventRecord = null;
let registrations = [];
let eventHeats = [];
let clubList = [];
let selectedClubKey = '';
let customClubLogos = {}; // { CLUB_KEY: dataUrl }
let eventPageMap = new Map(); // event_number -> pageNumber (dimulai hal. 2 setelah cover buku acara)

const el = (id) => document.getElementById(id);

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function showAlert(msg, type = 'info') {
    const box = el('hbAlertBox');
    if (!box) return;
    box.textContent = msg;
    box.className = 'p-3.5 rounded-2xl text-xs font-bold border ';
    if (type === 'error') box.className += 'bg-red-50 border-red-200 text-red-800';
    else if (type === 'success') box.className += 'bg-emerald-50 border-emerald-200 text-emerald-800';
    else box.className += 'bg-blue-50 border-blue-200 text-blue-800';
    box.classList.remove('hidden');
    setTimeout(() => box.classList.add('hidden'), 5000);
}

async function resolveEventId() {
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get('id') || params.get('event');
    if (paramId) return paramId;

    const host = window.location.hostname.toLowerCase();
    if (host.endsWith('.f1swimming.com')) {
        const sub = host.replace('.f1swimming.com', '');
        if (sub && sub !== 'www') {
            const { data } = await supabaseClient
                .from('events')
                .select('id')
                .eq('subdomain', sub)
                .single();
            if (data?.id) return data.id;
        }
    }
    return null;
}

// Kalkulasi estimasi nomor halaman di Buku Acara (Hal 1 = Cover Buku Acara, Hal 2+ = Start List)
function computeBookPageNumbers(heats) {
    const map = new Map();
    if (!Array.isArray(heats) || heats.length === 0) return map;

    const sorted = [...heats].sort((a, b) => {
        const evDiff = Number(a.event_number || 0) - Number(b.event_number || 0);
        if (evDiff !== 0) return evDiff;
        return Number(a.heat_number || 0) - Number(b.heat_number || 0);
    });

    // Tinggi efektif kertas A4 konten (~255mm). Header judul event = 22mm, 1 blok seri = ~14mm + (jumlah lintasan * 6.5mm)
    const MAX_MM_PER_PAGE = 250;
    let currentPage = 2; // Halaman 1 adalah Cover Buku Acara
    let usedMm = 22;
    let lastSesi = '';

    sorted.forEach((h) => {
        const sesi = h.sesi || 'Sesi Pagi';
        if (sesi !== lastSesi) {
            usedMm += 16;
            lastSesi = sesi;
        }
        const lanesArr = Array.isArray(h.lanes_data) ? h.lanes_data : [];
        const laneCount = Math.max(lanesArr.length, 3);
        const blockHeightMm = 15 + laneCount * 6.4;

        if (usedMm + blockHeightMm > MAX_MM_PER_PAGE) {
            currentPage += 1;
            usedMm = 20 + blockHeightMm;
        } else {
            usedMm += blockHeightMm;
        }

        const evNum = Number(h.event_number);
        if (!map.has(evNum)) {
            map.set(evNum, currentPage);
        }
    });

    return map;
}

function getAthleteKey(row) {
    const f1 = String(row.f1_id || '').trim().toUpperCase();
    if (f1) return `F1:${f1}`;
    const nama = String(row.nama_peserta || '').trim().toUpperCase();
    const ku = String(row.kelompok_umur || '').trim().toUpperCase();
    const gender = String(row.gender || '').trim().toUpperCase();
    return `NAME:${nama}|${ku}|${gender}`;
}

document.addEventListener('DOMContentLoaded', async () => {
    currentEventId = await resolveEventId();
    if (!currentEventId) {
        el('hbHeaderEvent').textContent = 'ID Event Tidak Ditemukan';
        showAlert('Gunakan tautan resmi dari panitia (?id=...).', 'error');
        return;
    }

    const params = new URLSearchParams(window.location.search);
    if (false && new URLSearchParams(window.location.search).get('admin') === '1') {
        el('panelAdminTm').classList.remove('hidden');
    }

    el('btnToggleTmPanel').onclick = async () => {
        const panel = el('panelAdminTm');
        if (!panel.classList.contains('hidden')) {
            panel.classList.add('hidden');
            return;
        }
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            panel.classList.remove('hidden');
            return;
        }
        const pin = String(eventRecord?.config?.store_pin || eventRecord?.config?.admin_pin || '1234');
        const input = prompt('Masukkan PIN Panitia untuk mengedit Hasil Technical Meeting:');
        if (input !== null && input.trim() === pin) {
            panel.classList.remove('hidden');
        } else if (input !== null) {
            showAlert('PIN Panitia tidak sesuai.', 'error');
        }
    };

    el('btnCloseTmPanel').onclick = () => el('panelAdminTm').classList.add('hidden');
    el('btnPrintHandbook').onclick = () => {
        if (!selectedClubKey) {
            showAlert('Pilih nama klub terlebih dahulu sebelum mencetak PDF.', 'error');
            return;
        }
        window.print();
    };

    el('inpClubLogoUpload').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file || !selectedClubKey) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            customClubLogos[selectedClubKey] = ev.target.result;
            renderHandbookForClub(selectedClubKey);
        };
        reader.readAsDataURL(file);
    });

    el('btnResetClubLogo').onclick = () => {
        if (!selectedClubKey) return;
        delete customClubLogos[selectedClubKey];
        el('inpClubLogoUpload').value = '';
        renderHandbookForClub(selectedClubKey);
    };

    el('formSaveTm').addEventListener('submit', saveTechnicalMeetingNotes);

    await loadAllHandbookData();
});

async function loadAllHandbookData() {
    try {
        const [evRes, regRes, heatRes] = await Promise.all([
            supabaseClient.from('events').select('*').eq('id', currentEventId).single(),
            supabaseClient.from('event_registrations').select('*').eq('event_id', currentEventId).eq('status_pembayaran', 'Lunas'),
            supabaseClient.from('event_heats').select('*').eq('event_id', currentEventId).order('event_number', { ascending: true })
        ]);

        if (evRes.error || !evRes.data) throw new Error('Data event tidak ditemukan.');
        eventRecord = evRes.data;
        registrations = Array.isArray(regRes.data) ? regRes.data : [];
        eventHeats = Array.isArray(heatRes.data) ? heatRes.data : [];
        eventPageMap = computeBookPageNumbers(eventHeats);

        el('hbHeaderEvent').textContent = eventRecord.event_name || 'EVENT RENANG';

        // Isi form TM jika sudah tersimpan sebelumnya
        const tm = eventRecord.config?.tm_data || {};
        el('inpTmDate').value = tm.tm_date || '';
        el('inpTmWarmup').value = tm.tm_warmup || '';
        el('inpTmNotes').value = tm.tm_notes || '';
        el('inpTmLink').value = tm.tm_link || '';
        if (tm.tm_file_url) {
            const lbl = el('lblCurrentTmFile');
            lbl.textContent = `✓ File terlampir: ${tm.tm_file_name || 'Materi_TM'}`;
            lbl.classList.remove('hidden');
        }

        buildClubDirectory();
    } catch (err) {
        showAlert('Gagal memuat data handbook: ' + err.message, 'error');
    }
}

function buildClubDirectory() {
    const map = new Map();

    registrations.forEach((r) => {
        const rawClub = (r.klub_asal || 'INDIVIDU').trim();
        const key = rawClub.toUpperCase();
        if (!map.has(key)) {
            map.set(key, {
                key,
                name: rawClub,
                logoUrl: r.logo_klub || r.club_logo || '',
                rows: []
            });
        }
        const entry = map.get(key);
        if (!entry.logoUrl && (r.logo_klub || r.club_logo)) {
            entry.logoUrl = r.logo_klub || r.club_logo;
        }
        entry.rows.push(r);
    });

    clubList = Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'id'));
    el('hbBadgeTotalClubs').textContent = `${clubList.length} Klub Terdaftar`;

    const sel = el('selectHandbookClub');
    if (clubList.length === 0) {
        sel.innerHTML = '<option value="">Belum ada peserta Lunas terdaftar</option>';
        return;
    }

    const urlClub = new URLSearchParams(window.location.search).get('club');
    sel.innerHTML =
        '<option value="">-- Pilih Klub / Sekolah Kontingen --</option>' +
        clubList
            .map((c) => {
                const uniqueCount = new Set(c.rows.map(getAthleteKey)).size;
                return `<option value="${escapeHtml(c.key)}">${escapeHtml(c.name)} (${uniqueCount} Atlet)</option>`;
            })
            .join('');

    sel.onchange = () => {
        selectedClubKey = sel.value;
        if (selectedClubKey) {
            renderHandbookForClub(selectedClubKey);
        }
    };

    if (urlClub) {
        const found = clubList.find((c) => c.key === urlClub.trim().toUpperCase());
        if (found) {
            sel.value = found.key;
            selectedClubKey = found.key;
            renderHandbookForClub(found.key);
        }
    }
}

function findHeatInfoForSwimmer(clubKey, athleteName, nomorLomba, ku, gender) {
    const targetName = String(athleteName || '').trim().toUpperCase();
    const targetNomor = String(nomorLomba || '').trim().toUpperCase();
    const targetKu = String(ku || '').trim().toUpperCase();
    const targetGender = String(gender || '').trim().toUpperCase();

    for (const h of eventHeats) {
        if (String(h.nomor_lomba || '').trim().toUpperCase() !== targetNomor) continue;
        if (String(h.kelompok_umur || '').trim().toUpperCase() !== targetKu) continue;
        const hGender = String(h.gender || '').trim().toUpperCase();
        if (hGender !== targetGender && targetGender !== 'REGU/TIM') continue;

        const lanes = Array.isArray(h.lanes_data) ? h.lanes_data : [];
        const laneObj = lanes.find(
            (l) => l && l.nama && String(l.nama).trim().toUpperCase() === targetName
        );
        if (laneObj) {
            const evNum = Number(h.event_number);
            return {
                eventNumber: evNum,
                sesi: h.sesi || 'Sesi Pagi',
                heatNumber: h.heat_number,
                totalHeats: h.total_heats,
                lane: laneObj.lane,
                pageNumber: eventPageMap.get(evNum) || '-'
            };
        }
    }

    // Fallback: cocokkan nomor lomba & KU saja jika start list belum dikunci
    const fallbackHeat = eventHeats.find(
        (h) =>
            String(h.nomor_lomba || '').trim().toUpperCase() === targetNomor &&
            String(h.kelompok_umur || '').trim().toUpperCase() === targetKu &&
            String(h.gender || '').trim().toUpperCase() === targetGender
    );
    if (fallbackHeat) {
        const evNum = Number(fallbackHeat.event_number);
        return {
            eventNumber: evNum,
            sesi: fallbackHeat.sesi || 'Sesi Pagi',
            heatNumber: '-',
            totalHeats: fallbackHeat.total_heats || '-',
            lane: '-',
            pageNumber: eventPageMap.get(evNum) || '-'
        };
    }

    return {
        eventNumber: '-',
        sesi: '-',
        heatNumber: '-',
        totalHeats: '-',
        lane: '-',
        pageNumber: '-'
    };
}

function renderHandbookForClub(clubKey) {
    const club = clubList.find((c) => c.key === clubKey);
    const area = el('handbookPrintArea');
    if (!club) return;

    const cfg = eventRecord.config || {};
    const rawDate = eventRecord.start_date || eventRecord.event_date || '';
    let formattedDate = rawDate || 'Jadwal Event';
    if (rawDate) {
        const d = new Date(rawDate);
        if (!isNaN(d.getTime())) {
            formattedDate = d.toLocaleDateString('id-ID', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        }
    }
    const lokasi = [cfg.nama_kolam, eventRecord.kota, eventRecord.provinsi].filter(Boolean).join(', ') || 'Lokasi Kolam';

    // Gabungkan data atlet unik dalam klub ini
    const athleteMap = new Map();
    let totalEntries = 0;

    club.rows.forEach((row) => {
        const aKey = getAthleteKey(row);
        if (!athleteMap.has(aKey)) {
            athleteMap.set(aKey, {
                nama: row.nama_peserta || 'ATLET',
                f1_id: row.f1_id || '-',
                ku: row.kelompok_umur || '-',
                gender: row.gender || '-',
                events: []
            });
        }
        const athlete = athleteMap.get(aKey);
        const nomorArr = Array.isArray(row.nomor_lomba) ? row.nomor_lomba : [];
        nomorArr.forEach((item) => {
            const gaya = typeof item === 'object' && item !== null ? item.gaya : item;
            const seed = typeof item === 'object' && item !== null ? item.seed_time || 'NT' : 'NT';
            if (!gaya) return;
            totalEntries += 1;
            const heatInfo = findHeatInfoForSwimmer(club.key, row.nama_peserta, gaya, row.kelompok_umur, row.gender);
            athlete.events.push({
                nomor: gaya,
                seed_time: seed,
                ...heatInfo
            });
        });
    });

    const athletes = Array.from(athleteMap.values()).sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
    athletes.forEach((at) => {
        at.events.sort((a, b) => Number(a.eventNumber || 9999) - Number(b.eventNumber || 9999));
    });

    el('hbStatusInfo').textContent = `Menampilkan Handbook ${club.name}: ${athletes.length} Atlet • ${totalEntries} Nomor Lomba.`;

    // Logo Klub (Custom upload > Logo dari DB > Inisial Klub)
    const activeLogo = customClubLogos[club.key] || club.logoUrl;
    const initials = club.name
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0] || '')
        .join('')
        .toUpperCase();

    const logoBlockHtml = activeLogo
        ? `<img src="${escapeHtml(activeLogo)}" alt="${escapeHtml(club.name)}" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`
        : `<div class="w-28 h-28 mx-auto rounded-3xl bg-slate-900 text-amber-400 flex items-center justify-center text-3xl font-black tracking-wider shadow-md border-4 border-amber-400/40">${escapeHtml(initials || 'CLUB')}</div>`;

    // Hasil TM
    const tm = cfg.tm_data || {};
    const tmLines = String(tm.tm_notes || '')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

    const tmPointsHtml =
        tmLines.length > 0
            ? `<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${tmLines
                  .map((line) => `<li>${escapeHtml(line.replace(/^\d+[\.\)]\s*/, ''))}</li>`)
                  .join('')}</ol>`
            : `<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Panitia dapat mengisi hasil TM melalui tombol <strong>"📝 Kelola Hasil TM"</strong> di bagian atas halaman ini.</p>
               </div>`;

    const tmAttachmentsHtml =
        tm.tm_link || tm.tm_file_url
            ? `<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${tm.tm_link ? `<a href="${escapeHtml(tm.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${escapeHtml(tm.tm_link)}</a>` : ''}
                ${tm.tm_file_url ? `<a href="${escapeHtml(tm.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${escapeHtml(tm.tm_file_name || 'File')})</a>` : ''}
               </div>`
            : '';

    // Daftar Atlet & Halaman Buku Acara
    const athletesHtml = athletes
        .map((at, idx) => {
            const rowsHtml = at.events
                .map(
                    (ev) => `
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${ev.eventNumber !== '-' ? `#${ev.eventNumber}` : '-'}</td>
                        <td class="py-1.5 px-2 text-slate-600">${escapeHtml(ev.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${escapeHtml(ev.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${ev.heatNumber !== '-' ? `Seri ${ev.heatNumber}/${ev.totalHeats}` : '-'}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${ev.lane !== '-' ? `Lint. ${ev.lane}` : '-'}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${escapeHtml(ev.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${ev.pageNumber !== '-' ? `Hal. ${ev.pageNumber}` : '-'}</td>
                    </tr>`
                )
                .join('');

            return `
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${idx + 1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${escapeHtml(at.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${escapeHtml(at.ku)} • ${escapeHtml(at.gender)} • ID: ${escapeHtml(at.f1_id)}</span>
                </div>
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-100 text-[9px] font-black uppercase text-slate-600 border-b border-slate-300">
                            <th class="py-1.5 px-2 text-center w-14">Event</th>
                            <th class="py-1.5 px-2 w-24">Sesi</th>
                            <th class="py-1.5 px-2">Nomor Perlombaan</th>
                            <th class="py-1.5 px-2 text-center w-20">Seri</th>
                            <th class="py-1.5 px-2 text-center w-16">Lintasan</th>
                            <th class="py-1.5 px-2 text-center w-16">Seed</th>
                            <th class="py-1.5 px-2 text-center w-20 bg-amber-100 text-amber-950">Buku Acara</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>`;
        })
        .join('');

    area.innerHTML = `
        <!-- HALAMAN 1: COVER EVENT HANDBOOK KLUB -->
        <div class="a4-sheet hb-cover">
            <div class="w-full flex justify-between items-center text-[10px] font-mono font-bold text-slate-400">
                <span>F1SWIMMING.COM</span>
                <span>OFFICIAL TEAM HANDBOOK</span>
            </div>

            <div class="space-y-6 my-auto">
                <div>
                    <span class="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-widest mb-3">
                        Dokumen Resmi Kontingen
                    </span>
                    <h1 class="text-3xl font-black text-slate-900 uppercase tracking-tight leading-tight">
                        ${escapeHtml(eventRecord.event_name || 'KEJUARAAN RENANG')}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${escapeHtml(formattedDate)} &nbsp;|&nbsp; 📍 ${escapeHtml(lokasi)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${logoBlockHtml}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${escapeHtml(club.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${athletes.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${totalEntries}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="w-full pt-4 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between">
                <span>Berisi Hasil Technical Meeting & Indeks Halaman Buku Acara</span>
                <span class="font-bold text-slate-600">Halaman 1</span>
            </div>
        </div>

        <!-- HALAMAN 2: HASIL TECHNICAL MEETING (TM) -->
        <div class="a4-sheet hb-page flex flex-col justify-between">
            <div class="space-y-5">
                <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                    <div>
                        <h2 class="text-base font-black text-slate-900 uppercase">Hasil Technical Meeting (TM)</h2>
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${escapeHtml(eventRecord.event_name)} • Kontingen: ${escapeHtml(club.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${escapeHtml(tm.tm_date || 'Sesuai jadwal panitia')}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${escapeHtml(tm.tm_warmup || 'Sesuai susunan sesi di Buku Acara')}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${tmPointsHtml}
                    ${tmAttachmentsHtml}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${escapeHtml(club.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${escapeHtml(club.name)} (${athletes.length} Atlet • ${totalEntries} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${eventHeats.length > 0 ? 'Start List Terkunci ✓' : 'Menunggu Kunci Start List'}
                </span>
            </div>

            ${athletesHtml}
        </div>
    `;
}

async function saveTechnicalMeetingNotes(e) {
    e.preventDefault();
    const btn = el('btnSubmitTm');
    btn.disabled = true;
    btn.textContent = '⏳ Menyimpan Hasil TM...';

    try {
        const { data: freshEv, error: fErr } = await supabaseClient
            .from('events')
            .select('config')
            .eq('id', currentEventId)
            .single();
        if (fErr) throw fErr;

        const existingTm = freshEv?.config?.tm_data || {};
        let fileUrl = existingTm.tm_file_url || '';
        let fileName = existingTm.tm_file_name || '';

        const fileInput = el('inpTmFile').files[0];
        if (fileInput) {
            const ext = fileInput.name.split('.').pop() || 'pdf';
            const storagePath = `tm_${currentEventId}_${Date.now()}.${ext}`;
            const { error: upErr } = await supabaseClient.storage
                .from('bukti-transaksi')
                .upload(storagePath, fileInput, { upsert: true });
            if (upErr) throw upErr;
            const { data: pubData } = supabaseClient.storage
                .from('bukti-transaksi')
                .getPublicUrl(storagePath);
            fileUrl = pubData.publicUrl;
            fileName = fileInput.name;
        }

        const updatedConfig = {
            ...(freshEv?.config || eventRecord?.config || {}),
            tm_data: {
                tm_date: el('inpTmDate').value.trim(),
                tm_warmup: el('inpTmWarmup').value.trim(),
                tm_notes: el('inpTmNotes').value.trim(),
                tm_link: el('inpTmLink').value.trim(),
                tm_file_url: fileUrl,
                tm_file_name: fileName,
                updated_at: new Date().toISOString()
            }
        };

        const { error: upEvErr } = await supabaseClient
            .from('events')
            .update({ config: updatedConfig })
            .eq('id', currentEventId);
        if (upEvErr) throw upEvErr;

        eventRecord.config = updatedConfig;
        if (selectedClubKey) {
            renderHandbookForClub(selectedClubKey);
        }
        showAlert('Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!', 'success');
    } catch (err) {
        showAlert('Gagal menyimpan hasil TM: ' + err.message, 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = '💾 Simpan Hasil TM ke Semua Handbook Klub';
    }
}


// ==================== KEAMANAN MAKER & AUTO-LOGO KLUB F1SWIMMING ====================
window.__f1ResolvedClubLogo = '';

(function initHandbookPublicSecurityAndLogos() {
    const KELOLA_BTN_ID = 'btnKelolaHasilTM';
    const clubLogoRegistry = new Map();
    const clubLogoDataUrlCache = new Map();
    let isVerifiedHandbookMaker = false;
    let manualLogoUploaded = false;
    let activeRegisteredLogoDataUrl = '';
    let isInternalSync = false;

    function normalizeClubKey(name) {
        return String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
    }

    async function resolveHandbookEventId() {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id') || params.get('event_id');
        if (id) return id;

        const host = window.location.hostname.toLowerCase();
        if (host.endsWith('.f1swimming.com')) {
            const sub = host.replace('.f1swimming.com', '');
            if (sub && sub !== 'www') {
                const { data } = await supabaseClient
                    .from('events')
                    .select('id')
                    .eq('subdomain', sub)
                    .maybeSingle();
                if (data?.id) return data.id;
            }
        }
        return null;
    }

    // 1. Kunci tombol "Kelola Hasil TM" khusus untuk Event Maker / Collaborator
    async function verifyAndToggleMakerControls() {
        const btnKelola = document.getElementById(KELOLA_BTN_ID) ||
            Array.from(document.querySelectorAll('button')).find(b => /Kelola Hasil TM/i.test(b.textContent || ''));
        if (btnKelola) btnKelola.classList.add('hidden');

        try {
            const eventId = await resolveHandbookEventId();
            if (!eventId) return;

            const { data: sessionRes } = await supabaseClient.auth.getSession();
            const currentUserId = sessionRes?.session?.user?.id || null;
            if (!currentUserId) return;

            const { data: ev } = await supabaseClient
                .from('events')
                .select('*')
                .eq('id', eventId)
                .maybeSingle();

            if (!ev) return;

            const ownerIds = [ev.user_id, ev.creator_id, ev.owner_id, ev.created_by]
                .filter(Boolean)
                .map(v => String(v));

            if (ownerIds.includes(String(currentUserId))) {
                isVerifiedHandbookMaker = true;
            } else {
                const { data: collab } = await supabaseClient
                    .from('event_collaborators')
                    .select('id')
                    .eq('event_id', eventId)
                    .eq('user_id', currentUserId)
                    .maybeSingle();
                if (collab) isVerifiedHandbookMaker = true;
            }

            if (isVerifiedHandbookMaker && btnKelola) {
                btnKelola.classList.remove('hidden');
                const params = new URLSearchParams(window.location.search);
                if (params.get('admin') === '1') {
                    setTimeout(() => btnKelola.click(), 250);
                }
            }
        } catch (err) {
            console.warn('[SCS Handbook] Verifikasi maker dilewati:', err?.message || err);
        }
    }

    // 2. Muat semua logo klub terdaftar dari tabel clubs
    async function loadRegisteredClubLogos() {
        try {
            const { data, error } = await supabaseClient
                .from('clubs')
                .select('*');
            if (error || !Array.isArray(data)) return;

            clubLogoRegistry.clear();
            data.forEach(c => {
                const rawName = String(c.club_name || c.nama_klub || c.name || '').trim();
                const logoUrl = String(c.logo_url || c.logo || c.club_logo || c.image_url || c.avatar_url || '').trim();
                if (rawName && logoUrl) {
                    clubLogoRegistry.set(rawName.toLowerCase(), logoUrl);
                    clubLogoRegistry.set(normalizeClubKey(rawName), logoUrl);
                }
            });

            const selectEl = findClubSelectElement();
            if (selectEl && selectEl.value) {
                await applyAutoClubLogo(selectEl.value);
            }
        } catch (err) {
            console.warn('[SCS Handbook] Gagal memuat logo klub:', err?.message || err);
        }
    }

    async function fetchImageAsSafeDataUrl(url) {
        if (!url) return '';
        if (url.startsWith('data:')) return url;
        if (clubLogoDataUrlCache.has(url)) return clubLogoDataUrlCache.get(url);

        try {
            const resp = await fetch(url, { mode: 'cors' });
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            const blob = await resp.blob();
            const dataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(String(reader.result || ''));
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
            if (dataUrl) {
                clubLogoDataUrlCache.set(url, dataUrl);
                return dataUrl;
            }
        } catch (_) {}
        return url;
    }

    function findClubSelectElement() {
        return document.querySelector('select');
    }

    function findLogoFileInput() {
        return document.querySelector('input[type="file"]');
    }

    function findLogoResetButton() {
        return Array.from(document.querySelectorAll('button')).find(
            b => b.textContent.trim().toLowerCase() === 'reset'
        );
    }

    function updateAutoLogoStatusUI({ visible, thumbUrl, title, subtitle }) {
        const box = document.getElementById('f1ClubLogoAutoBox');
        const thumb = document.getElementById('f1ClubLogoAutoThumb');
        const titleEl = document.getElementById('f1ClubLogoAutoTitle');
        const subEl = document.getElementById('f1ClubLogoAutoSub');
        if (!box) return;

        if (!visible) {
            box.classList.add('hidden');
            return;
        }
        box.classList.remove('hidden');
        if (titleEl) titleEl.textContent = title || '';
        if (subEl) subEl.textContent = subtitle || '';
        if (thumb) {
            if (thumbUrl) {
                thumb.src = thumbUrl;
                thumb.classList.remove('hidden');
            } else {
                thumb.classList.add('hidden');
            }
        }
    }

    // Fallback DOM langsung pada kotak di atas "KONTINGEN / KLUB"
    function syncCoverPreviewImages(logoSrc) {
        if (!logoSrc) return;
        const labels = Array.from(document.querySelectorAll('p, div, span')).filter(
            el => el.children.length === 0 && el.textContent.trim().toUpperCase() === 'KONTINGEN / KLUB'
        );
        labels.forEach(lbl => {
            const prev = lbl.previousElementSibling;
            if (!prev) return;
            const existingImg = prev.tagName === 'IMG' ? prev : prev.querySelector('img');
            if (existingImg) {
                if (existingImg.src !== logoSrc) existingImg.src = logoSrc;
            } else {
                const wrap = document.createElement('div');
                wrap.className = 'flex justify-center mb-3';
                const img = document.createElement('img');
                img.src = logoSrc;
                img.alt = 'Logo Klub';
                img.className = 'w-24 h-24 object-contain rounded-2xl bg-white p-1.5 border border-slate-200 shadow-xs';
                wrap.appendChild(img);
                prev.replaceWith(wrap);
            }
        });
    }

    function triggerNativeHandbookReRender() {
        const selectEl = findClubSelectElement();
        if (!selectEl) return;
        isInternalSync = true;
        try {
            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        } finally {
            isInternalSync = false;
        }
    }

    async function applyAutoClubLogo(selectedClubValue) {
        const rawVal = String(selectedClubValue || '').trim();
        if (!rawVal) {
            activeRegisteredLogoDataUrl = '';
            window.__f1ResolvedClubLogo = '';
            updateAutoLogoStatusUI({ visible: false });
            return;
        }

        const foundUrl = clubLogoRegistry.get(rawVal.toLowerCase()) || clubLogoRegistry.get(normalizeClubKey(rawVal)) || '';

        if (!foundUrl) {
            activeRegisteredLogoDataUrl = '';
            if (!manualLogoUploaded) {
                window.__f1ResolvedClubLogo = '';
                triggerNativeHandbookReRender();
                updateAutoLogoStatusUI({
                    visible: true,
                    thumbUrl: '',
                    title: 'Logo klub belum terdaftar di F1Swimming',
                    subtitle: 'Menggunakan inisial default — Anda tetap bisa upload manual di atas.'
                });
            }
            return;
        }

        // Pasang URL langsung tanpa tunggu konversi agar cover langsung berubah seketika
        if (!manualLogoUploaded) {
            activeRegisteredLogoDataUrl = foundUrl;
            window.__f1ResolvedClubLogo = foundUrl;
            triggerNativeHandbookReRender();
            syncCoverPreviewImages(foundUrl);
            updateAutoLogoStatusUI({
                visible: true,
                thumbUrl: foundUrl,
                title: '✅ Logo Resmi Klub Terdaftar F1Swimming',
                subtitle: 'Otomatis dipasang ke Cover Handbook (upload file jika ingin mengganti sementara).'
            });
        }

        // Konversi ke DataURL di background agar aman saat Print / Export PDF
        const safeDataUrl = await fetchImageAsSafeDataUrl(foundUrl);
        if (safeDataUrl && !manualLogoUploaded && window.__f1ResolvedClubLogo) {
            activeRegisteredLogoDataUrl = safeDataUrl;
            window.__f1ResolvedClubLogo = safeDataUrl;
            triggerNativeHandbookReRender();
            syncCoverPreviewImages(safeDataUrl);
            const thumb = document.getElementById('f1ClubLogoAutoThumb');
            if (thumb) thumb.src = safeDataUrl;
        }
    }

    function bindHandbookEnhancements() {
        verifyAndToggleMakerControls();
        loadRegisteredClubLogos();

        const selectEl = findClubSelectElement();
        if (selectEl) {
            selectEl.addEventListener('change', (e) => {
                if (isInternalSync) return;
                manualLogoUploaded = false;
                const fileInput = findLogoFileInput();
                if (fileInput) fileInput.value = '';
                applyAutoClubLogo(e.target.value);
            });
        }

        const fileInput = findLogoFileInput();
        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                if (e.target?.files?.length > 0) {
                    manualLogoUploaded = true;
                    window.__f1ResolvedClubLogo = '';
                    updateAutoLogoStatusUI({
                        visible: true,
                        thumbUrl: '',
                        title: '🖼️ Menggunakan Logo Upload Manual',
                        subtitle: 'Klik Reset untuk kembali memakai logo resmi klub dari F1Swimming.'
                    });
                }
            });
        }

        const resetBtn = findLogoResetButton();
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                manualLogoUploaded = false;
                const sel = findClubSelectElement();
                if (sel && sel.value) {
                    setTimeout(() => applyAutoClubLogo(sel.value), 50);
                } else {
                    window.__f1ResolvedClubLogo = '';
                    updateAutoLogoStatusUI({ visible: false });
                }
            });
        }

        // Pastikan logo tetap terpasang tepat sebelum dialog Print / PDF muncul
        window.addEventListener('beforeprint', () => {
            if (!manualLogoUploaded && activeRegisteredLogoDataUrl) {
                syncCoverPreviewImages(activeRegisteredLogoDataUrl);
            }
        });

        const observer = new MutationObserver(() => {
            if (!manualLogoUploaded && activeRegisteredLogoDataUrl) {
                syncCoverPreviewImages(activeRegisteredLogoDataUrl);
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindHandbookEnhancements);
    } else {
        bindHandbookEnhancements();
    }
})();
