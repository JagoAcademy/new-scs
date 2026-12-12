import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as _}from"./supabase-e9059105.js";let L=null,g=null,Y=[],O=[],y={id:"gelang_default",nama:"Tiket Gelang",harga:0},T=[],A=[],P=[],C=[],E=[],j=[],$={},q="ticket",X="ALL",Z="ALL",I="stalls",B=null,v=null;const a=e=>document.getElementById(e),h=e=>"Rp "+Number(e||0).toLocaleString("id-ID"),c=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function G(e,n){const t=Number(e||0),r=Number(n||0);if(r>t&&t>=0){const i=r-t,l=Math.round(i/r*100);return{hasDiscount:!0,normalPrice:r,diff:i,pct:l}}return{hasDiscount:!1,normalPrice:r,diff:0,pct:0}}function b(e,n="info"){const t=a("storeAlertBox");t&&(t.textContent=e,t.className="p-3.5 rounded-2xl text-xs font-bold border ",n==="error"?t.className+="bg-red-50 border-red-200 text-red-800":n==="success"?t.className+="bg-emerald-50 border-emerald-200 text-emerald-800":t.className+="bg-cyan-50 border-cyan-200 text-cyan-800",t.classList.remove("hidden"),setTimeout(()=>t.classList.add("hidden"),5e3))}async function It(e,n=950,t=.78){return new Promise(r=>{if(!e||!e.type.startsWith("image/"))return r(e);const i=new FileReader;i.onload=l=>{const s=new Image;s.onload=()=>{const o=document.createElement("canvas");let d=s.width,p=s.height;d>n&&(p=Math.round(p*n/d),d=n),o.width=d,o.height=p,o.getContext("2d").drawImage(s,0,0,d,p),o.toBlob(u=>{if(!u)return r(e);r(new File([u],`${Date.now()}.jpg`,{type:"image/jpeg"}))},"image/jpeg",t)},s.onerror=()=>r(e),s.src=l.target.result},i.onerror=()=>r(e),i.readAsDataURL(e)})}async function at(e,n="store"){const t=await It(e),r=`${n}_${L}_${Date.now()}_${Math.floor(Math.random()*1e3)}.jpg`,{error:i}=await _.storage.from("bukti-transaksi").upload(r,t,{upsert:!0});if(i)throw i;const{data:l}=_.storage.from("bukti-transaksi").getPublicUrl(r);return l.publicUrl}async function At(){const e=new URLSearchParams(window.location.search),n=e.get("id")||e.get("event");if(n)return n;const t=window.location.hostname.toLowerCase();if(t.endsWith(".f1swimming.com")){const r=t.replace(".f1swimming.com","");if(r&&r!=="www"){const{data:i}=await _.from("events").select("id").eq("subdomain",r).single();if(i!=null&&i.id)return i.id}}return null}function kt(e){q=["ticket","food","swimwear","merch","booth"].includes(e)?e:"ticket",document.querySelectorAll(".store-nav-tab").forEach(n=>{const t=n.getAttribute("data-store-tab"),r="store-nav-tab w-full py-2.5 px-1.5 sm:px-3 rounded-xl text-left transition cursor-pointer flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 ";if(t===q){const i=t==="ticket"?"bg-amber-500 text-slate-950 font-black shadow-xs":t==="food"?"bg-emerald-600 text-white font-black shadow-xs":t==="swimwear"?"bg-sky-600 text-white font-black shadow-xs":t==="merch"?"bg-cyan-500 text-slate-950 font-black shadow-xs":"bg-orange-500 text-white font-black shadow-xs";n.className=r+i}else n.className=r+"bg-slate-50 text-slate-700 hover:bg-slate-100 font-bold"}),a("sectionTabTicket").classList.toggle("hidden",q!=="ticket"),a("sectionTabFood").classList.toggle("hidden",q!=="food"),a("sectionTabSwimwear").classList.toggle("hidden",q!=="swimwear"),a("sectionTabMerch").classList.toggle("hidden",q!=="merch"),a("sectionTabBooth").classList.toggle("hidden",q!=="booth"),tt()}async function Pt(){var i,l;if(L=await At(),!L){a("storeHeaderEventName").textContent="ID Event Tidak Ditemukan",b("Gunakan link event yang valid (?id=...).","error");return}const e=new URLSearchParams(window.location.search),n=(e.get("tab")||"ticket").toLowerCase(),t=e.get("admin")==="1",r=e.get("stall");if(document.querySelectorAll(".store-nav-tab").forEach(s=>{s.addEventListener("click",()=>kt(s.getAttribute("data-store-tab")))}),Nt(),Ht(),await Et(),kt(n),t){const{data:{session:s}}=await _.auth.getSession();if(s)B="panitia",ot();else{const o=String(((i=g==null?void 0:g.config)==null?void 0:i.store_pin)||((l=g==null?void 0:g.config)==null?void 0:l.admin_pin)||"1234"),d=prompt(`Masukkan PIN Panitia untuk ${(g==null?void 0:g.event_name)||"Event Store"}:`);d!==null&&d.trim()===o?(B="panitia",ot()):d!==null&&b("PIN Panitia salah! Menampilkan etalase publik.","error")}return}if(r){const s=T.find(d=>String(d.id)===String(r));if(!s){b("Link Stall/Tenant tidak ditemukan atau sudah dihapus panitia.","error");return}const o=prompt(`Masukkan PIN Akses untuk "${s.name}":`);o!==null&&o.trim()===String(s.pin)?(B="stall",v={category:"food",...s},ot()):o!==null&&b(`PIN untuk "${s.name}" salah!`,"error")}}async function Et(){try{const{data:e,error:n}=await _.rpc("get_public_ticket_event_info",{p_event_id:String(L)});if(!n&&(e!=null&&e.event))g=e.event,Y=Array.isArray(e.participants)?e.participants:[];else{const{data:o,error:d}=await _.from("events").select("*").eq("id",L).single();if(d||!o)throw new Error("Data event tidak ditemukan.");g=o,Y=[]}const t=g.config||{};a("storeHeaderEventName").textContent=g.event_name||"EVENT RENANG",a("btnViewPublicStore").href=`${window.location.pathname}?id=${L}`;const r=[t.nama_kolam,g.kota,g.provinsi].filter(Boolean).join(" • "),i=g.start_date||g.event_date||"";a("tixEventLoc").textContent=[i,r].filter(Boolean).join(" | ")||"Official Swimming Event",t.nama_kolam&&(a("foodBannerTitle").textContent=`🍱 Menu Makanan & Minuman (${t.nama_kolam})`);const l=t.rekening_tiket_htm||[t.nama_bank,t.no_rekening,t.atas_nama?`a.n. ${t.atas_nama}`:""].filter(Boolean).join(" • ")||"Transfer sesuai instruksi panitia perlombaan";a("stTixRekDisplay").textContent=l,a("stCheckoutRekInfo").textContent=l,t.qris_tiket_htm&&(a("stTixQrisImg").src=t.qris_tiket_htm,a("stTixQrisBox").classList.remove("hidden"),a("stCheckoutQrisImg").src=t.qris_tiket_htm,a("stCheckoutQrisWrap").classList.remove("hidden"));const s=t.aktif_tiket_htm!==!1;Array.isArray(t.ticket_types)&&t.ticket_types.length>0?O=t.ticket_types.map((o,d)=>({id:o.id||`type_${d}`,nama:(o.nama||"Tiket Gelang").trim(),harga:Number(o.harga||0)})):O=[{id:"gelang_default",nama:"Tiket Gelang",harga:Number(t.harga_tiket_htm||0)}],y=O[0],s?(Mt(),ct(),U()):(a("tixClosedBanner").classList.remove("hidden"),a("formStoreTicket").classList.add("hidden")),T=Array.isArray(t.store_stalls)?t.store_stalls:[],A=Array.isArray(t.store_food_menu)?t.store_food_menu:[],P=Array.isArray(t.store_swimwear_products)?t.store_swimwear_products:[],C=Array.isArray(t.store_merch_products)?t.store_merch_products:[],E=Array.isArray(t.store_booth_slots)?t.store_booth_slots:[],j=Array.isArray(t.store_orders)?t.store_orders:[],H("food"),H("swimwear"),F(),K(),R(),Q(),z(),W(),V()}catch(e){b("Gagal memuat Event Store: "+e.message,"error")}}async function D(e={}){const{data:n,error:t}=await _.from("events").select("config").eq("id",L).single();if(t)throw t;const r={...(n==null?void 0:n.config)||(g==null?void 0:g.config)||{},store_stalls:T,store_food_menu:A,store_swimwear_products:P,store_merch_products:C,store_booth_slots:E,store_orders:j,...e},{error:i}=await _.from("events").update({config:r}).eq("id",L);if(i)throw i;g.config=r}function Nt(){a("subTabTixOrder").onclick=()=>{a("subTabTixOrder").className="flex-1 py-2 text-xs font-black rounded-lg bg-white text-slate-900 shadow-xs",a("subTabTixCheck").className="flex-1 py-2 text-xs font-bold rounded-lg text-slate-600",a("panelTixOrder").classList.remove("hidden"),a("panelTixCheck").classList.add("hidden")},a("subTabTixCheck").onclick=()=>{a("subTabTixCheck").className="flex-1 py-2 text-xs font-black rounded-lg bg-white text-slate-900 shadow-xs",a("subTabTixOrder").className="flex-1 py-2 text-xs font-bold rounded-lg text-slate-600",a("panelTixCheck").classList.remove("hidden"),a("panelTixOrder").classList.add("hidden")};const e=a("stTixQty");a("stTixMinus").onclick=()=>{e.value=Math.max(1,parseInt(e.value||"1",10)-1),U()},a("stTixPlus").onclick=()=>{e.value=Math.min(100,parseInt(e.value||"1",10)+1),U()},e.addEventListener("input",U),a("btnStTixAgain").onclick=()=>{a("stTixReceiptBox").classList.add("hidden"),a("formStoreTicket").classList.remove("hidden"),a("stTixProofFile").value="",e.value=1,U()},a("btnStTixCheck").onclick=async()=>{const n=a("stTixCheckInput").value.trim(),t=a("stTixCheckResult");if(!n)return b("Masukkan kode referensi tiket terlebih dahulu.","error");t.innerHTML='<p class="text-xs text-slate-400 text-center py-3">Mengecek status...</p>';try{const{data:r,error:i}=await _.rpc("get_public_ticket_receipt",{p_kode_tiket:n});if(i)throw i;if(!r){t.innerHTML=`<p class="text-xs text-red-600 font-bold text-center py-3">Kode "${c(n)}" tidak ditemukan.</p>`;return}const s=String(r.status_pembayaran||"Pending").toLowerCase()==="lunas";t.innerHTML=`
                <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs space-y-1">
                    <div class="flex justify-between items-center">
                        <span class="font-mono font-black">${c(r.kode_tiket)}</span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-black ${s?"bg-emerald-100 text-emerald-800":"bg-amber-100 text-amber-800"}">
                            ${s?"TERVERIFIKASI":c(r.status_pembayaran)}
                        </span>
                    </div>
                    <p><strong>Pemesan:</strong> ${c(r.nama_pembeli)} (${c(r.klub_asal)})</p>
                    <p><strong>Tiket:</strong> ${c(r.tipe_tiket||"Tiket Gelang")} x${r.jumlah_tiket} (${h(r.total_harga)})</p>
                </div>`}catch(r){t.innerHTML=`<p class="text-xs text-red-600 font-bold text-center py-3">${c(r.message)}</p>`}},a("formStoreTicket").addEventListener("submit",async n=>{n.preventDefault();const t=a("stTixKlub").value;if(!t)return b("Pilih klub / sekolah terlebih dahulu.","error");const r=a("stTixAtlet"),i=r.value||null,l=r.options[r.selectedIndex],s=i&&l?l.getAttribute("data-nama")||l.textContent:null,o=a("stTixBuyerName").value.trim(),d=a("stTixBuyerWa").value.trim(),p=Math.max(1,parseInt(a("stTixQty").value||"1",10)),u=Number((y==null?void 0:y.harga)||0),f=(y==null?void 0:y.nama)||"Tiket Gelang",m=p*u,k=a("stTixProofFile").files[0];if(m>0&&!k)return b("Upload bukti transfer terlebih dahulu.","error");const w=a("btnSubmitStoreTicket");w.disabled=!0,w.textContent="⏳ Mengirim Pemesanan...";try{let x=null;k&&(x=await at(k,"tiket"));const M=`ORD-${Date.now().toString().slice(-4)}${Math.floor(10+Math.random()*89)}`,{error:S}=await _.from("event_tickets").insert([{event_id:g.id,kode_tiket:M,registration_id:i,nama_atlet:s,klub_asal:t,tipe_tiket:f,nama_pembeli:o,no_wa:d,jumlah_tiket:p,harga_satuan:u,total_harga:m,bukti_url:x,status_pembayaran:"Pending"}]);if(S)throw S;a("stTixResCode").textContent=M,a("stTixResDetail").textContent=`${o} (${t}) • ${p}x ${f} (${h(m)})`,a("formStoreTicket").classList.add("hidden"),a("stTixReceiptBox").classList.remove("hidden")}catch(x){b("Gagal memesan tiket: "+x.message,"error")}finally{w.disabled=!1,w.textContent="📤 Kirim Pemesanan Tiket"}})}function Mt(){const e=a("stTixKlub"),n=new Map;Y.forEach(i=>{const l=(i.klub_asal||"Individu").trim(),s=l.toUpperCase();n.has(s)||n.set(s,l)});const t=Array.from(n.values()).sort((i,l)=>i.localeCompare(l,"id"));let r='<option value="">-- Pilih Klub / Sekolah Asal --</option>';t.forEach(i=>{r+=`<option value="${c(i)}">${c(i)}</option>`}),r+='<option value="Umum / Non-Kontingen">Umum / Penonton Non-Kontingen</option>',e.innerHTML=r,e.onchange=()=>{const i=a("stTixAtlet"),l=e.value;if(!l||l==="Umum / Non-Kontingen"){i.innerHTML='<option value="">-- Umum / Tanpa Atlet Terkait --</option>';return}const s=l.trim().toUpperCase(),o=Y.filter(p=>(p.klub_asal||"").trim().toUpperCase()===s);let d=`<option value="">-- Kolektif Klub ${c(l)} --</option>`;o.forEach(p=>{d+=`<option value="${c(p.id)}" data-nama="${c(p.nama_peserta)}">${c(p.nama_peserta)} (${c(p.kelompok_umur)})</option>`}),i.innerHTML=d}}function ct(){const e=a("stTixTypesList");e.innerHTML=O.map((n,t)=>{const r=(y==null?void 0:y.id)===n.id;return`<button type="button" data-idx="${t}" class="btn-st-tix-type text-left p-3 rounded-xl border transition flex items-center justify-between ${r?"border-amber-500 bg-amber-50":"border-slate-200 bg-slate-50"}">
                <div>
                    <span class="text-xs font-black text-slate-900 block">${c(n.nama)}</span>
                    <span class="text-[11px] font-bold text-amber-700">${h(n.harga)}</span>
                </div>
                <span class="text-xs font-black ${r?"text-amber-600":"text-slate-300"}">✓</span>
            </button>`}).join(""),e.querySelectorAll(".btn-st-tix-type").forEach(n=>{n.onclick=()=>{y=O[Number(n.getAttribute("data-idx"))],ct(),U()}})}function U(){const e=Math.max(1,parseInt(a("stTixQty").value||"1",10)),n=Number((y==null?void 0:y.harga)||0),t=e*n;a("tixSelectedTypeName").textContent=(y==null?void 0:y.nama)||"Tiket Gelang",a("tixSelectedTypePrice").textContent=h(n),a("stTixTotalDisplay").textContent=h(t),a("stTixProofFile").required=t>0,a("stTixProofStar").classList.toggle("hidden",t<=0)}function pt(){return[...A.map(e=>({...e,category:"food"})),...P.map(e=>({...e,category:"swimwear"})),...C.map(e=>({...e,category:"merch"})),...E.map(e=>({...e,category:"booth"}))]}function nt(e,n="text-emerald-700"){const t=G(e.price,e.normal_price);return t.hasDiscount?`
        <div class="mt-1.5 space-y-0.5">
            <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] text-slate-400 line-through font-bold">${h(t.normalPrice)}</span>
                <span class="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded">HEMAT ${t.pct}%</span>
            </div>
            <p class="text-sm font-black ${n}">${h(e.price)} <span class="text-[10px] font-bold text-slate-500">Online</span></p>
        </div>
    `:`<p class="text-sm font-black ${n} mt-1.5">${h(e.price)}</p>`}function H(e){const n=e==="swimwear",t=a(n?"swimStallFilterWrap":"foodStallFilterWrap"),r=T.filter(o=>(o.category||"food")===e);if(r.length<=1){t.classList.add("hidden");return}t.classList.remove("hidden");const i=n?Z:X,l=n?"bg-sky-600 text-white border-sky-600":"bg-emerald-600 text-white border-emerald-600",s=[{id:"ALL",name:n?"Semua Store":"Semua Stand"},...r.map(o=>({id:o.id,name:o.name}))];t.innerHTML=s.map(o=>{const d=i===o.id;return`<button type="button" data-filter-stall="${c(o.id)}" class="px-3 py-1.5 rounded-full text-[11px] font-black shrink-0 border transition ${d?l:"bg-white text-slate-600 border-slate-200 hover:bg-slate-100"}">${c(o.name)}</button>`}).join(""),t.querySelectorAll("[data-filter-stall]").forEach(o=>{o.onclick=()=>{const d=o.getAttribute("data-filter-stall");n?(Z=d,H("swimwear"),K()):(X=d,H("food"),F())}})}function F(){const e=a("foodCatalogGrid"),n=X==="ALL"?A:A.filter(t=>String(t.stall_id)===String(X));if(n.length===0){e.innerHTML=`<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Menu makanan & minuman belum tersedia.
        </div>`;return}e.innerHTML=n.map(t=>{const r=$[t.id]||0,i=Number(t.qty||0),l=i<=0,s=G(t.price,t.normal_price),o=T.find(u=>String(u.id)===String(t.stall_id)),d=(o==null?void 0:o.name)||t.stall_name||"",p=t.image_url||"https://placehold.co/400x300/d1fae5/065f46?text=Menu+F%26B";return`
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${l?"opacity-65":""}">
                <div>
                    <div class="relative aspect-[4/3] bg-emerald-50">
                        <img src="${c(p)}" class="w-full h-full object-cover" loading="lazy">
                        ${s.hasDiscount?`<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white shadow-xs">PROMO ONLINE -${s.pct}%</span>`:""}
                        <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black ${l?"bg-red-600 text-white":"bg-slate-900/80 text-white"}">
                            ${l?"Habis":`Sisa: ${i}`}
                        </span>
                    </div>
                    <div class="p-3">
                        <div class="flex flex-wrap gap-1">
                            ${d?`<span class="text-[10px] font-black text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">🏪 ${c(d)}</span>`:""}
                            ${t.variant?`<span class="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">${c(t.variant)}</span>`:""}
                        </div>
                        <h3 class="text-xs font-black text-slate-900 mt-1.5 line-clamp-2">${c(t.name)}</h3>
                        ${t.description?`<p class="text-[11px] text-slate-500 mt-0.5 line-clamp-2">${c(t.description)}</p>`:""}
                        ${nt(t,"text-emerald-700")}
                    </div>
                </div>
                <div class="px-3 pb-3">
                    ${it(t.id,i,r,"+ Pesan Promo")}
                </div>
            </div>`}).join(""),rt(e)}function K(){const e=a("swimwearCatalogGrid"),n=Z==="ALL"?P:P.filter(t=>String(t.stall_id)===String(Z));if(n.length===0){e.innerHTML=`<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Koleksi swimwear & perlengkapan renang belum diunggah tenant.
        </div>`;return}e.innerHTML=n.map(t=>{const r=$[t.id]||0,i=Number(t.qty||0),l=i<=0,s=G(t.price,t.normal_price),o=T.find(u=>String(u.id)===String(t.stall_id)),d=(o==null?void 0:o.name)||t.stall_name||"",p=t.image_url||"https://placehold.co/400x400/e0f2fe/0369a1?text=Swimwear";return`
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${l?"opacity-65":""}">
                <div>
                    <div class="relative aspect-square bg-sky-50">
                        <img src="${c(p)}" class="w-full h-full object-cover" loading="lazy">
                        ${s.hasDiscount?`<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white shadow-xs">DISKON ${s.pct}%</span>`:""}
                        <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black ${l?"bg-red-600 text-white":"bg-slate-900/80 text-white"}">
                            ${l?"Habis":`Stok: ${i}`}
                        </span>
                    </div>
                    <div class="p-3">
                        <div class="flex flex-wrap gap-1">
                            ${d?`<span class="text-[10px] font-black text-sky-800 bg-sky-100 px-1.5 py-0.5 rounded">🩱 ${c(d)}</span>`:""}
                            ${t.variant?`<span class="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">${c(t.variant)}</span>`:""}
                        </div>
                        <h3 class="text-xs font-black text-slate-900 mt-1.5 line-clamp-2">${c(t.name)}</h3>
                        ${t.description?`<p class="text-[11px] text-slate-500 mt-0.5 line-clamp-2">${c(t.description)}</p>`:""}
                        ${nt(t,"text-sky-700")}
                    </div>
                </div>
                <div class="px-3 pb-3">
                    ${it(t.id,i,r,"+ Pilih Produk")}
                </div>
            </div>`}).join(""),rt(e)}function R(){const e=a("merchCatalogGrid");if(a("merchCountBadge").textContent=`${C.length} produk`,C.length===0){e.innerHTML=`<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Belum ada merchandise yang diunggah panitia untuk event ini.
        </div>`;return}e.innerHTML=C.map(n=>{const t=$[n.id]||0,r=Number(n.qty||0),i=r<=0,l=G(n.price,n.normal_price),s=n.image_url||"https://placehold.co/400x400/e2e8f0/64748b?text=Merch";return`
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${i?"opacity-65":""}">
                <div>
                    <div class="relative aspect-square bg-slate-100">
                        <img src="${c(s)}" class="w-full h-full object-cover" loading="lazy">
                        ${l.hasDiscount?`<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white">DISKON ${l.pct}%</span>`:""}
                        <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black ${i?"bg-red-600 text-white":"bg-slate-900/80 text-white"}">
                            ${i?"Habis":`Stok: ${r}`}
                        </span>
                    </div>
                    <div class="p-3">
                        ${n.variant?`<span class="text-[10px] font-black text-cyan-700 bg-cyan-50 px-1.5 py-0.5 rounded">${c(n.variant)}</span>`:""}
                        <h3 class="text-xs font-black text-slate-900 mt-1 line-clamp-2">${c(n.name)}</h3>
                        ${nt(n,"text-cyan-700")}
                    </div>
                </div>
                <div class="px-3 pb-3">
                    ${it(n.id,r,t)}
                </div>
            </div>`}).join(""),rt(e)}function Q(){const e=a("boothCatalogGrid");if(E.length===0){e.innerHTML=`<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Belum ada slot sewa booth kuliner yang dibuka untuk event ini.
        </div>`;return}e.innerHTML=E.map(n=>{const t=$[n.id]||0,r=Number(n.qty||0),i=r<=0,l=n.image_url||"https://placehold.co/600x360/ffedd5/9a3412?text=Booth+Kuliner";return`
            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between ${i?"opacity-65":""}">
                <div>
                    <div class="relative h-40 bg-orange-50">
                        <img src="${c(l)}" class="w-full h-full object-cover" loading="lazy">
                        <span class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-black ${i?"bg-red-600 text-white":"bg-slate-900/85 text-amber-300"}">
                            ${i?"Slot Penuh":`Sisa ${r} Booth`}
                        </span>
                    </div>
                    <div class="p-4 space-y-1">
                        ${n.variant?`<span class="text-[10px] font-black text-orange-700 bg-orange-50 px-2 py-0.5 rounded">${c(n.variant)}</span>`:""}
                        <h3 class="text-sm font-black text-slate-900">${c(n.name)}</h3>
                        ${n.description?`<p class="text-xs text-slate-500">${c(n.description)}</p>`:""}
                        ${nt(n,"text-orange-600")}
                    </div>
                </div>
                <div class="px-4 pb-4">
                    ${it(n.id,r,t,"Booking Booth")}
                </div>
            </div>`}).join(""),rt(e)}function it(e,n,t,r="+ Tambah"){return n<=0?'<button disabled class="w-full py-2 rounded-xl bg-slate-200 text-slate-500 text-[11px] font-bold">Tidak Tersedia</button>':t===0?`<button type="button" data-cart-inc="${e}" class="w-full py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-[11px] font-black transition">${r}</button>`:`<div class="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-2 py-1">
        <button type="button" data-cart-dec="${e}" class="w-7 h-7 rounded-lg bg-white text-slate-900 font-black text-sm">-</button>
        <span class="text-xs font-black text-emerald-950">${t}</span>
        <button type="button" data-cart-inc="${e}" class="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-sm">+</button>
    </div>`}function rt(e){e.querySelectorAll("[data-cart-inc]").forEach(n=>{n.onclick=()=>{const t=n.getAttribute("data-cart-inc"),r=pt().find(l=>l.id===t);if(!r)return;const i=$[t]||0;if(i>=Number(r.qty||0))return b(`Maksimal stok/slot ${r.name} hanya ${r.qty}.`,"error");$[t]=i+1,F(),K(),R(),Q(),tt()}}),e.querySelectorAll("[data-cart-dec]").forEach(n=>{n.onclick=()=>{const t=n.getAttribute("data-cart-dec");$[t]&&($[t]-=1,$[t]<=0&&delete $[t],F(),K(),R(),Q(),tt())}})}function tt(){let e=0,n=0,t=0;const r=pt();Object.entries($).forEach(([s,o])=>{const d=r.find(p=>p.id===s);if(d&&o>0){e+=o,n+=Number(d.price||0)*o;const p=G(d.price,d.normal_price);p.hasDiscount&&(t+=p.diff*o)}}),a("stCartCount").textContent=e,a("stCartTotal").textContent=h(n);const i=a("stCartSavingsBadge");t>0?(i.textContent=`Hemat ${h(t)} vs OTS!`,i.classList.remove("hidden")):i.classList.add("hidden");const l=e<=0||q==="ticket"||!a("storeAdminArea").classList.contains("hidden");a("storeFloatingCart").classList.toggle("hidden",l)}a("btnOpenStoreCheckout").onclick=()=>{const e=pt();let n=0,t=0;const r=Object.entries($).map(([i,l])=>{const s=e.find(u=>u.id===i);if(!s)return"";const o=Number(s.price||0)*l;n+=o;const d=G(s.price,s.normal_price);return d.hasDiscount&&(t+=d.diff*l),`<div class="flex justify-between">
                <span>[${s.category==="food"?"F&B":s.category==="swimwear"?"SWIMWEAR":s.category==="booth"?"BOOTH":"MERCH"}] ${c(s.name)} <strong>x${l}</strong></span>
                <span class="font-black">${h(o)}</span>
            </div>`}).join("");a("stCheckoutSummary").innerHTML=`${r}
        ${t>0?`<div class="flex justify-between text-emerald-700 font-bold pt-1"><span>Total Hemat Diskon Online</span><span>-${h(t)}</span></div>`:""}
        <div class="border-t border-slate-200 pt-1.5 mt-1.5 flex justify-between text-sm font-black">
            <span>Total Tagihan</span>
            <span class="text-emerald-700">${h(n)}</span>
        </div>`,a("modalStoreCheckout").classList.remove("hidden")};a("btnCloseStoreCheckout").onclick=()=>a("modalStoreCheckout").classList.add("hidden");a("formStoreCheckout").addEventListener("submit",async e=>{e.preventDefault();const n=a("btnSubmitStoreCheckout");n.disabled=!0,n.textContent="⏳ Memproses Pesanan...";try{const{data:t,error:r}=await _.from("events").select("config").eq("id",L).single();if(r)throw r;const i=(t==null?void 0:t.config)||{};A=Array.isArray(i.store_food_menu)?i.store_food_menu:[],P=Array.isArray(i.store_swimwear_products)?i.store_swimwear_products:[],C=Array.isArray(i.store_merch_products)?i.store_merch_products:[],E=Array.isArray(i.store_booth_slots)?i.store_booth_slots:[],j=Array.isArray(i.store_orders)?i.store_orders:[];const l=[];let s=0;for(const[u,f]of Object.entries($)){let m=A.find(x=>x.id===u),k="food";if(m||(m=P.find(x=>x.id===u),k="swimwear"),m||(m=C.find(x=>x.id===u),k="merch"),m||(m=E.find(x=>x.id===u),k="booth"),!m||Number(m.qty||0)<f)throw new Error(`Stok/slot "${(m==null?void 0:m.name)||"Item"}" tidak mencukupi.`);m.qty=Number(m.qty)-f;const w=Number(m.price||0)*f;s+=w,l.push({item_id:m.id,category:k,stall_id:m.stall_id||"",stall_name:m.stall_name||"",name:m.name,variant:m.variant||"",price:Number(m.price||0),normal_price:Number(m.normal_price||0),qty:f,subtotal:w})}let o="";const d=a("stBuyerProof").files[0];d&&(o=await at(d,"store_proof"));const p={order_id:"STR-"+Date.now().toString().slice(-6),created_at:new Date().toISOString(),buyer_name:a("stBuyerName").value.trim(),buyer_wa:a("stBuyerWa").value.trim(),buyer_org:a("stBuyerOrg").value.trim(),buyer_note:a("stBuyerNote").value.trim(),items:l,total_amount:s,proof_url:o,status:"Pending"};j.unshift(p),await D(),$={},a("formStoreCheckout").reset(),a("modalStoreCheckout").classList.add("hidden"),F(),K(),R(),Q(),W(),V(),tt(),b(`Pesanan ${p.order_id} berhasil dikirim! Harga promo & stok otomatis dikunci.`,"success")}catch(t){b(t.message||"Gagal memproses pesanan.","error")}finally{n.disabled=!1,n.textContent="✅ Kirim Pesanan & Kunci Harga Promo"}});function ot(){a("storePublicArea").classList.add("hidden"),a("storeSideNav").classList.add("hidden"),a("storeFloatingCart").classList.add("hidden"),a("storeAdminArea").classList.remove("hidden"),a("storeHeaderModeTag").classList.remove("hidden");const e=B==="stall"&&v,n=e?v.category||"food":null,t=n==="swimwear";a("storeHeaderModeTag").textContent=e?`Tenant: ${v.name}`:"Panel Panitia",a("adminModeBadge").textContent=e?`${t?"🩱":"🏪"} Portal Tenant: ${v.name}`:"⚙️ Panel Panitia Event Store",a("adminModeTitle").textContent=e?t?"Input Produk Swimwear, Harga Promo & Cek Pesanan":"Input Menu Makanan, Harga Promo Online & Cek Pesanan":"Buat Tenant, Kelola F&B, Swimwear, Merch & Pesanan",document.querySelectorAll(".admin-sub-tab").forEach(i=>{const l=i.getAttribute("data-admin-sub"),s=e&&l!==n&&l!=="orders";i.classList.toggle("hidden",s)}),a("adminSubTabsBar").className=e?"grid grid-cols-2 gap-1.5 bg-slate-200/80 p-1 rounded-xl":"grid grid-cols-7 gap-1 bg-slate-200/80 p-1 rounded-xl";const r=new URLSearchParams(window.location.search).get("sub");vt(e?n:["tickets","stalls","food","swimwear","merch","booth","orders"].includes(r)?r:"tickets")}function vt(e){var n;I=e,document.querySelectorAll(".admin-sub-tab").forEach(t=>{const r=t.getAttribute("data-admin-sub");t.classList.toggle("bg-white",r===e),t.classList.toggle("text-slate-900",r===e),t.classList.toggle("font-black",r===e),t.classList.toggle("shadow-xs",r===e),t.classList.toggle("text-slate-600",r!==e),t.classList.toggle("font-bold",r!==e)}),(n=a("adminPanelTickets"))==null||n.classList.toggle("hidden",e!=="tickets"),a("adminPanelStalls").classList.toggle("hidden",e!=="stalls"),a("adminPanelCatalogEditor").classList.toggle("hidden",!["food","swimwear","merch","booth"].includes(e)),a("adminPanelOrders").classList.toggle("hidden",e!=="orders"),e==="tickets"?Dt():e==="stalls"?z():e==="orders"?V():(lt(e),W())}function St(e="food",n=""){const t=a("inpStoreItemStallId");if(B==="stall"&&v){t.innerHTML=`<option value="${c(v.id)}">${c(v.name)}</option>`;return}const r=T.filter(i=>(i.category||"food")===e);if(r.length===0){t.innerHTML=`<option value="">-- Umum / Panitia (Belum ada Tenant ${e==="swimwear"?"Swimwear":"F&B"}) --</option>`;return}t.innerHTML='<option value="">-- Pilih Stall / Tenant --</option>'+r.map(i=>`<option value="${c(i.id)}" ${String(i.id)===String(n)?"selected":""}>${c(i.name)}</option>`).join("")}function et(){const e=G(a("inpStoreItemPrice").value,a("inpStoreItemNormalPrice").value),n=a("previewDiscountBadge");e.hasDiscount?n.textContent=`✅ Tampil di Etalase: Harga Normal ${h(e.normalPrice)} dicoret → Harga Online ${h(a("inpStoreItemPrice").value)} (HEMAT ${e.pct}% / ${h(e.diff)})`:n.textContent="Isi Harga Normal lebih tinggi dari Harga Online untuk memunculkan label HEMAT %."}function lt(e=I){a("formStoreItem").reset(),a("editStoreItemId").value="",a("editStoreItemCategory").value=["food","swimwear","booth"].includes(e)?e:"merch",a("btnCancelStoreItemEdit").classList.add("hidden"),a("wrapPreviewStoreItem").classList.add("hidden"),et();const n=e==="food"||e==="swimwear",t=n&&B==="panitia";a("wrapSelectStallForFood").classList.toggle("hidden",!t),n&&St(e),e==="food"?(a("formStoreItemTitle").textContent="+ Tambah Menu Makanan / Minuman",a("lblStoreItemName").textContent="Nama Menu Makanan / Minuman *",a("inpStoreItemName").placeholder="Contoh: Paket Nasi Ayam Bakar",a("lblStoreItemVariant").textContent="Varian / Keterangan Paket",a("inpStoreItemVariant").placeholder="Contoh: Free Es Teh • Ambil Jam 12.00",a("lblStoreItemQty").textContent="Kuota Porsi Tersedia *",a("adminListTitle").textContent="Daftar Menu F&B Aktif"):e==="swimwear"?(a("formStoreItemTitle").textContent="+ Tambah Produk Swimwear & Gear",a("lblStoreItemName").textContent="Nama Produk Swimwear / Gear *",a("inpStoreItemName").placeholder="Contoh: Jammer Racing Pro / Kacamata Anti-Fog",a("lblStoreItemVariant").textContent="Ukuran / Warna",a("inpStoreItemVariant").placeholder="Contoh: Size 28, 30, 32 • Warna Navy/Black",a("lblStoreItemQty").textContent="Stok Produk *",a("adminListTitle").textContent="Daftar Produk Swimwear Aktif"):e==="booth"?(a("formStoreItemTitle").textContent="+ Tambah Slot Sewa Booth Kuliner",a("lblStoreItemName").textContent="Nama Paket Booth *",a("inpStoreItemName").placeholder="Contoh: Booth Kuliner VIP Depan Kolam",a("lblStoreItemVariant").textContent="Ukuran & Fasilitas",a("inpStoreItemVariant").placeholder="Contoh: Tenda 3x3m + 1 Meja + Listrik 450W",a("lblStoreItemQty").textContent="Jumlah Slot Tersedia *",a("adminListTitle").textContent="Daftar Paket Booth Aktif"):(a("formStoreItemTitle").textContent="+ Tambah Produk Merchandise",a("lblStoreItemName").textContent="Nama Produk *",a("inpStoreItemName").placeholder="Contoh: Kaos Official Event",a("lblStoreItemVariant").textContent="Varian / Ukuran",a("inpStoreItemVariant").placeholder="Contoh: Size S, M, L, XL",a("lblStoreItemQty").textContent="Stok Qty *",a("adminListTitle").textContent="Daftar Produk Merch Aktif")}function Ht(){document.querySelectorAll(".admin-sub-tab").forEach(e=>{e.onclick=()=>vt(e.getAttribute("data-admin-sub"))}),a("formCreateStall").addEventListener("submit",async e=>{e.preventDefault();const n=a("inpStallCategory").value||"food",t=a("inpStallName").value.trim(),r=a("inpStallPin").value.trim();if(!t||!r)return;const i=a("btnSaveStall");i.disabled=!0,i.textContent="⏳ Menyimpan Tenant...";try{const l={id:"STL-"+Date.now().toString(36).toUpperCase(),category:n,name:t,pin:r,created_at:new Date().toISOString()};T.unshift(l),await D(),a("formCreateStall").reset(),z(),H("food"),H("swimwear"),b(`Tenant "${t}" (${n==="swimwear"?"Swimwear":"F&B"}) berhasil dibuat!`,"success")}catch(l){b("Gagal membuat tenant: "+l.message,"error")}finally{i.disabled=!1,i.textContent="✅ Simpan Tenant & Buat Link Akses"}}),a("inpStoreItemNormalPrice").addEventListener("input",et),a("inpStoreItemPrice").addEventListener("input",et),a("inpStoreItemImg").onchange=e=>{const n=e.target.files[0];n&&(a("imgPreviewStoreItem").src=URL.createObjectURL(n),a("wrapPreviewStoreItem").classList.remove("hidden"))},a("btnCancelStoreItemEdit").onclick=()=>lt(I),a("formStoreItem").addEventListener("submit",async e=>{var t,r;e.preventDefault();const n=a("btnSaveStoreItem");n.disabled=!0,n.textContent="⏳ Menyimpan...";try{const i=a("editStoreItemId").value,l=a("editStoreItemCategory").value,s=l==="food"?A:l==="swimwear"?P:l==="booth"?E:C,o=a("inpStoreItemName").value.trim(),d=a("inpStoreItemVariant").value.trim(),p=Number(a("inpStoreItemNormalPrice").value||0),u=Number(a("inpStoreItemPrice").value||0),f=Number(a("inpStoreItemQty").value||0),m=a("inpStoreItemDesc").value.trim(),k=a("inpStoreItemImg").files[0];let w="",x="";(l==="food"||l==="swimwear")&&(B==="stall"&&v?(w=v.id,x=v.name):(w=a("inpStoreItemStallId").value||"",x=((t=T.find(S=>String(S.id)===String(w)))==null?void 0:t.name)||""));let M="";if(i&&(M=((r=s.find(S=>S.id===i))==null?void 0:r.image_url)||""),k&&(M=await at(k,l)),i){const S=s.findIndex(J=>J.id===i);S!==-1&&(s[S]={...s[S],stall_id:w,stall_name:x,name:o,variant:d,normal_price:p,price:u,qty:f,description:m,image_url:M})}else{const S=l==="food"?"FNB-":l==="swimwear"?"SWM-":l==="booth"?"BTH-":"MRC-";s.unshift({id:S+Date.now().toString(36).toUpperCase(),stall_id:w,stall_name:x,name:o,variant:d,normal_price:p,price:u,qty:f,description:m,image_url:M})}await D(),lt(l),F(),K(),R(),Q(),W(),b("Produk berhasil disimpan ke Event Store!","success")}catch(i){b("Gagal menyimpan item: "+i.message,"error")}finally{n.disabled=!1,n.textContent="💾 Simpan ke Katalog Store"}})}function z(){const e=a("adminStallsList");if(T.length===0){e.innerHTML='<p class="text-xs text-slate-400 text-center py-4">Belum ada Stall/Tenant dibuat. Tambahkan di form atas.</p>';return}e.innerHTML=T.map(n=>{const r=(n.category||"food")==="swimwear",i=`${window.location.origin}${window.location.pathname}?id=${L}&stall=${n.id}`;return`<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="px-2 py-0.5 rounded text-[10px] font-black ${r?"bg-sky-100 text-sky-800":"bg-emerald-100 text-emerald-800"}">
                            ${r?"🩱 SWIMWEAR":"🍱 F&B"}
                        </span>
                        <p class="text-xs font-black text-slate-900">${c(n.name)}</p>
                    </div>
                    <p class="text-[11px] text-slate-600 mt-1">PIN Akses: <span class="font-mono font-black bg-white px-2 py-0.5 rounded border border-slate-300">${c(n.pin)}</span></p>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                    <button type="button" data-toggle-cat="${c(n.id)}" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-[11px] font-bold">
                        Ubah ke ${r?"F&B":"Swimwear"}
                    </button>
                    <button type="button" data-copy-stall="${c(i)}" data-stall-name="${c(n.name)}" data-stall-pin="${c(n.pin)}" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">
                        📋 Salin Link & PIN
                    </button>
                    <button type="button" data-del-stall="${c(n.id)}" class="px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-[11px] font-bold">
                        Hapus
                    </button>
                </div>
            </div>`}).join(""),e.querySelectorAll("[data-toggle-cat]").forEach(n=>{n.onclick=async()=>{const t=n.getAttribute("data-toggle-cat"),r=T.find(i=>String(i.id)===String(t));r&&(r.category=(r.category||"food")==="swimwear"?"food":"swimwear",await D(),z(),H("food"),H("swimwear"),b(`Kategori "${r.name}" diubah ke ${r.category==="swimwear"?"Swimwear":"F&B"}.`,"success"))}}),e.querySelectorAll("[data-copy-stall]").forEach(n=>{n.onclick=()=>{var s;const t=n.getAttribute("data-copy-stall"),r=n.getAttribute("data-stall-name"),i=n.getAttribute("data-stall-pin"),l=`Link Input Produk & Promo Online (${r}):
${t}
PIN Akses: ${i}`;(s=navigator.clipboard)==null||s.writeText(l),b(`Link & PIN untuk "${r}" berhasil disalin!`,"success")}}),e.querySelectorAll("[data-del-stall]").forEach(n=>{n.onclick=async()=>{const t=n.getAttribute("data-del-stall");confirm("Hapus stall/tenant ini?")&&(T=T.filter(r=>String(r.id)!==String(t)),await D(),z(),H("food"),H("swimwear"))}})}function W(){const e=a("adminStoreItemsList");let n=I==="food"?A:I==="swimwear"?P:I==="booth"?E:C;if(B==="stall"&&v&&(n=n.filter(t=>String(t.stall_id)===String(v.id))),n.length===0){e.innerHTML='<p class="text-xs text-slate-400 text-center py-4">Belum ada item di kategori ini.</p>';return}e.innerHTML=n.map(t=>{const r=t.image_url||"https://placehold.co/200x200/e2e8f0/64748b?text=Item",i=G(t.price,t.normal_price);return`<div class="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="flex items-center gap-2.5 min-w-0">
                    <img src="${c(r)}" class="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0">
                    <div class="min-w-0">
                        <p class="text-xs font-black text-slate-900 truncate">${c(t.name)}</p>
                        ${t.stall_name?`<p class="text-[10px] font-bold text-emerald-700 truncate">🏪 ${c(t.stall_name)}</p>`:""}
                        <p class="text-[11px] font-bold text-slate-700">
                            ${i.hasDiscount?`<span class="line-through text-slate-400 mr-1">${h(i.normalPrice)}</span>`:""}
                            <span class="text-emerald-700">${h(t.price)}</span> • Stok: ${t.qty}
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-st-edit="${t.id}" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-[11px] font-bold">Edit</button>
                    <button type="button" data-st-del="${t.id}" class="px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-[11px] font-bold">Hapus</button>
                </div>
            </div>`}).join(""),e.querySelectorAll("[data-st-edit]").forEach(t=>{t.onclick=()=>{const r=t.getAttribute("data-st-edit"),i=n.find(l=>l.id===r);i&&(a("editStoreItemId").value=i.id,a("inpStoreItemName").value=i.name,a("inpStoreItemVariant").value=i.variant||"",a("inpStoreItemNormalPrice").value=i.normal_price||"",a("inpStoreItemPrice").value=i.price,a("inpStoreItemQty").value=i.qty,a("inpStoreItemDesc").value=i.description||"",(I==="food"||I==="swimwear")&&St(I,i.stall_id||""),a("formStoreItemTitle").textContent="Edit: "+i.name,a("btnCancelStoreItemEdit").classList.remove("hidden"),et(),i.image_url&&(a("imgPreviewStoreItem").src=i.image_url,a("wrapPreviewStoreItem").classList.remove("hidden")))}}),e.querySelectorAll("[data-st-del]").forEach(t=>{t.onclick=async()=>{const r=t.getAttribute("data-st-del");confirm("Hapus item ini dari store?")&&(I==="food"?A=A.filter(i=>i.id!==r):I==="swimwear"?P=P.filter(i=>i.id!==r):I==="booth"?E=E.filter(i=>i.id!==r):C=C.filter(i=>i.id!==r),await D(),F(),K(),R(),Q(),W())}})}function V(){const e=B==="stall"&&v,n=e?v.category||"food":null,t=e?j.filter(i=>Array.isArray(i.items)&&i.items.some(l=>l.category===n&&String(l.stall_id)===String(v.id))):j;a("adminStoreOrderCount").textContent=t.length;const r=a("adminStoreOrdersList");if(t.length===0){r.innerHTML=`<p class="text-xs text-slate-400 text-center py-6 bg-white rounded-2xl border border-slate-200">
            ${e?`Belum ada pesanan masuk untuk ${c(v.name)}.`:"Belum ada pesanan Store masuk."}
        </p>`;return}r.innerHTML=t.map(i=>{const l=i.status==="Lunas",s=i.status==="Dibatalkan",o=l?"bg-emerald-100 text-emerald-800":s?"bg-red-100 text-red-700":"bg-amber-100 text-amber-800",p=(e?(i.items||[]).filter(m=>m.category===n&&String(m.stall_id)===String(v.id)):i.items||[]).map(m=>{const k=m.category==="food"?"F&B":m.category==="swimwear"?"SWIMWEAR":m.category==="booth"?"BOOTH":"MERCH",w=m.stall_name?` (${c(m.stall_name)})`:"";return`<li>[${k}]${w} ${c(m.name)} x${m.qty} (${h(m.subtotal)})</li>`}).join(""),u=String(i.buyer_wa||"").replace(/[^0-9]/g,"").replace(/^0/,"62"),f=encodeURIComponent(`Halo ${i.buyer_name}, pesanan Event Store (${i.order_id}) Anda berstatus: ${i.status}. Terima kasih!`);return`<div class="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div class="flex justify-between items-center">
                    <span class="font-mono font-black">${c(i.order_id)} • ${c(i.buyer_name)}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${o}">${c(i.status)}</span>
                </div>
                <p class="text-[11px] text-slate-500">Klub/Brand: <strong>${c(i.buyer_org)}</strong> | WA: ${c(i.buyer_wa)}</p>
                <ul class="list-disc pl-4 text-slate-700 space-y-0.5">${p}</ul>
                ${i.buyer_note?`<p class="text-[11px] italic text-slate-500">Catatan: ${c(i.buyer_note)}</p>`:""}
                <div class="flex items-center justify-between pt-2 border-t border-slate-100 flex-wrap gap-2">
                    <span class="font-black text-emerald-700">Total: ${h(i.total_amount)}</span>
                    <div class="flex items-center gap-1.5">
                        ${i.proof_url?`<a href="${c(i.proof_url)}" target="_blank" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold">Bukti</a>`:""}
                        ${u?`<a href="https://wa.me/${u}?text=${f}" target="_blank" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">WA</a>`:""}
                        ${!e&&!l&&!s?`<button type="button" data-ord-acc="${i.order_id}" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold">ACC Lunas</button>`:""}
                        ${!e&&!s?`<button type="button" data-ord-cancel="${i.order_id}" class="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 font-bold">Batalkan</button>`:""}
                    </div>
                </div>
            </div>`}).join(""),r.querySelectorAll("[data-ord-acc]").forEach(i=>{i.onclick=async()=>{const l=j.find(s=>s.order_id===i.getAttribute("data-ord-acc"));l&&(l.status="Lunas",await D(),V(),b(`Pesanan ${l.order_id} ditandai Lunas.`,"success"))}}),r.querySelectorAll("[data-ord-cancel]").forEach(i=>{i.onclick=async()=>{const l=j.find(s=>s.order_id===i.getAttribute("data-ord-cancel"));!l||l.status==="Dibatalkan"||confirm("Batalkan pesanan dan kembalikan stok/slot?")&&((l.items||[]).forEach(s=>{const o=s.category==="food"?A.find(d=>d.id===s.item_id):s.category==="swimwear"?P.find(d=>d.id===s.item_id):s.category==="booth"?E.find(d=>d.id===s.item_id):C.find(d=>d.id===s.item_id);o&&(o.qty=Number(o.qty||0)+Number(s.qty||0))}),l.status="Dibatalkan",await D(),F(),K(),R(),Q(),W(),V())}})}let st=[],wt=!1;function Bt(e){const n=String(e.f1_id||"").trim().toUpperCase();if(n)return`F1:${n}`;const t=String(e.nama_peserta||"").trim().toUpperCase(),r=String(e.klub_asal||"INDIVIDU").trim().toUpperCase(),i=String(e.kelompok_umur||"").trim().toUpperCase(),l=String(e.gender||"").trim().toUpperCase();return`GUEST:${t}|${r}|${i}|${l}`}function yt(e={nama:"Tiket Gelang",harga:0}){const n=a("ticketTypesEditorList");if(!n)return;const t=document.createElement("div");t.className="ticket-type-row grid grid-cols-12 gap-2 items-center",t.innerHTML=`
        <div class="col-span-6">
            <input type="text" value="${c(e.nama||"Tiket Gelang")}" placeholder="Nama tipe (misal: Tiket Gelang)" class="input-type-name w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold outline-none">
        </div>
        <div class="col-span-4">
            <input type="number" value="${Number(e.harga||0)}" placeholder="Harga (Rp)" class="input-type-price w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-black outline-none">
        </div>
        <div class="col-span-2 flex justify-end">
            <button type="button" class="btn-del-type px-2.5 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-xs font-bold">🗑️</button>
        </div>
    `,t.querySelector(".btn-del-type").addEventListener("click",()=>{if(n.querySelectorAll(".ticket-type-row").length<=1)return b("Minimal harus ada 1 tipe tiket.","error");t.remove()}),n.appendChild(t)}async function Dt(){var i,l,s,o,d,p;if(B!=="panitia")return;const e=(g==null?void 0:g.config)||{},n=a("ticketTypesEditorList");n&&(n.innerHTML="",(Array.isArray(e.ticket_types)&&e.ticket_types.length>0?e.ticket_types:[{nama:"Tiket Gelang",harga:Number(e.harga_tiket_htm||0)}]).forEach(f=>yt(f))),a("selectSettingAktifHtm")&&(a("selectSettingAktifHtm").value=e.aktif_tiket_htm===!1?"false":"true"),a("inputSettingRekHtm")&&(a("inputSettingRekHtm").value=e.rekening_tiket_htm||"");const t=a("previewQrisTiketWrap"),r=a("previewQrisTiketImg");e.qris_tiket_htm&&t&&r?(r.src=e.qris_tiket_htm,t.classList.remove("hidden")):t&&t.classList.add("hidden"),wt||(wt=!0,(i=a("btnAddTicketType"))==null||i.addEventListener("click",()=>{yt({nama:"Tiket Gelang",harga:0})}),(l=a("btnHapusQrisTiket"))==null||l.addEventListener("click",()=>{var u;g!=null&&g.config&&delete g.config.qris_tiket_htm,a("inputQrisTiketFile")&&(a("inputQrisTiketFile").value=""),(u=a("previewQrisTiketWrap"))==null||u.classList.add("hidden")}),(s=a("btnSimpanSettingHtm"))==null||s.addEventListener("click",async()=>{var M,S,J,ut,mt,gt,bt,ft;const u=document.querySelectorAll("#ticketTypesEditorList .ticket-type-row"),f=[];u.forEach((N,Tt)=>{var xt,ht;const Lt=((xt=N.querySelector(".input-type-name"))==null?void 0:xt.value.trim())||"Tiket Gelang",Ct=Math.max(0,Number(((ht=N.querySelector(".input-type-price"))==null?void 0:ht.value)||0));f.push({id:`type_${Tt+1}_${Date.now().toString().slice(-3)}`,nama:Lt,harga:Ct})}),f.length===0&&f.push({id:"gelang_default",nama:"Tiket Gelang",harga:0});const m=a("selectSettingAktifHtm").value==="true",k=a("inputSettingRekHtm").value.trim(),w=(S=(M=a("inputQrisTiketFile"))==null?void 0:M.files)==null?void 0:S[0],x=a("btnSimpanSettingHtm");x.textContent="⏳ Menyimpan...",x.disabled=!0;try{let N=((J=g==null?void 0:g.config)==null?void 0:J.qris_tiket_htm)||"";w&&(x.textContent="⏳ Mengunggah QRIS...",N=await at(w,"qris_htm")),await D({ticket_types:f,harga_tiket_htm:f[0].harga,aktif_tiket_htm:m,rekening_tiket_htm:k,qris_tiket_htm:N}),O=f,y=O[0],k&&(a("stTixRekDisplay").textContent=k,a("stCheckoutRekInfo").textContent=k),N?(a("previewQrisTiketImg").src=N,(ut=a("previewQrisTiketWrap"))==null||ut.classList.remove("hidden"),a("stTixQrisImg").src=N,(mt=a("stTixQrisBox"))==null||mt.classList.remove("hidden"),a("stCheckoutQrisImg").src=N,(gt=a("stCheckoutQrisWrap"))==null||gt.classList.remove("hidden")):((bt=a("stTixQrisBox"))==null||bt.classList.add("hidden"),(ft=a("stCheckoutQrisWrap"))==null||ft.classList.add("hidden")),a("tixClosedBanner").classList.toggle("hidden",m),a("formStoreTicket").classList.toggle("hidden",!m),m&&(ct(),U()),b("Pengaturan Tipe, Harga & QRIS Tiket berhasil disimpan!","success")}catch(N){b("Gagal menyimpan pengaturan tiket: "+N.message,"error")}finally{x.textContent="💾 Simpan Pengaturan Tiket & QRIS",x.disabled=!1}}),(o=a("inputSearchTiketHtm"))==null||o.addEventListener("input",dt),(d=a("filterStatusTiketHtm"))==null||d.addEventListener("change",dt),(p=a("btnCetakRekapTiketKlub"))==null||p.addEventListener("click",window.cetakRekapTiketPerKlubStore)),await $t()}async function _t(){const[e,n]=await Promise.all([_.from("event_registrations").select("id, f1_id, klub_asal, nama_peserta, kelompok_umur, gender, status_pembayaran").eq("event_id",L),_.from("event_tickets").select("*").eq("event_id",L).order("created_at",{ascending:!0})]);if(n.error)throw n.error;const t=!e.error&&Array.isArray(e.data)?e.data:[],r=Array.isArray(n.data)?n.data:[],i=new Map,l=o=>{const d=(o||"Individu").trim()||"Individu",p=d.toUpperCase();return i.has(p)||i.set(p,{klub:d,pesertaCount:0,athleteKeys:new Set,tiketLunas:0,tiketPending:0,totalNominalLunas:0,typeBreakdown:new Map,orders:[]}),i.get(p)};t.forEach(o=>{if(String(o.status_pembayaran||"").toLowerCase()==="lunas"){const d=l(o.klub_asal);d.athleteKeys.add(Bt(o)),d.pesertaCount=d.athleteKeys.size}}),r.forEach(o=>{const d=l(o.klub_asal),p=String(o.status_pembayaran||"Pending").toLowerCase(),u=Number(o.jumlah_tiket||0),f=(o.tipe_tiket||"Tiket Gelang").trim();p==="lunas"?(d.tiketLunas+=u,d.totalNominalLunas+=Number(o.total_harga||0),d.typeBreakdown.set(f,(d.typeBreakdown.get(f)||0)+u)):p==="pending"&&(d.tiketPending+=u),p!=="ditolak"&&d.orders.push({kode:o.kode_tiket,pemesan:o.nama_pembeli,atlet:o.nama_atlet||"",tipe:f,qty:u,status:p==="lunas"?"TERVERIFIKASI":"PENDING"})});const s=Array.from(i.values()).filter(o=>o.tiketLunas>0||o.tiketPending>0||o.pesertaCount>0).sort((o,d)=>o.klub.localeCompare(d.klub,"id"));return{tixRows:r,recapList:s}}function dt(){var i,l;const e=a("listTransaksiTiketContainer");if(!e)return;const n=(((i=a("inputSearchTiketHtm"))==null?void 0:i.value)||"").trim().toLowerCase(),t=((l=a("filterStatusTiketHtm"))==null?void 0:l.value)||"ALL",r=[...st].reverse().filter(s=>{const o=String(s.status_pembayaran||"Pending");return!(t!=="ALL"&&o.toLowerCase()!==t.toLowerCase()||n&&![s.kode_tiket,s.nama_pembeli,s.klub_asal,s.nama_atlet,s.tipe_tiket,s.no_wa].filter(Boolean).join(" ").toLowerCase().includes(n))});if(r.length===0){e.innerHTML='<p class="text-xs text-slate-400 text-center py-6 border border-dashed border-slate-200 rounded-xl">Tidak ada pemesanan tiket yang cocok dengan filter.</p>';return}e.innerHTML=r.map(s=>{const o=String(s.status_pembayaran||"Pending"),d=o.toLowerCase()==="lunas",p=o.toLowerCase()==="ditolak",u=d?"TERVERIFIKASI":p?"DITOLAK":"MENUNGGU VERIFIKASI",f=d?"bg-emerald-100 text-emerald-800":p?"bg-red-100 text-red-700":"bg-amber-100 text-amber-800";return`
            <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="space-y-1 text-xs">
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="font-mono font-black text-slate-900">${c(s.kode_tiket)}</span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${f}">${u}</span>
                        <span class="font-black text-amber-700">${c(s.tipe_tiket||"Tiket Gelang")} • ${s.jumlah_tiket} Tiket (${h(s.total_harga)})</span>
                    </div>
                    <p class="font-bold text-slate-700 uppercase">${c(s.klub_asal)} ${s.nama_atlet?`(${c(s.nama_atlet)})`:""}</p>
                    <p class="text-[11px] text-slate-500">Pemesan: ${c(s.nama_pembeli)} (${c(s.no_wa||"-")})</p>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap shrink-0">
                    ${s.bukti_url?`<a href="${c(s.bukti_url)}" target="_blank" class="px-2.5 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-[11px] font-bold hover:bg-blue-100">Cek Bukti</a>`:""}
                    ${d?`<button type="button" onclick="window.cetakTiketSatuanStore(${s.id})" class="px-2.5 py-1.5 bg-slate-900 text-white rounded-lg text-[11px] font-bold hover:bg-slate-700">🖨️ Struk</button>`:""}
                    ${d?"":`<button type="button" onclick="window.verifTiketHtmStore(${s.id}, 'Lunas')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold">ACC Lunas</button>`}
                    ${p?"":`<button type="button" onclick="window.verifTiketHtmStore(${s.id}, 'Ditolak')" class="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-[11px] font-bold">Tolak</button>`}
                </div>
            </div>
        `}).join("")}async function $t(){const e=a("listTransaksiTiketContainer"),n=a("rekapKlubTiketContainer"),t=a("badgeRingkasanTiket");if(e){e.innerHTML='<p class="text-xs text-slate-400 text-center py-6">Memuat daftar pemesanan...</p>',n&&(n.innerHTML='<p class="text-xs text-slate-400 text-center py-3">Menghitung rekap per klub...</p>');try{const{tixRows:r,recapList:i}=await _t();st=r;const l=r.filter(s=>String(s.status_pembayaran||"").toLowerCase()==="lunas").reduce((s,o)=>s+Number(o.jumlah_tiket||0),0);if(t&&(t.textContent=`${l} Tiket Terverifikasi`),n){const s=i.filter(o=>o.tiketLunas>0||o.tiketPending>0);s.length===0?n.innerHTML='<p class="text-xs text-slate-400 text-center py-3">Belum ada data pembelian tiket pada klub manapun.</p>':n.innerHTML=s.map(o=>{const d=Array.from(o.typeBreakdown.entries()).map(([p,u])=>`${p}: ${u}`).join(", ");return`
                        <div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
                            <div class="min-w-0">
                                <p class="font-black text-slate-800 uppercase truncate">${c(o.klub)}</p>
                                <p class="text-[11px] text-slate-500 truncate">
                                    ${o.pesertaCount} Peserta ${d?`• ${c(d)}`:""}
                                </p>
                            </div>
                            <div class="text-right shrink-0">
                                <span class="inline-block bg-emerald-100 text-emerald-800 font-black px-2.5 py-1 rounded-lg text-xs">
                                    ${o.tiketLunas} Tiket
                                </span>
                                ${o.tiketPending>0?`<span class="block text-[10px] font-bold text-amber-600 mt-0.5">+${o.tiketPending} pending</span>`:""}
                            </div>
                        </div>
                    `}).join("")}dt()}catch(r){e.innerHTML=`<p class="text-xs text-red-500 font-bold text-center py-4">Gagal memuat pemesanan: ${c(r.message)}</p>`}}}async function qt(e){if(!(!e||Number(e.total_harga||0)<=0))try{const n=(g==null?void 0:g.config)||{},t=Array.isArray(n.synced_ticket_codes)?n.synced_ticket_codes:[];if(t.includes(e.kode_tiket))return;const r=`Tiket HTM (${e.tipe_tiket||"Tiket Gelang"}) x${e.jumlah_tiket} - ${e.klub_asal} [${e.kode_tiket}]`,i=new Date().toISOString().slice(0,10);await _.from("event_cashflow").insert([{event_id:L,tipe:"MASUK",kategori:"Tiket HTM",keterangan:r,nominal:Number(e.total_harga||0),tanggal:i}]),await D({synced_ticket_codes:[...t,e.kode_tiket]})}catch(n){console.warn("[SCS] Sync cashflow tiket dilewati:",(n==null?void 0:n.message)||n)}}window.verifTiketHtmStore=async function(e,n){try{const{error:t}=await _.from("event_tickets").update({status_pembayaran:n}).eq("id",e).eq("event_id",L);if(t)throw t;if(String(n).toLowerCase()==="lunas"){const r=st.find(i=>String(i.id)===String(e));r&&await qt(r)}await $t(),b(`Status tiket berhasil diubah ke ${n}.`,"success")}catch(t){b("Gagal memperbarui status pemesanan: "+t.message,"error")}};window.cetakTiketSatuanStore=function(e){const n=st.find(r=>String(r.id)===String(e));if(!n)return b("Data tiket tidak ditemukan.","error");const t=window.open("","_blank");if(!t)return b("Popup diblokir browser. Izinkan pop-up untuk mencetak struk.","error");t.document.write(`<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Struk Tiket Gelang - ${c(n.kode_tiket)}</title>
    <style>
        @page { size: A6 portrait; margin: 10mm; }
        body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 0; }
        .card { border: 2px solid #0f172a; border-radius: 12px; padding: 14px; }
        .top { border-bottom: 2px dashed #94a3b8; padding-bottom: 10px; margin-bottom: 10px; text-align: center; }
        .badge { display: inline-block; background: #dcfce7; color: #166534; font-size: 10px; font-weight: bold; padding: 3px 8px; border-radius: 99px; }
        h1 { font-size: 14px; margin: 6px 0 2px; text-transform: uppercase; }
        .kode { font-family: monospace; font-size: 20px; font-weight: 900; letter-spacing: 1px; margin: 4px 0; }
        .row { display: flex; justify-content: space-between; font-size: 11px; padding: 4px 0; border-bottom: 1px solid #f1f5f9; }
        .qty-box { margin-top: 10px; background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 8px; text-align: center; }
        .no-print { text-align: right; margin-bottom: 8px; }
        @media print { .no-print { display: none; } }
    </style>
</head>
<body>
    <div class="no-print">
        <button onclick="window.print()" style="padding:6px 12px; background:#0f172a; color:#fff; border:none; border-radius:6px; font-weight:bold; cursor:pointer;">🖨️ Print</button>
    </div>
    <div class="card">
        <div class="top">
            <span class="badge">✅ TERVERIFIKASI LUNAS</span>
            <h1>${c((g==null?void 0:g.event_name)||"EVENT RENANG")}</h1>
            <div class="kode">${c(n.kode_tiket)}</div>
        </div>
        <div class="row"><span>Pemesan:</span><strong>${c(n.nama_pembeli)}</strong></div>
        <div class="row"><span>Klub / Sekolah:</span><strong>${c(n.klub_asal)}</strong></div>
        <div class="row"><span>Atlet Terkait:</span><strong>${c(n.nama_atlet||"Kolektif Klub")}</strong></div>
        <div class="row"><span>Tipe Tiket:</span><strong>${c(n.tipe_tiket||"Tiket Gelang")}</strong></div>
        <div class="row"><span>Total Bayar:</span><strong>${h(n.total_harga)}</strong></div>
        <div class="qty-box">
            <div style="font-size:10px; font-weight:bold; text-transform:uppercase;">Jatah Pengambilan Loket</div>
            <div style="font-size:20px; font-weight:900;">${n.jumlah_tiket} TIKET GELANG</div>
        </div>
    </div>
    <script>window.onload = () => setTimeout(() => window.print(), 250);<\/script>
</body>
</html>`),t.document.close()};window.cetakRekapTiketPerKlubStore=async function(){try{const{recapList:e}=await _t(),n=e.filter(o=>o.tiketLunas>0||o.tiketPending>0);if(n.length===0)return b("Belum ada data pemesanan tiket masuk untuk dicetak.","error");let t=0,r=0,i=0;const l=n.map((o,d)=>{t+=o.pesertaCount,r+=o.tiketLunas,i+=o.tiketPending;const p=o.orders.map(u=>`<div>• <strong>${c(u.pemesan)}</strong> (${c(u.kode)}): ${u.qty} ${c(u.tipe)} ${u.atlet?`- ${c(u.atlet)}`:""} <em>[${u.status}]</em></div>`).join("");return`
                <tr>
                    <td style="text-align:center;">${d+1}</td>
                    <td><strong>${c(o.klub)}</strong></td>
                    <td style="text-align:center;">${o.pesertaCount}</td>
                    <td style="text-align:center; font-size:14px;"><strong>${o.tiketLunas}</strong></td>
                    <td style="text-align:center;">${o.tiketPending>0?o.tiketPending:"-"}</td>
                    <td style="font-size:11px; line-height:1.4;">${p||"-"}</td>
                    <td style="text-align:center;">[ &nbsp;&nbsp; ] Sudah Diambil</td>
                </tr>
            `}).join(""),s=window.open("","_blank");if(!s)return b("Popup diblokir browser. Izinkan pop-up untuk mencetak rekap tiket.","error");s.document.write(`<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Rekap Tiket Gelang per Klub - ${c((g==null?void 0:g.event_name)||"EVENT")}</title>
    <style>
        @page { size: A4 portrait; margin: 14mm; }
        body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 0; }
        .header { border-bottom: 3px solid #0f172a; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; }
        .header h1 { margin: 0; font-size: 18px; text-transform: uppercase; }
        .header p { margin: 4px 0 0; font-size: 12px; color: #475569; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th, td { border: 1px solid #94a3b8; padding: 8px 7px; vertical-align: top; }
        th { background: #f1f5f9; font-weight: bold; text-transform: uppercase; font-size: 11px; }
        tfoot td { background: #f8fafc; font-weight: bold; }
        .no-print { margin-bottom: 14px; text-align: right; }
        @media print { .no-print { display: none; } }
    </style>
</head>
<body>
    <div class="no-print">
        <button onclick="window.print()" style="padding:8px 16px; background:#0f172a; color:#fff; border:none; border-radius:6px; font-weight:bold; cursor:pointer;">🖨️ Print / Simpan PDF</button>
    </div>
    <div class="header">
        <div>
            <h1>REKAP PENGAMBILAN TIKET GELANG PER KLUB</h1>
            <p><strong>${c((g==null?void 0:g.event_name)||"")}</strong></p>
        </div>
        <div style="text-align:right; font-size:11px; color:#475569;">
            Dicetak: ${new Date().toLocaleString("id-ID")}
        </div>
    </div>
    <table>
        <thead>
            <tr>
                <th style="width:32px;">No</th>
                <th>Klub / Sekolah Asal</th>
                <th style="width:65px;">Peserta</th>
                <th style="width:85px;">Tiket ACC</th>
                <th style="width:65px;">Pending</th>
                <th>Rincian Pemesan & Tipe Tiket</th>
                <th style="width:125px;">Checklist Loket</th>
            </tr>
        </thead>
        <tbody>
            ${l}
        </tbody>
        <tfoot>
            <tr>
                <td colspan="2" style="text-align:right;">TOTAL KESELURUHAN</td>
                <td style="text-align:center;">${t}</td>
                <td style="text-align:center; font-size:14px;">${r}</td>
                <td style="text-align:center;">${i}</td>
                <td colspan="2"></td>
            </tr>
        </tfoot>
    </table>
    <script>window.onload = () => setTimeout(() => window.print(), 300);<\/script>
</body>
</html>`),s.document.close()}catch(e){b("Gagal menyiapkan halaman cetak rekap tiket: "+e.message,"error")}};Pt();
