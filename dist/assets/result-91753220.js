import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as x}from"./supabase-e9059105.js";let f=null,w=[],v="ALL",_=[],p=null,$=30,y=$;function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function C(e){if(!e||!e.nama)return!1;if(!p)return!0;if(p.hasIds&&e.id_pendaftaran)return p.ids.has(String(e.id_pendaftaran));if(e.f1_id&&p.f1Ids.has(String(e.f1_id).trim().toLowerCase()))return!0;const t=String(e.nama).trim().toLowerCase();return p.names.has(t)}async function M(e){let t=[];try{const{data:a,error:i}=await x.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",e);!i&&Array.isArray(a)&&a.length>0&&(t=a.filter(h=>String(h.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(t.length===0)try{const{data:a,error:i}=await x.rpc("get_public_event_contingents",{p_event_id:String(e)});!i&&Array.isArray(a)&&a.length>0&&(t=a.filter(h=>String(h.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(t.length===0)return null;const n=new Set,s=new Set,d=new Set,l=new Map,r=new Map,c=new Map;return t.forEach(a=>{if(a.id){const i=String(a.id);n.add(i),l.set(i,a.klub_asal||"")}if(a.f1_id){const i=String(a.f1_id).trim().toLowerCase();s.add(i),r.set(i,a.klub_asal||"")}if(a.nama_peserta){const i=String(a.nama_peserta).trim().toLowerCase();d.add(i),c.set(i,a.klub_asal||"")}}),{hasIds:n.size>0,ids:n,f1Ids:s,names:d,clubById:l,clubByF1:r,clubByName:c}}async function R(e){if(!e||e.length===0||!f)return;const t=`f1_visited_event_${f}`,n=!localStorage.getItem(t);n&&localStorage.setItem(t,"true");try{const s=e.map(d=>x.rpc("increment_impression",{p_sponsor_id:d,p_event_id:parseInt(f),p_is_new_device:n}));await Promise.all(s)}catch(s){console.error("Gagal mencatat impression:",s)}}window.trackSponsorClick=function(e,t){if(!(!f||!e))try{x.rpc("increment_click",{p_sponsor_id:e,p_event_id:parseInt(f)}).then(({error:n})=>{n&&console.error("Gagal mencatat klik:",n)}),t&&t!=="#"&&window.open(t,"_blank","noopener,noreferrer")}catch(n){console.error("Error tracker klik:",n)}};function L(){const e=document.getElementById("mainHeader"),t=document.getElementById("stickySponsorBar");e&&t&&(t.style.top=`${e.offsetHeight}px`)}document.addEventListener("DOMContentLoaded",async()=>{if(f=new URLSearchParams(window.location.search).get("id"),!f)return alert("Halaman tidak valid. ID Event tidak ditemukan!");L(),window.addEventListener("resize",L),await Promise.all([K(),N(),T(!0)]),L(),j()});async function K(){try{const{data:e}=await x.from("events").select("event_name, config").eq("id",f).single();e&&(document.getElementById("headerEventName").innerText=e.event_name,L())}catch(e){console.error(e)}}async function N(){const e=`f1_event_sponsors_${f}`;try{const t=sessionStorage.getItem(e);if(t){const n=JSON.parse(t);Array.isArray(n)&&n.length>0&&(_=n,I(),w.length>0&&E(v||"ALL"))}}catch{}try{const{data:t,error:n}=await x.from("event_sponsors").select("sponsor_ids").eq("event_id",f).single();if(n||!t||!t.sponsor_ids||t.sponsor_ids.length===0)return;const{data:s,error:d}=await x.from("master_sponsors").select("*").in("id",t.sponsor_ids);if(d||!s||s.length===0)return;const l=new Map(t.sponsor_ids.map((r,c)=>[String(r),c]));s.sort((r,c)=>(l.get(String(r.id))??999)-(l.get(String(c.id))??999)),_=s;try{sessionStorage.setItem(e,JSON.stringify(s))}catch{}R(s.map(r=>r.id)),I(),w.length>0&&E(v||"ALL")}catch(t){console.error("Gagal menarik data sponsor:",t)}}function I(){const e=document.getElementById("stickySponsorBar"),t=document.getElementById("stickySponsorContent");if(!e||!t||_.length===0)return;let n='<span class="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0 hidden sm:inline">Supported by:</span>';_.forEach(s=>{const d=s.logo_url||"/images/logo.png",l=s.link_url||"#",r=l&&l!=="#",c=r?`${s.sponsor_name} - Kunjungi Website`:s.sponsor_name;n+=`
            <a href="${o(l)}"
               ${r?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${s.id}, '${o(l)}')"
               title="${o(c)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border border-slate-200/80 flex items-center justify-center shrink-0">
                <img src="${o(d)}"
                     alt="${o(s.sponsor_name)}"
                     class="h-8 w-auto max-w-[96px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${o(s.sponsor_name)}</span>';">
            </a>
        `}),t.innerHTML=n,e.classList.remove("hidden"),L()}function D(e){if(!_||_.length===0)return"";const t=String(e.gender||"").toUpperCase(),n=String(e.kelompok_umur||"").toUpperCase();let s=_.filter(u=>{let m=!1,b=!1;return!u.target_gender||u.target_gender==="ALL"?m=!0:m=t.includes(u.target_gender.toUpperCase()),!u.target_umur||u.target_umur==="ALL"?b=!0:u.target_umur==="KIDS"?b=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(g=>n.includes(g)):u.target_umur==="ADULT"&&(b=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(g=>n.includes(g))),m&&b});s.length===0&&(s=_.filter(u=>(!u.target_gender||u.target_gender==="ALL")&&(!u.target_umur||u.target_umur==="ALL"))),s.length===0&&(s=_);const d=parseInt(e.event_number)||1,l=Math.abs(d-1)%s.length,r=s[l],c=r.logo_url||"/images/logo.png",a=r.link_url||"#",i=r.tagline||r.description||"",h=a&&a!=="#",k=h?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name;return`
        <a href="${o(a)}"
           ${h?'target="_blank" rel="noopener noreferrer"':""}
           onclick="event.preventDefault(); trackSponsorClick(${r.id}, '${o(a)}')"
           title="${o(k)}"
           aria-label="${o(k)}"
           class="w-full outline-none focus:outline-none cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">
            <div class="flex-1 min-w-0 text-left">
                <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                    ${o(r.sponsor_name)}
                </p>
                ${i?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${o(i)}</p>`:""}
                ${h?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
            </div>
            <div class="sponsor-cta-box relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
                 style="aspect-ratio: 16/9; width: 74px;">
                <img src="${o(c)}"
                     alt="${o(r.sponsor_name)}"
                     class="w-full h-full object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class='text-[8px] font-bold text-slate-500 text-center leading-tight uppercase'>${o(r.sponsor_name)}</span>';">
            </div>
        </a>
    `}async function T(e=!1){const t=document.getElementById("iconRefresh");t&&t.classList.add("spin-anim");try{const n=M(f),{data:s,error:d}=await x.from("event_heats").select("id, event_id, event_number, heat_number, total_heats, nomor_lomba, gender, kelompok_umur, lanes_data").eq("event_id",f).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(d)throw d;w=s||[],e&&U(),E(v||"ALL"),n.then(l=>{l&&(p=l,E(v||"ALL"))})}catch(n){console.error("Gagal memuat data Live Result:",n)}finally{t&&setTimeout(()=>t.classList.remove("spin-anim"),400)}}function U(){const e=document.getElementById("selectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>',[...new Map(w.map(n=>[n.event_number,n])).values()].forEach(n=>{const s=`Event #${n.event_number}: ${n.nomor_lomba} - ${n.gender} - ${n.kelompok_umur}`;e.innerHTML+=`<option value="${n.event_number}">${o(s)}</option>`}),e.value=v||"ALL",e.onchange=n=>{v=n.target.value||"ALL",E(v)}}function E(e){const t=document.getElementById("resultContainer");if(!t)return;let n=[];if(!e||e==="ALL"?n=w:n=w.filter(r=>String(r.event_number)===String(e)),n.length===0){t.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}const s=new Map;n.forEach(r=>{const c=`${r.event_number}__${r.nomor_lomba}__${r.gender}__${r.kelompok_umur}`;s.has(c)||s.set(c,{event_number:r.event_number,nomor_lomba:r.nomor_lomba,gender:r.gender,kelompok_umur:r.kelompok_umur,heats:[]}),s.get(c).heats.push(r)});const d=Array.from(s.values());let l="";d.forEach(r=>{let c="";r.heats.forEach(a=>{let i=`
                <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                    <div class="w-8 text-center">LN</div>
                    <div class="flex-1 pl-2">ATLET & KLUB</div>
                    <div class="w-20 text-right pr-1">WAKTU</div>
                </div>
            `;const k=(Array.isArray(a.lanes_data)?a.lanes_data:[]).filter(C);k.forEach(m=>{let b=m.waktu_tempuh||"NT",S="text-slate-400";b!=="NT"&&b!=="DQ"?S="text-emerald-600":b==="DQ"&&(S="text-red-500");let g=m.klub||"Individu";if(p)if(m.id_pendaftaran&&p.clubById.has(String(m.id_pendaftaran)))g=p.clubById.get(String(m.id_pendaftaran))||g;else if(m.f1_id&&p.clubByF1.has(String(m.f1_id).trim().toLowerCase()))g=p.clubByF1.get(String(m.f1_id).trim().toLowerCase())||g;else{const A=String(m.nama).trim().toLowerCase();p.clubByName.has(A)&&(g=p.clubByName.get(A)||g)}i+=`
                <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                    <div class="w-8 flex justify-center shrink-0">
                        <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${m.lane}</div>
                    </div>
                    <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                        <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${o(m.nama)}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${o(g)}</p>
                    </div>
                    <div class="w-20 shrink-0 text-right pr-1">
                        <span class="font-mono text-xs font-black tracking-wider ${S}">
                            ${o(b)}
                        </span>
                    </div>
                </div>`}),k.length===0&&(i+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>');const u=D(a);c+=`
            <div class="heat-card-perf bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                ${u}
                <div class="pl-2 mb-2.5 flex items-center justify-between">
                    <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${a.heat_number}</span>
                    <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${a.total_heats} Seri</span>
                </div>
                <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                    ${i}
                </div>
            </div>`}),l+=`
        <section class="space-y-3">
            <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                <div>
                    <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${r.event_number}</span>
                    <h2 class="text-sm md:text-base font-black uppercase leading-snug">${o(r.nomor_lomba)} - ${o(r.gender)}</h2>
                    <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${o(r.kelompok_umur)}</p>
                </div>
                <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                    ${r.heats.length} Seri
                </span>
            </div>

            <div class="space-y-3">
                ${c}
            </div>
        </section>
        `}),t.innerHTML=l}function j(){const e=document.getElementById("countdownText"),t=document.getElementById("refreshProgressBar");setInterval(()=>{y--,e&&(e.innerText=`${y}s`);const n=y/$*100;t&&(t.style.width=`${n}%`),y<=0&&H()},1e3)}var B;(B=document.getElementById("btnRefresh"))==null||B.addEventListener("click",()=>{H()});function H(){T(!1),y=$;const e=document.getElementById("countdownText"),t=document.getElementById("refreshProgressBar");e&&(e.innerText=`${y}s`),t&&(t.style.width="100%")}
