import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as h}from"./supabase-e9059105.js";let p=null,E=[],S="ALL",w=[],d=null,B=30,_=B;function i(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function U(e){if(!e||!e.nama)return!1;if(!d)return!0;if(d.hasIds&&e.id_pendaftaran)return d.ids.has(String(e.id_pendaftaran));if(e.f1_id&&d.f1Ids.has(String(e.f1_id).trim().toLowerCase()))return!0;const n=String(e.nama).trim().toLowerCase();return d.names.has(n)}async function D(e){let n=[];try{const{data:s,error:l}=await h.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",e);!l&&Array.isArray(s)&&s.length>0&&(n=s.filter(o=>String(o.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)try{const{data:s,error:l}=await h.rpc("get_public_event_contingents",{p_event_id:String(e)});!l&&Array.isArray(s)&&s.length>0&&(n=s.filter(o=>String(o.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)return null;const t=new Set,r=new Set,a=new Set,v=new Map,b=new Map,c=new Map;return n.forEach(s=>{if(s.id){const l=String(s.id);t.add(l),v.set(l,s.klub_asal||"")}if(s.f1_id){const l=String(s.f1_id).trim().toLowerCase();r.add(l),b.set(l,s.klub_asal||"")}if(s.nama_peserta){const l=String(s.nama_peserta).trim().toLowerCase();a.add(l),c.set(l,s.klub_asal||"")}}),{hasIds:t.size>0,ids:t,f1Ids:r,names:a,clubById:v,clubByF1:b,clubByName:c}}async function K(e){if(!e||e.length===0||!p)return;const n=`f1_visited_event_${p}`,t=!localStorage.getItem(n);t&&localStorage.setItem(n,"true");try{const r=e.map(a=>h.rpc("increment_impression",{p_sponsor_id:a,p_event_id:parseInt(p),p_is_new_device:t}));await Promise.all(r),console.log("Analytics: Impressions berhasil dicatat.")}catch(r){console.error("Gagal mencatat impression:",r)}}window.trackSponsorClick=async function(e,n){if(!(!p||!e))try{h.rpc("increment_click",{p_sponsor_id:e,p_event_id:parseInt(p)}).then(({error:t})=>{t&&console.error("Gagal mencatat klik:",t)}),n&&n!=="#"&&window.open(n,"_blank")}catch(t){console.error("Error tracker klik:",t)}};document.addEventListener("DOMContentLoaded",async()=>{if(p=new URLSearchParams(window.location.search).get("id"),!p)return alert("Halaman tidak valid. ID Event tidak ditemukan!");await Promise.all([N(),P(),C(!0)]),W()});async function N(){try{const{data:e}=await h.from("events").select("event_name, config").eq("id",p).single();if(e){document.getElementById("headerEventName").innerText=e.event_name;const n=e.config||{},t=n.kop_surat||n.header_image||n.banner;if(t){const r=document.getElementById("eventBannerWrapper"),a=document.getElementById("eventBannerImg");r&&a&&(a.src=t,r.classList.remove("hidden"))}}}catch(e){console.error(e)}}async function P(){const e=document.getElementById("partnerWrapper");if(e)try{const{data:n,error:t}=await h.from("event_sponsors").select("sponsor_ids").eq("event_id",p).single();if(t||!n||!n.sponsor_ids||n.sponsor_ids.length===0)return;const{data:r,error:a}=await h.from("master_sponsors").select("*").in("id",n.sponsor_ids);if(a||!r||r.length===0)return;w=r,K(r.map(c=>c.id));let v=`
            <div class="w-full mb-6 bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-slate-200 text-center">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">This event supported by:</span>
                <div class="flex items-center justify-center gap-4 md:gap-6 flex-wrap w-full">
        `;const b=r.length===1?"160px":r.length===2?"120px":"90px";r.forEach(c=>{const s=c.logo_url||"/images/logo.png",l=c.link_url||"#",o=l&&l!=="#",u=o?`${c.sponsor_name} - Kunjungi Website`:c.sponsor_name;v+=`
                <a href="${i(l)}"
                   ${o?'target="_blank" rel="noopener noreferrer"':""}
                   onclick="event.preventDefault(); trackSponsorClick(${c.id}, '${i(l)}')" 
                   title="${i(u)}"
                   aria-label="${i(u)}"
                   class="sponsor-cta-box relative group bg-white p-2.5 rounded-xl border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 outline-none focus:outline-none" 
                   style="aspect-ratio: 16/9; width: ${b}; max-width: 100%;">
                    ${o?'<span class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-blue-600 text-white text-[9px] font-black flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors">↗</span>':""}
                    <img src="${i(s)}" 
                         alt="${i(c.sponsor_name)} - Official Sponsor" 
                         class="w-full h-full object-contain pointer-events-none"
                         loading="lazy"
                         onerror="this.onerror=null; this.parentElement.innerHTML='<span class='text-[10px] font-black text-slate-500 text-center uppercase'>${i(c.sponsor_name)}</span>';">
                </a>
            `}),v+=`
                </div>
            </div>
        `,e.innerHTML=v}catch(n){console.error("Gagal menarik data sponsor:",n)}}async function C(e=!1){const n=document.getElementById("iconRefresh");n&&n.classList.add("spin-anim");try{const[t,r]=await Promise.all([h.from("event_heats").select("*").eq("event_id",p).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0}),D(p)]);if(t.error)throw t.error;E=t.data||[],d=r,e&&j(),H(S||"ALL")}catch(t){console.error("Gagal memuat data Live Result:",t)}finally{n&&setTimeout(()=>n.classList.remove("spin-anim"),500)}}function j(){const e=document.getElementById("selectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>',[...new Map(E.map(t=>[t.event_number,t])).values()].forEach(t=>{const r=`Event #${t.event_number}: ${t.nomor_lomba} - ${t.gender} - ${t.kelompok_umur}`;e.innerHTML+=`<option value="${t.event_number}">${i(r)}</option>`}),e.value=S||"ALL",e.onchange=t=>{S=t.target.value||"ALL",H(S)}}function H(e){const n=document.getElementById("resultContainer");if(!e){n.innerHTML=`
        <div class="text-center py-10 opacity-50">
            <div class="text-4xl mb-3">🏊‍♂️</div>
            <h3 class="text-sm font-bold text-slate-600">Pilih lomba di atas untuk melihat hasil Heat.</h3>
        </div>`;return}let t=[];e==="ALL"?t=E:t=E.filter(a=>String(a.event_number)===String(e));let r="";t.forEach((a,v)=>{let b=`
            <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                <div class="w-8 text-center">LN</div>
                <div class="flex-1 pl-2">ATLET & KLUB</div>
                <div class="w-20 text-right pr-1">WAKTU</div>
            </div>
        `;const s=(Array.isArray(a.lanes_data)?a.lanes_data:[]).filter(U);s.forEach(o=>{let u=o.waktu_tempuh||"NT",f="text-slate-400";u!=="NT"&&u!=="DQ"?f="text-emerald-600":u==="DQ"&&(f="text-red-500");let g=o.klub||"Individu";if(d)if(o.id_pendaftaran&&d.clubById.has(String(o.id_pendaftaran)))g=d.clubById.get(String(o.id_pendaftaran))||g;else if(o.f1_id&&d.clubByF1.has(String(o.f1_id).trim().toLowerCase()))g=d.clubByF1.get(String(o.f1_id).trim().toLowerCase())||g;else{const y=String(o.nama).trim().toLowerCase();d.clubByName.has(y)&&(g=d.clubByName.get(y)||g)}b+=`
            <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                <div class="w-8 flex justify-center shrink-0">
                    <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${o.lane}</div>
                </div>
                <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                    <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${i(o.nama)}</p>
                    <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${i(g)}</p>
                </div>
                <div class="w-20 shrink-0 text-right pr-1">
                    <span class="font-mono text-xs font-black tracking-wider ${f}">
                        ${i(u)}
                    </span>
                </div>
            </div>`}),s.length===0&&(b+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>');let l="";if(w.length>0){const o=String(a.gender||"").toUpperCase(),u=String(a.kelompok_umur||"").toUpperCase();let f=w.filter(m=>{let I=!1,L=!1;return!m.target_gender||m.target_gender==="ALL"?I=!0:I=o.includes(m.target_gender.toUpperCase()),!m.target_umur||m.target_umur==="ALL"?L=!0:m.target_umur==="KIDS"?L=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(A=>u.includes(A)):m.target_umur==="ADULT"&&(L=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(A=>u.includes(A))),I&&L});f.length===0&&(f=w.filter(m=>(!m.target_gender||m.target_gender==="ALL")&&(!m.target_umur||m.target_umur==="ALL"))),f.length===0&&(f=w);const g=parseInt(a.event_number)||1,y=Math.abs(g-1)%f.length,x=f[y];x.logo_url;const k=x.link_url||"#",$=k&&k!=="#",T=$?`${x.sponsor_name} - Kunjungi Website`:x.sponsor_name;l=`
                <a href="${i(k)}"
                   ${$?'target="_blank" rel="noopener noreferrer"':""}
                   onclick="event.preventDefault(); trackSponsorClick(${x.id}, '${i(k)}')"
                   title="${i(T)}"
                   aria-label="${i(T)}"
                   class="w-full outline-none focus:outline-none cursor-pointer flex items-center justify-between bg-slate-50 hover:bg-blue-50/70 transition-colors border-b border-slate-200 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">
                    <div class="flex flex-col md:flex-row md:items-center gap-0.5 md:gap-2 flex-1 min-w-0 pr-4 text-left">
                        <span class="text-[9px] md:text-[10px] font-black text-slate-400 group-hover:text-blue-600 uppercase tracking-widest transition-colors shrink-0">
                            Supported By:
                        </span>
                        <span class="text-xs md:text-sm font-bold text-slate-700 group-hover:text-blue-800 truncate transition-colors leading-tight">
                            ${i(x.sponsor_name)}
                        </span>
                        ${$?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-1.5 py-0.5 rounded w-fit mt-0.5 md:mt-0">Visit ↗</span>':""}
                    </div>
                    <div class="sponsor-cta-box relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0" 
                         style="aspect-ratio: 16/9; width: 72px;">
                        <img src="${i(logo)}" 
                             alt="${i(x.sponsor_name)} - Official Sponsor" 
                             class="w-full h-full object-contain pointer-events-none" 
                             loading="lazy" 
                             onerror="this.onerror=null; this.parentElement.innerHTML='<span class='text-[8px] font-bold text-slate-500 text-center leading-tight uppercase'>${i(x.sponsor_name)}</span>';">
                    </div>
                </a>
            `}r+=`
        <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 mb-4 overflow-hidden relative">
            <div class="absolute left-0 top-0 bottom-0 w-1 bg-slate-300 z-10"></div>
            ${l}
            <div class="pl-2 mb-3">
                <h3 class="text-xs font-black text-slate-800 uppercase leading-tight">Event #${a.event_number}: ${i(a.nomor_lomba)} - ${i(a.gender)}</h3>
                <p class="text-[9px] text-slate-400 font-bold mt-0.5 uppercase tracking-wider">SERI/HEAT ${a.heat_number} <span class="text-slate-300 mx-1">|</span> Dari ${a.total_heats}</p>
            </div>
            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                ${b}
            </div>
        </div>`}),n.innerHTML=r||`
        <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
            <div class="text-3xl mb-2">🏊‍♂️</div>
            <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
        </div>`}function W(){const e=document.getElementById("countdownText"),n=document.getElementById("refreshProgressBar");setInterval(()=>{_--,e.innerText=`${_}s`;const t=_/B*100;n.style.width=`${t}%`,_<=0&&R()},1e3)}document.getElementById("btnRefresh").addEventListener("click",()=>{R()});function R(){C(!1),_=B,document.getElementById("countdownText").innerText=`${_}s`,document.getElementById("refreshProgressBar").style.width="100%"}
