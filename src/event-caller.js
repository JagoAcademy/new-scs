import { supabaseClient } from './supabase.js';

let currentEventId = null;
let currentEventName = '';
let groupedEvents = []; // [{ eventNumber, nomorLomba, gender, kelompokUmur, heats: [{ seri, totalHeats, lanes: [...] }] }]
let isSpeakingActive = false;
let speechCancelToken = 0;
let availableVoices = [];

function normalizeText(val) {
    return String(val || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

// ==========================================
// 1. BEL PROTOKOL PANGGILAN & AUDIO ABA-ABA START TERPISAH
// ==========================================
const audioTakeYourMarks = new Audio('/assets/sounds/take-your-marks.mp3');
audioTakeYourMarks.preload = 'auto';

const audioBeepStart = new Audio('/assets/sounds/beep-start.mp3');
audioBeepStart.preload = 'auto';

function setStarterBadge(label, active = false) {
    const badge = document.getElementById('starterStatusBadge');
    if (!badge) return;
    badge.innerText = label;
    badge.className = active
        ? 'text-[10px] font-black uppercase bg-emerald-400 text-slate-950 px-2.5 py-1 rounded-lg animate-pulse'
        : 'text-[10px] font-black uppercase bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700';
}

function playProtocolChime() {
    return new Promise((resolve) => {
        const chk = document.getElementById('chkUseChime');
        if (chk && !chk.checked) return resolve();

        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return resolve();
            const ctx = new AudioCtx();
            const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 (Ding-Dong-Dang)
            const now = ctx.currentTime;

            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + idx * 0.24);

                gain.gain.setValueAtTime(0.0001, now + idx * 0.24);
                gain.gain.exponentialRampToValueAtTime(0.28, now + idx * 0.24 + 0.03);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.24 + 0.45);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now + idx * 0.24);
                osc.stop(now + idx * 0.24 + 0.48);
            });

            setTimeout(() => {
                ctx.close().catch(() => {});
                resolve();
            }, 950);
        } catch (_) {
            resolve();
        }
    });
}

function playRefereeLongWhistle() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const duration = 1.25;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const masterGain = ctx.createGain();

        // Karakter peluit wasit tanpa biji (Fox 40 dual-tone + trill)
        osc1.type = 'sine';
        osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(2820, now);
        osc2.frequency.setValueAtTime(3090, now);

        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(38, now);
        lfoGain.gain.setValueAtTime(55, now);

        lfo.connect(lfoGain);
        lfoGain.connect(osc1.frequency);
        lfoGain.connect(osc2.frequency);

        masterGain.gain.setValueAtTime(0.0001, now);
        masterGain.gain.exponentialRampToValueAtTime(0.32, now + 0.04);
        masterGain.gain.setValueAtTime(0.30, now + duration - 0.12);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc1.connect(masterGain);
        osc2.connect(masterGain);
        masterGain.connect(ctx.destination);

        setStarterBadge('📯 PELUIT PANJANG', true);
        osc1.start(now);
        osc2.start(now);
        lfo.start(now);

        osc1.stop(now + duration);
        osc2.stop(now + duration);
        lfo.stop(now + duration);

        setTimeout(() => {
            ctx.close().catch(() => {});
            setStarterBadge('STANDBY', false);
        }, duration * 1000 + 60);
    } catch (_) {}
}

function playElectronicStartBeepFallback() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(980, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.35, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
        setTimeout(() => ctx.close().catch(() => {}), 500);
    } catch (_) {}
}

function triggerTakeYourMarks() {
    setStarterBadge('🗣️ TAKE YOUR MARKS', true);
    try {
        audioTakeYourMarks.pause();
        audioTakeYourMarks.currentTime = 0;
        audioTakeYourMarks.onended = () => setStarterBadge('STANDBY', false);
        audioTakeYourMarks.onerror = () => setStarterBadge('STANDBY', false);
        audioTakeYourMarks.play().catch(() => setStarterBadge('STANDBY', false));
    } catch (_) {
        setStarterBadge('STANDBY', false);
    }
}

function triggerBeepStart() {
    setStarterBadge('🚨 BEEP START!', true);
    try {
        audioBeepStart.pause();
        audioBeepStart.currentTime = 0;
        audioBeepStart.onended = () => setStarterBadge('STANDBY', false);
        audioBeepStart.onerror = () => {
            playElectronicStartBeepFallback();
            setTimeout(() => setStarterBadge('STANDBY', false), 450);
        };
        audioBeepStart.play().catch(() => {
            playElectronicStartBeepFallback();
            setTimeout(() => setStarterBadge('STANDBY', false), 450);
        });
    } catch (_) {
        playElectronicStartBeepFallback();
        setTimeout(() => setStarterBadge('STANDBY', false), 450);
    }
}

// ==========================================
// 2. FORMATTER EJAAN PASKIBRA NASIONAL
// ==========================================
function formatPaskibraSpeech(text) {
    if (!text) return '';
    return String(text)
        .replace(/\bKU\b/gi, 'K U')
        .replace(/\bPRA\s*KU\b/gi, 'Pra K U')
        .replace(/(\d+)\s*m\b/gi, '$1 meter')
        .replace(/\bSD\b/g, 'S D')
        .replace(/\bSMP\b/g, 'S M P')
        .replace(/\bSMA\b/g, 'S M A')
        .replace(/\bSC\b/g, 'Swimming Club')
        .replace(/\bAC\b/g, 'Aquatic Club')
        .replace(/[\/|•]/g, ', ')
        .replace(/\s+/g, ' ')
        .trim();
}

function getSelectedCallMode() {
    const checked = document.querySelector('input[name="callMode"]:checked');
    return checked ? checked.value : 'panggilan_1';
}

function buildSpeechChunks(eventObj, heatObj, announceEmpty = false) {
    const mode = getSelectedCallMode();
    const chunks = [];

    const eventHeader = formatPaskibraSpeech(
        `Perhatian. Panggilan perlombaan. Acara nomor ${eventObj.eventNumber}. ${eventObj.nomorLomba}. ${eventObj.kelompokUmur}. ${eventObj.gender}. Seri ${heatObj.seri}.`
    );
    chunks.push({ lane: null, text: eventHeader });

    const sortedLanes = [...heatObj.lanes].sort((a, b) => Number(a.lane) - Number(b.lane));

    sortedLanes.forEach(item => {
        const isEmpty = !item.nama || item.f1 === 'EMPTY' || item.nama.toUpperCase() === 'KOSONG';
        if (isEmpty) {
            if (announceEmpty) {
                chunks.push({
                    lane: item.lane,
                    text: `Lintasan ${item.lane}. Kosong.`
                });
            }
            return;
        }

        const namaClean = formatPaskibraSpeech(item.nama);
        const klubClean = item.klub ? formatPaskibraSpeech(item.klub) : 'Perorangan';
        chunks.push({
            lane: item.lane,
            text: `Lintasan ${item.lane}... ${namaClean}... dari... ${klubClean}.`
        });
    });

    if (mode === 'panggilan_akhir') {
        chunks.push({
            lane: null,
            text: 'Panggilan terakhir. Kepada seluruh atlet pada seri ini, harap segera menempati lintasan masing-masing. Terima kasih.'
        });
    } else if (mode === 'start_intro') {
        chunks.push({
            lane: null,
            text: 'Para atlet telah bersiap di lintasan masing-masing. Selamat bertanding.'
        });
    } else {
        chunks.push({
            lane: null,
            text: 'Kepada seluruh atlet pada seri ini, harap segera menuju ruang pemanggilan atlet. Terima kasih.'
        });
    }

    return chunks;
}

// ==========================================
// 3. SPEECH ENGINE CHUNK-BY-CHUNK (ANTI PUTUS DI HP)
// ==========================================
function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    availableVoices = voices;
    const sel = document.getElementById('selectVoice');
    if (!sel) return;

    const idVoices = voices.filter(v => v.lang.toLowerCase().includes('id'));
    const listToShow = idVoices.length > 0 ? idVoices : voices;

    sel.innerHTML = listToShow.map(v => {
        const origIdx = voices.indexOf(v);
        return `<option value="${origIdx}">${v.name} (${v.lang})</option>`;
    }).join('');
}

function speakSingleUtterance(text, token) {
    return new Promise((resolve) => {
        if (token !== speechCancelToken || !('speechSynthesis' in window)) {
            return resolve();
        }

        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'id-ID';
        utter.rate = parseFloat(document.getElementById('rangeRate')?.value || '0.92');
        utter.pitch = parseFloat(document.getElementById('rangePitch')?.value || '0.90');
        utter.volume = 1.0;

        const selVoiceIdx = document.getElementById('selectVoice')?.value;
        if (selVoiceIdx !== '' && availableVoices[Number(selVoiceIdx)]) {
            utter.voice = availableVoices[Number(selVoiceIdx)];
        }

        utter.onend = () => resolve();
        utter.onerror = () => resolve();

        window.speechSynthesis.speak(utter);
    });
}

function waitMs(ms) {
    return new Promise(r => setTimeout(r, ms));
}

function stopSpeaking() {
    speechCancelToken++;
    isSpeakingActive = false;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    document.getElementById('speakingStatusBox')?.classList.add('hidden');
    document.querySelectorAll('.lane-card').forEach(el => el.classList.remove('lane-speaking'));
}

async function runSpeechSequence(chunks, playChimeFirst = true) {
    stopSpeaking();
    const myToken = ++speechCancelToken;
    isSpeakingActive = true;

    const statusBox = document.getElementById('speakingStatusBox');
    const spokenLabel = document.getElementById('currentSpokenText');
    const pauseMs = parseInt(document.getElementById('rangePause')?.value || '550', 10);

    statusBox?.classList.remove('hidden');

    if (playChimeFirst) {
        if (spokenLabel) spokenLabel.innerText = '🔔 Bel Protokol Panggilan...';
        await playProtocolChime();
    }

    for (let i = 0; i < chunks.length; i++) {
        if (myToken !== speechCancelToken) break;
        const step = chunks[i];

        document.querySelectorAll('.lane-card').forEach(el => el.classList.remove('lane-speaking'));
        if (step.lane !== null) {
            const activeCard = document.getElementById(`lane-card-${step.lane}`);
            if (activeCard) {
                activeCard.classList.add('lane-speaking');
                activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }

        if (spokenLabel) spokenLabel.innerText = step.text;
        await speakSingleUtterance(step.text, myToken);

        if (myToken !== speechCancelToken) break;
        if (i < chunks.length - 1) {
            await waitMs(step.lane !== null ? pauseMs : 400);
        }
    }

    if (myToken === speechCancelToken) {
        stopSpeaking();
    }
}

// ==========================================
// 4. DEDUPLIKASI & SINKRONISASI START LIST (SAMA DENGAN LIVE-RESULT.JS)
// ==========================================
function deduplicateLatestHeats(heatsRaw) {
    const map = new Map();
    heatsRaw.forEach(row => {
        const key = `${row.event_number}__${row.heat_number}`;
        const existing = map.get(key);
        if (!existing) {
            map.set(key, row);
            return;
        }
        const existingTime = existing.updated_at || existing.created_at || '';
        const rowTime = row.updated_at || row.created_at || '';
        if (rowTime > existingTime || (rowTime === existingTime && Number(row.id) > Number(existing.id))) {
            map.set(key, row);
        }
    });

    return Array.from(map.values()).sort((a, b) => {
        if (Number(a.event_number) !== Number(b.event_number)) {
            return Number(a.event_number) - Number(b.event_number);
        }
        return Number(a.heat_number) - Number(b.heat_number);
    });
}

function sanitizeHeatsAgainstActiveRegistrations(heats, activeRegs) {
    if (!Array.isArray(activeRegs) || activeRegs.length === 0) {
        return heats;
    }

    const activeF1Ids = new Set();
    const activeNameClub = new Set();
    const activeNames = new Set();

    activeRegs.forEach(r => {
        const f1 = normalizeText(r.f1_id);
        const nm = normalizeText(r.nama_peserta);
        const kl = normalizeText(r.klub_asal);
        if (f1) activeF1Ids.add(f1);
        if (nm) {
            activeNames.add(nm);
            activeNameClub.add(`${nm}__${kl}`);
        }
    });

    return heats.map(heat => {
        let rawLanes = heat.lanes_data;
        if (typeof rawLanes === 'string') {
            try { rawLanes = JSON.parse(rawLanes); } catch (_) { rawLanes = []; }
        }
        const lanes = Array.isArray(rawLanes) ? rawLanes : [];

        const cleanedLanes = lanes.map((atlet, idx) => {
            if (!atlet || !atlet.nama) {
                return {
                    lane: atlet?.lane || idx + 1,
                    nama: '',
                    klub: '',
                    f1_id: null,
                    waktu_tempuh: ''
                };
            }

            const f1 = normalizeText(atlet.f1_id);
            const nm = normalizeText(atlet.nama);
            const kl = normalizeText(atlet.klub);

            const existsByF1 = f1 ? activeF1Ids.has(f1) : false;
            const existsByNameClub = activeNameClub.has(`${nm}__${kl}`);
            const existsByName = activeNames.has(nm);

            if (existsByF1 || existsByNameClub || existsByName) {
                return atlet;
            }

            return {
                lane: atlet.lane || idx + 1,
                nama: '',
                klub: '',
                f1_id: null,
                waktu_tempuh: ''
            };
        });

        return {
            ...heat,
            lanes_data: cleanedLanes
        };
    });
}

async function fetchStartlistData() {
    const headerSummary = document.getElementById('headerSummary');
    headerSummary.innerText = 'Menarik susunan seri/heat dan lintasan dari database...';

    const [heatsRes, regsRes] = await Promise.all([
        supabaseClient
            .from('event_heats')
            .select('*')
            .eq('event_id', currentEventId)
            .order('event_number', { ascending: true })
            .order('heat_number', { ascending: true }),
        supabaseClient
            .from('event_registrations')
            .select('id, f1_id, nama_peserta, klub_asal, nomor_lomba, status_pembayaran')
            .eq('event_id', currentEventId)
    ]);

    if (heatsRes.error) {
        headerSummary.innerText = 'Gagal memuat Start List: ' + heatsRes.error.message;
        return;
    }

    const dedupedHeats = deduplicateLatestHeats(heatsRes.data || []);
    const activeRegs = regsRes.error ? [] : (regsRes.data || []);
    const sanitizedHeats = sanitizeHeatsAgainstActiveRegistrations(dedupedHeats, activeRegs);

    if (sanitizedHeats.length === 0) {
        headerSummary.innerText = 'Belum ada Start List tersimpan. Kunci Start List terlebih dahulu di menu Buku Acara.';
        document.getElementById('selectEventNumber').innerHTML = '<option value="">-- Belum Ada Start List --</option>';
        document.getElementById('selectSeriNumber').innerHTML = '<option value="">-</option>';
        document.getElementById('lanesGrid').innerHTML = `
            <div class="col-span-full bg-slate-950 border border-dashed border-slate-700 rounded-2xl p-8 text-center">
                <p class="text-sm font-bold text-slate-300">Start List Masih Kosong</p>
                <p class="text-xs text-slate-500 mt-1">Buka menu <strong>Buku Acara (FINA Generator)</strong> lalu klik <strong>Kunci Start List</strong> agar data muncul otomatis di sini.</p>
                <a href="/book/book.html?id=${currentEventId}" class="inline-block mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-4 py-2.5 rounded-xl shadow">
                    📖 Buka Buku Acara
                </a>
            </div>
        `;
        return;
    }

    const evMap = new Map();

    sanitizedHeats.forEach(heat => {
        const evNum = Number(heat.event_number ?? 1);
        const seriNum = Number(heat.heat_number ?? 1);
        const nomorLomba = heat.nomor_lomba || 'Nomor Lomba';
        const gender = heat.gender || '';
        const kelompokUmur = heat.kelompok_umur || '';

        if (!evMap.has(evNum)) {
            evMap.set(evNum, {
                eventNumber: evNum,
                nomorLomba,
                gender,
                kelompokUmur,
                heats: []
            });
        }

        const lanesList = (Array.isArray(heat.lanes_data) ? heat.lanes_data : []).map((atlet, idx) => ({
            lane: Number(atlet?.lane ?? idx + 1),
            nama: atlet?.nama || '',
            klub: atlet?.klub || '',
            f1: atlet?.f1_id || '',
            seedTime: atlet?.seed_time || atlet?.waktu_tempuh || 'NT'
        }));

        evMap.get(evNum).heats.push({
            seri: seriNum,
            totalHeats: Number(heat.total_heats || 1),
            lanes: lanesList
        });
    });

    groupedEvents = Array.from(evMap.values())
        .sort((a, b) => a.eventNumber - b.eventNumber)
        .map(ev => ({
            ...ev,
            heats: ev.heats.sort((a, b) => a.seri - b.seri)
        }));

    const totalHeats = groupedEvents.reduce((acc, e) => acc + e.heats.length, 0);
    headerSummary.innerText = `Tersedia ${groupedEvents.length} Nomor Acara • Total ${totalHeats} Seri/Heat siap panggil.`;

    populateEventDropdown();
}

function populateEventDropdown() {
    const selEv = document.getElementById('selectEventNumber');
    selEv.innerHTML = groupedEvents.map(ev => {
        const meta = [ev.nomorLomba, ev.kelompokUmur, ev.gender].filter(Boolean).join(' • ');
        return `<option value="${ev.eventNumber}">Event #${ev.eventNumber} — ${meta} (${ev.heats.length} Seri/Heat)</option>`;
    }).join('');

    populateSeriDropdown();
}

function populateSeriDropdown() {
    const selEv = document.getElementById('selectEventNumber');
    const selSeri = document.getElementById('selectSeriNumber');
    const evNum = Number(selEv.value);
    const evObj = groupedEvents.find(e => e.eventNumber === evNum);
    if (!evObj) return;

    selSeri.innerHTML = evObj.heats.map(h => {
        const activeCount = h.lanes.filter(l => l.nama && l.f1 !== 'EMPTY').length;
        return `<option value="${h.seri}">Seri/Heat ${h.seri} (${activeCount} Atlet)</option>`;
    }).join('');

    renderActiveHeat();
}

function getActiveEventAndHeat() {
    const evNum = Number(document.getElementById('selectEventNumber').value);
    const seriNum = Number(document.getElementById('selectSeriNumber').value);
    const evObj = groupedEvents.find(e => e.eventNumber === evNum);
    const heatObj = evObj?.heats.find(h => h.seri === seriNum);
    return { evObj, heatObj };
}

function renderActiveHeat() {
    const { evObj, heatObj } = getActiveEventAndHeat();
    if (!evObj || !heatObj) return;

    const meta = [evObj.nomorLomba, evObj.kelompokUmur, evObj.gender].filter(Boolean).join(' • ');
    document.getElementById('activeHeatTitle').innerText = `EVENT #${evObj.eventNumber} • SERI/HEAT ${heatObj.seri}`;
    document.getElementById('activeHeatSubtitle').innerText = `${meta} — Ketuk kartu lintasan untuk memanggil ulang 1 atlet.`;

    const lanesGrid = document.getElementById('lanesGrid');
    const sortedLanes = [...heatObj.lanes].sort((a, b) => Number(a.lane) - Number(b.lane));

    lanesGrid.innerHTML = sortedLanes.map(item => {
        const isEmpty = !item.nama || item.f1 === 'EMPTY' || item.nama.toUpperCase() === 'KOSONG';
        if (isEmpty) {
            return `
                <div id="lane-card-${item.lane}" class="lane-card bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 flex items-center gap-3 opacity-50">
                    <div class="w-9 h-9 rounded-lg bg-slate-800 text-slate-400 font-black text-sm flex items-center justify-center shrink-0">
                        L${item.lane}
                    </div>
                    <div>
                        <p class="text-xs font-bold text-slate-500">Lintasan Kosong</p>
                    </div>
                </div>
            `;
        }

        return `
            <div id="lane-card-${item.lane}" onclick="window.callSingleLane(${item.lane})" class="lane-card bg-slate-950 hover:bg-slate-800/90 border border-slate-700/90 rounded-xl p-3 flex items-center justify-between gap-3 cursor-pointer transition">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-xl bg-blue-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow">
                        ${item.lane}
                    </div>
                    <div class="min-w-0">
                        <p class="text-xs md:text-sm font-black text-white truncate">${item.nama}</p>
                        <p class="text-[11px] font-bold text-amber-300 truncate">${item.klub || 'Perorangan'}</p>
                    </div>
                </div>
                <div class="text-right shrink-0">
                    <span class="inline-block bg-slate-800 text-slate-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                        ${item.seedTime || 'NT'}
                    </span>
                    <p class="text-[9px] text-slate-400 mt-1">🔊 Panggil</p>
                </div>
            </div>
        `;
    }).join('');

    updateTeleprompter();
}

function updateTeleprompter() {
    const { evObj, heatObj } = getActiveEventAndHeat();
    if (!evObj || !heatObj) return;
    const announceEmpty = Boolean(document.getElementById('chkAnnounceEmptyLane')?.checked);
    const chunks = buildSpeechChunks(evObj, heatObj, announceEmpty);
    document.getElementById('teleprompterBox').innerText = chunks.map(c => c.text).join('\n\n');
}

window.callSingleLane = function(laneNum) {
    const { evObj, heatObj } = getActiveEventAndHeat();
    if (!evObj || !heatObj) return;
    const item = heatObj.lanes.find(l => Number(l.lane) === Number(laneNum));
    if (!item || !item.nama) return;

    const text = `Panggilan ulang. Acara ${evObj.eventNumber}, Seri ${heatObj.seri}. Lintasan ${item.lane}... ${formatPaskibraSpeech(item.nama)}... dari... ${formatPaskibraSpeech(item.klub || 'Perorangan')}.`;
    runSpeechSequence([{ lane: item.lane, text }], false);
};

function goNextSeri(autoSpeak = false) {
    const selEv = document.getElementById('selectEventNumber');
    const selSeri = document.getElementById('selectSeriNumber');
    const currentEvIdx = groupedEvents.findIndex(e => e.eventNumber === Number(selEv.value));
    if (currentEvIdx === -1) return;

    const evObj = groupedEvents[currentEvIdx];
    const currentSeriIdx = evObj.heats.findIndex(h => h.seri === Number(selSeri.value));

    if (currentSeriIdx < evObj.heats.length - 1) {
        selSeri.value = String(evObj.heats[currentSeriIdx + 1].seri);
        renderActiveHeat();
    } else if (currentEvIdx < groupedEvents.length - 1) {
        const nextEv = groupedEvents[currentEvIdx + 1];
        selEv.value = String(nextEv.eventNumber);
        populateSeriDropdown();
    } else {
        alert('🏁 Sudah berada di Seri/Heat terakhir dari seluruh acara!');
        return;
    }

    if (autoSpeak) {
        triggerSpeakCurrentSeri();
    }
}

function goPrevSeri() {
    const selEv = document.getElementById('selectEventNumber');
    const selSeri = document.getElementById('selectSeriNumber');
    const currentEvIdx = groupedEvents.findIndex(e => e.eventNumber === Number(selEv.value));
    if (currentEvIdx === -1) return;

    const evObj = groupedEvents[currentEvIdx];
    const currentSeriIdx = evObj.heats.findIndex(h => h.seri === Number(selSeri.value));

    if (currentSeriIdx > 0) {
        selSeri.value = String(evObj.heats[currentSeriIdx - 1].seri);
        renderActiveHeat();
    } else if (currentEvIdx > 0) {
        const prevEv = groupedEvents[currentEvIdx - 1];
        selEv.value = String(prevEv.eventNumber);
        populateSeriDropdown();
        const lastSeri = prevEv.heats[prevEv.heats.length - 1];
        if (lastSeri) {
            selSeri.value = String(lastSeri.seri);
            renderActiveHeat();
        }
    }
}

function triggerSpeakCurrentSeri() {
    const { evObj, heatObj } = getActiveEventAndHeat();
    if (!evObj || !heatObj) return alert('Pilih Nomor Acara dan Seri/Heat terlebih dahulu.');
    const announceEmpty = Boolean(document.getElementById('chkAnnounceEmptyLane')?.checked);
    const chunks = buildSpeechChunks(evObj, heatObj, announceEmpty);
    runSpeechSequence(chunks, true);
}

// ==========================================
// 5. INIT PAGE
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) {
        alert('⚠️ Akses Ditolak! Anda belum login.');
        return window.location.replace('/auth.html');
    }

    const urlParams = new URLSearchParams(window.location.search);
    currentEventId = urlParams.get('id');
    if (!currentEventId) return window.location.replace('/dashboard.html');

    document.getElementById('btnBackDashboard').href = `/event-dashboard.html?id=${currentEventId}`;

    loadVoices();
    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    const { data: evData } = await supabaseClient
        .from('events')
        .select('event_name')
        .eq('id', currentEventId)
        .single();

    if (evData) {
        currentEventName = evData.event_name;
        document.getElementById('headerEventName').innerText = currentEventName;
    }

    await fetchStartlistData();

    document.getElementById('selectEventNumber').addEventListener('change', () => {
        stopSpeaking();
        populateSeriDropdown();
    });
    document.getElementById('selectSeriNumber').addEventListener('change', () => {
        stopSpeaking();
        renderActiveHeat();
    });

    document.getElementById('btnPrevSeri').addEventListener('click', () => { stopSpeaking(); goPrevSeri(); });
    document.getElementById('btnNextSeri').addEventListener('click', () => { stopSpeaking(); goNextSeri(false); });
    document.getElementById('btnSpeakAll').addEventListener('click', triggerSpeakCurrentSeri);
    document.getElementById('btnStopSpeak').addEventListener('click', stopSpeaking);
    document.getElementById('btnSpeakNextSeri').addEventListener('click', () => goNextSeri(true));
    document.getElementById('btnTestChime').addEventListener('click', () => playProtocolChime());
    document.getElementById('btnAbaWhistle')?.addEventListener('click', playRefereeLongWhistle);
    document.getElementById('btnAbaMarks')?.addEventListener('click', triggerTakeYourMarks);
    document.getElementById('btnAbaBeep')?.addEventListener('click', triggerBeepStart);
    document.getElementById('btnReloadStartlist').addEventListener('click', fetchStartlistData);

    document.querySelectorAll('input[name="callMode"]').forEach(r => {
        r.addEventListener('change', updateTeleprompter);
    });
    document.getElementById('chkAnnounceEmptyLane').addEventListener('change', updateTeleprompter);

    document.getElementById('btnCopyScript').addEventListener('click', () => {
        const txt = document.getElementById('teleprompterBox').innerText;
        navigator.clipboard.writeText(txt);
        const btn = document.getElementById('btnCopyScript');
        btn.innerText = 'Tersalin ✅';
        setTimeout(() => { btn.innerText = 'Copy Naskah'; }, 1800);
    });

    document.getElementById('rangeRate').addEventListener('input', (e) => {
        document.getElementById('lblRate').innerText = `${Number(e.target.value).toFixed(2)}x`;
    });
    document.getElementById('rangePitch').addEventListener('input', (e) => {
        document.getElementById('lblPitch').innerText = Number(e.target.value).toFixed(2);
    });
    document.getElementById('rangePause').addEventListener('input', (e) => {
        document.getElementById('lblPause').innerText = `${e.target.value} ms`;
    });
});
