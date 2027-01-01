// Modul bersama tab Venue Placement untuk sponsor/simulation.js & sponsor/preview.js

const ALL_TIERS_LIST = ['main', 'platinum', 'gold', 'silver', 'bronze'];
const TIER_RANK = { main: 1, platinum: 2, gold: 3, silver: 4, bronze: 5 };
const TIER_META = {
    main: { label: 'Main', icon: '👑', short: '1 Main', cls: 'vp-tier-main', maxH: 42 },
    platinum: { label: 'Platinum', icon: '💎', short: '2 Plat', cls: 'vp-tier-platinum', maxH: 30 },
    gold: { label: 'Gold', icon: '🥇', short: '3 Gold', cls: 'vp-tier-gold', maxH: 24 },
    silver: { label: 'Silver', icon: '🥈', short: '4 Silv', cls: 'vp-tier-silver', maxH: 20 },
    bronze: { label: 'Bronze', icon: '🥉', short: '5 Bronze', cls: 'vp-tier-bronze', maxH: 18 }
};

export const VENUE_SLOTS = [
    {
        key: 'welcome',
        code: 'V1',
        title: 'Welcome Gate & Pintu Masuk',
        subtitle: 'Gerbang kedatangan peserta, orang tua & tamu VIP',
        file: 'welcome.png',
        defaultSizeNote: 'Fascia Gate ±3 × 0.8 m • Vinyl Outdoor',
        defaultTiers: ['main', 'platinum'],
        defaultOverlay: { x: 50, y: 20, width: 58, style: 'white' }
    },
    {
        key: 'podium',
        code: 'V2',
        title: 'Podium Juara (UPP & Backdrop)',
        subtitle: 'Area foto penyerahan medali paling sering dibagikan ke media sosial',
        file: 'podium.png',
        defaultSizeNote: 'Backdrop ±4 × 2.5 m • Flexi Korea Matte',
        defaultTiers: ['main', 'platinum', 'gold', 'silver', 'bronze'],
        defaultOverlay: { x: 50, y: 34, width: 78, style: 'clean' }
    },
    {
        key: 'banner',
        code: 'V3',
        title: 'Banner Kolam & Lintasan',
        subtitle: 'Spanduk railing tepi kolam, area start & call room atlet',
        file: 'banner.png',
        defaultSizeNote: 'Spanduk ±3 × 1 m • Mata Ayam Keliling',
        defaultTiers: ['main', 'platinum', 'gold'],
        defaultOverlay: { x: 50, y: 42, width: 88, style: 'white' }
    },
    {
        key: 'panitia',
        code: 'V4',
        title: 'Kaos Panitia & Lanyard Crew',
        subtitle: 'Seragam resmi wasit, panitia inti, tim registrasi & MC',
        file: 'panitia.png',
        defaultSizeNote: 'Sablon Dada (Main) & Punggung (Partner)',
        defaultTiers: ['main', 'platinum', 'gold', 'silver', 'bronze'],
        defaultOverlay: { x: 50, y: 46, width: 50, style: 'white' }
    },
    {
        key: 'merch',
        code: 'V5',
        title: 'Merchandise, Goodie Bag & Booth',
        subtitle: 'Tote bag peserta, ID card, roll-up stand & meja aktivasi brand',
        file: 'merch.png',
        defaultSizeNote: 'Paket Booth ±2 × 2 m & Goodie Bag Peserta',
        defaultTiers: ['main', 'platinum', 'gold', 'silver', 'bronze'],
        defaultOverlay: { x: 50, y: 54, width: 62, style: 'white' }
    }
];

let venueShowPinPoints = true;
const openSettingsSlots = new Set();
const slotStatusMap = new Map();

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function isValidImageUrl(url) {
    const clean = String(url || '').trim();
    if (!clean) return false;
    return /^https?:\/\//i.test(clean) || /^\/sponsor\/asset\/[a-zA-Z0-9._-]+$/i.test(clean);
}

function normalizeTier(raw) {
    const t = String(raw || '').trim().toLowerCase();
    if (t === 'all') return 'all';
    return Object.prototype.hasOwnProperty.call(TIER_RANK, t) ? t : 'silver';
}

function expandSponsorsForAllTiers(sponsors) {
    if (!Array.isArray(sponsors)) return [];
    const out = [];
    sponsors.forEach((sp) => {
        if (!sp) return;
        const t = normalizeTier(sp._tier || 'silver');
        if (t === 'all') {
            ALL_TIERS_LIST.forEach((tier) => out.push({ ...sp, _tier: tier, _isAllTier: true }));
        } else {
            out.push({ ...sp, _tier: t });
        }
    });
    return out.sort((a, b) => (TIER_RANK[a._tier] || 9) - (TIER_RANK[b._tier] || 9));
}

function filterSponsorsForTiers(expanded, allowedTiers) {
    const allow = new Set(Array.isArray(allowedTiers) ? allowedTiers : ALL_TIERS_LIST);
    return expanded.filter((sp) => allow.has(sp._tier));
}

function ensureVenueStyles() {
    if (document.getElementById('venuePlacementStyles')) return;
    const style = document.createElement('style');
    style.id = 'venuePlacementStyles';
    style.textContent = `
        .vp-wrap { font-family: inherit; }
        .vp-header {
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0c4a6e 100%);
            color: #f8fafc;
            border-radius: 1rem;
            padding: 1rem 1.25rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            border: 1px solid #334155;
        }
        .vp-toggle-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            padding: 0.6rem 0.9rem;
            background: #f8fafc;
            border: 1px dashed #cbd5e1;
            border-radius: 0.75rem;
        }
        .vp-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
        }
        @media (min-width: 768px) {
            .vp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .vp-card-featured { grid-column: 1 / -1; }
        }
        .vp-card {
            background: #ffffff;
            border: 1px solid #cbd5e1;
            border-radius: 1rem;
            overflow: hidden;
            box-shadow: 0 3px 12px rgba(15, 23, 42, 0.06);
            display: flex;
            flex-direction: column;
        }
        .vp-card-head {
            padding: 0.75rem 0.95rem;
            border-bottom: 1px solid #e2e8f0;
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 0.6rem;
            background: #f8fafc;
        }
        .vp-code-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 0.15rem 0.45rem;
            border-radius: 0.4rem;
            background: #0f172a;
            color: #fbbf24;
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 0.04em;
            shrink: 0;
        }
        .vp-stage {
            position: relative;
            width: 100%;
            aspect-ratio: 16 / 10;
            background: #0f172a;
            overflow: hidden;
        }
        .vp-stage-banner { aspect-ratio: 16 / 9; }
        .vp-bg-img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .vp-bg-img.is-hidden,
        .vp-photo-overlay.is-hidden,
        .vp-wireframe-wrap.is-hidden,
        .vp-wire-hint.is-hidden { display: none !important; }
        .vp-photo-overlay {
            position: absolute;
            transform: translate(-50%, -50%);
            border-radius: 0.65rem;
            padding: 0.4rem 0.55rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            z-index: 3;
            max-width: 94%;
            box-sizing: border-box;
        }
        .vp-photo-overlay[data-style="white"] {
            background: rgba(255, 255, 255, 0.93);
            border: 1px solid rgba(15, 23, 42, 0.15);
            box-shadow: 0 4px 14px rgba(15, 23, 42, 0.25);
        }
        .vp-photo-overlay[data-style="dark"] {
            background: rgba(15, 23, 42, 0.88);
            border: 1px solid rgba(251, 191, 36, 0.45);
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
            color: #ffffff;
        }
        .vp-photo-overlay[data-style="gold"] {
            background: linear-gradient(135deg, rgba(255,251,235,0.96), rgba(254,243,199,0.96));
            border: 2px solid #f59e0b;
            box-shadow: 0 4px 14px rgba(245, 158, 11, 0.28);
        }
        .vp-photo-overlay[data-style="clean"] {
            background: transparent;
            border: none;
            box-shadow: none;
        }
        .vp-wireframe-wrap {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            box-sizing: border-box;
        }
        .vp-wire-hint {
            position: absolute;
            bottom: 0.45rem;
            left: 0.5rem;
            z-index: 4;
            padding: 0.15rem 0.5rem;
            border-radius: 9999px;
            background: rgba(15, 23, 42, 0.78);
            color: #e2e8f0;
            font-size: 9px;
            font-weight: 800;
            border: 1px solid rgba(148, 163, 184, 0.35);
        }
        .vp-zoom-btn {
            position: absolute;
            bottom: 0.45rem;
            right: 0.5rem;
            z-index: 5;
            padding: 0.2rem 0.55rem;
            border-radius: 9999px;
            background: rgba(15, 23, 42, 0.8);
            color: #fbbf24;
            font-size: 10px;
            font-weight: 900;
            border: 1px solid rgba(251, 191, 36, 0.45);
            cursor: pointer;
        }
        .vp-zoom-btn:hover { background: #0f172a; }
        .vp-logo-chip {
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 2px;
            max-width: 100%;
        }
        .vp-logo-chip img {
            width: auto;
            height: auto;
            max-width: 112px;
            object-fit: contain;
            display: block;
        }
        .vp-logo-fallback {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 2px 6px;
            border-radius: 4px;
            border: 1px solid #cbd5e1;
            background: #ffffff;
            color: #0f172a;
            font-size: 9px;
            font-weight: 900;
            text-transform: uppercase;
            white-space: nowrap;
        }
        .vp-tier-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.2rem;
            padding: 0.08rem 0.36rem;
            border-radius: 9999px;
            font-size: 8px;
            font-weight: 900;
            letter-spacing: 0.03em;
            text-transform: uppercase;
            white-space: nowrap;
            line-height: 1.25;
        }
        .vp-tier-main { background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; }
        .vp-tier-platinum { background: #ecfeff; color: #0e7490; border: 1px solid #22d3ee; }
        .vp-tier-gold { background: #fffbeb; color: #a16207; border: 1px solid #eab308; }
        .vp-tier-silver { background: #f1f5f9; color: #334155; border: 1px solid #94a3b8; }
        .vp-tier-bronze { background: #fff7ed; color: #9a3412; border: 1px solid #fb923c; }
        .vp-wrap.hide-vp-pinpoints .vp-pinpoint-meta { display: none !important; }
        .vp-card-foot {
            padding: 0.65rem 0.9rem;
            background: #ffffff;
            border-top: 1px solid #e2e8f0;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.45rem;
        }
        .vp-admin-drawer {
            border-top: 1px dashed #cbd5e1;
            background: #f8fafc;
            padding: 0.75rem 0.9rem;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
            font-size: 11px;
        }
        .vp-ctrl-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.45rem;
        }
        .vp-slider-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.5rem;
        }
        @media (max-width: 520px) {
            .vp-slider-grid { grid-template-columns: 1fr; }
        }
        .vp-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.3rem;
            padding: 0.35rem 0.65rem;
            border-radius: 0.55rem;
            font-size: 10.5px;
            font-weight: 800;
            cursor: pointer;
            border: 1px solid #cbd5e1;
            background: #ffffff;
            color: #0f172a;
        }
        .vp-btn:hover { background: #f1f5f9; }
        .vp-btn-primary { background: #0284c7; border-color: #0284c7; color: #ffffff; }
        .vp-btn-primary:hover { background: #0369a1; }
        .vp-btn-dark { background: #0f172a; border-color: #0f172a; color: #fbbf24; }
        .vp-btn-dark:hover { background: #1e293b; }
        .vp-btn-danger { background: #fff1f2; border-color: #fecdd3; color: #be123c; }
        .vp-btn-danger:hover { background: #ffe4e6; }

        /* Wireframe: Welcome Gate */
        .vp-wf-welcome {
            background: linear-gradient(180deg, #bae6fd 0%, #e0f2fe 58%, #cbd5e1 59%, #94a3b8 100%);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-end;
            padding: 8% 8% 12%;
        }
        .vp-arch-frame {
            width: 88%;
            height: 78%;
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
        }
        .vp-arch-beam {
            background: linear-gradient(135deg, #0f172a, #1e3a8a);
            border: 3px solid #fbbf24;
            border-radius: 0.65rem;
            padding: 0.55rem 0.75rem;
            color: #ffffff;
            text-align: center;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.32);
            z-index: 2;
        }
        .vp-arch-logos {
            margin-top: 0.35rem;
            background: rgba(255, 255, 255, 0.96);
            border-radius: 0.5rem;
            padding: 0.35rem 0.6rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.6rem;
            flex-wrap: wrap;
        }
        .vp-arch-pillars {
            flex: 1;
            display: flex;
            justify-content: space-between;
            padding: 0 6%;
        }
        .vp-arch-pillar {
            width: 11%;
            background: repeating-linear-gradient(45deg, #1e293b, #1e293b 8px, #334155 8px, #334155 16px);
            border-left: 2px solid #94a3b8;
            border-right: 2px solid #94a3b8;
        }
        .vp-arch-carpet {
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 48%;
            height: 11%;
            background: linear-gradient(180deg, #0284c7, #0369a1);
            clip-path: polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%);
            opacity: 0.85;
        }

        /* Wireframe: Podium */
        .vp-wf-podium {
            background: linear-gradient(180deg, #0f172a 0%, #1e293b 65%, #334155 66%, #475569 100%);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-end;
            padding: 5% 6% 4%;
        }
        .vp-podium-wall {
            width: 92%;
            flex: 1;
            background: #ffffff;
            border: 3px solid #cbd5e1;
            border-radius: 0.6rem 0.6rem 0 0;
            padding: 0.5rem 0.7rem 1.4rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
            overflow: hidden;
        }
        .vp-podium-steps {
            width: 68%;
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            align-items: end;
            gap: 2px;
            margin-top: -1rem;
            z-index: 2;
        }
        .vp-step {
            color: #ffffff;
            font-weight: 900;
            text-align: center;
            border-radius: 0.35rem 0.35rem 0 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.25);
        }
        .vp-step-2 { height: 42px; background: linear-gradient(180deg, #94a3b8, #475569); }
        .vp-step-1 { height: 58px; background: linear-gradient(180deg, #fbbf24, #b45309); }
        .vp-step-3 { height: 32px; background: linear-gradient(180deg, #fb923c, #9a3412); }

        /* Wireframe: Poolside Banner */
        .vp-wf-banner {
            background: linear-gradient(180deg, #e2e8f0 0%, #f1f5f9 34%, #0284c7 35%, #0369a1 100%);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 7% 4% 5%;
        }
        .vp-banner-rail {
            background: #ffffff;
            border: 3px solid #0f172a;
            border-radius: 0.5rem;
            padding: 0.55rem 0.7rem;
            display: flex;
            align-items: center;
            justify-content: space-around;
            gap: 0.5rem;
            flex-wrap: wrap;
            box-shadow: 0 6px 14px rgba(15, 23, 42, 0.24);
        }
        .vp-pool-lanes {
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
            padding: 0.4rem 0.2rem;
        }
        .vp-lane-rope {
            height: 6px;
            border-radius: 9999px;
            background: repeating-linear-gradient(90deg, #ef4444 0 14px, #f8fafc 14px 28px, #2563eb 28px 42px, #f8fafc 42px 56px);
            opacity: 0.85;
        }

        /* Wireframe: Panitia Jersey */
        .vp-wf-panitia {
            background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
            padding: 6%;
            align-items: center;
        }
        .vp-jersey {
            height: 100%;
            background: linear-gradient(180deg, #0f172a 0%, #1e3a8a 100%);
            border-radius: 1rem 1rem 0.5rem 0.5rem;
            border: 2px solid #334155;
            position: relative;
            padding: 0.9rem 0.65rem 0.65rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.2);
            color: #e2e8f0;
        }
        .vp-jersey-collar {
            width: 34%;
            height: 12px;
            border-radius: 0 0 9999px 9999px;
            background: #e2e8f0;
            position: absolute;
            top: 0;
            left: 50%;
            transform: translateX(-50%);
        }
        .vp-jersey-print {
            width: 92%;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 0.5rem;
            padding: 0.4rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 0.35rem;
        }

        /* Wireframe: Merch & Booth */
        .vp-wf-merch {
            background: linear-gradient(135deg, #f8fafc 0%, #dbeafe 100%);
            display: grid;
            grid-template-columns: 1.05fr 0.95fr 0.8fr;
            gap: 0.6rem;
            padding: 7% 5%;
            align-items: end;
        }
        .vp-totebag {
            height: 78%;
            background: #fef9ef;
            border: 2px solid #d6d3d1;
            border-radius: 0.35rem 0.35rem 0.6rem 0.6rem;
            position: relative;
            padding: 0.6rem 0.45rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.3rem;
            box-shadow: 0 6px 14px rgba(15, 23, 42, 0.14);
        }
        .vp-totebag-handle {
            position: absolute;
            top: -18px;
            left: 50%;
            transform: translateX(-50%);
            width: 44%;
            height: 20px;
            border: 4px solid #78716c;
            border-bottom: none;
            border-radius: 9999px 9999px 0 0;
        }
        .vp-rollup {
            height: 92%;
            background: #ffffff;
            border: 2px solid #0f172a;
            border-radius: 0.35rem;
            padding: 0.5rem 0.35rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            box-shadow: 0 6px 14px rgba(15, 23, 42, 0.18);
        }
        .vp-idcard {
            height: 62%;
            background: #0f172a;
            border: 2px solid #fbbf24;
            border-radius: 0.55rem;
            padding: 0.45rem 0.35rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            color: #ffffff;
            box-shadow: 0 6px 14px rgba(15, 23, 42, 0.22);
        }

        /* Lightbox */
        #vpLightboxModal {
            position: fixed;
            inset: 0;
            background: rgba(2, 6, 23, 0.88);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }
        #vpLightboxModal.hidden { display: none; }
        .vp-lightbox-inner {
            width: 100%;
            max-width: 920px;
            background: #ffffff;
            border-radius: 1rem;
            overflow: hidden;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }
    `;
    document.head.appendChild(style);
}

export function createDefaultVenueConfig() {
    const slots = {};
    VENUE_SLOTS.forEach((slot) => {
        slots[slot.key] = {
            enabled: true,
            custom_bg_url: '',
            size_note: slot.defaultSizeNote,
            tiers: [...slot.defaultTiers],
            overlay_x: slot.defaultOverlay.x,
            overlay_y: slot.defaultOverlay.y,
            overlay_width: slot.defaultOverlay.width,
            overlay_style: slot.defaultOverlay.style
        };
    });
    return { version: 1, slots };
}

export function normalizeVenueConfig(raw) {
    const base = createDefaultVenueConfig();
    if (!raw || typeof raw !== 'object' || !raw.slots || typeof raw.slots !== 'object') {
        return base;
    }
    VENUE_SLOTS.forEach((slot) => {
        const src = raw.slots[slot.key];
        if (!src || typeof src !== 'object') return;
        const tiers = Array.isArray(src.tiers)
            ? src.tiers.map((t) => String(t).toLowerCase()).filter((t) => ALL_TIERS_LIST.includes(t))
            : [...slot.defaultTiers];
        const allowedStyles = ['white', 'dark', 'gold', 'clean'];
        const cleanUrl = isValidImageUrl(src.custom_bg_url) ? String(src.custom_bg_url).trim() : '';
        base.slots[slot.key] = {
            enabled: src.enabled !== false,
            custom_bg_url: cleanUrl,
            size_note: String(src.size_note || slot.defaultSizeNote).slice(0, 120),
            tiers: tiers.length > 0 ? tiers : [...slot.defaultTiers],
            overlay_x: Math.min(90, Math.max(10, Number(src.overlay_x ?? slot.defaultOverlay.x) || slot.defaultOverlay.x)),
            overlay_y: Math.min(90, Math.max(10, Number(src.overlay_y ?? slot.defaultOverlay.y) || slot.defaultOverlay.y)),
            overlay_width: Math.min(96, Math.max(25, Number(src.overlay_width ?? slot.defaultOverlay.width) || slot.defaultOverlay.width)),
            overlay_style: allowedStyles.includes(src.overlay_style) ? src.overlay_style : slot.defaultOverlay.style
        };
    });
    return base;
}

function renderLogoChip(sp, maxHOverride = null, showBadge = true) {
    const meta = TIER_META[sp._tier] || TIER_META.silver;
    const h = maxHOverride || meta.maxH;
    const logoUrl = String(sp.logo_url || '').trim();
    const safeName = escapeHtml(sp.sponsor_name || 'Sponsor');
    const safeSrc = escapeHtml(logoUrl);
    const badgeHtml = showBadge
        ? `<span class="vp-pinpoint-meta vp-tier-pill ${meta.cls}">${meta.short}</span>`
        : '';
    return `<div class="vp-logo-chip">
        ${logoUrl
            ? `<img src="${safeSrc}" alt="${safeName}" style="max-height:${h}px;" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
               <span class="vp-logo-fallback" style="display:none">${safeName}</span>`
            : `<span class="vp-logo-fallback">${safeName}</span>`}
        ${badgeHtml}
    </div>`;
}

function buildEmptySlotHint(text = 'Slot Tersedia — Brand Partner') {
    return `<span style="font-size:10px;font-weight:800;color:#64748b;padding:4px 8px;border:1px dashed #94a3b8;border-radius:6px;background:rgba(248,250,252,0.85);">${escapeHtml(text)}</span>`;
}

function buildWireframeHtml(slot, slotSponsors, eventMeta) {
    const evTitle = escapeHtml(eventMeta?.event_name || 'KEJUARAAN RENANG');
    const mains = slotSponsors.filter((s) => s._tier === 'main');
    const platinums = slotSponsors.filter((s) => s._tier === 'platinum');
    const golds = slotSponsors.filter((s) => s._tier === 'gold');
    const others = slotSponsors.filter((s) => s._tier === 'silver' || s._tier === 'bronze');
    const topTwo = [...mains, ...platinums];
    const renderList = (arr, h, fallback = '') =>
        arr.length > 0 ? arr.map((sp) => renderLogoChip(sp, h, true)).join('') : (fallback ? buildEmptySlotHint(fallback) : '');

    if (slot.key === 'welcome') {
        const display = topTwo.length > 0 ? topTwo : slotSponsors;
        return `<div class="vp-wireframe-wrap vp-wf-welcome">
            <div class="vp-arch-frame">
                <div class="vp-arch-beam">
                    <div style="font-size:9px;font-weight:900;letter-spacing:0.16em;color:#fbbf24;text-transform:uppercase;">SELAMAT DATANG &bull; OFFICIAL VENUE</div>
                    <div style="font-size:clamp(12px,2vw,16px);font-weight:900;text-transform:uppercase;line-height:1.15;margin-top:2px;">${evTitle}</div>
                    <div class="vp-arch-logos">${renderList(display, 34, 'Logo Main & Platinum')}</div>
                </div>
                <div class="vp-arch-pillars">
                    <div class="vp-arch-pillar"></div>
                    <div class="vp-arch-pillar"></div>
                </div>
                <div class="vp-arch-carpet"></div>
            </div>
        </div>`;
    }

    if (slot.key === 'podium') {
        return `<div class="vp-wireframe-wrap vp-wf-podium">
            <div class="vp-podium-wall">
                <div style="text-align:center;">
                    <div style="font-size:8px;font-weight:900;letter-spacing:0.14em;color:#64748b;text-transform:uppercase;">OFFICIAL PODIUM BACKDROP</div>
                    <div style="font-size:clamp(11px,1.8vw,15px);font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.15;">${evTitle}</div>
                </div>
                <div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;">
                    ${mains.length > 0 ? `<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">${renderList(mains, 38)}</div>` : ''}
                    ${(platinums.length > 0 || golds.length > 0) ? `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">${platinums.map((s) => renderLogoChip(s, 26, true)).join('')}${golds.map((s) => renderLogoChip(s, 22, true)).join('')}</div>` : ''}
                    ${others.length > 0 ? `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding-top:4px;border-top:1px dashed #e2e8f0;width:90%;">${others.map((s) => renderLogoChip(s, 17, true)).join('')}</div>` : ''}
                    ${slotSponsors.length === 0 ? buildEmptySlotHint('Slot Backdrop Juara') : ''}
                </div>
                <div style="height:2px;"></div>
            </div>
            <div class="vp-podium-steps">
                <div class="vp-step vp-step-2"><span style="font-size:15px;">2</span></div>
                <div class="vp-step vp-step-1"><span style="font-size:20px;">1</span></div>
                <div class="vp-step vp-step-3"><span style="font-size:13px;">3</span></div>
            </div>
        </div>`;
    }

    if (slot.key === 'banner') {
        const display = slotSponsors.length > 0 ? slotSponsors : [];
        const repeated = display.length === 1 ? [display[0], display[0], display[0]] : display.slice(0, 6);
        return `<div class="vp-wireframe-wrap vp-wf-banner">
            <div style="text-align:center;font-size:9px;font-weight:900;color:#475569;text-transform:uppercase;letter-spacing:0.12em;">POOLSIDE RAILING &bull; LINE VIEW</div>
            <div class="vp-banner-rail">
                ${repeated.length > 0 ? repeated.map((s) => renderLogoChip(s, 30, true)).join('') : buildEmptySlotHint('Spanduk Tepian Kolam')}
            </div>
            <div class="vp-pool-lanes">
                <div class="vp-lane-rope"></div>
                <div style="display:flex;justify-content:space-between;color:#e0f2fe;font-size:9px;font-weight:900;letter-spacing:0.12em;padding:0 6px;">
                    <span>LANE 1</span><span>LANE 2</span><span>LANE 3</span><span>LANE 4</span>
                </div>
                <div class="vp-lane-rope"></div>
            </div>
        </div>`;
    }

    if (slot.key === 'panitia') {
        const frontLogos = mains.length > 0 ? mains : slotSponsors.slice(0, 1);
        const backLogos = slotSponsors.slice(0, 8);
        return `<div class="vp-wireframe-wrap vp-wf-panitia">
            <div class="vp-jersey">
                <div class="vp-jersey-collar"></div>
                <span style="font-size:8px;font-weight:900;letter-spacing:0.12em;color:#fbbf24;text-transform:uppercase;">DEPAN &bull; CHEST</span>
                <div class="vp-jersey-print">${renderList(frontLogos, 30, 'Logo Utama')}</div>
                <span style="font-size:9px;font-weight:900;letter-spacing:0.08em;text-transform:uppercase;">OFFICIAL CREW</span>
            </div>
            <div class="vp-jersey">
                <div class="vp-jersey-collar"></div>
                <span style="font-size:8px;font-weight:900;letter-spacing:0.12em;color:#93c5fd;text-transform:uppercase;">BELAKANG &bull; PARTNERS</span>
                <div class="vp-jersey-print">${renderList(backLogos, 18, 'Partner Grid')}</div>
                <span style="font-size:8px;font-weight:800;color:#cbd5e1;text-transform:uppercase;">F1SWIMMING.COM</span>
            </div>
        </div>`;
    }

    // merch
    const primary = mains.length > 0 ? mains : slotSponsors.slice(0, 2);
    const bagLogos = slotSponsors.length > 0 ? slotSponsors.slice(0, 4) : [];
    return `<div class="vp-wireframe-wrap vp-wf-merch">
        <div class="vp-totebag">
            <div class="vp-totebag-handle"></div>
            <span style="font-size:8px;font-weight:900;color:#78716c;text-transform:uppercase;letter-spacing:0.08em;">GOODIE BAG</span>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;">${renderList(bagLogos, 20, 'Brand')}</div>
            <span style="font-size:7.5px;font-weight:800;color:#a8a29e;text-transform:uppercase;">${evTitle}</span>
        </div>
        <div class="vp-rollup">
            <span style="font-size:7.5px;font-weight:900;color:#0f172a;text-transform:uppercase;">ROLL-UP STAND</span>
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">${renderList(primary, 24, 'Main')}</div>
            <div style="width:100%;height:6px;background:#fbbf24;border-radius:3px;"></div>
        </div>
        <div class="vp-idcard">
            <span style="font-size:7px;font-weight:900;color:#fbbf24;letter-spacing:0.1em;">OFFICIAL ID</span>
            <div style="background:#fff;border-radius:4px;padding:3px;width:90%;display:flex;justify-content:center;">
                ${renderList(primary.slice(0, 1), 16, 'Logo')}
            </div>
            <span style="font-size:7px;font-weight:700;color:#cbd5e1;">PESERTA / CREW</span>
        </div>
    </div>`;
}

function buildOverlayLogosHtml(slotSponsors) {
    if (slotSponsors.length === 0) {
        return buildEmptySlotHint('Belum ada logo tier ini');
    }
    return slotSponsors.map((sp) => renderLogoChip(sp, null, true)).join('');
}

async function compressVenueImage(file) {
    const MAX_BYTES = 12 * 1024 * 1024;
    if (file.size > MAX_BYTES) {
        throw new Error('Ukuran gambar terlalu besar (maksimal 12 MB).');
    }
    const maxDim = 1400;
    const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
        reader.readAsDataURL(file);
    });
    const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => reject(new Error('Format file gambar tidak valid.'));
        im.src = dataUrl;
    });
    let w = img.naturalWidth || img.width || 1200;
    let h = img.naturalHeight || img.height || 800;
    if (w > maxDim || h > maxDim) {
        const ratio = Math.min(maxDim / w, maxDim / h);
        w = Math.max(1, Math.round(w * ratio));
        h = Math.max(1, Math.round(h * ratio));
    }
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        return {
            blob: file,
            ext: (file.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg'),
            contentType: file.type || 'image/jpeg'
        };
    }
    ctx.drawImage(img, 0, 0, w, h);
    const toBlob = (mime, q) => new Promise((res) => canvas.toBlob(res, mime, q));
    let blob = await toBlob('image/webp', 0.82);
    let contentType = 'image/webp';
    let ext = 'webp';
    if (!blob || blob.size === 0 || blob.type !== 'image/webp') {
        blob = await toBlob('image/jpeg', 0.84);
        contentType = 'image/jpeg';
        ext = 'jpg';
    }
    if (!blob || blob.size === 0) {
        return {
            blob: file,
            ext: (file.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg'),
            contentType: file.type || 'image/jpeg'
        };
    }
    return { blob, ext, contentType };
}

function openVenueLightbox(title, stageHtml, sizeNote) {
    let modal = document.getElementById('vpLightboxModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'vpLightboxModal';
        modal.className = 'hidden';
        modal.innerHTML = `<div class="vp-lightbox-inner">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.75rem 1rem;background:#0f172a;color:#fff;">
                <div>
                    <div id="vpLbTitle" style="font-size:13px;font-weight:900;text-transform:uppercase;"></div>
                    <div id="vpLbNote" style="font-size:10px;color:#cbd5e1;"></div>
                </div>
                <button type="button" id="vpLbClose" class="vp-btn vp-btn-dark">✕ Tutup</button>
            </div>
            <div id="vpLbBody" style="background:#0f172a;"></div>
        </div>`;
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });
        modal.querySelector('#vpLbClose').addEventListener('click', () => modal.classList.add('hidden'));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
            }
        });
    }
    modal.querySelector('#vpLbTitle').textContent = title;
    modal.querySelector('#vpLbNote').textContent = sizeNote || '';
    const body = modal.querySelector('#vpLbBody');
    body.innerHTML = stageHtml;
    body.querySelectorAll('.vp-zoom-btn').forEach((b) => b.remove());
    wireImageFallbacks(body);
    modal.classList.remove('hidden');
}

function wireImageFallbacks(root) {
    root.querySelectorAll('.vp-stage').forEach((stage) => {
        const img = stage.querySelector('.vp-bg-img');
        const overlay = stage.querySelector('.vp-photo-overlay');
        const wireframe = stage.querySelector('.vp-wireframe-wrap');
        const hint = stage.querySelector('.vp-wire-hint');
        if (!img) return;

        const showPhoto = () => {
            img.classList.remove('is-hidden');
            if (overlay) overlay.classList.remove('is-hidden');
            if (wireframe) wireframe.classList.add('is-hidden');
            if (hint) hint.classList.add('is-hidden');
        };
        const showWireframe = () => {
            img.classList.add('is-hidden');
            if (overlay) overlay.classList.add('is-hidden');
            if (wireframe) wireframe.classList.remove('is-hidden');
            if (hint) hint.classList.remove('is-hidden');
        };

        img.addEventListener('load', () => {
            if (img.naturalWidth > 0) showPhoto();
            else showWireframe();
        });
        img.addEventListener('error', showWireframe);

        if (img.complete) {
            if (img.naturalWidth > 0) showPhoto();
            else showWireframe();
        }
    });
}

export function renderVenuePlacementPanel({
    container,
    mode = 'preview',
    eventMeta = {},
    sponsors = [],
    venueConfig = null,
    supabaseClient = null,
    storageBucket = 'sponsor-ads',
    storagePrefix = 'venue-placement',
    onConfigChange = null
}) {
    if (!container) return;
    ensureVenueStyles();

    const isAdmin = mode === 'admin';
    const state = normalizeVenueConfig(venueConfig);
    const expandedSponsors = expandSponsorsForAllTiers(sponsors);
    const visibleSlots = isAdmin
        ? VENUE_SLOTS
        : VENUE_SLOTS.filter((slot) => state.slots[slot.key].enabled !== false);

    const rerender = () => {
        if (typeof onConfigChange === 'function') onConfigChange(state);
        renderVenuePlacementPanel({
            container,
            mode,
            eventMeta,
            sponsors,
            venueConfig: state,
            supabaseClient,
            storageBucket,
            storagePrefix,
            onConfigChange
        });
    };

    const emitChange = () => {
        if (typeof onConfigChange === 'function') onConfigChange(state);
    };

    const cardsHtml = visibleSlots.map((slot, idx) => {
        const sCfg = state.slots[slot.key];
        const slotSponsors = filterSponsorsForTiers(expandedSponsors, sCfg.tiers);
        const photoUrl = sCfg.custom_bg_url || `/sponsor/asset/${slot.file}`;
        const isFeatured = idx === 1; // Podium menonjol penuh di desktop
        const drawerOpen = isAdmin && openSettingsSlots.has(slot.key);
        const statusInfo = slotStatusMap.get(slot.key) || null;
        const stageCls = slot.key === 'banner' ? 'vp-stage vp-stage-banner' : 'vp-stage';

        const tierChipsHtml = sCfg.tiers
            .filter((t) => TIER_META[t])
            .map((t) => `<span class="vp-pinpoint-meta vp-tier-pill ${TIER_META[t].cls}">${TIER_META[t].icon} ${TIER_META[t].label}</span>`)
            .join('');

        const wireframeHtml = buildWireframeHtml(slot, slotSponsors, eventMeta);
        const overlayHtml = buildOverlayLogosHtml(slotSponsors);

        const adminDrawerHtml = !isAdmin ? '' : `
            <div class="vp-admin-drawer venue-admin-only ${drawerOpen ? '' : 'hidden'}" data-vp-drawer="${slot.key}">
                <div class="vp-ctrl-row" style="justify-content:space-between;">
                    <label style="display:inline-flex;align-items:center;gap:6px;font-weight:800;cursor:pointer;">
                        <input type="checkbox" data-vp-enable="${slot.key}" ${sCfg.enabled ? 'checked' : ''}>
                        Tampilkan slot ini di Preview Client
                    </label>
                    <button type="button" class="vp-btn vp-btn-danger" data-vp-reset="${slot.key}" ${sCfg.custom_bg_url ? '' : 'disabled style="opacity:0.45;cursor:not-allowed;"'}>↺ Reset Default</button>
                </div>

                <div class="vp-ctrl-row">
                    <input type="file" accept="image/png,image/jpeg,image/webp" class="hidden" data-vp-file="${slot.key}">
                    <button type="button" class="vp-btn vp-btn-primary" data-vp-upload-btn="${slot.key}">📤 Upload Foto (sponsor-ads)</button>
                    <input type="url" placeholder="Atau tempel URL foto https://..." value="${escapeHtml(sCfg.custom_bg_url)}" data-vp-url-input="${slot.key}" style="flex:1;min-width:160px;padding:0.35rem 0.5rem;border:1px solid #cbd5e1;border-radius:0.5rem;background:#fff;font-size:10.5px;">
                    <button type="button" class="vp-btn" data-vp-url-apply="${slot.key}">Pakai URL</button>
                </div>

                ${statusInfo ? `<div style="padding:0.35rem 0.55rem;border-radius:0.45rem;font-weight:700;font-size:10px;background:${statusInfo.type === 'error' ? '#ffe4e6' : statusInfo.type === 'success' ? '#dcfce7' : '#e0f2fe'};color:${statusInfo.type === 'error' ? '#9f1239' : statusInfo.type === 'success' ? '#166534' : '#075985'};">${escapeHtml(statusInfo.msg)}</div>` : ''}

                <div>
                    <div style="font-size:10px;font-weight:900;color:#475569;text-transform:uppercase;margin-bottom:4px;">Tier Sponsor yang Tampil di Slot Ini:</div>
                    <div class="vp-ctrl-row">
                        ${ALL_TIERS_LIST.map((t) => `<label style="display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:9999px;border:1px solid #cbd5e1;background:#fff;font-weight:800;font-size:10px;cursor:pointer;">
                            <input type="checkbox" data-vp-tier="${slot.key}" value="${t}" ${sCfg.tiers.includes(t) ? 'checked' : ''}>
                            ${TIER_META[t].icon} ${TIER_META[t].label}
                        </label>`).join('')}
                    </div>
                </div>

                <div>
                    <label style="display:block;font-size:10px;font-weight:900;color:#475569;text-transform:uppercase;margin-bottom:3px;">Keterangan Ukuran / Media Fisik:</label>
                    <input type="text" value="${escapeHtml(sCfg.size_note)}" data-vp-size="${slot.key}" style="width:100%;padding:0.35rem 0.55rem;border:1px solid #cbd5e1;border-radius:0.5rem;background:#fff;font-size:11px;font-weight:700;box-sizing:border-box;">
                </div>

                <div style="padding-top:4px;border-top:1px dashed #cbd5e1;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;margin-bottom:6px;">
                        <span style="font-size:10px;font-weight:900;color:#475569;text-transform:uppercase;">Posisi & Gaya Overlay (Aktif pada Foto Asli)</span>
                        <select data-vp-style="${slot.key}" style="padding:0.2rem 0.45rem;border:1px solid #cbd5e1;border-radius:0.45rem;background:#fff;font-size:10px;font-weight:800;">
                            <option value="white" ${sCfg.overlay_style === 'white' ? 'selected' : ''}>Latar Putih (Badge)</option>
                            <option value="dark" ${sCfg.overlay_style === 'dark' ? 'selected' : ''}>Latar Gelap (Navy)</option>
                            <option value="gold" ${sCfg.overlay_style === 'gold' ? 'selected' : ''}>Banner Emas</option>
                            <option value="clean" ${sCfg.overlay_style === 'clean' ? 'selected' : ''}>Transparan Polos</option>
                        </select>
                    </div>
                    <div class="vp-slider-grid">
                        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;font-weight:800;">
                            <span>Posisi X: <strong data-vp-val-x="${slot.key}">${sCfg.overlay_x}%</strong></span>
                            <input type="range" min="10" max="90" value="${sCfg.overlay_x}" data-vp-x="${slot.key}">
                        </label>
                        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;font-weight:800;">
                            <span>Posisi Y: <strong data-vp-val-y="${slot.key}">${sCfg.overlay_y}%</strong></span>
                            <input type="range" min="10" max="90" value="${sCfg.overlay_y}" data-vp-y="${slot.key}">
                        </label>
                        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;font-weight:800;">
                            <span>Lebar Area: <strong data-vp-val-w="${slot.key}">${sCfg.overlay_width}%</strong></span>
                            <input type="range" min="25" max="96" value="${sCfg.overlay_width}" data-vp-w="${slot.key}">
                        </label>
                    </div>
                </div>
            </div>
        `;

        return `<article class="vp-card ${isFeatured ? 'vp-card-featured' : ''} ${!sCfg.enabled ? 'opacity-60' : ''}" data-vp-card="${slot.key}">
            <div class="vp-card-head">
                <div style="display:flex;align-items:flex-start;gap:0.5rem;min-width:0;">
                    <span class="vp-pinpoint-meta vp-code-badge">${slot.code}</span>
                    <div style="min-width:0;">
                        <h3 style="font-size:13px;font-weight:900;color:#0f172a;line-height:1.25;">${escapeHtml(slot.title)}</h3>
                        <p style="font-size:10.5px;color:#64748b;margin-top:2px;line-height:1.3;">${escapeHtml(slot.subtitle)}</p>
                    </div>
                </div>
                ${isAdmin
                    ? `<button type="button" class="vp-btn venue-admin-only" data-vp-toggle-drawer="${slot.key}">${drawerOpen ? '▲ Tutup' : '⚙️ Atur'}</button>`
                    : (!sCfg.enabled ? '' : `<span class="vp-pinpoint-meta" style="font-size:9px;font-weight:900;color:#0284c7;background:#e0f2fe;padding:2px 7px;border-radius:9999px;white-space:nowrap;">${slotSponsors.length} Brand</span>`)}
            </div>

            <div class="${stageCls}" data-vp-stage="${slot.key}">
                <img class="vp-bg-img is-hidden" src="${escapeHtml(photoUrl)}" alt="${escapeHtml(slot.title)}">
                <div class="vp-photo-overlay is-hidden" data-vp-overlay="${slot.key}" data-style="${sCfg.overlay_style}" style="left:${sCfg.overlay_x}%;top:${sCfg.overlay_y}%;width:${sCfg.overlay_width}%;">
                    ${overlayHtml}
                </div>
                ${wireframeHtml}
                ${isAdmin ? `<span class="vp-wire-hint is-hidden venue-admin-only">Wireframe sementara • default /sponsor/asset/${escapeHtml(slot.file)}</span>` : ''}
                <button type="button" class="vp-zoom-btn no-print" data-vp-zoom="${slot.key}">🔍 Perbesar</button>
            </div>

            <div class="vp-card-foot">
                <span style="font-size:10px;font-weight:800;color:#334155;" data-vp-size-label="${slot.key}">📐 ${escapeHtml(sCfg.size_note)}</span>
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">${tierChipsHtml}</div>
            </div>
            ${adminDrawerHtml}
        </article>`;
    }).join('');

    const emptyNotice = visibleSlots.length === 0
        ? `<div class="a4-sheet" style="text-align:center;color:#64748b;font-size:12px;font-weight:800;padding:2.5rem;">Belum ada titik Venue Placement yang diaktifkan untuk preview ini.</div>`
        : `<div class="vp-grid">${cardsHtml}</div>`;

    container.innerHTML = `<div class="vp-wrap ${venueShowPinPoints ? '' : 'hide-vp-pinpoints'}" id="vpRootPanel">
        <div class="vp-header" style="margin-bottom:0.85rem;">
            <div>
                <div style="font-size:10px;font-weight:900;letter-spacing:0.14em;color:#fbbf24;text-transform:uppercase;">🏟️ VENUE &amp; ON-SITE BRANDING PREVIEW</div>
                <h2 style="font-size:16px;font-weight:900;text-transform:uppercase;margin-top:2px;">${escapeHtml(eventMeta?.event_name || 'EVENT')}</h2>
                <p style="font-size:11px;color:#cbd5e1;margin-top:2px;">${escapeHtml([eventMeta?.jadwal, eventMeta?.lokasi].filter(Boolean).join(' • ') || 'Simulasi penempatan fisik di area lomba')}</p>
            </div>
            <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                <span style="padding:0.25rem 0.65rem;border-radius:9999px;background:rgba(16,185,129,0.2);border:1px solid rgba(52,211,153,0.4);color:#a7f3d0;font-size:10px;font-weight:900;">${visibleSlots.length} Titik Venue</span>
                <span style="padding:0.25rem 0.65rem;border-radius:9999px;background:rgba(251,191,36,0.18);border:1px solid rgba(251,191,36,0.4);color:#fde68a;font-size:10px;font-weight:900;">${sponsors.length} Brand Aktif</span>
            </div>
        </div>

        <div class="vp-toggle-bar no-print" style="margin-bottom:0.9rem;">
            <label style="display:inline-flex;align-items:center;gap:0.45rem;cursor:pointer;font-size:11px;font-weight:900;color:#0f172a;">
                <input type="checkbox" id="chkShowVenuePinPoints" ${venueShowPinPoints ? 'checked' : ''} style="width:16px;height:16px;accent-color:#d97706;">
                Tampilkan Pin Point Slot &amp; Tier (V1&ndash;V5)
            </label>
            <span style="font-size:10px;font-weight:700;color:#64748b;">${isAdmin ? 'Mode Admin: upload foto custom atau atur posisi logo per titik' : 'Visualisasi penempatan brand di area fisik pertandingan'}</span>
        </div>

        ${emptyNotice}
    </div>`;

    wireImageFallbacks(container);

    const rootWrap = container.querySelector('#vpRootPanel');
    const chkPin = container.querySelector('#chkShowVenuePinPoints');
    if (chkPin && rootWrap) {
        chkPin.addEventListener('change', () => {
            venueShowPinPoints = chkPin.checked;
            rootWrap.classList.toggle('hide-vp-pinpoints', !venueShowPinPoints);
        });
    }

    container.querySelectorAll('[data-vp-zoom]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-vp-zoom');
            const slot = VENUE_SLOTS.find((s) => s.key === key);
            const stage = container.querySelector(`[data-vp-stage="${key}"]`);
            if (!slot || !stage) return;
            openVenueLightbox(`${slot.code} — ${slot.title}`, stage.outerHTML, state.slots[key].size_note);
        });
    });

    if (!isAdmin) return;

    container.querySelectorAll('[data-vp-toggle-drawer]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-vp-toggle-drawer');
            if (openSettingsSlots.has(key)) openSettingsSlots.delete(key);
            else openSettingsSlots.add(key);
            rerender();
        });
    });

    container.querySelectorAll('[data-vp-enable]').forEach((chk) => {
        chk.addEventListener('change', () => {
            const key = chk.getAttribute('data-vp-enable');
            state.slots[key].enabled = chk.checked;
            rerender();
        });
    });

    container.querySelectorAll('[data-vp-tier]').forEach((chk) => {
        chk.addEventListener('change', () => {
            const key = chk.getAttribute('data-vp-tier');
            const selected = Array.from(container.querySelectorAll(`[data-vp-tier="${key}"]:checked`)).map((i) => i.value);
            state.slots[key].tiers = selected;
            rerender();
        });
    });

    container.querySelectorAll('[data-vp-size]').forEach((inp) => {
        inp.addEventListener('input', () => {
            const key = inp.getAttribute('data-vp-size');
            state.slots[key].size_note = inp.value;
            const lbl = container.querySelector(`[data-vp-size-label="${key}"]`);
            if (lbl) lbl.textContent = '📐 ' + inp.value;
            emitChange();
        });
    });

    container.querySelectorAll('[data-vp-style]').forEach((sel) => {
        sel.addEventListener('change', () => {
            const key = sel.getAttribute('data-vp-style');
            state.slots[key].overlay_style = sel.value;
            const ov = container.querySelector(`[data-vp-overlay="${key}"]`);
            if (ov) ov.setAttribute('data-style', sel.value);
            emitChange();
        });
    });

    const bindSlider = (attr, field, readAttr, cssProp) => {
        container.querySelectorAll(`[${attr}]`).forEach((inp) => {
            inp.addEventListener('input', () => {
                const key = inp.getAttribute(attr);
                const val = Number(inp.value);
                state.slots[key][field] = val;
                const ov = container.querySelector(`[data-vp-overlay="${key}"]`);
                if (ov) ov.style[cssProp] = `${val}%`;
                const out = container.querySelector(`[${readAttr}="${key}"]`);
                if (out) out.textContent = `${val}%`;
                emitChange();
            });
        });
    };
    bindSlider('data-vp-x', 'overlay_x', 'data-vp-val-x', 'left');
    bindSlider('data-vp-y', 'overlay_y', 'data-vp-val-y', 'top');
    bindSlider('data-vp-w', 'overlay_width', 'data-vp-val-w', 'width');

    container.querySelectorAll('[data-vp-url-apply]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-vp-url-apply');
            const inp = container.querySelector(`[data-vp-url-input="${key}"]`);
            const url = String(inp?.value || '').trim();
            if (url && !isValidImageUrl(url)) {
                slotStatusMap.set(key, { type: 'error', msg: 'URL harus diawali https://, http://, atau /sponsor/asset/...' });
                rerender();
                return;
            }
            state.slots[key].custom_bg_url = url;
            slotStatusMap.set(key, { type: 'success', msg: url ? 'URL foto diterapkan.' : 'Kembali ke asset default / wireframe.' });
            rerender();
        });
    });

    container.querySelectorAll('[data-vp-reset]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-vp-reset');
            state.slots[key].custom_bg_url = '';
            slotStatusMap.set(key, { type: 'info', msg: 'Direset ke default /sponsor/asset/ atau wireframe CSS.' });
            rerender();
        });
    });

    container.querySelectorAll('[data-vp-upload-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-vp-upload-btn');
            const fileInput = container.querySelector(`[data-vp-file="${key}"]`);
            if (fileInput) fileInput.click();
        });
    });

    container.querySelectorAll('[data-vp-file]').forEach((inp) => {
        inp.addEventListener('change', async () => {
            const key = inp.getAttribute('data-vp-file');
            const file = inp.files?.[0];
            if (!file) return;
            if (!supabaseClient?.storage) {
                slotStatusMap.set(key, { type: 'error', msg: 'Supabase client tidak tersedia.' });
                rerender();
                return;
            }
            slotStatusMap.set(key, { type: 'info', msg: '⏳ Mengompres & mengunggah ke bucket ' + storageBucket + '...' });
            rerender();
            try {
                const { blob, ext, contentType } = await compressVenueImage(file);
                const rand = Math.random().toString(36).slice(2, 7);
                const filePath = `${storagePrefix}/${key}-${Date.now()}-${rand}.${ext}`;
                const { error: upErr } = await supabaseClient.storage
                    .from(storageBucket)
                    .upload(filePath, blob, { contentType, cacheControl: '3600', upsert: false });
                if (upErr) throw upErr;
                const { data: pubData } = supabaseClient.storage.from(storageBucket).getPublicUrl(filePath);
                if (!pubData?.publicUrl) throw new Error('Public URL tidak ditemukan.');
                state.slots[key].custom_bg_url = pubData.publicUrl;
                const kb = Math.max(1, Math.round(blob.size / 1024));
                slotStatusMap.set(key, { type: 'success', msg: `✅ Terunggah (${kb} KB) ke ${storageBucket}/${filePath}` });
            } catch (err) {
                slotStatusMap.set(key, { type: 'error', msg: 'Gagal upload: ' + (err?.message || err) });
            }
            rerender();
        });
    });
}
