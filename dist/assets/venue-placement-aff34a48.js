const q=["main","platinum","gold","silver","bronze"],R={main:1,platinum:2,gold:3,silver:4,bronze:5},S={main:{label:"Main",icon:"👑",short:"1 Main",cls:"vp-tier-main",maxH:42},platinum:{label:"Platinum",icon:"💎",short:"2 Plat",cls:"vp-tier-platinum",maxH:30},gold:{label:"Gold",icon:"🥇",short:"3 Gold",cls:"vp-tier-gold",maxH:24},silver:{label:"Silver",icon:"🥈",short:"4 Silv",cls:"vp-tier-silver",maxH:20},bronze:{label:"Bronze",icon:"🥉",short:"5 Bronze",cls:"vp-tier-bronze",maxH:18}},P=[{key:"welcome",code:"V1",title:"Welcome Gate & Pintu Masuk",subtitle:"Gerbang kedatangan peserta, orang tua & tamu VIP",file:"welcome.png",defaultSizeNote:"Fascia Gate ±3 × 0.8 m • Vinyl Outdoor",defaultTiers:["main","platinum"],defaultOverlay:{x:50,y:20,width:58,style:"white"}},{key:"podium",code:"V2",title:"Podium Juara (UPP & Backdrop)",subtitle:"Area foto penyerahan medali paling sering dibagikan ke media sosial",file:"podium.png",defaultSizeNote:"Backdrop ±4 × 2.5 m • Flexi Korea Matte",defaultTiers:["main","platinum","gold","silver","bronze"],defaultOverlay:{x:50,y:34,width:78,style:"clean"}},{key:"banner",code:"V3",title:"Banner Kolam & Lintasan",subtitle:"Spanduk railing tepi kolam, area start & call room atlet",file:"banner.png",defaultSizeNote:"Spanduk ±3 × 1 m • Mata Ayam Keliling",defaultTiers:["main","platinum","gold"],defaultOverlay:{x:50,y:42,width:88,style:"white"}},{key:"panitia",code:"V4",title:"Kaos Panitia & Lanyard Crew",subtitle:"Seragam resmi wasit, panitia inti, tim registrasi & MC",file:"panitia.png",defaultSizeNote:"Sablon Dada (Main) & Punggung (Partner)",defaultTiers:["main","platinum","gold","silver","bronze"],defaultOverlay:{x:50,y:46,width:50,style:"white"}},{key:"merch",code:"V5",title:"Merchandise, Goodie Bag & Booth",subtitle:"Tote bag peserta, ID card, roll-up stand & meja aktivasi brand",file:"merch.png",defaultSizeNote:"Paket Booth ±2 × 2 m & Goodie Bag Peserta",defaultTiers:["main","platinum","gold","silver","bronze"],defaultOverlay:{x:50,y:54,width:62,style:"white"}}];let N=!0;const I=new Set,L=new Map;function y(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(e){const r=String(e||"").trim();return r?/^https?:\/\//i.test(r)||/^\/sponsor\/asset\/[a-zA-Z0-9._-]+$/i.test(r):!1}function W(e){const r=String(e||"").trim().toLowerCase();return r==="all"?"all":Object.prototype.hasOwnProperty.call(R,r)?r:"silver"}function D(e){if(!Array.isArray(e))return[];const r=[];return e.forEach(i=>{if(!i)return;const a=W(i._tier||"silver");a==="all"?q.forEach(s=>r.push({...i,_tier:s,_isAllTier:!0})):r.push({...i,_tier:a})}),r.sort((i,a)=>(R[i._tier]||9)-(R[a._tier]||9))}function K(e,r){const i=new Set(Array.isArray(r)?r:q);return e.filter(a=>i.has(a._tier))}function X(){if(document.getElementById("venuePlacementStyles"))return;const e=document.createElement("style");e.id="venuePlacementStyles",e.textContent=`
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
    `,document.head.appendChild(e)}function J(){const e={};return P.forEach(r=>{e[r.key]={enabled:!0,custom_bg_url:"",size_note:r.defaultSizeNote,tiers:[...r.defaultTiers],overlay_x:r.defaultOverlay.x,overlay_y:r.defaultOverlay.y,overlay_width:r.defaultOverlay.width,overlay_style:r.defaultOverlay.style}}),{version:1,slots:e}}function Y(e){const r=J();return!e||typeof e!="object"||!e.slots||typeof e.slots!="object"||P.forEach(i=>{const a=e.slots[i.key];if(!a||typeof a!="object")return;const s=Array.isArray(a.tiers)?a.tiers.map(g=>String(g).toLowerCase()).filter(g=>q.includes(g)):[...i.defaultTiers],d=["white","dark","gold","clean"],f=H(a.custom_bg_url)?String(a.custom_bg_url).trim():"";r.slots[i.key]={enabled:a.enabled!==!1,custom_bg_url:f,size_note:String(a.size_note||i.defaultSizeNote).slice(0,120),tiers:s.length>0?s:[...i.defaultTiers],overlay_x:Math.min(90,Math.max(10,Number(a.overlay_x??i.defaultOverlay.x)||i.defaultOverlay.x)),overlay_y:Math.min(90,Math.max(10,Number(a.overlay_y??i.defaultOverlay.y)||i.defaultOverlay.y)),overlay_width:Math.min(96,Math.max(25,Number(a.overlay_width??i.defaultOverlay.width)||i.defaultOverlay.width)),overlay_style:d.includes(a.overlay_style)?a.overlay_style:i.defaultOverlay.style}}),r}function j(e,r=null,i=!0){const a=S[e._tier]||S.silver,s=r||a.maxH,d=String(e.logo_url||"").trim(),f=y(e.sponsor_name||"Sponsor"),g=y(d),h=i?`<span class="vp-pinpoint-meta vp-tier-pill ${a.cls}">${a.short}</span>`:"";return`<div class="vp-logo-chip">
        ${d?`<img src="${g}" alt="${f}" style="max-height:${s}px;" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
               <span class="vp-logo-fallback" style="display:none">${f}</span>`:`<span class="vp-logo-fallback">${f}</span>`}
        ${h}
    </div>`}function O(e="Slot Tersedia — Brand Partner"){return`<span style="font-size:10px;font-weight:800;color:#64748b;padding:4px 8px;border:1px dashed #94a3b8;border-radius:6px;background:rgba(248,250,252,0.85);">${y(e)}</span>`}function Z(e,r,i){const a=y((i==null?void 0:i.event_name)||"KEJUARAAN RENANG"),s=r.filter(l=>l._tier==="main"),d=r.filter(l=>l._tier==="platinum"),f=r.filter(l=>l._tier==="gold"),g=r.filter(l=>l._tier==="silver"||l._tier==="bronze"),h=[...s,...d],u=(l,c,x="")=>l.length>0?l.map(v=>j(v,c,!0)).join(""):x?O(x):"";if(e.key==="welcome"){const l=h.length>0?h:r;return`<div class="vp-wireframe-wrap vp-wf-welcome">
            <div class="vp-arch-frame">
                <div class="vp-arch-beam">
                    <div style="font-size:9px;font-weight:900;letter-spacing:0.16em;color:#fbbf24;text-transform:uppercase;">SELAMAT DATANG &bull; OFFICIAL VENUE</div>
                    <div style="font-size:clamp(12px,2vw,16px);font-weight:900;text-transform:uppercase;line-height:1.15;margin-top:2px;">${a}</div>
                    <div class="vp-arch-logos">${u(l,34,"Logo Main & Platinum")}</div>
                </div>
                <div class="vp-arch-pillars">
                    <div class="vp-arch-pillar"></div>
                    <div class="vp-arch-pillar"></div>
                </div>
                <div class="vp-arch-carpet"></div>
            </div>
        </div>`}if(e.key==="podium")return`<div class="vp-wireframe-wrap vp-wf-podium">
            <div class="vp-podium-wall">
                <div style="text-align:center;">
                    <div style="font-size:8px;font-weight:900;letter-spacing:0.14em;color:#64748b;text-transform:uppercase;">OFFICIAL PODIUM BACKDROP</div>
                    <div style="font-size:clamp(11px,1.8vw,15px);font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.15;">${a}</div>
                </div>
                <div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;">
                    ${s.length>0?`<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">${u(s,38)}</div>`:""}
                    ${d.length>0||f.length>0?`<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">${d.map(l=>j(l,26,!0)).join("")}${f.map(l=>j(l,22,!0)).join("")}</div>`:""}
                    ${g.length>0?`<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding-top:4px;border-top:1px dashed #e2e8f0;width:90%;">${g.map(l=>j(l,17,!0)).join("")}</div>`:""}
                    ${r.length===0?O("Slot Backdrop Juara"):""}
                </div>
                <div style="height:2px;"></div>
            </div>
            <div class="vp-podium-steps">
                <div class="vp-step vp-step-2"><span style="font-size:15px;">2</span></div>
                <div class="vp-step vp-step-1"><span style="font-size:20px;">1</span></div>
                <div class="vp-step vp-step-3"><span style="font-size:13px;">3</span></div>
            </div>
        </div>`;if(e.key==="banner"){const l=r.length>0?r:[],c=l.length===1?[l[0],l[0],l[0]]:l.slice(0,6);return`<div class="vp-wireframe-wrap vp-wf-banner">
            <div style="text-align:center;font-size:9px;font-weight:900;color:#475569;text-transform:uppercase;letter-spacing:0.12em;">POOLSIDE RAILING &bull; LINE VIEW</div>
            <div class="vp-banner-rail">
                ${c.length>0?c.map(x=>j(x,30,!0)).join(""):O("Spanduk Tepian Kolam")}
            </div>
            <div class="vp-pool-lanes">
                <div class="vp-lane-rope"></div>
                <div style="display:flex;justify-content:space-between;color:#e0f2fe;font-size:9px;font-weight:900;letter-spacing:0.12em;padding:0 6px;">
                    <span>LANE 1</span><span>LANE 2</span><span>LANE 3</span><span>LANE 4</span>
                </div>
                <div class="vp-lane-rope"></div>
            </div>
        </div>`}if(e.key==="panitia"){const l=s.length>0?s:r.slice(0,1),c=r.slice(0,8);return`<div class="vp-wireframe-wrap vp-wf-panitia">
            <div class="vp-jersey">
                <div class="vp-jersey-collar"></div>
                <span style="font-size:8px;font-weight:900;letter-spacing:0.12em;color:#fbbf24;text-transform:uppercase;">DEPAN &bull; CHEST</span>
                <div class="vp-jersey-print">${u(l,30,"Logo Utama")}</div>
                <span style="font-size:9px;font-weight:900;letter-spacing:0.08em;text-transform:uppercase;">OFFICIAL CREW</span>
            </div>
            <div class="vp-jersey">
                <div class="vp-jersey-collar"></div>
                <span style="font-size:8px;font-weight:900;letter-spacing:0.12em;color:#93c5fd;text-transform:uppercase;">BELAKANG &bull; PARTNERS</span>
                <div class="vp-jersey-print">${u(c,18,"Partner Grid")}</div>
                <span style="font-size:8px;font-weight:800;color:#cbd5e1;text-transform:uppercase;">F1SWIMMING.COM</span>
            </div>
        </div>`}const p=s.length>0?s:r.slice(0,2),_=r.length>0?r.slice(0,4):[];return`<div class="vp-wireframe-wrap vp-wf-merch">
        <div class="vp-totebag">
            <div class="vp-totebag-handle"></div>
            <span style="font-size:8px;font-weight:900;color:#78716c;text-transform:uppercase;letter-spacing:0.08em;">GOODIE BAG</span>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;">${u(_,20,"Brand")}</div>
            <span style="font-size:7.5px;font-weight:800;color:#a8a29e;text-transform:uppercase;">${a}</span>
        </div>
        <div class="vp-rollup">
            <span style="font-size:7.5px;font-weight:900;color:#0f172a;text-transform:uppercase;">ROLL-UP STAND</span>
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">${u(p,24,"Main")}</div>
            <div style="width:100%;height:6px;background:#fbbf24;border-radius:3px;"></div>
        </div>
        <div class="vp-idcard">
            <span style="font-size:7px;font-weight:900;color:#fbbf24;letter-spacing:0.1em;">OFFICIAL ID</span>
            <div style="background:#fff;border-radius:4px;padding:3px;width:90%;display:flex;justify-content:center;">
                ${u(p.slice(0,1),16,"Logo")}
            </div>
            <span style="font-size:7px;font-weight:700;color:#cbd5e1;">PESERTA / CREW</span>
        </div>
    </div>`}function Q(e){return e.length===0?O("Belum ada logo tier ini"):e.map(r=>j(r,null,!0)).join("")}async function ee(e){if(e.size>12582912)throw new Error("Ukuran gambar terlalu besar (maksimal 12 MB).");const i=1400,a=await new Promise((c,x)=>{const v=new FileReader;v.onload=()=>c(String(v.result||"")),v.onerror=()=>x(new Error("Gagal membaca file gambar.")),v.readAsDataURL(e)}),s=await new Promise((c,x)=>{const v=new Image;v.onload=()=>c(v),v.onerror=()=>x(new Error("Format file gambar tidak valid.")),v.src=a});let d=s.naturalWidth||s.width||1200,f=s.naturalHeight||s.height||800;if(d>i||f>i){const c=Math.min(i/d,i/f);d=Math.max(1,Math.round(d*c)),f=Math.max(1,Math.round(f*c))}const g=document.createElement("canvas");g.width=d,g.height=f;const h=g.getContext("2d");if(!h)return{blob:e,ext:(e.type.split("/")[1]||"jpg").replace("jpeg","jpg"),contentType:e.type||"image/jpeg"};h.drawImage(s,0,0,d,f);const u=(c,x)=>new Promise(v=>g.toBlob(v,c,x));let p=await u("image/webp",.82),_="image/webp",l="webp";return(!p||p.size===0||p.type!=="image/webp")&&(p=await u("image/jpeg",.84),_="image/jpeg",l="jpg"),!p||p.size===0?{blob:e,ext:(e.type.split("/")[1]||"jpg").replace("jpeg","jpg"),contentType:e.type||"image/jpeg"}:{blob:p,ext:l,contentType:_}}function te(e,r,i){let a=document.getElementById("vpLightboxModal");a||(a=document.createElement("div"),a.id="vpLightboxModal",a.className="hidden",a.innerHTML=`<div class="vp-lightbox-inner">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.75rem 1rem;background:#0f172a;color:#fff;">
                <div>
                    <div id="vpLbTitle" style="font-size:13px;font-weight:900;text-transform:uppercase;"></div>
                    <div id="vpLbNote" style="font-size:10px;color:#cbd5e1;"></div>
                </div>
                <button type="button" id="vpLbClose" class="vp-btn vp-btn-dark">✕ Tutup</button>
            </div>
            <div id="vpLbBody" style="background:#0f172a;"></div>
        </div>`,document.body.appendChild(a),a.addEventListener("click",d=>{d.target===a&&a.classList.add("hidden")}),a.querySelector("#vpLbClose").addEventListener("click",()=>a.classList.add("hidden")),document.addEventListener("keydown",d=>{d.key==="Escape"&&a&&!a.classList.contains("hidden")&&a.classList.add("hidden")})),a.querySelector("#vpLbTitle").textContent=e,a.querySelector("#vpLbNote").textContent=i||"";const s=a.querySelector("#vpLbBody");s.innerHTML=r,s.querySelectorAll(".vp-zoom-btn").forEach(d=>d.remove()),G(s),a.classList.remove("hidden")}function G(e){e.querySelectorAll(".vp-stage").forEach(r=>{const i=r.querySelector(".vp-bg-img"),a=r.querySelector(".vp-photo-overlay"),s=r.querySelector(".vp-wireframe-wrap"),d=r.querySelector(".vp-wire-hint");if(!i)return;const f=()=>{i.classList.remove("is-hidden"),a&&a.classList.remove("is-hidden"),s&&s.classList.add("is-hidden"),d&&d.classList.add("is-hidden")},g=()=>{i.classList.add("is-hidden"),a&&a.classList.add("is-hidden"),s&&s.classList.remove("is-hidden"),d&&d.classList.remove("is-hidden")};i.addEventListener("load",()=>{i.naturalWidth>0?f():g()}),i.addEventListener("error",g),i.complete&&(i.naturalWidth>0?f():g())})}function ae({container:e,mode:r="preview",eventMeta:i={},sponsors:a=[],venueConfig:s=null,supabaseClient:d=null,storageBucket:f="sponsor-ads",storagePrefix:g="venue-placement",onConfigChange:h=null}){if(!e)return;X();const u=r==="admin",p=Y(s),_=D(a),l=u?P:P.filter(t=>p.slots[t.key].enabled!==!1),c=()=>{typeof h=="function"&&h(p),ae({container:e,mode:r,eventMeta:i,sponsors:a,venueConfig:p,supabaseClient:d,storageBucket:f,storagePrefix:g,onConfigChange:h})},x=()=>{typeof h=="function"&&h(p)},v=l.map((t,o)=>{const n=p.slots[t.key],m=K(_,n.tiers),b=n.custom_bg_url||`/sponsor/asset/${t.file}`,E=o===1,$=u&&I.has(t.key),w=L.get(t.key)||null,z=t.key==="banner"?"vp-stage vp-stage-banner":"vp-stage",T=n.tiers.filter(k=>S[k]).map(k=>`<span class="vp-pinpoint-meta vp-tier-pill ${S[k].cls}">${S[k].icon} ${S[k].label}</span>`).join(""),A=Z(t,m,i),V=Q(m),C=u?`
            <div class="vp-admin-drawer venue-admin-only ${$?"":"hidden"}" data-vp-drawer="${t.key}">
                <div class="vp-ctrl-row" style="justify-content:space-between;">
                    <label style="display:inline-flex;align-items:center;gap:6px;font-weight:800;cursor:pointer;">
                        <input type="checkbox" data-vp-enable="${t.key}" ${n.enabled?"checked":""}>
                        Tampilkan slot ini di Preview Client
                    </label>
                    <button type="button" class="vp-btn vp-btn-danger" data-vp-reset="${t.key}" ${n.custom_bg_url?"":'disabled style="opacity:0.45;cursor:not-allowed;"'}>↺ Reset Default</button>
                </div>

                <div class="vp-ctrl-row">
                    <input type="file" accept="image/png,image/jpeg,image/webp" class="hidden" data-vp-file="${t.key}">
                    <button type="button" class="vp-btn vp-btn-primary" data-vp-upload-btn="${t.key}">📤 Upload Foto (sponsor-ads)</button>
                    <input type="url" placeholder="Atau tempel URL foto https://..." value="${y(n.custom_bg_url)}" data-vp-url-input="${t.key}" style="flex:1;min-width:160px;padding:0.35rem 0.5rem;border:1px solid #cbd5e1;border-radius:0.5rem;background:#fff;font-size:10.5px;">
                    <button type="button" class="vp-btn" data-vp-url-apply="${t.key}">Pakai URL</button>
                </div>

                ${w?`<div style="padding:0.35rem 0.55rem;border-radius:0.45rem;font-weight:700;font-size:10px;background:${w.type==="error"?"#ffe4e6":w.type==="success"?"#dcfce7":"#e0f2fe"};color:${w.type==="error"?"#9f1239":w.type==="success"?"#166534":"#075985"};">${y(w.msg)}</div>`:""}

                <div>
                    <div style="font-size:10px;font-weight:900;color:#475569;text-transform:uppercase;margin-bottom:4px;">Tier Sponsor yang Tampil di Slot Ini:</div>
                    <div class="vp-ctrl-row">
                        ${q.map(k=>`<label style="display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:9999px;border:1px solid #cbd5e1;background:#fff;font-weight:800;font-size:10px;cursor:pointer;">
                            <input type="checkbox" data-vp-tier="${t.key}" value="${k}" ${n.tiers.includes(k)?"checked":""}>
                            ${S[k].icon} ${S[k].label}
                        </label>`).join("")}
                    </div>
                </div>

                <div>
                    <label style="display:block;font-size:10px;font-weight:900;color:#475569;text-transform:uppercase;margin-bottom:3px;">Keterangan Ukuran / Media Fisik:</label>
                    <input type="text" value="${y(n.size_note)}" data-vp-size="${t.key}" style="width:100%;padding:0.35rem 0.55rem;border:1px solid #cbd5e1;border-radius:0.5rem;background:#fff;font-size:11px;font-weight:700;box-sizing:border-box;">
                </div>

                <div style="padding-top:4px;border-top:1px dashed #cbd5e1;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;margin-bottom:6px;">
                        <span style="font-size:10px;font-weight:900;color:#475569;text-transform:uppercase;">Posisi & Gaya Overlay (Aktif pada Foto Asli)</span>
                        <select data-vp-style="${t.key}" style="padding:0.2rem 0.45rem;border:1px solid #cbd5e1;border-radius:0.45rem;background:#fff;font-size:10px;font-weight:800;">
                            <option value="white" ${n.overlay_style==="white"?"selected":""}>Latar Putih (Badge)</option>
                            <option value="dark" ${n.overlay_style==="dark"?"selected":""}>Latar Gelap (Navy)</option>
                            <option value="gold" ${n.overlay_style==="gold"?"selected":""}>Banner Emas</option>
                            <option value="clean" ${n.overlay_style==="clean"?"selected":""}>Transparan Polos</option>
                        </select>
                    </div>
                    <div class="vp-slider-grid">
                        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;font-weight:800;">
                            <span>Posisi X: <strong data-vp-val-x="${t.key}">${n.overlay_x}%</strong></span>
                            <input type="range" min="10" max="90" value="${n.overlay_x}" data-vp-x="${t.key}">
                        </label>
                        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;font-weight:800;">
                            <span>Posisi Y: <strong data-vp-val-y="${t.key}">${n.overlay_y}%</strong></span>
                            <input type="range" min="10" max="90" value="${n.overlay_y}" data-vp-y="${t.key}">
                        </label>
                        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;font-weight:800;">
                            <span>Lebar Area: <strong data-vp-val-w="${t.key}">${n.overlay_width}%</strong></span>
                            <input type="range" min="25" max="96" value="${n.overlay_width}" data-vp-w="${t.key}">
                        </label>
                    </div>
                </div>
            </div>
        `:"";return`<article class="vp-card ${E?"vp-card-featured":""} ${n.enabled?"":"opacity-60"}" data-vp-card="${t.key}">
            <div class="vp-card-head">
                <div style="display:flex;align-items:flex-start;gap:0.5rem;min-width:0;">
                    <span class="vp-pinpoint-meta vp-code-badge">${t.code}</span>
                    <div style="min-width:0;">
                        <h3 style="font-size:13px;font-weight:900;color:#0f172a;line-height:1.25;">${y(t.title)}</h3>
                        <p style="font-size:10.5px;color:#64748b;margin-top:2px;line-height:1.3;">${y(t.subtitle)}</p>
                    </div>
                </div>
                ${u?`<button type="button" class="vp-btn venue-admin-only" data-vp-toggle-drawer="${t.key}">${$?"▲ Tutup":"⚙️ Atur"}</button>`:n.enabled?`<span class="vp-pinpoint-meta" style="font-size:9px;font-weight:900;color:#0284c7;background:#e0f2fe;padding:2px 7px;border-radius:9999px;white-space:nowrap;">${m.length} Brand</span>`:""}
            </div>

            <div class="${z}" data-vp-stage="${t.key}">
                <img class="vp-bg-img is-hidden" src="${y(b)}" alt="${y(t.title)}">
                <div class="vp-photo-overlay is-hidden" data-vp-overlay="${t.key}" data-style="${n.overlay_style}" style="left:${n.overlay_x}%;top:${n.overlay_y}%;width:${n.overlay_width}%;">
                    ${V}
                </div>
                ${A}
                ${u?`<span class="vp-wire-hint is-hidden venue-admin-only">Wireframe sementara • default /sponsor/asset/${y(t.file)}</span>`:""}
                <button type="button" class="vp-zoom-btn no-print" data-vp-zoom="${t.key}">🔍 Perbesar</button>
            </div>

            <div class="vp-card-foot">
                <span style="font-size:10px;font-weight:800;color:#334155;" data-vp-size-label="${t.key}">📐 ${y(n.size_note)}</span>
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">${T}</div>
            </div>
            ${C}
        </article>`}).join(""),F=l.length===0?'<div class="a4-sheet" style="text-align:center;color:#64748b;font-size:12px;font-weight:800;padding:2.5rem;">Belum ada titik Venue Placement yang diaktifkan untuk preview ini.</div>':`<div class="vp-grid">${v}</div>`;e.innerHTML=`<div class="vp-wrap ${N?"":"hide-vp-pinpoints"}" id="vpRootPanel">
        <div class="vp-header" style="margin-bottom:0.85rem;">
            <div>
                <div style="font-size:10px;font-weight:900;letter-spacing:0.14em;color:#fbbf24;text-transform:uppercase;">🏟️ VENUE &amp; ON-SITE BRANDING PREVIEW</div>
                <h2 style="font-size:16px;font-weight:900;text-transform:uppercase;margin-top:2px;">${y((i==null?void 0:i.event_name)||"EVENT")}</h2>
                <p style="font-size:11px;color:#cbd5e1;margin-top:2px;">${y([i==null?void 0:i.jadwal,i==null?void 0:i.lokasi].filter(Boolean).join(" • ")||"Simulasi penempatan fisik di area lomba")}</p>
            </div>
            <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                <span style="padding:0.25rem 0.65rem;border-radius:9999px;background:rgba(16,185,129,0.2);border:1px solid rgba(52,211,153,0.4);color:#a7f3d0;font-size:10px;font-weight:900;">${l.length} Titik Venue</span>
                <span style="padding:0.25rem 0.65rem;border-radius:9999px;background:rgba(251,191,36,0.18);border:1px solid rgba(251,191,36,0.4);color:#fde68a;font-size:10px;font-weight:900;">${a.length} Brand Aktif</span>
            </div>
        </div>

        <div class="vp-toggle-bar no-print" style="margin-bottom:0.9rem;">
            <label style="display:inline-flex;align-items:center;gap:0.45rem;cursor:pointer;font-size:11px;font-weight:900;color:#0f172a;">
                <input type="checkbox" id="chkShowVenuePinPoints" ${N?"checked":""} style="width:16px;height:16px;accent-color:#d97706;">
                Tampilkan Pin Point Slot &amp; Tier (V1&ndash;V5)
            </label>
            <span style="font-size:10px;font-weight:700;color:#64748b;">${u?"Mode Admin: upload foto custom atau atur posisi logo per titik":"Visualisasi penempatan brand di area fisik pertandingan"}</span>
        </div>

        ${F}
    </div>`,G(e);const U=e.querySelector("#vpRootPanel"),B=e.querySelector("#chkShowVenuePinPoints");if(B&&U&&B.addEventListener("change",()=>{N=B.checked,U.classList.toggle("hide-vp-pinpoints",!N)}),e.querySelectorAll("[data-vp-zoom]").forEach(t=>{t.addEventListener("click",()=>{const o=t.getAttribute("data-vp-zoom"),n=P.find(b=>b.key===o),m=e.querySelector(`[data-vp-stage="${o}"]`);!n||!m||te(`${n.code} — ${n.title}`,m.outerHTML,p.slots[o].size_note)})}),!u)return;e.querySelectorAll("[data-vp-toggle-drawer]").forEach(t=>{t.addEventListener("click",()=>{const o=t.getAttribute("data-vp-toggle-drawer");I.has(o)?I.delete(o):I.add(o),c()})}),e.querySelectorAll("[data-vp-enable]").forEach(t=>{t.addEventListener("change",()=>{const o=t.getAttribute("data-vp-enable");p.slots[o].enabled=t.checked,c()})}),e.querySelectorAll("[data-vp-tier]").forEach(t=>{t.addEventListener("change",()=>{const o=t.getAttribute("data-vp-tier"),n=Array.from(e.querySelectorAll(`[data-vp-tier="${o}"]:checked`)).map(m=>m.value);p.slots[o].tiers=n,c()})}),e.querySelectorAll("[data-vp-size]").forEach(t=>{t.addEventListener("input",()=>{const o=t.getAttribute("data-vp-size");p.slots[o].size_note=t.value;const n=e.querySelector(`[data-vp-size-label="${o}"]`);n&&(n.textContent="📐 "+t.value),x()})}),e.querySelectorAll("[data-vp-style]").forEach(t=>{t.addEventListener("change",()=>{const o=t.getAttribute("data-vp-style");p.slots[o].overlay_style=t.value;const n=e.querySelector(`[data-vp-overlay="${o}"]`);n&&n.setAttribute("data-style",t.value),x()})});const M=(t,o,n,m)=>{e.querySelectorAll(`[${t}]`).forEach(b=>{b.addEventListener("input",()=>{const E=b.getAttribute(t),$=Number(b.value);p.slots[E][o]=$;const w=e.querySelector(`[data-vp-overlay="${E}"]`);w&&(w.style[m]=`${$}%`);const z=e.querySelector(`[${n}="${E}"]`);z&&(z.textContent=`${$}%`),x()})})};M("data-vp-x","overlay_x","data-vp-val-x","left"),M("data-vp-y","overlay_y","data-vp-val-y","top"),M("data-vp-w","overlay_width","data-vp-val-w","width"),e.querySelectorAll("[data-vp-url-apply]").forEach(t=>{t.addEventListener("click",()=>{const o=t.getAttribute("data-vp-url-apply"),n=e.querySelector(`[data-vp-url-input="${o}"]`),m=String((n==null?void 0:n.value)||"").trim();if(m&&!H(m)){L.set(o,{type:"error",msg:"URL harus diawali https://, http://, atau /sponsor/asset/..."}),c();return}p.slots[o].custom_bg_url=m,L.set(o,{type:"success",msg:m?"URL foto diterapkan.":"Kembali ke asset default / wireframe."}),c()})}),e.querySelectorAll("[data-vp-reset]").forEach(t=>{t.addEventListener("click",()=>{const o=t.getAttribute("data-vp-reset");p.slots[o].custom_bg_url="",L.set(o,{type:"info",msg:"Direset ke default /sponsor/asset/ atau wireframe CSS."}),c()})}),e.querySelectorAll("[data-vp-upload-btn]").forEach(t=>{t.addEventListener("click",()=>{const o=t.getAttribute("data-vp-upload-btn"),n=e.querySelector(`[data-vp-file="${o}"]`);n&&n.click()})}),e.querySelectorAll("[data-vp-file]").forEach(t=>{t.addEventListener("change",async()=>{var m;const o=t.getAttribute("data-vp-file"),n=(m=t.files)==null?void 0:m[0];if(n){if(!(d!=null&&d.storage)){L.set(o,{type:"error",msg:"Supabase client tidak tersedia."}),c();return}L.set(o,{type:"info",msg:"⏳ Mengompres & mengunggah ke bucket "+f+"..."}),c();try{const{blob:b,ext:E,contentType:$}=await ee(n),w=Math.random().toString(36).slice(2,7),z=`${g}/${o}-${Date.now()}-${w}.${E}`,{error:T}=await d.storage.from(f).upload(z,b,{contentType:$,cacheControl:"3600",upsert:!1});if(T)throw T;const{data:A}=d.storage.from(f).getPublicUrl(z);if(!(A!=null&&A.publicUrl))throw new Error("Public URL tidak ditemukan.");p.slots[o].custom_bg_url=A.publicUrl;const V=Math.max(1,Math.round(b.size/1024));L.set(o,{type:"success",msg:`✅ Terunggah (${V} KB) ke ${f}/${z}`})}catch(b){L.set(o,{type:"error",msg:"Gagal upload: "+((b==null?void 0:b.message)||b)})}c()}})})}export{J as c,Y as n,ae as r};
