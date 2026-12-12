import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as v}from"./supabase-e9059105.js";let w=null,c=null,E=[],C=[],N=[],x="",H={},S=new Map;const l=s=>document.getElementById(s);function o(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $(s,e="info"){const n=l("hbAlertBox");n&&(n.textContent=s,n.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?n.className+="bg-red-50 border-red-200 text-red-800":e==="success"?n.className+="bg-emerald-50 border-emerald-200 text-emerald-800":n.className+="bg-blue-50 border-blue-200 text-blue-800",n.classList.remove("hidden"),setTimeout(()=>n.classList.add("hidden"),5e3))}async function B(){const s=new URLSearchParams(window.location.search),e=s.get("id")||s.get("event");if(e)return e;const n=window.location.hostname.toLowerCase();if(n.endsWith(".f1swimming.com")){const t=n.replace(".f1swimming.com","");if(t&&t!=="www"){const{data:a}=await v.from("events").select("id").eq("subdomain",t).single();if(a!=null&&a.id)return a.id}}return null}function R(s){const e=new Map;if(!Array.isArray(s)||s.length===0)return e;const n=[...s].sort((p,m)=>{const u=Number(p.event_number||0)-Number(m.event_number||0);return u!==0?u:Number(p.heat_number||0)-Number(m.heat_number||0)}),t=250;let a=2,i=22,b="";return n.forEach(p=>{const m=p.sesi||"Sesi Pagi";m!==b&&(i+=16,b=m);const u=Array.isArray(p.lanes_data)?p.lanes_data:[],_=15+Math.max(u.length,3)*6.4;i+_>t?(a+=1,i=20+_):i+=_;const y=Number(p.event_number);e.has(y)||e.set(y,a)}),e}function U(s){const e=String(s.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const n=String(s.nama_peserta||"").trim().toUpperCase(),t=String(s.kelompok_umur||"").trim().toUpperCase(),a=String(s.gender||"").trim().toUpperCase();return`NAME:${n}|${t}|${a}`}document.addEventListener("DOMContentLoaded",async()=>{if(w=await B(),!w){l("hbHeaderEvent").textContent="ID Event Tidak Ditemukan",$("Gunakan tautan resmi dari panitia (?id=...).","error");return}new URLSearchParams(window.location.search).get("admin")==="1"&&l("panelAdminTm").classList.remove("hidden"),l("btnToggleTmPanel").onclick=async()=>{var i,b;const e=l("panelAdminTm");if(!e.classList.contains("hidden")){e.classList.add("hidden");return}const{data:{session:n}}=await v.auth.getSession();if(n){e.classList.remove("hidden");return}const t=String(((i=c==null?void 0:c.config)==null?void 0:i.store_pin)||((b=c==null?void 0:c.config)==null?void 0:b.admin_pin)||"1234"),a=prompt("Masukkan PIN Panitia untuk mengedit Hasil Technical Meeting:");a!==null&&a.trim()===t?e.classList.remove("hidden"):a!==null&&$("PIN Panitia tidak sesuai.","error")},l("btnCloseTmPanel").onclick=()=>l("panelAdminTm").classList.add("hidden"),l("btnPrintHandbook").onclick=()=>{if(!x){$("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()},l("inpClubLogoUpload").addEventListener("change",e=>{const n=e.target.files[0];if(!n||!x)return;const t=new FileReader;t.onload=a=>{H[x]=a.target.result,L(x)},t.readAsDataURL(n)}),l("btnResetClubLogo").onclick=()=>{x&&(delete H[x],l("inpClubLogoUpload").value="",L(x))},l("formSaveTm").addEventListener("submit",q),await F()});async function F(){var s;try{const[e,n,t]=await Promise.all([v.from("events").select("*").eq("id",w).single(),v.from("event_registrations").select("*").eq("event_id",w).eq("status_pembayaran","Lunas"),v.from("event_heats").select("*").eq("event_id",w).order("event_number",{ascending:!0})]);if(e.error||!e.data)throw new Error("Data event tidak ditemukan.");c=e.data,E=Array.isArray(n.data)?n.data:[],C=Array.isArray(t.data)?t.data:[],S=R(C),l("hbHeaderEvent").textContent=c.event_name||"EVENT RENANG";const a=((s=c.config)==null?void 0:s.tm_data)||{};if(l("inpTmDate").value=a.tm_date||"",l("inpTmWarmup").value=a.tm_warmup||"",l("inpTmNotes").value=a.tm_notes||"",l("inpTmLink").value=a.tm_link||"",a.tm_file_url){const i=l("lblCurrentTmFile");i.textContent=`✓ File terlampir: ${a.tm_file_name||"Materi_TM"}`,i.classList.remove("hidden")}G()}catch(e){$("Gagal memuat data handbook: "+e.message,"error")}}function G(){const s=new Map;E.forEach(t=>{const a=(t.klub_asal||"INDIVIDU").trim(),i=a.toUpperCase();s.has(i)||s.set(i,{key:i,name:a,logoUrl:t.logo_klub||t.club_logo||"",rows:[]});const b=s.get(i);!b.logoUrl&&(t.logo_klub||t.club_logo)&&(b.logoUrl=t.logo_klub||t.club_logo),b.rows.push(t)}),N=Array.from(s.values()).sort((t,a)=>t.name.localeCompare(a.name,"id")),l("hbBadgeTotalClubs").textContent=`${N.length} Klub Terdaftar`;const e=l("selectHandbookClub");if(N.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const n=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+N.map(t=>{const a=new Set(t.rows.map(U)).size;return`<option value="${o(t.key)}">${o(t.name)} (${a} Atlet)</option>`}).join(""),e.onchange=()=>{x=e.value,x&&L(x)},n){const t=N.find(a=>a.key===n.trim().toUpperCase());t&&(e.value=t.key,x=t.key,L(t.key))}}function O(s,e,n,t,a){const i=String(e||"").trim().toUpperCase(),b=String(n||"").trim().toUpperCase(),p=String(t||"").trim().toUpperCase(),m=String(a||"").trim().toUpperCase();for(const d of C){if(String(d.nomor_lomba||"").trim().toUpperCase()!==b||String(d.kelompok_umur||"").trim().toUpperCase()!==p||String(d.gender||"").trim().toUpperCase()!==m&&m!=="REGU/TIM")continue;const f=(Array.isArray(d.lanes_data)?d.lanes_data:[]).find(h=>h&&h.nama&&String(h.nama).trim().toUpperCase()===i);if(f){const h=Number(d.event_number);return{eventNumber:h,sesi:d.sesi||"Sesi Pagi",heatNumber:d.heat_number,totalHeats:d.total_heats,lane:f.lane,pageNumber:S.get(h)||"-"}}}const u=C.find(d=>String(d.nomor_lomba||"").trim().toUpperCase()===b&&String(d.kelompok_umur||"").trim().toUpperCase()===p&&String(d.gender||"").trim().toUpperCase()===m);if(u){const d=Number(u.event_number);return{eventNumber:d,sesi:u.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:u.total_heats||"-",lane:"-",pageNumber:S.get(d)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function L(s){const e=N.find(r=>r.key===s),n=l("handbookPrintArea");if(!e)return;const t=c.config||{},a=c.start_date||c.event_date||"";let i=a||"Jadwal Event";if(a){const r=new Date(a);isNaN(r.getTime())||(i=r.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const b=[t.nama_kolam,c.kota,c.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",p=new Map;let m=0;e.rows.forEach(r=>{const k=U(r);p.has(k)||p.set(k,{nama:r.nama_peserta||"ATLET",f1_id:r.f1_id||"-",ku:r.kelompok_umur||"-",gender:r.gender||"-",events:[]});const T=p.get(k);(Array.isArray(r.nomor_lomba)?r.nomor_lomba:[]).forEach(A=>{const M=typeof A=="object"&&A!==null?A.gaya:A,K=typeof A=="object"&&A!==null&&A.seed_time||"NT";if(!M)return;m+=1;const j=O(e.key,r.nama_peserta,M,r.kelompok_umur,r.gender);T.events.push({nomor:M,seed_time:K,...j})})});const u=Array.from(p.values()).sort((r,k)=>r.nama.localeCompare(k.nama,"id"));u.forEach(r=>{r.events.sort((k,T)=>Number(k.eventNumber||9999)-Number(T.eventNumber||9999))}),l("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${u.length} Atlet • ${m} Nomor Lomba.`;const d=H[e.key]||e.logoUrl,_=e.name.split(/\s+/).slice(0,2).map(r=>r[0]||"").join("").toUpperCase(),y=d?`<img src="${o(d)}" alt="${o(e.name)}" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:`<div class="w-28 h-28 mx-auto rounded-3xl bg-slate-900 text-amber-400 flex items-center justify-center text-3xl font-black tracking-wider shadow-md border-4 border-amber-400/40">${o(_||"CLUB")}</div>`,f=t.tm_data||{},h=String(f.tm_notes||"").split(`
`).map(r=>r.trim()).filter(Boolean),P=h.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${h.map(r=>`<li>${o(r.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Panitia dapat mengisi hasil TM melalui tombol <strong>"📝 Kelola Hasil TM"</strong> di bagian atas halaman ini.</p>
               </div>`,D=f.tm_link||f.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${f.tm_link?`<a href="${o(f.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${o(f.tm_link)}</a>`:""}
                ${f.tm_file_url?`<a href="${o(f.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${o(f.tm_file_name||"File")})</a>`:""}
               </div>`:"",I=u.map((r,k)=>{const T=r.events.map(g=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${g.eventNumber!=="-"?`#${g.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${o(g.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${o(g.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${g.heatNumber!=="-"?`Seri ${g.heatNumber}/${g.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${g.lane!=="-"?`Lint. ${g.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${o(g.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${g.pageNumber!=="-"?`Hal. ${g.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${k+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${o(r.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${o(r.ku)} • ${o(r.gender)} • ID: ${o(r.f1_id)}</span>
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
                    <tbody>${T}</tbody>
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
                        ${o(c.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${o(i)} &nbsp;|&nbsp; 📍 ${o(b)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${y}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${o(e.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${u.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Atlet Lunas</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${m}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${o(c.event_name)} • Kontingen: ${o(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${o(f.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${o(f.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${P}
                    ${D}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${o(e.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <!-- HALAMAN 3+: DAFTAR ATLET TERDAFTAR & HALAMAN BUKU ACARA -->
        <div class="a4-sheet hb-page">
            <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h2 class="text-base font-black text-slate-900 uppercase">Daftar Atlet & Indeks Buku Acara</h2>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${o(e.name)} (${u.length} Atlet • ${m} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${C.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${I}
        </div>
    `}async function q(s){var n;s.preventDefault();const e=l("btnSubmitTm");e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...";try{const{data:t,error:a}=await v.from("events").select("config").eq("id",w).single();if(a)throw a;const i=((n=t==null?void 0:t.config)==null?void 0:n.tm_data)||{};let b=i.tm_file_url||"",p=i.tm_file_name||"";const m=l("inpTmFile").files[0];if(m){const _=m.name.split(".").pop()||"pdf",y=`tm_${w}_${Date.now()}.${_}`,{error:f}=await v.storage.from("bukti-transaksi").upload(y,m,{upsert:!0});if(f)throw f;const{data:h}=v.storage.from("bukti-transaksi").getPublicUrl(y);b=h.publicUrl,p=m.name}const u={...(t==null?void 0:t.config)||(c==null?void 0:c.config)||{},tm_data:{tm_date:l("inpTmDate").value.trim(),tm_warmup:l("inpTmWarmup").value.trim(),tm_notes:l("inpTmNotes").value.trim(),tm_link:l("inpTmLink").value.trim(),tm_file_url:b,tm_file_name:p,updated_at:new Date().toISOString()}},{error:d}=await v.from("events").update({config:u}).eq("id",w);if(d)throw d;c.config=u,x&&L(x),$("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(t){$("Gagal menyimpan hasil TM: "+t.message,"error")}finally{e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub"}}
