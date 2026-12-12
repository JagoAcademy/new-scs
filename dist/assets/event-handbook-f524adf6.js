import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-e9059105.js";let C=[],T=null,h=null,I=[],H=[],M=[],$="",N=new Map,D=new Map,E=!1;const l=t=>document.getElementById(t);function i(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function L(t,e="info"){const r=l("hbAlertBox");r&&(r.textContent=t,r.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?r.className+="bg-red-50 border-red-200 text-red-800":e==="success"?r.className+="bg-emerald-50 border-emerald-200 text-emerald-800":r.className+="bg-blue-50 border-blue-200 text-blue-800",r.classList.remove("hidden"),setTimeout(()=>r.classList.add("hidden"),5e3))}async function F(){const t=new URLSearchParams(window.location.search),e=t.get("id")||t.get("event")||t.get("event_id");if(e)return e;const r=window.location.hostname.toLowerCase();if(r.endsWith(".f1swimming.com")){const a=r.replace(".f1swimming.com","");if(a&&a!=="www"){const{data:n}=await y.from("events").select("id").eq("subdomain",a).maybeSingle();if(n!=null&&n.id)return n.id}}return null}async function q(t,e){var n;const r=((n=e==null?void 0:e.user)==null?void 0:n.id)||null;if(!r||!t)return!1;if([t.user_id,t.creator_id,t.owner_id,t.created_by].filter(Boolean).map(d=>String(d)).includes(String(r)))return!0;try{const{data:d}=await y.from("event_collaborators").select("id").eq("event_id",t.id).eq("user_id",r).maybeSingle();if(d)return!0}catch{}return!1}async function G(t){if(!t||t.startsWith("data:"))return t||"";try{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error("HTTP "+e.status);const r=await e.blob();return await new Promise((n,d)=>{const f=new FileReader;f.onloadend=()=>n(String(f.result||"")),f.onerror=d,f.readAsDataURL(r)})||t}catch{return t}}function O(t){const e=new Map;if(!Array.isArray(t)||t.length===0)return e;const r=[...t].sort((p,u)=>{const m=Number(p.event_number||0)-Number(u.event_number||0);return m!==0?m:Number(p.heat_number||0)-Number(u.heat_number||0)}),a=250;let n=2,d=22,f="";return r.forEach(p=>{const u=p.sesi||"Sesi Pagi";u!==f&&(d+=16,f=u);const m=Array.isArray(p.lanes_data)?p.lanes_data:[],c=15+Math.max(m.length,3)*6.4;d+c>a?(n+=1,d=20+c):d+=c;const b=Number(p.event_number);e.has(b)||e.set(b,n)}),e}function K(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const r=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.kelompok_umur||"").trim().toUpperCase(),n=String(t.gender||"").trim().toUpperCase();return`NAME:${r}|${a}|${n}`}document.addEventListener("DOMContentLoaded",async()=>{const t=l("btnToggleTmPanel");if(t&&t.classList.add("hidden"),T=await F(),!T){l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent="ID Event Tidak Ditemukan"),L("Gunakan tautan resmi dari panitia (?id=...).","error");return}t&&(t.onclick=()=>{if(!E)return;const n=l("panelAdminTm");n&&n.classList.toggle("hidden")});const e=l("btnCloseTmPanel");e&&(e.onclick=()=>{var n;return(n=l("panelAdminTm"))==null?void 0:n.classList.add("hidden")});const r=l("btnPrintHandbook");r&&(r.onclick=()=>{if(!$){L("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()});const a=l("formSaveTm");a&&a.addEventListener("submit",J),await z()});async function z(){var t,e,r;try{const[a,n,d,f,p]=await Promise.all([y.from("events").select("*").eq("id",T).single(),y.from("event_registrations").select("*").eq("event_id",T).eq("status_pembayaran","Lunas"),y.from("event_heats").select("*").eq("event_id",T).order("event_number",{ascending:!0}),y.from("clubs").select("*"),y.auth.getSession()]);if(a.error||!a.data)throw new Error("Data event tidak ditemukan.");h=a.data,I=Array.isArray(n.data)?n.data:[],H=Array.isArray(d.data)?d.data:[],D=O(H);try{const{data:c}=await y.from("event_sponsors").select("*").eq("event_id",T).maybeSingle();if(c&&Array.isArray(c.sponsor_ids)&&c.sponsor_ids.length>0){const{data:b}=await y.from("master_sponsors").select("*").in("id",c.sponsor_ids),k={...((t=h.config)==null?void 0:t.sponsor_tiers)||{},...(c==null?void 0:c.sponsor_tiers)||{}},x={main:1,platinum:2,gold:3,silver:4,bronze:5};C=(b||[]).map(w=>({...w,_tier:String(k[String(w.id)]||"silver").toLowerCase()})).sort((w,S)=>(x[w._tier]??4)-(x[S._tier]??4))}}catch{}N.clear(),!f.error&&Array.isArray(f.data)&&f.data.forEach(c=>{const b=String(c.club_name||c.nama_klub||c.name||"").trim(),k=String(c.logo_url||c.logo||c.club_logo||c.image_url||c.avatar_url||"").trim();b&&k&&(N.set(b.toUpperCase(),k),N.set(j(b),k))}),E=await q(h,((e=p==null?void 0:p.data)==null?void 0:e.session)||null);const u=l("btnToggleTmPanel"),m=l("panelAdminTm");E?(u&&u.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&m&&m.classList.remove("hidden")):(u&&u.classList.add("hidden"),m&&m.classList.add("hidden")),l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent=h.event_name||"EVENT RENANG");const o=((r=h.config)==null?void 0:r.tm_data)||{};if(l("inpTmDate")&&(l("inpTmDate").value=o.tm_date||""),l("inpTmWarmup")&&(l("inpTmWarmup").value=o.tm_warmup||""),l("inpTmNotes")&&(l("inpTmNotes").value=o.tm_notes||""),l("inpTmLink")&&(l("inpTmLink").value=o.tm_link||""),o.tm_file_url&&l("lblCurrentTmFile")){const c=l("lblCurrentTmFile");c.textContent=`✓ File terlampir: ${o.tm_file_name||"Materi_TM"}`,c.classList.remove("hidden")}W()}catch(a){L("Gagal memuat data handbook: "+a.message,"error")}}function W(){const t=new Map;I.forEach(a=>{const n=(a.klub_asal||"INDIVIDU").trim(),d=n.toUpperCase(),f=j(n);if(!t.has(d)){const u=N.get(d)||N.get(f)||a.logo_klub||a.club_logo||"";t.set(d,{key:d,name:n,logoUrl:u,rows:[]})}const p=t.get(d);p.logoUrl||(p.logoUrl=N.get(d)||N.get(f)||a.logo_klub||a.club_logo||""),p.rows.push(a)}),M=Array.from(t.values()).sort((a,n)=>a.name.localeCompare(n.name,"id")),l("hbBadgeTotalClubs")&&(l("hbBadgeTotalClubs").textContent=`${M.length} Klub Terdaftar`);const e=l("selectHandbookClub");if(!e)return;if(M.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const r=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+M.map(a=>{const n=new Set(a.rows.map(K)).size;return`<option value="${i(a.key)}">${i(a.name)} (${n} Atlet)</option>`}).join(""),e.onchange=()=>{$=e.value,$&&U($)},r){const a=M.find(n=>n.key===r.trim().toUpperCase());a&&(e.value=a.key,$=a.key,U(a.key))}}function V(t,e,r,a,n){const d=String(e||"").trim().toUpperCase(),f=String(r||"").trim().toUpperCase(),p=String(a||"").trim().toUpperCase(),u=String(n||"").trim().toUpperCase();for(const o of H){if(String(o.nomor_lomba||"").trim().toUpperCase()!==f||String(o.kelompok_umur||"").trim().toUpperCase()!==p||String(o.gender||"").trim().toUpperCase()!==u&&u!=="REGU/TIM")continue;const k=(Array.isArray(o.lanes_data)?o.lanes_data:[]).find(x=>x&&x.nama&&String(x.nama).trim().toUpperCase()===d);if(k){const x=Number(o.event_number);return{eventNumber:x,sesi:o.sesi||"Sesi Pagi",heatNumber:o.heat_number,totalHeats:o.total_heats,lane:k.lane,pageNumber:D.get(x)||"-"}}}const m=H.find(o=>String(o.nomor_lomba||"").trim().toUpperCase()===f&&String(o.kelompok_umur||"").trim().toUpperCase()===p&&String(o.gender||"").trim().toUpperCase()===u);if(m){const o=Number(m.event_number);return{eventNumber:o,sesi:m.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:m.total_heats||"-",lane:"-",pageNumber:D.get(o)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function U(t){const e=M.find(s=>s.key===t),r=l("handbookPrintArea");if(!e||!r)return;const a=h.config||{},n=h.start_date||h.event_date||"";let d=n||"Jadwal Event";if(n){const s=new Date(n);isNaN(s.getTime())||(d=s.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const f=[a.nama_kolam,h.kota,h.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",p=new Map;let u=0;e.rows.forEach(s=>{const v=K(s);p.has(v)||p.set(v,{nama:s.nama_peserta||"ATLET",f1_id:s.f1_id||"-",ku:s.kelompok_umur||"-",gender:s.gender||"-",events:[]});const g=p.get(v);(Array.isArray(s.nomor_lomba)?s.nomor_lomba:[]).forEach(A=>{const P=typeof A=="object"&&A!==null?A.gaya:A,B=typeof A=="object"&&A!==null&&A.seed_time||"NT";if(!P)return;u+=1;const R=V(e.key,s.nama_peserta,P,s.kelompok_umur,s.gender);g.events.push({nomor:P,seed_time:B,...R})})});const m=Array.from(p.values()).sort((s,v)=>s.nama.localeCompare(v.nama,"id"));m.forEach(s=>{s.events.sort((v,g)=>Number(v.eventNumber||9999)-Number(g.eventNumber||9999))}),l("hbStatusInfo")&&(l("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${m.length} Atlet • ${u} Nomor Lomba.`);const o=e.logoUrl||"",c=o?`<img src="${i(o)}" alt="${i(e.name)}" onerror="this.style.display='none'" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"";o&&!o.startsWith("data:")&&G(o).then(s=>{s&&s!==o&&e.logoUrl===o&&(e.logoUrl=s,$===e.key&&U(e.key))});const b=a.tm_data||{},k=String(b.tm_notes||"").split(`
`).map(s=>s.trim()).filter(Boolean),x=k.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${k.map(s=>`<li>${i(s.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,w=b.tm_link||b.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${b.tm_link?`<a href="${i(b.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${i(b.tm_link)}</a>`:""}
                ${b.tm_file_url?`<a href="${i(b.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${i(b.tm_file_name||"File")})</a>`:""}
               </div>`:"",S=m.map((s,v)=>{const g=s.events.map(_=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${_.eventNumber!=="-"?`#${_.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${i(_.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${i(_.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${_.heatNumber!=="-"?`Seri ${_.heatNumber}/${_.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${_.lane!=="-"?`Lint. ${_.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${i(_.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${_.pageNumber!=="-"?`Hal. ${_.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${v+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${i(s.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${i(s.ku)} • ${i(s.gender)} • ID: ${i(s.f1_id)}</span>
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
                    <tbody>${g}</tbody>
                </table>
            </div>`}).join("");r.innerHTML=`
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
                        ${i(h.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${i(d)} &nbsp;|&nbsp; 📍 ${i(f)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${c}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${i(e.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${m.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${u}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${(()=>{if(!C||C.length===0)return"";const s=C.filter(g=>g._tier==="main"),v=C.filter(g=>["platinum","gold","silver"].includes(g._tier));return C.filter(g=>g._tier==="bronze"),`
                    <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                        ${s.length>0?`
                            <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                                <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                                <div class="flex items-center justify-center gap-5 flex-wrap">
                                    ${s.map(g=>`<img src="${i(g.logo_url)}" alt="${i(g.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${v.length>0?`
                            <div>
                                <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${v.map(g=>`<img src="${i(g.logo_url)}" alt="${i(g.sponsor_name)}" class="${g._tier==="platinum"?"h-9":g._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                    </div>`})()}
${bronzes.length>0?`
                            <div class="pt-2 border-t border-slate-200">
                                <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${bronzes.map(s=>`<img src="${i(s.logo_url)}" alt="${i(s.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${i(h.event_name)} • Kontingen: ${i(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${i(b.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${i(b.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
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
                <span>${i(e.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${i(e.name)} (${m.length} Atlet • ${u} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${H.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${S}
        </div>
    `}async function J(t){var r,a,n,d,f,p,u;if(t.preventDefault(),!E){L("Hanya Maker Event yang dapat menyimpan Hasil Technical Meeting.","error");return}const e=l("btnSubmitTm");e&&(e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...");try{const{data:m,error:o}=await y.from("events").select("config").eq("id",T).single();if(o)throw o;const c=((r=m==null?void 0:m.config)==null?void 0:r.tm_data)||{};let b=c.tm_file_url||"",k=c.tm_file_name||"";const x=(n=(a=l("inpTmFile"))==null?void 0:a.files)==null?void 0:n[0];if(x){const s=x.name.split(".").pop()||"pdf",v=`tm_${T}_${Date.now()}.${s}`,{error:g}=await y.storage.from("bukti-transaksi").upload(v,x,{upsert:!0});if(g)throw g;const{data:_}=y.storage.from("bukti-transaksi").getPublicUrl(v);b=_.publicUrl,k=x.name}const w={...(m==null?void 0:m.config)||(h==null?void 0:h.config)||{},tm_data:{tm_date:(((d=l("inpTmDate"))==null?void 0:d.value)||"").trim(),tm_warmup:(((f=l("inpTmWarmup"))==null?void 0:f.value)||"").trim(),tm_notes:(((p=l("inpTmNotes"))==null?void 0:p.value)||"").trim(),tm_link:(((u=l("inpTmLink"))==null?void 0:u.value)||"").trim(),tm_file_url:b,tm_file_name:k,updated_at:new Date().toISOString()}},{error:S}=await y.from("events").update({config:w}).eq("id",T);if(S)throw S;h.config=w,$&&U($),L("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(m){L("Gagal menyimpan hasil TM: "+m.message,"error")}finally{e&&(e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub")}}
