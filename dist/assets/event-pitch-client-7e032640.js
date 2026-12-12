import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as B}from"./supabase-e9059105.js";const y="6285185223186",C="https://instagram.com/f1swimming";let p=[],c=0,g="Partner Brand",u="",v="F1 Swimming Event",$=C,k="@f1swimming",w=`https://wa.me/${y}`;function a(d){return String(d??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function I(){const d=new URLSearchParams(window.location.search),s=d.get("brand")||d.get("slug");if(s)return s.trim().toLowerCase();const t=window.location.pathname.split("/").filter(Boolean),l=t[t.length-1]||"";return l&&!l.endsWith(".html")&&l!=="event-pitch"&&l!=="event-pitch-client"?decodeURIComponent(l).trim().toLowerCase():""}function L(d){const s=String(d||"").trim();if(!s)return{url:C,label:"@f1swimming"};if(/^https?:\/\//i.test(s)){const l=s.replace(/^https?:\/\/(www\.)?instagram\.com\//i,"").replace(/\/+$/,"");return{url:s,label:l?`@${l.split("/")[0]}`:"IG Event"}}const t=s.replace(/^@+/,"").replace(/\/+$/,"");return{url:`https://instagram.com/${t}`,label:`@${t}`}}function T(d,s,t,l=""){let e=String(d||"").replace(/\D/g,"");e.startsWith("0")&&(e="62"+e.slice(1)),e||(e=y);const o=l?` (Paket *${l}*)`:"",i=`Halo Admin Ads F1Swimming, saya dari *${s}* tertarik membahas kerja sama sponsorship${o} untuk event *${t}*.`;return`https://wa.me/${e}?text=${encodeURIComponent(i)}`}document.addEventListener("DOMContentLoaded",async()=>{var t,l;const d=I(),s=document.getElementById("deck");if(!d){s.innerHTML=`
            <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-slate-700">
                <p class="text-4xl mb-3">🔍</p>
                <h1 class="text-xl md:text-2xl font-black text-white mb-2">Link Proposal Tidak Valid</h1>
                <p class="text-sm text-slate-400">Pastikan Anda membuka tautan resmi proposal sponsorship dari F1Swimming.</p>
            </div>
        `;return}try{const{data:e,error:o}=await B.from("sponsor_pitches").select("*").eq("pitch_slug",d).maybeSingle();if(o)throw o;if(!e){s.innerHTML=`
                <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-slate-700">
                    <p class="text-4xl mb-3">📭</p>
                    <h1 class="text-xl md:text-2xl font-black text-white mb-2">Proposal Tidak Ditemukan</h1>
                    <p class="text-sm text-slate-400">Deck kemitraan untuk <span class="text-emerald-400 font-mono">${a(d)}</span> belum tersedia atau telah diperbarui.</p>
                </div>
            `;return}g=e.company_name||"Partner Brand",u=e.corporate_logo||"";let i={};if(typeof e.approach_message=="string")try{i=JSON.parse(e.approach_message)||{}}catch{}!u&&i.brandLogoUrl&&(u=i.brandLogoUrl),Array.isArray(e.slides_data)&&e.slides_data.length>0?p=e.slides_data:Array.isArray(i.slides)&&i.slides.length>0&&(p=i.slides),p.length===0&&(p=[{layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`F1 Swimming Championship x ${g}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",items:[]}]),v=i.eventName||((l=(t=p[0])==null?void 0:t.title)==null?void 0:l.split(" x ")[0])||"F1 Swimming Event";const b=L(i.eventIg);$=b.url,k=b.label;const x=i.eventCpWa||y;if(w=T(x,g,v),document.title=`Sponsorship Deck: ${v} × ${g} | F1Swimming`,document.getElementById("headerBrandName").innerText=g,document.getElementById("headerBrandBadge").classList.remove("hidden"),u){const f=document.getElementById("headerBrandLogo");f.src=u,f.classList.remove("hidden")}const r=document.getElementById("floatIgBtn"),n=document.getElementById("floatIgLabel");r&&(r.href=$),n&&(n.innerText=k);const m=document.getElementById("floatWaBtn");m&&(m.href=w),S(x),_()}catch(e){console.error(e),s.innerHTML=`
            <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-red-800">
                <p class="text-3xl mb-2">⚠️</p>
                <p class="text-sm font-bold text-red-400">Gagal memuat slide: ${a(e.message)}</p>
            </div>
        `}});function E(d){const s={navy:{bodyBg:"#0f172a",accentText:"text-emerald-400",subAccentText:"text-blue-400",pillClass:"bg-blue-900/50 text-blue-300 border-blue-700/60",cardClass:"bg-slate-800/90 border-slate-700 text-slate-100",featuredCardClass:"bg-gradient-to-br from-blue-900 to-slate-800 border-2 border-blue-500 text-white",emeraldCardClass:"bg-emerald-900/30 border-emerald-700/60 text-slate-100",subTextClass:"text-slate-300",mutedTextClass:"text-slate-400"},emerald:{bodyBg:"#022c22",accentText:"text-emerald-300",subAccentText:"text-teal-300",pillClass:"bg-emerald-900/60 text-emerald-300 border-emerald-600/60",cardClass:"bg-emerald-950/80 border-emerald-800 text-white",featuredCardClass:"bg-gradient-to-br from-emerald-800 to-teal-950 border-2 border-emerald-400 text-white",emeraldCardClass:"bg-teal-900/40 border-teal-600/60 text-white",subTextClass:"text-emerald-100",mutedTextClass:"text-emerald-300/80"},gold:{bodyBg:"#18120b",accentText:"text-amber-400",subAccentText:"text-yellow-300",pillClass:"bg-amber-900/50 text-amber-300 border-amber-600/60",cardClass:"bg-stone-900/90 border-amber-800/60 text-white",featuredCardClass:"bg-gradient-to-br from-amber-900/80 to-stone-900 border-2 border-amber-400 text-white",emeraldCardClass:"bg-amber-950/60 border-amber-700/60 text-amber-50",subTextClass:"text-amber-100/90",mutedTextClass:"text-amber-200/70"},burgundy:{bodyBg:"#2a0813",accentText:"text-rose-300",subAccentText:"text-pink-300",pillClass:"bg-rose-950/80 text-rose-200 border-rose-600/50",cardClass:"bg-rose-950/75 border-rose-800/70 text-white",featuredCardClass:"bg-gradient-to-br from-rose-900 to-slate-900 border-2 border-rose-400 text-white",emeraldCardClass:"bg-pink-950/60 border-pink-700/60 text-rose-50",subTextClass:"text-rose-100",mutedTextClass:"text-rose-200/75"},light:{bodyBg:"#f8fafc",accentText:"text-blue-600",subAccentText:"text-emerald-600",pillClass:"bg-blue-100 text-blue-700 border-blue-300",cardClass:"bg-white border-slate-200 text-slate-900 shadow-lg",featuredCardClass:"bg-gradient-to-br from-blue-600 to-slate-900 border-2 border-blue-500 text-white shadow-xl",emeraldCardClass:"bg-emerald-50 border-emerald-300 text-slate-900",subTextClass:"text-slate-600",mutedTextClass:"text-slate-500"},livin:{bodyBg:"#facc15",accentText:"text-blue-950",subAccentText:"text-blue-800",pillClass:"bg-blue-950 text-yellow-300 border-blue-900",cardClass:"bg-white/95 border-blue-950/20 text-slate-900 shadow-xl",featuredCardClass:"bg-blue-950 border-2 border-blue-900 text-white shadow-2xl",emeraldCardClass:"bg-blue-900 text-white border-blue-800",subTextClass:"text-slate-800",mutedTextClass:"text-slate-700"}};return s[d]||s.navy}function S(d){const s=document.getElementById("deck");document.getElementById("totalSlideNum").innerText=p.length,s.innerHTML=p.map((t,l)=>{const e=E(t.theme||"navy"),o=Array.isArray(t.items)?t.items:[],i=t.layout||"cover",b=t.badge?`<div class="mb-4"><span class="${e.pillClass} font-black px-4 py-1.5 rounded-full text-xs tracking-widest uppercase border inline-block">${a(t.badge)}</span></div>`:"";let x="";if(i==="cover"){const r=u?`<div class="bg-white rounded-3xl p-5 md:p-6 shadow-2xl inline-flex flex-col items-center justify-center border-2 border-slate-200">
                        <img src="${a(u)}" alt="${a(g)}" class="max-h-20 md:max-h-28 w-auto object-contain">
                        <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-2">OFFICIAL PARTNER CANDIDATE</span>
                   </div>`:`<div class="${e.cardClass} rounded-3xl px-8 py-5 border inline-block shadow-xl">
                        <p class="text-[10px] font-black uppercase tracking-widest ${e.mutedTextClass}">PREPARED EXCLUSIVELY FOR</p>
                        <p class="text-2xl md:text-3xl font-black ${e.accentText} mt-1">${a(g)}</p>
                   </div>`;x=`
                <div class="slide flex-col text-center w-full max-w-5xl m-auto" data-theme="${a(t.theme||"navy")}" id="slide-${l+1}">
                    ${b}
                    <h1 class="text-3xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight uppercase drop-shadow-lg leading-tight">
                        ${a(t.title)}
                    </h1>
                    <h2 class="text-base sm:text-xl md:text-2xl font-bold ${e.subTextClass} mb-8 max-w-3xl mx-auto leading-relaxed">
                        ${a(t.subtitle)}
                    </h2>

                    <div class="mb-8 flex flex-col items-center gap-3">
                        ${t.imageUrl?`<img src="${a(t.imageUrl)}" class="w-full max-w-xl h-48 md:h-60 object-cover rounded-3xl shadow-2xl border border-slate-700 mb-2">`:r}
                        <p class="text-xs md:text-sm font-black tracking-widest uppercase ${e.accentText} mt-2">PT. Teknologi Prestasi Indonesia • <span class="underline">www.f1swimming.com</span></p>
                    </div>

                    ${o.length>0?`
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-left max-w-4xl mx-auto w-full">
                            ${o.map((n,m)=>`
                                <div class="${e.cardClass} p-6 rounded-3xl border shadow-xl">
                                    <p class="text-xs font-black uppercase tracking-widest ${m===1?e.accentText:e.subAccentText} mb-1">${a(n.tag)}</p>
                                    <h3 class="text-lg md:text-xl font-black mb-1.5">${a(n.heading)}</h3>
                                    <p class="${e.mutedTextClass} text-xs md:text-sm leading-relaxed">${a(n.desc)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `}else if(i==="problem_solution")x=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(t.theme||"navy")}" id="slide-${l+1}">
                    <div class="text-center mb-8 md:mb-10">
                        ${b}
                        <h2 class="text-2xl md:text-5xl font-black mb-3 tracking-tight">${a(t.title)}</h2>
                        <p class="text-sm md:text-xl ${e.subTextClass} max-w-3xl mx-auto">${a(t.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
                        ${o.map((r,n)=>{const m=n===1;return`
                                <div class="${m?e.emeraldCardClass:e.cardClass} p-6 md:p-8 rounded-3xl border shadow-xl">
                                    <div class="text-3xl md:text-4xl mb-3">${m?"🏊‍♂️":"📊"}</div>
                                    <p class="text-xs font-black uppercase tracking-widest ${m?"text-emerald-400":"text-red-400"} mb-1">${a(r.tag)}</p>
                                    <h3 class="text-xl md:text-2xl font-black mb-4">${a(r.heading)}</h3>
                                    <p class="text-sm md:text-base ${e.subTextClass} leading-relaxed">${a(r.desc)}</p>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `;else if(i==="audience_stats"){const r=o.length===1?"md:grid-cols-1 max-w-xl mx-auto":o.length===2?"md:grid-cols-2":"md:grid-cols-3";x=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(t.theme||"navy")}" id="slide-${l+1}">
                    <div class="text-center mb-8 md:mb-12">
                        ${b}
                        <h2 class="text-2xl md:text-5xl font-black mb-3 tracking-tight">${a(t.title)}</h2>
                        <p class="text-sm md:text-xl ${e.subTextClass} max-w-3xl mx-auto">${a(t.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 ${r} gap-6 md:gap-8 w-full">
                        ${o.map((n,m)=>`
                            <div class="${m===0?e.featuredCardClass:e.cardClass} p-6 md:p-8 rounded-3xl border shadow-xl flex flex-col justify-between">
                                <div>
                                    <p class="text-3xl md:text-5xl font-black ${m===0?"text-emerald-300":e.accentText} mb-3 tracking-tight">${a(n.tag)}</p>
                                    <h3 class="text-lg md:text-2xl font-black mb-2">${a(n.heading)}</h3>
                                </div>
                                <p class="text-xs md:text-sm ${m===0?"text-blue-100":e.subTextClass} leading-relaxed mt-3 pt-3 border-t border-current/15">${a(n.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `}else if(i==="sponsorship_tiers")x=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(t.theme||"navy")}" id="slide-${l+1}">
                    <div class="text-center mb-8">
                        ${b}
                        <h2 class="text-2xl md:text-5xl font-black mb-2 tracking-tight">${a(t.title)}</h2>
                        <p class="text-sm md:text-lg ${e.subTextClass} max-w-3xl mx-auto">${a(t.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 w-full">
                        ${o.map((r,n)=>{const m=n===0||n===2,f=T(d,g,v,r.tag);return`
                                <div class="${n===0?e.featuredCardClass:e.cardClass} p-6 rounded-3xl border shadow-xl flex flex-col justify-between relative overflow-hidden">
                                    ${m?`<div class="absolute top-0 right-0 ${n===0?"bg-amber-400 text-slate-950":"bg-emerald-500 text-slate-950"} font-black px-3.5 py-1 text-[10px] rounded-bl-xl uppercase">${n===0?"DISKON 50%":"FREE BOOTH 3×3M"}</div>`:""}
                                    <div>
                                        <p class="text-xs font-black uppercase tracking-widest ${n===0?"text-amber-300":e.accentText} mb-1.5 mt-1">${a(r.tag)}</p>
                                        <h3 class="text-lg md:text-xl font-black pb-3 mb-3 border-b border-current/15">${a(r.heading)}</h3>
                                        <p class="text-xs md:text-sm ${n===0?"text-blue-50":e.subTextClass} leading-relaxed">${a(r.desc)}</p>
                                    </div>
                                    <a href="${f}" target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl ${n===0?"bg-emerald-500 hover:bg-emerald-400 text-slate-950":"bg-slate-700/80 hover:bg-emerald-600 text-white"} font-black text-xs uppercase tracking-wider transition">
                                        💬 Kunci Slot Ini
                                    </a>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `;else if(i==="ad_placement"){const r=u?`<img src="${a(u)}" class="h-6 w-auto object-contain">`:`<span class="text-xs font-black text-amber-700 uppercase">${a(g)}</span>`;x=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(t.theme||"navy")}" id="slide-${l+1}">
                    <div class="text-center mb-6 md:mb-8">
                        ${b}
                        <h2 class="text-2xl md:text-4xl font-black mb-2 tracking-tight">${a(t.title)}</h2>
                        <p class="text-xs md:text-base ${e.subTextClass} max-w-3xl mx-auto">${a(t.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
                        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            ${o.map(n=>`
                                <div class="${e.cardClass} p-4 rounded-2xl border flex items-start gap-3">
                                    <span class="${e.accentText} font-black text-sm mt-0.5">✓</span>
                                    <div>
                                        <p class="text-[10px] font-black uppercase tracking-wider ${e.subAccentText}">${a(n.tag)}</p>
                                        <h4 class="text-sm md:text-base font-black leading-snug">${a(n.heading)}</h4>
                                        <p class="text-xs ${e.mutedTextClass} mt-1 leading-relaxed">${a(n.desc)}</p>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                        <div class="lg:col-span-4 space-y-4">
                            <div class="bg-slate-950 border-2 border-slate-700 rounded-3xl p-4 shadow-2xl text-slate-100 space-y-3">
                                <div class="bg-red-600 text-white text-center py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest">
                                    📱 LIVE RESULT &amp; MEDAL STANDING
                                </div>
                                <div class="bg-white rounded-2xl p-3 flex items-center justify-between text-slate-900 shadow">
                                    <div>
                                        <p class="text-[10px] font-black uppercase text-emerald-700">OFFICIAL PARTNER BANNER</p>
                                        <p class="text-xs font-extrabold">Tayang di setiap refresh hasil lomba</p>
                                    </div>
                                    <div class="bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200">${r}</div>
                                </div>
                                <div class="bg-emerald-950/90 border border-emerald-500/40 rounded-2xl p-3.5 space-y-2">
                                    <p class="text-xs font-black text-emerald-400 uppercase tracking-wider">🏊‍♂️ VENUE &amp; BOOTH ACTIVATION</p>
                                    <div class="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-200">
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">🏁 Jembatan Start</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">👕 Jersey Panitia</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">📸 Entrance 3D</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">🏆 UPP Podium</span>
                                        <span class="bg-white/10 px-2.5 py-1.5 rounded-xl">🚩 Umbul-Umbul</span>
                                        <span class="bg-amber-400 text-slate-950 font-black px-2.5 py-1.5 rounded-xl">⛺ Booth 3×3m</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `}else i==="image_showcase"?x=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(t.theme||"navy")}" id="slide-${l+1}">
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
                        <div class="lg:col-span-5 space-y-4">
                            ${b}
                            <h2 class="text-2xl md:text-4xl font-black leading-tight">${a(t.title)}</h2>
                            <p class="text-sm md:text-base ${e.subTextClass} leading-relaxed">${a(t.subtitle)}</p>
                            <div class="space-y-3 pt-2">
                                ${o.map(r=>`
                                    <div class="${e.cardClass} p-4 rounded-2xl border">
                                        <p class="text-[10px] font-black uppercase tracking-widest ${e.accentText}">${a(r.tag)}</p>
                                        <h4 class="text-sm md:text-base font-black mt-0.5">${a(r.heading)}</h4>
                                        <p class="text-xs ${e.mutedTextClass} mt-1">${a(r.desc)}</p>
                                    </div>
                                `).join("")}
                            </div>
                        </div>
                        <div class="lg:col-span-7">
                            ${t.imageUrl?`<img src="${a(t.imageUrl)}" class="w-full max-h-[420px] object-cover rounded-3xl shadow-2xl border border-slate-700">`:`<div class="${e.cardClass} rounded-3xl border-2 border-dashed p-12 text-center">
                                        <span class="text-5xl block mb-3">🏊‍♂️</span>
                                        <p class="text-base font-black uppercase">Dokumentasi Venue &amp; Atmosfer Event</p>
                                   </div>`}
                        </div>
                    </div>
                </div>
            `:x=`
                <div class="slide flex-col w-full max-w-5xl text-center m-auto" data-theme="${a(t.theme||"navy")}" id="slide-${l+1}">
                    ${b}
                    <h2 class="text-3xl md:text-5xl font-black mb-3 tracking-tight drop-shadow-xl leading-tight">${a(t.title)}</h2>
                    <p class="text-sm md:text-xl ${e.subTextClass} mb-8 max-w-3xl mx-auto leading-relaxed">${a(t.subtitle)}</p>

                    <div class="bg-slate-800/85 p-6 md:p-10 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden backdrop-blur-md text-left">
                        <div class="absolute top-0 right-0 w-48 h-48 bg-emerald-600 rounded-full mix-blend-overlay filter blur-[70px] opacity-25 translate-x-1/3 -translate-y-1/3"></div>
                        <div class="absolute bottom-0 left-0 w-48 h-48 bg-blue-600 rounded-full mix-blend-overlay filter blur-[70px] opacity-25 -translate-x-1/3 translate-y-1/3"></div>

                        <div class="relative z-10 space-y-6">
                            ${o.length>0?`
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    ${o.map(r=>`
                                        <div class="bg-slate-900/70 p-5 rounded-2xl border border-slate-700/80">
                                            <p class="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">${a(r.tag)}</p>
                                            <h4 class="text-base md:text-lg font-black text-white mb-1.5">${a(r.heading)}</h4>
                                            <p class="text-xs md:text-sm text-slate-300 leading-relaxed">${a(r.desc)}</p>
                                        </div>
                                    `).join("")}
                                </div>
                            `:""}

                            <div class="pt-4 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <p class="text-xs font-black uppercase tracking-widest text-emerald-400">DIRECT PARTNERSHIP DESK</p>
                                    <p class="text-base md:text-lg font-black text-white">Eksklusif untuk ${a(g)} • ${a(v)}</p>
                                </div>
                                <div class="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                                    <a href="${$}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-initial text-center px-5 py-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 text-white font-black text-xs md:text-sm shadow-lg transition">
                                        📸 ${a(k)}
                                    </a>
                                    <a href="${w}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-initial text-center px-6 py-3 rounded-full bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-black text-xs md:text-sm shadow-[0_0_20px_rgba(37,211,102,0.45)] transition">
                                        💬 Hubungi Admin Ads F1Swimming
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;return x}).join(""),A()}function A(){const d=document.getElementById("slideDotsContainer");d&&(d.innerHTML=p.map((s,t)=>`
        <button type="button" data-slide-idx="${t}" aria-label="Slide ${t+1}" class="slide-dot h-2.5 rounded-full transition-all cursor-pointer ${t===c?"w-7 bg-emerald-400":"w-2.5 bg-slate-600 hover:bg-slate-400"}"></button>
    `).join(""),d.querySelectorAll(".slide-dot").forEach(s=>{s.addEventListener("click",()=>{c=Number(s.dataset.slideIdx),h()})}))}function h(){const d=document.querySelectorAll(".slide"),s=document.getElementById("prevBtn"),t=document.getElementById("nextBtn"),l=document.getElementById("currentSlideNum"),e=document.getElementById("deck"),o=d.length;d.forEach((i,b)=>{if(i.classList.remove("active"),b===c){i.classList.add("active");const x=i.dataset.theme||"navy",r=E(x);document.body.style.backgroundColor=r.bodyBg,x==="light"||x==="livin"?(document.body.classList.remove("text-slate-100"),document.body.classList.add("text-slate-900")):(document.body.classList.remove("text-slate-900"),document.body.classList.add("text-slate-100"))}}),l&&(l.innerText=c+1),s&&(s.disabled=c===0),t&&(c===o-1?(t.innerHTML="💬 Hubungi Admin Ads &rarr;",t.onclick=()=>window.open(w,"_blank","noopener,noreferrer")):(t.innerHTML="Next &rarr;",t.onclick=()=>{c<o-1&&(c++,h())})),A(),e&&(e.scrollTop=0)}function _(){const d=document.getElementById("prevBtn"),s=document.getElementById("deck");d.addEventListener("click",()=>{c>0&&(c--,h())}),document.addEventListener("keydown",e=>{e.key==="ArrowRight"||e.key===" "?c<p.length-1&&(c++,h()):e.key==="ArrowLeft"&&c>0&&(c--,h())});let t=0,l=0;s.addEventListener("touchstart",e=>{t=e.changedTouches[0].screenX,l=e.changedTouches[0].screenY},{passive:!0}),s.addEventListener("touchend",e=>{const o=e.changedTouches[0].screenX-t,i=e.changedTouches[0].screenY-l;Math.abs(o)>55&&Math.abs(o)>Math.abs(i)*1.4&&(o<0&&c<p.length-1?(c++,h()):o>0&&c>0&&(c--,h()))},{passive:!0}),h()}
