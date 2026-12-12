import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as $}from"./supabase-e9059105.js";const M="6285185223186",X="https://instagram.com/f1swimming";let w=null,_=[],N=[],T=[],P="",D="Partner Brand",k="",o=0;const H={cover:"Cover Proposal (Hero)",problem_solution:"Problem & Solusi Ad-Tech",audience_stats:"Statistik & Target Audiens",sponsorship_tiers:"Paket Sponsorship (5 Tier + Diskon 50%)",ad_placement:"Simulasi Penempatan Brand",image_showcase:"Visual / Foto Event",closing_cta:"Closing & CTA WhatsApp"};function a(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function R(t=0,n="Partner Brand",i="F1 Swimming Championship"){return t===0?{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"cover",theme:"navy",badge:"EXCLUSIVE SPONSORSHIP PROPOSAL",title:`${i} x ${n}`,subtitle:"Kolaborasi strategis menjangkau ribuan atlet muda, orang tua, dan komunitas renang aktif secara terukur.",imageUrl:"",items:[{tag:"LOKASI",heading:"Surabaya & Jawa Timur",desc:"Kompetisi Aquatik Berstandar Digital"},{tag:"AUDIENS",heading:"1.500+ Atlet & Keluarga",desc:"Engagement Tinggi Sepanjang Event"},{tag:"TEKNOLOGI",heading:"Live Result & Ad-Tech",desc:"Eksposur Real-Time di Smartphone"}]}:{id:"slide_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),layout:"audience_stats",theme:"navy",badge:`SLIDE ${t+1}`,title:"Mengapa Bermitra di Event Ini?",subtitle:"Paparan brand langsung di momen paling emosional dan krusial bagi orang tua & atlet.",imageUrl:"",items:[{tag:"500+",heading:"Atlet Kompetisi",desc:"Kelompok Umur 6–18 Tahun"},{tag:"2.000+",heading:"Pengunjung & Orang Tua",desc:"Decision Maker Pembelian Keluarga"},{tag:"35.000+",heading:"Pageview Live Result",desc:"Di-refresh berkali-kali saat lomba"}]}}function Y(t="Partner Brand",n="F1 Swimming Championship"){const i=r[o]&&r[o].theme||"navy";return[{...R(0,t,n),theme:i},{id:"s2_"+Date.now(),layout:"ad_placement",theme:i,badge:"12 TITIK BRAND PLACEMENT",title:"Dari Ribuan Perangkat Digital ke Mockup Venue Kolam",subtitle:"Integrasi menyeluruh mulai dari dokumen wajib peserta hingga titik interaksi foto & podium juara.",imageUrl:"",items:[{tag:"01 • DIGITAL & CETAK",heading:"Buku Acara Resmi",desc:"Dicetak & diakses di ribuan device atlet, pelatih, dan orang tua."},{tag:"02 • DIGITAL & CETAK",heading:"Team Handbook Klub",desc:"Dokumen resmi tiap kontingen, dicetak & dibuka di ribuan device."},{tag:"03 • DIGITAL & CETAK",heading:"Sertifikat & E-Sertifikat",desc:"Dicetak ribuan lembar sebagai dokumen prestasi resmi atlet."},{tag:"04 • HIGH TRAFFIC",heading:"Live Result Real-Time",desc:"Di-refresh puluhan ribu kali sepanjang lomba oleh orang tua & pelatih."},{tag:"05 • HIGH TRAFFIC",heading:"Live Medal Standing",desc:"Klasemen medali klub yang di-refresh puluhan ribu kali hingga penutupan."},{tag:"06 • VENUE KOLAM",heading:"Jembatan Start / Starting Block",desc:"Titik fokus utama kamera & pandangan penonton di setiap start."},{tag:"07 • VENUE KOLAM",heading:"Jersey Resmi Panitia",desc:"Eksposur bergerak sepanjang hari di seluruh area kolam & lintasan."},{tag:"08 • MERCHANDISE",heading:"Official Event Merchandise",desc:"Payung, Topi Kering, Swim Cap, Sticker, dan Tumbler Anak."},{tag:"09 • VIRAL UGC",heading:"Entrance 3D & Lomba Foto",desc:"Area cek gelang & swafoto Instagram dengan ribuan tagging brand."},{tag:"10 • PODIUM JUARA",heading:"UPP Booth (Podium)",desc:"Latar belakang wajib foto penyerahan medali seluruh juara."},{tag:"11 • JALUR MASUK",heading:"Umbul-Umbul (Parking–Entrance)",desc:"Penyambutan visual beruntun dari area parkir hingga pintu masuk."},{tag:"12 • AKTIVASI LANGSUNG",heading:"Free Booth 3×3m (Gold ke Atas)",desc:"Ruang sampling & penjualan gratis khusus Gold, Platinum, & Main."}]},{id:"s3_"+Date.now(),layout:"audience_stats",theme:i,badge:"AUDIENCE & VIRAL REACH",title:"Eksposur Terukur di Setiap Momen Perlombaan",subtitle:"Kombinasi trafik digital berulang dan aktivasi foto keluarga di area kolam.",imageUrl:"",items:[{tag:"50.000+",heading:"Refresh Live Result & Medal Standing",desc:"Dipantau terus-menerus oleh orang tua & pelatih dari HP masing-masing"},{tag:"Ribuan",heading:"Buku Acara, Handbook & Sertifikat",desc:"Dokumen resmi yang dicetak, disimpan, dan dibagikan kontingen"},{tag:"100% Tag",heading:"Lomba Foto Entrance 3D & UPP Booth",desc:"Pengecekan gelang & spot swafoto mendorong tag brand di Instagram"}]},{id:"s4_"+Date.now(),layout:"sponsorship_tiers",theme:i,badge:"EARLY BIRD PROMO • DISKON 50%",title:`Kuota Slot & Paket Kemitraan ${t}`,subtitle:"Penawaran terbatas per kategori dengan potongan investasi 50% untuk mitra awal.",imageUrl:"",items:[{tag:"MAIN SPONSOR • 2 SLOT",heading:"Rp 50 Jt (Normal 100 Jt • Diskon 50%)",desc:"Naming rights, semua 12 titik placement XL (Jembatan Start, Jersey Panitia, Merch, Entrance 3D, UPP Booth, Umbul-umbul), Free Booth 3×3m VIP."},{tag:"PLATINUM • 4 SLOT",heading:"Rp 25 Jt (Normal 50 Jt • Diskon 50%)",desc:"11 titik placement L: Buku Acara, Handbook, Sertifikat, Live Result & Medal Standing, Jembatan Start, Jersey, Entrance 3D, UPP Booth, Free Booth 3×3m."},{tag:"GOLD • 8 SLOT",heading:"Rp 10 Jt (Normal 20 Jt • Diskon 50%)",desc:"9 titik placement M: Buku Acara, Handbook, Live Result & Medal Standing, Jersey Panitia, Entrance 3D, UPP Booth, Umbul-umbul, + Free Booth 3×3m."},{tag:"SILVER • 16 SLOT",heading:"Rp 5 Jt (Normal 10 Jt • Diskon 50%)",desc:"6 titik placement S: Buku Acara, Handbook Klub, Live Result, Wall of Fame Entrance 3D, UPP Booth, Umbul-umbul Venue, & Adlibs MC 4x."},{tag:"BRONZE IN-KIND • 32 SLOT",heading:"Bebas (Produk / Konsumsi / Voucher)",desc:"Makan siang/snack panitia, voucher diskon, atau produk atlet. Dapat logo Buku Acara, Live Result, Entrance 3D, UPP Booth, & Adlibs MC 2x."}]},{id:"s5_"+Date.now(),layout:"closing_cta",theme:i,badge:"LIMITED SLOTS • SECURE NOW",title:`Amankan Slot Promo 50% untuk ${t}`,subtitle:"Kuota dibatasi ketat (2 Main • 4 Platinum • 8 Gold • 16 Silver • 32 Bronze) demi menjaga eksklusivitas tiap mitra.",imageUrl:"",items:[{tag:"STEP 1",heading:"Kunci Slot & Promo Diskon 50%",desc:"Pilih paket tunai (Main–Silver) atau kontribusi produk (Bronze)"},{tag:"STEP 2",heading:"Kirim Logo & Materi Aktivasi",desc:"Tim kami siapkan layout digital, produksi venue, & setup Booth 3×3m"},{tag:"STEP 3",heading:"Laporan Performa Pasca-Event",desc:"Rekap impresi Live Result, dokumentasi UPP Booth, & rekap foto Instagram"}]}]}let r=[R(0)];function I(t=""){const n=document.getElementById("brandLogoSourceInfo");n&&(t?(n.innerText=t,n.classList.remove("hidden")):(n.innerText="",n.classList.add("hidden")))}function O(t){const n=String(t||"").trim()||"Partner Brand",i=Array.from(new Set([D,"Partner Brand"].filter(Boolean)));r.forEach(p=>{if(!(!p||typeof p.title!="string")){for(const d of i)if(d!==n&&p.title.includes(d)){p.title=p.title.split(d).join(n);break}}}),D=n}async function Z(t,n=1280,i=.8){return new Promise(p=>{const d=new Image,l=new FileReader;l.onload=e=>{d.src=e.target.result},d.onload=()=>{const e=Math.min(1,n/d.width),s=document.createElement("canvas");s.width=Math.round(d.width*e),s.height=Math.round(d.height*e),s.getContext("2d").drawImage(d,0,0,s.width,s.height),s.toBlob(f=>p(f||t),"image/jpeg",i)},d.onerror=()=>p(t),l.readAsDataURL(t)})}async function K(t,n="pitch_asset"){const i=await Z(t),d=`event_pitches/${`${n}_${Date.now()}_${Math.random().toString(36).slice(2,6)}.jpg`}`,{error:l}=await $.storage.from("sponsor-ads").upload(d,i,{contentType:"image/jpeg",upsert:!0});if(l)throw l;const{data:e}=$.storage.from("sponsor-ads").getPublicUrl(d);return e.publicUrl}document.addEventListener("DOMContentLoaded",async()=>{const t=localStorage.getItem("wfh_user")||sessionStorage.getItem("wfh_user"),{data:{session:n}}=await $.auth.getSession();if(t)w=JSON.parse(t),w.id=w.admin_id;else if(n)w=n.user;else{alert("Akses ditolak. Wajib Login terlebih dahulu!"),window.location.href="/auth.html";return}await Q(),ee(),v()});async function Q(){try{const[{data:t},{data:n},{data:i}]=await Promise.all([$.from("events").select("id, event_name, event_date, kota, provinsi").order("id",{ascending:!1}).limit(50),$.from("sponsor_pitches").select("*").order("created_at",{ascending:!1}).limit(100),$.from("master_sponsors").select("*").order("sponsor_name",{ascending:!0})]);_=t||[];const p=document.getElementById("selectRefEvent");_.forEach(e=>{p.innerHTML+=`<option value="${e.id}">${a(e.event_name)} (${a(e.kota||"Indonesia")})</option>`}),T=i||[];const d=document.getElementById("selectMasterSponsor");d&&T.forEach(e=>{const s=e.kategori?` (${a(e.kategori)})`:"";d.innerHTML+=`<option value="${a(e.id)}">${a(e.sponsor_name)}${s}</option>`}),N=(n||[]).filter(e=>!!(e.target_type==="event_deck"||Array.isArray(e.slides_data)&&e.slides_data.length>0||typeof e.approach_message=="string"&&e.approach_message.includes('"__is_event_deck":true')));const l=document.getElementById("selectPitchHistory");N.forEach(e=>{l.innerHTML+=`<option value="${e.id}">${a(e.company_name)} (/event-pitch/${a(e.pitch_slug)})</option>`})}catch(t){console.error("Gagal memuat data awal:",t)}}function ee(){const t=document.getElementById("inputBrandName"),n=document.getElementById("inputPitchSlug"),i=document.getElementById("selectMasterSponsor");document.getElementById("btnToggleMeta").addEventListener("click",()=>{document.getElementById("metaDrawer").classList.toggle("hidden")}),i&&i.addEventListener("change",l=>{const e=l.target.value;if(!e){P="",I("");return}const s=T.find(S=>String(S.id)===String(e));if(!s)return;P=String(s.id);const g=s.sponsor_name||"";t.value=g;const f=g.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)+/g,"");n.value=f,A(),k=s.logo_url||"",document.getElementById("inputBrandLogo").value="",I(k?`✓ Logo aktif dari Bank Sponsor: ${g}`:""),O(g||"Partner Brand"),v()}),t.addEventListener("input",()=>{const l=t.value.trim(),e=l.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)+/g,"");n.value=e,A(),O(l||"Partner Brand"),v()}),n.addEventListener("input",A),document.getElementById("selectRefEvent").addEventListener("change",l=>{const e=_.find(g=>String(g.id)===String(l.target.value));if(!e)return;const s=t.value.trim()||"Partner Brand";r[0].title=`${e.event_name} x ${s}`,r[0].items&&r[0].items[0]&&(r[0].items[0].heading=[e.kota,e.provinsi].filter(Boolean).join(", ")||"Indonesia",e.event_date&&(r[0].items[0].desc=`Tanggal Pelaksanaan: ${e.event_date}`)),v()}),document.getElementById("selectPitchHistory").addEventListener("change",l=>{const e=N.find(u=>String(u.id)===String(l.target.value));if(!e)return;t.value=e.company_name||"",D=e.company_name||"Partner Brand",n.value=e.pitch_slug||"",document.getElementById("inputPicName").value=e.cp_name||"",document.getElementById("inputPicWa").value=e.cp_wa||"";const s=T.find(u=>Array.isArray(e.brand_ids)&&e.brand_ids.some(E=>String(E)===String(u.id))||String(u.sponsor_name||"").trim().toLowerCase()===String(e.company_name||"").trim().toLowerCase());i&&(i.value=s?String(s.id):""),P=s?String(s.id):"",k=e.corporate_logo||s&&s.logo_url||"",k&&s&&!e.corporate_logo?I(`✓ Logo aktif dari Bank Sponsor: ${s.sponsor_name}`):I(k?"✓ Logo brand tersimpan aktif":"");let g=null,f="",S=M;if(typeof e.approach_message=="string")try{const u=JSON.parse(e.approach_message);u&&(Array.isArray(u.slides)&&(g=u.slides),!k&&u.brandLogoUrl&&(k=u.brandLogoUrl),u.eventIg&&(f=u.eventIg),u.eventCpWa&&(S=u.eventCpWa))}catch{}Array.isArray(e.slides_data)&&e.slides_data.length>0&&(g=e.slides_data),document.getElementById("inputEventIg").value=f,document.getElementById("inputEventCpWa").value=S||M,g&&g.length>0&&(r=g,o=0),A(),F(e.pitch_slug),v()}),document.getElementById("inputBrandLogo").addEventListener("change",async l=>{var s;const e=(s=l.target.files)==null?void 0:s[0];if(e)try{k=await K(e,"brand_logo"),I("✓ Menggunakan logo custom yang diupload"),y()}catch(g){alert("Gagal upload logo: "+g.message)}}),document.getElementById("btnAddCanvas").addEventListener("click",()=>{const l=t.value.trim()||"Partner Brand";r.push(R(r.length,l)),o=r.length-1,v()}),document.getElementById("btnAutoTemplate5").addEventListener("click",()=>{if(!confirm("Isi workspace dengan 5 Slide Template Proposal lengkap? (Slide saat ini akan diganti)"))return;const l=t.value.trim()||"Partner Brand";D=l;const e=document.getElementById("selectRefEvent").value,s=_.find(g=>String(g.id)===String(e));r=Y(l,s?s.event_name:"F1 Swimming Championship"),o=0,v()}),document.getElementById("btnDuplicateSlide").addEventListener("click",()=>{const l=JSON.parse(JSON.stringify(r[o]));l.id="slide_"+Date.now(),r.splice(o+1,0,l),o++,v()}),document.getElementById("btnDeleteSlide").addEventListener("click",()=>{if(r.length<=1)return alert("Minimal harus ada 1 Slide!");r.splice(o,1),o=Math.max(0,o-1),v()}),document.getElementById("btnMoveSlidePrev").addEventListener("click",()=>{o<=0||([r[o-1],r[o]]=[r[o],r[o-1]],o--,v())}),document.getElementById("btnMoveSlideNext").addEventListener("click",()=>{o>=r.length-1||([r[o+1],r[o]]=[r[o],r[o+1]],o++,v())}),document.getElementById("propLayout").addEventListener("change",l=>{r[o].layout=l.target.value,L(),y()});const p=document.getElementById("themeSelectorGrid");p&&p.addEventListener("click",l=>{const e=l.target.closest(".theme-btn");if(!e)return;const s=e.dataset.theme;r[o].theme=s,J(s),L(),y()});const d=document.getElementById("btnApplyThemeAll");d&&d.addEventListener("click",()=>{const l=r[o].theme||"navy";r.forEach(e=>{e.theme=l}),L(),y()}),document.getElementById("propBadge").addEventListener("input",l=>{r[o].badge=l.target.value,y()}),document.getElementById("propTitle").addEventListener("input",l=>{r[o].title=l.target.value,L(),y()}),document.getElementById("propSubtitle").addEventListener("input",l=>{r[o].subtitle=l.target.value,y()}),document.getElementById("btnAddSlideItem").addEventListener("click",()=>{const l=r[o];Array.isArray(l.items)||(l.items=[]),l.items.push({tag:"HIGHLIGHT",heading:"Poin Keunggulan Baru",desc:"Deskripsi singkat benefit untuk brand."}),U(),y()}),document.getElementById("propSlideImage").addEventListener("change",async l=>{var s;const e=(s=l.target.files)==null?void 0:s[0];if(e)try{const g=await K(e,"slide_visual");r[o].imageUrl=g,document.getElementById("btnClearSlideImage").classList.remove("hidden"),y()}catch(g){alert("Gagal upload gambar slide: "+g.message)}}),document.getElementById("btnClearSlideImage").addEventListener("click",()=>{r[o].imageUrl="",document.getElementById("propSlideImage").value="",document.getElementById("btnClearSlideImage").classList.add("hidden"),y()}),document.getElementById("btnSaveDeck").addEventListener("click",te),document.getElementById("btnCopyLink").addEventListener("click",()=>{const e=`https://f1swimming.com/event-pitch/${document.getElementById("inputPitchSlug").value.trim()}`;navigator.clipboard.writeText(e),alert(`Link Proposal Slide disalin:
${e}`)}),document.getElementById("btnSendWaDeck").addEventListener("click",()=>{const l=document.getElementById("inputBrandName").value.trim()||"Partner Brand",e=document.getElementById("inputPicName").value.trim()||"Bpk/Ibu",s=document.getElementById("inputPicWa").value.trim(),g=document.getElementById("inputPitchSlug").value.trim();if(!g)return alert("Isi Custom URL slug terlebih dahulu!");const f=`https://f1swimming.com/event-pitch/${g}`,S=`Halo ${e},

Berikut kami kirimkan Deck Proposal Sponsorship eksklusif untuk *${l}* dari F1 Swimming.

Silakan buka slide presentasinya di sini:
👉 ${f}

Terima kasih!`;s?window.open(`https://wa.me/${s.replace(/^0/,"62")}?text=${encodeURIComponent(S)}`,"_blank"):(navigator.clipboard.writeText(S),alert("Nomor WA PIC kosong, pesan outreach + link slide sudah disalin ke clipboard!"))})}function A(){const t=document.getElementById("inputPitchSlug").value.trim()||"brand";document.getElementById("headerSlugPreview").innerText=`f1swimming.com/event-pitch/${t}`}function F(t){const n=document.getElementById("btnPreviewClient"),i=document.getElementById("btnCopyLink");n.href=`/event-pitch-client.html?brand=${encodeURIComponent(t)}`,n.classList.remove("hidden"),i.classList.remove("hidden")}async function te(){var E,h;const t=document.getElementById("inputBrandName").value.trim(),n=document.getElementById("inputPitchSlug").value.trim().toLowerCase().replace(/[^a-z0-9-]/g,""),i=document.getElementById("inputPicName").value.trim()||"Tim Brand",p=document.getElementById("inputPicWa").value.trim(),d=document.getElementById("inputEventIg").value.trim(),l=document.getElementById("inputEventCpWa").value.trim()||M,e=document.getElementById("selectRefEvent").value,s=_.find(c=>String(c.id)===String(e)),g=s?s.event_name:((h=(E=r[0])==null?void 0:E.title)==null?void 0:h.split(" x ")[0])||"F1 Swimming Event";if(!t||!n){alert("Nama Brand dan Custom URL Slug wajib diisi!");return}const f=document.getElementById("btnSaveDeck");f.disabled=!0,f.innerText="⏳ Menyimpan...";const u={target_type:"event_deck",company_name:t,brand_ids:P?[P]:[],cp_name:i,cp_wa:p,cp_email:"",pitch_slug:n,corporate_logo:k||null,approach_message:JSON.stringify({__is_event_deck:!0,brandName:t,brandLogoUrl:k,eventName:g,eventIg:d||X,eventCpWa:l,slides:r}),created_by:(w==null?void 0:w.id)||null};try{let{error:c}=await $.from("sponsor_pitches").upsert({...u,slides_data:r},{onConflict:"pitch_slug"});if(c&&String(c.message||"").includes("slides_data")&&(c=(await $.from("sponsor_pitches").upsert(u,{onConflict:"pitch_slug"})).error),c)throw c;F(n);const x=document.getElementById("saveBanner");x.className="max-w-7xl mx-auto mt-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex flex-wrap items-center justify-between gap-2",x.innerHTML=`<span>✅ Proposal Slide berhasil dipublikasikan! URL Brand: <strong class="font-mono text-white">https://f1swimming.com/event-pitch/${a(n)}</strong></span>
            <a href="/event-pitch-client.html?brand=${encodeURIComponent(n)}" target="_blank" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black">Buka Deck Fullscreen &raquo;</a>`}catch(c){alert("Gagal menyimpan deck: "+c.message)}finally{f.disabled=!1,f.innerText="💾 Simpan Deck"}}function v(){L(),ae(),y()}function L(){const t=document.getElementById("canvasListContainer");t.innerHTML=r.map((n,i)=>{const p=i===o;return`
            <button type="button" data-idx="${i}" class="canvas-thumb min-w-[130px] md:min-w-0 md:w-full text-left p-2 rounded-xl border transition shrink-0 ${p?"bg-slate-800 border-cyan-400 ring-2 ring-cyan-400/30":"bg-slate-950 border-slate-800 hover:border-slate-600"}">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-black uppercase ${p?"text-cyan-300":"text-slate-400"}">Slide ${i+1}</span>
                    <span class="text-[9px] font-mono text-slate-500">${a(n.theme)}</span>
                </div>
                <div class="aspect-video rounded-lg bg-slate-900 border border-slate-800 p-2 flex flex-col justify-between overflow-hidden">
                    <p class="text-[9px] font-black text-white line-clamp-2 leading-tight">${a(n.title||"Untitled Slide")}</p>
                    <span class="text-[8px] text-slate-400 truncate">${a(H[n.layout]||n.layout)}</span>
                </div>
            </button>
        `}).join(""),t.querySelectorAll(".canvas-thumb").forEach(n=>{n.addEventListener("click",()=>{o=Number(n.dataset.idx),v()})})}function ae(){const t=r[o];document.getElementById("activeCanvasLabel").innerText=`Slide ${o+1} / ${r.length}`,document.getElementById("activeLayoutTag").innerText=H[t.layout]||t.layout,document.getElementById("propLayout").value=t.layout||"cover",document.getElementById("propBadge").value=t.badge||"",document.getElementById("propTitle").value=t.title||"",document.getElementById("propSubtitle").value=t.subtitle||"",J(t.theme||"navy");const n=document.getElementById("btnClearSlideImage");t.imageUrl?n.classList.remove("hidden"):n.classList.add("hidden"),U()}function U(){const t=r[o],n=document.getElementById("propItemsContainer"),i=Array.isArray(t.items)?t.items:[];n.innerHTML=i.map((p,d)=>`
        <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
            <div class="flex items-center justify-between gap-1">
                <input type="text" data-i="${d}" data-field="tag" value="${a(p.tag)}" placeholder="Label / Harga" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-black text-cyan-300">
                <button type="button" data-i="${d}" class="btn-del-item px-2 py-1 text-red-400 hover:text-red-300 text-xs font-black">&times;</button>
            </div>
            <input type="text" data-i="${d}" data-field="heading" value="${a(p.heading)}" placeholder="Judul Kartu" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[11px] font-bold text-white">
            <textarea rows="2" data-i="${d}" data-field="desc" placeholder="Keterangan" class="item-input w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] text-slate-300">${a(p.desc)}</textarea>
        </div>
    `).join(""),n.querySelectorAll(".item-input").forEach(p=>{p.addEventListener("input",d=>{const l=Number(d.target.dataset.i),e=d.target.dataset.field;r[o].items[l][e]=d.target.value,y()})}),n.querySelectorAll(".btn-del-item").forEach(p=>{p.addEventListener("click",()=>{const d=Number(p.dataset.i);r[o].items.splice(d,1),U(),y()})})}function ne(t,n="Partner Brand",i="",p=1,d=1){const l={navy:{bgStyle:"background: linear-gradient(135deg, #0f172a 0%, #172554 55%, #0f172a 100%); color: #ffffff;",accentStyle:"color: #22d3ee;",pillStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.45); color: #67e8f9;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.16); color: #ffffff;",featuredCardStyle:"background: rgba(6, 182, 212, 0.18); border-color: rgba(34, 211, 238, 0.65); color: #ffffff;",featuredAccentStyle:"color: #67e8f9;",subStyle:"color: #cbd5e1;",featuredSubStyle:"color: #e2e8f0;"},emerald:{bgStyle:"background: linear-gradient(135deg, #022c22 0%, #064e3b 55%, #021f18 100%); color: #ffffff;",accentStyle:"color: #34d399;",pillStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.45); color: #6ee7b7;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(52, 211, 153, 0.25); color: #ffffff;",featuredCardStyle:"background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.65); color: #ffffff;",featuredAccentStyle:"color: #6ee7b7;",subStyle:"color: #d1fae5;",featuredSubStyle:"color: #ecfdf5;"},gold:{bgStyle:"background: linear-gradient(135deg, #18120b 0%, #5c330a 55%, #1c1308 100%); color: #ffffff;",accentStyle:"color: #fbbf24;",pillStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.5); color: #fde68a;",cardStyle:"background: rgba(255, 255, 255, 0.06); border-color: rgba(251, 191, 36, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(245, 158, 11, 0.22); border-color: rgba(251, 191, 36, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fde68a;",subStyle:"color: #fef3c7;",featuredSubStyle:"color: #fffbeb;"},light:{bgStyle:"background: linear-gradient(135deg, #ffffff 0%, #f8fafc 55%, #dbeafe 100%); color: #0f172a;",accentStyle:"color: #1d4ed8;",pillStyle:"background: rgba(37, 99, 235, 0.1); border-color: rgba(37, 99, 235, 0.35); color: #1d4ed8;",cardStyle:"background: #ffffff; border-color: #cbd5e1; color: #0f172a; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);",featuredCardStyle:"background: #eff6ff; border-color: #2563eb; color: #0f172a; box-shadow: 0 8px 20px rgba(37, 99, 235, 0.14);",featuredAccentStyle:"color: #1d4ed8;",subStyle:"color: #475569;",featuredSubStyle:"color: #334155;"},burgundy:{bgStyle:"background: linear-gradient(135deg, #2a0813 0%, #6b1530 55%, #230610 100%); color: #ffffff;",accentStyle:"color: #fda4af;",pillStyle:"background: rgba(251, 113, 133, 0.2); border-color: rgba(253, 164, 175, 0.45); color: #fecdd3;",cardStyle:"background: rgba(255, 255, 255, 0.08); border-color: rgba(253, 164, 175, 0.28); color: #ffffff;",featuredCardStyle:"background: rgba(251, 113, 133, 0.22); border-color: rgba(253, 164, 175, 0.7); color: #ffffff;",featuredAccentStyle:"color: #fecdd3;",subStyle:"color: #ffe4e6;",featuredSubStyle:"color: #fff1f2;"},livin:{bgStyle:"background: linear-gradient(135deg, #ffd400 0%, #ffb700 55%, #f59e0b 100%); color: #002b5b;",accentStyle:"color: #003d79;",pillStyle:"background: #002b5b; border-color: #001f42; color: #ffd400;",cardStyle:"background: rgba(255, 255, 255, 0.92); border-color: rgba(0, 43, 91, 0.22); color: #002b5b; box-shadow: 0 6px 18px rgba(0, 43, 91, 0.1);",featuredCardStyle:"background: #002b5b; border-color: #001f42; color: #ffffff; box-shadow: 0 10px 24px rgba(0, 43, 91, 0.25);",featuredAccentStyle:"color: #ffd400;",subStyle:"color: rgba(0, 43, 91, 0.85);",featuredSubStyle:"color: #e2e8f0;"}},e=l[t.theme]||l.navy,s=Array.isArray(t.items)?t.items:[],g=t.layout||"cover",f=i?`<img src="${a(i)}" class="h-7 sm:h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow">`:`<span style="${e.pillStyle}" class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border">${a(n)}</span>`,S=`
        <div class="flex items-center justify-between gap-2 mb-2 sm:mb-4 shrink-0">
            <span style="${e.pillStyle}" class="px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-black uppercase tracking-widest">${a(t.badge||"F1 SWIMMING")}</span>
            <div class="flex items-center gap-2">
                ${f}
                <span class="text-[9px] font-mono opacity-70 hidden sm:inline">F1SWIMMING.COM</span>
            </div>
        </div>
    `,u=`
        <div class="flex items-center justify-between text-[9px] opacity-70 pt-2 border-t border-current/15 mt-2 shrink-0">
            <span class="font-bold uppercase tracking-widest">PT Teknologi Prestasi Indonesia • Event Partnership Deck</span>
            <span class="font-mono font-bold">${p} / ${d}</span>
        </div>
    `,E=s.length===1?"grid-cols-1":s.length===2?"grid-cols-1 sm:grid-cols-2":"grid-cols-1 sm:grid-cols-3";let h="";if(g==="cover"){const c=i?`<img src="${a(i)}" class="max-h-14 md:max-h-20 xl:max-h-24 w-auto object-contain bg-white rounded-xl p-2.5 shadow-lg mx-auto">`:`<div class="px-4 py-3 rounded-2xl border-2 border-dashed border-current/25 text-center">
                <p class="text-[9px] font-black uppercase tracking-widest opacity-65">OFFICIAL PARTNER</p>
                <p style="${e.accentStyle}" class="text-base md:text-xl xl:text-2xl font-black mt-0.5">${a(n)}</p>
               </div>`;h=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto min-h-0">
                <div class="md:col-span-7 space-y-2 md:space-y-2.5 xl:space-y-3.5">
                    <h2 class="text-lg md:text-2xl xl:text-4xl font-black leading-tight tracking-tight">${a(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-[11px] md:text-xs xl:text-sm leading-relaxed line-clamp-3">${a(t.subtitle)}</p>
                    ${s.length>0?`
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 md:gap-2 pt-0.5">
                            ${s.slice(0,3).map(x=>`
                                <div style="${e.cardStyle}" class="rounded-xl border px-2.5 py-1.5 md:py-2">
                                    <p style="${e.accentStyle}" class="text-[7px] md:text-[8px] font-black uppercase tracking-wider truncate">${a(x.tag)}</p>
                                    <p class="text-[10px] md:text-[11px] xl:text-xs font-black mt-0.5 leading-tight line-clamp-2">${a(x.heading)}</p>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
                <div class="md:col-span-5">
                    <div style="${e.cardStyle}" class="rounded-2xl border p-3 md:p-4 xl:p-5 flex flex-col items-center justify-center text-center gap-2">
                        ${t.imageUrl?`<img src="${a(t.imageUrl)}" class="w-full h-24 md:h-28 xl:h-36 object-cover rounded-xl shadow">`:c}
                        <div>
                            <p class="text-[8px] font-black uppercase tracking-widest opacity-70">PREPARED EXCLUSIVELY FOR</p>
                            <p class="text-[11px] md:text-xs xl:text-sm font-black uppercase mt-0.5">${a(n)}</p>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(g==="problem_solution")h=`
            <div class="space-y-3 sm:space-y-4 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${a(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${a(t.subtitle)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    ${s.map((c,x)=>{const b=x===1,m=b?e.featuredCardStyle:e.cardStyle,C=b?e.featuredAccentStyle:e.accentStyle,B=b?e.featuredSubStyle:e.subStyle;return`
                            <div style="${m}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                                <div>
                                    <span style="${C}" class="text-[9px] font-black uppercase tracking-widest">${b?"✅":"⚠️"} ${a(c.tag)}</span>
                                    <h4 class="text-sm sm:text-lg font-black leading-snug mt-1.5">${a(c.heading)}</h4>
                                </div>
                                <p style="${B}" class="text-[11px] sm:text-xs mt-2 leading-relaxed">${a(c.desc)}</p>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `;else if(g==="audience_stats")h=`
            <div class="space-y-3 sm:space-y-5 my-auto">
                <div>
                    <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight">${a(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm mt-1 max-w-3xl">${a(t.subtitle)}</p>
                </div>
                <div class="grid ${E} gap-3 sm:gap-4">
                    ${s.map(c=>`
                        <div style="${e.cardStyle}" class="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between">
                            <div>
                                <p style="${e.accentStyle}" class="text-2xl sm:text-4xl font-black tracking-tight">${a(c.tag)}</p>
                                <h4 class="text-xs sm:text-base font-black mt-1.5">${a(c.heading)}</h4>
                            </div>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${a(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;else if(g==="sponsorship_tiers"){const c=(b,m,C="LIMITED",B=!1)=>{const j=m?e.featuredCardStyle:e.cardStyle,G=m?e.featuredAccentStyle:e.accentStyle,W=m?e.featuredSubStyle:e.subStyle,V=B?"p-2 sm:p-2.5 xl:p-3 rounded-xl":"p-3.5 sm:p-5 rounded-2xl",q=B?"text-[11px] sm:text-xs xl:text-sm mt-0.5 pb-1":"text-base sm:text-xl mt-1 pb-2",z=B?"text-[8.5px] sm:text-[9.5px] xl:text-[10.5px] mt-1 leading-snug":"text-[10px] sm:text-xs mt-2.5 leading-relaxed";return`
                <div style="${j}" class="${V} border flex flex-col justify-between relative">
                    <div>
                        <div class="flex items-center justify-between gap-1">
                            <span style="${G}" class="text-[8px] sm:text-[9px] font-black uppercase tracking-wider truncate">${a(b.tag)}</span>
                            ${m?`<span style="background:#fbbf24;color:#0f172a;" class="px-1.5 py-0.5 rounded-full text-[7px] font-black uppercase shrink-0">${C}</span>`:""}
                        </div>
                        <h4 class="${q} font-black border-b border-current/15">${a(b.heading)}</h4>
                        <p style="${W}" class="${z}">${a(b.desc)}</p>
                    </div>
                </div>
            `},x=s.length>=4?`<div class="space-y-1.5 xl:space-y-2">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 xl:gap-2 items-stretch">
                    ${s.slice(0,2).map((b,m)=>c(b,m===0,"DISKON 50%",!0)).join("")}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 xl:gap-2 items-stretch">
                    ${s.slice(2).map((b,m)=>c(b,m===0,"FREE BOOTH 3×3",!0)).join("")}
                </div>
               </div>`:`<div class="grid ${E} gap-3 sm:gap-4 items-stretch">
                ${s.map((b,m)=>c(b,s.length>=2&&m===1,"RECOMMENDED",!1)).join("")}
               </div>`;h=`
            <div class="space-y-1.5 sm:space-y-2.5 my-auto">
                <div>
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${a(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-0.5">${a(t.subtitle)}</p>
                </div>
                ${x}
            </div>
        `}else if(g==="ad_placement"){const c=i?`<img src="${a(i)}" class="h-4 w-auto object-contain">`:`<span class="text-[8px] font-black text-amber-700 uppercase">${a(n)}</span>`,b=s.length>4?`<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                ${s.map(m=>`
                    <div style="${e.cardStyle}" class="rounded-lg border px-2 py-1 flex items-start gap-1.5">
                        <span style="${e.accentStyle}" class="text-[8px] font-black shrink-0 mt-0.5">●</span>
                        <div class="min-w-0">
                            <p class="text-[9.5px] xl:text-[10.5px] font-black leading-tight truncate">${a(m.heading)}</p>
                            <p style="${e.subStyle}" class="text-[8px] xl:text-[9] leading-tight line-clamp-1">${a(m.desc)}</p>
                        </div>
                    </div>
                `).join("")}
               </div>`:`<div class="space-y-2 pt-1">
                ${s.map(m=>`
                    <div style="${e.cardStyle}" class="rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5">
                        <span style="${e.accentStyle}" class="text-xs font-black shrink-0">●</span>
                        <div>
                            <p class="text-xs font-black">${a(m.heading)} <span class="text-[9px] font-bold opacity-70">(${a(m.tag)})</span></p>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs">${a(m.desc)}</p>
                        </div>
                    </div>
                `).join("")}
               </div>`;h=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-3 xl:gap-5 items-center my-auto">
                <div class="md:col-span-8 space-y-1 xl:space-y-1.5">
                    <h2 class="text-base sm:text-xl lg:text-2xl font-black leading-tight">${a(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-[10px] sm:text-xs leading-snug">${a(t.subtitle)}</p>
                    ${b}
                </div>
                <div class="md:col-span-4 flex justify-center">
                    <div class="w-full max-w-[235px] rounded-2xl bg-slate-900 border-2 border-slate-700 p-2 shadow-2xl text-slate-900 space-y-1.5">
                        <div class="bg-red-600 text-white text-center py-1 rounded-t-xl">
                            <p class="text-[8px] font-black tracking-widest uppercase">📱 DIGITAL LIVE RESULT &amp; HANDBOOK</p>
                        </div>
                        <div class="bg-white rounded-lg border border-amber-300 px-2 py-1.5 flex items-center justify-between">
                            <div>
                                <p class="text-[8px] font-black text-slate-800">Live Result &amp; Medal Standing</p>
                                <p class="text-[7px] text-slate-500">Refresh puluhan ribu kali</p>
                            </div>
                            <div class="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">${c}</div>
                        </div>
                        <div class="bg-emerald-950 text-white rounded-lg border border-emerald-500/40 p-2 space-y-1">
                            <p class="text-[8px] font-black text-emerald-300 uppercase">🏊‍♂️ MOCKUP VENUE KOLAM</p>
                            <div class="grid grid-cols-2 gap-1 text-[7px] font-bold">
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🏁 Jembatan Start</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">👕 Jersey Panitia</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">📸 Entrance 3D</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🏆 UPP Podium</span>
                                <span class="bg-white/10 px-1.5 py-0.5 rounded">🚩 Umbul-Umbul</span>
                                <span class="bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded">⛺ Booth 3×3m</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if(g==="image_showcase"){const c=t.imageUrl?`<img src="${a(t.imageUrl)}" class="w-full h-44 sm:h-60 object-cover rounded-2xl shadow-lg border border-current/15">`:`<div class="w-full h-44 sm:h-60 rounded-2xl border-2 border-dashed border-current/25 flex flex-col items-center justify-center text-center p-4">
                <span class="text-3xl mb-1">🏊‍♂️</span>
                <p class="text-xs font-black uppercase">Area Foto / Dokumentasi Venue</p>
                <p class="text-[10px] opacity-75 mt-0.5">Upload gambar di panel editor kanan untuk menampilkan visual event.</p>
               </div>`;h=`
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 xl:gap-6 items-center my-auto">
                <div class="md:col-span-5 space-y-2">
                    <h2 class="text-lg sm:text-2xl font-black leading-tight">${a(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm leading-relaxed">${a(t.subtitle)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${s.map(x=>`
                            <div style="${e.cardStyle}" class="rounded-xl border px-3 py-2">
                                <p style="${e.accentStyle}" class="text-[9px] font-black uppercase">${a(x.tag)}</p>
                                <p class="text-xs font-bold">${a(x.heading)}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="md:col-span-7">
                    ${c}
                </div>
            </div>
        `}else g==="closing_cta"?h=`
            <div class="space-y-3 sm:space-y-5 my-auto text-center">
                <div class="max-w-3xl mx-auto">
                    <h2 class="text-xl sm:text-3xl font-black leading-tight">${a(t.title)}</h2>
                    <p style="${e.subStyle}" class="text-xs sm:text-sm mt-1.5 leading-relaxed">${a(t.subtitle)}</p>
                </div>
                <div class="grid ${E} gap-3 sm:gap-4 text-left">
                    ${s.map(c=>`
                        <div style="${e.cardStyle}" class="rounded-2xl border p-3.5 sm:p-4">
                            <span style="${e.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${a(c.tag)}</span>
                            <h4 class="text-xs sm:text-sm font-black mt-1">${a(c.heading)}</h4>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-1 leading-relaxed">${a(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
                <div class="pt-1">
                    <span style="${e.pillStyle}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider">
                        🤝 Eksklusif untuk ${a(n)} • Klik Tombol Diskusi Partnership
                    </span>
                </div>
            </div>
        `:h=`
            <div class="my-auto space-y-2 sm:space-y-3">
                <h2 class="text-lg sm:text-2xl lg:text-3xl font-black leading-tight tracking-tight">${a(t.title)}</h2>
                <p style="${e.subStyle}" class="text-xs sm:text-sm max-w-3xl leading-relaxed">${a(t.subtitle)}</p>
            </div>
            ${s.length>0?`
                <div class="grid ${E} gap-2.5 sm:gap-4 my-auto">
                    ${s.map(c=>`
                        <div style="${e.cardStyle}" class="rounded-xl sm:rounded-2xl border p-3 sm:p-4 flex flex-col justify-between">
                            <div>
                                <span style="${e.accentStyle}" class="text-[9px] font-black uppercase tracking-widest">${a(c.tag)}</span>
                                <h4 class="text-xs sm:text-base font-black mt-1 leading-snug">${a(c.heading)}</h4>
                            </div>
                            <p style="${e.subStyle}" class="text-[10px] sm:text-xs mt-1.5 leading-relaxed">${a(c.desc)}</p>
                        </div>
                    `).join("")}
                </div>
            `:""}
        `;return`
        <div style="${e.bgStyle}" class="w-full h-full p-4 md:p-5 xl:p-9 flex flex-col justify-between relative overflow-hidden">
            ${S}
            ${h}
            ${u}
        </div>
    `}function J(t){document.querySelectorAll(".theme-btn").forEach(n=>{const i=n.dataset.theme===t;n.style.outline=i?"2px solid #ffffff":"none",n.style.outlineOffset=i?"1px":"0px",n.style.transform=i?"scale(1.04)":"scale(1)"})}function y(){const t=document.getElementById("canvasStage"),n=document.getElementById("inputBrandName").value.trim()||"Partner Brand";t.innerHTML=ne(r[o],n,k,o+1,r.length)}
