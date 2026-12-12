import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as T}from"./supabase-e9059105.js";const C="6285185223186",E="https://instagram.com/f1swimming";let g=[],c=0,u="Partner Brand",p="",w="F1 Swimming Event",k=E,y="@f1swimming",$=`https://wa.me/${C}`;function a(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function L(){const n=new URLSearchParams(window.location.search),l=n.get("brand")||n.get("slug");if(l)return l.trim().toLowerCase();const e=window.location.pathname.split("/").filter(Boolean);if(e.length>=2&&e[0]==="event-pitch")return decodeURIComponent(e[1]).trim().toLowerCase();const r=e[e.length-1]||"";return r&&!r.endsWith(".html")&&r!=="event-pitch"&&r!=="event-pitch-client"?decodeURIComponent(r).trim().toLowerCase():""}function S(n){const l=String(n||"").trim();if(!l)return{url:E,label:"@f1swimming"};if(/^https?:\/\//i.test(l)){const r=l.replace(/^https?:\/\/(www\.)?instagram\.com\//i,"").replace(/\/+$/,"");return{url:l,label:r?`@${r.split("/")[0]}`:"IG Event"}}const e=l.replace(/^@+/,"").replace(/\/+$/,"");return{url:`https://instagram.com/${e}`,label:`@${e}`}}function A(n,l,e,r=""){let t=String(n||"").replace(/\D/g,"");t.startsWith("0")&&(t="62"+t.slice(1)),t||(t=C);const s=r?` (Paket *${r}*)`:"",x=`Halo Admin Ads F1Swimming, saya dari *${l}* tertarik membahas kerja sama sponsorship${s} untuk event *${e}*.`;return`https://wa.me/${t}?text=${encodeURIComponent(x)}`}document.addEventListener("DOMContentLoaded",async()=>{var e,r,t;const n=L(),l=document.getElementById("deck");if(!n){l.innerHTML=`
            <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-slate-700">
                <p class="text-4xl mb-3">🔍</p>
                <h1 class="text-xl md:text-2xl font-black text-white mb-2">Link Proposal Tidak Valid</h1>
                <p class="text-sm text-slate-400">Pastikan Anda membuka tautan resmi proposal sponsorship dari F1Swimming.</p>
            </div>
        `;return}try{const{data:s,error:x}=await T.from("sponsor_pitches").select("*").eq("pitch_slug",n).maybeSingle();if(x)throw x;if(!s){l.innerHTML=`
                <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-slate-700">
                    <p class="text-4xl mb-3">📭</p>
                    <h1 class="text-xl md:text-2xl font-black text-white mb-2">Proposal Tidak Ditemukan</h1>
                    <p class="text-sm text-slate-400">Deck kemitraan untuk <span class="text-emerald-400 font-mono">${a(n)}</span> belum tersedia atau telah diperbarui.</p>
                </div>
            `;return}u=s.company_name||"Partner Brand",p=s.corporate_logo||"";let i={};if(typeof s.approach_message=="string")try{i=JSON.parse(s.approach_message)||{}}catch{}if(!p&&i.brandLogoUrl&&(p=i.brandLogoUrl),!p&&Array.isArray(s.brand_ids)&&s.brand_ids.length>0){const{data:h}=await T.from("master_sponsors").select("logo_url").in("id",s.brand_ids);h&&((e=h[0])!=null&&e.logo_url)&&(p=h[0].logo_url)}Array.isArray(s.slides_data)&&s.slides_data.length>0?g=s.slides_data:Array.isArray(i.slides)&&i.slides.length>0&&(g=i.slides),g.length===0&&(g=[{layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`F1 Swimming Championship x ${u}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",items:[]}]),w=i.eventName||((t=(r=g[0])==null?void 0:r.title)==null?void 0:t.split(" x ")[0])||"F1 Swimming Event";const m=S(i.eventIg);k=m.url,y=m.label;const d=i.eventCpWa||C;if($=A(d,u,w),document.title=`Sponsorship Deck: ${w} × ${u} | F1Swimming`,document.getElementById("headerBrandName").innerText=u,document.getElementById("headerBrandBadge").classList.remove("hidden"),p){const h=document.getElementById("headerBrandLogo");h.src=p,h.classList.remove("hidden")}const o=document.getElementById("floatIgBtn"),b=document.getElementById("floatIgLabel");o&&(o.href=k),b&&(b.innerText=y);const v=document.getElementById("floatWaBtn");v&&(v.href=$),_(d),P()}catch(s){console.error(s),l.innerHTML=`
            <div class="text-center m-auto max-w-lg bg-slate-800/80 p-8 rounded-3xl border border-red-800">
                <p class="text-3xl mb-2">⚠️</p>
                <p class="text-sm font-bold text-red-400">Gagal memuat slide: ${a(s.message)}</p>
            </div>
        `}});function I(n){const l={navy:{bodyBg:"#0f172a",accentText:"text-emerald-400",subAccentText:"text-blue-400",pillClass:"bg-blue-900/50 text-blue-300 border-blue-700/60",cardClass:"bg-slate-800/90 border-slate-700 text-slate-100",featuredCardClass:"bg-gradient-to-br from-blue-900 to-slate-800 border-2 border-blue-500 text-white",emeraldCardClass:"bg-emerald-900/30 border-emerald-700/60 text-slate-100",subTextClass:"text-slate-300",mutedTextClass:"text-slate-400"},emerald:{bodyBg:"#022c22",accentText:"text-emerald-300",subAccentText:"text-teal-300",pillClass:"bg-emerald-900/60 text-emerald-300 border-emerald-600/60",cardClass:"bg-emerald-950/80 border-emerald-800 text-white",featuredCardClass:"bg-gradient-to-br from-emerald-800 to-teal-950 border-2 border-emerald-400 text-white",emeraldCardClass:"bg-teal-900/40 border-teal-600/60 text-white",subTextClass:"text-emerald-100",mutedTextClass:"text-emerald-300/80"},gold:{bodyBg:"#18120b",accentText:"text-amber-400",subAccentText:"text-yellow-300",pillClass:"bg-amber-900/50 text-amber-300 border-amber-600/60",cardClass:"bg-stone-900/90 border-amber-800/60 text-white",featuredCardClass:"bg-gradient-to-br from-amber-900/80 to-stone-900 border-2 border-amber-400 text-white",emeraldCardClass:"bg-amber-950/60 border-amber-700/60 text-amber-50",subTextClass:"text-amber-100/90",mutedTextClass:"text-amber-200/70"},burgundy:{bodyBg:"#2a0813",accentText:"text-rose-300",subAccentText:"text-pink-300",pillClass:"bg-rose-950/80 text-rose-200 border-rose-600/50",cardClass:"bg-rose-950/75 border-rose-800/70 text-white",featuredCardClass:"bg-gradient-to-br from-rose-900 to-slate-900 border-2 border-rose-400 text-white",emeraldCardClass:"bg-pink-950/60 border-pink-700/60 text-rose-50",subTextClass:"text-rose-100",mutedTextClass:"text-rose-200/75"},light:{bodyBg:"#f8fafc",accentText:"text-blue-600",subAccentText:"text-emerald-600",pillClass:"bg-blue-100 text-blue-700 border-blue-300",cardClass:"bg-white border-slate-200 text-slate-900 shadow-lg",featuredCardClass:"bg-gradient-to-br from-blue-600 to-slate-900 border-2 border-blue-500 text-white shadow-xl",emeraldCardClass:"bg-emerald-50 border-emerald-300 text-slate-900",subTextClass:"text-slate-600",mutedTextClass:"text-slate-500"},livin:{bodyBg:"#facc15",accentText:"text-blue-950",subAccentText:"text-blue-800",pillClass:"bg-blue-950 text-yellow-300 border-blue-900",cardClass:"bg-white/95 border-blue-950/20 text-slate-900 shadow-xl",featuredCardClass:"bg-blue-950 border-2 border-blue-900 text-white shadow-2xl",emeraldCardClass:"bg-blue-900 text-white border-blue-800",subTextClass:"text-slate-800",mutedTextClass:"text-slate-700"}};return l[n]||l.navy}function _(n){const l=document.getElementById("deck");document.getElementById("totalSlideNum").innerText=g.length,l.innerHTML=g.map((e,r)=>{const t=I(e.theme||"navy"),s=Array.isArray(e.items)?e.items:[],x=e.layout||"cover",i=e.badge?`<div class="mb-4"><span class="${t.pillClass} font-black px-4 py-1.5 rounded-full text-xs tracking-widest uppercase border inline-block">${a(e.badge)}</span></div>`:"";let m="";if(x==="cover"){const d=p?`<div class="bg-white rounded-3xl p-5 md:p-6 shadow-2xl inline-flex flex-col items-center justify-center border-2 border-slate-200">
                        <img src="${a(p)}" alt="${a(u)}" class="max-h-20 md:max-h-28 w-auto object-contain">
                        <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-2">OFFICIAL PARTNER CANDIDATE</span>
                   </div>`:`<div class="${t.cardClass} rounded-3xl px-8 py-5 border inline-block shadow-xl">
                        <p class="text-[10px] font-black uppercase tracking-widest ${t.mutedTextClass}">PREPARED EXCLUSIVELY FOR</p>
                        <p class="text-2xl md:text-3xl font-black ${t.accentText} mt-1">${a(u)}</p>
                   </div>`;m=`
                <div class="slide flex-col text-center w-full max-w-5xl m-auto" data-theme="${a(e.theme||"navy")}" id="slide-${r+1}">
                    ${i}
                    <h1 class="text-3xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight uppercase drop-shadow-lg leading-tight">
                        ${a(e.title)}
                    </h1>
                    <h2 class="text-base sm:text-xl md:text-2xl font-bold ${t.subTextClass} mb-8 max-w-3xl mx-auto leading-relaxed">
                        ${a(e.subtitle)}
                    </h2>

                    <div class="mb-8 flex flex-col items-center gap-3">
                        ${e.imageUrl?`<img src="${a(e.imageUrl)}" class="w-full max-w-xl h-48 md:h-60 object-cover rounded-3xl shadow-2xl border border-slate-700 mb-2">`:d}
                        <p class="text-xs md:text-sm font-black tracking-widest uppercase ${t.accentText} mt-2">PT. Teknologi Prestasi Indonesia • <span class="underline">www.f1swimming.com</span></p>
                    </div>

                    ${s.length>0?`
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-left max-w-4xl mx-auto w-full">
                            ${s.map((o,b)=>`
                                <div class="${t.cardClass} p-6 rounded-3xl border shadow-xl">
                                    <p class="text-xs font-black uppercase tracking-widest ${b===1?t.accentText:t.subAccentText} mb-1">${a(o.tag)}</p>
                                    <h3 class="text-lg md:text-xl font-black mb-1.5">${a(o.heading)}</h3>
                                    <p class="${t.mutedTextClass} text-xs md:text-sm leading-relaxed">${a(o.desc)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `}else if(x==="problem_solution")m=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(e.theme||"navy")}" id="slide-${r+1}">
                    <div class="text-center mb-8 md:mb-10">
                        ${i}
                        <h2 class="text-2xl md:text-5xl font-black mb-3 tracking-tight">${a(e.title)}</h2>
                        <p class="text-sm md:text-xl ${t.subTextClass} max-w-3xl mx-auto">${a(e.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
                        ${s.map((d,o)=>{const b=o===1;return`
                                <div class="${b?t.emeraldCardClass:t.cardClass} p-6 md:p-8 rounded-3xl border shadow-xl">
                                    <div class="text-3xl md:text-4xl mb-3">${b?"🏊‍♂️":"📊"}</div>
                                    <p class="text-xs font-black uppercase tracking-widest ${b?"text-emerald-400":"text-red-400"} mb-1">${a(d.tag)}</p>
                                    <h3 class="text-xl md:text-2xl font-black mb-4">${a(d.heading)}</h3>
                                    <p class="text-sm md:text-base ${t.subTextClass} leading-relaxed">${a(d.desc)}</p>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `;else if(x==="audience_stats"){const d=s.length===1?"md:grid-cols-1 max-w-xl mx-auto":s.length===2?"md:grid-cols-2":"md:grid-cols-3";m=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(e.theme||"navy")}" id="slide-${r+1}">
                    <div class="text-center mb-8 md:mb-12">
                        ${i}
                        <h2 class="text-2xl md:text-5xl font-black mb-3 tracking-tight">${a(e.title)}</h2>
                        <p class="text-sm md:text-xl ${t.subTextClass} max-w-3xl mx-auto">${a(e.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 ${d} gap-6 md:gap-8 w-full">
                        ${s.map((o,b)=>`
                            <div class="${b===0?t.featuredCardClass:t.cardClass} p-6 md:p-8 rounded-3xl border shadow-xl flex flex-col justify-between">
                                <div>
                                    <p class="text-3xl md:text-5xl font-black ${b===0?"text-emerald-300":t.accentText} mb-3 tracking-tight">${a(o.tag)}</p>
                                    <h3 class="text-lg md:text-2xl font-black mb-2">${a(o.heading)}</h3>
                                </div>
                                <p class="text-xs md:text-sm ${b===0?"text-blue-100":t.subTextClass} leading-relaxed mt-3 pt-3 border-t border-current/15">${a(o.desc)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `}else if(x==="sponsorship_tiers")m=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(e.theme||"navy")}" id="slide-${r+1}">
                    <div class="text-center mb-8">
                        ${i}
                        <h2 class="text-2xl md:text-5xl font-black mb-2 tracking-tight">${a(e.title)}</h2>
                        <p class="text-sm md:text-lg ${t.subTextClass} max-w-3xl mx-auto">${a(e.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 w-full">
                        ${s.map((d,o)=>{const b=o===0||o===2,v=A(n,u,w,d.tag);return`
                                <div class="${o===0?t.featuredCardClass:t.cardClass} p-6 rounded-3xl border shadow-xl flex flex-col justify-between relative overflow-hidden">
                                    ${b?`<div class="absolute top-0 right-0 ${o===0?"bg-amber-400 text-slate-950":"bg-emerald-500 text-slate-950"} font-black px-3.5 py-1 text-[10px] rounded-bl-xl uppercase">${o===0?"DISKON 50%":"FREE BOOTH 3×3M"}</div>`:""}
                                    <div>
                                        <p class="text-xs font-black uppercase tracking-widest ${o===0?"text-amber-300":t.accentText} mb-1.5 mt-1">${a(d.tag)}</p>
                                        <h3 class="text-lg md:text-xl font-black pb-3 mb-3 border-b border-current/15">${a(d.heading)}</h3>
                                        <p class="text-xs md:text-sm ${o===0?"text-blue-50":t.subTextClass} leading-relaxed">${a(d.desc)}</p>
                                    </div>
                                    <a href="${v}" target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl ${o===0?"bg-emerald-500 hover:bg-emerald-400 text-slate-950":"bg-slate-700/80 hover:bg-emerald-600 text-white"} font-black text-xs uppercase tracking-wider transition">
                                        💬 Kunci Slot Ini
                                    </a>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `;else if(x==="ad_placement"){const d=p?`<img src="${a(p)}" class="h-6 w-auto object-contain">`:`<span class="text-xs font-black text-amber-700 uppercase">${a(u)}</span>`;m=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(e.theme||"navy")}" id="slide-${r+1}">
                    <div class="text-center mb-6 md:mb-8">
                        ${i}
                        <h2 class="text-2xl md:text-4xl font-black mb-2 tracking-tight">${a(e.title)}</h2>
                        <p class="text-xs md:text-base ${t.subTextClass} max-w-3xl mx-auto">${a(e.subtitle)}</p>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
                        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            ${s.map(o=>`
                                <div class="${t.cardClass} p-4 rounded-2xl border flex items-start gap-3">
                                    <span class="${t.accentText} font-black text-sm mt-0.5">✓</span>
                                    <div>
                                        <p class="text-[10px] font-black uppercase tracking-wider ${t.subAccentText}">${a(o.tag)}</p>
                                        <h4 class="text-sm md:text-base font-black leading-snug">${a(o.heading)}</h4>
                                        <p class="text-xs ${t.mutedTextClass} mt-1 leading-relaxed">${a(o.desc)}</p>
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
                                    <div class="bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200">${d}</div>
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
            `}else x==="image_showcase"?m=`
                <div class="slide flex-col w-full max-w-6xl m-auto" data-theme="${a(e.theme||"navy")}" id="slide-${r+1}">
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
                        <div class="lg:col-span-5 space-y-4">
                            ${i}
                            <h2 class="text-2xl md:text-4xl font-black leading-tight">${a(e.title)}</h2>
                            <p class="text-sm md:text-base ${t.subTextClass} leading-relaxed">${a(e.subtitle)}</p>
                            <div class="space-y-3 pt-2">
                                ${s.map(d=>`
                                    <div class="${t.cardClass} p-4 rounded-2xl border">
                                        <p class="text-[10px] font-black uppercase tracking-widest ${t.accentText}">${a(d.tag)}</p>
                                        <h4 class="text-sm md:text-base font-black mt-0.5">${a(d.heading)}</h4>
                                        <p class="text-xs ${t.mutedTextClass} mt-1">${a(d.desc)}</p>
                                    </div>
                                `).join("")}
                            </div>
                        </div>
                        <div class="lg:col-span-7">
                            ${e.imageUrl?`<img src="${a(e.imageUrl)}" class="w-full max-h-[420px] object-cover rounded-3xl shadow-2xl border border-slate-700">`:`<div class="${t.cardClass} rounded-3xl border-2 border-dashed p-12 text-center">
                                        <span class="text-5xl block mb-3">🏊‍♂️</span>
                                        <p class="text-base font-black uppercase">Dokumentasi Venue &amp; Atmosfer Event</p>
                                   </div>`}
                        </div>
                    </div>
                </div>
            `:m=`
                <div class="slide flex-col w-full max-w-5xl text-center m-auto" data-theme="${a(e.theme||"navy")}" id="slide-${r+1}">
                    ${i}
                    <h2 class="text-3xl md:text-5xl font-black mb-3 tracking-tight drop-shadow-xl leading-tight">${a(e.title)}</h2>
                    <p class="text-sm md:text-xl ${t.subTextClass} mb-8 max-w-3xl mx-auto leading-relaxed">${a(e.subtitle)}</p>

                    <div class="bg-slate-800/85 p-6 md:p-10 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden backdrop-blur-md text-left">
                        <div class="absolute top-0 right-0 w-48 h-48 bg-emerald-600 rounded-full mix-blend-overlay filter blur-[70px] opacity-25 translate-x-1/3 -translate-y-1/3"></div>
                        <div class="absolute bottom-0 left-0 w-48 h-48 bg-blue-600 rounded-full mix-blend-overlay filter blur-[70px] opacity-25 -translate-x-1/3 translate-y-1/3"></div>

                        <div class="relative z-10 space-y-6">
                            ${s.length>0?`
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    ${s.map(d=>`
                                        <div class="bg-slate-900/70 p-5 rounded-2xl border border-slate-700/80">
                                            <p class="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">${a(d.tag)}</p>
                                            <h4 class="text-base md:text-lg font-black text-white mb-1.5">${a(d.heading)}</h4>
                                            <p class="text-xs md:text-sm text-slate-300 leading-relaxed">${a(d.desc)}</p>
                                        </div>
                                    `).join("")}
                                </div>
                            `:""}

                            <div class="pt-4 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <p class="text-xs font-black uppercase tracking-widest text-emerald-400">DIRECT PARTNERSHIP DESK</p>
                                    <p class="text-base md:text-lg font-black text-white">Eksklusif untuk ${a(u)} • ${a(w)}</p>
                                </div>
                                <div class="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                                    <a href="${k}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-initial text-center px-5 py-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 text-white font-black text-xs md:text-sm shadow-lg transition">
                                        📸 ${a(y)}
                                    </a>
                                    <a href="${$}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-initial text-center px-6 py-3 rounded-full bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-black text-xs md:text-sm shadow-[0_0_20px_rgba(37,211,102,0.45)] transition">
                                        💬 Hubungi Admin Ads F1Swimming
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;return m}).join(""),B()}function B(){const n=document.getElementById("slideDotsContainer");n&&(n.innerHTML=g.map((l,e)=>`
        <button type="button" data-slide-idx="${e}" aria-label="Slide ${e+1}" class="slide-dot h-2.5 rounded-full transition-all cursor-pointer ${e===c?"w-7 bg-emerald-400":"w-2.5 bg-slate-600 hover:bg-slate-400"}"></button>
    `).join(""),n.querySelectorAll(".slide-dot").forEach(l=>{l.addEventListener("click",()=>{c=Number(l.dataset.slideIdx),f()})}))}function f(){const n=document.querySelectorAll(".slide"),l=document.getElementById("prevBtn"),e=document.getElementById("nextBtn"),r=document.getElementById("currentSlideNum"),t=document.getElementById("deck"),s=n.length;n.forEach((x,i)=>{if(x.classList.remove("active"),i===c){x.classList.add("active");const m=x.dataset.theme||"navy",d=I(m);document.body.style.backgroundColor=d.bodyBg,m==="light"||m==="livin"?(document.body.classList.remove("text-slate-100"),document.body.classList.add("text-slate-900")):(document.body.classList.remove("text-slate-900"),document.body.classList.add("text-slate-100"))}}),r&&(r.innerText=c+1),l&&(l.disabled=c===0),e&&(c===s-1?(e.innerHTML="💬 Hubungi Admin Ads &rarr;",e.onclick=()=>window.open($,"_blank","noopener,noreferrer")):(e.innerHTML="Next &rarr;",e.onclick=()=>{c<s-1&&(c++,f())})),B(),t&&(t.scrollTop=0)}function P(){const n=document.getElementById("prevBtn"),l=document.getElementById("deck");n.addEventListener("click",()=>{c>0&&(c--,f())}),document.addEventListener("keydown",t=>{t.key==="ArrowRight"||t.key===" "?c<g.length-1&&(c++,f()):t.key==="ArrowLeft"&&c>0&&(c--,f())});let e=0,r=0;l.addEventListener("touchstart",t=>{e=t.changedTouches[0].screenX,r=t.changedTouches[0].screenY},{passive:!0}),l.addEventListener("touchend",t=>{const s=t.changedTouches[0].screenX-e,x=t.changedTouches[0].screenY-r;Math.abs(s)>55&&Math.abs(s)>Math.abs(x)*1.4&&(s<0&&c<g.length-1?(c++,f()):s>0&&c>0&&(c--,f()))},{passive:!0}),f()}
