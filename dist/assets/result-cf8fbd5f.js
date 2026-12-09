import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as h}from"./supabase-e9059105.js";let g=null,L=[],S="ALL",x=[],u=null,E=30,v=E;function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(e){if(!e||!e.nama)return!1;if(!u)return!0;if(u.hasIds&&e.id_pendaftaran)return u.ids.has(String(e.id_pendaftaran));if(e.f1_id&&u.f1Ids.has(String(e.f1_id).trim().toLowerCase()))return!0;const n=String(e.nama).trim().toLowerCase();return u.names.has(n)}async function C(e){let n=[];try{const{data:a,error:i}=await h.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",e);!i&&Array.isArray(a)&&a.length>0&&(n=a.filter(_=>String(_.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)try{const{data:a,error:i}=await h.rpc("get_public_event_contingents",{p_event_id:String(e)});!i&&Array.isArray(a)&&a.length>0&&(n=a.filter(_=>String(_.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)return null;const t=new Set,s=new Set,m=new Set,l=new Map,r=new Map,p=new Map;return n.forEach(a=>{if(a.id){const i=String(a.id);t.add(i),l.set(i,a.klub_asal||"")}if(a.f1_id){const i=String(a.f1_id).trim().toLowerCase();s.add(i),r.set(i,a.klub_asal||"")}if(a.nama_peserta){const i=String(a.nama_peserta).trim().toLowerCase();m.add(i),p.set(i,a.klub_asal||"")}}),{hasIds:t.size>0,ids:t,f1Ids:s,names:m,clubById:l,clubByF1:r,clubByName:p}}async function M(e){if(!e||e.length===0||!g)return;const n=`f1_visited_event_${g}`,t=!localStorage.getItem(n);t&&localStorage.setItem(n,"true");try{const s=e.map(m=>h.rpc("increment_impression",{p_sponsor_id:m,p_event_id:parseInt(g),p_is_new_device:t}));await Promise.all(s)}catch(s){console.error("Gagal mencatat impression:",s)}}window.trackSponsorClick=function(e,n){if(!(!g||!e))try{h.rpc("increment_click",{p_sponsor_id:e,p_event_id:parseInt(g)}).then(({error:t})=>{t&&console.error("Gagal mencatat klik:",t)}),n&&n!=="#"&&window.open(n,"_blank","noopener,noreferrer")}catch(t){console.error("Error tracker klik:",t)}};function y(){const e=document.getElementById("mainHeader"),n=document.getElementById("stickySponsorBar");e&&n&&(n.style.top=`${e.offsetHeight}px`)}document.addEventListener("DOMContentLoaded",async()=>{if(g=new URLSearchParams(window.location.search).get("id"),!g)return alert("Halaman tidak valid. ID Event tidak ditemukan!");y(),window.addEventListener("resize",y),await Promise.all([R(),K(),I(!0)]),y(),P()});async function R(){try{const{data:e}=await h.from("events").select("event_name, config").eq("id",g).single();e&&(document.getElementById("headerEventName").innerText=e.event_name,y())}catch(e){console.error(e)}}async function K(){try{const{data:e,error:n}=await h.from("event_sponsors").select("sponsor_ids").eq("event_id",g).single();if(n||!e||!e.sponsor_ids||e.sponsor_ids.length===0)return;const{data:t,error:s}=await h.from("master_sponsors").select("*").in("id",e.sponsor_ids);if(s||!t||t.length===0)return;const m=new Map(e.sponsor_ids.map((l,r)=>[String(l),r]));t.sort((l,r)=>(m.get(String(l.id))??999)-(m.get(String(r.id))??999)),x=t,M(t.map(l=>l.id)),N()}catch(e){console.error("Gagal menarik data sponsor:",e)}}function N(){const e=document.getElementById("stickySponsorBar"),n=document.getElementById("stickySponsorContent");if(!e||!n||x.length===0)return;let t='<span class="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0 hidden sm:inline">Supported by:</span>';x.forEach(s=>{const m=s.logo_url||"/images/logo.png",l=s.link_url||"#",r=l&&l!=="#",p=r?`${s.sponsor_name} - Kunjungi Website`:s.sponsor_name;t+=`
            <a href="${o(l)}"
               ${r?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${s.id}, '${o(l)}')"
               title="${o(p)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border border-slate-200/80 flex items-center justify-center shrink-0">
                <img src="${o(m)}"
                     alt="${o(s.sponsor_name)}"
                     class="h-8 w-auto max-w-[96px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${o(s.sponsor_name)}</span>';">
            </a>
        `}),n.innerHTML=t,e.classList.remove("hidden"),y()}function U(e){if(!x||x.length===0)return"";const n=String(e.gender||"").toUpperCase(),t=String(e.kelompok_umur||"").toUpperCase();let s=x.filter(d=>{let c=!1,b=!1;return!d.target_gender||d.target_gender==="ALL"?c=!0:c=n.includes(d.target_gender.toUpperCase()),!d.target_umur||d.target_umur==="ALL"?b=!0:d.target_umur==="KIDS"?b=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(f=>t.includes(f)):d.target_umur==="ADULT"&&(b=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(f=>t.includes(f))),c&&b});s.length===0&&(s=x.filter(d=>(!d.target_gender||d.target_gender==="ALL")&&(!d.target_umur||d.target_umur==="ALL"))),s.length===0&&(s=x);const m=parseInt(e.event_number)||1,l=Math.abs(m-1)%s.length,r=s[l],p=r.logo_url||"/images/logo.png",a=r.link_url||"#",i=r.tagline||r.description||"",_=a&&a!=="#",k=_?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name;return`
        <a href="${o(a)}"
           ${_?'target="_blank" rel="noopener noreferrer"':""}
           onclick="event.preventDefault(); trackSponsorClick(${r.id}, '${o(a)}')"
           title="${o(k)}"
           aria-label="${o(k)}"
           class="w-full outline-none focus:outline-none cursor-pointer flex items-center justify-between bg-slate-50 hover:bg-blue-50/70 transition-colors border-b border-slate-200 px-4 py-2.5 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">
            <div class="flex flex-col flex-1 min-w-0 pr-3 text-left">
                <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="text-[9px] font-black text-slate-400 group-hover:text-blue-600 uppercase tracking-widest transition-colors shrink-0">
                        Supported By:
                    </span>
                    <span class="text-xs font-black text-slate-700 group-hover:text-blue-800 truncate transition-colors leading-tight">
                        ${o(r.sponsor_name)}
                    </span>
                    ${_?'<span class="inline-flex items-center text-[9px] font-bold text-blue-600 bg-blue-100/80 px-1.5 py-0.5 rounded shrink-0">Visit ↗</span>':""}
                </div>
                ${i?`<p class="text-[10px] font-medium text-slate-500 truncate mt-0.5">${o(i)}</p>`:""}
            </div>
            <div class="sponsor-cta-box relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0"
                 style="aspect-ratio: 16/9; width: 72px;">
                <img src="${o(p)}"
                     alt="${o(r.sponsor_name)} - Official Sponsor"
                     class="w-full h-full object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[8px] font-bold text-slate-500 text-center leading-tight uppercase\\'>${o(r.sponsor_name)}</span>';">
            </div>
        </a>
    `}async function I(e=!1){const n=document.getElementById("iconRefresh");n&&n.classList.add("spin-anim");try{const[t,s]=await Promise.all([h.from("event_heats").select("*").eq("event_id",g).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0}),C(g)]);if(t.error)throw t.error;L=t.data||[],u=s,e&&D(),A(S||"ALL")}catch(t){console.error("Gagal memuat data Live Result:",t)}finally{n&&setTimeout(()=>n.classList.remove("spin-anim"),500)}}function D(){const e=document.getElementById("selectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>',[...new Map(L.map(t=>[t.event_number,t])).values()].forEach(t=>{const s=`Event #${t.event_number}: ${t.nomor_lomba} - ${t.gender} - ${t.kelompok_umur}`;e.innerHTML+=`<option value="${t.event_number}">${o(s)}</option>`}),e.value=S||"ALL",e.onchange=t=>{S=t.target.value||"ALL",A(S)}}function A(e){const n=document.getElementById("resultContainer");if(!n)return;let t=[];if(!e||e==="ALL"?t=L:t=L.filter(r=>String(r.event_number)===String(e)),t.length===0){n.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}const s=new Map;t.forEach(r=>{const p=`${r.event_number}__${r.nomor_lomba}__${r.gender}__${r.kelompok_umur}`;s.has(p)||s.set(p,{event_number:r.event_number,nomor_lomba:r.nomor_lomba,gender:r.gender,kelompok_umur:r.kelompok_umur,heats:[]}),s.get(p).heats.push(r)});const m=Array.from(s.values());let l="";m.forEach(r=>{let p="";r.heats.forEach(a=>{let i=`
                <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                    <div class="w-8 text-center">LN</div>
                    <div class="flex-1 pl-2">ATLET & KLUB</div>
                    <div class="w-20 text-right pr-1">WAKTU</div>
                </div>
            `;const k=(Array.isArray(a.lanes_data)?a.lanes_data:[]).filter(H);k.forEach(c=>{let b=c.waktu_tempuh||"NT",w="text-slate-400";b!=="NT"&&b!=="DQ"?w="text-emerald-600":b==="DQ"&&(w="text-red-500");let f=c.klub||"Individu";if(u)if(c.id_pendaftaran&&u.clubById.has(String(c.id_pendaftaran)))f=u.clubById.get(String(c.id_pendaftaran))||f;else if(c.f1_id&&u.clubByF1.has(String(c.f1_id).trim().toLowerCase()))f=u.clubByF1.get(String(c.f1_id).trim().toLowerCase())||f;else{const $=String(c.nama).trim().toLowerCase();u.clubByName.has($)&&(f=u.clubByName.get($)||f)}i+=`
                <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                    <div class="w-8 flex justify-center shrink-0">
                        <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${c.lane}</div>
                    </div>
                    <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                        <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${o(c.nama)}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${o(f)}</p>
                    </div>
                    <div class="w-20 shrink-0 text-right pr-1">
                        <span class="font-mono text-xs font-black tracking-wider ${w}">
                            ${o(b)}
                        </span>
                    </div>
                </div>`}),k.length===0&&(i+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>');const d=U(a);p+=`
            <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                ${d}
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
                ${p}
            </div>
        </section>
        `}),n.innerHTML=l}function P(){const e=document.getElementById("countdownText"),n=document.getElementById("refreshProgressBar");setInterval(()=>{v--,e&&(e.innerText=`${v}s`);const t=v/E*100;n&&(n.style.width=`${t}%`),v<=0&&T()},1e3)}var B;(B=document.getElementById("btnRefresh"))==null||B.addEventListener("click",()=>{T()});function T(){I(!1),v=E;const e=document.getElementById("countdownText"),n=document.getElementById("refreshProgressBar");e&&(e.innerText=`${v}s`),n&&(n.style.width="100%")}
