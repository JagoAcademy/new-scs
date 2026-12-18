import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-d7f51e06.js";let N=[],A=null,v=null,K=[],H=[],C=[],T="",I=!1,M=new Map,U=new Map,P=!1;const l=t=>document.getElementById(t);function m(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function B(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function L(t,e="info"){const n=l("hbAlertBox");n&&(n.textContent=t,n.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?n.className+="bg-red-50 border-red-200 text-red-800":e==="success"?n.className+="bg-emerald-50 border-emerald-200 text-emerald-800":n.className+="bg-blue-50 border-blue-200 text-blue-800",n.classList.remove("hidden"),setTimeout(()=>n.classList.add("hidden"),5e3))}async function G(){const t=new URLSearchParams(window.location.search),e=t.get("id")||t.get("event")||t.get("event_id");if(e)return e;const n=window.location.hostname.toLowerCase();if(n.endsWith(".f1swimming.com")){const a=n.replace(".f1swimming.com","");if(a&&a!=="www"){const{data:r}=await y.from("events").select("id").eq("subdomain",a).maybeSingle();if(r!=null&&r.id)return r.id}}return null}async function O(t,e){var r;const n=((r=e==null?void 0:e.user)==null?void 0:r.id)||null;if(!n||!t)return!1;if([t.user_id,t.creator_id,t.owner_id,t.created_by].filter(Boolean).map(c=>String(c)).includes(String(n)))return!0;try{const{data:c}=await y.from("event_collaborators").select("id").eq("event_id",t.id).eq("user_id",n).maybeSingle();if(c)return!0}catch{}return!1}async function W(t){if(!t||t.startsWith("data:"))return t||"";try{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error("HTTP "+e.status);const n=await e.blob();return await new Promise((r,c)=>{const f=new FileReader;f.onloadend=()=>r(String(f.result||"")),f.onerror=c,f.readAsDataURL(n)})||t}catch{return t}}function j(t,e=[]){const n=new Map;if(!Array.isArray(t)||t.length===0)return n;const a=[...t].sort((o,u)=>{const x=Number(o.event_number||0)-Number(u.event_number||0);return x!==0?x:Number(o.heat_number||0)-Number(u.heat_number||0)}),r=248,f=Array.isArray(e)&&e.some(o=>o._tier==="main"||o._tier==="platinum")?23:12;let g=2,b=18,p="",s=!1;return a.forEach(o=>{const u=o.sesi||"Sesi Pagi",x=Array.isArray(o.lanes_data)?o.lanes_data:[],k=17+Math.max(x.length,3)*7.2;u!==p&&(s&&b+f+k>r&&(g+=1,b=18,s=!1),b+=f,s=!0,p=u),s&&b+k>r?(g+=1,b=18+k):b+=k,s=!0;const $=Number(o.event_number);n.has($)||n.set($,g)}),n}function R(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.kelompok_umur||"").trim().toUpperCase(),r=String(t.gender||"").trim().toUpperCase();return`NAME:${n}|${a}|${r}`}document.addEventListener("DOMContentLoaded",async()=>{const t=l("btnToggleTmPanel");if(t&&t.classList.add("hidden"),A=await G(),!A){l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent="ID Event Tidak Ditemukan"),L("Gunakan tautan resmi dari panitia (?id=...).","error");return}t&&(t.onclick=()=>{if(!P)return;const c=l("panelAdminTm");c&&c.classList.toggle("hidden")});const e=l("btnCloseTmPanel");e&&(e.onclick=()=>{var c;return(c=l("panelAdminTm"))==null?void 0:c.classList.add("hidden")});const n=l("btnPrintHandbook");n&&(n.onclick=()=>{if(!T){L("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}const c=C.find(f=>f.key===T);c&&(document.title=`Handbook ${c.name} | F1Swimming`),window.print()});const a=l("toggleHideSponsor");a&&(I=a.checked,a.addEventListener("change",()=>{I=a.checked,T&&E(T)}));const r=l("formSaveTm");r&&r.addEventListener("submit",X),await z()});async function z(){var t,e,n;try{const[a,r,c,f,g]=await Promise.all([y.from("events").select("*").eq("id",A).single(),y.from("event_registrations").select("*").eq("event_id",A).eq("status_pembayaran","Lunas"),y.from("event_heats").select("*").eq("event_id",A).order("event_number",{ascending:!0}),y.from("clubs").select("*"),y.auth.getSession()]);if(a.error||!a.data)throw new Error("Data event tidak ditemukan.");v=a.data,K=Array.isArray(r.data)?r.data:[],H=Array.isArray(c.data)?c.data:[],U=j(H);try{const{data:o}=await y.from("event_sponsors").select("*").eq("event_id",A).maybeSingle();if(o&&Array.isArray(o.sponsor_ids)&&o.sponsor_ids.length>0){const{data:u}=await y.from("master_sponsors").select("*").in("id",o.sponsor_ids),x={...((t=v.config)==null?void 0:t.sponsor_tiers)||{},...(o==null?void 0:o.sponsor_tiers)||{}},h={main:1,platinum:2,gold:3,silver:4,bronze:5};N=(u||[]).map(k=>({...k,_tier:String(x[String(k.id)]||"silver").toLowerCase()})).sort((k,$)=>(h[k._tier]??4)-(h[$._tier]??4)),U=j(H,N)}}catch{}M.clear(),!f.error&&Array.isArray(f.data)&&f.data.forEach(o=>{const u=String(o.club_name||o.nama_klub||o.name||"").trim(),x=String(o.logo_url||o.logo||o.club_logo||o.image_url||o.avatar_url||"").trim();u&&x&&(M.set(u.toUpperCase(),x),M.set(B(u),x))}),P=await O(v,((e=g==null?void 0:g.data)==null?void 0:e.session)||null);const b=l("btnToggleTmPanel"),p=l("panelAdminTm");P?(b&&b.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&p&&p.classList.remove("hidden")):(b&&b.classList.add("hidden"),p&&p.classList.add("hidden")),l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent=v.event_name||"EVENT RENANG");const s=((n=v.config)==null?void 0:n.tm_data)||{};if(l("inpTmDate")&&(l("inpTmDate").value=s.tm_date||""),l("inpTmWarmup")&&(l("inpTmWarmup").value=s.tm_warmup||""),l("inpTmNotes")&&(l("inpTmNotes").value=s.tm_notes||""),l("inpTmLink")&&(l("inpTmLink").value=s.tm_link||""),s.tm_file_url&&l("lblCurrentTmFile")){const o=l("lblCurrentTmFile");o.textContent=`✓ File terlampir: ${s.tm_file_name||"Materi_TM"}`,o.classList.remove("hidden")}V()}catch(a){L("Gagal memuat data handbook: "+a.message,"error")}}function V(){const t=new Map;K.forEach(a=>{const r=(a.klub_asal||"INDIVIDU").trim(),c=r.toUpperCase(),f=B(r);if(!t.has(c)){const b=M.get(c)||M.get(f)||a.logo_klub||a.club_logo||"";t.set(c,{key:c,name:r,logoUrl:b,rows:[]})}const g=t.get(c);g.logoUrl||(g.logoUrl=M.get(c)||M.get(f)||a.logo_klub||a.club_logo||""),g.rows.push(a)}),C=Array.from(t.values()).sort((a,r)=>a.name.localeCompare(r.name,"id")),l("hbBadgeTotalClubs")&&(l("hbBadgeTotalClubs").textContent=`${C.length} Klub Terdaftar`);const e=l("selectHandbookClub");if(!e)return;if(C.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const n=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+C.map(a=>{const r=new Set(a.rows.map(R)).size;return`<option value="${m(a.key)}">${m(a.name)} (${r} Atlet)</option>`}).join(""),e.onchange=()=>{T=e.value,T&&E(T)},n){const a=C.find(r=>r.key===n.trim().toUpperCase());a&&(e.value=a.key,T=a.key,E(a.key))}}function J(t,e,n,a,r){const c=String(e||"").trim().toUpperCase(),f=String(n||"").trim().toUpperCase(),g=String(a||"").trim().toUpperCase(),b=String(r||"").trim().toUpperCase();for(const s of H){if(String(s.nomor_lomba||"").trim().toUpperCase()!==f||String(s.kelompok_umur||"").trim().toUpperCase()!==g||String(s.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const x=(Array.isArray(s.lanes_data)?s.lanes_data:[]).find(h=>h&&h.nama&&String(h.nama).trim().toUpperCase()===c);if(x){const h=Number(s.event_number);return{eventNumber:h,sesi:s.sesi||"Sesi Pagi",heatNumber:s.heat_number,totalHeats:s.total_heats,lane:x.lane,pageNumber:U.get(h)||"-"}}}const p=H.find(s=>String(s.nomor_lomba||"").trim().toUpperCase()===f&&String(s.kelompok_umur||"").trim().toUpperCase()===g&&String(s.gender||"").trim().toUpperCase()===b);if(p){const s=Number(p.event_number);return{eventNumber:s,sesi:p.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:p.total_heats||"-",lane:"-",pageNumber:U.get(s)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function E(t){const e=C.find(i=>i.key===t),n=l("handbookPrintArea");if(!e||!n)return;document.title=`Handbook ${e.name} | F1Swimming`;const a=v.config||{},r=v.start_date||v.event_date||"";let c=r||"Jadwal Event";if(r){const i=new Date(r);isNaN(i.getTime())||(c=i.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const f=[a.nama_kolam,v.kota,v.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",g=new Map;let b=0;e.rows.forEach(i=>{const _=R(i);g.has(_)||g.set(_,{nama:i.nama_peserta||"ATLET",f1_id:i.f1_id||"-",ku:i.kelompok_umur||"-",gender:i.gender||"-",events:[]});const w=g.get(_);(Array.isArray(i.nomor_lomba)?i.nomor_lomba:[]).forEach(S=>{const D=typeof S=="object"&&S!==null?S.gaya:S,F=typeof S=="object"&&S!==null&&S.seed_time||"NT";if(!D)return;b+=1;const q=J(e.key,i.nama_peserta,D,i.kelompok_umur,i.gender);w.events.push({nomor:D,seed_time:F,...q})})});const p=Array.from(g.values()).sort((i,_)=>i.nama.localeCompare(_.nama,"id"));p.forEach(i=>{i.events.sort((_,w)=>Number(_.eventNumber||9999)-Number(w.eventNumber||9999))}),l("hbStatusInfo")&&(l("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${p.length} Atlet • ${b} Nomor Lomba.`);const s=e.logoUrl||"",o=s?`<img src="${m(s)}" alt="${m(e.name)}" onerror="this.style.display='none'" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"";s&&!s.startsWith("data:")&&W(s).then(i=>{i&&i!==s&&e.logoUrl===s&&(e.logoUrl=i,T===e.key&&E(e.key))});const u=a.tm_data||{},x=String(u.tm_notes||"").split(`
`).map(i=>i.trim()).filter(Boolean),h=x.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${x.map(i=>`<li>${m(i.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,k=u.tm_link||u.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${u.tm_link?`<a href="${m(u.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${m(u.tm_link)}</a>`:""}
                ${u.tm_file_url?`<a href="${m(u.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${m(u.tm_file_name||"File")})</a>`:""}
               </div>`:"",$=p.map((i,_)=>{const w=i.events.map(d=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${d.eventNumber!=="-"?`#${d.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${m(d.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${m(d.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${d.heatNumber!=="-"?`Seri ${d.heatNumber}/${d.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${d.lane!=="-"?`Lint. ${d.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${m(d.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${d.pageNumber!=="-"?`Hal. ${d.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${_+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${m(i.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${m(i.ku)} • ${m(i.gender)} • ID: ${m(i.f1_id)}</span>
                </div>
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-100 text-[9px] font-black uppercase text-slate-600 border-b border-slate-300">
                            <th class="py-1.5 px-2 text-center w-14">Event</th>
                            <th class="py-1.5 px-2 w-24">Sesi</th>
                            <th class="py-1.5 px-2">Nomor Perlombaan</th>
                            <th class="py-1.5 px-2 text-center w-20">Seri</th>
                            <th class="py-1.5 px-2 text-center w-16">Lintasan</th>
                            <th class="py-1.5 px-2 text-center w-16">Seed</th>
                            <th class="py-1.5 px-2 text-center w-20 bg-amber-100 text-amber-950">Buku Acara</th>
                        </tr>
                    </thead>
                    <tbody>${w}</tbody>
                </table>
            </div>`}).join("");n.innerHTML=`
        <!-- HALAMAN 1: COVER EVENT HANDBOOK KLUB -->
        <div class="a4-sheet hb-cover">
            <div class="w-full flex justify-between items-center text-[10px] font-mono font-bold text-slate-400">
                <span>F1SWIMMING.COM</span>
                <span>OFFICIAL TEAM HANDBOOK</span>
            </div>

            <div class="space-y-6 my-auto">
                <div>
                    <span class="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-widest mb-3">
                        Dokumen Resmi Kontingen
                    </span>
                    <h1 class="text-3xl font-black text-slate-900 uppercase tracking-tight leading-tight">
                        ${m(v.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${m(c)} &nbsp;|&nbsp; 📍 ${m(f)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${o}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${m(e.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${p.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${b}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${(()=>{if(I||!N||N.length===0)return"";const i=N.filter(d=>d._tier==="main"),_=N.filter(d=>["platinum","gold","silver"].includes(d._tier)),w=N.filter(d=>d._tier==="bronze");return`
                    <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                        ${i.length>0?`
                            <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                                <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                                <div class="flex items-center justify-center gap-5 flex-wrap">
                                    ${i.map(d=>`<img src="${m(d.logo_url)}" alt="${m(d.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${_.length>0?`
                            <div>
                                <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${_.map(d=>`<img src="${m(d.logo_url)}" alt="${m(d.sponsor_name)}" class="${d._tier==="platinum"?"h-9":d._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${w.length>0?`
                            <div class="pt-2 border-t border-slate-200">
                                <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${w.map(d=>`<img src="${m(d.logo_url)}" alt="${m(d.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                    </div>`})()}
            <div class="w-full pt-4 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between">
                <span>Berisi Hasil Technical Meeting & Indeks Halaman Buku Acara</span>
                <span class="font-bold text-slate-600">Halaman 1</span>
            </div>
        </div>

        <!-- HALAMAN 2: HASIL TECHNICAL MEETING (TM) -->
        <div class="a4-sheet hb-page flex flex-col justify-between">
            <div class="space-y-5">
                <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                    <div>
                        <h2 class="text-base font-black text-slate-900 uppercase">Hasil Technical Meeting (TM)</h2>
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${m(v.event_name)} • Kontingen: ${m(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${m(u.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${m(u.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${h}
                    ${k}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${m(e.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${m(e.name)} (${p.length} Atlet • ${b} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${H.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${$}
        </div>
    `}async function X(t){var n,a,r,c,f,g,b;if(t.preventDefault(),!P){L("Hanya Maker Event yang dapat menyimpan Hasil Technical Meeting.","error");return}const e=l("btnSubmitTm");e&&(e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...");try{const{data:p,error:s}=await y.from("events").select("config").eq("id",A).single();if(s)throw s;const o=((n=p==null?void 0:p.config)==null?void 0:n.tm_data)||{};let u=o.tm_file_url||"",x=o.tm_file_name||"";const h=(r=(a=l("inpTmFile"))==null?void 0:a.files)==null?void 0:r[0];if(h){const i=h.name.split(".").pop()||"pdf",_=`tm_${A}_${Date.now()}.${i}`,{error:w}=await y.storage.from("bukti-transaksi").upload(_,h,{upsert:!0});if(w)throw w;const{data:d}=y.storage.from("bukti-transaksi").getPublicUrl(_);u=d.publicUrl,x=h.name}const k={...(p==null?void 0:p.config)||(v==null?void 0:v.config)||{},tm_data:{tm_date:(((c=l("inpTmDate"))==null?void 0:c.value)||"").trim(),tm_warmup:(((f=l("inpTmWarmup"))==null?void 0:f.value)||"").trim(),tm_notes:(((g=l("inpTmNotes"))==null?void 0:g.value)||"").trim(),tm_link:(((b=l("inpTmLink"))==null?void 0:b.value)||"").trim(),tm_file_url:u,tm_file_name:x,updated_at:new Date().toISOString()}},{error:$}=await y.from("events").update({config:k}).eq("id",A);if($)throw $;v.config=k,T&&E(T),L("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(p){L("Gagal menyimpan hasil TM: "+p.message,"error")}finally{e&&(e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub")}}
