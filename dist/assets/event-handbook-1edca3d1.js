import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as y}from"./supabase-e9059105.js";let L=[],T=null,h=null,I=[],H=[],C=[],A="",N=new Map,D=new Map,E=!1;const l=t=>document.getElementById(t);function c(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function K(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function M(t,e="info"){const s=l("hbAlertBox");s&&(s.textContent=t,s.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?s.className+="bg-red-50 border-red-200 text-red-800":e==="success"?s.className+="bg-emerald-50 border-emerald-200 text-emerald-800":s.className+="bg-blue-50 border-blue-200 text-blue-800",s.classList.remove("hidden"),setTimeout(()=>s.classList.add("hidden"),5e3))}async function F(){const t=new URLSearchParams(window.location.search),e=t.get("id")||t.get("event")||t.get("event_id");if(e)return e;const s=window.location.hostname.toLowerCase();if(s.endsWith(".f1swimming.com")){const a=s.replace(".f1swimming.com","");if(a&&a!=="www"){const{data:n}=await y.from("events").select("id").eq("subdomain",a).maybeSingle();if(n!=null&&n.id)return n.id}}return null}async function q(t,e){var n;const s=((n=e==null?void 0:e.user)==null?void 0:n.id)||null;if(!s||!t)return!1;if([t.user_id,t.creator_id,t.owner_id,t.created_by].filter(Boolean).map(d=>String(d)).includes(String(s)))return!0;try{const{data:d}=await y.from("event_collaborators").select("id").eq("event_id",t.id).eq("user_id",s).maybeSingle();if(d)return!0}catch{}return!1}async function G(t){if(!t||t.startsWith("data:"))return t||"";try{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error("HTTP "+e.status);const s=await e.blob();return await new Promise((n,d)=>{const f=new FileReader;f.onloadend=()=>n(String(f.result||"")),f.onerror=d,f.readAsDataURL(s)})||t}catch{return t}}function O(t){const e=new Map;if(!Array.isArray(t)||t.length===0)return e;const s=[...t].sort((p,u)=>{const m=Number(p.event_number||0)-Number(u.event_number||0);return m!==0?m:Number(p.heat_number||0)-Number(u.heat_number||0)}),a=250;let n=2,d=22,f="";return s.forEach(p=>{const u=p.sesi||"Sesi Pagi";u!==f&&(d+=16,f=u);const m=Array.isArray(p.lanes_data)?p.lanes_data:[],i=15+Math.max(m.length,3)*6.4;d+i>a?(n+=1,d=20+i):d+=i;const b=Number(p.event_number);e.has(b)||e.set(b,n)}),e}function j(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const s=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.kelompok_umur||"").trim().toUpperCase(),n=String(t.gender||"").trim().toUpperCase();return`NAME:${s}|${a}|${n}`}document.addEventListener("DOMContentLoaded",async()=>{const t=l("btnToggleTmPanel");if(t&&t.classList.add("hidden"),T=await F(),!T){l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent="ID Event Tidak Ditemukan"),M("Gunakan tautan resmi dari panitia (?id=...).","error");return}t&&(t.onclick=()=>{if(!E)return;const n=l("panelAdminTm");n&&n.classList.toggle("hidden")});const e=l("btnCloseTmPanel");e&&(e.onclick=()=>{var n;return(n=l("panelAdminTm"))==null?void 0:n.classList.add("hidden")});const s=l("btnPrintHandbook");s&&(s.onclick=()=>{if(!A){M("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()});const a=l("formSaveTm");a&&a.addEventListener("submit",J),await W()});async function W(){var t,e,s;try{const[a,n,d,f,p]=await Promise.all([y.from("events").select("*").eq("id",T).single(),y.from("event_registrations").select("*").eq("event_id",T).eq("status_pembayaran","Lunas"),y.from("event_heats").select("*").eq("event_id",T).order("event_number",{ascending:!0}),y.from("clubs").select("*"),y.auth.getSession()]);if(a.error||!a.data)throw new Error("Data event tidak ditemukan.");h=a.data,I=Array.isArray(n.data)?n.data:[],H=Array.isArray(d.data)?d.data:[],D=O(H);try{const{data:i}=await y.from("event_sponsors").select("*").eq("event_id",T).maybeSingle();if(i&&Array.isArray(i.sponsor_ids)&&i.sponsor_ids.length>0){const{data:b}=await y.from("master_sponsors").select("*").in("id",i.sponsor_ids),k={...((t=h.config)==null?void 0:t.sponsor_tiers)||{},...(i==null?void 0:i.sponsor_tiers)||{}},x={main:1,platinum:2,gold:3,silver:4,bronze:5};L=(b||[]).map(w=>({...w,_tier:String(k[String(w.id)]||"silver").toLowerCase()})).sort((w,S)=>(x[w._tier]??4)-(x[S._tier]??4))}}catch{}N.clear(),!f.error&&Array.isArray(f.data)&&f.data.forEach(i=>{const b=String(i.club_name||i.nama_klub||i.name||"").trim(),k=String(i.logo_url||i.logo||i.club_logo||i.image_url||i.avatar_url||"").trim();b&&k&&(N.set(b.toUpperCase(),k),N.set(K(b),k))}),E=await q(h,((e=p==null?void 0:p.data)==null?void 0:e.session)||null);const u=l("btnToggleTmPanel"),m=l("panelAdminTm");E?(u&&u.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&m&&m.classList.remove("hidden")):(u&&u.classList.add("hidden"),m&&m.classList.add("hidden")),l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent=h.event_name||"EVENT RENANG");const o=((s=h.config)==null?void 0:s.tm_data)||{};if(l("inpTmDate")&&(l("inpTmDate").value=o.tm_date||""),l("inpTmWarmup")&&(l("inpTmWarmup").value=o.tm_warmup||""),l("inpTmNotes")&&(l("inpTmNotes").value=o.tm_notes||""),l("inpTmLink")&&(l("inpTmLink").value=o.tm_link||""),o.tm_file_url&&l("lblCurrentTmFile")){const i=l("lblCurrentTmFile");i.textContent=`✓ File terlampir: ${o.tm_file_name||"Materi_TM"}`,i.classList.remove("hidden")}V()}catch(a){M("Gagal memuat data handbook: "+a.message,"error")}}function V(){const t=new Map;I.forEach(a=>{const n=(a.klub_asal||"INDIVIDU").trim(),d=n.toUpperCase(),f=K(n);if(!t.has(d)){const u=N.get(d)||N.get(f)||a.logo_klub||a.club_logo||"";t.set(d,{key:d,name:n,logoUrl:u,rows:[]})}const p=t.get(d);p.logoUrl||(p.logoUrl=N.get(d)||N.get(f)||a.logo_klub||a.club_logo||""),p.rows.push(a)}),C=Array.from(t.values()).sort((a,n)=>a.name.localeCompare(n.name,"id")),l("hbBadgeTotalClubs")&&(l("hbBadgeTotalClubs").textContent=`${C.length} Klub Terdaftar`);const e=l("selectHandbookClub");if(!e)return;if(C.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const s=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+C.map(a=>{const n=new Set(a.rows.map(j)).size;return`<option value="${c(a.key)}">${c(a.name)} (${n} Atlet)</option>`}).join(""),e.onchange=()=>{A=e.value,A&&U(A)},s){const a=C.find(n=>n.key===s.trim().toUpperCase());a&&(e.value=a.key,A=a.key,U(a.key))}}function z(t,e,s,a,n){const d=String(e||"").trim().toUpperCase(),f=String(s||"").trim().toUpperCase(),p=String(a||"").trim().toUpperCase(),u=String(n||"").trim().toUpperCase();for(const o of H){if(String(o.nomor_lomba||"").trim().toUpperCase()!==f||String(o.kelompok_umur||"").trim().toUpperCase()!==p||String(o.gender||"").trim().toUpperCase()!==u&&u!=="REGU/TIM")continue;const k=(Array.isArray(o.lanes_data)?o.lanes_data:[]).find(x=>x&&x.nama&&String(x.nama).trim().toUpperCase()===d);if(k){const x=Number(o.event_number);return{eventNumber:x,sesi:o.sesi||"Sesi Pagi",heatNumber:o.heat_number,totalHeats:o.total_heats,lane:k.lane,pageNumber:D.get(x)||"-"}}}const m=H.find(o=>String(o.nomor_lomba||"").trim().toUpperCase()===f&&String(o.kelompok_umur||"").trim().toUpperCase()===p&&String(o.gender||"").trim().toUpperCase()===u);if(m){const o=Number(m.event_number);return{eventNumber:o,sesi:m.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:m.total_heats||"-",lane:"-",pageNumber:D.get(o)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function U(t){const e=C.find(r=>r.key===t),s=l("handbookPrintArea");if(!e||!s)return;const a=h.config||{},n=h.start_date||h.event_date||"";let d=n||"Jadwal Event";if(n){const r=new Date(n);isNaN(r.getTime())||(d=r.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const f=[a.nama_kolam,h.kota,h.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",p=new Map;let u=0;e.rows.forEach(r=>{const v=j(r);p.has(v)||p.set(v,{nama:r.nama_peserta||"ATLET",f1_id:r.f1_id||"-",ku:r.kelompok_umur||"-",gender:r.gender||"-",events:[]});const g=p.get(v);(Array.isArray(r.nomor_lomba)?r.nomor_lomba:[]).forEach($=>{const P=typeof $=="object"&&$!==null?$.gaya:$,B=typeof $=="object"&&$!==null&&$.seed_time||"NT";if(!P)return;u+=1;const R=z(e.key,r.nama_peserta,P,r.kelompok_umur,r.gender);g.events.push({nomor:P,seed_time:B,...R})})});const m=Array.from(p.values()).sort((r,v)=>r.nama.localeCompare(v.nama,"id"));m.forEach(r=>{r.events.sort((v,g)=>Number(v.eventNumber||9999)-Number(g.eventNumber||9999))}),l("hbStatusInfo")&&(l("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${m.length} Atlet • ${u} Nomor Lomba.`);const o=e.logoUrl||"",i=o?`<img src="${c(o)}" alt="${c(e.name)}" onerror="this.style.display='none'" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"";o&&!o.startsWith("data:")&&G(o).then(r=>{r&&r!==o&&e.logoUrl===o&&(e.logoUrl=r,A===e.key&&U(e.key))});const b=a.tm_data||{},k=String(b.tm_notes||"").split(`
`).map(r=>r.trim()).filter(Boolean),x=k.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${k.map(r=>`<li>${c(r.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,w=b.tm_link||b.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${b.tm_link?`<a href="${c(b.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${c(b.tm_link)}</a>`:""}
                ${b.tm_file_url?`<a href="${c(b.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${c(b.tm_file_name||"File")})</a>`:""}
               </div>`:"",S=m.map((r,v)=>{const g=r.events.map(_=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${_.eventNumber!=="-"?`#${_.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${c(_.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${c(_.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${_.heatNumber!=="-"?`Seri ${_.heatNumber}/${_.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${_.lane!=="-"?`Lint. ${_.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${c(_.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${_.pageNumber!=="-"?`Hal. ${_.pageNumber}`:"-"}</td>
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
                    <tbody>${g}</tbody>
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
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${c(d)} &nbsp;|&nbsp; 📍 ${c(f)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${i}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${c(e.name)}</h2>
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

            ${(()=>{if(!L||L.length===0)return"";const r=L.filter(g=>g._tier==="main"),v=L.filter(g=>g._tier!=="main");return`
                    <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                        ${r.length>0?`
                            <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                                <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                                <div class="flex items-center justify-center gap-5 flex-wrap">
                                    ${r.map(g=>`<img src="${c(g.logo_url)}" alt="${c(g.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                                </div>
                            </div>`:""}
                        ${v.length>0?`
                            <div>
                                <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                                <div class="flex items-center justify-center gap-3 flex-wrap">
                                    ${v.map(g=>`<img src="${c(g.logo_url)}" alt="${c(g.sponsor_name)}" class="${g._tier==="platinum"?"h-9":g._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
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
                        <span class="font-bold text-slate-800">${c(b.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${c(b.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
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
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${c(e.name)} (${m.length} Atlet • ${u} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${H.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${S}
        </div>
    `}async function J(t){var s,a,n,d,f,p,u;if(t.preventDefault(),!E){M("Hanya Maker Event yang dapat menyimpan Hasil Technical Meeting.","error");return}const e=l("btnSubmitTm");e&&(e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...");try{const{data:m,error:o}=await y.from("events").select("config").eq("id",T).single();if(o)throw o;const i=((s=m==null?void 0:m.config)==null?void 0:s.tm_data)||{};let b=i.tm_file_url||"",k=i.tm_file_name||"";const x=(n=(a=l("inpTmFile"))==null?void 0:a.files)==null?void 0:n[0];if(x){const r=x.name.split(".").pop()||"pdf",v=`tm_${T}_${Date.now()}.${r}`,{error:g}=await y.storage.from("bukti-transaksi").upload(v,x,{upsert:!0});if(g)throw g;const{data:_}=y.storage.from("bukti-transaksi").getPublicUrl(v);b=_.publicUrl,k=x.name}const w={...(m==null?void 0:m.config)||(h==null?void 0:h.config)||{},tm_data:{tm_date:(((d=l("inpTmDate"))==null?void 0:d.value)||"").trim(),tm_warmup:(((f=l("inpTmWarmup"))==null?void 0:f.value)||"").trim(),tm_notes:(((p=l("inpTmNotes"))==null?void 0:p.value)||"").trim(),tm_link:(((u=l("inpTmLink"))==null?void 0:u.value)||"").trim(),tm_file_url:b,tm_file_name:k,updated_at:new Date().toISOString()}},{error:S}=await y.from("events").update({config:w}).eq("id",T);if(S)throw S;h.config=w,A&&U(A),M("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(m){M("Gagal menyimpan hasil TM: "+m.message,"error")}finally{e&&(e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub")}}
