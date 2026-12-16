import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as A}from"./supabase-d7f51e06.js";const S="0851-8522-3186",E="@f1swimming";function e(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function P(n){return n?Array.isArray(n.images)?n.images.filter(Boolean):n.imageUrl?[n.imageUrl]:[]:[]}function M(n){return!n||!Array.isArray(n.imageCaptions)?[]:n.imageCaptions}function z(){const n=new URLSearchParams(window.location.search),i=n.get("brand")||n.get("slug"),r=n.get("id");if(i)return{slug:i.trim().toLowerCase(),id:r||""};if(r)return{slug:"",id:r.trim()};const l=window.location.pathname.split("/").filter(Boolean),g=l[l.length-1]||"";return g&&!g.endsWith(".html")&&g!=="event-pitch-print"?{slug:decodeURIComponent(g).trim().toLowerCase(),id:""}:{slug:"",id:""}}function L({brandName:n="Partner Brand",brandLogoUrl:i="",eventName:r="F1 Swimming Championship",isPrint:l=!1}){const g=e(n||"Partner Brand"),m=e((r||"F1 SWIMMING CHAMPIONSHIP").toUpperCase()),u=l?"18px 22px":"11px 13px",x=l?"20px":"13px",a=l?"11px":"7.5px",v=l?"16px":"10.5px",t=l?"12px":"8px",o=l?"9.5px":"6.5px",d=l?"9.5px":"6.2px",p=l?"10px":"6.5px",y=l?"30px":"18px",$=l?"74":"44",k=l?"26":"15",f=i?`<div style="display:flex;align-items:center;gap:6px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:3px 7px;box-shadow:0 1px 3px rgba(0,0,0,0.06);">
                <span style="font-size:${o};font-weight:800;color:#64748b;letter-spacing:0.06em;text-transform:uppercase;">Supported By</span>
                <img src="${e(i)}" alt="${g}" style="height:${y};width:auto;max-width:85px;object-fit:contain;" onerror="this.style.display='none'">
           </div>`:`<div style="background:#fef3c7;border:1px solid #f59e0b;border-radius:8px;padding:3px 8px;">
                <span style="font-size:${o};font-weight:900;color:#92400e;text-transform:uppercase;">OFFICIAL PARTNER: ${g}</span>
           </div>`;return`
        <div style="width:100%;aspect-ratio:1.414/1;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 65%,#fefce8 100%);border:3px solid #1e3a8a;border-radius:14px;padding:${u};box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.28);color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">
            <div style="position:absolute;inset:5px;border:1.5px solid #d97706;border-radius:10px;pointer-events:none;"></div>

            <!-- HEADER SERTIFIKAT -->
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;position:relative;z-index:1;">
                <div style="text-align:left;">
                    <span style="display:inline-block;background:#0f172a;color:#38bdf8;font-size:${o};font-weight:900;padding:2px 6px;border-radius:5px;letter-spacing:0.08em;">F1SWIMMING • VERIFIED</span>
                    <p style="font-size:${o};font-family:monospace;color:#64748b;font-weight:700;margin:2px 0 0 0;">No. CERT/2027/0142</p>
                </div>
                ${f}
            </div>

            <!-- KONTEN UTAMA PRESTASI -->
            <div style="position:relative;z-index:1;margin:auto 0;">
                <p style="font-size:${o};font-weight:900;letter-spacing:0.18em;color:#b45309;text-transform:uppercase;margin:0;">CERTIFICATE OF ACHIEVEMENT</p>
                <h3 style="font-size:${x};font-weight:900;letter-spacing:0.04em;color:#0f172a;text-transform:uppercase;margin:1px 0 2px 0;line-height:1.1;">SERTIFIKAT PRESTASI</h3>
                <p style="font-size:${a};font-weight:800;color:#1e40af;letter-spacing:0.06em;margin:0 0 5px 0;">${m}</p>

                <p style="font-size:${o};color:#475569;margin:0;">Diberikan dengan bangga kepada:</p>
                <div style="display:inline-block;border-bottom:1.5px solid #cbd5e1;padding:1px 14px;margin:2px 0;">
                    <p style="font-size:${v};font-weight:900;color:#0f172a;letter-spacing:0.03em;margin:0;">MUHAMMAD RAYYAN ALFARIZI</p>
                </div>
                <p style="font-size:${o};font-weight:700;color:#334155;margin:1px 0 4px 0;">Kontingen: <strong>JR ACADEMY SURABAYA</strong> • F1 ID: <span style="font-family:monospace;">F1S-0824</span></p>

                <div style="display:inline-block;background:linear-gradient(90deg,#eff6ff,#fef3c7,#eff6ff);border:1px solid #bfdbfe;border-radius:999px;padding:2px 12px;">
                    <span style="font-size:${t};font-weight:900;color:#1e3a8a;">🏆 JUARA I — 50M GAYA BEBAS PUTRA (KU 2015) • 00:31.84</span>
                </div>
            </div>

            <!-- 3 TANDA TANGAN LANDSCAPE -->
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:end;position:relative;z-index:1;padding-top:3px;border-top:1px dashed #cbd5e1;">
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${d};font-weight:700;color:#64748b;">Mengetahui,</span>
                    <svg width="${$}" height="${k}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M12 24 C22 8, 30 28, 42 14 C50 6, 56 26, 76 16" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:86%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${p};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Ketua Acara</p>
                        <p style="font-size:${o};color:#64748b;margin:0;">Panitia Pelaksana</p>
                    </div>
                </div>

                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${d};font-weight:700;color:#64748b;">Disahkan Oleh,</span>
                    <svg width="${$}" height="${k}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M14 20 C25 27, 34 7, 46 21 C54 28, 63 10, 78 14" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:86%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${p};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Technical Delegate</p>
                        <p style="font-size:${o};color:#64748b;margin:0;">Official Perlombaan</p>
                    </div>
                </div>

                <div style="display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:${d};font-weight:800;color:#b45309;">Official Partner,</span>
                    <svg width="${$}" height="${k}" viewBox="0 0 90 32" fill="none" style="margin:1px 0;">
                        <path d="M10 22 C24 10, 32 25, 48 12 C58 5, 64 24, 80 15" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                    </svg>
                    <div style="width:92%;border-top:1px solid #334155;padding-top:2px;">
                        <p style="font-size:${p};font-weight:900;color:#0f172a;margin:0;line-height:1.15;">Direktur ${g}</p>
                        <p style="font-size:${o};color:#64748b;margin:0;">${g}</p>
                    </div>
                </div>
            </div>
        </div>
    `}function R({brandName:n="Partner Brand",brandLogoUrl:i="",eventName:r="F1 Swimming Championship"}){const l=e(n||"Partner Brand"),g=e((r||"F1 SWIMMING CHAMPIONSHIP").toUpperCase()),m=i?`<img src="${e(i)}" alt="${l}" style="height:26px;width:auto;max-width:110px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:11px;font-weight:900;color:#0f172a;letter-spacing:0.04em;text-transform:uppercase;">${l}</span>`,u=i?`<img src="${e(i)}" alt="${l}" style="height:17px;width:auto;max-width:68px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:8px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1;">${l}</span>`,x=[1,2,3];return`
        <div style="width:100%;aspect-ratio:16/9.5;background:linear-gradient(180deg,#0f172a 0%,#172554 44%,#0284c7 45%,#0369a1 100%);border:2.5px solid #38bdf8;border-radius:14px;box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.3);display:flex;flex-direction:column;justify-content:space-between;color:#ffffff;">

            <!-- 1. JEMBATAN START (OVERHEAD START BRIDGE) -->
            <div style="padding:10px 12px 0 12px;position:relative;z-index:2;">
                <div style="background:linear-gradient(90deg,#0f172a 0%,#1e3a8a 50%,#0f172a 100%);border:1.5px solid #fbbf24;border-radius:10px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 6px 16px rgba(0,0,0,0.35);">
                    <div style="text-align:left;min-width:0;">
                        <span style="display:inline-block;background:#fbbf24;color:#0f172a;font-size:7.5px;font-weight:900;padding:2px 6px;border-radius:4px;letter-spacing:0.08em;">JEMBATAN START</span>
                        <p style="font-size:8px;font-weight:800;color:#e0f2fe;margin:2px 0 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:130px;">${g}</p>
                    </div>

                    <div style="background:#ffffff;border:1.5px solid #e2e8f0;border-radius:8px;padding:4px 12px;display:flex;align-items:center;gap:7px;box-shadow:0 2px 6px rgba(0,0,0,0.18);shrink:0;">
                        ${m}
                        <span style="font-size:7.5px;font-weight:900;color:#1e40af;border-left:1px solid #cbd5e1;padding-left:7px;text-transform:uppercase;line-height:1.15;text-align:left;">OFFICIAL<br>START LINE</span>
                    </div>

                    <div style="text-align:right;min-width:0;">
                        <span style="display:inline-block;background:rgba(56,189,248,0.2);border:1px solid rgba(56,189,248,0.5);color:#7dd3fc;font-size:7.5px;font-weight:900;padding:2px 6px;border-radius:4px;">F1SWIMMING</span>
                        <p style="font-size:7.5px;font-weight:700;color:#bae6fd;margin:2px 0 0 0;">MAIN CAMERA VIEW</p>
                    </div>
                </div>
                <div style="display:flex;justify-content:space-between;padding:0 14px;">
                    <div style="width:7px;height:18px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                    <div style="width:7px;height:18px;background:repeating-linear-gradient(45deg,#475569,#475569 3px,#94a3b8 3px,#94a3b8 6px);"></div>
                </div>
            </div>

            <!-- 2. POOL DECK & 3 STARTING BLOCKS -->
            <div style="position:relative;z-index:2;margin-top:auto;">
                <div style="background:linear-gradient(180deg,#cbd5e1 0%,#94a3b8 100%);border-top:2px solid #f8fafc;border-bottom:3px solid #0f172a;padding:5px 16px 7px 16px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-items:end;">
                    ${x.map(a=>`
                        <div style="display:flex;flex-direction:column;align-items:center;">
                            <div style="width:78%;height:8px;background:linear-gradient(90deg,#1e293b,#334155);border-top:2px solid #38bdf8;border-radius:4px 4px 0 0;display:flex;align-items:center;justify-content:space-between;padding:0 5px;">
                                <span style="font-size:6.5px;font-weight:900;color:#38bdf8;">LN ${a}</span>
                                <span style="width:14px;height:2px;background:#fbbf24;border-radius:2px;"></span>
                            </div>
                            <div style="width:72%;background:linear-gradient(180deg,#f8fafc 0%,#e2e8f0 100%);border:1.5px solid #1e3a8a;border-radius:0 0 6px 6px;padding:4px 5px;box-shadow:0 4px 8px rgba(15,23,42,0.35);display:flex;flex-direction:column;align-items:center;gap:2px;">
                                <div style="width:100%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #cbd5e1;padding-bottom:1px;">
                                    <span style="background:#0f172a;color:#ffffff;font-size:7.5px;font-weight:900;padding:0.5px 5px;border-radius:3px;">${a}</span>
                                    <span style="font-size:6.5px;font-weight:800;color:#475569;text-transform:uppercase;">PARTNER</span>
                                </div>
                                <div style="height:20px;display:flex;align-items:center;justify-content:center;width:100%;">
                                    ${u}
                                </div>
                            </div>
                        </div>
                    `).join("")}
                </div>

                <!-- 3. LINTASAN KOLAM RENANG -->
                <div style="background:linear-gradient(180deg,#0284c7 0%,#0369a1 100%);padding:8px 16px 9px 16px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;position:relative;">
                    ${x.map(a=>`
                        <div style="text-align:center;border-left:2px dashed #fbbf24;border-right:2px dashed #fbbf24;padding:3px 0;">
                            <span style="display:inline-block;background:rgba(15,23,42,0.45);color:#e0f2fe;font-size:7.5px;font-weight:900;letter-spacing:0.1em;padding:2px 8px;border-radius:999px;">LINTASAN ${a}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `}function B({brandName:n="Partner Brand",brandLogoUrl:i="",eventName:r="F1 Swimming Championship"}){const l=e(n||"Partner Brand"),g=e((r||"F1 SWIMMING CHAMPIONSHIP").toUpperCase()),m=i?`<img src="${e(i)}" alt="${l}" style="height:24px;width:auto;max-width:86px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:9px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.1;">${l}</span>`,u=i?`<img src="${e(i)}" alt="${l}" style="height:28px;width:auto;max-width:96px;object-fit:contain;" onerror="this.style.display='none'">`:`<span style="font-size:10px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.1;">${l}</span>`,x=(a=!1)=>`
        <svg viewBox="0 0 200 185" style="width:100%;height:100%;display:block;filter:drop-shadow(0 6px 12px rgba(15,23,42,0.22));">
            <defs>
                <linearGradient id="jerseyBody_${a?"b":"f"}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="55%" stop-color="#1e3a8a"/>
                    <stop offset="100%" stop-color="#0f172a"/>
                </linearGradient>
            </defs>
            <path d="M66 16 L36 30 L14 66 L38 80 L52 58 L52 172 L148 172 L148 58 L162 80 L186 66 L164 30 L134 16 Q100 30 66 16 Z"
                  fill="url(#jerseyBody_${a?"b":"f"})" stroke="#38bdf8" stroke-width="2"/>
            <path d="M36 30 L52 58 L46 62 L30 34 Z" fill="#38bdf8"/>
            <path d="M164 30 L148 58 L154 62 L170 34 Z" fill="#fbbf24"/>
            <rect x="52" y="72" width="4" height="96" fill="#38bdf8" opacity="0.7"/>
            <rect x="144" y="72" width="4" height="96" fill="#fbbf24" opacity="0.7"/>
            ${a?'<path d="M68 16 Q100 25 132 16 Q100 31 68 16 Z" fill="#38bdf8"/>':`<path d="M68 16 Q100 38 132 16 L124 23 Q100 44 76 23 Z" fill="#fbbf24"/>
                   <rect x="97" y="29" width="6" height="22" rx="2" fill="#38bdf8"/>`}
        </svg>
    `;return`
        <div style="width:100%;aspect-ratio:16/9.5;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 60%,#e0f2fe 100%);border:2.5px solid #1e3a8a;border-radius:14px;padding:10px 14px;box-sizing:border-box;position:relative;overflow:hidden;box-shadow:0 14px 32px rgba(0,0,0,0.28);color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;">

            <!-- HEADER MOCKUP JERSEY -->
            <div style="text-align:center;border-bottom:1px dashed #cbd5e1;padding-bottom:5px;">
                <p style="font-size:10.5px;font-weight:900;letter-spacing:0.12em;color:#0f172a;text-transform:uppercase;margin:0;">OFFICIAL COMMITTEE JERSEY MOCKUP</p>
                <p style="font-size:7.5px;font-weight:700;color:#475569;margin:1px 0 0 0;">SERAGAM RESMI PANITIA — ${g} × ${l}</p>
            </div>

            <!-- 2 KOLOM: TAMPAK DEPAN & TAMPAK BELAKANG -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center;margin:auto 0;padding:3px 0;">

                <!-- SISI KIRI: TAMPAK DEPAN -->
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <div style="position:relative;width:168px;height:156px;">
                        ${x(!1)}
                        <div style="position:absolute;top:45px;left:50px;right:50px;display:flex;align-items:center;justify-content:space-between;">
                            <span style="background:#0284c7;color:#ffffff;font-size:6px;font-weight:900;padding:1px 4px;border-radius:2px;">F1S</span>
                            <span style="background:#fbbf24;color:#0f172a;font-size:6px;font-weight:900;padding:1px 4px;border-radius:2px;">CREW</span>
                        </div>
                        <div style="position:absolute;top:66px;left:48px;right:48px;background:#ffffff;border-radius:7px;padding:4px 5px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 5px rgba(0,0,0,0.25);">
                            <span style="font-size:5.2px;font-weight:900;color:#64748b;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:1px;">OFFICIAL PARTNER</span>
                            ${m}
                        </div>
                    </div>
                    <p style="font-size:8.5px;font-weight:900;color:#0f172a;text-transform:uppercase;margin:2px 0 0 0;letter-spacing:0.05em;">TAMPAK DEPAN</p>
                    <p style="font-size:6.5px;font-weight:700;color:#64748b;margin:0;">(FRONT SIDE)</p>
                </div>

                <!-- SISI KANAN: TAMPAK BELAKANG -->
                <div style="display:flex;flex-direction:column;align-items:center;">
                    <div style="position:relative;width:168px;height:156px;">
                        ${x(!0)}
                        <div style="position:absolute;top:38px;left:44px;right:44px;text-align:center;">
                            <span style="display:block;font-size:10px;font-weight:900;color:#fbbf24;letter-spacing:0.14em;line-height:1;">PANITIA</span>
                            <span style="display:block;font-size:5.5px;font-weight:800;color:#bae6fd;letter-spacing:0.06em;margin-top:1px;">OFFICIAL COMMITTEE</span>
                        </div>
                        <div style="position:absolute;top:64px;left:46px;right:46px;background:#ffffff;border-radius:7px;padding:5px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.25);">
                            <span style="font-size:5.2px;font-weight:900;color:#1e40af;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:1px;">SUPPORTED BY</span>
                            ${u}
                        </div>
                    </div>
                    <p style="font-size:8.5px;font-weight:900;color:#0f172a;text-transform:uppercase;margin:2px 0 0 0;letter-spacing:0.05em;">TAMPAK BELAKANG</p>
                    <p style="font-size:6.5px;font-weight:700;color:#64748b;margin:0;">(BACK SIDE)</p>
                </div>

            </div>

            <!-- FOOTER SPEC JERSEY -->
            <div style="display:flex;align-items:center;justify-content:center;gap:8px;border-top:1px dashed #cbd5e1;padding-top:4px;">
                <span style="background:#0f172a;color:#38bdf8;font-size:7px;font-weight:900;padding:2px 7px;border-radius:4px;">DRY-FIT UV PRO</span>
                <span style="background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;font-size:7px;font-weight:800;padding:2px 7px;border-radius:4px;">FULL SUBLIMATION PRINT</span>
                <span style="background:#fef3c7;border:1px solid #fde68a;color:#92400e;font-size:7px;font-weight:800;padding:2px 7px;border-radius:4px;">100% TIM PANITIA &amp; WASIT</span>
            </div>
        </div>
    `}function j(n){const i={navy:{slideBgStyle:"background: linear-gradient(145deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #f8fafc;",accentText:"text-cyan-300",subAccentText:"text-blue-300",pillClass:"bg-cyan-500/20 text-cyan-200 border-cyan-400/50",cardClass:"bg-white/10 border-white/20 text-white",featuredCardClass:"bg-gradient-to-br from-blue-800/95 to-cyan-950/95 border-2 border-cyan-400 text-white",emeraldCardClass:"bg-emerald-900/55 border-emerald-400/50 text-white",subTextClass:"text-slate-200",mutedTextClass:"text-slate-300"},emerald:{slideBgStyle:"background: linear-gradient(145deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;",accentText:"text-emerald-300",subAccentText:"text-teal-200",pillClass:"bg-emerald-500/20 text-emerald-200 border-emerald-400/50",cardClass:"bg-white/10 border-emerald-300/25 text-white",featuredCardClass:"bg-gradient-to-br from-emerald-800 to-teal-950 border-2 border-emerald-300 text-white",emeraldCardClass:"bg-teal-900/60 border-teal-400/60 text-white",subTextClass:"text-emerald-100",mutedTextClass:"text-emerald-200"},gold:{slideBgStyle:"background: linear-gradient(145deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;",accentText:"text-amber-300",subAccentText:"text-yellow-200",pillClass:"bg-amber-500/25 text-amber-200 border-amber-400/50",cardClass:"bg-white/10 border-amber-300/30 text-white",featuredCardClass:"bg-gradient-to-br from-amber-800/95 to-stone-900 border-2 border-amber-400 text-white",emeraldCardClass:"bg-amber-950/70 border-amber-500/60 text-amber-50",subTextClass:"text-amber-100",mutedTextClass:"text-amber-200"},burgundy:{slideBgStyle:"background: linear-gradient(145deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;",accentText:"text-rose-200",subAccentText:"text-pink-200",pillClass:"bg-rose-500/25 text-rose-100 border-rose-300/50",cardClass:"bg-white/10 border-rose-300/30 text-white",featuredCardClass:"bg-gradient-to-br from-rose-800 to-slate-900 border-2 border-rose-300 text-white",emeraldCardClass:"bg-pink-950/70 border-pink-400/60 text-rose-50",subTextClass:"text-rose-100",mutedTextClass:"text-rose-200"},light:{slideBgStyle:"background: linear-gradient(145deg, #ffffff 0%, #f1f5f9 55%, #dbeafe 100%); color: #0f172a;",accentText:"text-blue-700",subAccentText:"text-emerald-700",pillClass:"bg-blue-100 text-blue-800 border-blue-300",cardClass:"bg-white border-slate-300 text-slate-900 shadow-md",featuredCardClass:"bg-gradient-to-br from-blue-700 to-slate-900 border-2 border-blue-500 text-white shadow-xl",emeraldCardClass:"bg-emerald-50 border-emerald-400 text-slate-900",subTextClass:"text-slate-700",mutedTextClass:"text-slate-600"},livin:{slideBgStyle:"background: linear-gradient(145deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;",accentText:"text-blue-950",subAccentText:"text-blue-900",pillClass:"bg-blue-950 text-yellow-300 border-blue-900",cardClass:"bg-white/95 border-blue-950/25 text-slate-900 shadow-lg",featuredCardClass:"bg-blue-950 border-2 border-blue-900 text-white shadow-2xl",emeraldCardClass:"bg-blue-900 text-white border-blue-800",subTextClass:"text-slate-900",mutedTextClass:"text-slate-800"}};return i[n]||i.navy}document.addEventListener("DOMContentLoaded",async()=>{var g,m,u;const{slug:n,id:i}=z();D(n);const r=document.getElementById("pitchPagesContainer"),l=document.getElementById("pitchPrintStatusBadge");if(!n&&!i){l&&(l.innerText="⚠️ Parameter Kosong"),r.innerHTML=`
            <div class="a4-page bg-white flex items-center justify-center p-12">
                <div class="text-center border-2 border-dashed border-red-300 rounded-3xl p-10 bg-red-50 max-w-md">
                    <h2 class="text-red-700 font-black text-xl mb-2">Link Cetak Deck Tidak Valid</h2>
                    <p class="text-slate-600 text-sm">Buka halaman ini melalui tombol <strong>📄 PDF</strong> pada halaman Sponsorship Deck.</p>
                </div>
            </div>
        `;return}try{let x=A.from("sponsor_pitches").select("*");n?x=x.eq("pitch_slug",n):x=x.eq("id",i);const{data:a,error:v}=await x.maybeSingle();if(v)throw v;if(!a){l&&(l.innerText="📭 Deck Tidak Ditemukan"),r.innerHTML=`
                <div class="a4-page bg-white flex items-center justify-center p-12">
                    <div class="text-center border-2 border-dashed border-amber-300 rounded-3xl p-10 bg-amber-50 max-w-md">
                        <h2 class="text-amber-800 font-black text-xl mb-2">Proposal Tidak Ditemukan</h2>
                        <p class="text-slate-600 text-sm">Data proposal untuk <strong>${e(n||i)}</strong> belum tersimpan di database.</p>
                    </div>
                </div>
            `;return}const t=a.company_name||"Partner Brand";let o=a.corporate_logo||"",d={};if(typeof a.approach_message=="string")try{d=JSON.parse(a.approach_message)||{}}catch{}if(!o&&d.brandLogoUrl&&(o=d.brandLogoUrl),!o&&Array.isArray(a.brand_ids)&&a.brand_ids.length>0){const{data:f}=await A.from("master_sponsors").select("logo_url").in("id",a.brand_ids);f&&((g=f[0])!=null&&g.logo_url)&&(o=f[0].logo_url)}let p=[];if(Array.isArray(a.slides_data)&&a.slides_data.length>0)p=a.slides_data;else if(typeof a.slides_data=="string")try{const f=JSON.parse(a.slides_data);Array.isArray(f)&&(p=f)}catch{}p.length===0&&Array.isArray(d.slides)&&d.slides.length>0&&(p=d.slides),p.length===0&&(p=[{layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`F1 Swimming Championship x ${t}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",items:[]}]);const y=d.eventName||((u=(m=p[0])==null?void 0:m.title)==null?void 0:u.split(" x ")[0])||"F1 Swimming Event",$=d.eventCpWa||S,k=d.eventIg||E;document.title=`Sponsorship Deck: ${y} × ${t} | F1Swimming`,N({deckSlides:p,brandName:t,brandLogoUrl:o,eventName:y,contactWa:$,contactIg:k}),l&&(l.className="px-3.5 py-2 rounded-xl text-xs font-black shadow-lg border bg-emerald-50 text-emerald-800 border-emerald-300",l.innerText=`🟢 ${p.length} Lembar A4 Siap Cetak`),new URLSearchParams(window.location.search).get("autoprint")==="1"&&(await T(),setTimeout(()=>window.print(),300))}catch(x){l&&(l.innerText="❌ Gagal Memuat"),r.innerHTML=`
            <div class="a4-page bg-white flex items-center justify-center p-12">
                <div class="text-center border-2 border-red-300 rounded-3xl p-10 bg-red-50 max-w-md">
                    <h2 class="text-red-700 font-black text-lg mb-2">Gagal Memuat Data Proposal</h2>
                    <p class="text-slate-600 text-xs">${e(x.message)}</p>
                </div>
            </div>
        `}});function D(n){const i=document.getElementById("btnBackPitchPrint"),r=document.getElementById("btnPrintPitchDeck");i&&i.addEventListener("click",()=>{window.history.length>1?window.history.back():n?window.location.href=`/event-pitch-client.html?brand=${encodeURIComponent(n)}`:window.location.href="/"}),r&&r.addEventListener("click",async()=>{const l=r.innerHTML;r.disabled=!0,r.innerHTML="⏳ MENYIAPKAN PDF...",await T(),setTimeout(()=>{r.innerHTML=l,r.disabled=!1,window.print()},150)})}async function T(){try{document.fonts&&document.fonts.ready&&await document.fonts.ready;const n=Array.from(document.querySelectorAll("#printWrapper img"));await Promise.all(n.map(i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=r,i.onerror=r})))}catch{}}function N({deckSlides:n,brandName:i,brandLogoUrl:r,eventName:l,contactWa:g,contactIg:m}){const u=document.getElementById("pitchPagesContainer"),x=n.length;u.innerHTML=n.map((a,v)=>{const t=j(a.theme||"navy"),o=Array.isArray(a.items)?a.items:[],d=a.layout||"cover",p=P(a),y=M(a),$=v===x-1,k=d.startsWith("placement_")&&d!=="placement_overview_12"||d==="brand_placement_view",f=`
            <div class="pitch-top-bar">
                <div class="flex items-center gap-2.5">
                    <span class="font-black text-sm tracking-widest uppercase">F1<span class="opacity-80">SWIMMING</span></span>
                    <span class="text-xs font-bold opacity-80">• ${e(i)}</span>
                </div>
                <div class="flex items-center gap-3">
                    ${r?`<img src="${e(r)}" alt="${e(i)}" class="h-8 w-auto object-contain bg-white rounded-md px-2 py-0.5 shadow-xs" onerror="this.style.display='none'">`:""}
                    <span class="text-xs font-mono font-bold">Slide ${v+1} / ${x}</span>
                </div>
            </div>
        `,I=`
            <div class="pitch-bottom-bar text-[11px]">
                <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • f1swimming.com</span>
                <span class="font-mono font-bold">Halaman ${v+1} dari ${x}</span>
            </div>
        `,h=a.badge?`<div class="mb-3"><span class="${t.pillClass} font-black px-4 py-1.5 rounded-full text-xs tracking-widest uppercase border inline-block">${e(a.badge)}</span></div>`:"";let b="";if(d==="cover"){const s=r?`<div class="bg-white rounded-3xl px-8 py-6 shadow-2xl inline-flex flex-col items-center justify-center border border-slate-200">
                        <img src="${e(r)}" alt="${e(i)}" class="max-h-24 w-auto object-contain" onerror="this.style.display='none'">
                        <span class="text-[11px] font-black uppercase tracking-widest text-slate-600 mt-2.5">OFFICIAL PARTNER CANDIDATE</span>
                   </div>`:`<div class="${t.cardClass} rounded-3xl px-8 py-5 border inline-block shadow-xl">
                        <p class="text-xs font-black uppercase tracking-widest ${t.mutedTextClass}">PREPARED EXCLUSIVELY FOR</p>
                        <p class="text-3xl font-black ${t.accentText} mt-1">${e(i)}</p>
                   </div>`;b=`
                <div class="text-center w-full">
                    ${h}
                    <h1 class="text-4xl font-black mb-3 tracking-tight uppercase drop-shadow leading-tight">
                        ${e(a.title)}
                    </h1>
                    <h2 class="text-base font-semibold ${t.subTextClass} mb-7 leading-relaxed max-w-2xl mx-auto">
                        ${e(a.subtitle)}
                    </h2>

                    <div class="mb-7 flex flex-col items-center gap-3">
                        ${p[0]?`<img src="${e(p[0])}" class="max-h-[75mm] w-auto object-contain rounded-2xl shadow-2xl border border-white/20">`:s}
                        <p class="text-xs font-black tracking-widest uppercase ${t.accentText}">PT. Teknologi Prestasi Indonesia • <span class="underline">f1swimming.com</span></p>
                    </div>

                    ${o.length>0?`
                        <div class="grid grid-cols-3 gap-4 text-left w-full">
                            ${o.slice(0,3).map((c,w)=>`
                                <div class="${t.cardClass} p-4 rounded-2xl border shadow-lg">
                                    <p class="text-[11px] font-black uppercase tracking-wider ${w===1?t.accentText:t.subAccentText}">${e(c.tag)}</p>
                                    <h3 class="text-base font-black mt-1 leading-snug">${e(c.heading)}</h3>
                                    <p class="${t.mutedTextClass} text-xs mt-1 leading-relaxed">${e(c.desc)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `}else if(d==="problem_solution")b=`
                <div class="w-full">
                    <div class="text-center mb-6">
                        ${h}
                        <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-sm ${t.subTextClass} leading-relaxed max-w-2xl mx-auto">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-5 text-left w-full">
                        ${o.map((s,c)=>{const w=c===1;return`
                                <div class="${w?t.emeraldCardClass:t.cardClass} p-6 rounded-3xl border shadow-xl">
                                    <div class="flex items-center gap-2.5 mb-2">
                                        <span class="text-2xl">${w?"🏊‍♂️":"📊"}</span>
                                        <p class="text-xs font-black uppercase tracking-widest ${w?"text-emerald-300":"text-rose-300"}">${e(s.tag)}</p>
                                    </div>
                                    <h3 class="text-xl font-black mb-2 leading-snug">${e(s.heading)}</h3>
                                    <p class="text-sm ${t.subTextClass} leading-relaxed">${e(s.desc)}</p>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `;else if(d==="audience_stats")b=`
                <div class="w-full">
                    <div class="text-center mb-6">
                        ${h}
                        <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-sm ${t.subTextClass} leading-relaxed max-w-2xl mx-auto">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-4 w-full text-left">
                        ${o.map((s,c)=>`
                            <div class="${c===0?t.featuredCardClass:t.cardClass} p-5 rounded-3xl border shadow-xl">
                                <p class="text-4xl font-black ${c===0?"text-emerald-300":t.accentText} tracking-tight leading-none">${e(s.tag)}</p>
                                <h3 class="text-lg font-black mt-2 leading-snug">${e(s.heading)}</h3>
                                <p class="text-sm ${c===0?"text-blue-100":t.subTextClass} leading-relaxed mt-1">${e(s.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `;else if(d==="placement_overview_12")b=`
                <div class="w-full">
                    <div class="text-center mb-4">
                        ${h}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-xs ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-2 gap-3 w-full text-left">
                        ${o.map(s=>`
                            <div class="${t.cardClass} p-3.5 rounded-2xl border shadow">
                                <p class="text-[10px] font-black uppercase tracking-wider ${t.accentText}">${e(s.tag)}</p>
                                <h4 class="text-sm font-black mt-0.5 leading-tight">${e(s.heading)}</h4>
                                <p class="text-[11px] ${t.mutedTextClass} mt-1 leading-snug">${e(s.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `;else if(k){let s="";if(p.length===1){const c=y[0]||"";s=`
                    <div class="w-full">
                        <div class="relative rounded-3xl overflow-hidden border border-white/25 bg-black/30 shadow-2xl p-4 flex flex-col items-center justify-center">
                            <img src="${e(p[0])}" alt="${e(a.title)}" class="max-h-[168mm] w-auto max-w-full object-contain rounded-2xl">
                            ${c?`<span class="mt-3 px-4 py-1 rounded-full bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-xs font-black uppercase tracking-wider">${e(c)}</span>`:""}
                        </div>
                    </div>
                `}else p.length>1?s=`
                    <div class="grid grid-cols-1 gap-4 w-full">
                        ${p.map((c,w)=>{const C=y[w]||`Contoh ${w+1}`;return`
                                <div class="relative rounded-2xl overflow-hidden border border-white/25 bg-black/30 shadow-xl p-3 flex flex-col items-center justify-center">
                                    <img src="${e(c)}" alt="${e(C)}" class="max-h-[76mm] w-auto max-w-full object-contain rounded-xl">
                                    <span class="mt-2 px-3 py-0.5 rounded-full bg-slate-950/85 text-cyan-300 border border-cyan-400/40 text-[11px] font-black uppercase">${e(C)}</span>
                                </div>
                            `}).join("")}
                    </div>
                `:d==="placement_03"?s=`
                    <div class="w-full max-w-[168mm] mx-auto space-y-2">
                        ${L({brandName:i,brandLogoUrl:r,eventName:l,isPrint:!0})}
                        <p class="text-xs font-bold ${t.mutedTextClass} text-center">Sertifikat Resmi Landscape • Tertandatangani Ketua Acara, Technical Delegate, &amp; Direktur ${e(i)}</p>
                    </div>
                `:d==="placement_06"?s=`
                    <div class="w-full max-w-[168mm] mx-auto space-y-2">
                        ${R({brandName:i,brandLogoUrl:r,eventName:l})}
                        <p class="text-xs font-bold ${t.mutedTextClass} text-center">Visual Jembatan Start &amp; Starting Block Lintasan 1–3 dengan Branding ${e(i)}</p>
                    </div>
                `:d==="placement_07"?s=`
                    <div class="w-full max-w-[168mm] mx-auto space-y-2">
                        ${B({brandName:i,brandLogoUrl:r,eventName:l})}
                        <p class="text-xs font-bold ${t.mutedTextClass} text-center">Mockup Jersey Resmi Panitia (Tampak Depan &amp; Belakang) — Official Partner ${e(i)}</p>
                    </div>
                `:s=`
                    <div class="${t.cardClass} w-full rounded-3xl border-2 border-dashed p-12 text-center">
                        <span class="text-5xl block mb-3">🖼️</span>
                        <p class="text-lg font-black uppercase">Contoh Visual Placement (${e(i)})</p>
                        <p class="text-sm ${t.mutedTextClass} mt-1">Mockup visual untuk titik penempatan ini sedang disiapkan.</p>
                    </div>
                `;b=`
                <div class="text-center w-full">
                    <div class="mb-4">
                        ${h}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                        ${a.subtitle?`<p class="text-sm ${t.subTextClass} leading-snug max-w-2xl mx-auto">${e(a.subtitle)}</p>`:""}
                    </div>
                    ${s}
                    ${o.length>0?`
                        <div class="grid grid-cols-1 gap-2.5 w-full mt-4 text-left">
                            ${o.map(c=>`
                                <div class="${t.cardClass} px-4 py-3 rounded-2xl border">
                                    <p class="text-[11px] font-black uppercase ${t.accentText}">${e(c.tag)}</p>
                                    <p class="text-sm font-black mt-0.5">${e(c.heading)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `}else d==="sponsorship_tiers"?b=`
                <div class="w-full">
                    <div class="text-center mb-5">
                        ${h}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-sm ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-3.5 w-full text-left">
                        ${o.map((s,c)=>`
                            <div class="${c===0?t.featuredCardClass:t.cardClass} p-4 rounded-2xl border shadow-lg">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="text-xs font-black uppercase tracking-wider ${c===0?"text-amber-300":t.accentText}">${e(s.tag)}</span>
                                    ${c===0?'<span class="bg-amber-400 text-slate-950 font-black px-2 py-0.5 text-[10px] rounded uppercase">50% OFF</span>':""}
                                </div>
                                <h3 class="text-base font-black leading-snug mt-1">${e(s.heading)}</h3>
                                <p class="text-xs ${c===0?"text-blue-50":t.subTextClass} leading-relaxed mt-1">${e(s.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `:d==="ad_placement"?b=`
                <div class="w-full">
                    <div class="text-center mb-5">
                        ${h}
                        <h2 class="text-2xl font-black mb-1.5 tracking-tight leading-tight">${e(a.title)}</h2>
                        <p class="text-sm ${t.subTextClass} leading-snug">${e(a.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 gap-3.5 w-full text-left">
                        ${o.map(s=>`
                            <div class="${t.cardClass} p-4 rounded-2xl border flex items-start gap-3">
                                <span class="${t.accentText} font-black text-base mt-0.5">✓</span>
                                <div>
                                    <p class="text-[11px] font-black uppercase tracking-wider ${t.subAccentText}">${e(s.tag)}</p>
                                    <h4 class="text-base font-black leading-snug mt-0.5">${e(s.heading)}</h4>
                                    <p class="text-xs ${t.mutedTextClass} mt-1 leading-relaxed">${e(s.desc)}</p>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `:d==="image_showcase"?b=`
                <div class="w-full">
                    <div class="text-center mb-4">
                        ${h}
                        <h2 class="text-2xl font-black leading-tight">${e(a.title)}</h2>
                        <p class="text-sm ${t.subTextClass} mt-1.5 leading-snug">${e(a.subtitle)}</p>
                    </div>
                    ${p.length>0?`<div class="grid ${p.length>1?"grid-cols-2":"grid-cols-1"} gap-4 mb-4">
                            ${p.map(s=>`
                                <img src="${e(s)}" class="${p.length>1?"max-h-[82mm]":"max-h-[120mm]"} w-auto max-w-full mx-auto object-contain bg-black/30 rounded-2xl shadow-xl border border-white/20 p-2">
                            `).join("")}
                           </div>`:`<div class="${t.cardClass} rounded-3xl border-2 border-dashed p-10 text-center mb-4">
                                <span class="text-4xl block mb-2">🏊‍♂️</span>
                                <p class="text-sm font-black uppercase">Dokumentasi Venue &amp; Atmosfer Event</p>
                           </div>`}
                    <div class="space-y-3 text-left">
                        ${o.map(s=>`
                            <div class="${t.cardClass} p-4 rounded-2xl border">
                                <p class="text-[11px] font-black uppercase tracking-widest ${t.accentText}">${e(s.tag)}</p>
                                <h4 class="text-base font-black mt-0.5">${e(s.heading)}</h4>
                                <p class="text-xs ${t.mutedTextClass} mt-1 leading-relaxed">${e(s.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `:d==="closing_cta"||$?b=`
                <div class="text-center w-full">
                    ${h}
                    <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${e(a.title)}</h2>
                    <p class="text-sm ${t.subTextClass} mb-6 leading-relaxed max-w-2xl mx-auto">${e(a.subtitle)}</p>

                    <div class="bg-slate-900/80 p-6 rounded-3xl border border-white/20 shadow-2xl text-left space-y-4">
                        ${o.length>0?`
                            <div class="grid grid-cols-1 gap-3">
                                ${o.map(s=>`
                                    <div class="bg-white/10 px-4 py-3.5 rounded-2xl border border-white/15">
                                        <p class="text-[11px] font-black uppercase tracking-widest text-emerald-300">${e(s.tag)}</p>
                                        <h4 class="text-base font-black text-white mt-0.5">${e(s.heading)}</h4>
                                        <p class="text-xs text-slate-200 leading-relaxed mt-1">${e(s.desc)}</p>
                                    </div>
                                `).join("")}
                            </div>
                        `:""}

                        <div class="pt-4 border-t border-white/20 flex items-center justify-between gap-4">
                            <div>
                                <p class="text-xs font-black uppercase tracking-widest text-emerald-300">DIRECT PARTNERSHIP DESK</p>
                                <p class="text-base font-black text-white mt-0.5">Eksklusif untuk ${e(i)} • ${e(l)}</p>
                                <p class="text-xs text-slate-300 mt-1">PT. Teknologi Prestasi Indonesia • f1swimming.com</p>
                            </div>
                            <div class="text-right shrink-0 bg-white/10 px-4 py-3 rounded-2xl border border-white/20">
                                <p class="text-xs font-black text-emerald-300">💬 WhatsApp Admin Ads</p>
                                <p class="text-sm font-mono font-black text-white mt-0.5">${e(g)}</p>
                                <p class="text-xs font-bold text-pink-300 mt-1">📸 ${e(m)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `:b=`
                <div class="text-center w-full">
                    ${h}
                    <h2 class="text-3xl font-black mb-2 tracking-tight leading-tight">${e(a.title)}</h2>
                    <p class="text-sm ${t.subTextClass} mb-6 leading-relaxed">${e(a.subtitle)}</p>
                    ${o.length>0?`
                        <div class="grid grid-cols-1 gap-4 text-left w-full">
                            ${o.map(s=>`
                                <div class="${t.cardClass} p-5 rounded-2xl border shadow-lg">
                                    <p class="text-xs font-black uppercase tracking-widest ${t.accentText}">${e(s.tag)}</p>
                                    <h4 class="text-lg font-black mt-1">${e(s.heading)}</h4>
                                    <p class="text-sm ${t.mutedTextClass} mt-1 leading-relaxed">${e(s.desc)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `;return`
            <div style="${t.slideBgStyle}" class="a4-page" id="print-slide-${v+1}">
                ${f}
                <div class="pitch-body-area">
                    ${b}
                </div>
                ${I}
            </div>
        `}).join("")}
