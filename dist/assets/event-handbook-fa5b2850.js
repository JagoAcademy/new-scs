import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as k}from"./supabase-e9059105.js";let C=[],T=null,h=null,I=[],H=[],M=[],$="",N=new Map,D=new Map,E=!1;const l=t=>document.getElementById(t);function c(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function L(t,e="info"){const s=l("hbAlertBox");s&&(s.textContent=t,s.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?s.className+="bg-red-50 border-red-200 text-red-800":e==="success"?s.className+="bg-emerald-50 border-emerald-200 text-emerald-800":s.className+="bg-blue-50 border-blue-200 text-blue-800",s.classList.remove("hidden"),setTimeout(()=>s.classList.add("hidden"),5e3))}async function F(){const t=new URLSearchParams(window.location.search),e=t.get("id")||t.get("event")||t.get("event_id");if(e)return e;const s=window.location.hostname.toLowerCase();if(s.endsWith(".f1swimming.com")){const a=s.replace(".f1swimming.com","");if(a&&a!=="www"){const{data:n}=await k.from("events").select("id").eq("subdomain",a).maybeSingle();if(n!=null&&n.id)return n.id}}return null}async function q(t,e){var n;const s=((n=e==null?void 0:e.user)==null?void 0:n.id)||null;if(!s||!t)return!1;if([t.user_id,t.creator_id,t.owner_id,t.created_by].filter(Boolean).map(m=>String(m)).includes(String(s)))return!0;try{const{data:m}=await k.from("event_collaborators").select("id").eq("event_id",t.id).eq("user_id",s).maybeSingle();if(m)return!0}catch{}return!1}async function G(t){if(!t||t.startsWith("data:"))return t||"";try{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error("HTTP "+e.status);const s=await e.blob();return await new Promise((n,m)=>{const g=new FileReader;g.onloadend=()=>n(String(g.result||"")),g.onerror=m,g.readAsDataURL(s)})||t}catch{return t}}function O(t){const e=new Map;if(!Array.isArray(t)||t.length===0)return e;const s=[...t].sort((u,b)=>{const p=Number(u.event_number||0)-Number(b.event_number||0);return p!==0?p:Number(u.heat_number||0)-Number(b.heat_number||0)}),a=250;let n=2,m=22,g="";return s.forEach(u=>{const b=u.sesi||"Sesi Pagi";b!==g&&(m+=16,g=b);const p=Array.isArray(u.lanes_data)?u.lanes_data:[],d=15+Math.max(p.length,3)*6.4;m+d>a?(n+=1,m=20+d):m+=d;const f=Number(u.event_number);e.has(f)||e.set(f,n)}),e}function K(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const s=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.kelompok_umur||"").trim().toUpperCase(),n=String(t.gender||"").trim().toUpperCase();return`NAME:${s}|${a}|${n}`}document.addEventListener("DOMContentLoaded",async()=>{const t=l("btnToggleTmPanel");if(t&&t.classList.add("hidden"),T=await F(),!T){l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent="ID Event Tidak Ditemukan"),L("Gunakan tautan resmi dari panitia (?id=...).","error");return}t&&(t.onclick=()=>{if(!E)return;const n=l("panelAdminTm");n&&n.classList.toggle("hidden")});const e=l("btnCloseTmPanel");e&&(e.onclick=()=>{var n;return(n=l("panelAdminTm"))==null?void 0:n.classList.add("hidden")});const s=l("btnPrintHandbook");s&&(s.onclick=()=>{if(!$){L("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()});const a=l("formSaveTm");a&&a.addEventListener("submit",J),await W()});async function W(){var t,e,s;try{const[a,n,m,g,u]=await Promise.all([k.from("events").select("*").eq("id",T).single(),k.from("event_registrations").select("*").eq("event_id",T).eq("status_pembayaran","Lunas"),k.from("event_heats").select("*").eq("event_id",T).order("event_number",{ascending:!0}),k.from("clubs").select("*"),k.auth.getSession()]);if(a.error||!a.data)throw new Error("Data event tidak ditemukan.");h=a.data,I=Array.isArray(n.data)?n.data:[],H=Array.isArray(m.data)?m.data:[],D=O(H);try{const{data:d}=await k.from("event_sponsors").select("*").eq("event_id",T).maybeSingle();if(d&&Array.isArray(d.sponsor_ids)&&d.sponsor_ids.length>0){const{data:f}=await k.from("master_sponsors").select("*").in("id",d.sponsor_ids),_={...((t=h.config)==null?void 0:t.sponsor_tiers)||{},...(d==null?void 0:d.sponsor_tiers)||{}},x={main:1,platinum:2,gold:3,silver:4,bronze:5};C=(f||[]).map(w=>({...w,_tier:String(_[String(w.id)]||"silver").toLowerCase()})).sort((w,S)=>(x[w._tier]??4)-(x[S._tier]??4))}}catch{}N.clear(),!g.error&&Array.isArray(g.data)&&g.data.forEach(d=>{const f=String(d.club_name||d.nama_klub||d.name||"").trim(),_=String(d.logo_url||d.logo||d.club_logo||d.image_url||d.avatar_url||"").trim();f&&_&&(N.set(f.toUpperCase(),_),N.set(j(f),_))}),E=await q(h,((e=u==null?void 0:u.data)==null?void 0:e.session)||null);const b=l("btnToggleTmPanel"),p=l("panelAdminTm");E?(b&&b.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&p&&p.classList.remove("hidden")):(b&&b.classList.add("hidden"),p&&p.classList.add("hidden")),l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent=h.event_name||"EVENT RENANG");const o=((s=h.config)==null?void 0:s.tm_data)||{};if(l("inpTmDate")&&(l("inpTmDate").value=o.tm_date||""),l("inpTmWarmup")&&(l("inpTmWarmup").value=o.tm_warmup||""),l("inpTmNotes")&&(l("inpTmNotes").value=o.tm_notes||""),l("inpTmLink")&&(l("inpTmLink").value=o.tm_link||""),o.tm_file_url&&l("lblCurrentTmFile")){const d=l("lblCurrentTmFile");d.textContent=`✓ File terlampir: ${o.tm_file_name||"Materi_TM"}`,d.classList.remove("hidden")}z()}catch(a){L("Gagal memuat data handbook: "+a.message,"error")}}function z(){const t=new Map;I.forEach(a=>{const n=(a.klub_asal||"INDIVIDU").trim(),m=n.toUpperCase(),g=j(n);if(!t.has(m)){const b=N.get(m)||N.get(g)||a.logo_klub||a.club_logo||"";t.set(m,{key:m,name:n,logoUrl:b,rows:[]})}const u=t.get(m);u.logoUrl||(u.logoUrl=N.get(m)||N.get(g)||a.logo_klub||a.club_logo||""),u.rows.push(a)}),M=Array.from(t.values()).sort((a,n)=>a.name.localeCompare(n.name,"id")),l("hbBadgeTotalClubs")&&(l("hbBadgeTotalClubs").textContent=`${M.length} Klub Terdaftar`);const e=l("selectHandbookClub");if(!e)return;if(M.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const s=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+M.map(a=>{const n=new Set(a.rows.map(K)).size;return`<option value="${c(a.key)}">${c(a.name)} (${n} Atlet)</option>`}).join(""),e.onchange=()=>{$=e.value,$&&U($)},s){const a=M.find(n=>n.key===s.trim().toUpperCase());a&&(e.value=a.key,$=a.key,U(a.key))}}function V(t,e,s,a,n){const m=String(e||"").trim().toUpperCase(),g=String(s||"").trim().toUpperCase(),u=String(a||"").trim().toUpperCase(),b=String(n||"").trim().toUpperCase();for(const o of H){if(String(o.nomor_lomba||"").trim().toUpperCase()!==g||String(o.kelompok_umur||"").trim().toUpperCase()!==u||String(o.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const _=(Array.isArray(o.lanes_data)?o.lanes_data:[]).find(x=>x&&x.nama&&String(x.nama).trim().toUpperCase()===m);if(_){const x=Number(o.event_number);return{eventNumber:x,sesi:o.sesi||"Sesi Pagi",heatNumber:o.heat_number,totalHeats:o.total_heats,lane:_.lane,pageNumber:D.get(x)||"-"}}}const p=H.find(o=>String(o.nomor_lomba||"").trim().toUpperCase()===g&&String(o.kelompok_umur||"").trim().toUpperCase()===u&&String(o.gender||"").trim().toUpperCase()===b);if(p){const o=Number(p.event_number);return{eventNumber:o,sesi:p.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:p.total_heats||"-",lane:"-",pageNumber:D.get(o)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function U(t){const e=M.find(r=>r.key===t),s=l("handbookPrintArea");if(!e||!s)return;const a=h.config||{},n=h.start_date||h.event_date||"";let m=n||"Jadwal Event";if(n){const r=new Date(n);isNaN(r.getTime())||(m=r.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const g=[a.nama_kolam,h.kota,h.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",u=new Map;let b=0;e.rows.forEach(r=>{const v=K(r);u.has(v)||u.set(v,{nama:r.nama_peserta||"ATLET",f1_id:r.f1_id||"-",ku:r.kelompok_umur||"-",gender:r.gender||"-",events:[]});const y=u.get(v);(Array.isArray(r.nomor_lomba)?r.nomor_lomba:[]).forEach(A=>{const P=typeof A=="object"&&A!==null?A.gaya:A,B=typeof A=="object"&&A!==null&&A.seed_time||"NT";if(!P)return;b+=1;const R=V(e.key,r.nama_peserta,P,r.kelompok_umur,r.gender);y.events.push({nomor:P,seed_time:B,...R})})});const p=Array.from(u.values()).sort((r,v)=>r.nama.localeCompare(v.nama,"id"));p.forEach(r=>{r.events.sort((v,y)=>Number(v.eventNumber||9999)-Number(y.eventNumber||9999))}),l("hbStatusInfo")&&(l("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${p.length} Atlet • ${b} Nomor Lomba.`);const o=e.logoUrl||"",d=o?`<img src="${c(o)}" alt="${c(e.name)}" onerror="this.style.display='none'" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"";o&&!o.startsWith("data:")&&G(o).then(r=>{r&&r!==o&&e.logoUrl===o&&(e.logoUrl=r,$===e.key&&U(e.key))});const f=a.tm_data||{},_=String(f.tm_notes||"").split(`
`).map(r=>r.trim()).filter(Boolean),x=_.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${_.map(r=>`<li>${c(r.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,w=f.tm_link||f.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${f.tm_link?`<a href="${c(f.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${c(f.tm_link)}</a>`:""}
                ${f.tm_file_url?`<a href="${c(f.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${c(f.tm_file_name||"File")})</a>`:""}
               </div>`:"",S=p.map((r,v)=>{const y=r.events.map(i=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${i.eventNumber!=="-"?`#${i.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${c(i.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${c(i.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${i.heatNumber!=="-"?`Seri ${i.heatNumber}/${i.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${i.lane!=="-"?`Lint. ${i.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${c(i.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${i.pageNumber!=="-"?`Hal. ${i.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${v+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${c(r.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${c(r.ku)} • ${c(r.gender)} • ID: ${c(r.f1_id)}</span>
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
                    <tbody>${y}</tbody>
                </table>
            </div>`}).join("");s.innerHTML=`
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
                        ${c(h.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${c(m)} &nbsp;|&nbsp; 📍 ${c(g)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${d}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${c(e.name)}</h2>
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

            ${(()=>{if(!C||C.length===0)return"";const r=C.filter(i=>i._tier==="main"),v=C.filter(i=>["platinum","gold","silver"].includes(i._tier)),y=C.filter(i=>i._tier==="bronze");return`
                    <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                        ${r.length>0?`
                            <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                                <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                                <div class="flex items-center justify-center gap-5 flex-wrap">
                                    ${r.map(i=>`<img src="${c(i.logo_url)}" alt="${c(i.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${v.length>0?`
                            <div>
                                <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${v.map(i=>`<img src="${c(i.logo_url)}" alt="${c(i.sponsor_name)}" class="${i._tier==="platinum"?"h-9":i._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${y.length>0?`
                            <div class="pt-2 border-t border-slate-200">
                                <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${y.map(i=>`<img src="${c(i.logo_url)}" alt="${c(i.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${c(h.event_name)} • Kontingen: ${c(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${c(f.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${c(f.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${x}
                    ${w}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${c(e.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${c(e.name)} (${p.length} Atlet • ${b} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${H.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${S}
        </div>
    `}async function J(t){var s,a,n,m,g,u,b;if(t.preventDefault(),!E){L("Hanya Maker Event yang dapat menyimpan Hasil Technical Meeting.","error");return}const e=l("btnSubmitTm");e&&(e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...");try{const{data:p,error:o}=await k.from("events").select("config").eq("id",T).single();if(o)throw o;const d=((s=p==null?void 0:p.config)==null?void 0:s.tm_data)||{};let f=d.tm_file_url||"",_=d.tm_file_name||"";const x=(n=(a=l("inpTmFile"))==null?void 0:a.files)==null?void 0:n[0];if(x){const r=x.name.split(".").pop()||"pdf",v=`tm_${T}_${Date.now()}.${r}`,{error:y}=await k.storage.from("bukti-transaksi").upload(v,x,{upsert:!0});if(y)throw y;const{data:i}=k.storage.from("bukti-transaksi").getPublicUrl(v);f=i.publicUrl,_=x.name}const w={...(p==null?void 0:p.config)||(h==null?void 0:h.config)||{},tm_data:{tm_date:(((m=l("inpTmDate"))==null?void 0:m.value)||"").trim(),tm_warmup:(((g=l("inpTmWarmup"))==null?void 0:g.value)||"").trim(),tm_notes:(((u=l("inpTmNotes"))==null?void 0:u.value)||"").trim(),tm_link:(((b=l("inpTmLink"))==null?void 0:b.value)||"").trim(),tm_file_url:f,tm_file_name:_,updated_at:new Date().toISOString()}},{error:S}=await k.from("events").update({config:w}).eq("id",T);if(S)throw S;h.config=w,$&&U($),L("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(p){L("Gagal menyimpan hasil TM: "+p.message,"error")}finally{e&&(e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub")}}
