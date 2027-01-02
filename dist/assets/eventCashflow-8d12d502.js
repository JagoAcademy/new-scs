import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as P}from"./supabase-d7f51e06.js";let A=null,ee=null,C=!1,j="",$=null,M=[],Y=[],H=[],we=new Set,Z=0,V=0,ue=0,de=new Map,ce=new Set,W=null;const je=/\[REFUND_REG:([^\]]+)\]/i;function Le(){const e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().split("T")[0]}function se(e){const t=String((e==null?void 0:e.keterangan)||"").match(je);return t?t[1].trim():null}function pe(e){return String(e||"").replace(je,"").trim()}function G(e){return de.get(String(e))||{totalRefund:0,entries:[]}}function le(){return Y.filter(e=>String(e.status_pembayaran||"").trim()==="Lunas").sort((e,t)=>{const a=String(e.nama_peserta||"").localeCompare(String(t.nama_peserta||""),"id",{sensitivity:"base"});return a!==0?a:String(e.klub_asal||"").localeCompare(String(t.klub_asal||""),"id",{sensitivity:"base"})})}function Pe(){de=new Map,V=0,ue=0;const e=new Set(le().map(t=>String(t.id)));(M||[]).forEach(t=>{if(String(t.tipe||"").trim()!=="KELUAR")return;const a=Number(t.nominal)||0,s=se(t),n=String(t.kategori||"").trim().toLowerCase()==="refund peserta";if(s){const o=String(s);de.has(o)||de.set(o,{totalRefund:0,entries:[]});const r=de.get(o);r.totalRefund+=a,r.entries.push(t),V+=a,e.has(o)||(ue+=a)}else n&&(V+=a,ue+=a)})}function oe(e,t){return t<=0?{key:"BELUM",label:"Belum Refund",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">Belum Refund</span>'}:e<=0||t>e?{key:"FULL",label:"Over Refund",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">Over Refund</span>'}:t>=e?{key:"FULL",label:"Sudah Refund",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">Sudah Refund</span>'}:{key:"SEBAGIAN",label:"Refund Sebagian",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">Refund Sebagian</span>'}}function De(){const e=document.getElementById("filterRefundClub");if(!e)return;const t=e.value||"ALL",a=new Set;le().forEach(n=>{a.add(String(n.klub_asal||"").trim()||"Tanpa Nama Klub")});const s=Array.from(a).sort((n,o)=>n.localeCompare(o,"id",{sensitivity:"base"}));e.innerHTML=`<option value="ALL">Semua Klub (${s.length})</option>`+s.map(n=>`<option value="${c(n)}">${c(n)}</option>`).join(""),t==="ALL"||s.includes(t)?e.value=t:e.value="ALL"}function Ye(){var s,n,o;const e=((s=document.getElementById("filterRefundStatus"))==null?void 0:s.value)||"ALL",t=((n=document.getElementById("filterRefundClub"))==null?void 0:n.value)||"ALL",a=(((o=document.getElementById("searchRefundName"))==null?void 0:o.value)||"").toLowerCase().trim();return le().filter(r=>{const p=Number(r.total_biaya)||0,l=G(r.id),m=oe(p,l.totalRefund).key,i=String(r.klub_asal||"").trim()||"Tanpa Nama Klub";if(e==="BELUM"&&m!=="BELUM"||e==="SUDAH_ADA"&&l.totalRefund<=0||e==="SEBAGIAN"&&m!=="SEBAGIAN"||e==="FULL"&&m!=="FULL"||t!=="ALL"&&i!==t)return!1;if(a){const d=String(r.nama_peserta||"").toLowerCase().includes(a),f=i.toLowerCase().includes(a),x=String(r.f1_id||"").toLowerCase().includes(a);if(!d&&!f&&!x)return!1}return!0})}window.toggleRefundDetail=function(e){const t=decodeURIComponent(e);ce.has(t)?ce.delete(t):ce.add(t),ae()};function ae(){const e=document.getElementById("refundLunasTableBody"),t=document.getElementById("refundLunasTableFoot"),a=document.getElementById("refundSummaryBadge");if(!e||!t)return;const s=le();let n=0,o=0,r=0,p=0;s.forEach(v=>{const E=Number(v.total_biaya)||0,R=G(v.id),L=oe(E,R.totalRefund).key;n+=E,o+=R.totalRefund,L==="FULL"&&r++,L==="SEBAGIAN"&&p++});const l=document.getElementById("refundStatTotalLunasRp"),m=document.getElementById("refundStatTotalLunasSub"),i=document.getElementById("refundStatTotalRefundRp"),d=document.getElementById("refundStatTotalRefundSub"),f=document.getElementById("refundStatNetLunasRp"),x=document.getElementById("refundStatNetLunasSub");if(l&&(l.innerText=u(n)),m&&(m.innerText=`${s.length} registrasi lunas`),i&&(i.innerText=u(V)),d){let v=`${r} full • ${p} sebagian`;ue>0&&(v+=` (+ ${u(ue)} tanpa tautan nama)`),d.innerText=v}f&&(f.innerText=u(n-V)),x&&(x.innerText=`Lunas (${u(n)}) - Refund`);const b=Ye();if(a&&(a.innerText=`${b.length} Nama`),b.length===0){e.innerHTML='<tr><td colspan="9" class="p-8 text-center text-slate-400 font-bold">Belum ada peserta berstatus Lunas yang sesuai filter.</td></tr>',t.innerHTML="";return}let h=0,k=0,I=0,w=0,g=0,y="";b.forEach((v,E)=>{const R=Number(v.total_biaya)||0,L=G(v.id),N=L.totalRefund,U=Math.max(0,R-N),K=R-N,S=oe(R,N),z=String(v.klub_asal||"").trim()||"Tanpa Nama Klub",T=q(v.nomor_lomba),O=me(String(v.id)),F=L.entries.length>0,re=ce.has(String(v.id));h+=R,k+=N,I+=K,S.key==="FULL"&&w++,S.key==="SEBAGIAN"&&g++;const xe=F?`<button type="button" onclick="window.toggleRefundDetail('${O}')" class="mt-1 inline-block text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30 px-2 py-0.5 rounded-md border border-rose-200 dark:border-rose-800 cursor-pointer">${re?"Tutup Log ▲":`Log (${L.entries.length}) ▾`}</button>`:"";let X=[];if(C&&U>0?X.push(`<button type="button" onclick="window.openRefundModal('${O}')" class="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-black transition cursor-pointer">💸 Refund</button>`):U<=0&&N>0?X.push('<span class="inline-block px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 text-[10px] font-black border border-rose-200 dark:border-rose-800">Selesai</span>'):!C&&!F?X.push(`<span class="text-[11px] text-slate-400">${R<=0?"Rp 0":"Read-only"}</span>`):R<=0&&!F&&X.push('<span class="text-[11px] text-slate-400">Rp 0</span>'),F&&(X.push(`<button type="button" onclick="window.openRefundReceiptByReg('${O}')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[11px] font-black transition cursor-pointer" title="Buka Nota Refund / Save PDF / WA">🧾 Nota</button>`),X.push(`<button type="button" onclick="window.copyRefundWa('${O}')" class="px-2 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-black cursor-pointer" title="Salin konfirmasi WA">📋 WA</button>`)),y+=`
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${E+1}</td>
                <td class="p-4">
                    <div class="text-xs font-black text-slate-800 dark:text-slate-100 uppercase">${c(v.nama_peserta)}</div>
                    <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${c(v.f1_id||"TAMU")}</span>
                        ${xe}
                    </div>
                </td>
                <td class="p-4 text-xs font-bold text-slate-700 dark:text-slate-200">${c(z)}</td>
                <td class="p-4 whitespace-normal max-w-[220px]">
                    <div class="text-[11px] font-bold text-slate-700 dark:text-slate-200">${c(v.kelompok_umur||"-")} • ${c(v.gender||"-")}</div>
                    <div class="text-[10px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">${c(T)}</div>
                </td>
                <td class="p-4 text-right font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">${u(R)}</td>
                <td class="p-4 text-right font-mono text-xs font-black ${N>0?"text-rose-600 dark:text-rose-400":"text-slate-400"}">${N>0?"-":""}${u(N)}</td>
                <td class="p-4 text-right font-mono text-xs font-black ${K<0?"text-purple-600 dark:text-purple-400":"text-slate-800 dark:text-slate-100"}">${u(K)}</td>
                <td class="p-4 text-center">${S.badgeHtml}</td>
                <td class="p-4 text-center">
                    <div class="flex items-center justify-center gap-1.5">${X.join("")}</div>
                </td>
            </tr>
        `,re&&F){const ke=L.entries.map(D=>{const he=pe(D.keterangan),ye=D.bukti_url?`<a href="${c(D.bukti_url)}" target="_blank" class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded text-[10px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Bukti</a>`:'<span class="text-[10px] text-slate-400">-</span>',Q=c(String(D.id)),ve=me(String(D.id)),$e=C?`<td class="py-2 px-3 text-center space-x-1 whitespace-nowrap">
                            <button type="button" onclick="window.openRefundReceiptByCashflow('${ve}')" class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded text-[10px] font-bold cursor-pointer" title="Nota Refund">🧾</button>
                            <button type="button" onclick="window.editCashflow('${Q}')" class="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded text-[10px] font-bold cursor-pointer">✏️</button>
                            <button type="button" onclick="window.deleteCashflow('${Q}')" class="px-2 py-0.5 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded text-[10px] font-bold cursor-pointer">🗑️</button>
                       </td>`:"",_=C?"":`<button type="button" onclick="window.openRefundReceiptByCashflow('${ve}')" class="ml-2 px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded text-[9px] font-black cursor-pointer">🧾 Nota</button>`;return`
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0 text-[11px]">
                        <td class="py-2 px-3 font-mono font-bold text-slate-600 dark:text-slate-300">${c(D.tanggal)}</td>
                        <td class="py-2 px-3 text-slate-700 dark:text-slate-200 whitespace-normal max-w-md">${c(he)}${_}</td>
                        <td class="py-2 px-3 text-slate-600 dark:text-slate-300 font-bold">${c(D.metode||"-")}</td>
                        <td class="py-2 px-3 text-center">${ye}</td>
                        <td class="py-2 px-3 text-right font-mono font-black text-rose-600 dark:text-rose-400">-${u(D.nominal)}</td>
                        ${$e}
                    </tr>
                `}).join("");y+=`
                <tr class="bg-rose-50/40 dark:bg-slate-900/60">
                    <td colspan="9" class="p-3 sm:p-4">
                        <div class="text-[10px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-2">
                            Riwayat Transaksi Refund — ${c(v.nama_peserta)} (${L.entries.length} transaksi)
                        </div>
                        <div class="rounded-xl border border-rose-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-100/80 dark:bg-slate-900/70 text-[10px] uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th class="py-2 px-3 font-bold">Tanggal</th>
                                        <th class="py-2 px-3 font-bold">Keterangan</th>
                                        <th class="py-2 px-3 font-bold">Metode</th>
                                        <th class="py-2 px-3 font-bold text-center">Bukti</th>
                                        <th class="py-2 px-3 font-bold text-right">Nominal</th>
                                        ${C?'<th class="py-2 px-3 font-bold text-center">Aksi</th>':""}
                                    </tr>
                                </thead>
                                <tbody>${ke}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `}}),e.innerHTML=y,t.innerHTML=`
        <tr>
            <td colspan="4" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${b.length} Nama Lunas)</td>
            <td class="p-4 text-right font-mono text-xs text-emerald-600 dark:text-emerald-400">${u(h)}</td>
            <td class="p-4 text-right font-mono text-xs text-rose-600 dark:text-rose-400">${k>0?"-":""}${u(k)}</td>
            <td class="p-4 text-right font-mono text-xs text-slate-900 dark:text-white">${u(I)}</td>
            <td colspan="2" class="p-4 text-center text-[11px] text-slate-600 dark:text-slate-300">${w} Full • ${g} Sebagian</td>
        </tr>
    `}window.openRefundModal=function(e){if(!C){alert("Hanya pembuat event (Event Maker) yang dapat memproses refund.");return}const t=decodeURIComponent(e),a=Y.find(p=>String(p.id)===String(t));if(!a||String(a.status_pembayaran||"").trim()!=="Lunas"){alert("Data pendaftaran berstatus Lunas tidak ditemukan.");return}const s=Number(a.total_biaya)||0,n=G(a.id),o=Math.max(0,s-n.totalRefund);if(o<=0){alert("Pendaftaran ini sudah direfund penuh (sisa Rp 0).");return}W={reg:a,biaya:s,refunded:n.totalRefund,sisa:o},document.getElementById("refundRegId").value=a.id,document.getElementById("refundInfoNama").innerText=a.nama_peserta||"-",document.getElementById("refundInfoMeta").innerText=`${a.klub_asal||"Tanpa Nama Klub"} • ID: ${a.f1_id||"TAMU"} • ${a.kelompok_umur||"-"} (${a.gender||"-"})`,document.getElementById("refundInfoBiaya").innerText=u(s),document.getElementById("refundInfoSudah").innerText=u(n.totalRefund),document.getElementById("refundInfoSisa").innerText=u(o),document.getElementById("refundTanggal").value=Le(),document.getElementById("refundMetode").value="Transfer Bank";const r=document.getElementById("refundNominal");r.value=o,r.max=o,document.getElementById("refundNominalHint").innerText=`Maksimal refund: ${u(o)}`,document.getElementById("refundRekening").value="",document.getElementById("refundAlasan").value="",document.getElementById("refundBuktiFile").value="",document.getElementById("refundModal").classList.remove("hidden")};function ie(){var e;(e=document.getElementById("refundModal"))==null||e.classList.add("hidden"),W=null}function Ze(){var a,s,n,o;const e=document.getElementById("refundModal"),t=document.getElementById("formRefund");!e||!t||((a=document.getElementById("btnCloseRefundModal"))==null||a.addEventListener("click",ie),(s=document.getElementById("btnCancelRefundModal"))==null||s.addEventListener("click",ie),e.addEventListener("click",r=>{r.target===e&&ie()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&!e.classList.contains("hidden")&&ie()}),(n=document.getElementById("btnRefundPresetFull"))==null||n.addEventListener("click",()=>{W&&(document.getElementById("refundNominal").value=W.sisa)}),(o=document.getElementById("btnRefundPresetHalf"))==null||o.addEventListener("click",()=>{W&&(document.getElementById("refundNominal").value=Math.max(1,Math.round(W.sisa/2)))}),t.addEventListener("submit",async r=>{if(r.preventDefault(),!C){alert("Hanya pembuat event yang dapat menyimpan refund.");return}if(!W)return;const{reg:p,sisa:l}=W,m=document.getElementById("refundTanggal").value,i=document.getElementById("refundMetode").value,d=parseFloat(document.getElementById("refundNominal").value),f=document.getElementById("refundRekening").value.trim(),x=document.getElementById("refundAlasan").value.trim(),b=document.getElementById("refundBuktiFile").files[0];if(!m||!x||isNaN(d)||d<=0){alert("Lengkapi tanggal, nominal valid, dan alasan refund.");return}if(d>l){alert(`Nominal refund melebihi sisa yang bisa direfund (${u(l)}).`);return}if(b&&b.size>2*1024*1024){alert("Ukuran file bukti maksimal 2MB.");return}const h=document.getElementById("btnSubmitRefund");h.disabled=!0,h.innerText="⏳ Menyimpan...";try{let k=null;if(b){const v=(b.name.split(".").pop()||"jpg").replace(/[^a-zA-Z0-9]/g,"").toLowerCase(),E=String(p.id).replace(/[^a-zA-Z0-9_-]/g,""),R=`refund_${A}_${E}_${Date.now()}.${v}`,{error:L}=await P.storage.from("bukti-transaksi").upload(R,b);if(L)throw L;const{data:N}=P.storage.from("bukti-transaksi").getPublicUrl(R);k=N.publicUrl}const I=String(p.klub_asal||"").trim()||"Tanpa Nama Klub",w=[`[REFUND_REG:${p.id}] Refund ${p.nama_peserta} (${I})`];f&&w.push(`Tujuan: ${f}`),w.push(`Alasan: ${x}`);const g={event_id:A,tanggal:m,tipe:"KELUAR",kategori:"Refund Peserta",keterangan:w.join(" | "),nominal:d,metode:i,bukti_url:k,created_by:ee},{error:y}=await P.from("event_cashflows").insert([g]);if(y)throw y;ce.add(String(p.id)),ie(),await Ne(),alert(`Refund ${u(d)} untuk ${p.nama_peserta} berhasil dicatat.`)}catch(k){alert("Gagal menyimpan refund: "+k.message)}finally{h.disabled=!1,h.innerText="💾 Simpan Refund"}}))}window.copyRefundWa=async function(e){var m;const t=decodeURIComponent(e),a=Y.find(i=>String(i.id)===String(t));if(!a)return;const s=Number(a.total_biaya)||0,n=G(a.id),o=oe(s,n.totalRefund),r=(((m=document.getElementById("invoiceCustomIssuer"))==null?void 0:m.value)||"").trim()||`Panitia ${j||"Event"}`,p=["*KONFIRMASI REFUND PESERTA*",`Event: *${j}*`,`Nama Atlet: *${a.nama_peserta}* (ID: ${a.f1_id||"TAMU"})`,`Klub: ${a.klub_asal||"Tanpa Nama Klub"}`,`KU / Gender: ${a.kelompok_umur||"-"} • ${a.gender||"-"}`,`Nomor Lomba: ${q(a.nomor_lomba)}`,"",`• Biaya Lunas: ${u(s)}`,`• Total Refund: *${u(n.totalRefund)}*`,`• Sisa Bersih: ${u(s-n.totalRefund)}`,`• Status: ${o.label}`];n.entries.length>0&&(p.push(""),p.push("*Rincian Transaksi Refund:*"),n.entries.forEach((i,d)=>{p.push(`${d+1}. ${i.tanggal} — ${u(i.nominal)} (${i.metode||"-"}) | ${pe(i.keterangan)}`)})),p.push(""),p.push(`Salam,
${r}`);const l=await Te(p.join(`
`));alert(l?`Konfirmasi refund "${a.nama_peserta}" berhasil disalin untuk WhatsApp.`:"Gagal menyalin otomatis ke clipboard.")};function Je(){const e=document.getElementById("btnExportRefundExcel");e&&e.addEventListener("click",()=>{const t=le();if(t.length===0){alert("Belum ada peserta berstatus Lunas untuk di-export.");return}const a=XLSX.utils.book_new(),s=t.map((r,p)=>{const l=Number(r.total_biaya)||0,m=G(r.id),i=oe(l,m.totalRefund).label;return{No:p+1,"Nama Atlet":r.nama_peserta||"-","F1 ID":r.f1_id||"TAMU",Klub:r.klub_asal||"Tanpa Nama Klub",KU:r.kelompok_umur||"-",Gender:r.gender||"-","Nomor Lomba":q(r.nomor_lomba),"Biaya Lunas (Rp)":l,"Total Refund (Rp)":m.totalRefund,"Sisa Bersih (Rp)":l-m.totalRefund,"Status Refund":i,"Jml Transaksi Refund":m.entries.length,"Rincian Refund":m.entries.map(d=>`${d.tanggal} ${u(d.nominal)} (${d.metode||"-"}): ${pe(d.keterangan)}`).join(" || ")||"-"}});XLSX.utils.book_append_sheet(a,XLSX.utils.json_to_sheet(s),"Refund_Per_Nama_Lunas");const n=(M||[]).filter(r=>r.tipe==="KELUAR"&&(se(r)||String(r.kategori||"").trim().toLowerCase()==="refund peserta")).map((r,p)=>({No:p+1,Tanggal:r.tanggal,"ID Registrasi":se(r)||"-",Keterangan:pe(r.keterangan),Metode:r.metode||"-","Nominal Refund (Rp)":Number(r.nominal)||0,"Link Bukti":r.bukti_url||"-"}));n.length>0&&XLSX.utils.book_append_sheet(a,XLSX.utils.json_to_sheet(n),"Log_Transaksi_Refund");const o=(j||`Event_${A}`).replace(/[^a-zA-Z0-9_-]/g,"_");XLSX.writeFile(a,`Refund_Lunas_${o}.xlsx`)})}let B={type:"club",clubKey:null,mode:"ALL",regId:null,cashflowId:null};function u(e){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",minimumFractionDigits:0,maximumFractionDigits:0}).format(Number(e)||0)}function c(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function me(e){return encodeURIComponent(String(e||"")).replace(/'/g,"%27")}function ne(e,t=!1){if(!e)return"-";const a=new Date(e);if(isNaN(a.getTime()))return String(e);const s={day:"numeric",month:"long",year:"numeric"};return t&&(s.weekday="long"),a.toLocaleDateString("id-ID",s)}function Fe(e){const t=String(e.f1_id||"").trim().toUpperCase();if(t&&t!=="ESTAFET-VVIP")return`F1:${t}`;const a=String(e.nama_peserta||"").trim().toLowerCase(),s=String(e.klub_asal||"").trim().toLowerCase(),n=String(e.kelompok_umur||"").trim().toLowerCase(),o=String(e.gender||"").trim().toLowerCase();return`GUEST:${a}|${s}|${n}|${o}`}function q(e){return!Array.isArray(e)||e.length===0?"-":e.map(t=>typeof t=="object"&&t!==null?t.gaya:t).filter(Boolean).join(", ")||"-"}function be(e){const t=String(e||"").trim();return t==="Lunas"?{key:"LUNAS",label:"Lunas",sortOrder:1,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">Lunas</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">Lunas</span>'}:t==="Menunggu Konfirmasi"?{key:"MENUNGGU",label:"Menunggu Konfirmasi",sortOrder:2,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">Menunggu Konfirmasi</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">Menunggu Konfirmasi</span>'}:{key:"KERANJANG",label:"Belum Bayar / Keranjang",sortOrder:3,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">Belum Bayar</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Keranjang</span>'}}function ge(){const e=($==null?void 0:$.config)||{},t=e.nama_bank||e.bank_name||e.bank||"",a=e.no_rekening||e.rekening||e.bank_account||"",s=e.atas_nama||e.nama_rekening||e.account_name||"";return t||a||s?`Pembayaran transfer ke: ${[t,a,s?`a.n. ${s}`:""].filter(Boolean).join(" - ")}`:e.info_pembayaran?String(e.info_pembayaran).trim():""}function Qe(){const e=($==null?void 0:$.config)||{},t=[$==null?void 0:$.kota,$==null?void 0:$.provinsi].filter(Boolean).join(", ");return[e.nama_kolam||"",t].filter(Boolean).join(" - ")}function et(){const e=($==null?void 0:$.start_date)||($==null?void 0:$.event_date)||($==null?void 0:$.tanggal),t=$==null?void 0:$.end_date;return e?t&&t!==e?`${ne(e)} s/d ${ne(t)}`:ne(e,!0):""}function Be(e,t,a=!1){const s=new Date().getFullYear(),n=String(A||"EV").replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()||"EV";if(a)return`RKP/${s}/${n}/ALL`;const o=String(e||"CLUB").replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()||"CLUB";return`${t==="LUNAS"?"KWT":t==="UNPAID"?"TAG":"INV"}/${s}/${n}/${o}`}function Re(e){const t=e.menungguRp+e.keranjangRp;return e.lunasRp>0&&t===0&&e.unpaidAthletes.size===0?{key:"LUNAS",label:"LUNAS",stampClass:"border-emerald-600 text-emerald-700 bg-emerald-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">LUNAS</span>'}:e.lunasRp>0&&(t>0||e.unpaidAthletes.size>0)?{key:"SEBAGIAN",label:"SEBAGIAN LUNAS",stampClass:"border-blue-600 text-blue-700 bg-blue-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-blue-100 text-blue-800 border border-blue-200">SEBAGIAN LUNAS</span>'}:e.menungguRp>0&&e.keranjangRp===0?{key:"MENUNGGU",label:"MENUNGGU VERIFIKASI",stampClass:"border-amber-600 text-amber-700 bg-amber-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">MENUNGGU VERIFIKASI</span>'}:{key:"BELUM",label:"BELUM LUNAS",stampClass:"border-rose-600 text-rose-700 bg-rose-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">BELUM LUNAS</span>'}}function Se(){var a,s;const e=((a=document.getElementById("filterClubRevenueStatus"))==null?void 0:a.value)||"ALL",t=(((s=document.getElementById("searchClubRevenue"))==null?void 0:s.value)||"").toLowerCase().trim();return H.filter(n=>{const o=n.menungguRp+n.keranjangRp;if(e==="LUNAS_ADA"&&n.lunasRp<=0||e==="BELUM_LUNAS"&&o<=0&&n.unpaidAthletes.size===0)return!1;if(t){const r=n.clubName.toLowerCase().includes(t),p=n.registrations.some(l=>String(l.nama_peserta||"").toLowerCase().includes(t));if(!r&&!p)return!1}return!0})}async function Te(e){if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(e),!0}catch{}const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.left="-9999px",t.style.top="0",document.body.appendChild(t),t.focus(),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return document.body.removeChild(t),a}document.addEventListener("DOMContentLoaded",async()=>{var d,f,x;const e=document.getElementById("btnToggleView"),t=document.getElementById("viewportMeta"),a=document.getElementById("iconDesktop"),s=document.getElementById("iconMobile");let n=localStorage.getItem("scs_desktop_mode")==="true";function o(){n?(t.setAttribute("content","width=1280"),a&&a.classList.add("hidden"),s&&s.classList.remove("hidden")):(t.setAttribute("content","width=device-width, initial-scale=1.0"),a&&a.classList.remove("hidden"),s&&s.classList.add("hidden"))}o(),e&&e.addEventListener("click",()=>{n=!n,localStorage.setItem("scs_desktop_mode",n),o()});const r=document.getElementById("btnToggleDark"),p=document.getElementById("iconMoon"),l=document.getElementById("iconSun");if((localStorage.getItem("theme")==="dark"||!("theme"in localStorage)&&window.matchMedia("(prefers-color-scheme: dark)").matches)&&(document.documentElement.classList.add("dark"),p&&p.classList.add("hidden"),l&&l.classList.remove("hidden")),r&&r.addEventListener("click",()=>{document.documentElement.classList.toggle("dark");const b=document.documentElement.classList.contains("dark");localStorage.setItem("theme",b?"dark":"light"),p&&p.classList.toggle("hidden",b),l&&l.classList.toggle("hidden",!b)}),A=new URLSearchParams(window.location.search).get("id"),!A){alert("ID Event tidak ditemukan! Mengembalikan ke Dashboard Utama."),window.location.replace("/dashboard.html");return}const i=document.getElementById("btnBackToEvent");i&&(i.href=`/event-dashboard.html?id=${A}`);try{const{data:{session:b}}=await P.auth.getSession();if(!b){alert("Akses ditolak! Silakan login terlebih dahulu."),window.location.replace("/auth.html");return}ee=b.user.id;const h=b.user.email,{data:k,error:I}=await P.from("events").select("*").eq("id",A).single();if(I||!k)throw new Error("Event tidak ditemukan.");if($=k,k.owner_id===ee)C=!0;else if(k.club_id){const{data:K}=await P.from("clubs").select("owner_id").eq("id",k.club_id).maybeSingle();K&&K.owner_id===ee&&(C=!0)}let w=!1,g="Kolaborator";const{data:y}=await P.from("event_collaborators").select("id, role").eq("event_id",A).eq("user_id",ee).maybeSingle();if(y&&(w=!0,g=y.role||"Kolaborator"),!(C||w||h==="radityaraja@gmail.com")){alert("🛑 Akses Ditolak! Hanya pembuat event dan kolaborator terdaftar yang dapat melihat cashflow event ini."),window.location.replace("/dashboard.html");return}j=k.event_name,document.getElementById("cfEventName").innerText=k.event_name,document.getElementById("cfEventSubdomain").innerText=`${k.subdomain}.f1swimming.com`;const R=document.getElementById("roleBadge"),L=document.getElementById("sectionInputCashflow"),N=document.getElementById("collabReadOnlyNotice"),U=document.getElementById("thAksiCashflow");C?(R.innerText="👑 Event Maker (Full Akses)",R.className="px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",L.classList.remove("hidden"),U.classList.remove("hidden"),document.getElementById("cfTanggal").value=new Date().toISOString().split("T")[0]):(R.innerText=`👁️ Mode Lihat (${g})`,R.className="px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800",L.classList.add("hidden"),U.classList.add("hidden"),N.classList.remove("hidden")),document.getElementById("filterTipeCashflow").addEventListener("change",Ae),document.getElementById("searchCashflow").addEventListener("input",Ae),document.getElementById("filterClubRevenueStatus").addEventListener("change",fe),document.getElementById("searchClubRevenue").addEventListener("input",fe),(d=document.getElementById("filterRefundStatus"))==null||d.addEventListener("change",ae),(f=document.getElementById("filterRefundClub"))==null||f.addEventListener("change",ae),(x=document.getElementById("searchRefundName"))==null||x.addEventListener("input",ae),Ze(),Je(),nt(),C&&dt(),ut(),await tt(),await Ne()}catch(b){alert("Gagal memuat halaman cashflow: "+b.message)}});async function tt(){const e=document.getElementById("clubRevenueTableBody");try{const{data:t,error:a}=await P.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, kelompok_umur, gender, nomor_lomba, total_biaya, status_pembayaran, created_at").eq("event_id",A).order("created_at",{ascending:!1});if(a)throw a;Y=t||[],at(),Pe(),Oe(),fe(),De(),ae()}catch(t){e&&(e.innerHTML=`<tr><td colspan="8" class="p-8 text-center text-red-500 font-bold">Gagal memuat data pendaftaran atlet: ${c(t.message)}</td></tr>`)}}function at(){let e=0,t=0;const a=new Set;let s=0;const n=new Set;let o=0,r=0;const p=new Set;let l=0,m=0;const i=new Map;Y.forEach(g=>{const y=Number(g.total_biaya)||0,E=(Array.isArray(g.nomor_lomba)?g.nomor_lomba:[]).length,R=Fe(g),L=String(g.gender||"").trim()==="Regu/Tim"||String(g.f1_id||"").trim().toUpperCase()==="ESTAFET-VVIP",N=String(g.status_pembayaran||"").trim(),U=N==="Lunas",K=N==="Menunggu Konfirmasi";U?(e+=y,t+=E,a.add(R),L||(l+=E)):K?(s+=y,n.add(R),L||(l+=E)):(o+=y,r+=E,p.add(R),L||(m+=E));const S=String(g.klub_asal||"").trim()||"Tanpa Nama Klub",z=S.toLowerCase();i.has(z)||i.set(z,{clubKey:z,clubName:S,uniqueAthletes:new Set,lunasAthletes:new Set,unpaidAthletes:new Set,totalNomor:0,lunasNomor:0,menungguNomor:0,keranjangNomor:0,lunasRp:0,menungguRp:0,keranjangRp:0,totalRp:0,registrations:[]});const T=i.get(z);T.uniqueAthletes.add(R),T.totalNomor+=E,T.totalRp+=y,T.registrations.push(g),U?(T.lunasRp+=y,T.lunasNomor+=E,T.lunasAthletes.add(R)):K?(T.menungguRp+=y,T.menungguNomor+=E,T.unpaidAthletes.add(R)):(T.keranjangRp+=y,T.keranjangNomor+=E,T.unpaidAthletes.add(R))}),Z=e,document.getElementById("statKuotaTerjualRp").innerText=u(e);let d=`${a.size} atlet • ${t} nomor lunas`;s>0&&(d+=` (+ ${u(s)} menunggu konfirmasi)`),document.getElementById("statKuotaTerjualSub").innerText=d,document.getElementById("statKuotaKeranjangRp").innerText=u(o),document.getElementById("statKuotaKeranjangSub").innerText=`${p.size} atlet • ${r} nomor di keranjang`;const f=Array.isArray($==null?void 0:$.config_gaya)?$.config_gaya:[],x=Array.isArray($==null?void 0:$.config_ku)?$.config_ku:[],b=($==null?void 0:$.config)||{};let h=0;f.forEach(g=>{(Array.isArray(g.jarak)?g.jarak:[]).forEach(v=>{if(v.aktif===!1)return;const E=Number(v.kuota||0);if(E<=0)return;if((v.tipe_kuota||"per_ku_gender")==="total_nomor")h+=E;else{const L=Array.isArray(v.blacklist_ku)?v.blacklist_ku.map(K=>String(K||"").trim().toLowerCase()):[],N=x.filter(K=>!L.includes(String(K.nama||"").trim().toLowerCase())),U=N.length>0?N.length:1;h+=E*U*2}})});let k=Number(b.tarif_tambahan??b.biaya_normal??0)||0;if(k<=0&&Array.isArray(b.tarif_individu)&&b.tarif_individu.length>0){const g=b.tarif_individu.map(y=>({qty:Number(y.qty)||0,price:Number(y.price)||0})).filter(y=>y.qty>0&&y.price>0).sort((y,v)=>y.qty-v.qty);g.length>0&&(k=Math.round(g[0].price/g[0].qty))}const I=document.getElementById("statKuotaBisaDijualRp"),w=document.getElementById("statKuotaBisaDijualSub");if(h>0){const g=Math.max(0,h-l),y=g*k;I.innerText=u(y);let v=`Sisa ${g} dari ${h} slot (@ ${u(k)})`;m>0&&(v+=` • ${m} di keranjang`),w.innerText=v}else I.innerText=u(0),w.innerText="Kuota nomor belum diatur di Settings Lomba";H=Array.from(i.values()).sort((g,y)=>y.lunasRp!==g.lunasRp?y.lunasRp-g.lunasRp:y.totalRp!==g.totalRp?y.totalRp-g.totalRp:g.clubName.localeCompare(y.clubName,"id"))}window.toggleClubDetail=function(e){const t=decodeURIComponent(e);we.has(t)?we.delete(t):we.add(t),fe()};function fe(){const e=document.getElementById("clubRevenueTableBody"),t=document.getElementById("clubRevenueTableFoot"),a=document.getElementById("clubRevenueSummaryBadge");if(!e||!t)return;const s=Se();if(a&&(a.innerText=`${s.length} Klub`),s.length===0){e.innerHTML='<tr><td colspan="8" class="p-8 text-center text-slate-400 font-bold">Belum ada data pendaftaran atlet/klub yang sesuai.</td></tr>',t.innerHTML="";return}let n=0,o=0,r=0,p=0,l=0,m="";s.forEach((i,d)=>{const f=i.uniqueAthletes.size,x=i.menungguRp+i.keranjangRp,b=we.has(i.clubKey),h=me(i.clubKey),k=i.registrations.filter(w=>String(w.status_pembayaran||"").trim()==="Lunas").length,I=i.registrations.length-k;if(n+=f,o+=i.totalNomor,r+=i.lunasRp,p+=x,l+=i.totalRp,m+=`
            <tr onclick="window.toggleClubDetail('${h}')" class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors cursor-pointer">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${d+1}</td>
                <td class="p-4">
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-black text-slate-800 dark:text-slate-100">${c(i.clubName)}</span>
                        <span class="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">
                            ${b?"Tutup ▲":"Detail Atlet ▾"}
                        </span>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-black bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                        ${f} Atlet
                    </span>
                    <div class="text-[10px] text-slate-400 mt-1 font-medium">
                        ${i.lunasAthletes.size} Lunas${i.unpaidAthletes.size>0?` • ${i.unpaidAthletes.size} Belum`:""}
                    </div>
                </td>
                <td class="p-4 text-center text-xs font-bold text-slate-600 dark:text-slate-300">${i.totalNomor} Nomor</td>
                <td class="p-4 text-right font-mono text-sm font-black text-emerald-600 dark:text-emerald-400">${u(i.lunasRp)}</td>
                <td class="p-4 text-right font-mono text-xs font-bold ${x>0?"text-amber-600 dark:text-amber-400":"text-slate-400"}">${u(x)}</td>
                <td class="p-4 text-right font-mono text-sm font-black text-slate-800 dark:text-slate-100">${u(i.totalRp)}</td>
                <td class="p-4 text-center">
                    <button type="button" onclick="event.stopPropagation(); window.openClubInvoice('${h}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[11px] font-black transition cursor-pointer">
                        🖨️ Nota
                    </button>
                </td>
            </tr>
        `,b){const w=i.registrations.map(g=>{const y=be(g.status_pembayaran),v=q(g.nomor_lomba),E=String(g.status_pembayaran||"").trim()==="Lunas",R=G(g.id),L=Number(g.total_biaya)||0,N=Math.max(0,L-R.totalRefund),U=me(String(g.id)),K=R.totalRefund>0?`<div class="mt-1 text-[9px] font-black text-rose-600 dark:text-rose-400">Refund: -${u(R.totalRefund)}</div>`:"",S=C&&E&&N>0?`<button type="button" onclick="event.stopPropagation(); window.openRefundModal('${U}')" class="mt-1 px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white text-[9px] font-black cursor-pointer">💸 Refund</button>`:"";return`
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0">
                        <td class="py-2 px-3 text-xs font-bold text-slate-800 dark:text-slate-200">
                            ${c(g.nama_peserta)}
                            <span class="ml-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${c(g.f1_id||"TAMU")}</span>
                        </td>
                        <td class="py-2 px-3 text-[11px] text-slate-500 dark:text-slate-400">${c(g.kelompok_umur||"-")} • ${c(g.gender||"-")}</td>
                        <td class="py-2 px-3 text-[11px] text-slate-600 dark:text-slate-300 whitespace-normal max-w-xs">${c(v)}</td>
                        <td class="py-2 px-3 text-center">${y.darkBadgeHtml}${K}${S}</td>
                        <td class="py-2 px-3 text-right font-mono text-xs font-black text-slate-700 dark:text-slate-200">${u(g.total_biaya)}</td>
                    </tr>
                `}).join("");m+=`
                <tr class="bg-slate-50/80 dark:bg-slate-900/50">
                    <td colspan="8" class="p-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span class="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Dokumen Pembayaran: ${c(i.clubName)}
                            </span>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <button type="button" onclick="window.openClubInvoice('${h}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-[11px] font-black cursor-pointer">
                                    🖨️ Nota Gabungan (${i.registrations.length})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${h}', 'LUNAS')" ${k===0?"disabled":""} class="px-2.5 py-1.5 rounded-lg ${k>0?"bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer":"bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"} text-[11px] font-black">
                                    ✅ Kwitansi Lunas (${k})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${h}', 'UNPAID')" ${I===0?"disabled":""} class="px-2.5 py-1.5 rounded-lg ${I>0?"bg-rose-600 hover:bg-rose-700 text-white cursor-pointer":"bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"} text-[11px] font-black">
                                    ⏳ Invoice Belum Bayar (${I})
                                </button>
                                <button type="button" onclick="window.copyClubWaQuick('${h}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-black cursor-pointer">
                                    📋 Salin WA
                                </button>
                            </div>
                        </div>

                        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-100/80 dark:bg-slate-900/70 text-[10px] uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th class="py-2 px-3 font-bold">Nama Atlet</th>
                                        <th class="py-2 px-3 font-bold">KU & Gender</th>
                                        <th class="py-2 px-3 font-bold">Nomor Lomba</th>
                                        <th class="py-2 px-3 font-bold text-center">Status</th>
                                        <th class="py-2 px-3 font-bold text-right">Biaya (Rp)</th>
                                    </tr>
                                </thead>
                                <tbody>${w}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `}}),e.innerHTML=m,t.innerHTML=`
        <tr>
            <td colspan="2" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${s.length} Klub)</td>
            <td class="p-4 text-center text-slate-800 dark:text-slate-100">${n} Atlet</td>
            <td class="p-4 text-center text-slate-700 dark:text-slate-300">${o} Nomor</td>
            <td class="p-4 text-right font-mono text-sm text-emerald-600 dark:text-emerald-400">${u(r)}</td>
            <td class="p-4 text-right font-mono text-xs text-amber-600 dark:text-amber-400">${u(p)}</td>
            <td class="p-4 text-right font-mono text-sm text-slate-900 dark:text-white">${u(l)}</td>
            <td class="p-4 text-center">
                <button type="button" onclick="window.openAllClubsReport()" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-[10px] font-black cursor-pointer">
                    Rekap
                </button>
            </td>
        </tr>
    `}function nt(){const e=document.getElementById("invoiceModal"),t=document.getElementById("btnCloseInvoiceModal"),a=document.getElementById("btnPrintAllClubsReport"),s=document.getElementById("btnTriggerPrintInvoice"),n=document.getElementById("btnCopyInvoiceWa"),o=document.getElementById("invoiceCustomIssuer"),r=document.getElementById("invoiceCustomNote");if(!e)return;const p=()=>{e.classList.add("hidden"),document.body.classList.remove("invoice-modal-open")};t==null||t.addEventListener("click",p),e.addEventListener("click",i=>{i.target===e&&p()}),document.addEventListener("keydown",i=>{i.key==="Escape"&&!e.classList.contains("hidden")&&p()}),a==null||a.addEventListener("click",()=>window.openAllClubsReport()),document.querySelectorAll("[data-inv-mode]").forEach(i=>{i.addEventListener("click",()=>{B.type==="club"&&(B.mode=i.getAttribute("data-inv-mode")||"ALL",J())})}),o==null||o.addEventListener("input",()=>J()),r==null||r.addEventListener("input",()=>J());const l=document.getElementById("invoiceTargetWa"),m=document.getElementById("btnSendInvoiceWa");l==null||l.addEventListener("input",()=>{const i=_e();i.primary&&localStorage.setItem(i.primary,l.value.trim())}),m==null||m.addEventListener("click",()=>{const i=Me();if(!i)return;const d=((l==null?void 0:l.value)||"").trim(),f=ot(d),x=_e();x.primary&&d&&localStorage.setItem(x.primary,d);const b=f?`https://wa.me/${f}?text=${encodeURIComponent(i)}`:`https://wa.me/?text=${encodeURIComponent(i)}`;window.open(b,"_blank","noopener,noreferrer")}),s==null||s.addEventListener("click",()=>{document.body.classList.add("invoice-modal-open");const i=document.title;if(B.type==="refund_reg"||B.type==="refund_entry"){const f=Ce();f&&(document.title=lt(f))}const d=()=>{document.title=i};window.addEventListener("afterprint",d,{once:!0}),setTimeout(d,3e3),window.print()}),n==null||n.addEventListener("click",async()=>{const i=Me();if(!i)return;if(await Te(i)){const f=n.innerHTML;n.innerHTML="✅ Disalin!",setTimeout(()=>{n.innerHTML=f},1600)}else alert("Gagal menyalin otomatis. Silakan gunakan tombol Cetak / PDF.")})}function Ie(){const e=document.getElementById("invoiceCustomIssuer"),t=document.getElementById("invoiceCustomNote");e&&!e.dataset.initialized&&(e.value=`Panitia ${j||"Event"}`,e.dataset.initialized="1"),t&&!t.dataset.initialized&&(t.value=ge(),t.dataset.initialized="1")}window.openClubInvoice=function(e,t="ALL"){const a=decodeURIComponent(e);if(!H.find(o=>o.clubKey===a)){alert("Data klub tidak ditemukan.");return}Ie(),Xe(),B={type:"club",clubKey:a,mode:t,regId:null,cashflowId:null},document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),J()};window.openAllClubsReport=function(){if(Se().length===0){alert("Belum ada data klub yang sesuai filter untuk dicetak.");return}Ie(),Xe(),B={type:"all_clubs",clubKey:null,mode:"ALL",regId:null,cashflowId:null},document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),J()};window.copyClubWaQuick=async function(e){const t=decodeURIComponent(e),a=H.find(o=>o.clubKey===t);if(!a)return;Ie();const s=Ge(a,"ALL"),n=await Te(s);alert(n?`Ringkasan pembayaran "${a.clubName}" berhasil disalin untuk WhatsApp.`:"Gagal menyalin otomatis ke clipboard.")};function st(e){document.querySelectorAll("[data-inv-mode]").forEach(t=>{const a=t.getAttribute("data-inv-mode")===e;t.className=a?"px-3 py-1.5 rounded-lg text-[11px] font-black bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs cursor-pointer":"px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer"})}function He(e,t){return[...e.registrations.filter(s=>{const n=String(s.status_pembayaran||"").trim()==="Lunas";return t==="LUNAS"?n:t==="UNPAID"?!n:!0})].sort((s,n)=>{const o=be(s.status_pembayaran).sortOrder,r=be(n.status_pembayaran).sortOrder;return o!==r?o-r:String(s.nama_peserta||"").localeCompare(String(n.nama_peserta||""),"id")})}function J(){var N,U,K;const e=document.getElementById("invoicePrintArea"),t=document.getElementById("invoiceModalTitle"),a=document.getElementById("invoiceModalSubtitle"),s=document.getElementById("invoiceModeBar"),n=document.getElementById("invoiceRefundWaBar");if(!e)return;const o=(((N=document.getElementById("invoiceCustomIssuer"))==null?void 0:N.value)||"").trim()||`Panitia ${j||"Event"}`,r=(((U=document.getElementById("invoiceCustomNote"))==null?void 0:U.value)||"").trim(),p=ne(new Date,!0),l=et(),m=Qe(),i=$!=null&&$.subdomain?`${$.subdomain}.f1swimming.com`:"f1swimming.com";if(B.type==="refund_reg"||B.type==="refund_entry"){s==null||s.classList.add("hidden"),n==null||n.classList.remove("hidden"),rt(e,t,a,{issuerName:o,todayStr:p,eventDateStr:l,eventLocStr:m,subdomainStr:i});return}if(n==null||n.classList.add("hidden"),B.type==="all_clubs"){s==null||s.classList.add("hidden");const S=Se(),z=Be("ALL","ALL",!0),T={ALL:"Semua Klub",LUNAS_ADA:"Klub dengan Pembayaran Lunas",BELUM_LUNAS:"Klub dengan Tagihan / Belum Lunas"},O=((K=document.getElementById("filterClubRevenueStatus"))==null?void 0:K.value)||"ALL",F=T[O]||"Semua Klub";t.innerText="Rekap Status Pembayaran Semua Klub",a.innerText=`${S.length} Klub • ${F}`;let re=0,xe=0,X=0,ke=0,D=0,he=0,ye=0,Q=0;const ve=S.map((_,Ve)=>{const Ke=_.menungguRp+_.keranjangRp,We=Re(_);return re+=_.uniqueAthletes.size,xe+=_.lunasAthletes.size,X+=_.unpaidAthletes.size,ke+=_.totalNomor,D+=_.lunasRp,he+=_.menungguRp,ye+=_.keranjangRp,Q+=_.totalRp,`
                <tr class="border-b border-slate-200 text-xs">
                    <td class="py-2 px-2 text-center text-slate-500 font-mono">${Ve+1}</td>
                    <td class="py-2 px-2 font-bold text-slate-900">${c(_.clubName)}</td>
                    <td class="py-2 px-2 text-center">${_.uniqueAthletes.size}<span class="block text-[10px] text-slate-500">${_.lunasAthletes.size}L / ${_.unpaidAthletes.size}B</span></td>
                    <td class="py-2 px-2 text-center">${_.totalNomor}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold text-emerald-700">${u(_.lunasRp)}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold ${Ke>0?"text-rose-700":"text-slate-400"}">${u(Ke)}</td>
                    <td class="py-2 px-2 text-right font-mono font-black text-slate-900">${u(_.totalRp)}</td>
                    <td class="py-2 px-2 text-center">${We.badgeHtml}</td>
                </tr>
            `}).join(""),$e=he+ye;e.innerHTML=`
            <div class="flex flex-wrap justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
                <div>
                    <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${c(i)}</p>
                    <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight mt-0.5">${c(j)}</h1>
                    ${l||m?`<p class="text-xs font-semibold text-slate-600 mt-1">${c([l,m].filter(Boolean).join(" • "))}</p>`:""}
                </div>
                <div class="text-left sm:text-right">
                    <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">REKAP STATUS PEMBAYARAN</span>
                    <p class="text-xs font-mono font-bold text-slate-700 mt-1.5">No: ${c(z)}</p>
                    <p class="text-[11px] text-slate-500">Cetak: ${c(p)}</p>
                </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center invoice-avoid-break">
                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <p class="text-[10px] font-black uppercase text-slate-500">Total Klub</p>
                    <p class="text-base font-black text-slate-900 mt-0.5">${S.length}</p>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <p class="text-[10px] font-black uppercase text-emerald-700">Sudah Lunas</p>
                    <p class="text-sm sm:text-base font-black text-emerald-800 mt-0.5">${u(D)}</p>
                </div>
                <div class="p-3 rounded-lg bg-rose-50 border border-rose-200">
                    <p class="text-[10px] font-black uppercase text-rose-700">Belum Lunas</p>
                    <p class="text-sm sm:text-base font-black text-rose-800 mt-0.5">${u($e)}</p>
                </div>
                <div class="p-3 rounded-lg bg-slate-100 border border-slate-300">
                    <p class="text-[10px] font-black uppercase text-slate-600">Total Tagihan</p>
                    <p class="text-sm sm:text-base font-black text-slate-900 mt-0.5">${u(Q)}</p>
                </div>
            </div>

            <p class="text-[11px] font-semibold text-slate-600">Filter aktif: <strong>${c(F)}</strong> (L = Lunas, B = Belum Lunas / Menunggu Konfirmasi).</p>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                            <th class="py-2 px-2 text-center w-8">No</th>
                            <th class="py-2 px-2">Nama Klub</th>
                            <th class="py-2 px-2 text-center">Atlet</th>
                            <th class="py-2 px-2 text-center">No.</th>
                            <th class="py-2 px-2 text-right">Lunas</th>
                            <th class="py-2 px-2 text-right">Belum Bayar</th>
                            <th class="py-2 px-2 text-right">Total</th>
                            <th class="py-2 px-2 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>${ve}</tbody>
                    <tfoot>
                        <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                            <td colspan="2" class="py-2.5 px-2 uppercase">Grand Total (${S.length} Klub)</td>
                            <td class="py-2.5 px-2 text-center">${re}<span class="block text-[10px] font-bold text-slate-600">${xe}L / ${X}B</span></td>
                            <td class="py-2.5 px-2 text-center">${ke}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-emerald-700">${u(D)}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-rose-700">${u($e)}</td>
                            <td class="py-2.5 px-2 text-right font-mono">${u(Q)}</td>
                            <td class="py-2.5 px-2 text-center">-</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            ${r?`
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 invoice-avoid-break">
                    <span class="font-black uppercase text-[10px] tracking-wider block mb-0.5">Catatan Tambahan / Info Rekening</span>
                    <p class="font-medium whitespace-pre-line">${c(r)}</p>
                </div>`:""}

            <div class="pt-4 border-t border-slate-200 flex justify-between items-end text-xs invoice-avoid-break">
                <p class="text-[10px] text-slate-500">Dokumen dicetak dari sistem f1swimming.com • ${c(p)}</p>
                <div class="text-center min-w-[160px]">
                    <p class="text-[11px] font-semibold text-slate-600">Hormat kami,</p>
                    <div class="h-12"></div>
                    <p class="font-black text-slate-900 border-t border-slate-400 pt-1">${c(o)}</p>
                </div>
            </div>
        `;return}s==null||s.classList.remove("hidden");const d=H.find(S=>S.clubKey===B.clubKey);if(!d)return;const f=B.mode||"ALL";st(f);const x=He(d,f),b=Be(d.clubName,f,!1),h=d.menungguRp+d.keranjangRp;let k="NOTA / REKAP PEMBAYARAN",I=Re(d).label,w=Re(d).stampClass,g="Rincian keseluruhan atlet & nomor lomba yang sudah dibayar (Lunas) maupun yang belum dibayar / menunggu konfirmasi.";f==="LUNAS"?(k="KWITANSI PEMBAYARAN (LUNAS)",I="LUNAS",w="border-emerald-600 text-emerald-700 bg-emerald-50",g="Bukti pendaftaran yang telah dibayarkan dan terverifikasi LUNAS oleh panitia."):f==="UNPAID"&&(k="INVOICE TAGIHAN (BELUM BAYAR)",I="BELUM LUNAS",w="border-rose-600 text-rose-700 bg-rose-50",g="Rincian pendaftaran yang masih berstatus Menunggu Konfirmasi atau Belum Bayar / Keranjang."),t.innerText=`${k} — ${d.clubName}`,a.innerText=`No: ${b} • ${x.length} baris atlet ditampilkan`;const y=new Set(x.map(Fe)).size;let v=0,E=0;const R=x.length===0?`<tr><td colspan="6" class="py-8 px-4 text-center text-xs font-bold text-slate-400">Tidak ada data pendaftaran pada kategori "${c(f==="LUNAS"?"Sudah Lunas":"Belum Bayar")}".</td></tr>`:x.map((S,z)=>{const T=be(S.status_pembayaran),O=Array.isArray(S.nomor_lomba)?S.nomor_lomba.length:0,F=Number(S.total_biaya)||0;return v+=O,E+=F,`
                <tr class="border-b border-slate-200 text-xs align-top">
                    <td class="py-2.5 px-2 text-center font-mono text-slate-500">${z+1}</td>
                    <td class="py-2.5 px-2">
                        <p class="font-bold text-slate-900 uppercase leading-snug">${c(S.nama_peserta)}</p>
                        <p class="text-[10px] font-mono text-slate-500 mt-0.5">ID: ${c(S.f1_id||"TAMU")}</p>
                    </td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 whitespace-nowrap">${c(S.kelompok_umur||"-")}<span class="block text-[10px] text-slate-500">${c(S.gender||"-")}</span></td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 leading-snug">${c(q(S.nomor_lomba))} <span class="text-[10px] text-slate-500 font-bold">(${O} no.)</span></td>
                    <td class="py-2.5 px-2 text-center whitespace-nowrap">${T.badgeHtml}</td>
                    <td class="py-2.5 px-2 text-right font-mono font-bold text-slate-900 whitespace-nowrap">${u(F)}</td>
                </tr>
            `}).join("");let L="";f==="LUNAS"?L=`Pembayaran sebesar <strong>${u(d.lunasRp)}</strong> untuk <strong>${d.lunasAthletes.size} atlet (${d.lunasNomor} nomor)</strong> telah diterima dan terverifikasi <strong>LUNAS</strong>.${h>0?` Sisa tagihan klub yang belum lunas sebesar <strong>${u(h)}</strong>.`:""}`:f==="UNPAID"?L=`Terdapat sisa tagihan sebesar <strong>${u(h)}</strong> untuk <strong>${d.unpaidAthletes.size} atlet (${d.menungguNomor+d.keranjangNomor} nomor)</strong>${d.menungguRp>0?`, termasuk ${u(d.menungguRp)} menunggu verifikasi transfer panitia`:""}. Mohon segera menyelesaikan pembayaran/konfirmasi.`:h===0&&d.lunasRp>0?L=`Seluruh pendaftaran kontingen <strong>${c(d.clubName)}</strong> sejumlah <strong>${u(d.totalRp)}</strong> telah dibayarkan dan dinyatakan <strong>LUNAS</strong>.`:d.lunasRp>0&&h>0?L=`Sudah terbayar (Lunas): <strong>${u(d.lunasRp)}</strong>. Sisa belum dibayar / menunggu konfirmasi: <strong>${u(h)}</strong>.`:L=`Belum terdapat pembayaran terverifikasi Lunas. Total tagihan yang harus diselesaikan sebesar <strong>${u(h)}</strong>.`,e.innerHTML=`
        <!-- Header Dokumen -->
        <div class="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${c(i)}</p>
                <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight">${c(j)}</h1>
                ${l||m?`<p class="text-xs font-semibold text-slate-600">${c([l,m].filter(Boolean).join(" • "))}</p>`:""}
                <p class="text-[11px] font-bold text-slate-500 pt-1">Diterbitkan oleh: ${c(o)}</p>
            </div>
            <div class="text-left sm:text-right shrink-0">
                <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">${c(k)}</span>
                <p class="text-xs font-mono font-bold text-slate-800 mt-1.5">No: ${c(b)}</p>
                <p class="text-[11px] text-slate-500">Tanggal: ${c(p)}</p>
            </div>
        </div>

        <!-- Identitas Klub & Stempel Status -->
        <div class="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 invoice-avoid-break">
            <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500">Ditujukan Kepada Kontingen / Klub</p>
                <h2 class="text-lg font-black text-slate-900 uppercase mt-0.5">${c(d.clubName)}</h2>
                <p class="text-[11px] font-semibold text-slate-600 mt-0.5">
                    Menampilkan: ${y} Atlet (${x.length} baris registrasi) • ${v} Nomor Lomba
                </p>
            </div>
            <div class="px-4 py-2 rounded-lg border-2 font-black text-xs sm:text-sm uppercase tracking-widest ${w}">
                ${c(I)}
            </div>
        </div>

        <p class="text-[11px] text-slate-600">${c(g)}</p>

        <!-- Tabel Rincian Atlet -->
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                        <th class="py-2 px-2 text-center w-8">No</th>
                        <th class="py-2 px-2">Nama Atlet &amp; ID</th>
                        <th class="py-2 px-2">KU / Gender</th>
                        <th class="py-2 px-2">Nomor Lomba</th>
                        <th class="py-2 px-2 text-center">Status</th>
                        <th class="py-2 px-2 text-right">Biaya (Rp)</th>
                    </tr>
                </thead>
                <tbody>${R}</tbody>
                ${x.length>0?`
                <tfoot>
                    <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                        <td colspan="4" class="py-2.5 px-2 uppercase text-right">Subtotal Ditampilkan (${v} Nomor)</td>
                        <td class="py-2.5 px-2 text-center">${f==="LUNAS"?"LUNAS":f==="UNPAID"?"BELUM LUNAS":"SEMUA"}</td>
                        <td class="py-2.5 px-2 text-right font-mono">${u(E)}</td>
                    </tr>
                </tfoot>`:""}
            </table>
        </div>

        <!-- Ringkasan Rekonsiliasi Pembayaran Klub -->
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start pt-1 invoice-avoid-break">
            <div class="sm:col-span-7 space-y-2.5">
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Keterangan Pembayaran</span>
                    <p>${L}</p>
                </div>
                ${r?`
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-amber-800 mb-1">Info Rekening / Catatan Panitia</span>
                    <p class="font-semibold whitespace-pre-line">${c(r)}</p>
                </div>`:""}
            </div>

            <div class="sm:col-span-5 rounded-xl border border-slate-300 overflow-hidden text-xs">
                <div class="bg-slate-900 text-white px-3.5 py-2 text-[10px] font-black uppercase tracking-wider">
                    Ringkasan Klub Keseluruhan
                </div>
                <div class="p-3.5 space-y-2 bg-white">
                    <div class="flex justify-between gap-2">
                        <span class="text-slate-600 font-semibold">Total Tagihan Klub</span>
                        <span class="font-mono font-bold text-slate-900">${u(d.totalRp)}</span>
                    </div>
                    <div class="flex justify-between gap-2 text-emerald-700">
                        <span class="font-bold">Sudah Dibayar (Lunas)</span>
                        <span class="font-mono font-black">${u(d.lunasRp)}</span>
                    </div>
                    ${d.menungguRp>0?`
                    <div class="flex justify-between gap-2 text-amber-700">
                        <span class="font-semibold">Menunggu Konfirmasi</span>
                        <span class="font-mono font-bold">${u(d.menungguRp)}</span>
                    </div>`:""}
                    ${d.keranjangRp>0?`
                    <div class="flex justify-between gap-2 text-rose-700">
                        <span class="font-semibold">Keranjang / Belum Bayar</span>
                        <span class="font-mono font-bold">${u(d.keranjangRp)}</span>
                    </div>`:""}
                    <div class="flex justify-between gap-2 pt-2 border-t-2 border-slate-900 text-sm font-black ${h>0?"text-rose-700":"text-emerald-700"}">
                        <span>Sisa Harus Dibayar</span>
                        <span class="font-mono">${u(h)}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tanda Tangan -->
        <div class="pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-center text-xs invoice-avoid-break">
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Perwakilan Kontingen / Klub,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8 uppercase">${c(d.clubName)}</p>
            </div>
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Diterbitkan oleh,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8">${c(o)}</p>
            </div>
        </div>

        <p class="text-[10px] text-center text-slate-400 pt-2">
            Dokumen ini dibuat secara otomatis oleh sistem manajemen event ${c(i)} pada ${c(p)}.
        </p>
    `}function Ge(e,t="ALL"){var m,i;const a=Be(e.clubName,t,!1),s=(((m=document.getElementById("invoiceCustomIssuer"))==null?void 0:m.value)||"").trim()||`Panitia ${j||"Event"}`,n=(((i=document.getElementById("invoiceCustomNote"))==null?void 0:i.value)||"").trim(),o=e.menungguRp+e.keranjangRp,r=He(e,t),l=[`*${t==="LUNAS"?"KWITANSI PEMBAYARAN (LUNAS)":t==="UNPAID"?"INVOICE TAGIHAN (BELUM BAYAR)":"NOTA / REKAP PEMBAYARAN"}*`,`Event: *${j}*`,`Klub: *${e.clubName}*`,`No. Ref: ${a}`,`Tanggal: ${ne(new Date)}`,"","*Ringkasan Klub:*",`• Total Tagihan: ${u(e.totalRp)}`,`• Sudah Dibayar (Lunas): ${u(e.lunasRp)} (${e.lunasAthletes.size} atlet)`];return e.menungguRp>0&&l.push(`• Menunggu Konfirmasi: ${u(e.menungguRp)}`),e.keranjangRp>0&&l.push(`• Keranjang / Belum Bayar: ${u(e.keranjangRp)}`),l.push(`• *Sisa Harus Dibayar: ${u(o)}*`),l.push(""),l.push(`*Rincian Atlet (${r.length} registrasi):*`),r.length===0?l.push("(Tidak ada data pada filter ini)"):r.forEach((d,f)=>{const x=be(d.status_pembayaran).label,b=x==="Lunas"?"✅":x==="Menunggu Konfirmasi"?"⏳":"❌";l.push(`${f+1}. ${d.nama_peserta} (${d.kelompok_umur||"-"}, ${d.gender||"-"}) — ${u(d.total_biaya)} ${b} ${x}`)}),n&&(l.push(""),l.push("*Catatan / Rekening:*"),l.push(n)),l.push(""),l.push(`Salam,
${s}`),l.join(`
`)}function ot(e){const t=String(e||"").replace(/[^\d]/g,"");return t?t.startsWith("62")?t:t.startsWith("0")?"62"+t.slice(1):t.startsWith("8")?"62"+t:t:""}function te(e,t=!1){if(!e)return"-";const a=String(e).trim(),s=/^\d{4}-\d{2}-\d{2}$/.test(a)?new Date(`${a}T00:00:00`):new Date(a);if(isNaN(s.getTime()))return a;const n={day:"numeric",month:"long",year:"numeric"};return t&&(n.weekday="long"),s.toLocaleDateString("id-ID",n)}function Ee(e){const t=pe(e),a=t.split("|").map(m=>m.trim()).filter(Boolean);let s="",n="",o="";const r=[];a.forEach(m=>{/^tujuan\s*:/i.test(m)?s=m.replace(/^tujuan\s*:\s*/i,"").trim():/^alasan\s*:/i.test(m)?n=m.replace(/^alasan\s*:\s*/i,"").trim():o?r.push(m):o=m});const p=s.match(/a\.?\s*n\.?\s*([^()|,]+)/i),l=p?p[1].trim():"";return{cleanText:t,header:o,tujuan:s,alasan:n,extras:r,penerimaNama:l}}function _e(e=B){if(e.type==="refund_entry"&&e.cashflowId){const t=`scs_refund_wa_${A}_cf_${e.cashflowId}`,a=M.find(n=>String(n.id)===String(e.cashflowId)),s=a?se(a):null;return{primary:t,fallback:s?`scs_refund_wa_${A}_reg_${s}`:""}}return e.type==="refund_reg"&&e.regId?{primary:`scs_refund_wa_${A}_reg_${e.regId}`,fallback:""}:{primary:"",fallback:""}}function ze(){Ie();const e=document.getElementById("invoiceCustomNote");if(e){const a=ge();a&&e.value.trim()===a&&(e.value="",e.dataset.wasDefaultCleared="1")}const t=document.getElementById("invoiceTargetWa");if(t){const a=_e(),s=a.primary&&localStorage.getItem(a.primary)||a.fallback&&localStorage.getItem(a.fallback)||"";t.value=s}}function Xe(){const e=document.getElementById("invoiceCustomNote");e&&e.dataset.wasDefaultCleared==="1"&&(e.value.trim()||(e.value=ge()),delete e.dataset.wasDefaultCleared)}function Ce(){if(B.type==="refund_entry"){const e=M.find(m=>String(m.id)===String(B.cashflowId));if(!e)return null;const t=se(e),a=t&&Y.find(m=>String(m.id)===String(t))||null,s=Number(e.nominal)||0,n=a&&Number(a.total_biaya)||0,o=a?G(a.id).totalRefund:s,r=a?n-o:0;let p="REFUND SELESAI",l="border-rose-600 text-rose-700 bg-rose-50";return a&&(n>0&&o>n?(p="OVER REFUND",l="border-purple-600 text-purple-700 bg-purple-50"):n>0&&o>=n?(p="REFUND FULL",l="border-rose-600 text-rose-700 bg-rose-50"):(p="REFUND SEBAGIAN",l="border-amber-600 text-amber-700 bg-amber-50")),{mode:"entry",focusEntry:e,entries:[e],reg:a,nominalShown:s,biayaLunas:n,totalRefundKumulatif:o,sisaBersih:r,statusLabel:p,stampClass:l,primaryDate:e.tanggal||Le(),primaryParsed:Ee(e.keterangan)}}if(B.type==="refund_reg"){const e=Y.find(m=>String(m.id)===String(B.regId));if(!e)return null;const t=G(e.id),a=[...t.entries].sort((m,i)=>{const d=String(m.tanggal||"").localeCompare(String(i.tanggal||""));return d!==0?d:String(m.id||"").localeCompare(String(i.id||""))});if(a.length===0)return null;const s=Number(e.total_biaya)||0,n=t.totalRefund,o=s-n;let r="REFUND FULL",p="border-rose-600 text-rose-700 bg-rose-50";s>0&&n>s?(r="OVER REFUND",p="border-purple-600 text-purple-700 bg-purple-50"):n<s&&(r="REFUND SEBAGIAN",p="border-amber-600 text-amber-700 bg-amber-50");const l=a[a.length-1];return{mode:"reg",focusEntry:l,entries:a,reg:e,nominalShown:n,biayaLunas:s,totalRefundKumulatif:n,sisaBersih:o,statusLabel:r,stampClass:p,primaryDate:l.tanggal||Le(),primaryParsed:Ee(l.keterangan)}}return null}function qe(e){var o,r;const t=new Date().getFullYear(),a=String(A||"EV").replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()||"EV";if(e.mode==="entry"&&e.focusEntry){const p=String(e.focusEntry.id||"").replace(/[^a-zA-Z0-9]/g,"").slice(-6).toUpperCase()||"TX";return`RFD/${t}/${a}/TX${p}`}const s=(o=e.reg)!=null&&o.f1_id?String(e.reg.f1_id).replace(/[^a-zA-Z0-9]/g,"").slice(-7).toUpperCase():"",n=String(((r=e.reg)==null?void 0:r.id)||"").replace(/[^a-zA-Z0-9]/g,"").slice(-6).toUpperCase();return`RFD/${t}/${a}/${s||n||"REF"}`}function lt(e){var n,o,r;const t=((n=e.reg)==null?void 0:n.nama_peserta)||((o=e.primaryParsed)==null?void 0:o.penerimaNama)||((r=e.primaryParsed)==null?void 0:r.header)||"Peserta",a=String(t).replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40)||"Peserta",s=e.primaryDate||Le();return`Nota_Refund_${a}_${s}`}window.openRefundReceiptByReg=function(e){const t=decodeURIComponent(e),a=G(t);if(!a||a.entries.length===0){alert("Belum ada transaksi refund untuk peserta ini.");return}B={type:"refund_reg",clubKey:null,mode:"ALL",regId:t,cashflowId:null},ze(),document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),J()};window.openRefundReceiptByCashflow=function(e){const t=decodeURIComponent(e),a=M.find(s=>String(s.id)===String(t));if(!a){alert("Data transaksi refund tidak ditemukan.");return}B={type:"refund_entry",clubKey:null,mode:"ALL",regId:null,cashflowId:a.id},ze(),document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),J()};function rt(e,t,a,s){var h;const n=Ce();if(!n){e.innerHTML='<div class="p-8 text-center text-sm font-bold text-slate-500">Data transaksi refund tidak ditemukan.</div>';return}const o=qe(n),r=(((h=document.getElementById("invoiceCustomNote"))==null?void 0:h.value)||"").trim(),p=r&&r!==ge()?r:"",l=n.reg,m=n.primaryParsed,i=l?l.nama_peserta:m.header||"Peserta / Transaksi Refund",d=m.penerimaNama||(l?l.nama_peserta:"Penerima Refund");t.innerText=`Nota Refund — ${i}`,a.innerText=`No: ${o} • ${n.entries.length} transaksi • Siap Save PDF / Kirim WA`;const f=n.entries.map((k,I)=>{const w=Ee(k.keterangan),g=[];w.header&&!l?g.push(w.header):l&&g.push(`Pengembalian dana pendaftaran ${l.nama_peserta} (${q(l.nomor_lomba)})`),w.tujuan&&g.push(`Tujuan: ${w.tujuan}`),w.alasan&&g.push(`Alasan: ${w.alasan}`),w.extras.forEach(v=>g.push(v));const y=g.map((v,E)=>E===0?`<p class="font-bold text-slate-900 leading-snug">${c(v)}</p>`:`<p class="text-[11px] text-slate-600 mt-0.5 leading-snug">${c(v)}</p>`).join("");return`
            <tr class="border-b border-slate-200 text-xs align-top">
                <td class="py-2.5 px-2 text-center font-mono text-slate-500">${I+1}</td>
                <td class="py-2.5 px-2 whitespace-nowrap font-semibold text-slate-800">${c(te(k.tanggal))}</td>
                <td class="py-2.5 px-2">${y}</td>
                <td class="py-2.5 px-2 whitespace-nowrap font-semibold text-slate-700">${c(k.metode||"-")}</td>
                <td class="py-2.5 px-2 text-right font-mono font-black text-rose-700 whitespace-nowrap">${u(k.nominal)}</td>
            </tr>
        `}).join(""),x=n.entries.filter(k=>k.bukti_url),b=x.length>0?`
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 invoice-avoid-break">
            <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500">Bukti Transfer Refund</span>
            <div class="grid grid-cols-1 ${x.length>1?"sm:grid-cols-2":""} gap-3">
                ${x.map((k,I)=>{const w=String(k.bukti_url||"").trim(),g=/\.pdf(\?|$)/i.test(w),y=x.length>1?`Bukti #${I+1} • ${te(k.tanggal)} (${u(k.nominal)})`:`Bukti Transfer • ${te(k.tanggal)} (${u(k.nominal)})`;return g?`
                            <div class="p-3 rounded-lg bg-white border border-slate-200 text-xs">
                                <p class="font-bold text-slate-700 mb-1">${c(y)}</p>
                                <a href="${c(w)}" target="_blank" rel="noopener noreferrer" class="text-blue-700 font-bold underline break-all">📄 Buka File Bukti (PDF)</a>
                            </div>
                        `:`
                        <div class="p-2.5 rounded-lg bg-white border border-slate-200 text-center space-y-1.5">
                            <img src="${c(w)}" alt="Bukti Transfer Refund" onerror="this.style.display='none'" class="max-h-72 max-w-full mx-auto rounded-md border border-slate-100 object-contain">
                            <p class="text-[10px] font-bold text-slate-600">${c(y)}</p>
                            <a href="${c(w)}" target="_blank" rel="noopener noreferrer" class="no-print inline-block text-[10px] font-bold text-blue-700 underline">Buka ukuran penuh</a>
                        </div>
                    `}).join("")}
            </div>
        </div>
    `:"";e.innerHTML=`
        <div class="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${c(s.subdomainStr)}</p>
                <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight">${c(j)}</h1>
                ${s.eventDateStr||s.eventLocStr?`<p class="text-xs font-semibold text-slate-600">${c([s.eventDateStr,s.eventLocStr].filter(Boolean).join(" • "))}</p>`:""}
                <p class="text-[11px] font-bold text-slate-500 pt-1">Diterbitkan oleh: ${c(s.issuerName)}</p>
            </div>
            <div class="text-left sm:text-right shrink-0">
                <span class="inline-block px-3 py-1 rounded-md bg-rose-700 text-white text-[11px] font-black uppercase tracking-wider">NOTA PENGEMBALIAN DANA</span>
                <p class="text-xs font-mono font-bold text-slate-800 mt-1.5">No: ${c(o)}</p>
                <p class="text-[11px] text-slate-500">Tanggal Transaksi: ${c(te(n.primaryDate,!0))}</p>
            </div>
        </div>

        <div class="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 invoice-avoid-break">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500">${l?"Data Atlet &amp; Pendaftaran":"Penerima Pengembalian Dana"}</p>
                <h2 class="text-lg font-black text-slate-900 uppercase leading-tight">${c(i)}</h2>
                ${l?`
                    <p class="text-[11px] font-bold text-slate-700">
                        ID: <span class="font-mono">${c(l.f1_id||"TAMU")}</span> • Klub: ${c(l.klub_asal||"Tanpa Nama Klub")}
                    </p>
                    <p class="text-[11px] font-semibold text-slate-600">
                        ${c(l.kelompok_umur||"-")} • ${c(l.gender||"-")} • Nomor: ${c(q(l.nomor_lomba))}
                    </p>
                `:m.tujuan?`<p class="text-[11px] font-semibold text-slate-600">Tujuan: ${c(m.tujuan)}</p>`:""}
            </div>
            <div class="px-4 py-2 rounded-lg border-2 font-black text-xs sm:text-sm uppercase tracking-widest ${n.stampClass}">
                ${c(n.statusLabel)}
            </div>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider">
                        <th class="py-2 px-2 text-center w-8">No</th>
                        <th class="py-2 px-2">Tanggal</th>
                        <th class="py-2 px-2">Uraian Pengembalian Dana</th>
                        <th class="py-2 px-2">Metode</th>
                        <th class="py-2 px-2 text-right">Nominal Refund</th>
                    </tr>
                </thead>
                <tbody>${f}</tbody>
                <tfoot>
                    <tr class="bg-rose-50 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                        <td colspan="4" class="py-2.5 px-2 uppercase text-right">Total Dana Dikembalikan ${n.mode==="entry"&&n.entries.length===1?"(Transaksi Ini)":`(${n.entries.length} Transaksi)`}</td>
                        <td class="py-2.5 px-2 text-right font-mono text-rose-700">${u(n.nominalShown)}</td>
                    </tr>
                </tfoot>
            </table>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start invoice-avoid-break">
            <div class="sm:col-span-7 space-y-2.5">
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Pernyataan Pengembalian Dana</span>
                    <p>Dana sebesar <strong>${u(n.nominalShown)}</strong> telah dikembalikan oleh panitia${m.tujuan?` ke rekening/tujuan <strong>${c(m.tujuan)}</strong>`:""}${m.alasan?` dengan alasan: <strong>${c(m.alasan)}</strong>`:""}.</p>
                </div>
                ${p?`
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-amber-800 mb-1">Catatan Tambahan Panitia</span>
                    <p class="font-semibold whitespace-pre-line">${c(p)}</p>
                </div>`:""}
            </div>

            <div class="sm:col-span-5 rounded-xl border border-slate-300 overflow-hidden text-xs">
                <div class="bg-slate-900 text-white px-3.5 py-2 text-[10px] font-black uppercase tracking-wider">
                    Ringkasan Refund
                </div>
                <div class="p-3.5 space-y-2 bg-white">
                    ${l?`
                    <div class="flex justify-between gap-2">
                        <span class="text-slate-600 font-semibold">Biaya Awal (Lunas)</span>
                        <span class="font-mono font-bold text-slate-900">${u(n.biayaLunas)}</span>
                    </div>`:""}
                    <div class="flex justify-between gap-2 text-rose-700">
                        <span class="font-bold">Refund Nota Ini</span>
                        <span class="font-mono font-black">${u(n.nominalShown)}</span>
                    </div>
                    ${l&&n.mode==="entry"&&n.totalRefundKumulatif!==n.nominalShown?`
                    <div class="flex justify-between gap-2 text-rose-800">
                        <span class="font-semibold">Total Refund Kumulatif</span>
                        <span class="font-mono font-bold">${u(n.totalRefundKumulatif)}</span>
                    </div>`:""}
                    ${l?`
                    <div class="flex justify-between gap-2 pt-2 border-t-2 border-slate-900 text-sm font-black text-slate-900">
                        <span>Sisa Bersih Registrasi</span>
                        <span class="font-mono">${u(n.sisaBersih)}</span>
                    </div>`:""}
                </div>
            </div>
        </div>

        ${b}

        <div class="pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-center text-xs invoice-avoid-break">
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Penerima Refund,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8 uppercase">${c(d)}</p>
            </div>
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Diterbitkan oleh,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8">${c(s.issuerName)}</p>
            </div>
        </div>

        <p class="text-[10px] text-center text-slate-400 pt-2">
            Nota refund ini dibuat otomatis oleh sistem ${c(s.subdomainStr)} • Dicetak pada ${c(s.todayStr)}.
        </p>
    `}function it(e){var m,i;const t=qe(e),a=(((m=document.getElementById("invoiceCustomIssuer"))==null?void 0:m.value)||"").trim()||`Panitia ${j||"Event"}`,s=(((i=document.getElementById("invoiceCustomNote"))==null?void 0:i.value)||"").trim(),n=s&&s!==ge()?s:"",o=e.reg,r=e.primaryParsed,l=[`Halo ${r.penerimaNama?`Ibu/Bapak ${r.penerimaNama}`:"Ibu/Bapak"},`,`Berikut kami sampaikan *Nota Pengembalian Dana (Refund)* untuk event *${j}*:`,"",`No. Nota: *${t}*`,`Status: *${e.statusLabel}*`];if(o?(l.push(`Nama Atlet: *${o.nama_peserta}* (${o.f1_id||"TAMU"})`),l.push(`Klub: ${o.klub_asal||"Tanpa Nama Klub"}`),l.push(`KU / Gender: ${o.kelompok_umur||"-"} • ${o.gender||"-"}`),l.push(`Nomor Lomba: ${q(o.nomor_lomba)}`)):r.header&&l.push(`Uraian: ${r.header}`),l.push(""),l.push("*Rincian Refund:*"),o&&l.push(`• Biaya Awal (Lunas): ${u(e.biayaLunas)}`),l.push(`• Nominal Refund${e.mode==="entry"&&e.totalRefundKumulatif!==e.nominalShown?" (Transaksi Ini)":""}: *${u(e.nominalShown)}*`),o&&e.mode==="entry"&&e.totalRefundKumulatif!==e.nominalShown&&l.push(`• Total Refund Kumulatif: ${u(e.totalRefundKumulatif)}`),o&&l.push(`• Sisa Bersih Registrasi: ${u(e.sisaBersih)}`),e.entries.length===1){const d=e.entries[0];l.push(`• Tanggal: ${te(d.tanggal)}`),l.push(`• Metode: ${d.metode||"-"}`),r.tujuan&&l.push(`• Rekening Tujuan: ${r.tujuan}`),r.alasan&&l.push(`• Alasan: ${r.alasan}`),d.bukti_url&&l.push(`• Bukti Transfer: ${d.bukti_url}`)}else e.entries.length>1&&(l.push(""),l.push("*Riwayat Transaksi Refund:*"),e.entries.forEach((d,f)=>{const x=Ee(d.keterangan);l.push(`${f+1}. ${te(d.tanggal)} — ${u(d.nominal)} (${d.metode||"-"})${x.tujuan?` | ${x.tujuan}`:""}${x.alasan?` | ${x.alasan}`:""}`),d.bukti_url&&l.push(`   Bukti: ${d.bukti_url}`)}));return n&&(l.push(""),l.push("*Catatan Panitia:*"),l.push(n)),l.push(""),l.push("Mohon dicek kembali mutasi rekeningnya. Terima kasih atas pengertiannya."),l.push(`Salam,
${a}`),l.join(`
`)}function Me(){if(B.type==="refund_reg"||B.type==="refund_entry"){const n=Ce();return n?it(n):""}if(B.type==="club"){const n=H.find(o=>o.clubKey===B.clubKey);return n?Ge(n,B.mode):""}const e=Se(),t=["*REKAP PEMBAYARAN KLUB*",`Event: *${j}*`,`Tanggal: ${ne(new Date)}`,""];let a=0,s=0;return e.forEach((n,o)=>{const r=n.menungguRp+n.keranjangRp;a+=n.lunasRp,s+=r;const p=Re(n).label;t.push(`${o+1}. *${n.clubName}* (${n.uniqueAthletes.size} atlet) | Lunas: ${u(n.lunasRp)} | Belum: ${u(r)} [${p}]`)}),t.push(""),t.push(`*Total Lunas:* ${u(a)}`),t.push(`*Total Belum Lunas:* ${u(s)}`),t.join(`
`)}async function Ne(){const e=document.getElementById("cashflowTableBody");try{const{data:t,error:a}=await P.from("event_cashflows").select("*").eq("event_id",A).order("tanggal",{ascending:!1}).order("id",{ascending:!1});if(a)throw a;M=t||[],Pe(),Oe(),fe(),De(),ae(),Ae()}catch(t){e.innerHTML=`<tr><td colspan="6" class="p-8 text-center text-red-500 font-bold">Gagal memuat data cashflow: ${c(t.message)}</td></tr>`}}function Oe(){let e=0,t=0;M.forEach(r=>{const p=Number(r.nominal)||0;r.tipe==="MASUK"&&(e+=p),r.tipe==="KELUAR"&&(t+=p)});const a=Z+e,s=a-t;document.getElementById("statTotalMasuk").innerText=u(a);const n=document.getElementById("statRefRegistrasi");n&&(n.innerText=e>0?`Pendaftaran Lunas: ${u(Z)} + Manual: ${u(e)}`:`Otomatis dari Pendaftaran Lunas: ${u(Z)}`),document.getElementById("statTotalKeluar").innerText=u(t),document.getElementById("statJumlahTransaksi").innerText=V>0?`${M.length} transaksi • Termasuk Refund: ${u(V)}`:`${M.length} transaksi tercatat`;const o=document.getElementById("statSaldoBersih");o.innerText=u(s),s<0?o.className="text-2xl font-black text-rose-600 dark:text-rose-400":o.className="text-2xl font-black text-blue-600 dark:text-blue-400"}function Ae(){const e=document.getElementById("cashflowTableBody"),t=document.getElementById("filterTipeCashflow").value,a=document.getElementById("searchCashflow").value.toLowerCase().trim(),s=M.filter(o=>{const r=t==="ALL"||o.tipe===t,p=!a||o.keterangan&&o.keterangan.toLowerCase().includes(a)||o.kategori&&o.kategori.toLowerCase().includes(a)||o.metode&&o.metode.toLowerCase().includes(a);return r&&p});if(s.length===0){const o=C?6:5;e.innerHTML=`<tr><td colspan="${o}" class="p-8 text-center text-slate-400 font-bold">Belum ada catatan arus kas yang sesuai.</td></tr>`;return}let n="";s.forEach(o=>{const r=o.tipe==="MASUK",p=r?'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 mr-1.5">MASUK</span>':'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 mr-1.5">KELUAR</span>',l=r?"text-emerald-600 dark:text-emerald-400 font-mono font-black":"text-rose-600 dark:text-rose-400 font-mono font-black",m=r?"+ ":"- ",i=o.bukti_url?`<a href="${c(o.bukti_url)}" target="_blank" class="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg text-[11px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Lihat</a>`:'<span class="text-xs text-slate-400">-</span>',d=!r&&(!!se(o)||String(o.kategori||"").trim().toLowerCase()==="refund peserta"),f=me(String(o.id)),x=d?`<button type="button" onclick="window.openRefundReceiptByCashflow('${f}')" class="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition cursor-pointer" title="Buka Nota Refund / Save PDF / WA">🧾 Nota</button>`:"",b=!C&&d?`<button type="button" onclick="window.openRefundReceiptByCashflow('${f}')" class="ml-2 px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded text-[10px] font-black hover:bg-blue-600 hover:text-white transition cursor-pointer">🧾 Nota</button>`:"",h=C?`<td class="p-4 text-center space-x-1.5 whitespace-nowrap">
                    ${x}
                    <button onclick="window.editCashflow(${o.id})" class="px-2.5 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded-lg text-xs font-bold hover:bg-amber-500 hover:text-white transition cursor-pointer">✏️</button>
                    <button onclick="window.deleteCashflow(${o.id})" class="px-2.5 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition cursor-pointer">🗑️</button>
               </td>`:"";n+=`
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">${c(o.tanggal)}</td>
                <td class="p-4">
                    <div class="flex flex-wrap items-center gap-y-1">
                        ${p}
                        <span class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${c(o.kategori)}</span>
                        ${b}
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 whitespace-normal max-w-md">${c(o.keterangan)}</p>
                </td>
                <td class="p-4 text-xs font-bold text-slate-600 dark:text-slate-300">${c(o.metode||"-")}</td>
                <td class="p-4 text-center">${i}</td>
                <td class="p-4 text-right text-sm ${l}">${m}${u(o.nominal)}</td>
                ${h}
            </tr>
        `}),e.innerHTML=n}function dt(){const e=document.getElementById("formCashflow"),t=document.getElementById("btnSubmitCashflow");document.getElementById("btnCancelEdit").addEventListener("click",Ue),e.addEventListener("submit",async s=>{if(s.preventDefault(),!C){alert("Hanya pembuat event yang dapat mengisi atau mengubah data cashflow.");return}const n=document.getElementById("editCashflowId").value,o=document.getElementById("cfTanggal").value,r=document.getElementById("cfTipe").value,p=document.getElementById("cfKategori").value,l=document.getElementById("cfKeterangan").value.trim(),m=parseFloat(document.getElementById("cfNominal").value),i=document.getElementById("cfMetode").value,d=document.getElementById("cfBuktiFile").files[0];if(!o||!l||isNaN(m)||m<=0){alert("Lengkapi tanggal, keterangan, dan nominal yang valid.");return}if(d&&d.size>2*1024*1024){alert("Ukuran file bukti maksimal 2MB.");return}t.disabled=!0,t.innerText="⏳ Menyimpan...";try{let f=null;if(n){const b=M.find(h=>String(h.id)===String(n));f=b?b.bukti_url:null}if(d){const b=d.name.split(".").pop(),h=`cashflow_${A}_${Date.now()}.${b}`,{error:k}=await P.storage.from("bukti-transaksi").upload(h,d);if(k)throw k;const{data:I}=P.storage.from("bukti-transaksi").getPublicUrl(h);f=I.publicUrl}const x={event_id:A,tanggal:o,tipe:r,kategori:p,keterangan:l,nominal:m,metode:i,bukti_url:f};if(n){const{error:b}=await P.from("event_cashflows").update(x).eq("id",n).eq("event_id",A);if(b)throw b}else{x.created_by=ee;const{error:b}=await P.from("event_cashflows").insert([x]);if(b)throw b}Ue(),await Ne()}catch(f){alert("Gagal menyimpan transaksi: "+f.message)}finally{t.disabled=!1,t.innerText=document.getElementById("editCashflowId").value?"💾 Simpan Perubahan":"💾 Simpan Transaksi"}})}function Ue(){document.getElementById("editCashflowId").value="",document.getElementById("cfTanggal").value=new Date().toISOString().split("T")[0],document.getElementById("cfTipe").value="MASUK",document.getElementById("cfKategori").value="Pendaftaran Peserta",document.getElementById("cfKeterangan").value="",document.getElementById("cfNominal").value="",document.getElementById("cfMetode").value="Transfer Bank",document.getElementById("cfBuktiFile").value="",document.getElementById("formCashflowTitle").innerHTML="<span>➕</span> Catat Arus Kas Event",document.getElementById("btnSubmitCashflow").innerText="💾 Simpan Transaksi",document.getElementById("btnCancelEdit").classList.add("hidden")}window.editCashflow=function(e){if(!C)return;const t=M.find(a=>String(a.id)===String(e));t&&(document.getElementById("editCashflowId").value=t.id,document.getElementById("cfTanggal").value=t.tanggal,document.getElementById("cfTipe").value=t.tipe,document.getElementById("cfKategori").value=t.kategori,document.getElementById("cfKeterangan").value=t.keterangan,document.getElementById("cfNominal").value=t.nominal,document.getElementById("cfMetode").value=t.metode||"Transfer Bank",document.getElementById("cfBuktiFile").value="",document.getElementById("formCashflowTitle").innerHTML="<span>✏️</span> Edit Transaksi Cashflow",document.getElementById("btnSubmitCashflow").innerText="💾 Simpan Perubahan",document.getElementById("btnCancelEdit").classList.remove("hidden"),document.getElementById("sectionInputCashflow").scrollIntoView({behavior:"smooth"}))};window.deleteCashflow=async function(e){if(C&&confirm("Yakin ingin menghapus catatan transaksi ini?"))try{const{error:t}=await P.from("event_cashflows").delete().eq("id",e).eq("event_id",A);if(t)throw t;await Ne()}catch(t){alert("Gagal menghapus transaksi: "+t.message)}};function ut(){const e=document.getElementById("btnExportCashflowExcel");e&&e.addEventListener("click",()=>{if((!M||M.length===0)&&(!H||H.length===0)){alert("Belum ada data cashflow maupun pendaftaran atlet untuk di-export.");return}const t=XLSX.utils.book_new();let a=0,s=0;(M||[]).forEach(i=>{const d=Number(i.nominal)||0;i.tipe==="MASUK"&&(a+=d),i.tipe==="KELUAR"&&(s+=d)});const n=Z+a,o=n-s,r=[{"Komponen Cashflow":"Pemasukan Otomatis (Pendaftaran Lunas)","Nominal (Rp)":Z},{"Komponen Cashflow":"Pemasukan Manual (Input Cashflow)","Nominal (Rp)":a},{"Komponen Cashflow":"TOTAL PEMASUKAN","Nominal (Rp)":n},{"Komponen Cashflow":"TOTAL PENGELUARAN","Nominal (Rp)":s},{"Komponen Cashflow":"SALDO AKHIR (NET)","Nominal (Rp)":o},{"Komponen Cashflow":"Info: Total Refund Peserta (dalam Pengeluaran)","Nominal (Rp)":V},{"Komponen Cashflow":"Info: Net Pendaftaran Lunas (Lunas - Refund)","Nominal (Rp)":Z-V}],p=XLSX.utils.json_to_sheet(r);if(XLSX.utils.book_append_sheet(t,p,"Ringkasan_Arus_Kas"),M&&M.length>0){const i=M.map((f,x)=>({No:x+1,Tanggal:f.tanggal,Jenis:f.tipe==="MASUK"?"Pemasukan":"Pengeluaran",Kategori:f.kategori,Keterangan:f.keterangan,Metode:f.metode||"-",Nominal:Number(f.nominal)||0,"Link Bukti":f.bukti_url||"-"})),d=XLSX.utils.json_to_sheet(i);XLSX.utils.book_append_sheet(t,d,"Cashflow_Event")}if(H&&H.length>0){const i=H.map((b,h)=>({No:h+1,"Nama Klub":b.clubName,"Total Atlet":b.uniqueAthletes.size,"Atlet Lunas":b.lunasAthletes.size,"Atlet Belum Lunas":b.unpaidAthletes.size,"Total Nomor Lomba":b.totalNomor,"Bayar Lunas (Rp)":b.lunasRp,"Keranjang / Pending (Rp)":b.menungguRp+b.keranjangRp,"Total Tagihan (Rp)":b.totalRp})),d=XLSX.utils.json_to_sheet(i);XLSX.utils.book_append_sheet(t,d,"Pendapatan_Per_Klub");const f=Y.map((b,h)=>({No:h+1,Klub:b.klub_asal||"-","Nama Atlet":b.nama_peserta||"-","F1 ID":b.f1_id||"TAMU",KU:b.kelompok_umur||"-",Gender:b.gender||"-","Jumlah Nomor":Array.isArray(b.nomor_lomba)?b.nomor_lomba.length:0,"Nomor Lomba":q(b.nomor_lomba),"Status Pembayaran":b.status_pembayaran||"Belum Bayar","Biaya (Rp)":Number(b.total_biaya)||0})),x=XLSX.utils.json_to_sheet(f);XLSX.utils.book_append_sheet(t,x,"Detail_Register_Atlet")}const l=le().map((i,d)=>{const f=Number(i.total_biaya)||0,x=G(i.id);return{No:d+1,"Nama Atlet":i.nama_peserta||"-","F1 ID":i.f1_id||"TAMU",Klub:i.klub_asal||"Tanpa Nama Klub",KU:i.kelompok_umur||"-",Gender:i.gender||"-","Nomor Lomba":q(i.nomor_lomba),"Biaya Lunas (Rp)":f,"Total Refund (Rp)":x.totalRefund,"Sisa Bersih (Rp)":f-x.totalRefund,"Status Refund":oe(f,x.totalRefund).label}});if(l.length>0){const i=XLSX.utils.json_to_sheet(l);XLSX.utils.book_append_sheet(t,i,"Refund_Per_Nama_Lunas")}const m=(j||`Event_${A}`).replace(/[^a-zA-Z0-9_-]/g,"_");XLSX.writeFile(t,`Cashflow_${m}.xlsx`)})}
