import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as B}from"./supabase-d7f51e06.js";const S="6285185223186",L="https://instagram.com/f1swimming";let h=[],g=0,m="Partner Brand",u="",k="F1 Swimming Event",E=L,I="@f1swimming",T=`https://wa.me/${S}`;function e(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(s){return s?Array.isArray(s.images)?s.images.filter(Boolean):s.imageUrl?[s.imageUrl]:[]:[]}function R(s){return!s||!Array.isArray(s.imageCaptions)?[]:s.imageCaptions}function F(){const s=document.getElementById("pitchPortraitPrintStyles");s&&s.remove();const i=document.createElement("style");i.id="pitchPortraitPrintStyles",i.textContent=`
        @media screen {
            html, body {
                height: 100dvh !important;
                overflow: hidden !important;
            }
            #deck {
                width: 100% !important;
                max-width: 480px !important;
                margin-left: auto !important;
                margin-right: auto !important;
                padding: 0.45rem 0.65rem !important;
                overflow-y: auto !important;
                scrollbar-width: none;
            }
            #deck::-webkit-scrollbar {
                display: none;
            }
            @media (min-width: 640px) {
                #deck {
                    border-left: 1px solid rgba(255, 255, 255, 0.12);
                    border-right: 1px solid rgba(255, 255, 255, 0.12);
                    box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.65);
                }
            }
            #deck .slide {
                display: none;
                width: 100% !important;
                max-width: 100% !important;
                min-height: 100% !important;
                justify-content: center !important;
                padding: 0.85rem 0.9rem !important;
                border-radius: 1.25rem;
                box-sizing: border-box !important;
            }
            #deck .slide.active {
                display: flex !important;
                flex-direction: column !important;
            }
            .print-only-bar {
                display: none !important;
            }
        }

        @media print {
            @page {
                size: A4 portrait;
                margin: 0;
            }
            * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                color-adjust: exact !important;
            }
            html, body {
                display: block !important;
                width: 210mm !important;
                height: auto !important;
                min-height: 0 !important;
                overflow: visible !important;
                margin: 0 !important;
                padding: 0 !important;
                background: #ffffff !important;
            }
            header, nav, footer,
            #prevBtn, #nextBtn, #slideDotsContainer,
            #floatIgBtn, #floatWaBtn, #clientZoomModal,
            .no-print {
                display: none !important;
            }
            #deck {
                display: block !important;
                width: 210mm !important;
                max-width: 210mm !important;
                height: auto !important;
                min-height: 0 !important;
                overflow: visible !important;
                padding: 0 !important;
                margin: 0 !important;
                border: none !important;
                box-shadow: none !important;
            }
            #deck .slide {
                display: block !important;
                position: relative !important;
                width: 210mm !important;
                height: 296mm !important;
                min-height: 296mm !important;
                max-height: 296mm !important;
                padding: 0 !important;
                margin: 0 !important;
                border-radius: 0 !important;
                box-sizing: border-box !important;
                overflow: hidden !important;
                page-break-after: always !important;
                break-after: page !important;
            }
            #deck .slide:last-child {
                page-break-after: auto !important;
                break-after: auto !important;
            }
            .print-top-bar {
                display: flex !important;
                position: absolute !important;
                top: 11mm !important;
                left: 15mm !important;
                right: 15mm !important;
            }
            .slide-body-wrap {
                position: absolute !important;
                top: 24mm !important;
                bottom: 22mm !important;
                left: 15mm !important;
                right: 15mm !important;
                display: flex !important;
                flex-direction: column !important;
                justify-content: center !important;
                overflow: hidden !important;
            }
            .print-bottom-bar {
                display: flex !important;
                position: absolute !important;
                bottom: 10mm !important;
                left: 15mm !important;
                right: 15mm !important;
            }
            .print-img-single {
                max-height: 150mm !important;
                width: auto !important;
                max-width: 100% !important;
                margin: 0 auto !important;
            }
            .print-img-multi {
                max-height: 70mm !important;
                width: auto !important;
                max-width: 100% !important;
                margin: 0 auto !important;
            }
        }
    `,document.head.appendChild(i)}function _(){if(document.getElementById("btnClientPrintPdf"))return;const s=document.getElementById("currentSlideNum"),i=s?s.parentElement:null;if(!i||!i.parentElement)return;const a=document.createElement("button");a.id="btnClientPrintPdf",a.type="button",a.title="Simpan / Cetak Proposal ke PDF",a.className="no-print px-2.5 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/50 text-emerald-300 text-[11px] font-black tracking-wide transition cursor-pointer shrink-0",a.innerHTML="📄 PDF",a.addEventListener("click",()=>{const n=P(),t=n?`/event-pitch-print.html?brand=${encodeURIComponent(n)}`:"/event-pitch-print.html";window.location.href=t}),i.parentElement.insertBefore(a,i)}function D(s,i=""){let a=document.getElementById("clientZoomModal");a||(a=document.createElement("div"),a.id="clientZoomModal",a.className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm hidden flex-col items-center justify-center p-4 cursor-zoom-out",a.innerHTML=`
            <button type="button" id="clientZoomCloseBtn" class="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-black">✕ Tutup</button>
            <img id="clientZoomImg" src="" alt="Preview" class="max-w-[95vw] max-h-[82vh] object-contain rounded-2xl shadow-2xl border border-white/20">
            <p id="clientZoomCap" class="mt-3 text-xs font-black uppercase tracking-wider text-cyan-300 text-center"></p>
        `,a.addEventListener("click",()=>{a.classList.add("hidden"),a.classList.remove("flex")}),document.body.appendChild(a));const n=document.getElementById("clientZoomImg"),t=document.getElementById("clientZoomCap");n&&(n.src=s||""),t&&(t.textContent=i||"",t.style.display=i?"block":"none"),a.classList.remove("hidden"),a.classList.add("flex")}window.openClientZoomModal=D;function P(){const s=new URLSearchParams(window.location.search),i=s.get("brand")||s.get("slug");if(i)return i.trim().toLowerCase();const a=window.location.pathname.split("/").filter(Boolean);if(a.length>=2&&a[0]==="event-pitch")return decodeURIComponent(a[1]).trim().toLowerCase();const n=a[a.length-1]||"";return n&&!n.endsWith(".html")&&n!=="event-pitch"&&n!=="event-pitch-client"?decodeURIComponent(n).trim().toLowerCase():""}function O(s){const i=String(s||"").trim();if(!i)return{url:L,label:"@f1swimming"};if(/^https?:\/\//i.test(i)){const n=i.replace(/^https?:\/\/(www\.)?instagram\.com\//i,"").replace(/\/+$/,"");return{url:i,label:n?`@${n.split("/")[0]}`:"IG Event"}}const a=i.replace(/^@+/,"").replace(/\/+$/,"");return{url:`https://instagram.com/${a}`,label:`@${a}`}}function M(s,i,a,n=""){let t=String(s||"").replace(/\D/g,"");t.startsWith("0")&&(t="62"+t.slice(1)),t||(t=S);const o=n?` (Paket *${n}*)`:"",l=`Halo Admin Ads F1Swimming, saya dari *${i}* tertarik membahas kerja sama sponsorship${o} untuk event *${a}*.`;return`https://wa.me/${t}?text=${encodeURIComponent(l)}`}document.addEventListener("DOMContentLoaded",async()=>{var a,n,t;F(),_();const s=P(),i=document.getElementById("deck");if(!s){i.innerHTML=`
            <div class="text-center m-auto max-w-sm bg-slate-800/80 p-6 rounded-3xl border border-slate-700">
                <p class="text-3xl mb-2">🔍</p>
                <h1 class="text-lg font-black text-white mb-1.5">Link Proposal Tidak Valid</h1>
                <p class="text-xs text-slate-400">Pastikan Anda membuka tautan resmi proposal sponsorship dari F1Swimming.</p>
            </div>
        `;return}try{const{data:o,error:l}=await B.from("sponsor_pitches").select("*").eq("pitch_slug",s).maybeSingle();if(l)throw l;if(!o){i.innerHTML=`
                <div class="text-center m-auto max-w-sm bg-slate-800/80 p-6 rounded-3xl border border-slate-700">
                    <p class="text-3xl mb-2">📭</p>
                    <h1 class="text-lg font-black text-white mb-1.5">Proposal Tidak Ditemukan</h1>
                    <p class="text-xs text-slate-400">Deck kemitraan untuk <span class="text-emerald-400 font-mono">${e(s)}</span> belum tersedia atau telah diperbarui.</p>
                </div>
            `;return}m=o.company_name||"Partner Brand",u=o.corporate_logo||"";let d={};if(typeof o.approach_message=="string")try{d=JSON.parse(o.approach_message)||{}}catch{}if(!u&&d.brandLogoUrl&&(u=d.brandLogoUrl),!u&&Array.isArray(o.brand_ids)&&o.brand_ids.length>0){const{data:x}=await B.from("master_sponsors").select("logo_url").in("id",o.brand_ids);x&&((a=x[0])!=null&&a.logo_url)&&(u=x[0].logo_url)}Array.isArray(o.slides_data)&&o.slides_data.length>0?h=o.slides_data:Array.isArray(d.slides)&&d.slides.length>0&&(h=d.slides),h.length===0&&(h=[{layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`F1 Swimming Championship x ${m}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",items:[]}]),k=d.eventName||((t=(n=h[0])==null?void 0:n.title)==null?void 0:t.split(" x ")[0])||"F1 Swimming Event";const c=O(d.eventIg);E=c.url,I=c.label;const y=d.eventCpWa||S;if(T=M(y,m,k),document.title=`Sponsorship Deck: ${k} × ${m} | F1Swimming`,document.getElementById("headerBrandName").innerText=m,document.getElementById("headerBrandBadge").classList.remove("hidden"),u){const x=document.getElementById("headerBrandLogo");x.src=u,x.classList.remove("hidden")}const C=document.getElementById("floatIgBtn"),f=document.getElementById("floatIgLabel");C&&(C.href=E),f&&(f.innerText=I);const w=document.getElementById("floatWaBtn");w&&(w.href=T),W(y),Z(),new URLSearchParams(window.location.search).get("print")==="1"&&setTimeout(()=>window.print(),750)}catch(o){i.innerHTML=`
            <div class="text-center m-auto max-w-sm bg-slate-800/80 p-6 rounded-3xl border border-red-800">
                <p class="text-2xl mb-1.5">⚠️</p>
                <p class="text-xs font-bold text-red-400">Gagal memuat slide: ${e(o.message)}</p>
            </div>
        `}});function H({brandName:s="Partner Brand",brandLogoUrl:i="",eventName:a="F1 Swimming Championship",isPrint:n=!1}){const t=e(s||"Partner Brand"),o=e((a||"F1 SWIMMING CHAMPIONSHIP").toUpperCase()),l=n?"18px 22px":"11px 13px",d=n?"20px":"13px",c=n?"11px":"7.5px",y=n?"16px":"10.5px",C=n?"12px":"8px",f=n?"9.5px":"6.5px",w=n?"9.5px":"6.2px",b=n?"10px":"6.5px",x=n?"30px":"18px",r=n?"74":"44",p=n?"26":"15",v=i?`<div style="display:flex;align-items:center;gap:6px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:3px 7px;box-shadow:0 1px 3px rgba(0,0,0,0.06);">
                <span style="font-size:${f};font-weight:800;color:#64748b;letter-spacing:0.06em;text-transform:uppercase;">Supported By</span>
                <img src="${e(i)}" alt="${t}" style="height:${x};width:auto;max-width:85px;object-fit:contain;" onerror="this.style.display='none'">
           </div>`:`<div style="background:#fef3c7;border:1px solid #f59e0b;border-radius:8px;padding:3px 8px;">
                <span style="font-size:${f};font-weight:900;color:#92400e;text-transform:uppercase;">OFFICIAL PARTNER: ${t}</span>
           </div>`;return`
        <div style="width:100%;aspect-ratio:1.414/1;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 65%,#fefce8 100%);border:3px solid #1e3a8a;border-radius:14px;padding:${l};box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.28);color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">
            <div style="position:absolute;inset:5px;border:1.5px solid #d97706;border-radius:10px;pointer-events:none;"></div>

            <!-- HEADER SERTIFIKAT -->
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;position:relative;z-index:1;">
                <div style="text-align:left;">
                    <span style="display:inline-block;background:#0f172a;color:#38bdf8;font-size:${f};font-weight:900;padding:2px 6px;border-radius:5px;letter-spacing:0.08em;">F1SWIMMING • VERIFIED</span>
                    <p style="font-size:${f};font-family:monospace;color:#64748b;font-weight:700;margin:2px 0 0 0;">No. CERT/2027/0142</p>
                </div>
                ${v}
            </div>

            <!-- KONTEN UTAMA PRESTASI -->
            <div style="position:relative;z-index:1;margin:auto 0;">
                <p style="font-size:${f};font-weight:900;letter-spacing:0.18em;color:#b45309;text-transform:uppercase;margin:0;">CERTIFICATE OF ACHIEVEMENT</p>
                <h3 style="font-size:${d};font-weight:900;letter-spacing:0.04em;color:#0f172a;text-transform:uppercase;margin:1px 0 2px 0;line-height:1.1;">SERTIFIKAT PRESTASI</h3>
                <p style="font-size:${c};font-weight:800;color:#1e40af;letter-spacing:0.06em;margin:0 0 5px 0;">${o}</p>

                <p style="font-size:${f};color:#475569;margin:0;">Diberikan dengan bangga kepada:</p>
                <div style="display:inline-block;border-bottom:1.5px solid #cbd5e1;padding:1px 14px;margin:2px 0;">
                    <p style="font-size:${y};font-weight:900;color:#0f172a;letter-spacing:0.03em;margin:0;">MUHAMMAD RAYYAN ALFARIZI</p>
                </div>
                <p style="font-size:${f};font-weight:700;color:#334155;margin:1px 0 4px 0;">Kontingen: <strong>JR ACADEMY SURABAYA</strong> • F1 ID: <span style="font-family:monospace;">F1S-0824</span></p>

                <div style="display:inline-block;background:linear-gradient(90deg,#eff6ff,#fef3c7,#eff6ff);border:1px solid #bfdbfe;border-radius:999px;padding:2px 12px;">
                    <span style="font-size:${C};font-weight:900;color:#1e3a8a;">🏆 JUARA I — 50M GAYA BEBAS PUTRA (KU 2015) • 00:31.84</span>
                </div>
            </div>

            <!-- 3 TANDA TANGAN LANDSCAPE -->
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:end;position:relative;z-index:1;padding-top:3px;border-top:1px dashed #cbd5e1;">
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${w};font-weight:700;color:#64748b;">Mengetahui,</span>
                    <svg width="${r}" height="${p}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M12 24 C22 8, 30 28, 42 14 C50 6, 56 26, 76 16" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:86%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${b};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Ketua Acara</p>
                        <p style="font-size:${f};color:#64748b;margin:0;">Panitia Pelaksana</p>
                    </div>
                </div>

                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${w};font-weight:700;color:#64748b;">Disahkan Oleh,</span>
                    <svg width="${r}" height="${p}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M14 20 C25 27, 34 7, 46 21 C54 28, 63 10, 78 14" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:86%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${b};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Technical Delegate</p>
                        <p style="font-size:${f};color:#64748b;margin:0;">Official Perlombaan</p>
                    </div>
                </div>

                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${w};font-weight:800;color:#b45309;">Official Partner,</span>
                    <svg width="${r}" height="${p}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M10 22 C24 10, 32 25, 48 12 C58 5, 64 24, 80 15" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:92%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${b};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Direktur ${t}</p>
                        <p style="font-size:${f};color:#64748b;margin:0;">${t}</p>
                    </div>
                </div>
            </div>
        </div>
    `}function K({brandName:s="Partner Brand",brandLogoUrl:i="",eventName:a="F1 Swimming Championship"}){const n=e(s||"Partner Brand"),t=e((a||"F1 SWIMMING CHAMPIONSHIP").toUpperCase()),o=i?`<img src="${e(i)}" alt="${n}" style="height:22px;width:auto;max-width:96px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:10px;font-weight:900;color:#0f172a;letter-spacing:0.04em;text-transform:uppercase;">${n}</span>`,l=i?`<img src="${e(i)}" alt="${n}" style="height:14px;width:auto;max-width:56px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:7px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1;">${n}</span>`,d=[1,2,3];return`
        <div style="width:100%;aspect-ratio:16/9.5;background:linear-gradient(180deg,#0f172a 0%,#172554 44%,#0284c7 45%,#0369a1 100%);border:2.5px solid #38bdf8;border-radius:14px;box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.3);display:flex;flex-direction:column;justify-content:space-between;color:#ffffff;">

            <!-- 1. JEMBATAN START (OVERHEAD START BRIDGE) -->
            <div style="padding:8px 10px 0 10px;position:relative;z-index:2;">
                <div style="background:linear-gradient(90deg,#0f172a 0%,#1e3a8a 50%,#0f172a 100%);border:1.5px solid #fbbf24;border-radius:10px;padding:5px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 6px 16px rgba(0,0,0,0.35);">
                    <div style="text-align:left;min-width:0;">
                        <span style="display:inline-block;background:#fbbf24;color:#0f172a;font-size:6.5px;font-weight:900;padding:1.5px 5px;border-radius:4px;letter-spacing:0.08em;">JEMBATAN START</span>
                        <p style="font-size:7px;font-weight:800;color:#e0f2fe;margin:2px 0 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:110px;">${t}</p>
                    </div>

                    <div style="background:#ffffff;border:1.5px solid #e2e8f0;border-radius:8px;padding:3px 10px;display:flex;align-items:center;gap:6px;box-shadow:0 2px 6px rgba(0,0,0,0.18);shrink:0;">
                        ${o}
                        <span style="font-size:6.5px;font-weight:900;color:#1e40af;border-left:1px solid #cbd5e1;padding-left:6px;text-transform:uppercase;line-height:1.15;text-align:left;">OFFICIAL<br>START LINE</span>
                    </div>

                    <div style="text-align:right;min-width:0;">
                        <span style="display:inline-block;background:rgba(56,189,248,0.2);border:1px solid rgba(56,189,248,0.5);color:#7dd3fc;font-size:6.5px;font-weight:900;padding:1.5px 5px;border-radius:4px;">F1SWIMMING</span>
                        <p style="font-size:6.5px;font-weight:700;color:#bae6fd;margin:2px 0 0 0;">MAIN CAMERA VIEW</p>
                    </div>
                </div>
                <div style="display:flex;justify-content:space-between;padding:0 12px;">
                    <div style="width:6px;height:14px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                    <div style="width:6px;height:14px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                </div>
            </div>

            <!-- 2. POOL DECK & 3 STARTING BLOCKS -->
            <div style="position:relative;z-index:2;margin-top:auto;">
                <div style="background:linear-gradient(180deg,#cbd5e1 0%,#94a3b8 100%);border-top:2px solid #f8fafc;border-bottom:3px solid #0f172a;padding:4px 14px 6px 14px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:end;">
                    ${d.map(c=>`
                        <div style="display:flex;flex-direction:column;align-items:center;">
                            <div style="width:78%;height:7px;background:linear-gradient(90deg,#1e293b,#334155);border-top:2px solid #38bdf8;border-radius:4px 4px 0 0;display:flex;align-items:center;justify-content:space-between;padding:0 4px;">
                                <span style="font-size:5.5px;font-weight:900;color:#38bdf8;">LN ${c}</span>
                                <span style="width:12px;height:2px;background:#fbbf24;border-radius:2px;"></span>
                            </div>
                            <div style="width:72%;background:linear-gradient(180deg,#f8fafc 0%,#e2e8f0 100%);border:1.5px solid #1e3a8a;border-radius:0 0 6px 6px;padding:3px 4px;box-shadow:0 4px 8px rgba(15,23,42,0.35);display:flex;flex-direction:column;align-items:center;gap:2px;">
                                <div style="width:100%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #cbd5e1;padding-bottom:1px;">
                                    <span style="background:#0f172a;color:#ffffff;font-size:6.5px;font-weight:900;padding:0.5px 4px;border-radius:3px;">${c}</span>
                                    <span style="font-size:5.5px;font-weight:800;color:#475569;text-transform:uppercase;">PARTNER</span>
                                </div>
                                <div style="height:17px;display:flex;align-items:center;justify-content:center;width:100%;">
                                    ${l}
                                </div>
                            </div>
                        </div>
                    `).join("")}
                </div>

                <!-- 3. LINTASAN KOLAM RENANG -->
                <div style="background:linear-gradient(180deg,#0284c7 0%,#0369a1 100%);padding:6px 14px 7px 14px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;position:relative;">
                    ${d.map(c=>`
                        <div style="text-align:center;border-left:2px dashed #fbbf24;border-right:2px dashed #fbbf24;padding:2px 0;">
                            <span style="display:inline-block;background:rgba(15,23,42,0.45);color:#e0f2fe;font-size:6.5px;font-weight:900;letter-spacing:0.1em;padding:1.5px 7px;border-radius:999px;">LINTASAN ${c}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `}function U({brandName:s="Partner Brand",brandLogoUrl:i="",eventName:a="F1 Swimming Championship"}){const n=e(s||"Partner Brand"),t=e((a||"F1 SWIMMING CHAMPIONSHIP").toUpperCase()),o=i?`<img src="${e(i)}" alt="${n}" style="height:20px;width:auto;max-width:74px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:8px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.1;">${n}</span>`,l=i?`<img src="${e(i)}" alt="${n}" style="height:24px;width:auto;max-width:84px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:9px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.1;">${n}</span>`,d=(c=!1)=>`
        <svg viewBox="0 0 200 185" style="width:100%;height:100%;display:block;filter:drop-shadow(0 6px 12px rgba(15,23,42,0.22));">
            <defs>
                <linearGradient id="jerseyBody_${c?"b":"f"}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="55%" stop-color="#1e3a8a"/>
                    <stop offset="100%" stop-color="#0f172a"/>
                </linearGradient>
            </defs>
            <path d="M66 16 L36 30 L14 66 L38 80 L52 58 L52 172 L148 172 L148 58 L162 80 L186 66 L164 30 L134 16 Q100 30 66 16 Z"
                  fill="url(#jerseyBody_${c?"b":"f"})" stroke="#38bdf8" stroke-width="2"/>
            <path d="M36 30 L52 58 L46 62 L30 34 Z" fill="#38bdf8"/>
            <path d="M164 30 L148 58 L154 62 L170 34 Z" fill="#fbbf24"/>
            <rect x="52" y="72" width="4" height="96" fill="#38bdf8" opacity="0.7"/>
            <rect x="144" y="72" width="4" height="96" fill="#fbbf24" opacity="0.7"/>
            ${c?'<path d="M68 16 Q100 25 132 16 Q100 31 68 16 Z" fill="#38bdf8"/>':`<path d="M68 16 Q100 38 132 16 L124 23 Q100 44 76 23 Z" fill="#fbbf24"/>
                   <rect x="97" y="29" width="6" height="22" rx="2" fill="#38bdf8"/>`}
        </svg>
    `;return`
        <div style="width:100%;aspect-ratio:16/9.5;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 60%,#e0f2fe 100%);border:2.5px solid #1e3a8a;border-radius:14px;padding:8px 12px;box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.28);color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;">

            <!-- HEADER MOCKUP JERSEY -->
            <div style="text-align:center;border-bottom:1px dashed #cbd5e1;padding-bottom:4px;">
                <p style="font-size:9px;font-weight:900;letter-spacing:0.12em;color:#0f172a;text-transform:uppercase;margin:0;">OFFICIAL COMMITTEE JERSEY MOCKUP</p>
                <p style="font-size:6.5px;font-weight:700;color:#475569;margin:1px 0 0 0;">SERAGAM RESMI PANITIA — ${t} × ${n}</p>
            </div>

            <!-- 2 KOLOM: TAMPAK DEPAN & TAMPAK BELAKANG -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;margin:auto 0;padding:2px 0;">

                <!-- SISI KIRI: TAMPAK DEPAN -->
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <div style="position:relative;width:142px;height:132px;">
                        ${d(!1)}
                        <div style="position:absolute;top:38px;left:43px;right:43px;display:flex;align-items:center;justify-content:space-between;">
                            <span style="background:#0284c7;color:#ffffff;font-size:5px;font-weight:900;padding:1px 3px;border-radius:2px;">F1S</span>
                            <span style="background:#fbbf24;color:#0f172a;font-size:5px;font-weight:900;padding:1px 3px;border-radius:2px;">CREW</span>
                        </div>
                        <div style="position:absolute;top:56px;left:41px;right:41px;background:#ffffff;border-radius:6px;padding:3px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 5px rgba(0,0,0,0.25);">
                            <span style="font-size:4.5px;font-weight:900;color:#64748b;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:1px;">OFFICIAL PARTNER</span>
                            ${o}
                        </div>
                    </div>
                    <p style="font-size:7px;font-weight:900;color:#0f172a;text-transform:uppercase;margin:2px 0 0 0;letter-spacing:0.05em;">TAMPAK DEPAN</p>
                    <p style="font-size:5.5px;font-weight:700;color:#64748b;margin:0;">(FRONT SIDE)</p>
                </div>

                <!-- SISI KANAN: TAMPAK BELAKANG -->
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <div style="position:relative;width:142px;height:132px;">
                        ${d(!0)}
                        <div style="position:absolute;top:32px;left:38px;right:38px;text-align:center;">
                            <span style="display:block;font-size:8.5px;font-weight:900;color:#fbbf24;letter-spacing:0.14em;line-height:1;">PANITIA</span>
                            <span style="display:block;font-size:4.8px;font-weight:800;color:#bae6fd;letter-spacing:0.06em;margin-top:1px;">OFFICIAL COMMITTEE</span>
                        </div>
                        <div style="position:absolute;top:54px;left:39px;right:39px;background:#ffffff;border-radius:6px;padding:4px 5px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.25);">
                            <span style="font-size:4.5px;font-weight:900;color:#1e40af;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:1px;">SUPPORTED BY</span>
                            ${l}
                        </div>
                    </div>
                    <p style="font-size:7px;font-weight:900;color:#0f172a;text-transform:uppercase;margin:2px 0 0 0;letter-spacing:0.05em;">TAMPAK BELAKANG</p>
                    <p style="font-size:5.5px;font-weight:700;color:#64748b;margin:0;">(BACK SIDE)</p>
                </div>

            </div>

            <!-- FOOTER SPEC JERSEY -->
            <div style="display:flex;align-items:center;justify-content:center;gap:6px;border-top:1px dashed #cbd5e1;padding-top:3px;">
                <span style="background:#0f172a;color:#38bdf8;font-size:6px;font-weight:900;padding:1.5px 6px;border-radius:4px;">DRY-FIT UV PRO</span>
                <span style="background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;font-size:6px;font-weight:800;padding:1.5px 6px;border-radius:4px;">FULL SUBLIMATION PRINT</span>
                <span style="background:#fef3c7;border:1px solid #fde68a;color:#92400e;font-size:6px;font-weight:800;padding:1.5px 6px;border-radius:4px;">100% TIM PANITIA &amp; WASIT</span>
            </div>
        </div>
    `}function z(s){const i={navy:{bodyBg:"#0f172a",slideBgStyle:"background: linear-gradient(145deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #f8fafc;",accentText:"text-cyan-300",subAccentText:"text-blue-300",pillClass:"bg-cyan-500/20 text-cyan-200 border-cyan-400/50",cardClass:"bg-white/10 border-white/20 text-white",featuredCardClass:"bg-gradient-to-br from-blue-800/90 to-cyan-950/90 border-2 border-cyan-400 text-white",emeraldCardClass:"bg-emerald-900/50 border-emerald-400/50 text-white",subTextClass:"text-slate-200",mutedTextClass:"text-slate-300"},emerald:{bodyBg:"#022c22",slideBgStyle:"background: linear-gradient(145deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;",accentText:"text-emerald-300",subAccentText:"text-teal-200",pillClass:"bg-emerald-500/20 text-emerald-200 border-emerald-400/50",cardClass:"bg-white/10 border-emerald-300/25 text-white",featuredCardClass:"bg-gradient-to-br from-emerald-800 to-teal-950 border-2 border-emerald-300 text-white",emeraldCardClass:"bg-teal-900/60 border-teal-400/60 text-white",subTextClass:"text-emerald-100",mutedTextClass:"text-emerald-200"},gold:{bodyBg:"#18120b",slideBgStyle:"background: linear-gradient(145deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;",accentText:"text-amber-300",subAccentText:"text-yellow-200",pillClass:"bg-amber-500/25 text-amber-200 border-amber-400/50",cardClass:"bg-white/10 border-amber-300/30 text-white",featuredCardClass:"bg-gradient-to-br from-amber-800/90 to-stone-900 border-2 border-amber-400 text-white",emeraldCardClass:"bg-amber-950/70 border-amber-500/60 text-amber-50",subTextClass:"text-amber-100",mutedTextClass:"text-amber-200"},burgundy:{bodyBg:"#2a0813",slideBgStyle:"background: linear-gradient(145deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;",accentText:"text-rose-200",subAccentText:"text-pink-200",pillClass:"bg-rose-500/25 text-rose-100 border-rose-300/50",cardClass:"bg-white/10 border-rose-300/30 text-white",featuredCardClass:"bg-gradient-to-br from-rose-800 to-slate-900 border-2 border-rose-300 text-white",emeraldCardClass:"bg-pink-950/70 border-pink-400/60 text-rose-50",subTextClass:"text-rose-100",mutedTextClass:"text-rose-200"},light:{bodyBg:"#f8fafc",slideBgStyle:"background: linear-gradient(145deg, #ffffff 0%, #f1f5f9 55%, #dbeafe 100%); color: #0f172a;",accentText:"text-blue-700",subAccentText:"text-emerald-700",pillClass:"bg-blue-100 text-blue-800 border-blue-300",cardClass:"bg-white border-slate-300 text-slate-900 shadow-md",featuredCardClass:"bg-gradient-to-br from-blue-700 to-slate-900 border-2 border-blue-500 text-white shadow-xl",emeraldCardClass:"bg-emerald-50 border-emerald-400 text-slate-900",subTextClass:"text-slate-700",mutedTextClass:"text-slate-600"},livin:{bodyBg:"#facc15",slideBgStyle:"background: linear-gradient(145deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;",accentText:"text-blue-950",subAccentText:"text-blue-900",pillClass:"bg-blue-950 text-yellow-300 border-blue-900",cardClass:"bg-white/95 border-blue-950/25 text-slate-900 shadow-lg",featuredCardClass:"bg-blue-950 border-2 border-blue-900 text-white shadow-2xl",emeraldCardClass:"bg-blue-900 text-white border-blue-800",subTextClass:"text-slate-900",mutedTextClass:"text-slate-800"}};return i[s]||i.navy}function W(s){const i=document.getElementById("deck");document.getElementById("totalSlideNum").innerText=h.length,i.innerHTML=h.map((a,n)=>{const t=z(a.theme||"navy"),o=Array.isArray(a.items)?a.items:[],l=a.layout||"cover",d=j(a),c=R(a),y=n===h.length-1,C=l.startsWith("placement_")&&l!=="placement_overview_12"||l==="brand_placement_view",f=`
            <div class="print-only-bar print-top-bar items-center justify-between pb-2 border-b border-current/20">
                <div class="flex items-center gap-2">
                    <span class="font-black text-xs tracking-widest uppercase">F1<span class="opacity-80">SWIMMING</span></span>
                    <span class="text-[10px] font-bold opacity-75">• ${e(m)}</span>
                </div>
                <div class="flex items-center gap-2">
                    ${u?`<img src="${e(u)}" class="h-7 w-auto object-contain bg-white rounded-md px-1.5 py-0.5">`:""}
                    <span class="text-[10px] font-mono font-bold opacity-80">Slide ${n+1} / ${h.length}</span>
                </div>
            </div>
        `,w=`
            <div class="print-only-bar print-bottom-bar items-center justify-between pt-2 border-t border-current/20 text-[9px] opacity-80">
                <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • f1swimming.com</span>
                <span class="font-mono font-bold">Halaman ${n+1} dari ${h.length}</span>
            </div>
        `,b=a.badge?`<div class="mb-2"><span class="${t.pillClass} font-black px-3 py-1 rounded-full text-[10px] tracking-widest uppercase border inline-block">${e(a.badge)}</span></div>`:"";let x="";if(l==="cover"){const r=u?`<div class="bg-white rounded-2xl px-4 py-3 shadow-xl inline-flex flex-col items-center justify-center border border-slate-200">
                        <img src="${e(u)}" alt="${e(m)}" class="max-h-16 w-auto object-contain">
                        <span class="text-[9px] font-black uppercase tracking-widest text-slate-600 mt-1.5">OFFICIAL PARTNER CANDIDATE</span>
                   </div>`:`<div class="${t.cardClass} rounded-2xl px-5 py-3 border inline-block shadow-lg">
                        <p class="text-[9px] font-black uppercase tracking-widest ${t.mutedTextClass}">PREPARED EXCLUSIVELY FOR</p>
                        <p class="text-xl font-black ${t.accentText} mt-0.5">${e(m)}</p>
                   </div>`;x=`
                <div class="text-center w-full">
                    ${b}
                    <h1 class="text-2xl sm:text-3xl font-black mb-2 tracking-tight uppercase drop-shadow leading-tight">
                        ${e(a.title)}
                    </h1>
                    <h2 class="text-xs sm:text-sm font-semibold ${t.subTextClass} mb-4 leading-snug">
                        ${e(a.subtitle)}
                    </h2>

                    <div class="mb-4 flex flex-col items-center gap-2">
                        ${d[0]?`<img src="${e(d[0])}" class="print-img-single w-full h-40 object-cover rounded-2xl shadow-xl border border-white/20">`:r}
                        <p class="text-[10px] font-black tracking-widest uppercase ${t.accentText}">PT. Teknologi Prestasi Indonesia • <span class="underline">f1swimming.com</span></p>
                    </div>

                    ${o.length>0?`
                        <div class="grid grid-cols-3 gap-2 text-left w-full">
                            ${o.slice(0,3).map((p,v)=>`
                                <div class="${t.cardClass} p-2.5 rounded-2xl border shadow">
                                    <p class="text-[8px] font-black uppercase tracking-wider ${v===1?t.accentText:t.subAccentText} truncate">${e(p.tag)}</p>
                                    <h3 class="text-[11px] font-black mt-0.5 leading-tight">${e(p.heading)}</h3>
                                    <p class="${t.mutedTextClass} text-[9px] mt-0.5 leading-tight">${e(p.desc)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `}else if(l==="problem_solution")x=`
                <div class="w-full">
                    <div class="text-center mb-3.5">
                        ${b}
                        <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-xs ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-3 text-left w-full">
                        ${o.map((r,p)=>{const v=p===1;return`
                                <div class="${v?t.emeraldCardClass:t.cardClass} p-4 rounded-2xl border shadow-lg">
                                    <div class="flex items-center gap-2 mb-1">
                                        <span class="text-lg">${v?"🏊‍♂️":"📊"}</span>
                                        <p class="text-[10px] font-black uppercase tracking-widest ${v?"text-emerald-300":"text-rose-300"}">${e(r.tag)}</p>
                                    </div>
                                    <h3 class="text-sm font-black mb-1 leading-snug">${e(r.heading)}</h3>
                                    <p class="text-xs ${t.subTextClass} leading-relaxed">${e(r.desc)}</p>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `;else if(l==="audience_stats")x=`
                <div class="w-full">
                    <div class="text-center mb-3.5">
                        ${b}
                        <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-xs ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-2.5 w-full text-left">
                        ${o.map((r,p)=>`
                            <div class="${p===0?t.featuredCardClass:t.cardClass} p-3.5 rounded-2xl border shadow-lg">
                                <p class="text-2xl font-black ${p===0?"text-emerald-300":t.accentText} tracking-tight leading-none">${e(r.tag)}</p>
                                <h3 class="text-sm font-black mt-1 leading-snug">${e(r.heading)}</h3>
                                <p class="text-[11px] ${p===0?"text-blue-100":t.subTextClass} leading-snug mt-1">${e(r.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `;else if(l==="placement_overview_12")x=`
                <div class="w-full">
                    <div class="text-center mb-2.5">
                        ${b}
                        <h2 class="text-lg sm:text-xl font-black mb-1 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-[11px] ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-2 gap-1.5 w-full text-left">
                        ${o.map(r=>`
                            <div class="${t.cardClass} p-2 rounded-xl border shadow flex flex-col justify-between">
                                <div>
                                    <p class="text-[8px] font-black uppercase tracking-wider ${t.accentText} truncate">${e(r.tag)}</p>
                                    <h4 class="text-[11px] font-black mt-0.5 leading-tight">${e(r.heading)}</h4>
                                </div>
                                <p class="text-[9px] ${t.mutedTextClass} mt-0.5 leading-tight">${e(r.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `;else if(C){let r="";if(d.length===1){const p=c[0]||"";r=`
                    <div class="w-full">
                        <div onclick="window.openClientZoomModal('${e(d[0])}', '${e(p)}')" title="Ketuk untuk perbesar gambar" class="cursor-zoom-in relative rounded-2xl overflow-hidden border border-white/25 bg-black/35 shadow-2xl p-2 flex items-center justify-center group">
                            <img src="${e(d[0])}" alt="${e(a.title)}" class="print-img-single w-full max-h-[46dvh] object-contain rounded-xl transition-transform duration-200 group-hover:scale-[1.01]">
                            ${p?`<span class="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-lg bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[10px] font-black uppercase">${e(p)}</span>`:""}
                            <span class="no-print absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-white/90 text-[9px] font-bold">🔍 Zoom</span>
                        </div>
                    </div>
                `}else d.length>1?r=`
                    <div class="grid grid-cols-1 gap-2 w-full">
                        ${d.map((p,v)=>{const A=c[v]||`Contoh ${v+1}`;return`
                                <div onclick="window.openClientZoomModal('${e(p)}', '${e(A)}')" title="Ketuk untuk perbesar gambar" class="cursor-zoom-in relative rounded-2xl overflow-hidden border border-white/25 bg-black/35 shadow-xl p-1.5 flex items-center justify-center group">
                                    <img src="${e(p)}" alt="${e(A)}" class="print-img-multi w-full max-h-[22dvh] object-contain rounded-lg">
                                    <span class="absolute bottom-1.5 left-2 px-2 py-0.5 rounded bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[9px] font-black uppercase">${e(A)}</span>
                                    <span class="no-print absolute top-1.5 right-2 px-1.5 py-0.5 rounded bg-slate-950/80 text-white/90 text-[8px] font-bold">🔍 Zoom</span>
                                </div>
                            `}).join("")}
                    </div>
                `:l==="placement_03"?r=`
                    <div class="w-full space-y-1.5">
                        ${H({brandName:m,brandLogoUrl:u,eventName:k,isPrint:!1})}
                        <p class="text-[10px] font-bold ${t.mutedTextClass} text-center">✨ Auto-Preview Sertifikat Landscape (Logo ${e(m)} &amp; 3 Tanda Tangan Resmi)</p>
                    </div>
                `:l==="placement_06"?r=`
                    <div class="w-full space-y-1.5">
                        ${K({brandName:m,brandLogoUrl:u,eventName:k})}
                        <p class="text-[10px] font-bold ${t.mutedTextClass} text-center">✨ Auto-Preview Jembatan Start &amp; Starting Block (Branding ${e(m)})</p>
                    </div>
                `:l==="placement_07"?r=`
                    <div class="w-full space-y-1.5">
                        ${U({brandName:m,brandLogoUrl:u,eventName:k})}
                        <p class="text-[10px] font-bold ${t.mutedTextClass} text-center">✨ Auto-Preview Jersey Resmi Panitia Depan &amp; Belakang (${e(m)})</p>
                    </div>
                `:r=`
                    <div class="${t.cardClass} w-full rounded-2xl border-2 border-dashed p-8 text-center">
                        <span class="text-3xl block mb-1.5">🖼️</span>
                        <p class="text-sm font-black uppercase">Contoh Visual Placement (${e(m)})</p>
                        <p class="text-xs ${t.mutedTextClass} mt-1">Mockup visual untuk titik penempatan ini sedang disiapkan.</p>
                    </div>
                `;x=`
                <div class="text-center w-full">
                    <div class="mb-3">
                        ${b}
                        <h2 class="text-lg sm:text-xl font-black mb-1 tracking-tight leading-tight">${e(a.title)}</h2>
                        ${a.subtitle?`<p class="text-xs ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>`:""}
                    </div>
                    ${r}
                    ${o.length>0?`
                        <div class="grid grid-cols-1 gap-1.5 w-full mt-2.5 text-left">
                            ${o.map(p=>`
                                <div class="${t.cardClass} px-3 py-2 rounded-xl border">
                                    <p class="text-[9px] font-black uppercase ${t.accentText}">${e(p.tag)}</p>
                                    <p class="text-xs font-black">${e(p.heading)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `}else l==="sponsorship_tiers"?x=`
                <div class="w-full">
                    <div class="text-center mb-2.5">
                        ${b}
                        <h2 class="text-lg sm:text-xl font-black mb-0.5 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-[11px] ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-2 w-full text-left">
                        ${o.map((r,p)=>{const v=M(s,m,k,r.tag);return`
                                <div class="${p===0?t.featuredCardClass:t.cardClass} p-2.5 rounded-2xl border shadow flex items-center justify-between gap-2.5">
                                    <div class="min-w-0 flex-1">
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            <span class="text-[9px] font-black uppercase tracking-wider ${p===0?"text-amber-300":t.accentText}">${e(r.tag)}</span>
                                            ${p===0?'<span class="bg-amber-400 text-slate-950 font-black px-1.5 py-0.2 text-[8px] rounded uppercase">50% OFF</span>':""}
                                        </div>
                                        <h3 class="text-xs font-black leading-tight mt-0.5">${e(r.heading)}</h3>
                                        <p class="text-[10px] ${p===0?"text-blue-50":t.subTextClass} leading-tight mt-0.5">${e(r.desc)}</p>
                                    </div>
                                    <a href="${v}" target="_blank" rel="noopener noreferrer" class="no-print shrink-0 px-2.5 py-2 rounded-xl ${p===0?"bg-emerald-500 hover:bg-emerald-400 text-slate-950":"bg-slate-700/90 hover:bg-emerald-600 text-white"} font-black text-[10px] uppercase tracking-wide transition">
                                        💬 Pilih
                                    </a>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `:l==="ad_placement"?x=`
                <div class="w-full">
                    <div class="text-center mb-3">
                        ${b}
                        <h2 class="text-lg sm:text-xl font-black mb-1 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-xs ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-2 w-full text-left">
                        ${o.map(r=>`
                            <div class="${t.cardClass} p-2.5 rounded-xl border flex items-start gap-2">
                                <span class="${t.accentText} font-black text-xs mt-0.5">✓</span>
                                <div>
                                    <p class="text-[9px] font-black uppercase tracking-wider ${t.subAccentText}">${e(r.tag)}</p>
                                    <h4 class="text-xs font-black leading-snug">${e(r.heading)}</h4>
                                    <p class="text-[10px] ${t.mutedTextClass} mt-0.5 leading-tight">${e(r.desc)}</p>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `:l==="image_showcase"?x=`
                <div class="w-full">
                    <div class="text-center mb-3">
                        ${b}
                        <h2 class="text-xl font-black leading-tight">${e(a.title)}</h2>
                        <p class="text-xs ${t.subTextClass} mt-1 leading-snug">${e(a.subtitle)}</p>
                    </div>
                    ${d.length>0?`<div class="grid ${d.length>1?"grid-cols-2":"grid-cols-1"} gap-2 mb-3">
                            ${d.map((r,p)=>`
                                <img onclick="window.openClientZoomModal('${e(r)}', '${e(c[p]||"")}')" src="${e(r)}" class="${d.length>1?"print-img-multi":"print-img-single"} cursor-zoom-in w-full max-h-[34dvh] object-contain bg-black/35 rounded-2xl shadow-xl border border-white/20">
                            `).join("")}
                           </div>`:`<div class="${t.cardClass} rounded-2xl border-2 border-dashed p-6 text-center mb-3">
                                <span class="text-3xl block mb-1">🏊‍♂️</span>
                                <p class="text-xs font-black uppercase">Dokumentasi Venue &amp; Atmosfer Event</p>
                           </div>`}
                    <div class="space-y-2 text-left">
                        ${o.map(r=>`
                            <div class="${t.cardClass} p-2.5 rounded-xl border">
                                <p class="text-[9px] font-black uppercase tracking-widest ${t.accentText}">${e(r.tag)}</p>
                                <h4 class="text-xs font-black mt-0.5">${e(r.heading)}</h4>
                                <p class="text-[10px] ${t.mutedTextClass} mt-0.5">${e(r.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `:l==="closing_cta"||y?x=`
                <div class="text-center w-full">
                    ${b}
                    <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                    <p class="text-xs ${t.subTextClass} mb-3.5 leading-snug">${e(a.subtitle)}</p>

                    <div class="bg-slate-900/75 p-4 rounded-3xl border border-white/20 shadow-2xl text-left space-y-3">
                        ${o.length>0?`
                            <div class="grid grid-cols-1 gap-2">
                                ${o.map(r=>`
                                    <div class="bg-white/10 px-3 py-2.5 rounded-xl border border-white/15">
                                        <p class="text-[9px] font-black uppercase tracking-widest text-emerald-300">${e(r.tag)}</p>
                                        <h4 class="text-xs font-black text-white mt-0.5">${e(r.heading)}</h4>
                                        <p class="text-[10px] text-slate-200 leading-snug mt-0.5">${e(r.desc)}</p>
                                    </div>
                                `).join("")}
                            </div>
                        `:""}

                        <div class="pt-2.5 border-t border-white/20 space-y-2.5">
                            <div>
                                <p class="text-[10px] font-black uppercase tracking-widest text-emerald-300">DIRECT PARTNERSHIP DESK</p>
                                <p class="text-xs font-black text-white">Eksklusif untuk ${e(m)} • ${e(k)}</p>
                            </div>
                            <div class="grid grid-cols-1 gap-2">
                                <a href="${T}" target="_blank" rel="noopener noreferrer" class="w-full text-center px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg transition">
                                    💬 Hubungi Admin Ads F1Swimming
                                </a>
                                <a href="${E}" target="_blank" rel="noopener noreferrer" class="w-full text-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 text-white font-black text-xs shadow transition">
                                    📸 ${e(I)}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `:x=`
                <div class="text-center w-full">
                    ${b}
                    <h2 class="text-xl sm:text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                    <p class="text-xs ${t.subTextClass} mb-3.5 leading-snug">${e(a.subtitle)}</p>
                    ${o.length>0?`
                        <div class="grid grid-cols-1 gap-2.5 text-left w-full">
                            ${o.map(r=>`
                                <div class="${t.cardClass} p-3.5 rounded-2xl border shadow">
                                    <p class="text-[9px] font-black uppercase tracking-widest ${t.accentText}">${e(r.tag)}</p>
                                    <h4 class="text-sm font-black mt-0.5">${e(r.heading)}</h4>
                                    <p class="text-xs ${t.mutedTextClass} mt-0.5 leading-snug">${e(r.desc)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `;return`
            <div style="${t.slideBgStyle}" class="slide flex-col w-full m-auto" data-theme="${e(a.theme||"navy")}" id="slide-${n+1}">
                ${f}
                <div class="slide-body-wrap w-full my-auto">
                    ${x}
                </div>
                ${w}
            </div>
        `}).join(""),N()}function N(){const s=document.getElementById("slideDotsContainer");s&&(s.innerHTML=h.map((i,a)=>`
        <button type="button" data-slide-idx="${a}" aria-label="Slide ${a+1}" class="slide-dot h-2 rounded-full transition-all cursor-pointer ${a===g?"w-5 bg-emerald-400":"w-2 bg-slate-600 hover:bg-slate-400"}"></button>
    `).join(""),s.querySelectorAll(".slide-dot").forEach(i=>{i.addEventListener("click",()=>{g=Number(i.dataset.slideIdx),$()})}))}function $(){const s=document.querySelectorAll(".slide"),i=document.getElementById("prevBtn"),a=document.getElementById("nextBtn"),n=document.getElementById("currentSlideNum"),t=document.getElementById("deck"),o=s.length;s.forEach((l,d)=>{if(l.classList.remove("active"),d===g){l.classList.add("active");const c=l.dataset.theme||"navy",y=z(c);document.body.style.backgroundColor=y.bodyBg,c==="light"||c==="livin"?(document.body.classList.remove("text-slate-100"),document.body.classList.add("text-slate-900")):(document.body.classList.remove("text-slate-900"),document.body.classList.add("text-slate-100"))}}),n&&(n.innerText=g+1),i&&(i.disabled=g===0),a&&(g===o-1?(a.innerHTML="💬 Admin Ads &rarr;",a.onclick=()=>window.open(T,"_blank","noopener,noreferrer")):(a.innerHTML="Next &rarr;",a.onclick=()=>{g<o-1&&(g++,$())})),N(),t&&(t.scrollTop=0)}function Z(){const s=document.getElementById("prevBtn"),i=document.getElementById("deck");s.addEventListener("click",()=>{g>0&&(g--,$())}),document.addEventListener("keydown",t=>{t.key==="ArrowRight"||t.key===" "?g<h.length-1&&(g++,$()):t.key==="ArrowLeft"&&g>0&&(g--,$())});let a=0,n=0;i.addEventListener("touchstart",t=>{a=t.changedTouches[0].screenX,n=t.changedTouches[0].screenY},{passive:!0}),i.addEventListener("touchend",t=>{const o=t.changedTouches[0].screenX-a,l=t.changedTouches[0].screenY-n;Math.abs(o)>55&&Math.abs(o)>Math.abs(l)*1.4&&(o<0&&g<h.length-1?(g++,$()):o>0&&g>0&&(g--,$()))},{passive:!0}),$()}
