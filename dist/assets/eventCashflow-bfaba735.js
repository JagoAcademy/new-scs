import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as M}from"./supabase-d7f51e06.js";let T=null,Z=null,_=!1,j="",k=null,K=[],et=[],P=[],xt=new Set,W=0,X=0,dt=0,rt=new Map,it=new Set,O=null;const Bt=/\[REFUND_REG:([^\]]+)\]/i;function Pt(){const t=new Date;return new Date(t.getTime()-t.getTimezoneOffset()*6e4).toISOString().split("T")[0]}function wt(t){const e=String((t==null?void 0:t.keterangan)||"").match(Bt);return e?e[1].trim():null}function yt(t){return String(t||"").replace(Bt,"").trim()}function V(t){return rt.get(String(t))||{totalRefund:0,entries:[]}}function at(){return et.filter(t=>String(t.status_pembayaran||"").trim()==="Lunas").sort((t,e)=>{const a=String(t.nama_peserta||"").localeCompare(String(e.nama_peserta||""),"id",{sensitivity:"base"});return a!==0?a:String(t.klub_asal||"").localeCompare(String(e.klub_asal||""),"id",{sensitivity:"base"})})}function Nt(){rt=new Map,X=0,dt=0;const t=new Set(at().map(e=>String(e.id)));(K||[]).forEach(e=>{if(String(e.tipe||"").trim()!=="KELUAR")return;const a=Number(e.nominal)||0,o=wt(e),s=String(e.kategori||"").trim().toLowerCase()==="refund peserta";if(o){const l=String(o);rt.has(l)||rt.set(l,{totalRefund:0,entries:[]});const r=rt.get(l);r.totalRefund+=a,r.entries.push(e),X+=a,t.has(l)||(dt+=a)}else s&&(X+=a,dt+=a)})}function tt(t,e){return e<=0?{key:"BELUM",label:"Belum Refund",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">Belum Refund</span>'}:t<=0||e>t?{key:"FULL",label:"Over Refund",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">Over Refund</span>'}:e>=t?{key:"FULL",label:"Sudah Refund",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">Sudah Refund</span>'}:{key:"SEBAGIAN",label:"Refund Sebagian",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">Refund Sebagian</span>'}}function _t(){const t=document.getElementById("filterRefundClub");if(!t)return;const e=t.value||"ALL",a=new Set;at().forEach(s=>{a.add(String(s.klub_asal||"").trim()||"Tanpa Nama Klub")});const o=Array.from(a).sort((s,l)=>s.localeCompare(l,"id",{sensitivity:"base"}));t.innerHTML=`<option value="ALL">Semua Klub (${o.length})</option>`+o.map(s=>`<option value="${m(s)}">${m(s)}</option>`).join(""),e==="ALL"||o.includes(e)?t.value=e:t.value="ALL"}function Dt(){var o,s,l;const t=((o=document.getElementById("filterRefundStatus"))==null?void 0:o.value)||"ALL",e=((s=document.getElementById("filterRefundClub"))==null?void 0:s.value)||"ALL",a=(((l=document.getElementById("searchRefundName"))==null?void 0:l.value)||"").toLowerCase().trim();return at().filter(r=>{const c=Number(r.total_biaya)||0,u=V(r.id),f=tt(c,u.totalRefund).key,n=String(r.klub_asal||"").trim()||"Tanpa Nama Klub";if(t==="BELUM"&&f!=="BELUM"||t==="SUDAH_ADA"&&u.totalRefund<=0||t==="SEBAGIAN"&&f!=="SEBAGIAN"||t==="FULL"&&f!=="FULL"||e!=="ALL"&&n!==e)return!1;if(a){const p=String(r.nama_peserta||"").toLowerCase().includes(a),g=n.toLowerCase().includes(a),w=String(r.f1_id||"").toLowerCase().includes(a);if(!p&&!g&&!w)return!1}return!0})}window.toggleRefundDetail=function(t){const e=decodeURIComponent(t);it.has(e)?it.delete(e):it.add(e),J()};function J(){const t=document.getElementById("refundLunasTableBody"),e=document.getElementById("refundLunasTableFoot"),a=document.getElementById("refundSummaryBadge");if(!t||!e)return;const o=at();let s=0,l=0,r=0,c=0;o.forEach(h=>{const $=Number(h.total_biaya)||0,y=V(h.id),E=tt($,y.totalRefund).key;s+=$,l+=y.totalRefund,E==="FULL"&&r++,E==="SEBAGIAN"&&c++});const u=document.getElementById("refundStatTotalLunasRp"),f=document.getElementById("refundStatTotalLunasSub"),n=document.getElementById("refundStatTotalRefundRp"),p=document.getElementById("refundStatTotalRefundSub"),g=document.getElementById("refundStatNetLunasRp"),w=document.getElementById("refundStatNetLunasSub");if(u&&(u.innerText=d(s)),f&&(f.innerText=`${o.length} registrasi lunas`),n&&(n.innerText=d(X)),p){let h=`${r} full • ${c} sebagian`;dt>0&&(h+=` (+ ${d(dt)} tanpa tautan nama)`),p.innerText=h}g&&(g.innerText=d(s-X)),w&&(w.innerText=`Lunas (${d(s)}) - Refund`);const i=Dt();if(a&&(a.innerText=`${i.length} Nama`),i.length===0){t.innerHTML='<tr><td colspan="9" class="p-8 text-center text-slate-400 font-bold">Belum ada peserta berstatus Lunas yang sesuai filter.</td></tr>',e.innerHTML="";return}let v=0,L=0,B=0,A=0,b=0,x="";i.forEach((h,$)=>{const y=Number(h.total_biaya)||0,E=V(h.id),I=E.totalRefund,C=Math.max(0,y-I),R=y-I,U=tt(y,I),D=String(h.klub_asal||"").trim()||"Tanpa Nama Klub",S=Y(h.nomor_lomba),G=Lt(String(h.id)),q=E.entries.length>0,nt=it.has(String(h.id));v+=y,L+=I,B+=R,U.key==="FULL"&&A++,U.key==="SEBAGIAN"&&b++;const pt=q?`<button type="button" onclick="window.toggleRefundDetail('${G}')" class="mt-1 inline-block text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30 px-2 py-0.5 rounded-md border border-rose-200 dark:border-rose-800 cursor-pointer">${nt?"Tutup Log ▲":`Log (${E.entries.length}) ▾`}</button>`:"";let z=[];if(_&&C>0?z.push(`<button type="button" onclick="window.openRefundModal('${G}')" class="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-black transition cursor-pointer">💸 Refund</button>`):C<=0&&I>0?z.push('<span class="inline-block px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 text-[10px] font-black border border-rose-200 dark:border-rose-800">Selesai</span>'):!_&&!q?z.push(`<span class="text-[11px] text-slate-400">${y<=0?"Rp 0":"Read-only"}</span>`):y<=0&&!q&&z.push('<span class="text-[11px] text-slate-400">Rp 0</span>'),q&&z.push(`<button type="button" onclick="window.copyRefundWa('${G}')" class="px-2 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-black cursor-pointer" title="Salin konfirmasi WA">📋 WA</button>`),x+=`
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${$+1}</td>
                <td class="p-4">
                    <div class="text-xs font-black text-slate-800 dark:text-slate-100 uppercase">${m(h.nama_peserta)}</div>
                    <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${m(h.f1_id||"TAMU")}</span>
                        ${pt}
                    </div>
                </td>
                <td class="p-4 text-xs font-bold text-slate-700 dark:text-slate-200">${m(D)}</td>
                <td class="p-4 whitespace-normal max-w-[220px]">
                    <div class="text-[11px] font-bold text-slate-700 dark:text-slate-200">${m(h.kelompok_umur||"-")} • ${m(h.gender||"-")}</div>
                    <div class="text-[10px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">${m(S)}</div>
                </td>
                <td class="p-4 text-right font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">${d(y)}</td>
                <td class="p-4 text-right font-mono text-xs font-black ${I>0?"text-rose-600 dark:text-rose-400":"text-slate-400"}">${I>0?"-":""}${d(I)}</td>
                <td class="p-4 text-right font-mono text-xs font-black ${R<0?"text-purple-600 dark:text-purple-400":"text-slate-800 dark:text-slate-100"}">${d(R)}</td>
                <td class="p-4 text-center">${U.badgeHtml}</td>
                <td class="p-4 text-center">
                    <div class="flex items-center justify-center gap-1.5">${z.join("")}</div>
                </td>
            </tr>
        `,nt&&q){const st=E.entries.map(H=>{const bt=yt(H.keterangan),ot=H.bukti_url?`<a href="${m(H.bukti_url)}" target="_blank" class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded text-[10px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Bukti</a>`:'<span class="text-[10px] text-slate-400">-</span>',gt=m(String(H.id)),ft=_?`<td class="py-2 px-3 text-center space-x-1">
                            <button type="button" onclick="window.editCashflow('${gt}')" class="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded text-[10px] font-bold cursor-pointer">✏️</button>
                            <button type="button" onclick="window.deleteCashflow('${gt}')" class="px-2 py-0.5 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded text-[10px] font-bold cursor-pointer">🗑️</button>
                       </td>`:"";return`
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0 text-[11px]">
                        <td class="py-2 px-3 font-mono font-bold text-slate-600 dark:text-slate-300">${m(H.tanggal)}</td>
                        <td class="py-2 px-3 text-slate-700 dark:text-slate-200 whitespace-normal max-w-md">${m(bt)}</td>
                        <td class="py-2 px-3 text-slate-600 dark:text-slate-300 font-bold">${m(H.metode||"-")}</td>
                        <td class="py-2 px-3 text-center">${ot}</td>
                        <td class="py-2 px-3 text-right font-mono font-black text-rose-600 dark:text-rose-400">-${d(H.nominal)}</td>
                        ${ft}
                    </tr>
                `}).join("");x+=`
                <tr class="bg-rose-50/40 dark:bg-slate-900/60">
                    <td colspan="9" class="p-3 sm:p-4">
                        <div class="text-[10px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-2">
                            Riwayat Transaksi Refund — ${m(h.nama_peserta)} (${E.entries.length} transaksi)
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
                                        ${_?'<th class="py-2 px-3 font-bold text-center">Aksi</th>':""}
                                    </tr>
                                </thead>
                                <tbody>${st}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `}}),t.innerHTML=x,e.innerHTML=`
        <tr>
            <td colspan="4" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${i.length} Nama Lunas)</td>
            <td class="p-4 text-right font-mono text-xs text-emerald-600 dark:text-emerald-400">${d(v)}</td>
            <td class="p-4 text-right font-mono text-xs text-rose-600 dark:text-rose-400">${L>0?"-":""}${d(L)}</td>
            <td class="p-4 text-right font-mono text-xs text-slate-900 dark:text-white">${d(B)}</td>
            <td colspan="2" class="p-4 text-center text-[11px] text-slate-600 dark:text-slate-300">${A} Full • ${b} Sebagian</td>
        </tr>
    `}window.openRefundModal=function(t){if(!_){alert("Hanya pembuat event (Event Maker) yang dapat memproses refund.");return}const e=decodeURIComponent(t),a=et.find(c=>String(c.id)===String(e));if(!a||String(a.status_pembayaran||"").trim()!=="Lunas"){alert("Data pendaftaran berstatus Lunas tidak ditemukan.");return}const o=Number(a.total_biaya)||0,s=V(a.id),l=Math.max(0,o-s.totalRefund);if(l<=0){alert("Pendaftaran ini sudah direfund penuh (sisa Rp 0).");return}O={reg:a,biaya:o,refunded:s.totalRefund,sisa:l},document.getElementById("refundRegId").value=a.id,document.getElementById("refundInfoNama").innerText=a.nama_peserta||"-",document.getElementById("refundInfoMeta").innerText=`${a.klub_asal||"Tanpa Nama Klub"} • ID: ${a.f1_id||"TAMU"} • ${a.kelompok_umur||"-"} (${a.gender||"-"})`,document.getElementById("refundInfoBiaya").innerText=d(o),document.getElementById("refundInfoSudah").innerText=d(s.totalRefund),document.getElementById("refundInfoSisa").innerText=d(l),document.getElementById("refundTanggal").value=Pt(),document.getElementById("refundMetode").value="Transfer Bank";const r=document.getElementById("refundNominal");r.value=l,r.max=l,document.getElementById("refundNominalHint").innerText=`Maksimal refund: ${d(l)}`,document.getElementById("refundRekening").value="",document.getElementById("refundAlasan").value="",document.getElementById("refundBuktiFile").value="",document.getElementById("refundModal").classList.remove("hidden")};function lt(){var t;(t=document.getElementById("refundModal"))==null||t.classList.add("hidden"),O=null}function Ht(){var a,o,s,l;const t=document.getElementById("refundModal"),e=document.getElementById("formRefund");!t||!e||((a=document.getElementById("btnCloseRefundModal"))==null||a.addEventListener("click",lt),(o=document.getElementById("btnCancelRefundModal"))==null||o.addEventListener("click",lt),t.addEventListener("click",r=>{r.target===t&&lt()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&!t.classList.contains("hidden")&&lt()}),(s=document.getElementById("btnRefundPresetFull"))==null||s.addEventListener("click",()=>{O&&(document.getElementById("refundNominal").value=O.sisa)}),(l=document.getElementById("btnRefundPresetHalf"))==null||l.addEventListener("click",()=>{O&&(document.getElementById("refundNominal").value=Math.max(1,Math.round(O.sisa/2)))}),e.addEventListener("submit",async r=>{if(r.preventDefault(),!_){alert("Hanya pembuat event yang dapat menyimpan refund.");return}if(!O)return;const{reg:c,sisa:u}=O,f=document.getElementById("refundTanggal").value,n=document.getElementById("refundMetode").value,p=parseFloat(document.getElementById("refundNominal").value),g=document.getElementById("refundRekening").value.trim(),w=document.getElementById("refundAlasan").value.trim(),i=document.getElementById("refundBuktiFile").files[0];if(!f||!w||isNaN(p)||p<=0){alert("Lengkapi tanggal, nominal valid, dan alasan refund.");return}if(p>u){alert(`Nominal refund melebihi sisa yang bisa direfund (${d(u)}).`);return}if(i&&i.size>2*1024*1024){alert("Ukuran file bukti maksimal 2MB.");return}const v=document.getElementById("btnSubmitRefund");v.disabled=!0,v.innerText="⏳ Menyimpan...";try{let L=null;if(i){const h=(i.name.split(".").pop()||"jpg").replace(/[^a-zA-Z0-9]/g,"").toLowerCase(),$=String(c.id).replace(/[^a-zA-Z0-9_-]/g,""),y=`refund_${T}_${$}_${Date.now()}.${h}`,{error:E}=await M.storage.from("bukti-transaksi").upload(y,i);if(E)throw E;const{data:I}=M.storage.from("bukti-transaksi").getPublicUrl(y);L=I.publicUrl}const B=String(c.klub_asal||"").trim()||"Tanpa Nama Klub",A=[`[REFUND_REG:${c.id}] Refund ${c.nama_peserta} (${B})`];g&&A.push(`Tujuan: ${g}`),A.push(`Alasan: ${w}`);const b={event_id:T,tanggal:f,tipe:"KELUAR",kategori:"Refund Peserta",keterangan:A.join(" | "),nominal:p,metode:n,bukti_url:L,created_by:Z},{error:x}=await M.from("event_cashflows").insert([b]);if(x)throw x;it.add(String(c.id)),lt(),await vt(),alert(`Refund ${d(p)} untuk ${c.nama_peserta} berhasil dicatat.`)}catch(L){alert("Gagal menyimpan refund: "+L.message)}finally{v.disabled=!1,v.innerText="💾 Simpan Refund"}}))}window.copyRefundWa=async function(t){var f;const e=decodeURIComponent(t),a=et.find(n=>String(n.id)===String(e));if(!a)return;const o=Number(a.total_biaya)||0,s=V(a.id),l=tt(o,s.totalRefund),r=(((f=document.getElementById("invoiceCustomIssuer"))==null?void 0:f.value)||"").trim()||`Panitia ${j||"Event"}`,c=["*KONFIRMASI REFUND PESERTA*",`Event: *${j}*`,`Nama Atlet: *${a.nama_peserta}* (ID: ${a.f1_id||"TAMU"})`,`Klub: ${a.klub_asal||"Tanpa Nama Klub"}`,`KU / Gender: ${a.kelompok_umur||"-"} • ${a.gender||"-"}`,`Nomor Lomba: ${Y(a.nomor_lomba)}`,"",`• Biaya Lunas: ${d(o)}`,`• Total Refund: *${d(s.totalRefund)}*`,`• Sisa Bersih: ${d(o-s.totalRefund)}`,`• Status: ${l.label}`];s.entries.length>0&&(c.push(""),c.push("*Rincian Transaksi Refund:*"),s.entries.forEach((n,p)=>{c.push(`${p+1}. ${n.tanggal} — ${d(n.nominal)} (${n.metode||"-"}) | ${yt(n.keterangan)}`)})),c.push(""),c.push(`Salam,
${r}`);const u=await Et(c.join(`
`));alert(u?`Konfirmasi refund "${a.nama_peserta}" berhasil disalin untuk WhatsApp.`:"Gagal menyalin otomatis ke clipboard.")};function Ft(){const t=document.getElementById("btnExportRefundExcel");t&&t.addEventListener("click",()=>{const e=at();if(e.length===0){alert("Belum ada peserta berstatus Lunas untuk di-export.");return}const a=XLSX.utils.book_new(),o=e.map((r,c)=>{const u=Number(r.total_biaya)||0,f=V(r.id),n=tt(u,f.totalRefund).label;return{No:c+1,"Nama Atlet":r.nama_peserta||"-","F1 ID":r.f1_id||"TAMU",Klub:r.klub_asal||"Tanpa Nama Klub",KU:r.kelompok_umur||"-",Gender:r.gender||"-","Nomor Lomba":Y(r.nomor_lomba),"Biaya Lunas (Rp)":u,"Total Refund (Rp)":f.totalRefund,"Sisa Bersih (Rp)":u-f.totalRefund,"Status Refund":n,"Jml Transaksi Refund":f.entries.length,"Rincian Refund":f.entries.map(p=>`${p.tanggal} ${d(p.nominal)} (${p.metode||"-"}): ${yt(p.keterangan)}`).join(" || ")||"-"}});XLSX.utils.book_append_sheet(a,XLSX.utils.json_to_sheet(o),"Refund_Per_Nama_Lunas");const s=(K||[]).filter(r=>r.tipe==="KELUAR"&&(wt(r)||String(r.kategori||"").trim().toLowerCase()==="refund peserta")).map((r,c)=>({No:c+1,Tanggal:r.tanggal,"ID Registrasi":wt(r)||"-",Keterangan:yt(r.keterangan),Metode:r.metode||"-","Nominal Refund (Rp)":Number(r.nominal)||0,"Link Bukti":r.bukti_url||"-"}));s.length>0&&XLSX.utils.book_append_sheet(a,XLSX.utils.json_to_sheet(s),"Log_Transaksi_Refund");const l=(j||`Event_${T}`).replace(/[^a-zA-Z0-9_-]/g,"_");XLSX.writeFile(a,`Refund_Lunas_${l}.xlsx`)})}let F={type:"club",clubKey:null,mode:"ALL"};function d(t){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",minimumFractionDigits:0,maximumFractionDigits:0}).format(Number(t)||0)}function m(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Lt(t){return encodeURIComponent(String(t||"")).replace(/'/g,"%27")}function Q(t,e=!1){if(!t)return"-";const a=new Date(t);if(isNaN(a.getTime()))return String(t);const o={day:"numeric",month:"long",year:"numeric"};return e&&(o.weekday="long"),a.toLocaleDateString("id-ID",o)}function Tt(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e&&e!=="ESTAFET-VVIP")return`F1:${e}`;const a=String(t.nama_peserta||"").trim().toLowerCase(),o=String(t.klub_asal||"").trim().toLowerCase(),s=String(t.kelompok_umur||"").trim().toLowerCase(),l=String(t.gender||"").trim().toLowerCase();return`GUEST:${a}|${o}|${s}|${l}`}function Y(t){return!Array.isArray(t)||t.length===0?"-":t.map(e=>typeof e=="object"&&e!==null?e.gaya:e).filter(Boolean).join(", ")||"-"}function ct(t){const e=String(t||"").trim();return e==="Lunas"?{key:"LUNAS",label:"Lunas",sortOrder:1,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">Lunas</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">Lunas</span>'}:e==="Menunggu Konfirmasi"?{key:"MENUNGGU",label:"Menunggu Konfirmasi",sortOrder:2,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">Menunggu Konfirmasi</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">Menunggu Konfirmasi</span>'}:{key:"KERANJANG",label:"Belum Bayar / Keranjang",sortOrder:3,badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">Belum Bayar</span>',darkBadgeHtml:'<span class="px-2 py-0.5 rounded text-[10px] font-black bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Keranjang</span>'}}function Gt(){const t=(k==null?void 0:k.config)||{},e=t.nama_bank||t.bank_name||t.bank||"",a=t.no_rekening||t.rekening||t.bank_account||"",o=t.atas_nama||t.nama_rekening||t.account_name||"";return e||a||o?`Pembayaran transfer ke: ${[e,a,o?`a.n. ${o}`:""].filter(Boolean).join(" - ")}`:t.info_pembayaran?String(t.info_pembayaran).trim():""}function zt(){const t=(k==null?void 0:k.config)||{},e=[k==null?void 0:k.kota,k==null?void 0:k.provinsi].filter(Boolean).join(", ");return[t.nama_kolam||"",e].filter(Boolean).join(" - ")}function Xt(){const t=(k==null?void 0:k.start_date)||(k==null?void 0:k.event_date)||(k==null?void 0:k.tanggal),e=k==null?void 0:k.end_date;return t?e&&e!==t?`${Q(t)} s/d ${Q(e)}`:Q(t,!0):""}function Rt(t,e,a=!1){const o=new Date().getFullYear(),s=String(T||"EV").replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()||"EV";if(a)return`RKP/${o}/${s}/ALL`;const l=String(t||"CLUB").replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()||"CLUB";return`${e==="LUNAS"?"KWT":e==="UNPAID"?"TAG":"INV"}/${o}/${s}/${l}`}function kt(t){const e=t.menungguRp+t.keranjangRp;return t.lunasRp>0&&e===0&&t.unpaidAthletes.size===0?{key:"LUNAS",label:"LUNAS",stampClass:"border-emerald-600 text-emerald-700 bg-emerald-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">LUNAS</span>'}:t.lunasRp>0&&(e>0||t.unpaidAthletes.size>0)?{key:"SEBAGIAN",label:"SEBAGIAN LUNAS",stampClass:"border-blue-600 text-blue-700 bg-blue-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-blue-100 text-blue-800 border border-blue-200">SEBAGIAN LUNAS</span>'}:t.menungguRp>0&&t.keranjangRp===0?{key:"MENUNGGU",label:"MENUNGGU VERIFIKASI",stampClass:"border-amber-600 text-amber-700 bg-amber-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">MENUNGGU VERIFIKASI</span>'}:{key:"BELUM",label:"BELUM LUNAS",stampClass:"border-rose-600 text-rose-700 bg-rose-50",badgeHtml:'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">BELUM LUNAS</span>'}}function ht(){var a,o;const t=((a=document.getElementById("filterClubRevenueStatus"))==null?void 0:a.value)||"ALL",e=(((o=document.getElementById("searchClubRevenue"))==null?void 0:o.value)||"").toLowerCase().trim();return P.filter(s=>{const l=s.menungguRp+s.keranjangRp;if(t==="LUNAS_ADA"&&s.lunasRp<=0||t==="BELUM_LUNAS"&&l<=0&&s.unpaidAthletes.size===0)return!1;if(e){const r=s.clubName.toLowerCase().includes(e),c=s.registrations.some(u=>String(u.nama_peserta||"").toLowerCase().includes(e));if(!r&&!c)return!1}return!0})}async function Et(t){if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(t),!0}catch{}const e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.left="-9999px",e.style.top="0",document.body.appendChild(e),e.focus(),e.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return document.body.removeChild(e),a}document.addEventListener("DOMContentLoaded",async()=>{var p,g,w;const t=document.getElementById("btnToggleView"),e=document.getElementById("viewportMeta"),a=document.getElementById("iconDesktop"),o=document.getElementById("iconMobile");let s=localStorage.getItem("scs_desktop_mode")==="true";function l(){s?(e.setAttribute("content","width=1280"),a&&a.classList.add("hidden"),o&&o.classList.remove("hidden")):(e.setAttribute("content","width=device-width, initial-scale=1.0"),a&&a.classList.remove("hidden"),o&&o.classList.add("hidden"))}l(),t&&t.addEventListener("click",()=>{s=!s,localStorage.setItem("scs_desktop_mode",s),l()});const r=document.getElementById("btnToggleDark"),c=document.getElementById("iconMoon"),u=document.getElementById("iconSun");if((localStorage.getItem("theme")==="dark"||!("theme"in localStorage)&&window.matchMedia("(prefers-color-scheme: dark)").matches)&&(document.documentElement.classList.add("dark"),c&&c.classList.add("hidden"),u&&u.classList.remove("hidden")),r&&r.addEventListener("click",()=>{document.documentElement.classList.toggle("dark");const i=document.documentElement.classList.contains("dark");localStorage.setItem("theme",i?"dark":"light"),c&&c.classList.toggle("hidden",i),u&&u.classList.toggle("hidden",!i)}),T=new URLSearchParams(window.location.search).get("id"),!T){alert("ID Event tidak ditemukan! Mengembalikan ke Dashboard Utama."),window.location.replace("/dashboard.html");return}const n=document.getElementById("btnBackToEvent");n&&(n.href=`/event-dashboard.html?id=${T}`);try{const{data:{session:i}}=await M.auth.getSession();if(!i){alert("Akses ditolak! Silakan login terlebih dahulu."),window.location.replace("/auth.html");return}Z=i.user.id;const v=i.user.email,{data:L,error:B}=await M.from("events").select("*").eq("id",T).single();if(B||!L)throw new Error("Event tidak ditemukan.");if(k=L,L.owner_id===Z)_=!0;else if(L.club_id){const{data:R}=await M.from("clubs").select("owner_id").eq("id",L.club_id).maybeSingle();R&&R.owner_id===Z&&(_=!0)}let A=!1,b="Kolaborator";const{data:x}=await M.from("event_collaborators").select("id, role").eq("event_id",T).eq("user_id",Z).maybeSingle();if(x&&(A=!0,b=x.role||"Kolaborator"),!(_||A||v==="radityaraja@gmail.com")){alert("🛑 Akses Ditolak! Hanya pembuat event dan kolaborator terdaftar yang dapat melihat cashflow event ini."),window.location.replace("/dashboard.html");return}j=L.event_name,document.getElementById("cfEventName").innerText=L.event_name,document.getElementById("cfEventSubdomain").innerText=`${L.subdomain}.f1swimming.com`;const y=document.getElementById("roleBadge"),E=document.getElementById("sectionInputCashflow"),I=document.getElementById("collabReadOnlyNotice"),C=document.getElementById("thAksiCashflow");_?(y.innerText="👑 Event Maker (Full Akses)",y.className="px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",E.classList.remove("hidden"),C.classList.remove("hidden"),document.getElementById("cfTanggal").value=new Date().toISOString().split("T")[0]):(y.innerText=`👁️ Mode Lihat (${b})`,y.className="px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800",E.classList.add("hidden"),C.classList.add("hidden"),I.classList.remove("hidden")),document.getElementById("filterTipeCashflow").addEventListener("change",$t),document.getElementById("searchCashflow").addEventListener("input",$t),document.getElementById("filterClubRevenueStatus").addEventListener("change",mt),document.getElementById("searchClubRevenue").addEventListener("input",mt),(p=document.getElementById("filterRefundStatus"))==null||p.addEventListener("change",J),(g=document.getElementById("filterRefundClub"))==null||g.addEventListener("change",J),(w=document.getElementById("searchRefundName"))==null||w.addEventListener("input",J),Ht(),Ft(),Vt(),_&&Zt(),Jt(),await qt(),await vt()}catch(i){alert("Gagal memuat halaman cashflow: "+i.message)}});async function qt(){const t=document.getElementById("clubRevenueTableBody");try{const{data:e,error:a}=await M.from("event_registrations").select("id, f1_id, nama_peserta, klub_asal, kelompok_umur, gender, nomor_lomba, total_biaya, status_pembayaran, created_at").eq("event_id",T).order("created_at",{ascending:!1});if(a)throw a;et=e||[],Ot(),Nt(),Mt(),mt(),_t(),J()}catch(e){t&&(t.innerHTML=`<tr><td colspan="8" class="p-8 text-center text-red-500 font-bold">Gagal memuat data pendaftaran atlet: ${m(e.message)}</td></tr>`)}}function Ot(){let t=0,e=0;const a=new Set;let o=0;const s=new Set;let l=0,r=0;const c=new Set;let u=0,f=0;const n=new Map;et.forEach(b=>{const x=Number(b.total_biaya)||0,$=(Array.isArray(b.nomor_lomba)?b.nomor_lomba:[]).length,y=Tt(b),E=String(b.gender||"").trim()==="Regu/Tim"||String(b.f1_id||"").trim().toUpperCase()==="ESTAFET-VVIP",I=String(b.status_pembayaran||"").trim(),C=I==="Lunas",R=I==="Menunggu Konfirmasi";C?(t+=x,e+=$,a.add(y),E||(u+=$)):R?(o+=x,s.add(y),E||(u+=$)):(l+=x,r+=$,c.add(y),E||(f+=$));const U=String(b.klub_asal||"").trim()||"Tanpa Nama Klub",D=U.toLowerCase();n.has(D)||n.set(D,{clubKey:D,clubName:U,uniqueAthletes:new Set,lunasAthletes:new Set,unpaidAthletes:new Set,totalNomor:0,lunasNomor:0,menungguNomor:0,keranjangNomor:0,lunasRp:0,menungguRp:0,keranjangRp:0,totalRp:0,registrations:[]});const S=n.get(D);S.uniqueAthletes.add(y),S.totalNomor+=$,S.totalRp+=x,S.registrations.push(b),C?(S.lunasRp+=x,S.lunasNomor+=$,S.lunasAthletes.add(y)):R?(S.menungguRp+=x,S.menungguNomor+=$,S.unpaidAthletes.add(y)):(S.keranjangRp+=x,S.keranjangNomor+=$,S.unpaidAthletes.add(y))}),W=t,document.getElementById("statKuotaTerjualRp").innerText=d(t);let p=`${a.size} atlet • ${e} nomor lunas`;o>0&&(p+=` (+ ${d(o)} menunggu konfirmasi)`),document.getElementById("statKuotaTerjualSub").innerText=p,document.getElementById("statKuotaKeranjangRp").innerText=d(l),document.getElementById("statKuotaKeranjangSub").innerText=`${c.size} atlet • ${r} nomor di keranjang`;const g=Array.isArray(k==null?void 0:k.config_gaya)?k.config_gaya:[],w=Array.isArray(k==null?void 0:k.config_ku)?k.config_ku:[],i=(k==null?void 0:k.config)||{};let v=0;g.forEach(b=>{(Array.isArray(b.jarak)?b.jarak:[]).forEach(h=>{if(h.aktif===!1)return;const $=Number(h.kuota||0);if($<=0)return;if((h.tipe_kuota||"per_ku_gender")==="total_nomor")v+=$;else{const E=Array.isArray(h.blacklist_ku)?h.blacklist_ku.map(R=>String(R||"").trim().toLowerCase()):[],I=w.filter(R=>!E.includes(String(R.nama||"").trim().toLowerCase())),C=I.length>0?I.length:1;v+=$*C*2}})});let L=Number(i.tarif_tambahan??i.biaya_normal??0)||0;if(L<=0&&Array.isArray(i.tarif_individu)&&i.tarif_individu.length>0){const b=i.tarif_individu.map(x=>({qty:Number(x.qty)||0,price:Number(x.price)||0})).filter(x=>x.qty>0&&x.price>0).sort((x,h)=>x.qty-h.qty);b.length>0&&(L=Math.round(b[0].price/b[0].qty))}const B=document.getElementById("statKuotaBisaDijualRp"),A=document.getElementById("statKuotaBisaDijualSub");if(v>0){const b=Math.max(0,v-u),x=b*L;B.innerText=d(x);let h=`Sisa ${b} dari ${v} slot (@ ${d(L)})`;f>0&&(h+=` • ${f} di keranjang`),A.innerText=h}else B.innerText=d(0),A.innerText="Kuota nomor belum diatur di Settings Lomba";P=Array.from(n.values()).sort((b,x)=>x.lunasRp!==b.lunasRp?x.lunasRp-b.lunasRp:x.totalRp!==b.totalRp?x.totalRp-b.totalRp:b.clubName.localeCompare(x.clubName,"id"))}window.toggleClubDetail=function(t){const e=decodeURIComponent(t);xt.has(e)?xt.delete(e):xt.add(e),mt()};function mt(){const t=document.getElementById("clubRevenueTableBody"),e=document.getElementById("clubRevenueTableFoot"),a=document.getElementById("clubRevenueSummaryBadge");if(!t||!e)return;const o=ht();if(a&&(a.innerText=`${o.length} Klub`),o.length===0){t.innerHTML='<tr><td colspan="8" class="p-8 text-center text-slate-400 font-bold">Belum ada data pendaftaran atlet/klub yang sesuai.</td></tr>',e.innerHTML="";return}let s=0,l=0,r=0,c=0,u=0,f="";o.forEach((n,p)=>{const g=n.uniqueAthletes.size,w=n.menungguRp+n.keranjangRp,i=xt.has(n.clubKey),v=Lt(n.clubKey),L=n.registrations.filter(A=>String(A.status_pembayaran||"").trim()==="Lunas").length,B=n.registrations.length-L;if(s+=g,l+=n.totalNomor,r+=n.lunasRp,c+=w,u+=n.totalRp,f+=`
            <tr onclick="window.toggleClubDetail('${v}')" class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors cursor-pointer">
                <td class="p-4 text-xs font-mono font-bold text-slate-400">${p+1}</td>
                <td class="p-4">
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-black text-slate-800 dark:text-slate-100">${m(n.clubName)}</span>
                        <span class="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">
                            ${i?"Tutup ▲":"Detail Atlet ▾"}
                        </span>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-black bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                        ${g} Atlet
                    </span>
                    <div class="text-[10px] text-slate-400 mt-1 font-medium">
                        ${n.lunasAthletes.size} Lunas${n.unpaidAthletes.size>0?` • ${n.unpaidAthletes.size} Belum`:""}
                    </div>
                </td>
                <td class="p-4 text-center text-xs font-bold text-slate-600 dark:text-slate-300">${n.totalNomor} Nomor</td>
                <td class="p-4 text-right font-mono text-sm font-black text-emerald-600 dark:text-emerald-400">${d(n.lunasRp)}</td>
                <td class="p-4 text-right font-mono text-xs font-bold ${w>0?"text-amber-600 dark:text-amber-400":"text-slate-400"}">${d(w)}</td>
                <td class="p-4 text-right font-mono text-sm font-black text-slate-800 dark:text-slate-100">${d(n.totalRp)}</td>
                <td class="p-4 text-center">
                    <button type="button" onclick="event.stopPropagation(); window.openClubInvoice('${v}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[11px] font-black transition cursor-pointer">
                        🖨️ Nota
                    </button>
                </td>
            </tr>
        `,i){const A=n.registrations.map(b=>{const x=ct(b.status_pembayaran),h=Y(b.nomor_lomba),$=String(b.status_pembayaran||"").trim()==="Lunas",y=V(b.id),E=Number(b.total_biaya)||0,I=Math.max(0,E-y.totalRefund),C=Lt(String(b.id)),R=y.totalRefund>0?`<div class="mt-1 text-[9px] font-black text-rose-600 dark:text-rose-400">Refund: -${d(y.totalRefund)}</div>`:"",U=_&&$&&I>0?`<button type="button" onclick="event.stopPropagation(); window.openRefundModal('${C}')" class="mt-1 px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white text-[9px] font-black cursor-pointer">💸 Refund</button>`:"";return`
                    <tr class="border-b border-slate-200/60 dark:border-slate-700/60 last:border-0">
                        <td class="py-2 px-3 text-xs font-bold text-slate-800 dark:text-slate-200">
                            ${m(b.nama_peserta)}
                            <span class="ml-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">${m(b.f1_id||"TAMU")}</span>
                        </td>
                        <td class="py-2 px-3 text-[11px] text-slate-500 dark:text-slate-400">${m(b.kelompok_umur||"-")} • ${m(b.gender||"-")}</td>
                        <td class="py-2 px-3 text-[11px] text-slate-600 dark:text-slate-300 whitespace-normal max-w-xs">${m(h)}</td>
                        <td class="py-2 px-3 text-center">${x.darkBadgeHtml}${R}${U}</td>
                        <td class="py-2 px-3 text-right font-mono text-xs font-black text-slate-700 dark:text-slate-200">${d(b.total_biaya)}</td>
                    </tr>
                `}).join("");f+=`
                <tr class="bg-slate-50/80 dark:bg-slate-900/50">
                    <td colspan="8" class="p-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span class="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Dokumen Pembayaran: ${m(n.clubName)}
                            </span>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <button type="button" onclick="window.openClubInvoice('${v}', 'ALL')" class="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-[11px] font-black cursor-pointer">
                                    🖨️ Nota Gabungan (${n.registrations.length})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${v}', 'LUNAS')" ${L===0?"disabled":""} class="px-2.5 py-1.5 rounded-lg ${L>0?"bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer":"bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"} text-[11px] font-black">
                                    ✅ Kwitansi Lunas (${L})
                                </button>
                                <button type="button" onclick="window.openClubInvoice('${v}', 'UNPAID')" ${B===0?"disabled":""} class="px-2.5 py-1.5 rounded-lg ${B>0?"bg-rose-600 hover:bg-rose-700 text-white cursor-pointer":"bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"} text-[11px] font-black">
                                    ⏳ Invoice Belum Bayar (${B})
                                </button>
                                <button type="button" onclick="window.copyClubWaQuick('${v}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-black cursor-pointer">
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
                                <tbody>${A}</tbody>
                            </table>
                        </div>
                    </td>
                </tr>
            `}}),t.innerHTML=f,e.innerHTML=`
        <tr>
            <td colspan="2" class="p-4 text-slate-700 dark:text-slate-200 uppercase tracking-wider">Total (${o.length} Klub)</td>
            <td class="p-4 text-center text-slate-800 dark:text-slate-100">${s} Atlet</td>
            <td class="p-4 text-center text-slate-700 dark:text-slate-300">${l} Nomor</td>
            <td class="p-4 text-right font-mono text-sm text-emerald-600 dark:text-emerald-400">${d(r)}</td>
            <td class="p-4 text-right font-mono text-xs text-amber-600 dark:text-amber-400">${d(c)}</td>
            <td class="p-4 text-right font-mono text-sm text-slate-900 dark:text-white">${d(u)}</td>
            <td class="p-4 text-center">
                <button type="button" onclick="window.openAllClubsReport()" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-[10px] font-black cursor-pointer">
                    Rekap
                </button>
            </td>
        </tr>
    `}function Vt(){const t=document.getElementById("invoiceModal"),e=document.getElementById("btnCloseInvoiceModal"),a=document.getElementById("btnPrintAllClubsReport"),o=document.getElementById("btnTriggerPrintInvoice"),s=document.getElementById("btnCopyInvoiceWa"),l=document.getElementById("invoiceCustomIssuer"),r=document.getElementById("invoiceCustomNote");if(!t)return;const c=()=>{t.classList.add("hidden"),document.body.classList.remove("invoice-modal-open")};e==null||e.addEventListener("click",c),t.addEventListener("click",u=>{u.target===t&&c()}),document.addEventListener("keydown",u=>{u.key==="Escape"&&!t.classList.contains("hidden")&&c()}),a==null||a.addEventListener("click",()=>window.openAllClubsReport()),document.querySelectorAll("[data-inv-mode]").forEach(u=>{u.addEventListener("click",()=>{F.type==="club"&&(F.mode=u.getAttribute("data-inv-mode")||"ALL",ut())})}),l==null||l.addEventListener("input",()=>ut()),r==null||r.addEventListener("input",()=>ut()),o==null||o.addEventListener("click",()=>{document.body.classList.add("invoice-modal-open"),window.print()}),s==null||s.addEventListener("click",async()=>{const u=Yt();if(!u)return;if(await Et(u)){const n=s.innerHTML;s.innerHTML="✅ Disalin!",setTimeout(()=>{s.innerHTML=n},1600)}else alert("Gagal menyalin otomatis. Silakan gunakan tombol Cetak / PDF.")})}function It(){const t=document.getElementById("invoiceCustomIssuer"),e=document.getElementById("invoiceCustomNote");t&&!t.dataset.initialized&&(t.value=`Panitia ${j||"Event"}`,t.dataset.initialized="1"),e&&!e.dataset.initialized&&(e.value=Gt(),e.dataset.initialized="1")}window.openClubInvoice=function(t,e="ALL"){const a=decodeURIComponent(t);if(!P.find(l=>l.clubKey===a)){alert("Data klub tidak ditemukan.");return}It(),F={type:"club",clubKey:a,mode:e},document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),ut()};window.openAllClubsReport=function(){if(ht().length===0){alert("Belum ada data klub yang sesuai filter untuk dicetak.");return}It(),F={type:"all_clubs",clubKey:null,mode:"ALL"},document.getElementById("invoiceModal").classList.remove("hidden"),document.body.classList.add("invoice-modal-open"),ut()};window.copyClubWaQuick=async function(t){const e=decodeURIComponent(t),a=P.find(l=>l.clubKey===e);if(!a)return;It();const o=Kt(a,"ALL"),s=await Et(o);alert(s?`Ringkasan pembayaran "${a.clubName}" berhasil disalin untuk WhatsApp.`:"Gagal menyalin otomatis ke clipboard.")};function Wt(t){document.querySelectorAll("[data-inv-mode]").forEach(e=>{const a=e.getAttribute("data-inv-mode")===t;e.className=a?"px-3 py-1.5 rounded-lg text-[11px] font-black bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs cursor-pointer":"px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer"})}function Ct(t,e){return[...t.registrations.filter(o=>{const s=String(o.status_pembayaran||"").trim()==="Lunas";return e==="LUNAS"?s:e==="UNPAID"?!s:!0})].sort((o,s)=>{const l=ct(o.status_pembayaran).sortOrder,r=ct(s.status_pembayaran).sortOrder;return l!==r?l-r:String(o.nama_peserta||"").localeCompare(String(s.nama_peserta||""),"id")})}function ut(){var E,I,C;const t=document.getElementById("invoicePrintArea"),e=document.getElementById("invoiceModalTitle"),a=document.getElementById("invoiceModalSubtitle"),o=document.getElementById("invoiceModeBar");if(!t)return;const s=(((E=document.getElementById("invoiceCustomIssuer"))==null?void 0:E.value)||"").trim()||`Panitia ${j||"Event"}`,l=(((I=document.getElementById("invoiceCustomNote"))==null?void 0:I.value)||"").trim(),r=Q(new Date,!0),c=Xt(),u=zt(),f=k!=null&&k.subdomain?`${k.subdomain}.f1swimming.com`:"f1swimming.com";if(F.type==="all_clubs"){o==null||o.classList.add("hidden");const R=ht(),U=Rt("ALL","ALL",!0),D={ALL:"Semua Klub",LUNAS_ADA:"Klub dengan Pembayaran Lunas",BELUM_LUNAS:"Klub dengan Tagihan / Belum Lunas"},S=((C=document.getElementById("filterClubRevenueStatus"))==null?void 0:C.value)||"ALL",G=D[S]||"Semua Klub";e.innerText="Rekap Status Pembayaran Semua Klub",a.innerText=`${R.length} Klub • ${G}`;let q=0,nt=0,pt=0,z=0,st=0,H=0,bt=0,ot=0;const gt=R.map((N,Ut)=>{const At=N.menungguRp+N.keranjangRp,jt=kt(N);return q+=N.uniqueAthletes.size,nt+=N.lunasAthletes.size,pt+=N.unpaidAthletes.size,z+=N.totalNomor,st+=N.lunasRp,H+=N.menungguRp,bt+=N.keranjangRp,ot+=N.totalRp,`
                <tr class="border-b border-slate-200 text-xs">
                    <td class="py-2 px-2 text-center text-slate-500 font-mono">${Ut+1}</td>
                    <td class="py-2 px-2 font-bold text-slate-900">${m(N.clubName)}</td>
                    <td class="py-2 px-2 text-center">${N.uniqueAthletes.size}<span class="block text-[10px] text-slate-500">${N.lunasAthletes.size}L / ${N.unpaidAthletes.size}B</span></td>
                    <td class="py-2 px-2 text-center">${N.totalNomor}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold text-emerald-700">${d(N.lunasRp)}</td>
                    <td class="py-2 px-2 text-right font-mono font-bold ${At>0?"text-rose-700":"text-slate-400"}">${d(At)}</td>
                    <td class="py-2 px-2 text-right font-mono font-black text-slate-900">${d(N.totalRp)}</td>
                    <td class="py-2 px-2 text-center">${jt.badgeHtml}</td>
                </tr>
            `}).join(""),ft=H+bt;t.innerHTML=`
            <div class="flex flex-wrap justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
                <div>
                    <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${m(f)}</p>
                    <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight mt-0.5">${m(j)}</h1>
                    ${c||u?`<p class="text-xs font-semibold text-slate-600 mt-1">${m([c,u].filter(Boolean).join(" • "))}</p>`:""}
                </div>
                <div class="text-left sm:text-right">
                    <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">REKAP STATUS PEMBAYARAN</span>
                    <p class="text-xs font-mono font-bold text-slate-700 mt-1.5">No: ${m(U)}</p>
                    <p class="text-[11px] text-slate-500">Cetak: ${m(r)}</p>
                </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center invoice-avoid-break">
                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <p class="text-[10px] font-black uppercase text-slate-500">Total Klub</p>
                    <p class="text-base font-black text-slate-900 mt-0.5">${R.length}</p>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <p class="text-[10px] font-black uppercase text-emerald-700">Sudah Lunas</p>
                    <p class="text-sm sm:text-base font-black text-emerald-800 mt-0.5">${d(st)}</p>
                </div>
                <div class="p-3 rounded-lg bg-rose-50 border border-rose-200">
                    <p class="text-[10px] font-black uppercase text-rose-700">Belum Lunas</p>
                    <p class="text-sm sm:text-base font-black text-rose-800 mt-0.5">${d(ft)}</p>
                </div>
                <div class="p-3 rounded-lg bg-slate-100 border border-slate-300">
                    <p class="text-[10px] font-black uppercase text-slate-600">Total Tagihan</p>
                    <p class="text-sm sm:text-base font-black text-slate-900 mt-0.5">${d(ot)}</p>
                </div>
            </div>

            <p class="text-[11px] font-semibold text-slate-600">Filter aktif: <strong>${m(G)}</strong> (L = Lunas, B = Belum Lunas / Menunggu Konfirmasi).</p>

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
                    <tbody>${gt}</tbody>
                    <tfoot>
                        <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                            <td colspan="2" class="py-2.5 px-2 uppercase">Grand Total (${R.length} Klub)</td>
                            <td class="py-2.5 px-2 text-center">${q}<span class="block text-[10px] font-bold text-slate-600">${nt}L / ${pt}B</span></td>
                            <td class="py-2.5 px-2 text-center">${z}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-emerald-700">${d(st)}</td>
                            <td class="py-2.5 px-2 text-right font-mono text-rose-700">${d(ft)}</td>
                            <td class="py-2.5 px-2 text-right font-mono">${d(ot)}</td>
                            <td class="py-2.5 px-2 text-center">-</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            ${l?`
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 invoice-avoid-break">
                    <span class="font-black uppercase text-[10px] tracking-wider block mb-0.5">Catatan Tambahan / Info Rekening</span>
                    <p class="font-medium whitespace-pre-line">${m(l)}</p>
                </div>`:""}

            <div class="pt-4 border-t border-slate-200 flex justify-between items-end text-xs invoice-avoid-break">
                <p class="text-[10px] text-slate-500">Dokumen dicetak dari sistem f1swimming.com • ${m(r)}</p>
                <div class="text-center min-w-[160px]">
                    <p class="text-[11px] font-semibold text-slate-600">Hormat kami,</p>
                    <div class="h-12"></div>
                    <p class="font-black text-slate-900 border-t border-slate-400 pt-1">${m(s)}</p>
                </div>
            </div>
        `;return}o==null||o.classList.remove("hidden");const n=P.find(R=>R.clubKey===F.clubKey);if(!n)return;const p=F.mode||"ALL";Wt(p);const g=Ct(n,p),w=Rt(n.clubName,p,!1),i=n.menungguRp+n.keranjangRp;let v="NOTA / REKAP PEMBAYARAN",L=kt(n).label,B=kt(n).stampClass,A="Rincian keseluruhan atlet & nomor lomba yang sudah dibayar (Lunas) maupun yang belum dibayar / menunggu konfirmasi.";p==="LUNAS"?(v="KWITANSI PEMBAYARAN (LUNAS)",L="LUNAS",B="border-emerald-600 text-emerald-700 bg-emerald-50",A="Bukti pendaftaran yang telah dibayarkan dan terverifikasi LUNAS oleh panitia."):p==="UNPAID"&&(v="INVOICE TAGIHAN (BELUM BAYAR)",L="BELUM LUNAS",B="border-rose-600 text-rose-700 bg-rose-50",A="Rincian pendaftaran yang masih berstatus Menunggu Konfirmasi atau Belum Bayar / Keranjang."),e.innerText=`${v} — ${n.clubName}`,a.innerText=`No: ${w} • ${g.length} baris atlet ditampilkan`;const b=new Set(g.map(Tt)).size;let x=0,h=0;const $=g.length===0?`<tr><td colspan="6" class="py-8 px-4 text-center text-xs font-bold text-slate-400">Tidak ada data pendaftaran pada kategori "${m(p==="LUNAS"?"Sudah Lunas":"Belum Bayar")}".</td></tr>`:g.map((R,U)=>{const D=ct(R.status_pembayaran),S=Array.isArray(R.nomor_lomba)?R.nomor_lomba.length:0,G=Number(R.total_biaya)||0;return x+=S,h+=G,`
                <tr class="border-b border-slate-200 text-xs align-top">
                    <td class="py-2.5 px-2 text-center font-mono text-slate-500">${U+1}</td>
                    <td class="py-2.5 px-2">
                        <p class="font-bold text-slate-900 uppercase leading-snug">${m(R.nama_peserta)}</p>
                        <p class="text-[10px] font-mono text-slate-500 mt-0.5">ID: ${m(R.f1_id||"TAMU")}</p>
                    </td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 whitespace-nowrap">${m(R.kelompok_umur||"-")}<span class="block text-[10px] text-slate-500">${m(R.gender||"-")}</span></td>
                    <td class="py-2.5 px-2 text-[11px] text-slate-700 leading-snug">${m(Y(R.nomor_lomba))} <span class="text-[10px] text-slate-500 font-bold">(${S} no.)</span></td>
                    <td class="py-2.5 px-2 text-center whitespace-nowrap">${D.badgeHtml}</td>
                    <td class="py-2.5 px-2 text-right font-mono font-bold text-slate-900 whitespace-nowrap">${d(G)}</td>
                </tr>
            `}).join("");let y="";p==="LUNAS"?y=`Pembayaran sebesar <strong>${d(n.lunasRp)}</strong> untuk <strong>${n.lunasAthletes.size} atlet (${n.lunasNomor} nomor)</strong> telah diterima dan terverifikasi <strong>LUNAS</strong>.${i>0?` Sisa tagihan klub yang belum lunas sebesar <strong>${d(i)}</strong>.`:""}`:p==="UNPAID"?y=`Terdapat sisa tagihan sebesar <strong>${d(i)}</strong> untuk <strong>${n.unpaidAthletes.size} atlet (${n.menungguNomor+n.keranjangNomor} nomor)</strong>${n.menungguRp>0?`, termasuk ${d(n.menungguRp)} menunggu verifikasi transfer panitia`:""}. Mohon segera menyelesaikan pembayaran/konfirmasi.`:i===0&&n.lunasRp>0?y=`Seluruh pendaftaran kontingen <strong>${m(n.clubName)}</strong> sejumlah <strong>${d(n.totalRp)}</strong> telah dibayarkan dan dinyatakan <strong>LUNAS</strong>.`:n.lunasRp>0&&i>0?y=`Sudah terbayar (Lunas): <strong>${d(n.lunasRp)}</strong>. Sisa belum dibayar / menunggu konfirmasi: <strong>${d(i)}</strong>.`:y=`Belum terdapat pembayaran terverifikasi Lunas. Total tagihan yang harus diselesaikan sebesar <strong>${d(i)}</strong>.`,t.innerHTML=`
        <!-- Header Dokumen -->
        <div class="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-900 pb-4">
            <div class="space-y-0.5">
                <p class="text-[10px] font-black tracking-widest text-slate-500 uppercase">${m(f)}</p>
                <h1 class="text-xl sm:text-2xl font-black text-slate-900 uppercase leading-tight">${m(j)}</h1>
                ${c||u?`<p class="text-xs font-semibold text-slate-600">${m([c,u].filter(Boolean).join(" • "))}</p>`:""}
                <p class="text-[11px] font-bold text-slate-500 pt-1">Diterbitkan oleh: ${m(s)}</p>
            </div>
            <div class="text-left sm:text-right shrink-0">
                <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">${m(v)}</span>
                <p class="text-xs font-mono font-bold text-slate-800 mt-1.5">No: ${m(w)}</p>
                <p class="text-[11px] text-slate-500">Tanggal: ${m(r)}</p>
            </div>
        </div>

        <!-- Identitas Klub & Stempel Status -->
        <div class="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 invoice-avoid-break">
            <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500">Ditujukan Kepada Kontingen / Klub</p>
                <h2 class="text-lg font-black text-slate-900 uppercase mt-0.5">${m(n.clubName)}</h2>
                <p class="text-[11px] font-semibold text-slate-600 mt-0.5">
                    Menampilkan: ${b} Atlet (${g.length} baris registrasi) • ${x} Nomor Lomba
                </p>
            </div>
            <div class="px-4 py-2 rounded-lg border-2 font-black text-xs sm:text-sm uppercase tracking-widest ${B}">
                ${m(L)}
            </div>
        </div>

        <p class="text-[11px] text-slate-600">${m(A)}</p>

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
                <tbody>${$}</tbody>
                ${g.length>0?`
                <tfoot>
                    <tr class="bg-slate-100 border-t-2 border-slate-900 text-xs font-black text-slate-900">
                        <td colspan="4" class="py-2.5 px-2 uppercase text-right">Subtotal Ditampilkan (${x} Nomor)</td>
                        <td class="py-2.5 px-2 text-center">${p==="LUNAS"?"LUNAS":p==="UNPAID"?"BELUM LUNAS":"SEMUA"}</td>
                        <td class="py-2.5 px-2 text-right font-mono">${d(h)}</td>
                    </tr>
                </tfoot>`:""}
            </table>
        </div>

        <!-- Ringkasan Rekonsiliasi Pembayaran Klub -->
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start pt-1 invoice-avoid-break">
            <div class="sm:col-span-7 space-y-2.5">
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Keterangan Pembayaran</span>
                    <p>${y}</p>
                </div>
                ${l?`
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                    <span class="block text-[10px] font-black uppercase tracking-wider text-amber-800 mb-1">Info Rekening / Catatan Panitia</span>
                    <p class="font-semibold whitespace-pre-line">${m(l)}</p>
                </div>`:""}
            </div>

            <div class="sm:col-span-5 rounded-xl border border-slate-300 overflow-hidden text-xs">
                <div class="bg-slate-900 text-white px-3.5 py-2 text-[10px] font-black uppercase tracking-wider">
                    Ringkasan Klub Keseluruhan
                </div>
                <div class="p-3.5 space-y-2 bg-white">
                    <div class="flex justify-between gap-2">
                        <span class="text-slate-600 font-semibold">Total Tagihan Klub</span>
                        <span class="font-mono font-bold text-slate-900">${d(n.totalRp)}</span>
                    </div>
                    <div class="flex justify-between gap-2 text-emerald-700">
                        <span class="font-bold">Sudah Dibayar (Lunas)</span>
                        <span class="font-mono font-black">${d(n.lunasRp)}</span>
                    </div>
                    ${n.menungguRp>0?`
                    <div class="flex justify-between gap-2 text-amber-700">
                        <span class="font-semibold">Menunggu Konfirmasi</span>
                        <span class="font-mono font-bold">${d(n.menungguRp)}</span>
                    </div>`:""}
                    ${n.keranjangRp>0?`
                    <div class="flex justify-between gap-2 text-rose-700">
                        <span class="font-semibold">Keranjang / Belum Bayar</span>
                        <span class="font-mono font-bold">${d(n.keranjangRp)}</span>
                    </div>`:""}
                    <div class="flex justify-between gap-2 pt-2 border-t-2 border-slate-900 text-sm font-black ${i>0?"text-rose-700":"text-emerald-700"}">
                        <span>Sisa Harus Dibayar</span>
                        <span class="font-mono">${d(i)}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tanda Tangan -->
        <div class="pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-center text-xs invoice-avoid-break">
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Perwakilan Kontingen / Klub,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8 uppercase">${m(n.clubName)}</p>
            </div>
            <div>
                <p class="text-[11px] font-semibold text-slate-600">Diterbitkan oleh,</p>
                <div class="h-14"></div>
                <p class="font-black text-slate-900 border-t border-slate-400 pt-1 mx-4 sm:mx-8">${m(s)}</p>
            </div>
        </div>

        <p class="text-[10px] text-center text-slate-400 pt-2">
            Dokumen ini dibuat secara otomatis oleh sistem manajemen event ${m(f)} pada ${m(r)}.
        </p>
    `}function Kt(t,e="ALL"){var f,n;const a=Rt(t.clubName,e,!1),o=(((f=document.getElementById("invoiceCustomIssuer"))==null?void 0:f.value)||"").trim()||`Panitia ${j||"Event"}`,s=(((n=document.getElementById("invoiceCustomNote"))==null?void 0:n.value)||"").trim(),l=t.menungguRp+t.keranjangRp,r=Ct(t,e),u=[`*${e==="LUNAS"?"KWITANSI PEMBAYARAN (LUNAS)":e==="UNPAID"?"INVOICE TAGIHAN (BELUM BAYAR)":"NOTA / REKAP PEMBAYARAN"}*`,`Event: *${j}*`,`Klub: *${t.clubName}*`,`No. Ref: ${a}`,`Tanggal: ${Q(new Date)}`,"","*Ringkasan Klub:*",`• Total Tagihan: ${d(t.totalRp)}`,`• Sudah Dibayar (Lunas): ${d(t.lunasRp)} (${t.lunasAthletes.size} atlet)`];return t.menungguRp>0&&u.push(`• Menunggu Konfirmasi: ${d(t.menungguRp)}`),t.keranjangRp>0&&u.push(`• Keranjang / Belum Bayar: ${d(t.keranjangRp)}`),u.push(`• *Sisa Harus Dibayar: ${d(l)}*`),u.push(""),u.push(`*Rincian Atlet (${r.length} registrasi):*`),r.length===0?u.push("(Tidak ada data pada filter ini)"):r.forEach((p,g)=>{const w=ct(p.status_pembayaran).label,i=w==="Lunas"?"✅":w==="Menunggu Konfirmasi"?"⏳":"❌";u.push(`${g+1}. ${p.nama_peserta} (${p.kelompok_umur||"-"}, ${p.gender||"-"}) — ${d(p.total_biaya)} ${i} ${w}`)}),s&&(u.push(""),u.push("*Catatan / Rekening:*"),u.push(s)),u.push(""),u.push(`Salam,
${o}`),u.join(`
`)}function Yt(){if(F.type==="club"){const s=P.find(l=>l.clubKey===F.clubKey);return s?Kt(s,F.mode):""}const t=ht(),e=["*REKAP PEMBAYARAN KLUB*",`Event: *${j}*`,`Tanggal: ${Q(new Date)}`,""];let a=0,o=0;return t.forEach((s,l)=>{const r=s.menungguRp+s.keranjangRp;a+=s.lunasRp,o+=r;const c=kt(s).label;e.push(`${l+1}. *${s.clubName}* (${s.uniqueAthletes.size} atlet) | Lunas: ${d(s.lunasRp)} | Belum: ${d(r)} [${c}]`)}),e.push(""),e.push(`*Total Lunas:* ${d(a)}`),e.push(`*Total Belum Lunas:* ${d(o)}`),e.join(`
`)}async function vt(){const t=document.getElementById("cashflowTableBody");try{const{data:e,error:a}=await M.from("event_cashflows").select("*").eq("event_id",T).order("tanggal",{ascending:!1}).order("id",{ascending:!1});if(a)throw a;K=e||[],Nt(),Mt(),mt(),_t(),J(),$t()}catch(e){t.innerHTML=`<tr><td colspan="6" class="p-8 text-center text-red-500 font-bold">Gagal memuat data cashflow: ${m(e.message)}</td></tr>`}}function Mt(){let t=0,e=0;K.forEach(r=>{const c=Number(r.nominal)||0;r.tipe==="MASUK"&&(t+=c),r.tipe==="KELUAR"&&(e+=c)});const a=W+t,o=a-e;document.getElementById("statTotalMasuk").innerText=d(a);const s=document.getElementById("statRefRegistrasi");s&&(s.innerText=t>0?`Pendaftaran Lunas: ${d(W)} + Manual: ${d(t)}`:`Otomatis dari Pendaftaran Lunas: ${d(W)}`),document.getElementById("statTotalKeluar").innerText=d(e),document.getElementById("statJumlahTransaksi").innerText=X>0?`${K.length} transaksi • Termasuk Refund: ${d(X)}`:`${K.length} transaksi tercatat`;const l=document.getElementById("statSaldoBersih");l.innerText=d(o),o<0?l.className="text-2xl font-black text-rose-600 dark:text-rose-400":l.className="text-2xl font-black text-blue-600 dark:text-blue-400"}function $t(){const t=document.getElementById("cashflowTableBody"),e=document.getElementById("filterTipeCashflow").value,a=document.getElementById("searchCashflow").value.toLowerCase().trim(),o=K.filter(l=>{const r=e==="ALL"||l.tipe===e,c=!a||l.keterangan&&l.keterangan.toLowerCase().includes(a)||l.kategori&&l.kategori.toLowerCase().includes(a)||l.metode&&l.metode.toLowerCase().includes(a);return r&&c});if(o.length===0){const l=_?6:5;t.innerHTML=`<tr><td colspan="${l}" class="p-8 text-center text-slate-400 font-bold">Belum ada catatan arus kas yang sesuai.</td></tr>`;return}let s="";o.forEach(l=>{const r=l.tipe==="MASUK",c=r?'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 mr-1.5">MASUK</span>':'<span class="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 mr-1.5">KELUAR</span>',u=r?"text-emerald-600 dark:text-emerald-400 font-mono font-black":"text-rose-600 dark:text-rose-400 font-mono font-black",f=r?"+ ":"- ",n=l.bukti_url?`<a href="${m(l.bukti_url)}" target="_blank" class="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg text-[11px] font-bold hover:bg-blue-600 hover:text-white transition">📄 Lihat</a>`:'<span class="text-xs text-slate-400">-</span>',p=_?`<td class="p-4 text-center space-x-1.5">
                    <button onclick="window.editCashflow(${l.id})" class="px-2.5 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 rounded-lg text-xs font-bold hover:bg-amber-500 hover:text-white transition cursor-pointer">✏️</button>
                    <button onclick="window.deleteCashflow(${l.id})" class="px-2.5 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition cursor-pointer">🗑️</button>
               </td>`:"";s+=`
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                <td class="p-4 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">${m(l.tanggal)}</td>
                <td class="p-4">
                    <div class="flex items-center">
                        ${c}
                        <span class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${m(l.kategori)}</span>
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 whitespace-normal max-w-md">${m(l.keterangan)}</p>
                </td>
                <td class="p-4 text-xs font-bold text-slate-600 dark:text-slate-300">${m(l.metode||"-")}</td>
                <td class="p-4 text-center">${n}</td>
                <td class="p-4 text-right text-sm ${u}">${f}${d(l.nominal)}</td>
                ${p}
            </tr>
        `}),t.innerHTML=s}function Zt(){const t=document.getElementById("formCashflow"),e=document.getElementById("btnSubmitCashflow");document.getElementById("btnCancelEdit").addEventListener("click",St),t.addEventListener("submit",async o=>{if(o.preventDefault(),!_){alert("Hanya pembuat event yang dapat mengisi atau mengubah data cashflow.");return}const s=document.getElementById("editCashflowId").value,l=document.getElementById("cfTanggal").value,r=document.getElementById("cfTipe").value,c=document.getElementById("cfKategori").value,u=document.getElementById("cfKeterangan").value.trim(),f=parseFloat(document.getElementById("cfNominal").value),n=document.getElementById("cfMetode").value,p=document.getElementById("cfBuktiFile").files[0];if(!l||!u||isNaN(f)||f<=0){alert("Lengkapi tanggal, keterangan, dan nominal yang valid.");return}if(p&&p.size>2*1024*1024){alert("Ukuran file bukti maksimal 2MB.");return}e.disabled=!0,e.innerText="⏳ Menyimpan...";try{let g=null;if(s){const i=K.find(v=>String(v.id)===String(s));g=i?i.bukti_url:null}if(p){const i=p.name.split(".").pop(),v=`cashflow_${T}_${Date.now()}.${i}`,{error:L}=await M.storage.from("bukti-transaksi").upload(v,p);if(L)throw L;const{data:B}=M.storage.from("bukti-transaksi").getPublicUrl(v);g=B.publicUrl}const w={event_id:T,tanggal:l,tipe:r,kategori:c,keterangan:u,nominal:f,metode:n,bukti_url:g};if(s){const{error:i}=await M.from("event_cashflows").update(w).eq("id",s).eq("event_id",T);if(i)throw i}else{w.created_by=Z;const{error:i}=await M.from("event_cashflows").insert([w]);if(i)throw i}St(),await vt()}catch(g){alert("Gagal menyimpan transaksi: "+g.message)}finally{e.disabled=!1,e.innerText=document.getElementById("editCashflowId").value?"💾 Simpan Perubahan":"💾 Simpan Transaksi"}})}function St(){document.getElementById("editCashflowId").value="",document.getElementById("cfTanggal").value=new Date().toISOString().split("T")[0],document.getElementById("cfTipe").value="MASUK",document.getElementById("cfKategori").value="Pendaftaran Peserta",document.getElementById("cfKeterangan").value="",document.getElementById("cfNominal").value="",document.getElementById("cfMetode").value="Transfer Bank",document.getElementById("cfBuktiFile").value="",document.getElementById("formCashflowTitle").innerHTML="<span>➕</span> Catat Arus Kas Event",document.getElementById("btnSubmitCashflow").innerText="💾 Simpan Transaksi",document.getElementById("btnCancelEdit").classList.add("hidden")}window.editCashflow=function(t){if(!_)return;const e=K.find(a=>String(a.id)===String(t));e&&(document.getElementById("editCashflowId").value=e.id,document.getElementById("cfTanggal").value=e.tanggal,document.getElementById("cfTipe").value=e.tipe,document.getElementById("cfKategori").value=e.kategori,document.getElementById("cfKeterangan").value=e.keterangan,document.getElementById("cfNominal").value=e.nominal,document.getElementById("cfMetode").value=e.metode||"Transfer Bank",document.getElementById("cfBuktiFile").value="",document.getElementById("formCashflowTitle").innerHTML="<span>✏️</span> Edit Transaksi Cashflow",document.getElementById("btnSubmitCashflow").innerText="💾 Simpan Perubahan",document.getElementById("btnCancelEdit").classList.remove("hidden"),document.getElementById("sectionInputCashflow").scrollIntoView({behavior:"smooth"}))};window.deleteCashflow=async function(t){if(_&&confirm("Yakin ingin menghapus catatan transaksi ini?"))try{const{error:e}=await M.from("event_cashflows").delete().eq("id",t).eq("event_id",T);if(e)throw e;await vt()}catch(e){alert("Gagal menghapus transaksi: "+e.message)}};function Jt(){const t=document.getElementById("btnExportCashflowExcel");t&&t.addEventListener("click",()=>{if((!K||K.length===0)&&(!P||P.length===0)){alert("Belum ada data cashflow maupun pendaftaran atlet untuk di-export.");return}const e=XLSX.utils.book_new();let a=0,o=0;(K||[]).forEach(n=>{const p=Number(n.nominal)||0;n.tipe==="MASUK"&&(a+=p),n.tipe==="KELUAR"&&(o+=p)});const s=W+a,l=s-o,r=[{"Komponen Cashflow":"Pemasukan Otomatis (Pendaftaran Lunas)","Nominal (Rp)":W},{"Komponen Cashflow":"Pemasukan Manual (Input Cashflow)","Nominal (Rp)":a},{"Komponen Cashflow":"TOTAL PEMASUKAN","Nominal (Rp)":s},{"Komponen Cashflow":"TOTAL PENGELUARAN","Nominal (Rp)":o},{"Komponen Cashflow":"SALDO AKHIR (NET)","Nominal (Rp)":l},{"Komponen Cashflow":"Info: Total Refund Peserta (dalam Pengeluaran)","Nominal (Rp)":X},{"Komponen Cashflow":"Info: Net Pendaftaran Lunas (Lunas - Refund)","Nominal (Rp)":W-X}],c=XLSX.utils.json_to_sheet(r);if(XLSX.utils.book_append_sheet(e,c,"Ringkasan_Arus_Kas"),K&&K.length>0){const n=K.map((g,w)=>({No:w+1,Tanggal:g.tanggal,Jenis:g.tipe==="MASUK"?"Pemasukan":"Pengeluaran",Kategori:g.kategori,Keterangan:g.keterangan,Metode:g.metode||"-",Nominal:Number(g.nominal)||0,"Link Bukti":g.bukti_url||"-"})),p=XLSX.utils.json_to_sheet(n);XLSX.utils.book_append_sheet(e,p,"Cashflow_Event")}if(P&&P.length>0){const n=P.map((i,v)=>({No:v+1,"Nama Klub":i.clubName,"Total Atlet":i.uniqueAthletes.size,"Atlet Lunas":i.lunasAthletes.size,"Atlet Belum Lunas":i.unpaidAthletes.size,"Total Nomor Lomba":i.totalNomor,"Bayar Lunas (Rp)":i.lunasRp,"Keranjang / Pending (Rp)":i.menungguRp+i.keranjangRp,"Total Tagihan (Rp)":i.totalRp})),p=XLSX.utils.json_to_sheet(n);XLSX.utils.book_append_sheet(e,p,"Pendapatan_Per_Klub");const g=et.map((i,v)=>({No:v+1,Klub:i.klub_asal||"-","Nama Atlet":i.nama_peserta||"-","F1 ID":i.f1_id||"TAMU",KU:i.kelompok_umur||"-",Gender:i.gender||"-","Jumlah Nomor":Array.isArray(i.nomor_lomba)?i.nomor_lomba.length:0,"Nomor Lomba":Y(i.nomor_lomba),"Status Pembayaran":i.status_pembayaran||"Belum Bayar","Biaya (Rp)":Number(i.total_biaya)||0})),w=XLSX.utils.json_to_sheet(g);XLSX.utils.book_append_sheet(e,w,"Detail_Register_Atlet")}const u=at().map((n,p)=>{const g=Number(n.total_biaya)||0,w=V(n.id);return{No:p+1,"Nama Atlet":n.nama_peserta||"-","F1 ID":n.f1_id||"TAMU",Klub:n.klub_asal||"Tanpa Nama Klub",KU:n.kelompok_umur||"-",Gender:n.gender||"-","Nomor Lomba":Y(n.nomor_lomba),"Biaya Lunas (Rp)":g,"Total Refund (Rp)":w.totalRefund,"Sisa Bersih (Rp)":g-w.totalRefund,"Status Refund":tt(g,w.totalRefund).label}});if(u.length>0){const n=XLSX.utils.json_to_sheet(u);XLSX.utils.book_append_sheet(e,n,"Refund_Per_Nama_Lunas")}const f=(j||`Event_${T}`).replace(/[^a-zA-Z0-9_-]/g,"_");XLSX.writeFile(e,`Cashflow_${f}.xlsx`)})}
