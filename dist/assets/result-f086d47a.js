import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as g}from"./supabase-e9059105.js";let u=null,w=[],k="ALL",v=[],m=null,E=30,_=E;function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function C(e){if(!e||!e.nama)return!1;if(!m)return!0;if(m.hasIds&&e.id_pendaftaran)return m.ids.has(String(e.id_pendaftaran));if(e.f1_id&&m.f1Ids.has(String(e.f1_id).trim().toLowerCase()))return!0;const t=String(e.nama).trim().toLowerCase();return m.names.has(t)}async function A(e){let t=[];try{const{data:s,error:c}=await g.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",e);!c&&Array.isArray(s)&&s.length>0&&(t=s.filter(f=>String(f.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(t.length===0)try{const{data:s,error:c}=await g.rpc("get_public_event_contingents",{p_event_id:String(e)});!c&&Array.isArray(s)&&s.length>0&&(t=s.filter(f=>String(f.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(t.length===0)return null;const n=new Set,r=new Set,l=new Set,i=new Map,d=new Map,a=new Map;return t.forEach(s=>{if(s.id){const c=String(s.id);n.add(c),i.set(c,s.klub_asal||"")}if(s.f1_id){const c=String(s.f1_id).trim().toLowerCase();r.add(c),d.set(c,s.klub_asal||"")}if(s.nama_peserta){const c=String(s.nama_peserta).trim().toLowerCase();l.add(c),a.set(c,s.klub_asal||"")}}),{hasIds:n.size>0,ids:n,f1Ids:r,names:l,clubById:i,clubByF1:d,clubByName:a}}async function M(e){if(!e||e.length===0||!u)return;const t=`f1_visited_event_${u}`,n=!localStorage.getItem(t);n&&localStorage.setItem(t,"true");try{const r=e.map(l=>g.rpc("increment_impression",{p_sponsor_id:l,p_event_id:parseInt(u),p_is_new_device:n}));await Promise.all(r)}catch(r){console.error("Gagal mencatat impression:",r)}}window.trackSponsorClick=function(e,t){if(!(!u||!e))try{g.rpc("increment_click",{p_sponsor_id:e,p_event_id:parseInt(u)}).then(({error:n})=>{n&&console.error("Gagal mencatat klik:",n)}),t&&t!=="#"&&window.open(t,"_blank","noopener,noreferrer")}catch(n){console.error("Error tracker klik:",n)}};function h(){const e=document.getElementById("mainHeader"),t=document.getElementById("stickySponsorBar");e&&t&&(t.style.top=`${e.offsetHeight}px`)}document.addEventListener("DOMContentLoaded",async()=>{if(u=new URLSearchParams(window.location.search).get("id"),!u)return alert("Halaman tidak valid. ID Event tidak ditemukan!");h(),window.addEventListener("resize",h),await Promise.all([R(),j(),I(!0)]),h(),K()});async function R(){try{const{data:e}=await g.from("events").select("event_name, config").eq("id",u).single();e&&(document.getElementById("headerEventName").innerText=e.event_name,h())}catch(e){console.error(e)}}async function j(){try{const{data:e,error:t}=await g.from("event_sponsors").select("sponsor_ids").eq("event_id",u).single();if(t||!e||!e.sponsor_ids||e.sponsor_ids.length===0)return;const{data:n,error:r}=await g.from("master_sponsors").select("*").in("id",e.sponsor_ids);if(r||!n||n.length===0)return;const l=new Map(e.sponsor_ids.map((i,d)=>[String(i),d]));n.sort((i,d)=>(l.get(String(i.id))??999)-(l.get(String(d.id))??999)),v=n,M(n.map(i=>i.id)),N()}catch(e){console.error("Gagal menarik data sponsor:",e)}}function N(){const e=document.getElementById("stickySponsorBar"),t=document.getElementById("stickySponsorContent");if(!e||!t||v.length===0)return;let n='<span class="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0 hidden sm:inline">Supported by:</span>';v.forEach(r=>{const l=r.logo_url||"/images/logo.png",i=r.link_url||"#",d=i&&i!=="#",a=d?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name;n+=`
            <a href="${o(i)}"
               ${d?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${r.id}, '${o(i)}')"
               title="${o(a)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border border-slate-200/80 flex items-center justify-center shrink-0">
                <img src="${o(l)}"
                     alt="${o(r.sponsor_name)}"
                     class="h-8 w-auto max-w-[96px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${o(r.sponsor_name)}</span>';">
            </a>
        `}),t.innerHTML=n,e.classList.remove("hidden"),h()}function D(){return!v||v.length===0?"":`
        <div class="my-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm text-center">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-3">Official Event Sponsors</span>
            <div class="flex flex-wrap items-center justify-center gap-4">
                ${v.map(t=>{const n=t.logo_url||"/images/logo.png",r=t.link_url||"#",l=r&&r!=="#",i=l?`${t.sponsor_name} - Kunjungi Website`:t.sponsor_name;return`
            <a href="${o(r)}"
               ${l?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${t.id}, '${o(r)}')"
               title="${o(i)}"
               class="sponsor-item bg-slate-50/80 hover:bg-white px-3 py-2 rounded-xl border border-slate-200/80 flex items-center justify-center shrink-0">
                <img src="${o(n)}"
                     alt="${o(t.sponsor_name)}"
                     class="h-9 md:h-10 w-auto max-w-[115px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${o(t.sponsor_name)}</span>';">
            </a>
        `}).join("")}
            </div>
        </div>
    `}async function I(e=!1){const t=document.getElementById("iconRefresh");t&&t.classList.add("spin-anim");try{const[n,r]=await Promise.all([g.from("event_heats").select("*").eq("event_id",u).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0}),A(u)]);if(n.error)throw n.error;w=n.data||[],m=r,e&&F(),T(k||"ALL")}catch(n){console.error("Gagal memuat data Live Result:",n)}finally{t&&setTimeout(()=>t.classList.remove("spin-anim"),500)}}function F(){const e=document.getElementById("selectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>',[...new Map(w.map(n=>[n.event_number,n])).values()].forEach(n=>{const r=`Event #${n.event_number}: ${n.nomor_lomba} - ${n.gender} - ${n.kelompok_umur}`;e.innerHTML+=`<option value="${n.event_number}">${o(r)}</option>`}),e.value=k||"ALL",e.onchange=n=>{k=n.target.value||"ALL",T(k)}}function T(e){const t=document.getElementById("resultContainer");if(!t)return;let n=[];if(!e||e==="ALL"?n=w:n=w.filter(a=>String(a.event_number)===String(e)),n.length===0){t.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}const r=new Map;n.forEach(a=>{const s=`${a.event_number}__${a.nomor_lomba}__${a.gender}__${a.kelompok_umur}`;r.has(s)||r.set(s,{event_number:a.event_number,nomor_lomba:a.nomor_lomba,gender:a.gender,kelompok_umur:a.kelompok_umur,heats:[]}),r.get(s).heats.push(a)});const l=Array.from(r.values()),i=D();let d="";l.forEach((a,s)=>{let c="";a.heats.forEach(f=>{let y=`
                <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                    <div class="w-8 text-center">LN</div>
                    <div class="flex-1 pl-2">ATLET & KLUB</div>
                    <div class="w-20 text-right pr-1">WAKTU</div>
                </div>
            `;const $=(Array.isArray(f.lanes_data)?f.lanes_data:[]).filter(C);$.forEach(p=>{let x=p.waktu_tempuh||"NT",S="text-slate-400";x!=="NT"&&x!=="DQ"?S="text-emerald-600":x==="DQ"&&(S="text-red-500");let b=p.klub||"Individu";if(m)if(p.id_pendaftaran&&m.clubById.has(String(p.id_pendaftaran)))b=m.clubById.get(String(p.id_pendaftaran))||b;else if(p.f1_id&&m.clubByF1.has(String(p.f1_id).trim().toLowerCase()))b=m.clubByF1.get(String(p.f1_id).trim().toLowerCase())||b;else{const L=String(p.nama).trim().toLowerCase();m.clubByName.has(L)&&(b=m.clubByName.get(L)||b)}y+=`
                <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                    <div class="w-8 flex justify-center shrink-0">
                        <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${p.lane}</div>
                    </div>
                    <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                        <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${o(p.nama)}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${o(b)}</p>
                    </div>
                    <div class="w-20 shrink-0 text-right pr-1">
                        <span class="font-mono text-xs font-black tracking-wider ${S}">
                            ${o(x)}
                        </span>
                    </div>
                </div>`}),$.length===0&&(y+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>'),c+=`
            <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
                <div class="pl-2 mb-2.5 flex items-center justify-between">
                    <span class="text-[11px] font-black text-slate-700 uppercase tracking-wider">SERI / HEAT ${f.heat_number}</span>
                    <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${f.total_heats} Seri</span>
                </div>
                <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                    ${y}
                </div>
            </div>`}),d+=`
        <section class="space-y-3">
            <div class="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-sm flex items-center justify-between gap-3">
                <div>
                    <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${a.event_number}</span>
                    <h2 class="text-sm md:text-base font-black uppercase leading-snug">${o(a.nomor_lomba)} - ${o(a.gender)}</h2>
                    <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${o(a.kelompok_umur)}</p>
                </div>
                <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                    ${a.heats.length} Seri
                </span>
            </div>

            <div class="space-y-3">
                ${c}
            </div>
        </section>
        `,i&&(s<l.length-1||l.length===1)&&(d+=i)}),t.innerHTML=d}function K(){const e=document.getElementById("countdownText"),t=document.getElementById("refreshProgressBar");setInterval(()=>{_--,e&&(e.innerText=`${_}s`);const n=_/E*100;t&&(t.style.width=`${n}%`),_<=0&&H()},1e3)}var B;(B=document.getElementById("btnRefresh"))==null||B.addEventListener("click",()=>{H()});function H(){I(!1),_=E;const e=document.getElementById("countdownText"),t=document.getElementById("refreshProgressBar");e&&(e.innerText=`${_}s`),t&&(t.style.width="100%")}
