import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as b}from"./supabase-e9059105.js";document.addEventListener("DOMContentLoaded",async()=>{const n=new URLSearchParams(window.location.search).get("id");if(!n){alert("ID Event tidak ditemukan!");return}try{const{data:e}=await b.from("events").select("*").eq("id",n).single();if(e){const s=e.event_name||"EVENT TANPA NAMA";document.getElementById("coverTitle").innerText=s,document.getElementById("contentTitle").innerText=s,document.getElementById("repeatTitle").innerText=s;let r="Jadwal belum dikonfirmasi";const a=e.start_date||e.event_date||e.tanggal;if(a)try{const m=new Date(a);isNaN(m.getTime())||(r=m.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}catch{}document.getElementById("coverDate").innerText=r;const x=e.config||{},i=e.kota||"",c=e.provinsi||"",o=x.nama_kolam||"";let t="";o&&(t+=`${o} - `),i&&c?t+=`${i}, ${c}`:(i||c)&&(t+=`${i}${c}`),document.getElementById("coverLocation").innerText=t||"Lokasi belum dikonfirmasi",await v(n)}const{data:d,error:p}=await b.from("event_heats").select("*").eq("event_id",n).order("event_number",{ascending:!0}).order("heat_number",{ascending:!0});if(p)throw p;const l=document.getElementById("heatContainer");if(l.innerHTML="",!d||d.length===0){l.innerHTML=`
            <div class="text-center p-10 border-2 border-dashed border-red-300 rounded-2xl bg-red-50">
                <h3 class="text-red-600 font-black text-lg">⚠️ Buku Acara Kosong!</h3>
                <p class="text-slate-600 text-sm mt-2">Anda belum meng-generate Start List. Harap masuk ke menu "Pusat Cetak > Buku Acara" lalu klik Kunci Start List.</p>
            </div>`;return}const u={};d.forEach(s=>{const r=s.sesi||"SESI UTAMA";u[r]||(u[r]=[]),u[r].push(s)}),Object.keys(u).forEach(s=>{l.innerHTML+=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-sm mb-4 mt-8 print:mt-4 rounded-md print:rounded-none print:border-y-2 print:border-black print:bg-transparent print:text-black">
                --- ${s} ---
            </div>`;let r="";u[s].forEach(a=>{let x="";const i=[...a.lanes_data||[]].sort((o,t)=>o.lane-t.lane),c=i.length;for(let o=0;o<c;o++){const t=i[o];if(t&&t.nama){const m=String(t.nama).toUpperCase(),g=t.klub||"Individu";x+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${t.lane}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${m}">${m}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${g}">${g}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${t.seed_time||"NT"}</td>
                        </tr>`}else x+=`
                        <tr class="border-b border-slate-200 text-xs text-slate-300">
                            <td class="py-1.5 px-2 text-center">${t?t.lane:o+1}</td>
                            <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                            <td class="py-1.5 px-2 truncate max-w-0"></td>
                            <td class="py-1.5 px-2"></td>
                        </tr>`}r+=`
                <div class="avoid-break mb-6 mt-4">
                    <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                        <h3 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${a.event_number}: ${a.nomor_lomba} - ${a.gender} - ${a.kelompok_umur}</h3>
                        <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${a.heat_number} of ${a.total_heats}</span>
                    </div>
                    <table class="w-full text-left border-collapse table-fixed">
                        <thead>
                            <tr class="text-[9px] text-slate-400 uppercase tracking-widest border-b border-slate-200 bg-slate-50/50 print:bg-transparent">
                                <th class="py-1.5 px-2 w-10 text-center font-bold">LINT</th>
                                <th class="py-1.5 px-2 w-1/2 font-bold">NAMA ATLET</th>
                                <th class="py-1.5 px-2 w-1/3 font-bold">KLUB / SEKOLAH</th>
                                <th class="py-1.5 px-2 text-center font-bold">SEED TIME</th>
                            </tr>
                        </thead>
                        <tbody>${x}</tbody>
                    </table>
                </div>`}),l.innerHTML+=r})}catch(e){alert("Gagal memuat dokumen: "+e.message)}});async function v(f){try{const{data:n}=await b.from("event_sponsors").select("sponsor_ids").eq("event_id",f).single(),e=document.getElementById("coverSponsors");if(!n||!n.sponsor_ids||n.sponsor_ids.length===0){e.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>';return}const{data:d}=await b.from("master_sponsors").select("*").in("id",n.sponsor_ids);if(!d||d.length===0){e.innerHTML='<span class="text-xs text-slate-300 font-bold italic">Tanpa Dukungan Sponsor</span>';return}let p="";d.forEach(l=>{p+=`
                <img src="${l.logo_url}" 
                     alt="${l.sponsor_name}" 
                     class="transition-transform hover:scale-105"
                     onerror="this.onerror=null; this.outerHTML='<div class=\\'bg-white border border-slate-200 px-4 py-2 rounded shadow-sm text-sm font-black text-slate-400 uppercase\\'>${l.sponsor_name}</div>';">
            `}),e.innerHTML=p}catch(n){console.error("Gagal merender sponsor cover:",n)}}
