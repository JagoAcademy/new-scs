import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as v}from"./supabase-e9059105.js";let T=null,g=null,P=[],S=[],$=[],w="",N=new Map,D=new Map,H=!1;const l=t=>document.getElementById(t);function m(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function I(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function C(t,e="info"){const n=l("hbAlertBox");n&&(n.textContent=t,n.className="p-3.5 rounded-2xl text-xs font-bold border ",e==="error"?n.className+="bg-red-50 border-red-200 text-red-800":e==="success"?n.className+="bg-emerald-50 border-emerald-200 text-emerald-800":n.className+="bg-blue-50 border-blue-200 text-blue-800",n.classList.remove("hidden"),setTimeout(()=>n.classList.add("hidden"),5e3))}async function j(){const t=new URLSearchParams(window.location.search),e=t.get("id")||t.get("event")||t.get("event_id");if(e)return e;const n=window.location.hostname.toLowerCase();if(n.endsWith(".f1swimming.com")){const r=n.replace(".f1swimming.com","");if(r&&r!=="www"){const{data:a}=await v.from("events").select("id").eq("subdomain",r).maybeSingle();if(a!=null&&a.id)return a.id}}return null}async function F(t,e){var a;const n=((a=e==null?void 0:e.user)==null?void 0:a.id)||null;if(!n||!t)return!1;if([t.user_id,t.creator_id,t.owner_id,t.created_by].filter(Boolean).map(d=>String(d)).includes(String(n)))return!0;try{const{data:d}=await v.from("event_collaborators").select("id").eq("event_id",t.id).eq("user_id",n).maybeSingle();if(d)return!0}catch{}return!1}async function G(t){if(!t||t.startsWith("data:"))return t||"";try{const e=await fetch(t,{mode:"cors"});if(!e.ok)throw new Error("HTTP "+e.status);const n=await e.blob();return await new Promise((a,d)=>{const u=new FileReader;u.onloadend=()=>a(String(u.result||"")),u.onerror=d,u.readAsDataURL(n)})||t}catch{return t}}function q(t){const e=new Map;if(!Array.isArray(t)||t.length===0)return e;const n=[...t].sort((c,p)=>{const i=Number(c.event_number||0)-Number(p.event_number||0);return i!==0?i:Number(c.heat_number||0)-Number(p.heat_number||0)}),r=250;let a=2,d=22,u="";return n.forEach(c=>{const p=c.sesi||"Sesi Pagi";p!==u&&(d+=16,u=p);const i=Array.isArray(c.lanes_data)?c.lanes_data:[],x=15+Math.max(i.length,3)*6.4;d+x>r?(a+=1,d=20+x):d+=x;const b=Number(c.event_number);e.has(b)||e.set(b,a)}),e}function K(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e)return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),r=String(t.kelompok_umur||"").trim().toUpperCase(),a=String(t.gender||"").trim().toUpperCase();return`NAME:${n}|${r}|${a}`}document.addEventListener("DOMContentLoaded",async()=>{const t=l("btnToggleTmPanel");if(t&&t.classList.add("hidden"),T=await j(),!T){l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent="ID Event Tidak Ditemukan"),C("Gunakan tautan resmi dari panitia (?id=...).","error");return}t&&(t.onclick=()=>{if(!H)return;const a=l("panelAdminTm");a&&a.classList.toggle("hidden")});const e=l("btnCloseTmPanel");e&&(e.onclick=()=>{var a;return(a=l("panelAdminTm"))==null?void 0:a.classList.add("hidden")});const n=l("btnPrintHandbook");n&&(n.onclick=()=>{if(!w){C("Pilih nama klub terlebih dahulu sebelum mencetak PDF.","error");return}window.print()});const r=l("formSaveTm");r&&r.addEventListener("submit",z),await O()});async function O(){var t,e;try{const[n,r,a,d,u]=await Promise.all([v.from("events").select("*").eq("id",T).single(),v.from("event_registrations").select("*").eq("event_id",T).eq("status_pembayaran","Lunas"),v.from("event_heats").select("*").eq("event_id",T).order("event_number",{ascending:!0}),v.from("clubs").select("*"),v.auth.getSession()]);if(n.error||!n.data)throw new Error("Data event tidak ditemukan.");g=n.data,P=Array.isArray(r.data)?r.data:[],S=Array.isArray(a.data)?a.data:[],D=q(S),N.clear(),!d.error&&Array.isArray(d.data)&&d.data.forEach(s=>{const x=String(s.club_name||s.nama_klub||s.name||"").trim(),b=String(s.logo_url||s.logo||s.club_logo||s.image_url||s.avatar_url||"").trim();x&&b&&(N.set(x.toUpperCase(),b),N.set(I(x),b))}),H=await F(g,((t=u==null?void 0:u.data)==null?void 0:t.session)||null);const c=l("btnToggleTmPanel"),p=l("panelAdminTm");H?(c&&c.classList.remove("hidden"),new URLSearchParams(window.location.search).get("admin")==="1"&&p&&p.classList.remove("hidden")):(c&&c.classList.add("hidden"),p&&p.classList.add("hidden")),l("hbHeaderEvent")&&(l("hbHeaderEvent").textContent=g.event_name||"EVENT RENANG");const i=((e=g.config)==null?void 0:e.tm_data)||{};if(l("inpTmDate")&&(l("inpTmDate").value=i.tm_date||""),l("inpTmWarmup")&&(l("inpTmWarmup").value=i.tm_warmup||""),l("inpTmNotes")&&(l("inpTmNotes").value=i.tm_notes||""),l("inpTmLink")&&(l("inpTmLink").value=i.tm_link||""),i.tm_file_url&&l("lblCurrentTmFile")){const s=l("lblCurrentTmFile");s.textContent=`✓ File terlampir: ${i.tm_file_name||"Materi_TM"}`,s.classList.remove("hidden")}W()}catch(n){C("Gagal memuat data handbook: "+n.message,"error")}}function W(){const t=new Map;P.forEach(r=>{const a=(r.klub_asal||"INDIVIDU").trim(),d=a.toUpperCase(),u=I(a);if(!t.has(d)){const p=N.get(d)||N.get(u)||r.logo_klub||r.club_logo||"";t.set(d,{key:d,name:a,logoUrl:p,rows:[]})}const c=t.get(d);c.logoUrl||(c.logoUrl=N.get(d)||N.get(u)||r.logo_klub||r.club_logo||""),c.rows.push(r)}),$=Array.from(t.values()).sort((r,a)=>r.name.localeCompare(a.name,"id")),l("hbBadgeTotalClubs")&&(l("hbBadgeTotalClubs").textContent=`${$.length} Klub Terdaftar`);const e=l("selectHandbookClub");if(!e)return;if($.length===0){e.innerHTML='<option value="">Belum ada peserta Lunas terdaftar</option>';return}const n=new URLSearchParams(window.location.search).get("club");if(e.innerHTML='<option value="">-- Pilih Klub / Sekolah Kontingen --</option>'+$.map(r=>{const a=new Set(r.rows.map(K)).size;return`<option value="${m(r.key)}">${m(r.name)} (${a} Atlet)</option>`}).join(""),e.onchange=()=>{w=e.value,w&&E(w)},n){const r=$.find(a=>a.key===n.trim().toUpperCase());r&&(e.value=r.key,w=r.key,E(r.key))}}function V(t,e,n,r,a){const d=String(e||"").trim().toUpperCase(),u=String(n||"").trim().toUpperCase(),c=String(r||"").trim().toUpperCase(),p=String(a||"").trim().toUpperCase();for(const s of S){if(String(s.nomor_lomba||"").trim().toUpperCase()!==u||String(s.kelompok_umur||"").trim().toUpperCase()!==c||String(s.gender||"").trim().toUpperCase()!==p&&p!=="REGU/TIM")continue;const _=(Array.isArray(s.lanes_data)?s.lanes_data:[]).find(h=>h&&h.nama&&String(h.nama).trim().toUpperCase()===d);if(_){const h=Number(s.event_number);return{eventNumber:h,sesi:s.sesi||"Sesi Pagi",heatNumber:s.heat_number,totalHeats:s.total_heats,lane:_.lane,pageNumber:D.get(h)||"-"}}}const i=S.find(s=>String(s.nomor_lomba||"").trim().toUpperCase()===u&&String(s.kelompok_umur||"").trim().toUpperCase()===c&&String(s.gender||"").trim().toUpperCase()===p);if(i){const s=Number(i.event_number);return{eventNumber:s,sesi:i.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:i.total_heats||"-",lane:"-",pageNumber:D.get(s)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function E(t){const e=$.find(o=>o.key===t),n=l("handbookPrintArea");if(!e||!n)return;const r=g.config||{},a=g.start_date||g.event_date||"";let d=a||"Jadwal Event";if(a){const o=new Date(a);isNaN(o.getTime())||(d=o.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}const u=[r.nama_kolam,g.kota,g.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",c=new Map;let p=0;e.rows.forEach(o=>{const k=K(o);c.has(k)||c.set(k,{nama:o.nama_peserta||"ATLET",f1_id:o.f1_id||"-",ku:o.kelompok_umur||"-",gender:o.gender||"-",events:[]});const y=c.get(k);(Array.isArray(o.nomor_lomba)?o.nomor_lomba:[]).forEach(A=>{const U=typeof A=="object"&&A!==null?A.gaya:A,B=typeof A=="object"&&A!==null&&A.seed_time||"NT";if(!U)return;p+=1;const R=V(e.key,o.nama_peserta,U,o.kelompok_umur,o.gender);y.events.push({nomor:U,seed_time:B,...R})})});const i=Array.from(c.values()).sort((o,k)=>o.nama.localeCompare(k.nama,"id"));i.forEach(o=>{o.events.sort((k,y)=>Number(k.eventNumber||9999)-Number(y.eventNumber||9999))}),l("hbStatusInfo")&&(l("hbStatusInfo").textContent=`Menampilkan Handbook ${e.name}: ${i.length} Atlet • ${p} Nomor Lomba.`);const s=e.logoUrl||"",x=s?`<img src="${m(s)}" alt="${m(e.name)}" onerror="this.style.display='none'" class="w-32 h-32 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"";s&&!s.startsWith("data:")&&G(s).then(o=>{o&&o!==s&&e.logoUrl===s&&(e.logoUrl=o,w===e.key&&E(e.key))});const b=r.tm_data||{},_=String(b.tm_notes||"").split(`
`).map(o=>o.trim()).filter(Boolean),h=_.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${_.map(o=>`<li>${m(o.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,M=b.tm_link||b.tm_file_url?`<div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
                ${b.tm_link?`<a href="${m(b.tm_link)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold border border-blue-200">🔗 Link Materi TM: ${m(b.tm_link)}</a>`:""}
                ${b.tm_file_url?`<a href="${m(b.tm_file_url)}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">📎 Lampiran Materi TM (${m(b.tm_file_name||"File")})</a>`:""}
               </div>`:"",L=i.map((o,k)=>{const y=o.events.map(f=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${f.eventNumber!=="-"?`#${f.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${m(f.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${m(f.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${f.heatNumber!=="-"?`Seri ${f.heatNumber}/${f.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${f.lane!=="-"?`Lint. ${f.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${m(f.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${f.pageNumber!=="-"?`Hal. ${f.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="avoid-break mb-5 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${k+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${m(o.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${m(o.ku)} • ${m(o.gender)} • ID: ${m(o.f1_id)}</span>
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
                        ${m(g.event_name||"KEJUARAAN RENANG")}
                    </h1>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${m(d)} &nbsp;|&nbsp; 📍 ${m(u)}</p>
                </div>

                <div class="py-6 px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${x}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h2 class="text-2xl font-black text-slate-900 uppercase mt-0.5">${m(e.name)}</h2>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${i.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${p}</span>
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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${m(g.event_name)} • Kontingen: ${m(e.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${m(b.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan & Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${m(b.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan & Tata Tertib Perlombaan
                    </h3>
                    ${h}
                    ${M}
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
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${m(e.name)} (${i.length} Atlet • ${p} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${S.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${L}
        </div>
    `}async function z(t){var n,r,a,d,u,c,p;if(t.preventDefault(),!H){C("Hanya Maker Event yang dapat menyimpan Hasil Technical Meeting.","error");return}const e=l("btnSubmitTm");e&&(e.disabled=!0,e.textContent="⏳ Menyimpan Hasil TM...");try{const{data:i,error:s}=await v.from("events").select("config").eq("id",T).single();if(s)throw s;const x=((n=i==null?void 0:i.config)==null?void 0:n.tm_data)||{};let b=x.tm_file_url||"",_=x.tm_file_name||"";const h=(a=(r=l("inpTmFile"))==null?void 0:r.files)==null?void 0:a[0];if(h){const o=h.name.split(".").pop()||"pdf",k=`tm_${T}_${Date.now()}.${o}`,{error:y}=await v.storage.from("bukti-transaksi").upload(k,h,{upsert:!0});if(y)throw y;const{data:f}=v.storage.from("bukti-transaksi").getPublicUrl(k);b=f.publicUrl,_=h.name}const M={...(i==null?void 0:i.config)||(g==null?void 0:g.config)||{},tm_data:{tm_date:(((d=l("inpTmDate"))==null?void 0:d.value)||"").trim(),tm_warmup:(((u=l("inpTmWarmup"))==null?void 0:u.value)||"").trim(),tm_notes:(((c=l("inpTmNotes"))==null?void 0:c.value)||"").trim(),tm_link:(((p=l("inpTmLink"))==null?void 0:p.value)||"").trim(),tm_file_url:b,tm_file_name:_,updated_at:new Date().toISOString()}},{error:L}=await v.from("events").update({config:M}).eq("id",T);if(L)throw L;g.config=M,w&&E(w),C("Hasil Technical Meeting berhasil disimpan & otomatis tampil di semua Handbook Klub!","success")}catch(i){C("Gagal menyimpan hasil TM: "+i.message,"error")}finally{e&&(e.disabled=!1,e.textContent="💾 Simpan Hasil TM ke Semua Handbook Klub")}}
