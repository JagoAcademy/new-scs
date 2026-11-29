import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as v}from"./supabase-e9059105.js";let u=null,E=[],y=null,w=[],c=null,$=30,_=$;function l(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function R(e){if(!e||!e.nama)return!1;if(!c)return!0;if(c.hasIds&&e.id_pendaftaran)return c.ids.has(String(e.id_pendaftaran));if(e.f1_id&&c.f1Ids.has(String(e.f1_id).trim().toLowerCase()))return!0;const n=String(e.nama).trim().toLowerCase();return c.names.has(n)}async function M(e){let n=[];try{const{data:s,error:o}=await v.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, status_pembayaran").eq("event_id",e);!o&&Array.isArray(s)&&s.length>0&&(n=s.filter(i=>String(i.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)try{const{data:s,error:o}=await v.rpc("get_public_event_contingents",{p_event_id:String(e)});!o&&Array.isArray(s)&&s.length>0&&(n=s.filter(i=>String(i.status_pembayaran||"").toLowerCase()==="lunas"))}catch{}if(n.length===0)return null;const t=new Set,r=new Set,a=new Set,h=new Map,b=new Map,d=new Map;return n.forEach(s=>{if(s.id){const o=String(s.id);t.add(o),h.set(o,s.klub_asal||"")}if(s.f1_id){const o=String(s.f1_id).trim().toLowerCase();r.add(o),b.set(o,s.klub_asal||"")}if(s.nama_peserta){const o=String(s.nama_peserta).trim().toLowerCase();a.add(o),d.set(o,s.klub_asal||"")}}),{hasIds:t.size>0,ids:t,f1Ids:r,names:a,clubById:h,clubByF1:b,clubByName:d}}async function U(e){if(!e||e.length===0||!u)return;const n=`f1_visited_event_${u}`,t=!localStorage.getItem(n);t&&localStorage.setItem(n,"true");try{const r=e.map(a=>v.rpc("increment_impression",{p_sponsor_id:a,p_event_id:parseInt(u),p_is_new_device:t}));await Promise.all(r),console.log("Analytics: Impressions berhasil dicatat.")}catch(r){console.error("Gagal mencatat impression:",r)}}window.trackSponsorClick=async function(e,n){if(!(!u||!e))try{v.rpc("increment_click",{p_sponsor_id:e,p_event_id:parseInt(u)}).then(({error:t})=>{t&&console.error("Gagal mencatat klik:",t)}),n&&n!=="#"&&window.open(n,"_blank")}catch(t){console.error("Error tracker klik:",t)}};document.addEventListener("DOMContentLoaded",async()=>{if(u=new URLSearchParams(window.location.search).get("id"),!u)return alert("Halaman tidak valid. ID Event tidak ditemukan!");await N(),await D(),await B(!0),P()});async function N(){try{const{data:e}=await v.from("events").select("event_name, config").eq("id",u).single();if(e){document.getElementById("headerEventName").innerText=e.event_name;const n=e.config||{},t=n.kop_surat||n.header_image||n.banner;if(t){const r=document.getElementById("eventBannerWrapper"),a=document.getElementById("eventBannerImg");r&&a&&(a.src=t,r.classList.remove("hidden"))}}}catch(e){console.error(e)}}async function D(){const e=document.getElementById("partnerWrapper");if(e)try{const{data:n,error:t}=await v.from("event_sponsors").select("sponsor_ids").eq("event_id",u).single();if(t||!n||!n.sponsor_ids||n.sponsor_ids.length===0)return;const{data:r,error:a}=await v.from("master_sponsors").select("*").in("id",n.sponsor_ids);if(a||!r||r.length===0)return;w=r,U(r.map(d=>d.id));let h=`
            <div class="w-full mb-6 bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-slate-200 text-center">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">This event supported by:</span>
                <div class="flex items-center justify-center gap-4 md:gap-6 flex-wrap w-full">
        `;const b=r.length===1?"160px":r.length===2?"120px":"90px";r.forEach(d=>{const s=d.logo_url||"/images/logo.png",o=d.link_url||"#";h+=`
                <button onclick="trackSponsorClick(${d.id}, '${l(o)}')" 
                   class="bg-white p-2 rounded-xl border border-slate-100 shadow-sm flex items-center justify-center shrink-0 transition-transform hover:scale-105 cursor-pointer outline-none focus:outline-none" 
                   style="aspect-ratio: 16/9; width: ${b}; max-width: 100%;">
                    <img src="${l(s)}" 
                         alt="${l(d.sponsor_name)}" 
                         title="${l(d.sponsor_name)}" 
                         class="w-full h-full object-contain pointer-events-none"
                         loading="lazy"
                         onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[10px] font-black text-slate-400 text-center uppercase\\'>${l(d.sponsor_name)}</span>';">
                </button>
            `}),h+=`
                </div>
            </div>
        `,e.innerHTML=h}catch(n){console.error("Gagal menarik data sponsor:",n)}}async function B(e=!1){const n=document.getElementById("iconRefresh");n.classList.add("spin-anim");try{const[t,r]=await Promise.all([v.from("event_heats").select("*").eq("event_id",u).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0}),M(u)]);if(t.error)throw t.error;E=t.data||[],c=r,e?K():y&&I(y)}catch(t){console.error("Gagal memuat data Live Result:",t)}finally{setTimeout(()=>n.classList.remove("spin-anim"),500)}}function K(){const e=document.getElementById("selectEvent");e.innerHTML='<option value="">-- Pilih Nomor Lomba --</option>',[...new Map(E.map(t=>[t.event_number,t])).values()].forEach(t=>{const r=`Event #${t.event_number}: ${t.nomor_lomba} - ${t.gender} - ${t.kelompok_umur}`;e.innerHTML+=`<option value="${t.event_number}">${l(r)}</option>`}),e.addEventListener("change",t=>{y=t.target.value,I(y)}),document.getElementById("btnShowAll").addEventListener("click",()=>{e.value="",y="ALL",I("ALL")})}function I(e){const n=document.getElementById("resultContainer");if(!e){n.innerHTML=`
        <div class="text-center py-10 opacity-50">
            <div class="text-4xl mb-3">🏊‍♂️</div>
            <h3 class="text-sm font-bold text-slate-600">Pilih lomba di atas untuk melihat hasil Heat.</h3>
        </div>`;return}let t=[];e==="ALL"?t=E:t=E.filter(a=>String(a.event_number)===String(e));let r="";t.forEach((a,h)=>{let b=`
            <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                <div class="w-8 text-center">LN</div>
                <div class="flex-1 pl-2">ATLET & KLUB</div>
                <div class="w-20 text-right pr-1">WAKTU</div>
            </div>
        `;const s=(Array.isArray(a.lanes_data)?a.lanes_data:[]).filter(R);s.forEach(i=>{let x=i.waktu_tempuh||"NT",p="text-slate-400";x!=="NT"&&x!=="DQ"?p="text-emerald-600":x==="DQ"&&(p="text-red-500");let f=i.klub||"Individu";if(c)if(i.id_pendaftaran&&c.clubById.has(String(i.id_pendaftaran)))f=c.clubById.get(String(i.id_pendaftaran))||f;else if(i.f1_id&&c.clubByF1.has(String(i.f1_id).trim().toLowerCase()))f=c.clubByF1.get(String(i.f1_id).trim().toLowerCase())||f;else{const g=String(i.nama).trim().toLowerCase();c.clubByName.has(g)&&(f=c.clubByName.get(g)||f)}b+=`
            <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                <div class="w-8 flex justify-center shrink-0">
                    <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${i.lane}</div>
                </div>
                <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                    <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${l(i.nama)}</p>
                    <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${l(f)}</p>
                </div>
                <div class="w-20 shrink-0 text-right pr-1">
                    <span class="font-mono text-xs font-black tracking-wider ${p}">
                        ${l(x)}
                    </span>
                </div>
            </div>`}),s.length===0&&(b+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>');let o="";if(w.length>0){const i=String(a.gender||"").toUpperCase(),x=String(a.kelompok_umur||"").toUpperCase();let p=w.filter(m=>{let L=!1,k=!1;return!m.target_gender||m.target_gender==="ALL"?L=!0:L=i.includes(m.target_gender.toUpperCase()),!m.target_umur||m.target_umur==="ALL"?k=!0:m.target_umur==="KIDS"?k=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(S=>x.includes(S)):m.target_umur==="ADULT"&&(k=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(S=>x.includes(S))),L&&k});p.length===0&&(p=w.filter(m=>(!m.target_gender||m.target_gender==="ALL")&&(!m.target_umur||m.target_umur==="ALL"))),p.length===0&&(p=w);const f=h%p.length,g=p[f],T=g.logo_url||"/images/logo.png",C=g.link_url||"#";o=`
                <button onclick="trackSponsorClick(${g.id}, '${l(C)}')" class="w-full outline-none focus:outline-none cursor-pointer flex items-center justify-between bg-slate-50 hover:bg-amber-50/80 transition-colors border-b border-slate-200 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">
                    <div class="flex flex-col md:flex-row md:items-center gap-0.5 md:gap-2 flex-1 min-w-0 pr-4 text-left">
                        <span class="text-[9px] md:text-[10px] font-black text-slate-400 group-hover:text-amber-500 uppercase tracking-widest transition-colors shrink-0">
                            Supported By:
                        </span>
                        <span class="text-xs md:text-sm font-bold text-slate-700 group-hover:text-amber-700 truncate transition-colors leading-tight">
                            ${l(g.sponsor_name)}
                        </span>
                    </div>
                    <div class="bg-white p-1.5 rounded-lg border border-slate-200 shadow-sm flex items-center justify-center shrink-0 transition-transform group-hover:scale-105" 
                         style="aspect-ratio: 16/9; width: 72px;">
                        <img src="${l(T)}" 
                             alt="${l(g.sponsor_name)}" 
                             class="w-full h-full object-contain pointer-events-none" 
                             loading="lazy" 
                             onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-[8px] font-bold text-slate-400 text-center leading-tight uppercase\\'>${l(g.sponsor_name)}</span>';">
                    </div>
                </button>
            `}r+=`
        <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 mb-4 overflow-hidden relative">
            <div class="absolute left-0 top-0 bottom-0 w-1 bg-slate-300 z-10"></div>
            ${o}
            <div class="pl-2 mb-3">
                <h3 class="text-xs font-black text-slate-800 uppercase leading-tight">Event #${a.event_number}: ${l(a.nomor_lomba)} - ${l(a.gender)}</h3>
                <p class="text-[9px] text-slate-400 font-bold mt-0.5 uppercase tracking-wider">SERI/HEAT ${a.heat_number} <span class="text-slate-300 mx-1">|</span> Dari ${a.total_heats}</p>
            </div>
            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                ${b}
            </div>
        </div>`}),n.innerHTML=r}function P(){const e=document.getElementById("countdownText"),n=document.getElementById("refreshProgressBar");setInterval(()=>{_--,e.innerText=`${_}s`;const t=_/$*100;n.style.width=`${t}%`,_<=0&&A()},1e3)}document.getElementById("btnRefresh").addEventListener("click",()=>{A()});function A(){B(!1),_=$,document.getElementById("countdownText").innerText=`${_}s`,document.getElementById("refreshProgressBar").style.width="100%"}
