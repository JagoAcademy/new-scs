import"./modulepreload-polyfill-3cfb730f.js";import{d as T,o as f,e as t,f as v,v as x,n as y,j as _,w,z as k,A}from"./event-audiensi-common-623e0814.js";import{s as b}from"./supabase-d7f51e06.js";const $=document.getElementById("paper-root"),I=document.getElementById("chk-slides"),z=document.getElementById("back-link");let i={deck:null,items:[],attendance:[],includeSlides:!1};document.getElementById("btn-print").addEventListener("click",()=>window.print());I.addEventListener("change",()=>{i.includeSlides=I.checked,j()});async function N(){const n=w();if(!n){$.innerHTML='<p>Parameter <code>?slug=</code> belum diberikan. <a href="/event-audiensi-client.html">Pilih dari daftar event</a>.</p>';return}z.href=`/event-audiensi-client.html?slug=${encodeURIComponent(n)}`;const{data:d,error:m}=await b.from("event_audiensi_decks").select("*").eq("slug",n).maybeSingle();if(m||!d){$.innerHTML="<p>Dokumen tidak ditemukan atau belum dipublikasikan.</p>";return}const p=T(d),u=[b.from("event_audiensi_items").select("*").eq("deck_id",d.id).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0})];p!=="venue_terms"&&u.push(b.from("v_audiensi_attendance_public").select("id,phase,nama,klub_instansi,jabatan,checkin_at").eq("deck_id",d.id).order("checkin_at",{ascending:!0}));const[l,r]=await Promise.all(u);i.deck=d,i.items=l.data||[],i.attendance=(r==null?void 0:r.data)||[],document.title=`${p==="venue_terms"?"Terms & Conditions Venue":"Berita Acara"} - ${d.title}`,j()}function j(){return T(i.deck)==="venue_terms"?S():E()}function S(){const n=i.deck,d=i.items.filter(a=>a.item_type==="venue_term"),m=i.items.filter(a=>a.item_type==="action_item"),p=Array.isArray(n.slides_json)?n.slides_json:[],u=Array.isArray(n.signers_json)?n.signers_json:[],l=u[0]||{role:"Pihak Pertama (Panitia Penyelenggara)",name:"",org:"PT Teknologi Prestasi Indonesia",nip_id:""},r=u[1]||{role:"Pihak Kedua (Manajemen Venue)",name:"",org:n.venue||"",nip_id:""},s=n.venue_sign_json&&typeof n.venue_sign_json=="object"?n.venue_sign_json:{},h=f(s.panitia_sig_data),e=f(s.venue_sig_data),o=n.stage==="tm_final"?"Final (Terkunci)":n.stage==="tm_live"?"Aktif / Negosiasi":"Draft",g=a=>{var c;return a.venue_response_type==="setuju"?"SETUJU":a.venue_response_type==="ubah_biaya"?"UBAH BIAYA":a.venue_response_type==="lainnya"?"JAWABAN LAIN":((c=k[a.status])==null?void 0:c.label)||"Menunggu"};$.innerHTML=`
    <div class="kop">
      <div>
        <h1>F1SWIMMING</h1>
        <div class="org">PT Teknologi Prestasi Indonesia · Platform &amp; Manajemen Kompetisi Renang</div>
      </div>
      <div class="org" style="text-align:right;">
        <div><strong>Status:</strong> ${t(o)}</div>
        ${n.locked_at?`<div><strong>Disahkan:</strong> ${t(v(n.locked_at))} WIB</div>`:""}
      </div>
    </div>

    <div class="ba-title">
      <h2>TERMS &amp; CONDITIONS PENGGUNAAN VENUE</h2>
      <div style="font-size:.9rem;margin-top:4px;">Nomor: ${t(n.no_berita_acara||"-")}</div>
    </div>

    <table class="ba-meta">
      <tr><td style="width:170px;"><strong>Nama Event</strong></td><td>: ${t(n.event_name||n.title)}</td></tr>
      <tr><td><strong>Perihal / Judul</strong></td><td>: ${t(n.title)}</td></tr>
      <tr><td><strong>Pihak Venue / PIC</strong></td><td>: ${t(n.instansi_tujuan||r.org||"-")}</td></tr>
      <tr><td><strong>Lokasi Venue</strong></td><td>: ${t(n.venue||"-")}</td></tr>
      <tr><td><strong>Tanggal Pelaksanaan</strong></td><td>: ${t(x(n.meeting_at))}</td></tr>
    </table>

    <div class="ba-section">
      <h3>I. Ketentuan Umum &amp; Ruang Lingkup</h3>
      <p style="margin:0;font-size:.9rem;">${t(n.ringkasan||"Dokumen ini memuat ketentuan penggunaan venue, kesepakatan biaya, serta respon resmi kedua belah pihak sebagai dasar pelaksanaan event.")}</p>
    </div>

    <div class="ba-section">
      <h3>II. Rincian Klausul, Request &amp; Kesepakatan Biaya</h3>
      ${d.length?`
        <table class="ba-table">
          <thead>
            <tr>
              <th style="width:28px;">No</th>
              <th style="width:140px;">Klausul / Kategori</th>
              <th>Usulan Awal Panitia</th>
              <th style="width:92px;">Respon Venue</th>
              <th>Nominal Akhir / Tanggapan Venue</th>
            </tr>
          </thead>
          <tbody>
            ${d.map((a,c)=>`
              <tr>
                <td>${c+1}</td>
                <td><strong>${t(a.judul||"-")}</strong><br/><span style="font-size:.75rem;color:#475569;">${t(a.kategori)}</span></td>
                <td>
                  ${a.isi_semula?`<div>${t(a.isi_semula)}</div>`:""}
                  ${a.pertanyaan?`<div style="font-size:.78rem;color:#334155;margin-top:2px;"><em>Req: ${t(a.pertanyaan)}</em></div>`:""}
                  ${a.nominal_awal!==null&&a.nominal_awal!==void 0?`<div style="margin-top:3px;font-weight:700;">${t(y(a.nominal_awal))}</div>`:""}
                </td>
                <td style="font-weight:700;">${t(g(a))}</td>
                <td>
                  ${a.venue_proposed_nominal!==null&&a.venue_proposed_nominal!==void 0?`<div style="font-weight:700;">${t(y(a.venue_proposed_nominal))}</div>`:a.venue_response_type==="setuju"&&a.nominal_awal!==null&&a.nominal_awal!==void 0?`<div style="font-weight:700;">${t(y(a.nominal_awal))}</div>`:""}
                  ${a.venue_response_note?`<div>${t(a.venue_response_note)}</div>`:a.venue_response_type?"":"-"}
                  ${a.isi_menjadi?`<div style="font-size:.78rem;color:#0f766e;margin-top:3px;"><strong>Final:</strong> ${t(a.isi_menjadi)}</div>`:""}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Belum ada klausul yang dicatat.</p>'}
    </div>

    ${m.length?`
      <div class="ba-section">
        <h3>III. Tindak Lanjut &amp; Catatan Tambahan</h3>
        <table class="ba-table">
          <thead><tr><th style="width:28px;">No</th><th style="width:140px;">Topik</th><th>Uraian</th><th style="width:110px;">PIC</th></tr></thead>
          <tbody>
            ${m.map((a,c)=>`
              <tr>
                <td>${c+1}</td>
                <td>${t(a.judul||a.kategori)}</td>
                <td>${t(a.isi_menjadi||a.isi_semula||"-")}</td>
                <td>${t(a.pic||"-")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `:""}

    <div class="ba-section">
      <h3>${m.length?"IV":"III"}. Pengesahan Kedua Belah Pihak</h3>
      <p style="margin:0 0 8px;font-size:.86rem;">Demikian Terms &amp; Conditions ini disepakati bersama oleh kedua belah pihak untuk menjadi pedoman pelaksanaan event.</p>
      <div class="sign-grid-2">
        <div class="sign-box">
          <div><strong>${t(l.role||"Pihak Pertama (Panitia Penyelenggara)")}</strong></div>
          <div style="font-size:.78rem;color:#475569;">${t(l.org||"PT Teknologi Prestasi Indonesia")}</div>
          <div class="sign-space-img">
            ${h?`<img src="${t(h)}" class="sign-img-print" alt="TTD Panitia" />`:""}
          </div>
          <div style="border-top:1px solid #0f172a;padding-top:4px;font-weight:700;">${t(l.name||"( ........................ )")}</div>
          ${l.nip_id?`<div style="font-size:.75rem;">ID/NIP: ${t(l.nip_id)}</div>`:""}
          ${s.panitia_signed_at?`<div style="font-size:.72rem;color:#475569;">TTD Digital: ${t(v(s.panitia_signed_at))} WIB</div>`:""}
        </div>

        <div class="sign-box">
          <div><strong>${t(s.venue_signed_role||r.role||"Pihak Kedua (Manajemen Venue)")}</strong></div>
          <div style="font-size:.78rem;color:#475569;">${t(s.venue_signed_org||r.org||n.venue||"")}</div>
          <div class="sign-space-img">
            ${e?`<img src="${t(e)}" class="sign-img-print" alt="TTD Venue" />`:""}
          </div>
          <div style="border-top:1px solid #0f172a;padding-top:4px;font-weight:700;">${t(s.venue_signed_by||r.name||"( ........................ )")}</div>
          ${r.nip_id?`<div style="font-size:.75rem;">ID/NIP: ${t(r.nip_id)}</div>`:""}
          ${s.venue_signed_at?`<div style="font-size:.72rem;color:#475569;">TTD Digital: ${t(v(s.venue_signed_at))} WIB</div>`:""}
        </div>
      </div>
      ${s.venue_signed_note?`<div style="margin-top:10px;font-size:.82rem;color:#334155;"><strong>Catatan Pihak Venue:</strong> ${t(s.venue_signed_note)}</div>`:""}
    </div>

    ${i.includeSlides&&p.length?`
      <div class="ba-section page-break">
        <h3>Lampiran Ringkasan Slide Terms &amp; Conditions</h3>
        ${p.map((a,c)=>`
          <div class="ba-slide-card">
            <div style="font-weight:700;margin-bottom:4px;">Slide ${c+1}: ${t(a.title)} <span style="font-weight:400;color:#475569;font-size:.8rem;">(${t(a.category||"Terms")})</span></div>
            <ul style="margin:4px 0 0;padding-left:18px;font-size:.85rem;">
              ${(Array.isArray(a.bullets)?a.bullets:[]).map(P=>`<li>${t(P)}</li>`).join("")}
            </ul>
            ${_(a.image_url)?`<img src="${t(_(a.image_url))}" style="max-height:180px;max-width:100%;margin-top:6px;border-radius:4px;" alt="${t(a.title)}" />`:""}
          </div>
        `).join("")}
      </div>
    `:""}
  `}function E(){var h;const n=i.deck;if(!n)return;const d=i.items.filter(e=>e.item_type==="decision"),m=i.items.filter(e=>e.item_type==="action_item"),p=i.items.filter(e=>e.item_type==="qa"),u=Array.isArray(n.signers_json)?n.signers_json:[],l=Array.isArray(n.slides_json)?n.slides_json:[],r=n.stage==="audiensi"?"BERITA ACARA AUDIENSI":"BERITA ACARA TECHNICAL MEETING",s=((h=A[n.stage])==null?void 0:h.label)||n.stage;$.innerHTML=`
    <div class="kop">
      <div>
        <h1>F1SWIMMING</h1>
        <div class="org">PT Teknologi Prestasi Indonesia · Platform &amp; Manajemen Kompetisi Renang</div>
      </div>
      <div class="org" style="text-align:right;">
        <div><strong>Status:</strong> ${t(s)}</div>
        ${n.locked_at?`<div><strong>Disahkan:</strong> ${t(v(n.locked_at))} WIB</div>`:""}
      </div>
    </div>

    <div class="ba-title">
      <h2>${t(r)}</h2>
      <div style="font-size:.9rem;margin-top:4px;">Nomor: ${t(n.no_berita_acara||"-")}</div>
    </div>

    <table class="ba-meta">
      <tr><td style="width:170px;"><strong>Nama Event</strong></td><td>: ${t(n.event_name||n.title)}</td></tr>
      <tr><td><strong>Agenda / Judul</strong></td><td>: ${t(n.title)}</td></tr>
      <tr><td><strong>Instansi / Peserta</strong></td><td>: ${t(n.instansi_tujuan||"-")}</td></tr>
      <tr><td><strong>Hari, Tanggal &amp; Jam</strong></td><td>: ${t(x(n.meeting_at))}</td></tr>
      <tr><td><strong>Tempat / Venue</strong></td><td>: ${t(n.venue||"-")}</td></tr>
    </table>

    <div class="ba-section">
      <h3>I. Ringkasan Pertemuan</h3>
      <p style="margin:0;font-size:.9rem;">${t(n.ringkasan||"Pertemuan dilaksanakan untuk membahas teknis penyelenggaraan serta kesepakatan bersama para pihak.")}</p>
    </div>

    <div class="ba-section">
      <h3>II. Keputusan Final (Perubahan: Semula → Menjadi)</h3>
      ${d.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:130px;">Kategori / Judul</th><th>Semula</th><th>Menjadi</th><th style="width:92px;">PIC / Status</th></tr></thead>
          <tbody>
            ${d.map((e,o)=>{var g;return`
              <tr>
                <td>${o+1}</td>
                <td><strong>${t(e.judul||"-")}</strong><br/><span style="font-size:.76rem;color:#475569;">${t(e.kategori)}</span></td>
                <td>${t(e.isi_semula||"-")}</td>
                <td>${t(e.isi_menjadi||"-")}</td>
                <td>${t(e.pic||"-")}<br/><strong>${t(((g=k[e.status])==null?void 0:g.label)||e.status)}</strong></td>
              </tr>
            `}).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Tidak ada perubahan atau keputusan tambahan yang dicatat.</p>'}
    </div>

    <div class="ba-section">
      <h3>III. Tindak Lanjut (Action Items)</h3>
      ${m.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:140px;">Topik</th><th>Uraian Tindak Lanjut</th><th style="width:120px;">PIC</th><th style="width:90px;">Status</th></tr></thead>
          <tbody>
            ${m.map((e,o)=>{var g;return`
              <tr>
                <td>${o+1}</td>
                <td>${t(e.judul||e.kategori)}</td>
                <td>${t(e.isi_menjadi||e.isi_semula||"-")}</td>
                <td>${t(e.pic||"-")}</td>
                <td>${t(((g=k[e.status])==null?void 0:g.label)||e.status)}</td>
              </tr>
            `}).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Tidak ada daftar tindak lanjut.</p>'}
    </div>

    <div class="ba-section">
      <h3>IV. Rekap Tanya Jawab (Q&amp;A)</h3>
      ${p.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th style="width:130px;">Penanya</th><th>Pertanyaan</th><th>Jawaban Resmi</th></tr></thead>
          <tbody>
            ${p.map((e,o)=>`
              <tr>
                <td>${o+1}</td>
                <td><strong>${t(e.penanya_nama||"-")}</strong><br/><span style="font-size:.76rem;">${t(e.penanya_klub||"")}</span></td>
                <td>${t(e.pertanyaan||"-")}</td>
                <td>${t(e.isi_menjadi||"-")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Tidak ada pertanyaan yang dicatat.</p>'}
    </div>

    <div class="ba-section">
      <h3>V. Lampiran Daftar Hadir (${i.attendance.length} Orang)</h3>
      ${i.attendance.length?`
        <table class="ba-table">
          <thead><tr><th style="width:32px;">No</th><th>Nama Lengkap</th><th>Klub / Instansi</th><th>Jabatan</th><th style="width:110px;">Waktu Hadir</th></tr></thead>
          <tbody>
            ${i.attendance.map((e,o)=>`
              <tr>
                <td>${o+1}</td>
                <td>${t(e.nama)}</td>
                <td>${t(e.klub_instansi)}</td>
                <td>${t(e.jabatan)}</td>
                <td>${t(v(e.checkin_at))}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `:'<p style="font-size:.86rem;color:#475569;">Belum ada daftar hadir tercatat.</p>'}
    </div>

    ${u.length?`
      <div class="ba-section">
        <h3>VI. Pengesahan</h3>
        <div class="sign-grid">
          ${u.map(e=>`
            <div class="sign-box">
              <div><strong>${t(e.role||"Penandatangan")}</strong></div>
              <div style="font-size:.78rem;color:#475569;">${t(e.org||"")}</div>
              <div class="sign-space"></div>
              <div style="border-top:1px solid #0f172a;padding-top:4px;font-weight:700;">${t(e.name||"( ........................ )")}</div>
              ${e.nip_id?`<div style="font-size:.75rem;">ID/NIP: ${t(e.nip_id)}</div>`:""}
            </div>
          `).join("")}
        </div>
      </div>
    `:""}

    ${i.includeSlides&&l.length?`
      <div class="ba-section page-break">
        <h3>VII. Lampiran Ringkasan Slide Materi</h3>
        ${l.map((e,o)=>`
          <div class="ba-slide-card">
            <div style="font-weight:700;margin-bottom:4px;">Slide ${o+1}: ${t(e.title)} <span style="font-weight:400;color:#475569;font-size:.8rem;">(${t(e.category||"Materi")})</span></div>
            <ul style="margin:4px 0 0;padding-left:18px;font-size:.85rem;">
              ${(Array.isArray(e.bullets)?e.bullets:[]).map(g=>`<li>${t(g)}</li>`).join("")}
            </ul>
            ${_(e.image_url)?`<img src="${t(_(e.image_url))}" style="max-height:180px;max-width:100%;margin-top:6px;border-radius:4px;" alt="${t(e.title)}" />`:""}
          </div>
        `).join("")}
      </div>
    `:""}
  `}N();
