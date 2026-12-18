import"./modulepreload-polyfill-3cfb730f.js";import{t as c,e as d,s as j,T as A,D as q,f as S,a as C,b as x,c as U,d as H,g as b,h as F,i as K,S as T,j as R,q as G}from"./event-audiensi-common-8a800d35.js";import{s as u}from"./supabase-d7f51e06.js";const t={session:null,decks:[],activeDeck:null,isCreating:!1,items:[],attendance:[],activeTab:"info",itemFilter:"all",attSearch:"",slidesDraft:[],signersDraft:[],attachmentsDraft:[],presentIdx:0},i=a=>document.getElementById(a);function I(a){return`${window.location.origin}/event-audiensi-client.html?slug=${encodeURIComponent(a)}`}function Q(a){return`${window.location.origin}/event-audiensi-print.html?slug=${encodeURIComponent(a)}`}async function W(){V();const{data:a}=await u.auth.getSession();t.session=(a==null?void 0:a.session)||null,E(),t.session&&await h(),u.auth.onAuthStateChange(async(s,l)=>{t.session=l,E(),l&&await h()})}function V(){i("login-form").addEventListener("submit",async a=>{a.preventDefault();const s=i("login-email").value.trim(),l=i("login-password").value,{error:n}=await u.auth.signInWithPassword({email:s,password:l});if(n)return c(`Login gagal: ${n.message}`,!0);c("Login berhasil")}),i("btn-new-deck").addEventListener("click",()=>z()),i("btn-qr").addEventListener("click",()=>P()),i("btn-present").addEventListener("click",()=>ee(0)),i("admin-tabs").addEventListener("click",a=>{const s=a.target.closest(".tab-btn");s&&M(s.dataset.tab)}),window.addEventListener("keydown",a=>{i("present-modal").classList.contains("hidden")||(a.key==="Escape"&&i("present-modal").classList.add("hidden"),a.key==="ArrowRight"&&$(1),a.key==="ArrowLeft"&&$(-1))})}function E(){var l;const a=!!t.session;i("auth-view").classList.toggle("hidden",a),i("app-view").classList.toggle("hidden",!a),i("topbar-actions").innerHTML=a?`<span class="small muted">${d(((l=t.session.user)==null?void 0:l.email)||"")}</span><button type="button" id="btn-logout" class="btn-sm">Logout</button>`:"";const s=i("btn-logout");s&&s.addEventListener("click",async()=>{await u.auth.signOut(),t.decks=[],t.activeDeck=null,c("Sudah logout")})}async function h(a=""){var e,r;const{data:s,error:l}=await u.from("event_audiensi_decks").select("*").order("updated_at",{ascending:!1});if(l)return c(`Gagal memuat deck: ${l.message}`,!0);t.decks=s||[],D();const n=a||((e=t.activeDeck)==null?void 0:e.slug)||((r=t.decks[0])==null?void 0:r.slug)||"";if(n){const o=t.decks.find(m=>m.slug===n);o&&await N(o)}else t.activeDeck=null,i("no-deck").classList.remove("hidden"),i("deck-editor").classList.add("hidden")}function D(){const a=i("deck-list");if(!t.decks.length){a.innerHTML='<div class="empty small">Belum ada deck.</div>';return}a.innerHTML=t.decks.map(s=>{var l;return`
    <button type="button" class="deck-item ${((l=t.activeDeck)==null?void 0:l.id)===s.id&&!t.isCreating?"active":""}" data-id="${d(s.id)}">
      <div style="font-weight:700;margin-bottom:4px;">${d(s.title)}</div>
      <div class="row" style="gap:6px;">
        ${j(s.stage)}
        <span class="badge">${s.is_published?"Publik":"Draft"}</span>
      </div>
      <div class="small muted" style="margin-top:4px;">${d(s.slug)}</div>
    </button>
  `}).join(""),a.querySelectorAll(".deck-item").forEach(s=>{s.addEventListener("click",async()=>{const l=t.decks.find(n=>n.id===s.dataset.id);l&&await N(l)})})}function z(){t.isCreating=!0,t.activeDeck={id:null,slug:"",title:"",stage:"audiensi",event_name:"",instansi_tujuan:"",meeting_at:null,venue:"",no_berita_acara:"",ringkasan:"",attendance_open:!1,qa_open:!1,is_published:!1,slides_json:JSON.parse(JSON.stringify(A)),signers_json:JSON.parse(JSON.stringify(q)),attachments_json:[],locked_at:null},t.slidesDraft=JSON.parse(JSON.stringify(t.activeDeck.slides_json)),t.signersDraft=JSON.parse(JSON.stringify(t.activeDeck.signers_json)),t.attachmentsDraft=[],t.items=[],t.attendance=[],D(),g(),M("info")}async function N(a){t.isCreating=!1,t.activeDeck=a,t.slidesDraft=Array.isArray(a.slides_json)?JSON.parse(JSON.stringify(a.slides_json)):[],t.signersDraft=Array.isArray(a.signers_json)&&a.signers_json.length?JSON.parse(JSON.stringify(a.signers_json)):JSON.parse(JSON.stringify(q)),t.attachmentsDraft=Array.isArray(a.attachments_json)?JSON.parse(JSON.stringify(a.attachments_json)):[],D(),g(),await Promise.all([y(),w()]),J()}function g(){const a=t.activeDeck;if(!a){i("no-deck").classList.remove("hidden"),i("deck-editor").classList.add("hidden");return}i("no-deck").classList.add("hidden"),i("deck-editor").classList.remove("hidden"),i("ws-title").textContent=t.isCreating?"Buat Deck Baru":a.title,i("ws-meta").innerHTML=t.isCreating?'<span class="badge">Belum disimpan</span>':`${j(a.stage)}
       <span class="badge">${a.is_published?"Dipublikasi":"Draft Privat"}</span>
       <span class="badge">Absen: ${a.attendance_open?"Buka":"Tutup"}</span>
       <span class="badge">Q&A: ${a.qa_open?"Buka":"Tutup"}</span>
       ${a.locked_at?`<span class="badge badge-tm_final">Terkunci: ${d(S(a.locked_at))}</span>`:""}`;const s=t.isCreating||!a.slug;i("btn-qr").disabled=s,i("btn-present").disabled=!t.slidesDraft.length,i("btn-open-client").classList.toggle("hidden",s),i("btn-open-print").classList.toggle("hidden",s),s||(i("btn-open-client").href=I(a.slug),i("btn-open-print").href=Q(a.slug))}function M(a){t.activeTab=a,document.querySelectorAll(".tab-btn").forEach(s=>s.classList.toggle("active",s.dataset.tab===a)),document.querySelectorAll(".tab-panel").forEach(s=>s.classList.toggle("hidden",s.id!==`tab-${a}`)),J()}function J(){t.activeDeck&&(t.activeTab==="info"&&Z(),t.activeTab==="slides"&&v(),t.activeTab==="items"&&k(),t.activeTab==="attendance"&&_(),t.activeTab==="docs"&&f())}function Z(){const a=t.activeDeck,s=i("tab-info");s.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Pengaturan Deck &amp; Berita Acara</h3>
      <div class="row">
        <button type="button" id="tpl-aud" class="btn-sm">Template Audiensi</button>
        <button type="button" id="tpl-tm" class="btn-sm">Template TM</button>
      </div>
    </div>
    <form id="deck-form">
      <div class="grid-2">
        <label class="field">Judul Deck *
          <input id="f-title" required value="${d(a.title)}" placeholder="Technical Meeting Narita Cup 2027" />
        </label>
        <label class="field">Slug URL * (huruf kecil, tanpa spasi)
          <input id="f-slug" required value="${d(a.slug)}" placeholder="tm-n3lsc-2027" />
        </label>
        <label class="field">Nama Event
          <input id="f-event-name" value="${d(a.event_name)}" placeholder="Narita 3 Lanes Swimming Cup 2027" />
        </label>
        <label class="field">Instansi / Peserta Tujuan
          <input id="f-instansi" value="${d(a.instansi_tujuan)}" placeholder="Pelatih, Official Klub & Venue" />
        </label>
        <label class="field">Tahap / Stage
          <select id="f-stage">
            <option value="audiensi" ${a.stage==="audiensi"?"selected":""}>Audiensi</option>
            <option value="tm_draft" ${a.stage==="tm_draft"?"selected":""}>TM Draft</option>
            <option value="tm_live" ${a.stage==="tm_live"?"selected":""}>TM Live</option>
            <option value="tm_final" ${a.stage==="tm_final"?"selected":""}>TM Final (Terkunci)</option>
          </select>
        </label>
        <label class="field">Tanggal &amp; Jam (WIB)
          <input type="datetime-local" id="f-meeting-at" value="${d(C(a.meeting_at))}" />
        </label>
        <label class="field">Venue / Lokasi
          <input id="f-venue" value="${d(a.venue)}" placeholder="Narita Hotel Surabaya" />
        </label>
        <label class="field">Nomor Berita Acara
          <input id="f-nomor-ba" value="${d(a.no_berita_acara)}" placeholder="BA-TM/F1SWIM/001/I/2027" />
        </label>
      </div>
      <label class="field">Ringkasan Pertemuan
        <textarea id="f-ringkasan" placeholder="Pokok pembahasan utama dan tujuan pertemuan...">${d(a.ringkasan)}</textarea>
      </label>
      <div class="grid-3 card-soft" style="margin-bottom:12px;">
        <label class="check-row"><input type="checkbox" id="f-published" ${a.is_published?"checked":""} /> Publikasikan Halaman</label>
        <label class="check-row"><input type="checkbox" id="f-att-open" ${a.attendance_open?"checked":""} /> Buka Absen QR</label>
        <label class="check-row"><input type="checkbox" id="f-qa-open" ${a.qa_open?"checked":""} /> Buka Tanya Panitia (Q&amp;A)</label>
      </div>
      <div class="row between">
        <div class="row">
          <button type="submit" class="btn-primary">Simpan Deck</button>
          ${t.isCreating?"":`<button type="button" id="btn-toggle-lock" class="btn-warn">${a.locked_at?"Buka Kunci Final":"Kunci TM Final"}</button>`}
        </div>
        ${t.isCreating?"":'<button type="button" id="btn-delete-deck" class="btn-danger">Hapus Deck</button>'}
      </div>
    </form>
  `,t.isCreating&&(i("f-title").addEventListener("input",()=>{i("f-slug").dataset.manual||(i("f-slug").value=x(i("f-title").value))}),i("f-slug").addEventListener("input",()=>{i("f-slug").dataset.manual="1"})),i("tpl-aud").addEventListener("click",()=>{t.slidesDraft=JSON.parse(JSON.stringify(A)),i("f-stage").value="audiensi",c("Template Audiensi dimuat ke draft slide. Klik Simpan Deck."),g()}),i("tpl-tm").addEventListener("click",()=>{t.slidesDraft=JSON.parse(JSON.stringify(U)),i("f-stage").value="tm_draft",c("Template TM dimuat ke draft slide. Klik Simpan Deck."),g()}),i("deck-form").addEventListener("submit",async e=>{e.preventDefault();const r=i("f-stage").value,o=r==="tm_final",m={title:i("f-title").value.trim(),slug:x(i("f-slug").value.trim()),event_name:i("f-event-name").value.trim(),instansi_tujuan:i("f-instansi").value.trim(),stage:r,meeting_at:H(i("f-meeting-at").value),venue:i("f-venue").value.trim(),no_berita_acara:i("f-nomor-ba").value.trim(),ringkasan:i("f-ringkasan").value.trim(),is_published:i("f-published").checked,attendance_open:o?!1:i("f-att-open").checked,qa_open:o?!1:i("f-qa-open").checked,locked_at:o?a.locked_at||new Date().toISOString():null,slides_json:t.slidesDraft,signers_json:t.signersDraft,attachments_json:t.attachmentsDraft};if(!m.title||!m.slug)return c("Judul dan slug wajib diisi",!0);if(t.isCreating){const{data:p,error:L}=await u.from("event_audiensi_decks").insert(m).select().single();if(L)return c(`Gagal membuat deck: ${L.message}`,!0);c("Deck baru berhasil dibuat"),await h(p.slug)}else{const{error:p}=await u.from("event_audiensi_decks").update(m).eq("id",a.id);if(p)return c(`Gagal menyimpan: ${p.message}`,!0);c("Perubahan deck tersimpan"),await h(m.slug)}});const l=i("btn-toggle-lock");l&&l.addEventListener("click",async()=>{const e=!a.locked_at;if(!confirm(e?"Kunci deck menjadi TM Final? Absensi & Q&A publik akan otomatis ditutup.":"Buka kunci deck kembali ke status TM Live?"))return;const o=e?{stage:"tm_final",locked_at:new Date().toISOString(),attendance_open:!1,qa_open:!1}:{stage:"tm_live",locked_at:null},{error:m}=await u.from("event_audiensi_decks").update(o).eq("id",a.id);if(m)return c(`Gagal mengubah kunci: ${m.message}`,!0);c(e?"Deck dikunci sebagai TM Final":"Kunci deck dibuka"),await h(a.slug)});const n=i("btn-delete-deck");n&&n.addEventListener("click",async()=>{if(!confirm(`Hapus permanen deck "${a.title}" beserta absensi dan itemnya?`))return;const{error:e}=await u.from("event_audiensi_decks").delete().eq("id",a.id);if(e)return c(`Gagal menghapus: ${e.message}`,!0);c("Deck dihapus"),t.activeDeck=null,await h()})}async function B(a,s){const l=a.name.replace(/[^a-zA-Z0-9._-]/g,"_"),n=`${s||"umum"}/${Date.now()}-${l}`,{error:e}=await u.storage.from(T).upload(n,a,{cacheControl:"3600",upsert:!1});if(e)throw e;const{data:r}=u.storage.from(T).getPublicUrl(n);return r.publicUrl}function v(){const a=i("tab-slides");a.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Slide Materi (${t.slidesDraft.length})</h3>
      <div class="row">
        <button type="button" id="btn-add-slide" class="btn-sm">+ Tambah Slide</button>
        <button type="button" id="btn-save-slides" class="btn-primary btn-sm">Simpan Semua Slide</button>
      </div>
    </div>
    ${t.slidesDraft.length?"":'<div class="empty">Belum ada slide. Klik <strong>+ Tambah Slide</strong>.</div>'}
    <div id="slides-list">
      ${t.slidesDraft.map((l,n)=>`
        <div class="card-soft" style="margin-bottom:12px;" data-idx="${n}">
          <div class="row between" style="margin-bottom:8px;">
            <strong>Slide ${n+1}</strong>
            <div class="row">
              <button type="button" class="btn-sm sl-up" ${n===0?"disabled":""}>Naik</button>
              <button type="button" class="btn-sm sl-down" ${n===t.slidesDraft.length-1?"disabled":""}>Turun</button>
              <button type="button" class="btn-sm btn-danger sl-del">Hapus</button>
            </div>
          </div>
          <div class="grid-2">
            <label class="field">Judul Slide
              <input class="sl-title" value="${d(l.title)}" />
            </label>
            <label class="field">Kategori
              <input class="sl-cat" value="${d(l.category)}" placeholder="Pembuka / Teknis / Operasional" />
            </label>
          </div>
          <label class="field">Poin-poin (1 baris = 1 poin)
            <textarea class="sl-bullets">${d((Array.isArray(l.bullets)?l.bullets:[]).join(`
`))}</textarea>
          </label>
          <div class="grid-2">
            <label class="field">URL Gambar Slide
              <input class="sl-img-url" value="${d(l.image_url)}" placeholder="https://... atau upload di kanan" />
            </label>
            <label class="field">Caption Gambar
              <input class="sl-caption" value="${d(l.caption)}" />
            </label>
          </div>
          <div class="row">
            <label class="btn btn-sm" style="cursor:pointer;">
              Upload Gambar
              <input type="file" accept="image/*" class="sl-upload hidden" />
            </label>
            ${b(l.image_url)?`<a class="small" href="${d(b(l.image_url))}" target="_blank" rel="noopener">Lihat Gambar</a>`:""}
          </div>
        </div>
      `).join("")}
    </div>
  `;const s=()=>{a.querySelectorAll("[data-idx]").forEach(l=>{const n=Number(l.dataset.idx),e=t.slidesDraft[n];e&&(e.title=l.querySelector(".sl-title").value.trim(),e.category=l.querySelector(".sl-cat").value.trim(),e.bullets=l.querySelector(".sl-bullets").value.split(`
`).map(r=>r.trim()).filter(Boolean),e.image_url=l.querySelector(".sl-img-url").value.trim(),e.caption=l.querySelector(".sl-caption").value.trim())})};i("btn-add-slide").addEventListener("click",()=>{s(),t.slidesDraft.push({id:`s-${Date.now()}`,title:"Slide Baru",category:"Materi",bullets:[""],image_url:"",caption:""}),v(),g()}),i("btn-save-slides").addEventListener("click",async()=>{var n;if(s(),t.isCreating||!((n=t.activeDeck)!=null&&n.id))return c("Simpan deck di tab Info & Kontrol terlebih dahulu",!0);const{error:l}=await u.from("event_audiensi_decks").update({slides_json:t.slidesDraft}).eq("id",t.activeDeck.id);if(l)return c(`Gagal simpan slide: ${l.message}`,!0);t.activeDeck.slides_json=JSON.parse(JSON.stringify(t.slidesDraft)),c("Semua slide tersimpan"),g()}),a.querySelectorAll("[data-idx]").forEach(l=>{const n=Number(l.dataset.idx);l.querySelector(".sl-up").addEventListener("click",()=>{s(),[t.slidesDraft[n-1],t.slidesDraft[n]]=[t.slidesDraft[n],t.slidesDraft[n-1]],v()}),l.querySelector(".sl-down").addEventListener("click",()=>{s(),[t.slidesDraft[n+1],t.slidesDraft[n]]=[t.slidesDraft[n],t.slidesDraft[n+1]],v()}),l.querySelector(".sl-del").addEventListener("click",()=>{s(),t.slidesDraft.splice(n,1),v(),g()}),l.querySelector(".sl-upload").addEventListener("change",async e=>{var o,m;const r=(o=e.target.files)==null?void 0:o[0];if(r)try{c("Mengunggah gambar...");const p=await B(r,((m=t.activeDeck)==null?void 0:m.slug)||"slide");s(),t.slidesDraft[n].image_url=p,v(),c("Gambar terunggah — klik Simpan Semua Slide")}catch(p){c(`Upload gagal: ${p.message}`,!0)}})})}async function y(){var l;if(!((l=t.activeDeck)!=null&&l.id)){t.items=[];return}const{data:a,error:s}=await u.from("event_audiensi_items").select("*").eq("deck_id",t.activeDeck.id).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});if(s)return c(`Gagal memuat Q&A/Keputusan: ${s.message}`,!0);t.items=a||[]}function k(){var n;const a=i("tab-items");if(t.isCreating||!((n=t.activeDeck)!=null&&n.id)){a.innerHTML='<div class="empty">Simpan deck dulu di tab <strong>Info &amp; Kontrol</strong> sebelum menambah Q&amp;A atau keputusan.</div>';return}const s=t.itemFilter==="all"?t.items:t.items.filter(e=>e.item_type===t.itemFilter);a.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Q&amp;A, Keputusan Final &amp; Tindak Lanjut (${t.items.length})</h3>
      <button type="button" id="btn-refresh-items" class="btn-sm">Refresh</button>
    </div>

    <form id="item-form" class="card-soft" style="margin-bottom:14px;">
      <input type="hidden" id="it-id" value="" />
      <strong id="it-form-heading">Tambah Item Baru</strong>
      <div class="grid-3" style="margin-top:8px;">
        <label class="field">Tipe
          <select id="it-type">
            <option value="decision">Keputusan Final (Semula → Menjadi)</option>
            <option value="action_item">Tindak Lanjut (Action Item)</option>
            <option value="qa">Tanya Jawab (Q&amp;A)</option>
          </select>
        </label>
        <label class="field">Kategori
          <input id="it-kategori" value="Umum" placeholder="Jadwal / Start / Venue / Sertifikat" />
        </label>
        <label class="field">Status
          <select id="it-status">
            <option value="disepakati">Disepakati</option>
            <option value="tindak_lanjut">Tindak Lanjut</option>
            <option value="selesai">Selesai</option>
            <option value="dijawab">Dijawab</option>
            <option value="pending">Menunggu</option>
            <option value="ditolak">Ditolak</option>
          </select>
        </label>
      </div>
      <div class="grid-2">
        <label class="field">Judul (untuk Keputusan / Tindak Lanjut)
          <input id="it-judul" placeholder="Jam Pembukaan Pemanasan" />
        </label>
        <label class="field">PIC / Penanggung Jawab
          <input id="it-pic" placeholder="Referee / Tim Lintasan" />
        </label>
      </div>
      <div class="grid-2">
        <label class="field">Nama Penanya (khusus Q&amp;A)
          <input id="it-penanya-nama" />
        </label>
        <label class="field">Klub / Instansi Penanya
          <input id="it-penanya-klub" />
        </label>
      </div>
      <label class="field">Pertanyaan (khusus Q&amp;A)
        <textarea id="it-pertanyaan" style="min-height:60px;"></textarea>
      </label>
      <div class="grid-2">
        <label class="field">Isi Semula (Aturan Awal)
          <textarea id="it-semula"></textarea>
        </label>
        <label class="field">Isi Menjadi / Jawaban Resmi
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
      <button type="button" class="tab-btn ${t.itemFilter==="all"?"active":""}" data-f="all">Semua</button>
      <button type="button" class="tab-btn ${t.itemFilter==="qa"?"active":""}" data-f="qa">Q&amp;A</button>
      <button type="button" class="tab-btn ${t.itemFilter==="decision"?"active":""}" data-f="decision">Keputusan</button>
      <button type="button" class="tab-btn ${t.itemFilter==="action_item"?"active":""}" data-f="action_item">Tindak Lanjut</button>
    </div>

    ${s.length?s.map(e=>`
      <div class="card-soft" style="margin-bottom:10px;">
        <div class="row between">
          <div class="row" style="gap:6px;">
            <span class="badge">${d(e.item_type==="qa"?"Q&A":e.item_type==="decision"?"Keputusan":"Tindak Lanjut")}</span>
            <span class="badge">${d(e.kategori)}</span>
            ${F(e.status)}
            ${e.is_public?"":'<span class="badge">Privat</span>'}
            ${e.is_highlighted?'<span class="badge badge-tm_final">Sorotan</span>':""}
          </div>
          <div class="row">
            ${e.item_type==="qa"?`<button type="button" class="btn-sm btn-ok it-to-dec" data-id="${d(e.id)}">Jadikan Keputusan</button>`:""}
            <button type="button" class="btn-sm it-edit" data-id="${d(e.id)}">Edit</button>
            <button type="button" class="btn-sm btn-danger it-del" data-id="${d(e.id)}">Hapus</button>
          </div>
        </div>
        ${e.judul?`<div style="font-weight:700;margin-top:6px;">${d(e.judul)}</div>`:""}
        ${e.pertanyaan?`<div style="margin-top:6px;"><strong>${d(e.penanya_nama||"Peserta")}</strong> (${d(e.penanya_klub||"-")}): ${d(e.pertanyaan)}</div>`:""}
        ${e.isi_semula||e.isi_menjadi?`
          <div class="compare">
            ${e.isi_semula?`<div class="box-before"><div class="box-label">Semula</div>${d(e.isi_semula)}</div>`:""}
            ${e.isi_menjadi?`<div class="box-after"><div class="box-label">${e.item_type==="qa"?"Jawaban":e.item_type==="action_item"?"Rencana / Tindak Lanjut":"Menjadi"}</div>${d(e.isi_menjadi)}</div>`:""}
          </div>
        `:""}
        <div class="small muted" style="margin-top:6px;">PIC: ${d(e.pic||"-")} · Urutan: ${e.sort_order} · ${d(S(e.created_at))}</div>
      </div>
    `).join(""):'<div class="empty">Belum ada item di filter ini.</div>'}
  `,i("btn-refresh-items").addEventListener("click",async()=>{await y(),k(),c("Data diperbarui")});const l=(e,r=!1)=>{i("it-id").value=r?"":(e==null?void 0:e.id)||"",i("it-form-heading").textContent=r?"Buat Keputusan dari Q&A":e?"Edit Item":"Tambah Item Baru",i("it-type").value=r?"decision":(e==null?void 0:e.item_type)||"decision",i("it-kategori").value=(e==null?void 0:e.kategori)||"Umum",i("it-status").value=r?"disepakati":(e==null?void 0:e.status)||"disepakati",i("it-judul").value=r?(e.pertanyaan||"").slice(0,70):(e==null?void 0:e.judul)||"",i("it-pic").value=(e==null?void 0:e.pic)||"",i("it-penanya-nama").value=r?"":(e==null?void 0:e.penanya_nama)||"",i("it-penanya-klub").value=r?"":(e==null?void 0:e.penanya_klub)||"",i("it-pertanyaan").value=r?"":(e==null?void 0:e.pertanyaan)||"",i("it-semula").value=r?`Pertanyaan: ${e.pertanyaan||""}`:(e==null?void 0:e.isi_semula)||"",i("it-menjadi").value=(e==null?void 0:e.isi_menjadi)||"",i("it-order").value=(e==null?void 0:e.sort_order)??10,i("it-public").checked=e?!!e.is_public:!0,i("it-highlight").checked=r?!0:!!(e!=null&&e.is_highlighted),i("it-reset").classList.toggle("hidden",!e),i("item-form").scrollIntoView({behavior:"smooth",block:"start"})};i("it-reset").addEventListener("click",()=>l(null)),i("item-form").addEventListener("submit",async e=>{e.preventDefault();const r=i("it-id").value,o={deck_id:t.activeDeck.id,item_type:i("it-type").value,kategori:i("it-kategori").value.trim()||"Umum",status:i("it-status").value,judul:i("it-judul").value.trim(),pic:i("it-pic").value.trim(),penanya_nama:i("it-penanya-nama").value.trim(),penanya_klub:i("it-penanya-klub").value.trim(),pertanyaan:i("it-pertanyaan").value.trim(),isi_semula:i("it-semula").value.trim(),isi_menjadi:i("it-menjadi").value.trim(),sort_order:Number(i("it-order").value)||0,is_public:i("it-public").checked,is_highlighted:i("it-highlight").checked},m=r?await u.from("event_audiensi_items").update(o).eq("id",r):await u.from("event_audiensi_items").insert(o);if(m.error)return c(`Gagal simpan item: ${m.error.message}`,!0);c(r?"Item diperbarui":"Item ditambahkan"),await y(),k()}),i("item-filters").addEventListener("click",e=>{const r=e.target.closest("[data-f]");r&&(t.itemFilter=r.dataset.f,k())}),a.querySelectorAll(".it-edit").forEach(e=>{e.addEventListener("click",()=>{const r=t.items.find(o=>o.id===e.dataset.id);r&&l(r,!1)})}),a.querySelectorAll(".it-to-dec").forEach(e=>{e.addEventListener("click",()=>{const r=t.items.find(o=>o.id===e.dataset.id);r&&l(r,!0)})}),a.querySelectorAll(".it-del").forEach(e=>{e.addEventListener("click",async()=>{if(!confirm("Hapus item ini?"))return;const{error:r}=await u.from("event_audiensi_items").delete().eq("id",e.dataset.id);if(r)return c(`Gagal hapus: ${r.message}`,!0);c("Item dihapus"),await y(),k()})})}async function w(){var l;if(!((l=t.activeDeck)!=null&&l.id)){t.attendance=[];return}const{data:a,error:s}=await u.from("event_audiensi_attendance").select("*").eq("deck_id",t.activeDeck.id).order("checkin_at",{ascending:!1});if(s)return c(`Gagal memuat daftar hadir: ${s.message}`,!0);t.attendance=a||[]}function X(a){let s=String(a??"");return/^[=+\-@\t\r]/.test(s)&&(s=`'${s}`),`"${s.replace(/"/g,'""')}"`}function Y(){var e;const s="\uFEFF"+[["Waktu Check-in","Fase","Nama","Klub/Instansi","Jabatan","No WA"],...t.attendance.map(r=>[R(r.checkin_at),r.phase,r.nama,r.klub_instansi,r.jabatan,r.no_wa])].map(r=>r.map(X).join(",")).join(`
`),l=new Blob([s],{type:"text/csv;charset=utf-8;"}),n=document.createElement("a");n.href=URL.createObjectURL(l),n.download=`absensi-${((e=t.activeDeck)==null?void 0:e.slug)||"event"}.csv`,n.click(),URL.revokeObjectURL(n.href)}function _(){var n;const a=i("tab-attendance");if(t.isCreating||!((n=t.activeDeck)!=null&&n.id)){a.innerHTML='<div class="empty">Simpan deck dulu untuk melihat daftar hadir.</div>';return}const s=t.attSearch.toLowerCase(),l=t.attendance.filter(e=>!s||`${e.nama} ${e.klub_instansi} ${e.jabatan} ${e.no_wa}`.toLowerCase().includes(s));a.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Daftar Hadir (${t.attendance.length})</h3>
      <div class="row">
        <button type="button" id="btn-refresh-att" class="btn-sm">Refresh</button>
        <button type="button" id="btn-export-att" class="btn-ok btn-sm" ${t.attendance.length?"":"disabled"}>Export CSV</button>
      </div>
    </div>
    <input id="att-search" placeholder="Cari nama, klub/instansi, jabatan, atau WA..." value="${d(t.attSearch)}" style="margin-bottom:12px;" />
    <div class="table-wrap">
      ${l.length?`
        <table class="data">
          <thead><tr><th>Waktu</th><th>Nama</th><th>Klub / Instansi</th><th>Jabatan</th><th>No WA (Admin)</th><th></th></tr></thead>
          <tbody>
            ${l.map(e=>`
              <tr>
                <td class="small muted">${d(S(e.checkin_at))}</td>
                <td><strong>${d(e.nama)}</strong></td>
                <td>${d(e.klub_instansi)}</td>
                <td>${d(e.jabatan)}</td>
                <td class="small">${d(e.no_wa||"-")}</td>
                <td><button type="button" class="btn-sm btn-danger att-del" data-id="${d(e.id)}">Hapus</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `:'<div class="empty">Belum ada peserta yang absen.</div>'}
    </div>
  `,i("btn-refresh-att").addEventListener("click",async()=>{await w(),_(),c("Daftar hadir diperbarui")}),i("btn-export-att").addEventListener("click",Y),i("att-search").addEventListener("input",e=>{t.attSearch=e.target.value;const r=e.target.selectionStart;_();const o=i("att-search");o.focus(),o.setSelectionRange(r,r)}),a.querySelectorAll(".att-del").forEach(e=>{e.addEventListener("click",async()=>{if(!confirm("Hapus data hadir ini?"))return;const{error:r}=await u.from("event_audiensi_attendance").delete().eq("id",e.dataset.id);if(r)return c(`Gagal hapus: ${r.message}`,!0);await w(),_()})})}function f(){var l;const a=i("tab-docs");if(t.isCreating||!((l=t.activeDeck)!=null&&l.id)){a.innerHTML='<div class="empty">Simpan deck dulu untuk mengelola penandatangan dan lampiran.</div>';return}a.innerHTML=`
    <div class="row between" style="margin-bottom:10px;">
      <h3 style="margin:0;">Penandatangan Berita Acara</h3>
      <button type="button" id="btn-add-signer" class="btn-sm">+ Penandatangan</button>
    </div>
    <div id="signers-list">
      ${t.signersDraft.map((n,e)=>`
        <div class="card-soft grid-2" style="margin-bottom:10px;" data-sidx="${e}">
          <label class="field">Jabatan / Peran<input class="sg-role" value="${d(n.role)}" /></label>
          <label class="field">Nama Lengkap<input class="sg-name" value="${d(n.name)}" /></label>
          <label class="field">Instansi / Klub<input class="sg-org" value="${d(n.org)}" /></label>
          <div class="row" style="align-items:end;flex-wrap:nowrap;">
            <label class="field" style="flex:1;margin:0;">NIP / ID<input class="sg-nip" value="${d(n.nip_id)}" /></label>
            <button type="button" class="btn-sm btn-danger sg-del" style="margin-bottom:2px;">Hapus</button>
          </div>
        </div>
      `).join("")}
    </div>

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
      ${t.attachmentsDraft.length?t.attachmentsDraft.map((n,e)=>`
        <div class="card-soft row between" style="margin-bottom:8px;">
          <div>
            <strong>${d(n.name)}</strong><br/>
            ${b(n.url)?`<a class="small" href="${d(b(n.url))}" target="_blank" rel="noopener">${d(n.url)}</a>`:'<span class="small muted">URL tidak valid</span>'}
          </div>
          <button type="button" class="btn-sm btn-danger at-del" data-aidx="${e}">Hapus</button>
        </div>
      `).join(""):'<div class="empty small">Belum ada lampiran.</div>'}
    </div>
    <button type="button" id="btn-save-docs" class="btn-primary">Simpan TTD &amp; Lampiran</button>
  `;const s=()=>{a.querySelectorAll("[data-sidx]").forEach(n=>{const e=Number(n.dataset.sidx);t.signersDraft[e]={role:n.querySelector(".sg-role").value.trim(),name:n.querySelector(".sg-name").value.trim(),org:n.querySelector(".sg-org").value.trim(),nip_id:n.querySelector(".sg-nip").value.trim()}})};i("btn-add-signer").addEventListener("click",()=>{s(),t.signersDraft.push({role:"",name:"",org:"",nip_id:""}),f()}),a.querySelectorAll(".sg-del").forEach(n=>{n.addEventListener("click",()=>{s();const e=Number(n.closest("[data-sidx]").dataset.sidx);t.signersDraft.splice(e,1),f()})}),i("att-file-upload").addEventListener("change",async n=>{var r;const e=(r=n.target.files)==null?void 0:r[0];if(e)try{c("Mengunggah lampiran...");const o=await B(e,`${t.activeDeck.slug}/lampiran`);s(),t.attachmentsDraft.push({name:e.name,url:o,type:e.type||"file",uploaded_at:new Date().toISOString()}),f(),c("Lampiran terunggah — klik Simpan TTD & Lampiran")}catch(o){c(`Upload gagal: ${o.message}`,!0)}}),i("btn-add-att-url").addEventListener("click",()=>{const n=i("manual-att-name").value.trim(),e=i("manual-att-url").value.trim();if(!n||!b(e))return c("Isi nama dan URL https:// yang valid",!0);s(),t.attachmentsDraft.push({name:n,url:e,type:"link",uploaded_at:new Date().toISOString()}),f()}),a.querySelectorAll(".at-del").forEach(n=>{n.addEventListener("click",()=>{s(),t.attachmentsDraft.splice(Number(n.dataset.aidx),1),f()})}),i("btn-save-docs").addEventListener("click",async()=>{s();const{error:n}=await u.from("event_audiensi_decks").update({signers_json:t.signersDraft,attachments_json:t.attachmentsDraft}).eq("id",t.activeDeck.id);if(n)return c(`Gagal simpan: ${n.message}`,!0);t.activeDeck.signers_json=JSON.parse(JSON.stringify(t.signersDraft)),t.activeDeck.attachments_json=JSON.parse(JSON.stringify(t.attachmentsDraft)),c("Penandatangan & lampiran tersimpan")})}function P(){const a=t.activeDeck;if(!(a!=null&&a.slug))return;const s=I(a.slug),l=i("qr-modal");l.classList.remove("hidden"),l.innerHTML=`
    <div class="modal-box">
      <h3 style="margin:0 0 6px;">Scan QR Daftar Hadir &amp; Q&amp;A</h3>
      <div class="small muted">${d(a.title)}</div>
      <img class="qr-img" src="${d(G(s))}" alt="QR Code Peserta" />
      <div class="small muted" style="word-break:break-all;margin-bottom:12px;">${d(s)}</div>
      <div class="row" style="justify-content:center;">
        <button type="button" id="qr-copy" class="btn-primary btn-sm">Salin Link</button>
        <button type="button" id="qr-close" class="btn-sm">Tutup</button>
      </div>
    </div>
  `,i("qr-copy").addEventListener("click",()=>K(s)),i("qr-close").addEventListener("click",()=>l.classList.add("hidden")),l.onclick=n=>{n.target===l&&l.classList.add("hidden")}}function ee(a=0){if(!t.slidesDraft.length)return c("Belum ada slide",!0);t.presentIdx=Math.max(0,Math.min(a,t.slidesDraft.length-1)),O()}function $(a){const s=t.presentIdx+a;s<0||s>=t.slidesDraft.length||(t.presentIdx=s,O())}function O(){var n;const a=t.slidesDraft[t.presentIdx],s=(t.presentIdx+1)/t.slidesDraft.length*100,l=i("present-modal");l.classList.remove("hidden"),l.innerHTML=`
    <div class="modal-box wide">
      <div class="row between" style="margin-bottom:8px;">
        <span class="badge badge-audiensi">${d(a.category||"Slide")}</span>
        <div class="row">
          <span class="small muted">${t.presentIdx+1} / ${t.slidesDraft.length}</span>
          <button type="button" id="pr-qr" class="btn-sm">QR</button>
          <button type="button" id="pr-close" class="btn-sm btn-danger">Tutup</button>
        </div>
      </div>
      <div class="progress-bar"><span style="width:${s}%"></span></div>
      <div class="slide-stage" style="min-height:420px;">
        <div>
          <h2>${d(a.title)}</h2>
          <ul class="slide-bullets">
            ${(Array.isArray(a.bullets)?a.bullets:[]).map(e=>`<li>${d(e)}</li>`).join("")}
          </ul>
          ${b(a.image_url)?`<img class="slide-img" src="${d(b(a.image_url))}" alt="${d(a.title)}" />`:""}
          ${a.caption?`<div class="small muted" style="margin-top:6px;">${d(a.caption)}</div>`:""}
        </div>
        <div class="row between" style="margin-top:16px;">
          <button type="button" id="pr-prev" ${t.presentIdx===0?"disabled":""}>← Sebelumnya</button>
          <span class="small muted">${d(((n=t.activeDeck)==null?void 0:n.event_name)||"")}</span>
          <button type="button" id="pr-next" class="btn-primary" ${t.presentIdx===t.slidesDraft.length-1?"disabled":""}>Berikutnya →</button>
        </div>
      </div>
    </div>
  `,i("pr-prev").addEventListener("click",()=>$(-1)),i("pr-next").addEventListener("click",()=>$(1)),i("pr-qr").addEventListener("click",()=>P()),i("pr-close").addEventListener("click",()=>l.classList.add("hidden"))}W();
