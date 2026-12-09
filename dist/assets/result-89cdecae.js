import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as h}from"./supabase-e9059105.js";let b=null,S=[],w="ALL",x=[],p=null,L=30,v=L;function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function C(e){if(!e||!e.nama)return!1;if(!p)return!0;if(p.hasIds&&e.id_pendaftaran)return p.ids.has(String(e.id_pendaftaran));if(e.f1_id&&p.f1Ids.has(String(e.f1_id).trim().toLowerCase()))return!0;const n=String(e.nama).trim().toLowerCase();return p.names.has(n)}async function H(e){let n=[];try{const{data:a,error:i}=await h.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",e);!i&&Array.isArray(a)&&a.length>0&&(n=a.filter(f=>String(f.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)try{const{data:a,error:i}=await h.rpc("get_public_event_contingents",{p_event_id:String(e)});!i&&Array.isArray(a)&&a.length>0&&(n=a.filter(f=>String(f.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)return null;const t=new Set,s=new Set,m=new Set,l=new Map,r=new Map,u=new Map;return n.forEach(a=>{if(a.id){const i=String(a.id);t.add(i),l.set(i,a.klub_asal||"")}if(a.f1_id){const i=String(a.f1_id).trim().toLowerCase();s.add(i),r.set(i,a.klub_asal||"")}if(a.nama_peserta){const i=String(a.nama_peserta).trim().toLowerCase();m.add(i),u.set(i,a.klub_asal||"")}}),{hasIds:t.size>0,ids:t,f1Ids:s,names:m,clubById:l,clubByF1:r,clubByName:u}}async function M(e){if(!e||e.length===0||!b)return;const n=`f1_visited_event_${b}`,t=!localStorage.getItem(n);t&&localStorage.setItem(n,"true");try{const s=e.map(m=>h.rpc("increment_impression",{p_sponsor_id:m,p_event_id:parseInt(b),p_is_new_device:t}));await Promise.all(s)}catch(s){console.error("Gagal mencatat impression:",s)}}window.trackSponsorClick=function(e,n){if(!(!b||!e))try{h.rpc("increment_click",{p_sponsor_id:e,p_event_id:parseInt(b)}).then(({error:t})=>{t&&console.error("Gagal mencatat klik:",t)}),n&&n!=="#"&&window.open(n,"_blank","noopener,noreferrer")}catch(t){console.error("Error tracker klik:",t)}};function k(){const e=document.getElementById("mainHeader"),n=document.getElementById("stickySponsorBar");e&&n&&(n.style.top=`${e.offsetHeight}px`)}document.addEventListener("DOMContentLoaded",async()=>{if(b=new URLSearchParams(window.location.search).get("id"),!b)return alert("Halaman tidak valid. ID Event tidak ditemukan!");k(),window.addEventListener("resize",k),await Promise.all([R(),K(),I(!0)]),k(),P()});async function R(){try{const{data:e}=await h.from("events").select("event_name, config").eq("id",b).single();e&&(document.getElementById("headerEventName").innerText=e.event_name,k())}catch(e){console.error(e)}}async function K(){try{const{data:e,error:n}=await h.from("event_sponsors").select("sponsor_ids").eq("event_id",b).single();if(n||!e||!e.sponsor_ids||e.sponsor_ids.length===0)return;const{data:t,error:s}=await h.from("master_sponsors").select("*").in("id",e.sponsor_ids);if(s||!t||t.length===0)return;const m=new Map(e.sponsor_ids.map((l,r)=>[String(l),r]));t.sort((l,r)=>(m.get(String(l.id))??999)-(m.get(String(r.id))??999)),x=t,M(t.map(l=>l.id)),N()}catch(e){console.error("Gagal menarik data sponsor:",e)}}function N(){const e=document.getElementById("stickySponsorBar"),n=document.getElementById("stickySponsorContent");if(!e||!n||x.length===0)return;let t='<span class="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0 hidden sm:inline">Supported by:</span>';x.forEach(s=>{const m=s.logo_url||"/images/logo.png",l=s.link_url||"#",r=l&&l!=="#",u=r?`${s.sponsor_name} - Kunjungi Website`:s.sponsor_name;t+=`
            <a href="${o(l)}"
               ${r?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${s.id}, '${o(l)}')"
               title="${o(u)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border border-slate-200/80 flex items-center justify-center shrink-0">
                <img src="${o(m)}"
                     alt="${o(s.sponsor_name)}"
                     class="h-8 w-auto max-w-[96px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${o(s.sponsor_name)}</span>';">
            </a>
        `}),n.innerHTML=t,e.classList.remove("hidden"),k()}function U(e){if(!x||x.length===0)return"";const n=String(e.gender||"").toUpperCase(),t=String(e.kelompok_umur||"").toUpperCase();let s=x.filter(c=>{let d=!1,_=!1;return!c.target_gender||c.target_gender==="ALL"?d=!0:d=n.includes(c.target_gender.toUpperCase()),!c.target_umur||c.target_umur==="ALL"?_=!0:c.target_umur==="KIDS"?_=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(g=>t.includes(g)):c.target_umur==="ADULT"&&(_=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(g=>t.includes(g))),d&&_});s.length===0&&(s=x.filter(c=>(!c.target_gender||c.target_gender==="ALL")&&(!c.target_umur||c.target_umur==="ALL"))),s.length===0&&(s=x);const m=parseInt(e.event_number)||1,l=Math.abs(m-1)%s.length,r=s[l],u=r.logo_url||"/images/logo.png",a=r.link_url||"#",i=r.tagline||r.description||"",f=a&&a!=="#",E=f?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name;return`
        <a href="${o(a)}"
           ${f?'target="_blank" rel="noopener noreferrer"':""}
           onclick="event.preventDefault(); trackSponsorClick(${r.id}, '${o(a)}')"
           title="${o(E)}"
           class="sponsor-item my-5 bg-white hover:bg-blue-50/40 px-4 py-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4 group">
            <div class="flex flex-col min-w-0 flex-1 text-left">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-[9px] font-black text-slate-400 group-hover:text-blue-600 uppercase tracking-widest transition-colors">
                        Supported By:
                    </span>
                    ${f?'<span class="inline-flex items-center text-[9px] font-bold text-blue-600 bg-blue-100/80 px-1.5 py-0.5 rounded">Visit ↗</span>':""}
                </div>
                <p class="text-xs md:text-sm font-black text-slate-800 group-hover:text-blue-800 uppercase truncate mt-0.5 transition-colors">
                    ${o(r.sponsor_name)}
                </p>
                ${i?`<p class="text-[11px] font-medium text-slate-500 line-clamp-1 mt-0.5">${o(i)}</p>`:""}
            </div>
            <div class="bg-slate-50 group-hover:bg-white p-2 rounded-xl border border-slate-200/80 flex items-center justify-center shrink-0"
                 style="aspect-ratio: 16/9; width: 84px;">
                <img src="${o(u)}"
                     alt="${o(r.sponsor_name)}"
                     class="w-full h-full object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class='text-[9px] font-black text-slate-500 text-center leading-tight uppercase'>${o(r.sponsor_name)}</span>';">
            </div>
        </a>
    `}async function I(e=!1){const n=document.getElementById("iconRefresh");n&&n.classList.add("spin-anim");try{const[t,s]=await Promise.all([h.from("event_heats").select("*").eq("event_id",b).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0}),H(b)]);if(t.error)throw t.error;S=t.data||[],p=s,e&&D(),A(w||"ALL")}catch(t){console.error("Gagal memuat data Live Result:",t)}finally{n&&setTimeout(()=>n.classList.remove("spin-anim"),500)}}function D(){const e=document.getElementById("selectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>',[...new Map(S.map(t=>[t.event_number,t])).values()].forEach(t=>{const s=`Event #${t.event_number}: ${t.nomor_lomba} - ${t.gender} - ${t.kelompok_umur}`;e.innerHTML+=`<option value="${t.event_number}">${o(s)}</option>`}),e.value=w||"ALL",e.onchange=t=>{w=t.target.value||"ALL",A(w)}}function A(e){const n=document.getElementById("resultContainer");if(!n)return;let t=[];if(!e||e==="ALL"?t=S:t=S.filter(r=>String(r.event_number)===String(e)),t.length===0){n.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}const s=new Map;t.forEach(r=>{const u=`${r.event_number}__${r.nomor_lomba}__${r.gender}__${r.kelompok_umur}`;s.has(u)||s.set(u,{event_number:r.event_number,nomor_lomba:r.nomor_lomba,gender:r.gender,kelompok_umur:r.kelompok_umur,heats:[]}),s.get(u).heats.push(r)});const m=Array.from(s.values());let l="";m.forEach((r,u)=>{let a="";r.heats.forEach(i=>{let f=`
                <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                    <div class="w-8 text-center">LN</div>
                    <div class="flex-1 pl-2">ATLET & KLUB</div>
                    <div class="w-20 text-right pr-1">WAKTU</div>
                </div>
            `;const c=(Array.isArray(i.lanes_data)?i.lanes_data:[]).filter(C);c.forEach(d=>{let _=d.waktu_tempuh||"NT",y="text-slate-400";_!=="NT"&&_!=="DQ"?y="text-emerald-600":_==="DQ"&&(y="text-red-500");let g=d.klub||"Individu";if(p)if(d.id_pendaftaran&&p.clubById.has(String(d.id_pendaftaran)))g=p.clubById.get(String(d.id_pendaftaran))||g;else if(d.f1_id&&p.clubByF1.has(String(d.f1_id).trim().toLowerCase()))g=p.clubByF1.get(String(d.f1_id).trim().toLowerCase())||g;else{const $=String(d.nama).trim().toLowerCase();p.clubByName.has($)&&(g=p.clubByName.get($)||g)}f+=`
                <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                    <div class="w-8 flex justify-center shrink-0">
                        <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${d.lane}</div>
                    </div>
                    <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                        <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${o(d.nama)}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${o(g)}</p>
                    </div>
                    <div class="w-20 shrink-0 text-right pr-1">
                        <span class="font-mono text-xs font-black tracking-wider ${y}">
                            ${o(_)}
                        </span>
                    </div>
                </div>`}),c.length===0&&(f+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>'),a+=`
            <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
                <div class="pl-2 mb-2.5 flex items-center justify-between">
                    <span class="text-[11px] font-black text-slate-700 uppercase tracking-wider">SERI / HEAT ${i.heat_number}</span>
                    <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${i.total_heats} Seri</span>
                </div>
                <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                    ${f}
                </div>
            </div>`}),l+=`
        <section class="space-y-3">
            <div class="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-sm flex items-center justify-between gap-3">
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
                ${a}
            </div>
        </section>
        `,l+=U(r)}),n.innerHTML=l}function P(){const e=document.getElementById("countdownText"),n=document.getElementById("refreshProgressBar");setInterval(()=>{v--,e&&(e.innerText=`${v}s`);const t=v/L*100;n&&(n.style.width=`${t}%`),v<=0&&T()},1e3)}var B;(B=document.getElementById("btnRefresh"))==null||B.addEventListener("click",()=>{T()});function T(){I(!1),v=L;const e=document.getElementById("countdownText"),n=document.getElementById("refreshProgressBar");e&&(e.innerText=`${v}s`),n&&(n.style.width="100%")}
