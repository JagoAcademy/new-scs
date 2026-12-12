import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as h}from"./supabase-e9059105.js";let f=null,E=[],k="ALL",g=[],B={},u=null,T=30,L=T;function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function K(t){if(!t||!t.nama)return!1;if(!u)return!0;if(u.hasIds&&t.id_pendaftaran)return u.ids.has(String(t.id_pendaftaran));if(t.f1_id&&u.f1Ids.has(String(t.f1_id).trim().toLowerCase()))return!0;const e=String(t.nama).trim().toLowerCase();return u.names.has(e)}async function U(t){let e=[];try{const{data:s,error:a}=await h.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",t);!a&&Array.isArray(s)&&s.length>0&&(e=s.filter(b=>String(b.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(e.length===0)try{const{data:s,error:a}=await h.rpc("get_public_event_contingents",{p_event_id:String(t)});!a&&Array.isArray(s)&&s.length>0&&(e=s.filter(b=>String(b.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(e.length===0)return null;const n=new Set,r=new Set,d=new Set,c=new Map,o=new Map,p=new Map;return e.forEach(s=>{if(s.id){const a=String(s.id);n.add(a),c.set(a,s.klub_asal||"")}if(s.f1_id){const a=String(s.f1_id).trim().toLowerCase();r.add(a),o.set(a,s.klub_asal||"")}if(s.nama_peserta){const a=String(s.nama_peserta).trim().toLowerCase();d.add(a),p.set(a,s.klub_asal||"")}}),{hasIds:n.size>0,ids:n,f1Ids:r,names:d,clubById:c,clubByF1:o,clubByName:p}}async function P(t){if(!t||t.length===0||!f)return;const e=`f1_visited_event_${f}`,n=!localStorage.getItem(e);n&&localStorage.setItem(e,"true");try{const r=t.map(d=>h.rpc("increment_impression",{p_sponsor_id:d,p_event_id:parseInt(f),p_is_new_device:n}));await Promise.all(r)}catch(r){console.error("Gagal mencatat impression:",r)}}window.trackSponsorClick=function(t,e){if(!(!f||!t))try{h.rpc("increment_click",{p_sponsor_id:t,p_event_id:parseInt(f)}).then(({error:n})=>{n&&console.error("Gagal mencatat klik:",n)}),e&&e!=="#"&&window.open(e,"_blank","noopener,noreferrer")}catch(n){console.error("Error tracker klik:",n)}};function $(){const t=document.getElementById("mainHeader"),e=document.getElementById("stickySponsorBar");t&&e&&(e.style.top=`${t.offsetHeight}px`)}document.addEventListener("DOMContentLoaded",async()=>{if(f=new URLSearchParams(window.location.search).get("id"),!f)return alert("Halaman tidak valid. ID Event tidak ditemukan!");$(),window.addEventListener("resize",$),await Promise.all([D(),j(),C(!0)]),$(),z()});async function D(){var t;try{const{data:e}=await h.from("events").select("event_name, config").eq("id",f).single();e&&(document.getElementById("headerEventName").innerText=e.event_name,B=((t=e==null?void 0:e.config)==null?void 0:t.sponsor_tiers)||{},$())}catch(e){console.error(e)}}async function j(){const t=`f1_event_sponsors_${f}`;try{const e=sessionStorage.getItem(t);if(e){const n=JSON.parse(e);Array.isArray(n)&&n.length>0&&(g=n,M(),E.length>0&&A(k||"ALL"))}}catch{}try{const{data:e,error:n}=await h.from("event_sponsors").select("*").eq("event_id",f).single();if(n||!e||!e.sponsor_ids||e.sponsor_ids.length===0)return;const{data:r,error:d}=await h.from("master_sponsors").select("*").in("id",e.sponsor_ids);if(d||!r||r.length===0)return;const c={main:1,platinum:2,gold:3,silver:4,bronze:5},o={...B,...(e==null?void 0:e.sponsor_tiers)||{}};B=o;const p=new Map(e.sponsor_ids.map((s,a)=>[String(s),a]));r.forEach(s=>{s._tier=String(o[String(s.id)]||"silver").toLowerCase()}),r.sort((s,a)=>{const b=c[s._tier]??4,v=c[a._tier]??4;return b!==v?b-v:(p.get(String(s.id))??999)-(p.get(String(a.id))??999)}),g=r;try{sessionStorage.setItem(t,JSON.stringify(r))}catch{}P(r.map(s=>s.id)),M(),E.length>0&&A(k||"ALL")}catch(e){console.error("Gagal menarik data sponsor:",e)}}function M(){const t=document.getElementById("stickySponsorBar"),e=document.getElementById("stickySponsorContent");if(!t||!e||g.length===0)return;let n='<span class="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0 hidden sm:inline">Supported by:</span>';g.forEach(r=>{const d=r.logo_url||"/images/logo.png",c=r.link_url||"#",o=c&&c!=="#",p=o?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name;n+=`
            <a href="${l(c)}"
               ${o?'target="_blank" rel="noopener noreferrer"':""}
               onclick="event.preventDefault(); trackSponsorClick(${r.id}, '${l(c)}')"
               title="${l(p)}"
               class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${r._tier==="main"?"border-amber-400 ring-1 ring-amber-400":r._tier==="platinum"?"border-cyan-400":"border-slate-200/80"} flex items-center gap-1.5 justify-center shrink-0">
                ${r._tier==="main"?'<span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1 py-0.5 rounded uppercase">MAIN</span>':r._tier==="platinum"?'<span class="text-[8px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':""}
                <img src="${l(d)}"
                     alt="${tierPill}${l(r.sponsor_name)}"
                     class="h-8 w-auto max-w-[96px] object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-600 uppercase\\'>${l(r.sponsor_name)}</span>';">
            </a>
        `}),e.innerHTML=n,t.classList.remove("hidden"),$()}function O(t){if(!g||g.length===0)return"";const e=String(t.gender||"").toUpperCase(),n=String(t.kelompok_umur||"").toUpperCase();let r=g.filter(i=>{let x=!1,y=!1;return!i.target_gender||i.target_gender==="ALL"?x=!0:x=e.includes(i.target_gender.toUpperCase()),!i.target_umur||i.target_umur==="ALL"?y=!0:i.target_umur==="KIDS"?y=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(I=>n.includes(I)):i.target_umur==="ADULT"&&(y=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(I=>n.includes(I))),x&&y});r.length===0&&(r=g.filter(i=>(!i.target_gender||i.target_gender==="ALL")&&(!i.target_umur||i.target_umur==="ALL"))),r.length===0&&(r=g);const d=r.filter(i=>i._tier!=="bronze"),c=d.length>0?d:r,o=[];c.forEach(i=>{const x=i._tier==="main"?3:i._tier==="platinum"?2:1;for(let y=0;y<x;y++)o.push(i)});const p=parseInt(t.event_number)||1,s=Math.abs(p-1)%o.length,a=o[s];({main:'<span class="inline-block text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded mr-1.5 uppercase">👑 MAIN SPONSOR</span>',platinum:'<span class="inline-block text-[8px] font-black bg-cyan-100 text-cyan-900 px-1.5 py-0.5 rounded mr-1.5 uppercase">💎 PLATINUM</span>',gold:'<span class="inline-block text-[8px] font-black bg-yellow-100 text-yellow-900 px-1.5 py-0.5 rounded mr-1.5 uppercase">🥇 GOLD</span>',silver:'<span class="inline-block text-[8px] font-black bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded mr-1.5 uppercase">🥈 SILVER</span>'})[a._tier];const v=a.logo_url||"/images/logo.png",w=a.link_url||"#",m=a.tagline||a.description||"",_=w&&w!=="#",S=_?`${a.sponsor_name} - Kunjungi Website`:a.sponsor_name;return`
        <a href="${l(w)}"
           ${_?'target="_blank" rel="noopener noreferrer"':""}
           onclick="event.preventDefault(); trackSponsorClick(${a.id}, '${l(w)}')"
           title="${l(S)}"
           aria-label="${l(S)}"
           class="w-full outline-none focus:outline-none cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">
            <div class="flex-1 min-w-0 text-left">
                <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                    ${l(a.sponsor_name)}
                </p>
                ${m?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${l(m)}</p>`:""}
                ${_?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
            </div>
            <div class="sponsor-cta-box relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
                 style="aspect-ratio: 16/9; width: 74px;">
                <img src="${l(v)}"
                     alt="${l(a.sponsor_name)}"
                     class="w-full h-full object-contain pointer-events-none"
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class='text-[8px] font-bold text-slate-500 text-center leading-tight uppercase'>${l(a.sponsor_name)}</span>';">
            </div>
        </a>
    `}async function C(t=!1){const e=document.getElementById("iconRefresh");e&&e.classList.add("spin-anim");try{const n=U(f),{data:r,error:d}=await h.from("event_heats").select("id, event_id, event_number, heat_number, total_heats, nomor_lomba, gender, kelompok_umur, lanes_data").eq("event_id",f).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(d)throw d;E=r||[],t&&G(),A(k||"ALL"),n.then(c=>{c&&(u=c,A(k||"ALL"))})}catch(n){console.error("Gagal memuat data Live Result:",n)}finally{e&&setTimeout(()=>e.classList.remove("spin-anim"),400)}}function G(){const t=document.getElementById("selectEvent");if(!t)return;t.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>',[...new Map(E.map(n=>[n.event_number,n])).values()].forEach(n=>{const r=`Event #${n.event_number}: ${n.nomor_lomba} - ${n.gender} - ${n.kelompok_umur}`;t.innerHTML+=`<option value="${n.event_number}">${l(r)}</option>`}),t.value=k||"ALL",t.onchange=n=>{k=n.target.value||"ALL",A(k)}}function A(t){const e=document.getElementById("resultContainer");if(!e)return;let n=[];if(!t||t==="ALL"?n=E:n=E.filter(o=>String(o.event_number)===String(t)),n.length===0){e.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}const r=new Map;n.forEach(o=>{const p=`${o.event_number}__${o.nomor_lomba}__${o.gender}__${o.kelompok_umur}`;r.has(p)||r.set(p,{event_number:o.event_number,nomor_lomba:o.nomor_lomba,gender:o.gender,kelompok_umur:o.kelompok_umur,heats:[]}),r.get(p).heats.push(o)});const d=Array.from(r.values());let c="";d.forEach(o=>{let p="";o.heats.forEach(s=>{let a=`
                <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                    <div class="w-8 text-center">LN</div>
                    <div class="flex-1 pl-2">ATLET & KLUB</div>
                    <div class="w-20 text-right pr-1">WAKTU</div>
                </div>
            `;const v=(Array.isArray(s.lanes_data)?s.lanes_data:[]).filter(K);v.forEach(m=>{let _=m.waktu_tempuh||"NT",S="text-slate-400";_!=="NT"&&_!=="DQ"?S="text-emerald-600":_==="DQ"&&(S="text-red-500");let i=m.klub||"Individu";if(u)if(m.id_pendaftaran&&u.clubById.has(String(m.id_pendaftaran)))i=u.clubById.get(String(m.id_pendaftaran))||i;else if(m.f1_id&&u.clubByF1.has(String(m.f1_id).trim().toLowerCase()))i=u.clubByF1.get(String(m.f1_id).trim().toLowerCase())||i;else{const x=String(m.nama).trim().toLowerCase();u.clubByName.has(x)&&(i=u.clubByName.get(x)||i)}a+=`
                <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                    <div class="w-8 flex justify-center shrink-0">
                        <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${m.lane}</div>
                    </div>
                    <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                        <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${l(m.nama)}</p>
                        <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${l(i)}</p>
                    </div>
                    <div class="w-20 shrink-0 text-right pr-1">
                        <span class="font-mono text-xs font-black tracking-wider ${S}">
                            ${l(_)}
                        </span>
                    </div>
                </div>`}),v.length===0&&(a+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>');const w=O(s);p+=`
            <div class="heat-card-perf bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                ${w}
                <div class="pl-2 mb-2.5 flex items-center justify-between">
                    <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${s.heat_number}</span>
                    <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${s.total_heats} Seri</span>
                </div>
                <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                    ${a}
                </div>
            </div>`}),c+=`
        <section class="space-y-3">
            <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                <div>
                    <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${o.event_number}</span>
                    <h2 class="text-sm md:text-base font-black uppercase leading-snug">${l(o.nomor_lomba)} - ${l(o.gender)}</h2>
                    <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${l(o.kelompok_umur)}</p>
                </div>
                <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                    ${o.heats.length} Seri
                </span>
            </div>

            <div class="space-y-3">
                ${p}
            </div>
        </section>
        `}),e.innerHTML=c}function z(){const t=document.getElementById("countdownText"),e=document.getElementById("refreshProgressBar");setInterval(()=>{L--,t&&(t.innerText=`${L}s`);const n=L/T*100;e&&(e.style.width=`${n}%`),L<=0&&N()},1e3)}var H;(H=document.getElementById("btnRefresh"))==null||H.addEventListener("click",()=>{N()});function N(){C(!1),L=T;const t=document.getElementById("countdownText"),e=document.getElementById("refreshProgressBar");t&&(t.innerText=`${L}s`),e&&(e.style.width="100%")}
