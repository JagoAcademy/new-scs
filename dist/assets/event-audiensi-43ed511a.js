import"./modulepreload-polyfill-3cfb730f.js";import{t as u,e as d,d as h,m as U,s as O,T as K,D as F,a as H,f as S,b as Z,c as J,g as X,h as ee,i as ae,j as $,k as te,l as ne,n as q,p as ie,o as R,q as se,r as le,u as de,S as V,v as re}from"./event-audiensi-common-623e0814.js";import{s as p}from"./supabase-d7f51e06.js";const e={session:null,decks:[],activeDeck:null,isCreating:!1,items:[],attendance:[],activeTab:"info",itemFilter:"all",attSearch:"",slidesDraft:[],signersDraft:[],attachmentsDraft:[],venueSignDraft:{},venuePinDraft:"",presentIdx:0,panitiaPad:null},t=a=>document.getElementById(a);function G(a){return`${window.location.origin}/event-audiensi-client.html?slug=${encodeURIComponent(a)}`}function oe(a){return`${window.location.origin}/event-audiensi-print.html?slug=${encodeURIComponent(a)}`}async function ue(){ce();const{data:a}=await p.auth.getSession();e.session=(a==null?void 0:a.session)||null,M(),e.session&&await P(),p.auth.onAuthStateChange(async(i,l)=>{e.session=l,M(),l&&await P()})}function ce(){t("login-form").addEventListener("submit",async a=>{a.preventDefault();const i=t("login-email").value.trim(),l=t("login-password").value,{error:s}=await p.auth.signInWithPassword({email:i,password:l});if(s)return u(`Login gagal: ${s.message}`,!0);u("Login berhasil")}),t("btn-new-deck").addEventListener("click",()=>me()),t("btn-qr").addEventListener("click",()=>z()),t("btn-present").addEventListener("click",()=>he(0)),t("admin-tabs").addEventListener("click",a=>{const i=a.target.closest(".tab-btn");i&&C(i.dataset.tab)}),window.addEventListener("keydown",a=>{t("present-modal").classList.contains("hidden")||(a.key==="Escape"&&t("present-modal").classList.add("hidden"),a.key==="ArrowRight"&&A(1),a.key==="ArrowLeft"&&A(-1))})}function M(){var l;const a=!!e.session;t("auth-view").classList.toggle("hidden",a),t("app-view").classList.toggle("hidden",!a),t("topbar-actions").innerHTML=a?`<span class="small muted">${d(((l=e.session.user)==null?void 0:l.email)||"")}</span><button type="button" id="btn-logout" class="btn-sm">Logout</button>`:"";const i=t("btn-logout");i&&i.addEventListener("click",async()=>{await p.auth.signOut(),e.decks=[],e.activeDeck=null,u("Sudah logout")})}async function P(a=""){var r,c;const{data:i,error:l}=await p.from("event_audiensi_decks").select("*").order("updated_at",{ascending:!1});if(l)return u(`Gagal memuat deck: ${l.message}`,!0);e.decks=i||[],I();const s=a||((r=e.activeDeck)==null?void 0:r.slug)||((c=e.decks[0])==null?void 0:c.slug)||"";if(s){const n=e.decks.find(o=>o.slug===s);n&&await Q(n)}else e.activeDeck=null,t("no-deck").classList.remove("hidden"),t("deck-editor").classList.add("hidden")}function I(){const a=t("deck-list");if(!e.decks.length){a.innerHTML='<div class="empty small">Belum ada deck.</div>';return}a.innerHTML=e.decks.map(i=>{var s;const l=h(i);return`
      <button type="button" class="deck-item ${((s=e.activeDeck)==null?void 0:s.id)===i.id&&!e.isCreating?"active":""}" data-id="${d(i.id)}">
        <div style="font-weight:700;margin-bottom:4px;">${d(i.title)}</div>
        <div class="row" style="gap:6px;">
          ${l==="venue_terms"?U("venue_terms"):O(i.stage,l)}
          <span class="badge">${i.is_published?"Publik":"Draft"}</span>
        </div>
        <div class="small muted" style="margin-top:4px;">${d(i.slug)}</div>
      </button>
    `}).join(""),a.querySelectorAll(".deck-item").forEach(i=>{i.addEventListener("click",async()=>{const l=e.decks.find(s=>s.id===i.dataset.id);l&&await Q(l)})})}function me(){e.isCreating=!0,e.activeDeck={id:null,slug:"",title:"",deck_mode:"audiensi",stage:"audiensi",event_name:"",instansi_tujuan:"",meeting_at:null,venue:"",no_berita_acara:"",ringkasan:"",attendance_open:!1,qa_open:!1,venue_open:!1,venue_pin_required:!1,is_published:!1,slides_json:JSON.parse(JSON.stringify(K)),signers_json:JSON.parse(JSON.stringify(F)),attachments_json:[],venue_sign_json:{},locked_at:null},e.slidesDraft=JSON.parse(JSON.stringify(e.activeDeck.slides_json)),e.signersDraft=JSON.parse(JSON.stringify(e.activeDeck.signers_json)),e.attachmentsDraft=[],e.venueSignDraft={},e.venuePinDraft="",e.items=[],e.attendance=[],I(),k(),C("info")}async function pe(a){if(!a)return"";const{data:i,error:l}=await p.from("event_audiensi_venue_secrets").select("pin_code").eq("deck_id",a).maybeSingle();return l?"":(i==null?void 0:i.pin_code)||""}async function Q(a){e.isCreating=!1,e.activeDeck=a;const i=h(a);e.slidesDraft=Array.isArray(a.slides_json)?JSON.parse(JSON.stringify(a.slides_json)):[],e.signersDraft=Array.isArray(a.signers_json)&&a.signers_json.length?JSON.parse(JSON.stringify(a.signers_json)):JSON.parse(JSON.stringify(i==="venue_terms"?H:F)),e.attachmentsDraft=Array.isArray(a.attachments_json)?JSON.parse(JSON.stringify(a.attachments_json)):[],e.venueSignDraft=a.venue_sign_json&&typeof a.venue_sign_json=="object"?JSON.parse(JSON.stringify(a.venue_sign_json)):{},e.venuePinDraft=i==="venue_terms"?await pe(a.id):"",e.itemFilter="all",I(),k(),await Promise.all([x(),N()]),i==="venue_terms"&&e.activeTab==="attendance"&&(e.activeTab="items"),C(e.activeTab)}function ve(a){const i=a==="venue_terms",l={info:"Info & Kontrol",slides:i?"Slide T&C":"Slide Materi",items:i?"Klausul & Respon":"Q&A & Keputusan",attendance:"Daftar Hadir",docs:i?"TTD 2 Pihak & File":"TTD & Lampiran"};document.querySelectorAll("#admin-tabs .tab-btn").forEach(s=>{const r=s.dataset.tab;l[r]&&(s.textContent=l[r]),r==="attendance"&&s.classList.toggle("hidden",i)})}function k(){const a=e.activeDeck;if(!a){t("no-deck").classList.remove("hidden"),t("deck-editor").classList.add("hidden");return}const i=h(a),l=i==="venue_terms";ve(i),t("no-deck").classList.add("hidden"),t("deck-editor").classList.remove("hidden"),t("ws-title").textContent=e.isCreating?"Buat Deck Baru":a.title,t("ws-meta").innerHTML=e.isCreating?'<span class="badge">Belum disimpan</span>':`${U(i)}
       ${O(a.stage,i)}
       <span class="badge">${a.is_published?"Dipublikasi":"Draft Privat"}</span>
       ${l?`<span class="badge">Portal Venue: ${a.venue_open?"Buka":"Tutup"}</span>
            ${a.venue_pin_required?'<span class="badge badge-pending">PIN Aktif</span>':""}`:`<span class="badge">Absen: ${a.attendance_open?"Buka":"Tutup"}</span>
            <span class="badge">Q&A: ${a.qa_open?"Buka":"Tutup"}</span>`}
       ${a.locked_at?`<span class="badge badge-tm_final">Terkunci: ${d(S(a.locked_at))}</span>`:""}`;const s=e.isCreating||!a.slug;t("btn-qr").disabled=s,t("btn-qr").textContent=l?"QR Venue":"QR Peserta",t("btn-present").disabled=!e.slidesDraft.length,t("btn-open-client").textContent=l?"Portal Venue":"Halaman Peserta",t("btn-open-print").textContent=l?"Cetak T&C (2 TTD)":"Berita Acara PDF",t("btn-open-client").classList.toggle("hidden",s),t("btn-open-print").classList.toggle("hidden",s),s||(t("btn-open-client").href=G(a.slug),t("btn-open-print").href=oe(a.slug))}function C(a){e.activeTab=a,document.querySelectorAll("#admin-tabs .tab-btn").forEach(i=>i.classList.toggle("active",i.dataset.tab===a)),document.querySelectorAll(".tab-panel").forEach(i=>i.classList.toggle("hidden",i.id!==`tab-${a}`)),be()}function be(){e.activeDeck&&(e.activeTab==="info"&&ge(),e.activeTab==="slides"&&D(),e.activeTab==="items"&&w(),e.activeTab==="attendance"&&j(),e.activeTab==="docs"&&f())}function ge(){const a=e.activeDeck,i=h(a),l=i==="venue_terms",s=t("tab-info");s.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Pengaturan Deck &amp; Dokumen</h3>
      <div class="row">
        <button type="button" id="tpl-aud" class="btn-sm">Template Audiensi</button>
        <button type="button" id="tpl-tm" class="btn-sm">Template TM</button>
        <button type="button" id="tpl-venue" class="btn-sm btn-purple">Template Venue T&amp;C</button>
      </div>
    </div>
    <form id="deck-form">
      <div class="grid-3">
        <label class="field">Tipe Deck / Portal
          <select id="f-mode">
            <option value="audiensi" ${i==="audiensi"?"selected":""}>Audiensi</option>
            <option value="tm" ${i==="tm"?"selected":""}>Technical Meeting (TM)</option>
            <option value="venue_terms" ${i==="venue_terms"?"selected":""}>Venue Terms &amp; Conditions</option>
          </select>
        </label>
        <label class="field">Judul Deck *
          <input id="f-title" required value="${d(a.title)}" placeholder="${l?"Terms & Conditions Venue Narita 2027":"Technical Meeting Narita Cup 2027"}" />
        </label>
        <label class="field">Slug URL * (huruf kecil, tanpa spasi)
          <input id="f-slug" required value="${d(a.slug)}" placeholder="${l?"venue-narita-2027":"tm-n3lsc-2027"}" />
        </label>
      </div>
      <div class="grid-2">
        <label class="field">Nama Event
          <input id="f-event-name" value="${d(a.event_name)}" placeholder="Narita 3 Lanes Swimming Cup 2027" />
        </label>
        <label class="field">${l?"Pihak Venue / PIC Tujuan":"Instansi / Peserta Tujuan"}
          <input id="f-instansi" value="${d(a.instansi_tujuan)}" placeholder="${l?"Manajemen Hotel Narita / Kak Rani":"Pelatih, Official Klub & Venue"}" />
        </label>
        <label class="field">Tahap / Stage
          <select id="f-stage">
            <option value="audiensi" ${a.stage==="audiensi"?"selected":""}>Audiensi / Draft Awal</option>
            <option value="tm_draft" ${a.stage==="tm_draft"?"selected":""}>Draft</option>
            <option value="tm_live" ${a.stage==="tm_live"?"selected":""}>Live / Aktif</option>
            <option value="tm_final" ${a.stage==="tm_final"?"selected":""}>Final (Terkunci)</option>
          </select>
        </label>
        <label class="field">Tanggal &amp; Jam (WIB)
          <input type="datetime-local" id="f-meeting-at" value="${d(Z(a.meeting_at))}" />
        </label>
        <label class="field">Venue / Lokasi
          <input id="f-venue" value="${d(a.venue)}" placeholder="Narita Hotel Surabaya" />
        </label>
        <label class="field">Nomor Dokumen / Berita Acara
          <input id="f-nomor-ba" value="${d(a.no_berita_acara)}" placeholder="${l?"TNC-VENUE/F1SWIM/001/I/2027":"BA-TM/F1SWIM/001/I/2027"}" />
        </label>
      </div>
      <label class="field">Ringkasan Pertemuan / Ketentuan Umum
        <textarea id="f-ringkasan" placeholder="Pokok pembahasan utama dan ruang lingkup kesepakatan...">${d(a.ringkasan)}</textarea>
      </label>

      <div id="flags-meeting" class="grid-3 card-soft ${l?"hidden":""}" style="margin-bottom:12px;">
        <label class="check-row"><input type="checkbox" id="f-published" ${a.is_published?"checked":""} /> Publikasikan Halaman</label>
        <label class="check-row"><input type="checkbox" id="f-att-open" ${a.attendance_open?"checked":""} /> Buka Absen QR</label>
        <label class="check-row"><input type="checkbox" id="f-qa-open" ${a.qa_open?"checked":""} /> Buka Tanya Panitia (Q&amp;A)</label>
      </div>

      <div id="flags-venue" class="card-soft ${l?"":"hidden"}" style="margin-bottom:12px;border-color:rgba(168,85,247,.45);">
        <div class="grid-3" style="align-items:end;">
          <label class="check-row"><input type="checkbox" id="f-published-v" ${a.is_published?"checked":""} /> Publikasikan Portal Venue</label>
          <label class="check-row"><input type="checkbox" id="f-venue-open" ${a.venue_open?"checked":""} /> Buka Respon &amp; TTD Venue</label>
          <label class="field" style="margin:0;">PIN Akses Venue (opsional, kosong = bebas)
            <input id="f-venue-pin" value="${d(e.venuePinDraft)}" placeholder="Misal: 2027 atau NRT88" autocomplete="off" />
          </label>
        </div>
        <div class="small muted" style="margin-top:6px;">Jika PIN diisi, pihak venue wajib memasukkannya saat mengirim respon biaya atau tanda tangan. PIN disimpan privat dan tidak tampil di query publik.</div>
      </div>

      <div class="row between">
        <div class="row">
          <button type="submit" class="btn-primary">Simpan Deck</button>
          ${e.isCreating?"":`<button type="button" id="btn-toggle-lock" class="btn-warn">${a.locked_at?"Buka Kunci Final":"Kunci Final"}</button>`}
        </div>
        ${e.isCreating?"":'<button type="button" id="btn-delete-deck" class="btn-danger">Hapus Deck</button>'}
      </div>
    </form>
  `;const r=()=>{const o=t("f-mode").value==="venue_terms";t("flags-meeting").classList.toggle("hidden",o),t("flags-venue").classList.toggle("hidden",!o),o?t("f-published-v").checked=t("f-published").checked:t("f-published").checked=t("f-published-v").checked};t("f-mode").addEventListener("change",r),e.isCreating&&(t("f-title").addEventListener("input",()=>{t("f-slug").dataset.manual||(t("f-slug").value=J(t("f-title").value))}),t("f-slug").addEventListener("input",()=>{t("f-slug").dataset.manual="1"})),t("tpl-aud").addEventListener("click",()=>{e.slidesDraft=JSON.parse(JSON.stringify(K)),t("f-mode").value="audiensi",t("f-stage").value="audiensi",r(),u("Template Audiensi dimuat ke draft slide. Klik Simpan Deck."),k()}),t("tpl-tm").addEventListener("click",()=>{e.slidesDraft=JSON.parse(JSON.stringify(X)),t("f-mode").value="tm",t("f-stage").value="tm_draft",r(),u("Template TM dimuat ke draft slide. Klik Simpan Deck."),k()}),t("tpl-venue").addEventListener("click",()=>{e.slidesDraft=JSON.parse(JSON.stringify(ee)),t("f-mode").value="venue_terms",t("f-stage").value="tm_live",t("f-venue-open").checked=!0,t("f-published-v").checked=!0,e.signersDraft.length===3&&e.signersDraft.every(o=>!o.name)&&(e.signersDraft=JSON.parse(JSON.stringify(H))),r(),u("Template Venue Terms & Conditions dimuat! Klik Simpan Deck."),k()}),t("deck-form").addEventListener("submit",async o=>{o.preventDefault();const g=t("f-mode").value,v=g==="venue_terms",m=t("f-stage").value,b=m==="tm_final",_=v?t("f-venue-pin").value.trim():"",T=v?t("f-published-v").checked:t("f-published").checked,L={title:t("f-title").value.trim(),slug:J(t("f-slug").value.trim()),deck_mode:g,event_name:t("f-event-name").value.trim(),instansi_tujuan:t("f-instansi").value.trim(),stage:m,meeting_at:ae(t("f-meeting-at").value),venue:t("f-venue").value.trim(),no_berita_acara:t("f-nomor-ba").value.trim(),ringkasan:t("f-ringkasan").value.trim(),is_published:T,attendance_open:!v&&!b?t("f-att-open").checked:!1,qa_open:!v&&!b?t("f-qa-open").checked:!1,venue_open:v&&!b?t("f-venue-open").checked:!1,venue_pin_required:v?!!_:!1,locked_at:b?a.locked_at||new Date().toISOString():null,slides_json:e.slidesDraft,signers_json:e.signersDraft,attachments_json:e.attachmentsDraft,venue_sign_json:e.venueSignDraft};if(!L.title||!L.slug)return u("Judul dan slug wajib diisi",!0);let E=a.id;if(e.isCreating){const{data:y,error:B}=await p.from("event_audiensi_decks").insert(L).select().single();if(B)return u(`Gagal membuat deck: ${B.message}`,!0);E=y.id}else{const{error:y}=await p.from("event_audiensi_decks").update(L).eq("id",a.id);if(y)return u(`Gagal menyimpan: ${y.message}`,!0)}if(v&&E){if(_){const{error:y}=await p.from("event_audiensi_venue_secrets").upsert({deck_id:E,pin_code:_,updated_at:new Date().toISOString()});y&&u(`Deck tersimpan, tapi gagal simpan PIN: ${y.message}`,!0)}else await p.from("event_audiensi_venue_secrets").delete().eq("deck_id",E);e.venuePinDraft=_}u(e.isCreating?"Deck baru berhasil dibuat":"Perubahan deck tersimpan"),await P(L.slug)});const c=t("btn-toggle-lock");c&&c.addEventListener("click",async()=>{const o=!a.locked_at;if(!confirm(o?"Kunci dokumen menjadi Final? Semua form publik (Absen/Q&A/Portal Venue) akan otomatis ditutup.":"Buka kunci dokumen kembali ke status Live / Aktif?"))return;const v=o?{stage:"tm_final",locked_at:new Date().toISOString(),attendance_open:!1,qa_open:!1,venue_open:!1}:{stage:"tm_live",locked_at:null},{error:m}=await p.from("event_audiensi_decks").update(v).eq("id",a.id);if(m)return u(`Gagal mengubah kunci: ${m.message}`,!0);u(o?"Dokumen dikunci sebagai Final":"Kunci dokumen dibuka"),await P(a.slug)});const n=t("btn-delete-deck");n&&n.addEventListener("click",async()=>{if(!confirm(`Hapus permanen deck "${a.title}" beserta seluruh item dan absensi?`))return;const{error:o}=await p.from("event_audiensi_decks").delete().eq("id",a.id);if(o)return u(`Gagal menghapus: ${o.message}`,!0);u("Deck dihapus"),e.activeDeck=null,await P()})}async function W(a,i){const l=a.name.replace(/[^a-zA-Z0-9._-]/g,"_"),s=`${i||"umum"}/${Date.now()}-${l}`,{error:r}=await p.storage.from(V).upload(s,a,{cacheControl:"3600",upsert:!1});if(r)throw r;const{data:c}=p.storage.from(V).getPublicUrl(s);return c.publicUrl}function D(){const a=h(e.activeDeck)==="venue_terms",i=t("tab-slides");i.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">${a?"Slide Terms & Conditions":"Slide Materi"} (${e.slidesDraft.length})</h3>
      <div class="row">
        <button type="button" id="btn-add-slide" class="btn-sm">+ Tambah Slide</button>
        <button type="button" id="btn-save-slides" class="btn-primary btn-sm">Simpan Semua Slide</button>
      </div>
    </div>
    ${e.slidesDraft.length?"":'<div class="empty">Belum ada slide. Klik <strong>+ Tambah Slide</strong>.</div>'}
    <div id="slides-list">
      ${e.slidesDraft.map((s,r)=>`
        <div class="card-soft" style="margin-bottom:12px;" data-idx="${r}">
          <div class="row between" style="margin-bottom:8px;">
            <strong>Slide ${r+1}</strong>
            <div class="row">
              <button type="button" class="btn-sm sl-up" ${r===0?"disabled":""}>Naik</button>
              <button type="button" class="btn-sm sl-down" ${r===e.slidesDraft.length-1?"disabled":""}>Turun</button>
              <button type="button" class="btn-sm btn-danger sl-del">Hapus</button>
            </div>
          </div>
          <div class="grid-2">
            <label class="field">Judul Slide
              <input class="sl-title" value="${d(s.title)}" />
            </label>
            <label class="field">Kategori
              <input class="sl-cat" value="${d(s.category)}" placeholder="${a?"Jadwal / Biaya / Legal":"Pembuka / Teknis / Operasional"}" />
            </label>
          </div>
          <label class="field">Poin-poin (1 baris = 1 poin)
            <textarea class="sl-bullets">${d((Array.isArray(s.bullets)?s.bullets:[]).join(`
`))}</textarea>
          </label>
          <div class="grid-2">
            <label class="field">URL Gambar Slide
              <input class="sl-img-url" value="${d(s.image_url)}" placeholder="https://... atau upload di kanan" />
            </label>
            <label class="field">Caption Gambar
              <input class="sl-caption" value="${d(s.caption)}" />
            </label>
          </div>
          <div class="row">
            <label class="btn btn-sm" style="cursor:pointer;">
              Upload Gambar
              <input type="file" accept="image/*" class="sl-upload hidden" />
            </label>
            ${$(s.image_url)?`<a class="small" href="${d($(s.image_url))}" target="_blank" rel="noopener">Lihat Gambar</a>`:""}
          </div>
        </div>
      `).join("")}
    </div>
  `;const l=()=>{i.querySelectorAll("[data-idx]").forEach(s=>{const r=Number(s.dataset.idx),c=e.slidesDraft[r];c&&(c.title=s.querySelector(".sl-title").value.trim(),c.category=s.querySelector(".sl-cat").value.trim(),c.bullets=s.querySelector(".sl-bullets").value.split(`
`).map(n=>n.trim()).filter(Boolean),c.image_url=s.querySelector(".sl-img-url").value.trim(),c.caption=s.querySelector(".sl-caption").value.trim())})};t("btn-add-slide").addEventListener("click",()=>{l(),e.slidesDraft.push({id:`s-${Date.now()}`,title:"Slide Baru",category:a?"Terms":"Materi",bullets:[""],image_url:"",caption:""}),D(),k()}),t("btn-save-slides").addEventListener("click",async()=>{var r;if(l(),e.isCreating||!((r=e.activeDeck)!=null&&r.id))return u("Simpan deck di tab Info & Kontrol terlebih dahulu",!0);const{error:s}=await p.from("event_audiensi_decks").update({slides_json:e.slidesDraft}).eq("id",e.activeDeck.id);if(s)return u(`Gagal simpan slide: ${s.message}`,!0);e.activeDeck.slides_json=JSON.parse(JSON.stringify(e.slidesDraft)),u("Semua slide tersimpan"),k()}),i.querySelectorAll("[data-idx]").forEach(s=>{const r=Number(s.dataset.idx);s.querySelector(".sl-up").addEventListener("click",()=>{l(),[e.slidesDraft[r-1],e.slidesDraft[r]]=[e.slidesDraft[r],e.slidesDraft[r-1]],D()}),s.querySelector(".sl-down").addEventListener("click",()=>{l(),[e.slidesDraft[r+1],e.slidesDraft[r]]=[e.slidesDraft[r],e.slidesDraft[r+1]],D()}),s.querySelector(".sl-del").addEventListener("click",()=>{l(),e.slidesDraft.splice(r,1),D(),k()}),s.querySelector(".sl-upload").addEventListener("change",async c=>{var o,g;const n=(o=c.target.files)==null?void 0:o[0];if(n)try{u("Mengunggah gambar...");const v=await W(n,((g=e.activeDeck)==null?void 0:g.slug)||"slide");l(),e.slidesDraft[r].image_url=v,D(),u("Gambar terunggah — klik Simpan Semua Slide")}catch(v){u(`Upload gagal: ${v.message}`,!0)}})})}async function x(){var l;if(!((l=e.activeDeck)!=null&&l.id)){e.items=[];return}const{data:a,error:i}=await p.from("event_audiensi_items").select("*").eq("deck_id",e.activeDeck.id).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});if(i)return u(`Gagal memuat item: ${i.message}`,!0);e.items=a||[]}function w(){var c;const a=t("tab-items");if(e.isCreating||!((c=e.activeDeck)!=null&&c.id)){a.innerHTML='<div class="empty">Simpan deck dulu di tab <strong>Info &amp; Kontrol</strong> sebelum menambah item.</div>';return}const i=h(e.activeDeck)==="venue_terms",l=e.itemFilter==="all"?e.items:e.items.filter(n=>n.item_type===e.itemFilter),s=i?te(e.items):null;a.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">${i?"Klausul, Request & Respon Venue":"Q&A, Keputusan Final & Tindak Lanjut"} (${e.items.length})</h3>
      <button type="button" id="btn-refresh-items" class="btn-sm">Refresh</button>
    </div>

    ${i&&s.total?`
      <div class="kpi-strip" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-lbl">Setuju</div><div class="kpi-val" style="color:#6ee7b7;">${s.agreed}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Ubah Biaya</div><div class="kpi-val" style="color:#fcd34d;">${s.revised}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Jawaban Lain</div><div class="kpi-val" style="color:#d8b4fe;">${s.other}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Menunggu</div><div class="kpi-val" style="color:#94a3b8;">${s.waiting}</div></div>
      </div>
    `:""}

    <form id="item-form" class="card-soft" style="margin-bottom:14px;">
      <input type="hidden" id="it-id" value="" />
      <strong id="it-form-heading">${i?"Tambah Klausul / Request Venue":"Tambah Item Baru"}</strong>
      <div class="grid-3" style="margin-top:8px;">
        <label class="field">Tipe
          <select id="it-type">
            ${i?`
              <option value="venue_term">Klausul / Request Venue (Bisa Direspon)</option>
              <option value="action_item">Tindak Lanjut (Action Item)</option>
              <option value="decision">Keputusan Final</option>
              <option value="qa">Tanya Jawab (Q&amp;A)</option>
            `:`
              <option value="decision">Keputusan Final (Semula → Menjadi)</option>
              <option value="action_item">Tindak Lanjut (Action Item)</option>
              <option value="qa">Tanya Jawab (Q&amp;A)</option>
              <option value="venue_term">Klausul / Request Venue</option>
            `}
          </select>
        </label>
        <label class="field">Kategori
          <input id="it-kategori" value="${i?"Biaya":"Umum"}" placeholder="${i?"Biaya / Kolam / F&B / Izin":"Jadwal / Start / Venue / Sertifikat"}" />
        </label>
        <label class="field">Status
          <select id="it-status">
            <option value="${i?"pending":"disepakati"}">${i?"Menunggu Respon":"Disepakati"}</option>
            <option value="disepakati">Disepakati</option>
            <option value="revisi_biaya">Ubah Biaya</option>
            <option value="catatan_lain">Jawaban Lain</option>
            <option value="tindak_lanjut">Tindak Lanjut</option>
            <option value="selesai">Selesai</option>
            <option value="dijawab">Dijawab</option>
            <option value="pending">Menunggu</option>
            <option value="ditolak">Ditolak</option>
          </select>
        </label>
      </div>
      <div class="grid-3">
        <label class="field">Judul Klausul / Request
          <input id="it-judul" placeholder="${i?"Garansi Minimum Lunch Box Resto":"Jam Pembukaan Pemanasan"}" />
        </label>
        <label class="field">Nominal Usulan Panitia (Rp, opsional)
          <input id="it-nominal" inputmode="numeric" placeholder="Contoh: 3000000" />
        </label>
        <label class="field">PIC / Penanggung Jawab
          <input id="it-pic" placeholder="${i?"Panitia / Manajemen Venue":"Referee / Tim Lintasan"}" />
        </label>
      </div>
      <div id="it-qa-meta" class="grid-2 ${i?"hidden":""}">
        <label class="field">Nama Penanya (khusus Q&amp;A)
          <input id="it-penanya-nama" />
        </label>
        <label class="field">Klub / Instansi Penanya
          <input id="it-penanya-klub" />
        </label>
      </div>
      <label class="field">${i?"Pertanyaan / Permintaan ke Pihak Venue":"Pertanyaan (khusus Q&A / Request Venue)"}
        <textarea id="it-pertanyaan" style="min-height:60px;" placeholder="${i?"Apakah pihak venue menyetujui skema DP dan minimum order resto ini?":""}"></textarea>
      </label>
      <div class="grid-2">
        <label class="field">${i?"Ketentuan / Usulan Awal Panitia":"Isi Semula (Aturan Awal)"}
          <textarea id="it-semula" placeholder="${i?"DP Rp 10.000.000 untuk mengunci tanggal & garansi lunch Rp 3.000.000.":""}"></textarea>
        </label>
        <label class="field">${i?"Catatan Akhir / Kesepakatan Panitia":"Isi Menjadi / Jawaban Resmi"}
          <textarea id="it-menjadi"></textarea>
        </label>
      </div>
      <div class="row between">
        <div class="row">
          <label class="field" style="width:90px;margin:0;">Urutan
            <input type="number" id="it-order" value="10" />
          </label>
          <label class="check-row"><input type="checkbox" id="it-public" checked /> Tampil Publik</label>
          <label class="check-row"><input type="checkbox" id="it-highlight" /> Sorotan</label>
        </div>
        <div class="row">
          <button type="button" id="it-reset" class="btn-sm hidden">Batal Edit</button>
          <button type="submit" class="btn-primary btn-sm">Simpan Item</button>
        </div>
      </div>
    </form>

    <div class="tabs" id="item-filters">
      <button type="button" class="tab-btn ${e.itemFilter==="all"?"active":""}" data-f="all">Semua</button>
      ${i?`<button type="button" class="tab-btn ${e.itemFilter==="venue_term"?"active":""}" data-f="venue_term">Klausul Venue</button>`:""}
      <button type="button" class="tab-btn ${e.itemFilter==="qa"?"active":""}" data-f="qa">Q&amp;A</button>
      <button type="button" class="tab-btn ${e.itemFilter==="decision"?"active":""}" data-f="decision">Keputusan</button>
      <button type="button" class="tab-btn ${e.itemFilter==="action_item"?"active":""}" data-f="action_item">Tindak Lanjut</button>
    </div>

    ${l.length?l.map(n=>`
      <div class="card-soft" style="margin-bottom:10px;">
        <div class="row between">
          <div class="row" style="gap:6px;">
            <span class="badge ${n.item_type==="venue_term"?"badge-venue":""}">${d(n.item_type==="venue_term"?"Klausul Venue":n.item_type==="qa"?"Q&A":n.item_type==="decision"?"Keputusan":"Tindak Lanjut")}</span>
            <span class="badge">${d(n.kategori)}</span>
            ${ne(n.status)}
            ${n.nominal_awal!==null&&n.nominal_awal!==void 0?`<span class="money-pill">Usulan: ${d(q(n.nominal_awal))}</span>`:""}
            ${n.is_public?"":'<span class="badge">Privat</span>'}
            ${n.is_highlighted?'<span class="badge badge-tm_final">Sorotan</span>':""}
          </div>
          <div class="row">
            ${n.item_type==="venue_term"&&n.venue_response_type==="ubah_biaya"&&n.status!=="disepakati"?`<button type="button" class="btn-sm btn-ok it-accept-venue" data-id="${d(n.id)}">Terima Counter</button>`:""}
            ${n.item_type==="qa"?`<button type="button" class="btn-sm btn-ok it-to-dec" data-id="${d(n.id)}">Jadikan Keputusan</button>`:""}
            <button type="button" class="btn-sm it-edit" data-id="${d(n.id)}">Edit</button>
            <button type="button" class="btn-sm btn-danger it-del" data-id="${d(n.id)}">Hapus</button>
          </div>
        </div>
        ${n.judul?`<div style="font-weight:700;margin-top:6px;">${d(n.judul)}</div>`:""}
        ${n.pertanyaan?`<div style="margin-top:6px;">${n.item_type==="qa"?`<strong>${d(n.penanya_nama||"Peserta")}</strong> (${d(n.penanya_klub||"-")}): `:'<span class="muted small">Request/Tanya: </span>'}${d(n.pertanyaan)}</div>`:""}
        ${n.isi_semula||n.isi_menjadi?`
          <div class="compare">
            ${n.isi_semula?`<div class="box-before"><div class="box-label">${n.item_type==="venue_term"?"Usulan Awal Panitia":"Semula"}</div>${d(n.isi_semula)}</div>`:""}
            ${n.isi_menjadi?`<div class="box-after"><div class="box-label">${n.item_type==="qa"?"Jawaban":n.item_type==="action_item"?"Rencana / Tindak Lanjut":n.item_type==="venue_term"?"Catatan Final Panitia":"Menjadi"}</div>${d(n.isi_menjadi)}</div>`:""}
          </div>
        `:""}
        ${n.venue_response_type?`
          <div class="venue-resp-box ${d(n.venue_response_type)}">
            <div class="row between">
              <strong>Respon Venue: ${d(n.venue_response_type==="setuju"?"SETUJU":n.venue_response_type==="ubah_biaya"?"UBAH BIAYA / COUNTER":"JAWABAN LAIN")}</strong>
              <span class="small muted">${d(n.venue_responded_by||"-")} · ${d(S(n.venue_responded_at))}</span>
            </div>
            ${n.venue_proposed_nominal!==null&&n.venue_proposed_nominal!==void 0?`<div style="margin-top:4px;font-weight:800;">Nominal Venue: ${d(q(n.venue_proposed_nominal))}</div>`:""}
            ${n.venue_response_note?`<div style="margin-top:4px;">${d(n.venue_response_note)}</div>`:""}
          </div>
        `:""}
        <div class="small muted" style="margin-top:6px;">PIC: ${d(n.pic||"-")} · Urutan: ${n.sort_order} · ${d(S(n.created_at))}</div>
      </div>
    `).join(""):'<div class="empty">Belum ada item di filter ini.</div>'}
  `,t("btn-refresh-items").addEventListener("click",async()=>{await x(),w(),u("Data diperbarui")});const r=(n,o=!1)=>{t("it-id").value=o?"":(n==null?void 0:n.id)||"",t("it-form-heading").textContent=o?"Buat Keputusan dari Q&A":n?"Edit Item":i?"Tambah Klausul / Request Venue":"Tambah Item Baru",t("it-type").value=o?"decision":(n==null?void 0:n.item_type)||(i?"venue_term":"decision"),t("it-kategori").value=(n==null?void 0:n.kategori)||(i?"Biaya":"Umum"),t("it-status").value=o?"disepakati":(n==null?void 0:n.status)||(i?"pending":"disepakati"),t("it-judul").value=o?(n.pertanyaan||"").slice(0,70):(n==null?void 0:n.judul)||"",t("it-nominal").value=(n==null?void 0:n.nominal_awal)??"",t("it-pic").value=(n==null?void 0:n.pic)||"",t("it-penanya-nama").value=o?"":(n==null?void 0:n.penanya_nama)||"",t("it-penanya-klub").value=o?"":(n==null?void 0:n.penanya_klub)||"",t("it-pertanyaan").value=o?"":(n==null?void 0:n.pertanyaan)||"",t("it-semula").value=o?`Pertanyaan: ${n.pertanyaan||""}`:(n==null?void 0:n.isi_semula)||"",t("it-menjadi").value=(n==null?void 0:n.isi_menjadi)||"",t("it-order").value=(n==null?void 0:n.sort_order)??10,t("it-public").checked=n?!!n.is_public:!0,t("it-highlight").checked=o?!0:!!(n!=null&&n.is_highlighted),t("it-reset").classList.toggle("hidden",!n),t("item-form").scrollIntoView({behavior:"smooth",block:"start"})};t("it-reset").addEventListener("click",()=>r(null)),t("item-form").addEventListener("submit",async n=>{n.preventDefault();const o=t("it-id").value,g={deck_id:e.activeDeck.id,item_type:t("it-type").value,kategori:t("it-kategori").value.trim()||"Umum",status:t("it-status").value,judul:t("it-judul").value.trim(),nominal_awal:ie(t("it-nominal").value),pic:t("it-pic").value.trim(),penanya_nama:t("it-penanya-nama").value.trim(),penanya_klub:t("it-penanya-klub").value.trim(),pertanyaan:t("it-pertanyaan").value.trim(),isi_semula:t("it-semula").value.trim(),isi_menjadi:t("it-menjadi").value.trim(),sort_order:Number(t("it-order").value)||0,is_public:t("it-public").checked,is_highlighted:t("it-highlight").checked},v=o?await p.from("event_audiensi_items").update(g).eq("id",o):await p.from("event_audiensi_items").insert(g);if(v.error)return u(`Gagal simpan item: ${v.error.message}`,!0);u(o?"Item diperbarui":"Item ditambahkan"),await x(),w()}),t("item-filters").addEventListener("click",n=>{const o=n.target.closest("[data-f]");o&&(e.itemFilter=o.dataset.f,w())}),a.querySelectorAll(".it-edit").forEach(n=>{n.addEventListener("click",()=>{const o=e.items.find(g=>g.id===n.dataset.id);o&&r(o,!1)})}),a.querySelectorAll(".it-accept-venue").forEach(n=>{n.addEventListener("click",async()=>{const o=e.items.find(v=>v.id===n.dataset.id);if(!o)return;const{error:g}=await p.from("event_audiensi_items").update({status:"disepakati",isi_menjadi:o.isi_menjadi||`Menyetujui counter venue sebesar ${q(o.venue_proposed_nominal)}.`}).eq("id",o.id);if(g)return u(`Gagal menyetujui: ${g.message}`,!0);u("Counter biaya venue disetujui!"),await x(),w()})}),a.querySelectorAll(".it-to-dec").forEach(n=>{n.addEventListener("click",()=>{const o=e.items.find(g=>g.id===n.dataset.id);o&&r(o,!0)})}),a.querySelectorAll(".it-del").forEach(n=>{n.addEventListener("click",async()=>{if(!confirm("Hapus item ini?"))return;const{error:o}=await p.from("event_audiensi_items").delete().eq("id",n.dataset.id);if(o)return u(`Gagal hapus: ${o.message}`,!0);u("Item dihapus"),await x(),w()})})}async function N(){var l;if(!((l=e.activeDeck)!=null&&l.id)){e.attendance=[];return}const{data:a,error:i}=await p.from("event_audiensi_attendance").select("*").eq("deck_id",e.activeDeck.id).order("checkin_at",{ascending:!1});if(i)return u(`Gagal memuat daftar hadir: ${i.message}`,!0);e.attendance=a||[]}function fe(a){let i=String(a??"");return/^[=+\-@\t\r]/.test(i)&&(i=`'${i}`),`"${i.replace(/"/g,'""')}"`}function ke(){var r;const i="\uFEFF"+[["Waktu Check-in","Fase","Nama","Klub/Instansi","Jabatan","No WA"],...e.attendance.map(c=>[re(c.checkin_at),c.phase,c.nama,c.klub_instansi,c.jabatan,c.no_wa])].map(c=>c.map(fe).join(",")).join(`
`),l=new Blob([i],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(l),s.download=`absensi-${((r=e.activeDeck)==null?void 0:r.slug)||"event"}.csv`,s.click(),URL.revokeObjectURL(s.href)}function j(){var s;const a=t("tab-attendance");if(e.isCreating||!((s=e.activeDeck)!=null&&s.id)){a.innerHTML='<div class="empty">Simpan deck dulu untuk melihat daftar hadir.</div>';return}const i=e.attSearch.toLowerCase(),l=e.attendance.filter(r=>!i||`${r.nama} ${r.klub_instansi} ${r.jabatan} ${r.no_wa}`.toLowerCase().includes(i));a.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Daftar Hadir (${e.attendance.length})</h3>
      <div class="row">
        <button type="button" id="btn-refresh-att" class="btn-sm">Refresh</button>
        <button type="button" id="btn-export-att" class="btn-ok btn-sm" ${e.attendance.length?"":"disabled"}>Export CSV</button>
      </div>
    </div>
    <input id="att-search" placeholder="Cari nama, klub/instansi, jabatan, atau WA..." value="${d(e.attSearch)}" style="margin-bottom:12px;" />
    <div class="table-wrap">
      ${l.length?`
        <table class="data">
          <thead><tr><th>Waktu</th><th>Nama</th><th>Klub / Instansi</th><th>Jabatan</th><th>No WA (Admin)</th><th></th></tr></thead>
          <tbody>
            ${l.map(r=>`
              <tr>
                <td class="small muted">${d(S(r.checkin_at))}</td>
                <td><strong>${d(r.nama)}</strong></td>
                <td>${d(r.klub_instansi)}</td>
                <td>${d(r.jabatan)}</td>
                <td class="small">${d(r.no_wa||"-")}</td>
                <td><button type="button" class="btn-sm btn-danger att-del" data-id="${d(r.id)}">Hapus</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `:'<div class="empty">Belum ada peserta yang absen.</div>'}
    </div>
  `,t("btn-refresh-att").addEventListener("click",async()=>{await N(),j(),u("Daftar hadir diperbarui")}),t("btn-export-att").addEventListener("click",ke),t("att-search").addEventListener("input",r=>{e.attSearch=r.target.value;const c=r.target.selectionStart;j();const n=t("att-search");n.focus(),n.setSelectionRange(c,c)}),a.querySelectorAll(".att-del").forEach(r=>{r.addEventListener("click",async()=>{if(!confirm("Hapus data hadir ini?"))return;const{error:c}=await p.from("event_audiensi_attendance").delete().eq("id",r.dataset.id);if(c)return u(`Gagal hapus: ${c.message}`,!0);await N(),j()})})}function f(){var n,o,g,v;const a=t("tab-docs");if(e.isCreating||!((n=e.activeDeck)!=null&&n.id)){a.innerHTML='<div class="empty">Simpan deck dulu untuk mengelola penandatangan dan lampiran.</div>';return}const i=h(e.activeDeck)==="venue_terms",l=e.venueSignDraft||{},s=R(l.panitia_sig_data),r=R(l.venue_sig_data);a.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">${i?"Penandatangan T&C Venue (2 Pihak)":"Penandatangan Berita Acara"}</h3>
      <button type="button" id="btn-add-signer" class="btn-sm">+ Penandatangan</button>
    </div>
    ${i?'<div class="small muted" style="margin-bottom:10px;">Pada mode <strong>Venue Terms</strong>, dokumen PDF selalu menampilkan 2 kolom sejajar: Pihak Pertama (index 1 / Panitia) dan Pihak Kedua (index 2 / Venue).</div>':""}
    <div id="signers-list">
      ${e.signersDraft.map((m,b)=>`
        <div class="card-soft grid-2" style="margin-bottom:10px;" data-sidx="${b}">
          <label class="field">Jabatan / Peran<input class="sg-role" value="${d(m.role)}" /></label>
          <label class="field">Nama Lengkap<input class="sg-name" value="${d(m.name)}" /></label>
          <label class="field">Instansi / Klub<input class="sg-org" value="${d(m.org)}" /></label>
          <div class="row" style="align-items:end;flex-wrap:nowrap;">
            <label class="field" style="flex:1;margin:0;">NIP / ID<input class="sg-nip" value="${d(m.nip_id)}" /></label>
            <button type="button" class="btn-sm btn-danger sg-del" style="margin-bottom:2px;">Hapus</button>
          </div>
        </div>
      `).join("")}
    </div>

    ${i?`
      <div class="grid-2" style="margin:14px 0;">
        <div class="card-soft">
          <div class="row between" style="margin-bottom:6px;">
            <strong>TTD Digital Pihak I (Panitia)</strong>
            <button type="button" id="btn-clear-panitia-sig" class="btn-sm">Ulangi</button>
          </div>
          ${s?`<div class="small muted" style="margin-bottom:6px;">TTD tersimpan (${d(S(l.panitia_signed_at))}):</div><img src="${d(s)}" class="sig-preview" alt="TTD Panitia" />`:""}
          <div class="sig-pad-wrap" style="margin-top:8px;">
            <canvas id="panitia-sig-canvas" class="sig-pad"></canvas>
          </div>
          <div class="row between" style="margin-top:6px;">
            <span class="small muted">Coret pakai jari/stylus untuk mengganti TTD.</span>
            ${s?'<button type="button" id="btn-del-panitia-sig" class="btn-sm btn-danger">Hapus TTD</button>':""}
          </div>
        </div>

        <div class="card-soft">
          <div class="row between" style="margin-bottom:6px;">
            <strong>TTD Digital Pihak II (Venue)</strong>
            ${r?'<button type="button" id="btn-del-venue-sig" class="btn-sm btn-danger">Reset TTD Venue</button>':""}
          </div>
          ${r?`<img src="${d(r)}" class="sig-preview" alt="TTD Venue" />
               <div class="small" style="margin-top:6px;"><strong>${d(l.venue_signed_by||"-")}</strong> (${d(l.venue_signed_role||"-")})</div>
               <div class="small muted">${d(l.venue_signed_org||"")} · ${d(S(l.venue_signed_at))}</div>
               ${l.venue_signed_note?`<div class="small" style="margin-top:4px;">Catatan: ${d(l.venue_signed_note)}</div>`:""}`:'<div class="empty small">Belum ditandatangani oleh pihak venue lewat Portal Venue.</div>'}
        </div>
      </div>
    `:""}

    <hr style="border:none;border-top:1px solid var(--border);margin:18px 0;" />

    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Lampiran Dokumen (PDF / Gambar)</h3>
      <label class="btn btn-sm" style="cursor:pointer;">Upload Lampiran<input type="file" id="att-file-upload" accept=".pdf,image/*" class="hidden" /></label>
    </div>
    <div class="row" style="margin-bottom:10px;">
      <input id="manual-att-name" placeholder="Nama lampiran" style="flex:1;min-width:160px;" />
      <input id="manual-att-url" placeholder="https://link-dokumen.pdf" style="flex:2;min-width:200px;" />
      <button type="button" id="btn-add-att-url" class="btn-sm">+ Tambah URL</button>
    </div>
    <div id="attachments-list" style="margin-bottom:14px;">
      ${e.attachmentsDraft.length?e.attachmentsDraft.map((m,b)=>`
        <div class="card-soft row between" style="margin-bottom:8px;">
          <div>
            <strong>${d(m.name)}</strong><br/>
            ${$(m.url)?`<a class="small" href="${d($(m.url))}" target="_blank" rel="noopener">${d(m.url)}</a>`:'<span class="small muted">URL tidak valid</span>'}
          </div>
          <button type="button" class="btn-sm btn-danger at-del" data-aidx="${b}">Hapus</button>
        </div>
      `).join(""):'<div class="empty small">Belum ada lampiran.</div>'}
    </div>
    <button type="button" id="btn-save-docs" class="btn-primary">Simpan TTD &amp; Lampiran</button>
  `,i?(e.panitiaPad=se(t("panitia-sig-canvas")),(o=t("btn-clear-panitia-sig"))==null||o.addEventListener("click",()=>e.panitiaPad.clear()),(g=t("btn-del-panitia-sig"))==null||g.addEventListener("click",()=>{delete e.venueSignDraft.panitia_sig_data,delete e.venueSignDraft.panitia_signed_at,u("TTD Panitia dihapus dari draft — klik Simpan TTD & Lampiran"),f()}),(v=t("btn-del-venue-sig"))==null||v.addEventListener("click",()=>{confirm("Reset tanda tangan pihak venue agar mereka bisa tanda tangan ulang?")&&(delete e.venueSignDraft.venue_sig_data,delete e.venueSignDraft.venue_signed_by,delete e.venueSignDraft.venue_signed_role,delete e.venueSignDraft.venue_signed_org,delete e.venueSignDraft.venue_signed_note,delete e.venueSignDraft.venue_signed_at,u("TTD Venue direset — klik Simpan TTD & Lampiran"),f())})):e.panitiaPad=null;const c=()=>{a.querySelectorAll("[data-sidx]").forEach(m=>{const b=Number(m.dataset.sidx);e.signersDraft[b]={role:m.querySelector(".sg-role").value.trim(),name:m.querySelector(".sg-name").value.trim(),org:m.querySelector(".sg-org").value.trim(),nip_id:m.querySelector(".sg-nip").value.trim()}})};t("btn-add-signer").addEventListener("click",()=>{c(),e.signersDraft.push({role:"",name:"",org:"",nip_id:""}),f()}),a.querySelectorAll(".sg-del").forEach(m=>{m.addEventListener("click",()=>{c();const b=Number(m.closest("[data-sidx]").dataset.sidx);e.signersDraft.splice(b,1),f()})}),t("att-file-upload").addEventListener("change",async m=>{var _;const b=(_=m.target.files)==null?void 0:_[0];if(b)try{u("Mengunggah lampiran...");const T=await W(b,`${e.activeDeck.slug}/lampiran`);c(),e.attachmentsDraft.push({name:b.name,url:T,type:b.type||"file",uploaded_at:new Date().toISOString()}),f(),u("Lampiran terunggah — klik Simpan TTD & Lampiran")}catch(T){u(`Upload gagal: ${T.message}`,!0)}}),t("btn-add-att-url").addEventListener("click",()=>{const m=t("manual-att-name").value.trim(),b=t("manual-att-url").value.trim();if(!m||!$(b))return u("Isi nama dan URL https:// yang valid",!0);c(),e.attachmentsDraft.push({name:m,url:b,type:"link",uploaded_at:new Date().toISOString()}),f()}),a.querySelectorAll(".at-del").forEach(m=>{m.addEventListener("click",()=>{c(),e.attachmentsDraft.splice(Number(m.dataset.aidx),1),f()})}),t("btn-save-docs").addEventListener("click",async()=>{c(),i&&e.panitiaPad&&!e.panitiaPad.isEmpty()&&(e.venueSignDraft.panitia_sig_data=e.panitiaPad.toDataURL(),e.venueSignDraft.panitia_signed_at=new Date().toISOString());const{error:m}=await p.from("event_audiensi_decks").update({signers_json:e.signersDraft,attachments_json:e.attachmentsDraft,venue_sign_json:e.venueSignDraft}).eq("id",e.activeDeck.id);if(m)return u(`Gagal simpan: ${m.message}`,!0);e.activeDeck.signers_json=JSON.parse(JSON.stringify(e.signersDraft)),e.activeDeck.attachments_json=JSON.parse(JSON.stringify(e.attachmentsDraft)),e.activeDeck.venue_sign_json=JSON.parse(JSON.stringify(e.venueSignDraft)),u("Penandatangan, TTD & lampiran tersimpan"),f()})}function z(){const a=e.activeDeck;if(!(a!=null&&a.slug))return;const i=h(a)==="venue_terms",l=G(a.slug),s=t("qr-modal");s.classList.remove("hidden"),s.innerHTML=`
    <div class="modal-box">
      <h3 style="margin:0 0 6px;">${i?"Scan QR Portal Venue":"Scan QR Daftar Hadir & Q&A"}</h3>
      <div class="small muted">${d(a.title)}</div>
      <img class="qr-img" src="${d(le(l))}" alt="QR Code" />
      <div class="small muted" style="word-break:break-all;margin-bottom:12px;">${d(l)}</div>
      ${i&&e.venuePinDraft?`<div class="card-soft small" style="margin-bottom:10px;">PIN Akses Venue: <strong>${d(e.venuePinDraft)}</strong></div>`:""}
      <div class="row" style="justify-content:center;">
        <button type="button" id="qr-copy" class="btn-primary btn-sm">Salin Link</button>
        <button type="button" id="qr-close" class="btn-sm">Tutup</button>
      </div>
    </div>
  `,t("qr-copy").addEventListener("click",()=>de(l)),t("qr-close").addEventListener("click",()=>s.classList.add("hidden")),s.onclick=r=>{r.target===s&&s.classList.add("hidden")}}function he(a=0){if(!e.slidesDraft.length)return u("Belum ada slide",!0);e.presentIdx=Math.max(0,Math.min(a,e.slidesDraft.length-1)),Y()}function A(a){const i=e.presentIdx+a;i<0||i>=e.slidesDraft.length||(e.presentIdx=i,Y())}function Y(){var s;const a=e.slidesDraft[e.presentIdx],i=(e.presentIdx+1)/e.slidesDraft.length*100,l=t("present-modal");l.classList.remove("hidden"),l.innerHTML=`
    <div class="modal-box wide">
      <div class="row between" style="margin-bottom:8px;">
        <span class="badge badge-audiensi">${d(a.category||"Slide")}</span>
        <div class="row">
          <span class="small muted">${e.presentIdx+1} / ${e.slidesDraft.length}</span>
          <button type="button" id="pr-qr" class="btn-sm">QR</button>
          <button type="button" id="pr-close" class="btn-sm btn-danger">Tutup</button>
        </div>
      </div>
      <div class="progress-bar"><span style="width:${i}%"></span></div>
      <div class="slide-stage" style="min-height:420px;">
        <div>
          <h2>${d(a.title)}</h2>
          <ul class="slide-bullets">
            ${(Array.isArray(a.bullets)?a.bullets:[]).map(r=>`<li>${d(r)}</li>`).join("")}
          </ul>
          ${$(a.image_url)?`<img class="slide-img" src="${d($(a.image_url))}" alt="${d(a.title)}" />`:""}
          ${a.caption?`<div class="small muted" style="margin-top:6px;">${d(a.caption)}</div>`:""}
        </div>
        <div class="row between" style="margin-top:16px;">
          <button type="button" id="pr-prev" ${e.presentIdx===0?"disabled":""}>← Sebelumnya</button>
          <span class="small muted">${d(((s=e.activeDeck)==null?void 0:s.event_name)||"")}</span>
          <button type="button" id="pr-next" class="btn-primary" ${e.presentIdx===e.slidesDraft.length-1?"disabled":""}>Berikutnya →</button>
        </div>
      </div>
    </div>
  `,t("pr-prev").addEventListener("click",()=>A(-1)),t("pr-next").addEventListener("click",()=>A(1)),t("pr-qr").addEventListener("click",()=>z()),t("pr-close").addEventListener("click",()=>l.classList.add("hidden"))}ue();
