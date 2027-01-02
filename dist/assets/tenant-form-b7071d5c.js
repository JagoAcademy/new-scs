import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as S}from"./supabase-d7f51e06.js";let y=null,s=null,w=[],I=[],C=null,H=!1;const a=t=>document.getElementById(t),o=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),K=t=>{const n=Number(t||0);return!Number.isFinite(n)||n<=0?"Rp 0 / Barter":"Rp "+n.toLocaleString("id-ID")};function k(t,n="info",e=""){const r=a("tfAlertBox");r&&(r.className="p-3.5 rounded-2xl text-xs font-bold border leading-relaxed ",n==="error"?r.className+="bg-red-50 border-red-200 text-red-800":n==="success"?r.className+="bg-emerald-50 border-emerald-200 text-emerald-800":r.className+="bg-cyan-50 border-cyan-200 text-cyan-900",r.innerHTML=o(t)+e,r.classList.remove("hidden"))}function Y(t){const n=String(t||"").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);return n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3])):null}function W(t){const n=Y(t);return n?n.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):String(t||"-")}function R(t){const n=Y(t);if(!n)return"";n.setDate(n.getDate()-1);const e=n.getFullYear(),r=String(n.getMonth()+1).padStart(2,"0"),d=String(n.getDate()).padStart(2,"0");return`${e}-${r}-${d}`}function N(){const t=(s==null?void 0:s.config)||{},n=(s==null?void 0:s.event_name)||"Event Renang",e=(s==null?void 0:s.event_date)||(s==null?void 0:s.start_date)||"",r=R(e),d=e?W(e):"Sesuai jadwal panitia",p=r?W(r):"H-1 acara",i=[t.nama_kolam,s==null?void 0:s.kota,s==null?void 0:s.provinsi].filter(Boolean).join(", ")||"Venue Acara",m=String(t.contact_wa||t.no_wa_panitia||"").replace(/[^0-9]/g,"").replace(/^0/,"62");return{eventName:n,hDayIso:e,hDayText:d,hMinusText:p,venueText:i,organizerWa:m}}async function G(){const t=new URLSearchParams(window.location.search),n=t.get("id")||t.get("event");if(n)return n;const e=window.location.hostname.toLowerCase();if(e.endsWith(".f1swimming.com")){const r=e.replace(".f1swimming.com","");if(r&&r!=="www"){const{data:d}=await S.from("events").select("id").eq("subdomain",r).single();if(d!=null&&d.id)return d.id}}return null}async function J(){const{data:t,error:n}=await S.rpc("get_public_ticket_event_info",{p_event_id:String(y)});if(!n&&(t!=null&&t.event))s=t.event;else{const{data:r,error:d}=await S.from("events").select("*").eq("id",y).single();if(d||!r)throw new Error("Data event tidak ditemukan.");s=r}const e=s.config||{};w=Array.isArray(e.store_tenant_forms)?e.store_tenant_forms:[],I=Array.isArray(e.store_stalls)?e.store_stalls:[]}async function B(t){const{data:n,error:e}=await S.from("events").select("config").eq("id",y).single();if(e)throw e;const r=(n==null?void 0:n.config)||(s==null?void 0:s.config)||{},d=Array.isArray(r.store_tenant_forms)?[...r.store_tenant_forms]:[],p=t(d),c={...r,store_tenant_forms:p},{error:i}=await S.from("events").update({config:c}).eq("id",y);if(i)throw i;s.config=c,w=p}async function V(t,n=900,e=.8){return new Promise(r=>{if(!t||!t.type.startsWith("image/"))return r(t);const d=new FileReader;d.onload=p=>{const c=new Image;c.onload=()=>{const i=document.createElement("canvas");let m=c.width,u=c.height;m>n&&(u=Math.round(u*n/m),m=n),i.width=m,i.height=u,i.getContext("2d").drawImage(c,0,0,m,u),i.toBlob(l=>{if(!l)return r(t);r(new File([l],`${Date.now()}.jpg`,{type:"image/jpeg"}))},"image/jpeg",e)},c.onerror=()=>r(t),c.src=p.target.result},d.onerror=()=>r(t),d.readAsDataURL(t)})}async function Q(){var n,e;const t=(e=(n=a("tfLogoFile"))==null?void 0:n.files)==null?void 0:e[0];if(!t)return"";try{const r=await V(t),d=`tenant_logo_${y}_${Date.now()}.jpg`,{error:p}=await S.storage.from("bukti-transaksi").upload(d,r,{upsert:!0});if(p)throw p;const{data:c}=S.storage.from("bukti-transaksi").getPublicUrl(d);return c.publicUrl||""}catch{return""}}function j(t={name:"",qty:1,watt:""}){const n=a("electricalRows");if(!n)return;const e=document.createElement("div");e.className="elec-row grid grid-cols-12 gap-2 items-center",e.innerHTML=`
        <div class="col-span-5 sm:col-span-6">
            <input type="text" class="elec-name w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs" placeholder="Mesin warmer / lampu" value="${o(t.name||"")}">
        </div>
        <div class="col-span-2">
            <input type="number" min="1" class="elec-qty w-full px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs text-center font-bold" value="${Number(t.qty||1)}" title="Jumlah unit">
        </div>
        <div class="col-span-3">
            <input type="number" min="0" class="elec-watt w-full px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold" placeholder="Watt/unit" value="${o(t.watt??"")}">
        </div>
        <div class="col-span-2 sm:col-span-1 flex justify-end">
            <button type="button" class="btn-del-elec w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-black cursor-pointer">&times;</button>
        </div>
    `,e.querySelector(".btn-del-elec").addEventListener("click",()=>{n.querySelectorAll(".elec-row").length<=1?(e.querySelector(".elec-name").value="",e.querySelector(".elec-qty").value="1",e.querySelector(".elec-watt").value=""):e.remove(),q()}),e.querySelectorAll("input").forEach(r=>r.addEventListener("input",q)),n.appendChild(e),q()}function U(){const t=[];let n=0;return document.querySelectorAll("#electricalRows .elec-row").forEach(e=>{var c,i,m;const r=((c=e.querySelector(".elec-name"))==null?void 0:c.value.trim())||"",d=Math.max(1,Number(((i=e.querySelector(".elec-qty"))==null?void 0:i.value)||1)),p=Math.max(0,Number(((m=e.querySelector(".elec-watt"))==null?void 0:m.value)||0));if(r||p>0){const u=d*p;n+=u,t.push({name:r||"Alat listrik",qty:d,watt:p,subtotal:u})}}),{items:t,total:n}}function q(){const{total:t}=U(),n=a("tfTotalWattDisplay"),e=a("tfWattWarning");n&&(n.textContent=`${t.toLocaleString("id-ID")} Watt`),e&&(t>1300?(e.className="p-2.5 rounded-xl text-[11px] font-bold border bg-red-50 border-red-200 text-red-800",e.textContent=`⚠️ Daya cukup besar (${t.toLocaleString("id-ID")} W). Panitia akan mengecek ketersediaan jalur MCB venue & kemungkinan penyesuaian daya sebelum ACC.`,e.classList.remove("hidden")):t>900?(e.className="p-2.5 rounded-xl text-[11px] font-bold border bg-amber-50 border-amber-200 text-amber-800",e.textContent=`ℹ️ Daya sedang (${t.toLocaleString("id-ID")} W). Wajib bawa kabel rol sendiri dan tunggu penetapan titik colokan panitia.`,e.classList.remove("hidden")):e.classList.add("hidden"))}function b(t){return t?"&#9745;":"&#9744;"}function v(t,n="____________________________________"){const e=String(t??"").trim();return e?o(e):`<span style="color:#94a3b8;">${n}</span>`}function T(t=null){const n=N(),e=!t,r=Array.isArray(t==null?void 0:t.need_from_committee)?t.need_from_committee:[],d=Array.isArray(t==null?void 0:t.electrical_items)?t.electrical_items:[],p=new Date().toLocaleString("id-ID"),c=e?[1,2,3].map(i=>`
            <tr>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:center; color:#94a3b8;">${i}</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">&nbsp;</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:center;">&nbsp;</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:right;">&nbsp;</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:right;">&nbsp;</td>
            </tr>`).join(""):d.length>0?d.map((i,m)=>`
            <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${m+1}</td>
                <td style="border:1px solid #cbd5e1; padding:5px;">${o(i.name)}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${Number(i.qty||1)}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:right;">${Number(i.watt||0).toLocaleString("id-ID")} W</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:right; font-weight:bold;">${Number(i.subtotal||0).toLocaleString("id-ID")} W</td>
            </tr>`).join(""):'<tr><td colspan="5" style="border:1px solid #cbd5e1; padding:6px; text-align:center; color:#64748b;">Tidak ada alat listrik yang didaftarkan</td></tr>';return`
    <div style="font-family:Arial,Helvetica,sans-serif; color:#0f172a; background:#ffffff; font-size:10.5px; line-height:1.42; padding:6px 8px;">
        <!-- KOP HALAMAN 1 -->
        <div style="border-bottom:3px solid #0f172a; padding-bottom:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:flex-end; gap:12px;">
            <div>
                <div style="font-size:9px; font-weight:bold; color:#0891b2; letter-spacing:1px; text-transform:uppercase;">FORMULIR KEBUTUHAN TENANT F&amp;B / BOOTH</div>
                <div style="font-size:16px; font-weight:bold; color:#0f172a; text-transform:uppercase; margin-top:2px;">${o(n.eventName)}</div>
                <div style="font-size:10px; color:#334155; margin-top:2px;">Lokasi: <strong>${o(n.venueText)}</strong> &bull; Hari H: <strong>${o(n.hDayText)}</strong></div>
            </div>
            <div style="text-align:right; font-size:9.5px; color:#475569; min-width:140px;">
                <div>Kode: <strong style="font-family:monospace; color:#0f172a;">${e?"BLANK-FORM":o(t.id)}</strong></div>
                <div>Status: <strong style="color:${e?"#475569":t.status==="ACC"?"#059669":"#d97706"};">${e?"Siap Diisi":o(t.status||"Pending")}</strong></div>
                <div>Cetak: ${o(p)}</div>
            </div>
        </div>

        <!-- A. IDENTITAS -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:9px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">A. Identitas Brand &amp; Narahubung</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:32%; padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Nama Brand / Usaha &amp; Cabang</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; font-weight:bold;">${e?"":v(t.brand_name)}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Kategori Usaha</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"":v(t.brand_category)}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Nama PIC &amp; No. WA (Hari H)</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"Nama: _________________________ &nbsp; WA: ______________________":`${o(t.pic_name)} &bull; ${o(t.pic_wa)}`}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Instagram / Medsos &amp; Jumlah Kru</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"IG: ________________________ &nbsp; Kru: _____ orang":`${o(t.social_media||"-")} &bull; <strong>${Number(t.crew_count||0)} orang</strong>`}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; color:#475569; vertical-align:top;">Daftar Menu Utama &amp; Kisaran Harga</td>
                    <td style="padding:5px 9px; ${e?"height:32px;":""}">${e?"":v(t.menu_summary,"-")}</td>
                </tr>
            </table>
        </div>

        <!-- B. PENAWARAN HARGA, KOMPLEMEN & SPONSORSHIP -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:9px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">B. Penawaran Harga, Komplemen &amp; Sponsorship</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:32%; padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Skema &amp; Penawaran Booth (3&times;3 m)</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"Rp ________________________ &nbsp; (Skema: ________________________)":`<strong>${K(t.offer_price)}</strong> &bull; ${o(t.deal_scheme||"-")}`}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Komplemen untuk Panitia</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">
                        ${e?"&#9744; Ya &nbsp; &#9744; Tidak &nbsp;&nbsp; Jenis/Qty: _________________________ &nbsp; Jam Ambil: ____________":`${b(t.has_comp==="Ya")} Ya &nbsp; ${b(t.has_comp!=="Ya")} Tidak ${t.has_comp==="Ya"?` &bull; ${o(t.comp_type||"-")} (${o(t.comp_qty||"-")} porsi/pcs, jam ${o(t.comp_time||"-")})`:""}`}
                    </td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Dukungan Tambahan Lain</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"":v(t.extra_support,"-")}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; color:#475569;">Penempatan Logo di Materi Acara</td>
                    <td style="padding:4px 9px;">
                        ${e?"&#9744; Ya &nbsp; &#9744; Tidak &nbsp;&nbsp; File/Link Logo (PNG/SVG): _________________________________":`${b(t.want_logo==="Ya")} Ya &nbsp; ${b(t.want_logo!=="Ya")} Tidak ${t.logo_url?` &bull; <span style="font-size:9px; color:#0891b2;">${o(t.logo_url)}</span>`:""}`}
                    </td>
                </tr>
            </table>
        </div>

        <!-- C. DAFTAR BARANG YANG DIBAWA -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:9px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">C. Daftar Barang yang Dibawa (&ldquo;Naruh Apa Saja&rdquo;)</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:32%; padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Kompor Gas / Listrik &amp; Tabung</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"_____________________________________________ (wajib persetujuan panitia)":v(t.equip_stove,"Tidak membawa")}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Mesin Warmer / Etalase Pemanas</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"":v(t.equip_warmer,"Tidak membawa")}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Alat Lainnya (rice cooker, cooler, dll.)</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"":v(t.equip_other,"-")}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Meja / Kursi / Rak Sendiri</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"":v(t.furn_own,"-")}</td>
                </tr>
                <tr>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Standing Banner / Backdrop &amp; Ukuran</td>
                    <td style="padding:4px 9px; border-bottom:1px solid #e2e8f0;">${e?"":v(t.display_media,"-")}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; color:#475569;">Kebutuhan Fasilitas dari Panitia</td>
                    <td style="padding:5px 9px;">
                        ${b(r.includes("Tenda 3x3 m"))} Tenda 3&times;3 m &nbsp;&nbsp;
                        ${b(r.includes("Meja"))} Meja &nbsp;&nbsp;
                        ${b(r.includes("Kursi"))} Kursi &nbsp;&nbsp;
                        ${b(r.includes("Penerangan Lampu Booth"))} Lampu Booth
                        ${t!=null&&t.need_other_note?` &bull; Lainnya: ${o(t.need_other_note)}`:e?" &nbsp; Lainnya: ______________":""}
                    </td>
                </tr>
            </table>
        </div>

        <!-- D. LISTRIK & UTILITAS -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">D. Kebutuhan Listrik &amp; Utilitas</div>
            <div style="padding:7px 9px;">
                <table style="width:100%; border-collapse:collapse; font-size:9.5px; margin-bottom:6px;">
                    <thead>
                        <tr style="background:#f8fafc;">
                            <th style="border:1px solid #cbd5e1; padding:4px; width:28px;">No</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; text-align:left;">Nama Alat Listrik</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; width:46px;">Qty</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; width:82px; text-align:right;">Daya / Unit</th>
                            <th style="border:1px solid #cbd5e1; padding:4px; width:90px; text-align:right;">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>${c}</tbody>
                    <tfoot>
                        <tr style="background:#fef3c7;">
                            <td colspan="4" style="border:1px solid #cbd5e1; padding:5px 6px; text-align:right; font-weight:bold;">TOTAL ESTIMASI DAYA LISTRIK</td>
                            <td style="border:1px solid #cbd5e1; padding:5px 6px; text-align:right; font-weight:bold;">${e?"_______ Watt":`${Number(t.total_watt||0).toLocaleString("id-ID")} W`}</td>
                        </tr>
                    </tfoot>
                </table>
                <div style="font-size:10px; line-height:1.6;">
                    <div><strong>Kabel Rol / Stop Kontak Sendiri:</strong> ${e?"&#9744; Ya (panjang _____ m) &nbsp; &#9744; Tidak":`${b(t.bring_cable==="Ya")} Ya ${t.bring_cable==="Ya"&&t.cable_length_m?`(${o(t.cable_length_m)} m)`:""} &nbsp; ${b(t.bring_cable!=="Ya")} Tidak`}</div>
                    <div><strong>Air Bersih / Pembuangan:</strong> ${e?"&#9744; Tidak perlu &nbsp; &#9744; Perlu (jelaskan: ___________________________________)":`${b(t.need_water!=="Perlu")} Tidak perlu &nbsp; ${b(t.need_water==="Perlu")} Perlu ${t.water_note?`(${o(t.water_note)})`:""}`}</div>
                    <div style="font-size:9px; color:#64748b; margin-top:2px;">* Apabila total daya melebihi batas standar booth venue, dapat dikenakan penyesuaian daya/biaya tambahan sesuai kebijakan panitia.</div>
                </div>
            </div>
        </div>

        <!-- HALAMAN 2 -->
        <div style="page-break-before:always; break-before:page;"></div>

        <div style="border-bottom:2px solid #0f172a; padding-bottom:5px; margin-bottom:10px; display:flex; justify-content:space-between; font-size:9.5px; color:#475569;">
            <span><strong style="color:#0f172a;">${o(n.eventName)}</strong> — Formulir Tenant F&amp;B (Halaman 2/2)</span>
            <span>Brand: <strong style="color:#0f172a;">${e?"_______________________":o(t.brand_name)}</strong></span>
        </div>

        <!-- E. LOADING H-1 & HARI H -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:10px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">E. Teknis Loading H-1 &amp; Masuk Venue Hari H</div>
            <table style="width:100%; border-collapse:collapse; font-size:10px;">
                <tr>
                    <td style="width:36%; padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Loading H-1 (${o(n.hMinusText)})</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">
                        ${e?"&#9744; Ya &nbsp; &#9744; Tidak (semua dibawa Hari H) &nbsp; Est. Jam Tiba: ____________":`${b(t.loading_h1==="Ya")} Ya &nbsp; ${b(t.loading_h1!=="Ya")} Tidak ${t.loading_h1==="Ya"?` &bull; Jam tiba: <strong>${o(t.loading_h1_time||"-")}</strong>`:""}`}
                    </td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Jenis Kendaraan &amp; Plat Nomor (Izin Gate)</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">${e?"":v(t.vehicle_plate,"-")}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Barang Ditinggal Menginap H-1</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; ${e?"height:26px;":""}">${e?"":v(t.overnight_items,"-")}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Masuk Venue Hari H (${o(n.hDayText)})</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">${e?"Jam tiba: ____________ &nbsp; Kru pertama &amp; WA: __________________________":`Jam tiba: <strong>${o(t.hday_arrival_time||"-")}</strong> &bull; Kru pertama: ${o(t.hday_first_crew||"-")}`}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0; color:#475569;">Kendaraan Masuk Area Loading Lagi Hari H?</td>
                    <td style="padding:5px 9px; border-bottom:1px solid #e2e8f0;">${e?'&#9744; Ya &nbsp; &#9744; Tidak &nbsp; <span style="font-size:9px;color:#64748b;">(wajib keluar sebelum acara dimulai)</span>':`${b(t.hday_vehicle_enter==="Ya")} Ya &nbsp; ${b(t.hday_vehicle_enter!=="Ya")} Tidak`}</td>
                </tr>
                <tr>
                    <td style="padding:5px 9px; color:#475569;">Open Booth &amp; Jam Unloading</td>
                    <td style="padding:5px 9px;">${e?"Siap jualan: ____________ &nbsp; Beres-beres/unloading: ____________":`Siap jualan: <strong>${o(t.open_booth_time||"-")}</strong> &bull; Unloading: <strong>${o(t.unloading_time||"-")}</strong>`}</td>
                </tr>
            </table>
        </div>

        <!-- F. OPERASIONAL, KEBERSIHAN & KEAMANAN -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:10px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">F. Operasional, Kebersihan &amp; Keamanan Area Kering</div>
            <div style="padding:7px 9px; font-size:10px; line-height:1.65;">
                <div><strong>Metode Pembayaran di Booth:</strong> ${e?"&#9744; Tunai &nbsp; &#9744; QRIS &nbsp; &#9744; Keduanya":o(t.payment_method||"-")}</div>
                <div><strong>Keamanan Pangan &amp; Status Halal:</strong> ${e?"________________________________________________________":v(t.halal_info,"-")}</div>
                <div>${b(!e&&!!t.floor_protection)} Membawa alas/terpal/plastik pelindung lantai area kering di bawah area saji.</div>
                <div>${b(!e&&!!t.trash_bag)} Membawa kantong sampah besar sendiri; tidak membuang limbah/minyak ke saluran air atau area kolam.</div>
                <div>${b(!e&&!!t.has_apar)} Membawa Alat Pemadam Api Ringan (APAR) kecil (wajib jika membawa kompor/gas/minyak panas).</div>
            </div>
        </div>

        <!-- G. ADMINISTRASI & PERSETUJUAN -->
        <div style="border:1px solid #cbd5e1; border-radius:6px; margin-bottom:12px; page-break-inside:avoid; break-inside:avoid; overflow:hidden;">
            <div style="background:#f1f5f9; border-bottom:1px solid #cbd5e1; padding:5px 9px; font-weight:bold; font-size:10px; color:#0f172a; text-transform:uppercase;">G. Administrasi, Tata Tertib &amp; Persetujuan</div>
            <div style="padding:8px 9px; font-size:10px; line-height:1.55;">
                <div style="margin-bottom:6px;"><strong>Skema Pembayaran:</strong> ${e?"&#9744; Lunas sebelum H-1 &nbsp; &#9744; DP + Pelunasan sebelum H-1 &nbsp; &#9744; Barter/Sponsor":o(t.pay_scheme||"-")}</div>
                <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:5px; padding:7px 9px; font-size:9.5px; color:#78350f;">
                    <strong>Tata Tertib Wajib Tenant:</strong>
                    <ol style="margin:3px 0 0 16px; padding:0;">
                        <li>Dilarang merokok di area kering maupun di sekitar kolam renang.</li>
                        <li>Dilarang memindahtangankan kavling/booth kepada pihak lain tanpa izin tertulis panitia.</li>
                        <li>Dilarang membongkar booth sebelum seluruh rangkaian acara resmi selesai.</li>
                        <li>Barang elektronik, uang tunai, dokumen berharga, dan bahan pangan mudah basi yang ditinggal H-1 menjadi tanggung jawab tenant sepenuhnya.</li>
                        <li>Tenant bertanggung jawab atas kebersihan booth dan segala kerusakan fasilitas venue akibat operasional booth.</li>
                    </ol>
                </div>
                <div style="margin-top:7px;">${b(!e&&!!t.agree_rules)} <strong>Saya telah membaca, memahami, dan menyetujui seluruh ketentuan di atas.</strong></div>
            </div>
        </div>

        <!-- TANDA TANGAN -->
        <table style="width:100%; border-collapse:collapse; margin-top:14px; page-break-inside:avoid; break-inside:avoid; font-size:10px;">
            <tr>
                <td style="width:48%; text-align:center; vertical-align:top; padding:8px; border:1px solid #cbd5e1; border-radius:6px;">
                    <div>PIC Tenant / Penanggung Jawab</div>
                    <div style="font-size:9px; color:#64748b; margin-bottom:44px;">${e?"Tanggal: _________________":`Disetujui online: ${new Date(t.submitted_at||Date.now()).toLocaleString("id-ID")}`}</div>
                    <div style="font-weight:bold; text-decoration:underline;">${e?"( ___________________________ )":o(t.sign_name||t.pic_name)}</div>
                    <div style="font-size:9px; color:#64748b;">${e?"Nama Terang &amp; Tanda Tangan":o(t.brand_name)}</div>
                </td>
                <td style="width:4%;"></td>
                <td style="width:48%; text-align:center; vertical-align:top; padding:8px; border:1px solid #cbd5e1; border-radius:6px;">
                    <div>Panitia Pelaksana</div>
                    <div style="font-size:9px; color:#64748b; margin-bottom:44px;">Verifikasi Listrik &amp; Loading Gate</div>
                    <div style="font-weight:bold; text-decoration:underline;">( ___________________________ )</div>
                    <div style="font-size:9px; color:#64748b;">Koordinator Tenant / Event Director</div>
                </td>
            </tr>
        </table>
    </div>
    `}function X(t){const n=N();let e=0,r=0,d=0,p=0;const c=t.map((i,m)=>(e+=Number(i.crew_count||0),r+=Number(i.total_watt||0),i.loading_h1==="Ya"&&d++,String(i.equip_stove||"").trim()&&p++,`
            <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${m+1}</td>
                <td style="border:1px solid #cbd5e1; padding:5px;"><strong>${o(i.brand_name)}</strong><br><span style="color:#64748b;font-size:8.5px;">${o(i.brand_category)}</span></td>
                <td style="border:1px solid #cbd5e1; padding:5px;">${o(i.pic_name)}<br><span style="font-family:monospace;font-size:8.5px;">${o(i.pic_wa)}</span></td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${Number(i.crew_count||0)}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">${i.equip_stove?`<strong style="color:#dc2626;">API/GAS:</strong> ${o(i.equip_stove)}<br>`:""}${i.equip_warmer?`Warmer: ${o(i.equip_warmer)}`:i.equip_stove?"":"-"}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:right; font-weight:bold;">${Number(i.total_watt||0).toLocaleString("id-ID")} W</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">${i.bring_cable==="Ya"?`Ya${i.cable_length_m?` (${o(i.cable_length_m)}m)`:""}`:"Tidak"}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">${i.loading_h1==="Ya"?`<strong>Ya</strong> (${o(i.loading_h1_time||"-")})`:"Hari H"}<br>${o(i.vehicle_plate||"-")}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">Tiba: ${o(i.hday_arrival_time||"-")}<br>Buka: ${o(i.open_booth_time||"-")}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; font-size:8.5px;">${i.has_comp==="Ya"?`${o(i.comp_type||"Ya")} (${o(i.comp_qty||"-")})`:"-"}</td>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:center; font-weight:bold; color:${i.status==="ACC"?"#059669":"#d97706"};">${o(i.status||"Pending")}</td>
            </tr>`)).join("");return`
    <div style="font-family:Arial,Helvetica,sans-serif; color:#0f172a; background:#ffffff; font-size:9.5px; line-height:1.35; padding:8px;">
        <div style="border-bottom:3px solid #0f172a; padding-bottom:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:flex-end;">
            <div>
                <div style="font-size:9px; font-weight:bold; color:#0891b2; text-transform:uppercase;">REKAP TEKNIS LISTRIK &amp; LOADING TENANT (PEGANGAN TEKNISI &amp; SECURITY)</div>
                <div style="font-size:15px; font-weight:bold; text-transform:uppercase;">${o(n.eventName)}</div>
                <div style="font-size:9.5px; color:#334155;">${o(n.venueText)} &bull; H-1: ${o(n.hMinusText)} &bull; Hari H: ${o(n.hDayText)}</div>
            </div>
            <div style="text-align:right; font-size:9px; color:#475569;">Dicetak: ${new Date().toLocaleString("id-ID")}</div>
        </div>
        <table style="width:100%; border-collapse:collapse; font-size:9px;">
            <thead>
                <tr style="background:#f1f5f9;">
                    <th style="border:1px solid #cbd5e1; padding:5px;">No</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Brand</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">PIC / WA</th>
                    <th style="border:1px solid #cbd5e1; padding:5px;">Kru</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Pemanas / Api</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:right;">Total Watt</th>
                    <th style="border:1px solid #cbd5e1; padding:5px;">Kabel Rol</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Loading H-1 &amp; Plat</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Jam Hari H</th>
                    <th style="border:1px solid #cbd5e1; padding:5px; text-align:left;">Komplemen</th>
                    <th style="border:1px solid #cbd5e1; padding:5px;">Status</th>
                </tr>
            </thead>
            <tbody>${c||'<tr><td colspan="11" style="border:1px solid #cbd5e1; padding:12px; text-align:center;">Belum ada formulir masuk.</td></tr>'}</tbody>
            <tfoot>
                <tr style="background:#fef3c7; font-weight:bold;">
                    <td colspan="3" style="border:1px solid #cbd5e1; padding:6px; text-align:right;">TOTAL (${t.length} Tenant)</td>
                    <td style="border:1px solid #cbd5e1; padding:6px; text-align:center;">${e}</td>
                    <td style="border:1px solid #cbd5e1; padding:6px;">${p} bawa kompor/gas</td>
                    <td style="border:1px solid #cbd5e1; padding:6px; text-align:right;">${r.toLocaleString("id-ID")} W<br><span style="font-size:8px;">(${(r/1e3).toFixed(2)} kW)</span></td>
                    <td colspan="2" style="border:1px solid #cbd5e1; padding:6px;">${d} loading H-1</td>
                    <td colspan="3" style="border:1px solid #cbd5e1; padding:6px;"></td>
                </tr>
            </tfoot>
        </table>
    </div>
    `}function z(t,n,e="portrait"){const r=window.open("","_blank");if(!r){alert("Popup diblokir browser. Izinkan pop-up untuk mencetak / menyimpan PDF.");return}r.document.write(`<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>${o(n)}</title>
<style>
@page { size: A4 ${e}; margin: 8mm; }
body { margin: 0; padding: 0; background: #fff; }
.no-print { padding: 10px; text-align: right; background: #f1f5f9; border-bottom: 1px solid #cbd5e1; }
@media print { .no-print { display: none; } }
</style></head>
<body>
<div class="no-print"><button onclick="window.print()" style="padding:8px 16px;background:#0f172a;color:#fff;border:none;border-radius:6px;font-weight:bold;cursor:pointer;">🖨️ Print / Simpan PDF</button></div>
${t}
<script>window.onload = () => setTimeout(() => window.print(), 300);<\/script>
</body></html>`),r.document.close()}async function L(t,n,e="portrait"){const r=String(n||"formulir-tenant.pdf").replace(/[^a-zA-Z0-9._-]/g,"_");if(typeof window.html2pdf!="function"){z(t,r,e);return}const d=document.getElementById("pdfExportOverlay");d&&d.remove();const p=document.createElement("div");p.id="pdfExportOverlay",p.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.8);overflow:auto;padding:16px;";const c=document.createElement("div");c.style.cssText="max-width:740px;margin:0 auto 10px;background:#ffffff;color:#0f172a;padding:10px 14px;border-radius:10px;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;text-align:center;",c.textContent="⏳ Menyiapkan file PDF A4, mohon tunggu...";const i=document.createElement("div");i.style.cssText=`width:${e==="landscape"?"1060px":"730px"};margin:0 auto;background:#ffffff;color:#0f172a;box-shadow:0 10px 30px rgba(0,0,0,0.35);`,i.innerHTML=t,p.appendChild(c),p.appendChild(i),document.body.appendChild(p),p.scrollTop=0;try{await new Promise(m=>setTimeout(m,250)),await window.html2pdf().set({margin:[7,7,7,7],filename:r,image:{type:"jpeg",quality:.96},html2canvas:{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1,scrollY:0,scrollX:0},jsPDF:{unit:"mm",format:"a4",orientation:e},pagebreak:{mode:["css","legacy"]}}).from(i).save()}catch{z(t,r,e)}finally{p.remove()}}function Z(){var t,n;document.querySelectorAll('input[name="tfHasComp"]').forEach(e=>e.addEventListener("change",()=>{var d;const r=(d=document.querySelector('input[name="tfHasComp"]:checked'))==null?void 0:d.value;a("wrapCompDetails").classList.toggle("hidden",r!=="Ya")})),document.querySelectorAll('input[name="tfWantLogo"]').forEach(e=>e.addEventListener("change",()=>{var d;const r=(d=document.querySelector('input[name="tfWantLogo"]:checked'))==null?void 0:d.value;a("wrapLogoInput").classList.toggle("hidden",r!=="Ya")})),document.querySelectorAll('input[name="tfBringCable"]').forEach(e=>e.addEventListener("change",()=>{var d;const r=(d=document.querySelector('input[name="tfBringCable"]:checked'))==null?void 0:d.value;a("wrapCableLen").classList.toggle("hidden",r!=="Ya")})),document.querySelectorAll('input[name="tfNeedWater"]').forEach(e=>e.addEventListener("change",()=>{var d;const r=(d=document.querySelector('input[name="tfNeedWater"]:checked'))==null?void 0:d.value;a("wrapWaterNote").classList.toggle("hidden",r!=="Perlu")})),document.querySelectorAll('input[name="tfLoadingH1"]').forEach(e=>e.addEventListener("change",()=>{var d;const r=(d=document.querySelector('input[name="tfLoadingH1"]:checked'))==null?void 0:d.value;a("wrapLoadingH1Details").classList.toggle("hidden",r!=="Ya")})),(t=a("tfEquipStove"))==null||t.addEventListener("input",()=>{const e=a("tfEquipStove").value.trim().length>0;a("tfAparWarn").classList.toggle("hidden",!e)}),(n=a("btnAddElecRow"))==null||n.addEventListener("click",()=>j())}function tt(t=""){var d,p,c,i,m;const{items:n,total:e}=U(),r=Array.from(document.querySelectorAll('input[name="tfNeedCommittee"]:checked')).map(u=>u.value);return{id:"TF-"+Date.now().toString(36).toUpperCase(),stall_id:a("tfStallId").value.trim(),submitted_at:new Date().toISOString(),status:"Pending",brand_name:a("tfBrandName").value.trim(),brand_category:a("tfBrandCategory").value,pic_name:a("tfPicName").value.trim(),pic_wa:a("tfPicWa").value.trim(),social_media:a("tfSocialMedia").value.trim(),crew_count:Math.max(1,Number(a("tfCrewCount").value||1)),menu_summary:a("tfMenuSummary").value.trim(),deal_scheme:a("tfDealScheme").value,offer_price:Math.max(0,Number(a("tfOfferPrice").value||0)),has_comp:((d=document.querySelector('input[name="tfHasComp"]:checked'))==null?void 0:d.value)||"Tidak",comp_type:a("tfCompType").value.trim(),comp_qty:a("tfCompQty").value.trim(),comp_time:a("tfCompTime").value.trim(),extra_support:a("tfExtraSupport").value.trim(),want_logo:((p=document.querySelector('input[name="tfWantLogo"]:checked'))==null?void 0:p.value)||"Tidak",logo_url:t||a("tfLogoUrl").value.trim(),equip_stove:a("tfEquipStove").value.trim(),equip_warmer:a("tfEquipWarmer").value.trim(),equip_other:a("tfEquipOther").value.trim(),furn_own:a("tfFurnOwn").value.trim(),display_media:a("tfDisplayMedia").value.trim(),need_from_committee:r,need_other_note:a("tfNeedOtherNote").value.trim(),electrical_items:n,total_watt:e,bring_cable:((c=document.querySelector('input[name="tfBringCable"]:checked'))==null?void 0:c.value)||"Tidak",cable_length_m:a("tfCableLenM").value.trim(),need_water:((i=document.querySelector('input[name="tfNeedWater"]:checked'))==null?void 0:i.value)||"Tidak perlu",water_note:a("tfWaterNote").value.trim(),loading_h1:((m=document.querySelector('input[name="tfLoadingH1"]:checked'))==null?void 0:m.value)||"Tidak",loading_h1_time:a("tfLoadingH1Time").value.trim(),overnight_items:a("tfOvernightItems").value.trim(),vehicle_plate:a("tfVehiclePlate").value.trim(),hday_arrival_time:a("tfHdayArrival").value.trim(),hday_first_crew:a("tfHdayFirstCrew").value.trim(),hday_vehicle_enter:a("tfHdayVehicleEnter").value,open_booth_time:a("tfOpenBoothTime").value.trim(),unloading_time:a("tfUnloadingTime").value.trim(),payment_method:a("tfPaymentMethod").value,halal_info:a("tfHalalInfo").value.trim(),floor_protection:!!a("tfFloorProtection").checked,trash_bag:!!a("tfTrashBag").checked,has_apar:!!a("tfHasApar").checked,pay_scheme:a("tfPayScheme").value,sign_name:a("tfSignName").value.trim(),agree_rules:!!a("tfAgreeRules").checked}}function M(){const t=new URLSearchParams(window.location.search),n=t.get("id")||t.get("event"),e=`${window.location.origin}${window.location.pathname}`;return n?`${e}?id=${encodeURIComponent(y)}`:e}function O(t,n,e){const r=t.includes("?")?"&":"?";return`${t}${r}${encodeURIComponent(n)}=${encodeURIComponent(e)}`}function E(){var e;const t=((e=a("adminGenBrandInput"))==null?void 0:e.value.trim())||"",n=t?O(M(),"brand",t):M();return a("adminGenUrlPreview")&&(a("adminGenUrlPreview").textContent=n),n}function et(){const t=a("adminStallLinksWrap"),n=a("adminStallLinksList");if(!(!t||!n)){if(I.length===0){t.classList.add("hidden");return}t.classList.remove("hidden"),n.innerHTML=I.map(e=>{const r=O(M(),"stall",e.id);return`<button type="button" data-copy-stall-form="${o(r)}" data-stall-name="${o(e.name)}" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[11px] font-bold text-slate-800 cursor-pointer">
                📋 ${o(e.name)}
            </button>`}).join(""),n.querySelectorAll("[data-copy-stall-form]").forEach(e=>{e.addEventListener("click",()=>{var i;const r=e.getAttribute("data-copy-stall-form"),d=e.getAttribute("data-stall-name"),p=N(),c=`Halo tim ${d}, mohon isi Formulir Kebutuhan Tenant untuk ${p.eventName} (listrik, barang, & loading H-1/Hari H):
${r}`;(i=navigator.clipboard)==null||i.writeText(c),k(`Pesan WA + link khusus "${d}" disalin!`,"success")})})}}function D(){var u;const t=((u=a("adminFilterStatus"))==null?void 0:u.value)||"ALL",n=w.length,e=w.filter(l=>l.status==="ACC").length,r=w.reduce((l,_)=>l+Number(_.total_watt||0),0),d=w.reduce((l,_)=>l+Number(_.crew_count||0),0),p=w.filter(l=>l.loading_h1==="Ya").length,c=w.filter(l=>String(l.equip_stove||"").trim()).length;a("kpiTotalForms").textContent=n,a("kpiTotalAcc").textContent=`${e} ACC`,a("kpiTotalWatt").textContent=`${r.toLocaleString("id-ID")} W`,a("kpiTotalKw").textContent=`${(r/1e3).toFixed(2)} kW gabungan`,a("kpiTotalCrew").textContent=d,a("kpiH1Count").textContent=p,a("kpiStoveCount").textContent=`${c} bawa kompor/gas`;const i=w.filter(l=>t==="ALL"||(l.status||"Pending")===t),m=a("adminFormsList");if(i.length===0){m.innerHTML='<p class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-400">Belum ada formulir tenant pada filter ini.</p>';return}m.innerHTML=i.map(l=>{const _=l.status||"Pending",h=_==="ACC"?"bg-emerald-100 text-emerald-800 border-emerald-200":_==="Revisi"?"bg-amber-100 text-amber-800 border-amber-200":"bg-slate-100 text-slate-700 border-slate-200",g=Number(l.total_watt||0),x=g>1300?"text-red-700 bg-red-50 border-red-200":g>900?"text-amber-700 bg-amber-50 border-amber-200":"text-emerald-700 bg-emerald-50 border-emerald-200",$=String(l.pic_wa||"").replace(/[^0-9]/g,"").replace(/^0/,"62"),f=String(l.equip_stove||"").trim().length>0;return`
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 shadow-xs text-xs">
                <div class="flex flex-wrap items-start justify-between gap-2">
                    <div>
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="font-mono text-[10px] font-bold text-slate-400">${o(l.id)}</span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-black border ${h}">${o(_)}</span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-black border ${x}">⚡ ${g.toLocaleString("id-ID")} W</span>
                            ${f?'<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-red-700">🔥 Kompor/Gas</span>':""}
                        </div>
                        <h4 class="text-sm font-black text-slate-900 mt-1">${o(l.brand_name)}</h4>
                        <p class="text-[11px] text-slate-500">${o(l.brand_category)} &bull; PIC: <strong>${o(l.pic_name)}</strong> (${o(l.pic_wa)}) &bull; ${Number(l.crew_count||0)} kru</p>
                    </div>
                    <div class="text-right">
                        <p class="font-black text-emerald-700">${K(l.offer_price)}</p>
                        <p class="text-[10px] text-slate-500">${o(l.deal_scheme||"")}</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-slate-50 rounded-xl p-2.5 text-[11px] text-slate-700">
                    <div><strong>Menu:</strong> ${o(l.menu_summary||"-")}</div>
                    <div><strong>Komplemen:</strong> ${l.has_comp==="Ya"?`${o(l.comp_type||"Ya")} (${o(l.comp_qty||"-")} • ${o(l.comp_time||"-")})`:"Tidak"}</div>
                    <div><strong>Pemanas/Warmer:</strong> ${o(l.equip_warmer||"-")} | Kabel: ${l.bring_cable==="Ya"?`Ya (${o(l.cable_length_m||"?")}m)`:"Tidak"}</div>
                    <div><strong>Loading:</strong> ${l.loading_h1==="Ya"?`H-1 (${o(l.loading_h1_time||"-")})`:"Hari H saja"} • Kendaraan: ${o(l.vehicle_plate||"-")}</div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div class="flex flex-wrap gap-1.5">
                        <button type="button" data-form-dl="${o(l.id)}" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-white font-bold cursor-pointer">📄 PDF</button>
                        ${$?`<a href="https://wa.me/${$}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold">💬 WA PIC</a>`:""}
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        <button type="button" data-form-status="ACC" data-form-id="${o(l.id)}" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer">ACC</button>
                        <button type="button" data-form-status="Revisi" data-form-id="${o(l.id)}" class="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 font-bold cursor-pointer">Revisi</button>
                        <button type="button" data-form-del="${o(l.id)}" class="px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-200 font-bold cursor-pointer">Hapus</button>
                    </div>
                </div>
            </div>`}).join(""),m.querySelectorAll("[data-form-dl]").forEach(l=>l.addEventListener("click",()=>{const _=w.find(h=>h.id===l.getAttribute("data-form-dl"));_&&L(T(_),`Form-Tenant-${_.brand_name}.pdf`,"portrait")})),m.querySelectorAll("[data-form-status]").forEach(l=>l.addEventListener("click",async()=>{const _=l.getAttribute("data-form-id"),h=l.getAttribute("data-form-status");try{await B(g=>g.map(x=>x.id===_?{...x,status:h}:x)),D(),k(`Status formulir ${_} diubah ke ${h}.`,"success")}catch(g){k("Gagal memperbarui status: "+g.message,"error")}})),m.querySelectorAll("[data-form-del]").forEach(l=>l.addEventListener("click",async()=>{const _=l.getAttribute("data-form-del");if(confirm("Hapus data formulir tenant ini?"))try{await B(h=>h.filter(g=>g.id!==_)),D(),k("Formulir tenant berhasil dihapus.","success")}catch(h){k("Gagal menghapus: "+h.message,"error")}}))}function at(){var t,n,e,r,d,p;(t=a("adminGenBrandInput"))==null||t.addEventListener("input",E),(n=a("btnCopyOnlyLink"))==null||n.addEventListener("click",()=>{var i;const c=E();(i=navigator.clipboard)==null||i.writeText(c),k("Link kuesioner berhasil disalin!","success")}),(e=a("btnCopyWaLink"))==null||e.addEventListener("click",()=>{var l,_;const c=E(),i=((l=a("adminGenBrandInput"))==null?void 0:l.value.trim())||"",m=N(),u=`Halo${i?` tim ${i}`:""},

Mohon bantuannya mengisi Formulir Kebutuhan Tenant untuk *${m.eventName}* (${m.venueText}, ${m.hDayText}) terkait konfirmasi booth, daftar barang, daya listrik (Watt), dan izin loading H-1/Hari H:
${c}

Terima kasih.`;(_=navigator.clipboard)==null||_.writeText(u),k("Pesan WA siap kirim + link berhasil disalin!","success")}),(r=a("adminFilterStatus"))==null||r.addEventListener("change",D),(d=a("btnAdminBlankPdf"))==null||d.addEventListener("click",()=>{L(T(null),`Formulir-Kosong-Tenant-${(s==null?void 0:s.subdomain)||y}.pdf`,"portrait")}),(p=a("btnAdminRecapPdf"))==null||p.addEventListener("click",()=>{L(X(w),`Rekap-Listrik-Loading-${(s==null?void 0:s.subdomain)||y}.pdf`,"landscape")})}async function nt(){var c,i,m,u,l,_,h;if(y=await G(),!y){a("tfHeaderEventName").textContent="Event Tidak Ditemukan",k("Buka halaman ini lewat subdomain event atau tambahkan ?id=ID_EVENT.","error");return}try{await J()}catch(g){a("tfHeaderEventName").textContent="Gagal Memuat Event",k("Gagal memuat data event: "+g.message,"error");return}const t=N();a("tfHeaderEventName").textContent=t.eventName,a("tfHeaderMeta").textContent=`${t.venueText} • ${t.hDayText}`,a("tfLabelHMinusOne").textContent=t.hMinusText,a("tfLabelHDay").textContent=t.hDayText,a("btnBackToStore")&&(a("btnBackToStore").href=`/event-store.html?id=${encodeURIComponent(y)}`,a("btnBackToStore").classList.remove("hidden")),(c=a("btnDownloadBlankPdfHeader"))==null||c.addEventListener("click",()=>{L(T(null),`Formulir-Kosong-Tenant-${(s==null?void 0:s.subdomain)||y}.pdf`,"portrait")});const n=new URLSearchParams(window.location.search),e=n.get("admin")==="1",r=n.get("blank")==="1";if(e){const{data:{session:g}}=await S.auth.getSession();if(g)H=!0;else{const x=String(((i=s==null?void 0:s.config)==null?void 0:i.store_pin)||((m=s==null?void 0:s.config)==null?void 0:m.admin_pin)||"1234"),$=prompt(`Masukkan PIN Panitia untuk Rekap Tenant (${t.eventName}):`);$!==null&&$.trim()===x?H=!0:$!==null&&k("PIN Panitia salah! Menampilkan formulir publik.","error")}}if(H){a("tfAdminSection").classList.remove("hidden"),at(),E(),et(),D();return}r?(a("tfBlankModeSection").classList.remove("hidden"),a("tfBlankPreviewWrap").innerHTML=T(null),(u=a("btnDownloadBlankPdfMain"))==null||u.addEventListener("click",()=>{L(T(null),`Formulir-Kosong-Tenant-${(s==null?void 0:s.subdomain)||y}.pdf`,"portrait")}),(l=a("btnSwitchToOnlineForm"))==null||l.addEventListener("click",()=>{a("tfBlankModeSection").classList.add("hidden"),a("tfPublicFormSection").classList.remove("hidden")})):a("tfPublicFormSection").classList.remove("hidden"),Z(),j({name:"Mesin warmer / etalase pemanas",qty:1,watt:""});const d=n.get("brand"),p=n.get("stall");if(p){const g=I.find(x=>String(x.id)===String(p));if(g){a("tfStallId").value=g.id,a("tfBrandName").value=g.name,(g.category||"food")==="swimwear"&&(a("tfBrandCategory").value="Swimwear & Gear");const x=a("tfStallBanner");x.textContent=`🔗 Formulir terhubung ke stall terdaftar: ${g.name}`,x.classList.remove("hidden")}}else d&&(a("tfBrandName").value=d);(_=a("btnDownloadSubmittedPdf"))==null||_.addEventListener("click",()=>{C&&L(T(C),`Form-Tenant-${C.brand_name}.pdf`,"portrait")}),(h=a("formTenantKuesioner"))==null||h.addEventListener("submit",async g=>{var F;g.preventDefault();const x=a("btnSubmitTenantForm");x.disabled=!0,x.textContent="⏳ Mengirim formulir...";const $=await Q(),f=tt($);C=f;try{if(await B(A=>[f,...A]),a("tfPublicFormSection").classList.add("hidden"),a("tfSuccessSection").classList.remove("hidden"),a("tfSuccessRef").textContent=`Kode: ${f.id}`,a("tfSuccessDetail").textContent=`${f.brand_name} — PIC: ${f.pic_name} • Total daya terdaftar: ${Number(f.total_watt||0).toLocaleString("id-ID")} Watt. Simpan PDF Anda sebagai pegangan loading.`,t.organizerWa){const A=encodeURIComponent(`Halo Panitia ${t.eventName}, saya sudah mengirim Formulir Tenant (${f.id}) untuk *${f.brand_name}*.
Total Daya: ${f.total_watt} W
Loading H-1: ${f.loading_h1}`),P=a("btnConfirmWaCommittee");P.href=`https://wa.me/${t.organizerWa}?text=${A}`,P.classList.remove("hidden")}window.scrollTo({top:0,behavior:"smooth"})}catch(A){const P=' <button type="button" id="btnFallbackPdfErr" class="underline font-black ml-1 cursor-pointer">Download PDF Sekarang</button>';k("Gagal menyimpan otomatis ke server ("+A.message+"). Silakan unduh PDF lalu kirim manual ke WA panitia.","error",P),(F=document.getElementById("btnFallbackPdfErr"))==null||F.addEventListener("click",()=>{L(T(f),`Form-Tenant-${f.brand_name}.pdf`,"portrait")}),x.disabled=!1,x.textContent="📤 Kirim Formulir Tenant"}})}nt();
