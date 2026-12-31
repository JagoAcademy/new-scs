import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as N}from"./supabase-d7f51e06.js";let je="",B=[],h=null,ee=[],Se=[],te=[],$e=[],E=new Set,T={},H=new Map,V="book",K=8,Le="ALL",D=new Map,z=[],R="",Be="kontingen",F="participants",J=new Map,Y=[],Z=[],U="ALL",ie=[],de=[],le=[],I=null;const he={main:1,platinum:2,gold:3,silver:4,bronze:5},Ae={main:"👑 Main",platinum:"💎 Platinum",gold:"🥇 Gold",silver:"🥈 Silver",bronze:"🥉 Bronze"},ze={book:"Buku",handbook:"Handbook",medal:"Medal",result:"Result"},i=t=>document.getElementById(t),l=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function ae(t){const e=String(t||"").trim();return/^https?:\/\//i.test(e)}function Q(t){const e=String(t||"").trim().toLowerCase();return he[e]?e:"silver"}function Ie(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function Re(t,e="Jadwal belum dikonfirmasi"){if(!t)return e;const n=new Date(t);return isNaN(n.getTime())?String(t):n.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}function Ge(t){if(!t)return"-";const e=new Date(t);return isNaN(e.getTime())?"-":e.toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}function Pe(t){return`${window.location.origin}/sponsor/preview.html?s=${encodeURIComponent(t)}`}function Oe(){var n;const t="abcdefghijkmnpqrstuvwxyz23456789";let e="";if((n=window.crypto)!=null&&n.getRandomValues){const a=new Uint8Array(12);window.crypto.getRandomValues(a);for(let c=0;c<a.length;c++)e+=t[a[c]%t.length];return e}for(let a=0;a<12;a++)e+=t[Math.floor(Math.random()*t.length)];return e}function A(t,e="info"){const n=i("savedShareFeedback");if(!n)return;const a=e==="error"?"rounded-lg px-3 py-2 text-[11px] font-bold bg-rose-500/20 border border-rose-400/40 text-rose-200":e==="success"?"rounded-lg px-3 py-2 text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/40 text-emerald-200":"rounded-lg px-3 py-2 text-[11px] font-bold bg-blue-500/20 border border-blue-400/40 text-blue-200";n.className=a,n.textContent=t}async function ke(t,e){var n;try{if((n=navigator.clipboard)!=null&&n.writeText)return await navigator.clipboard.writeText(t),A(e,"success"),!0}catch{}try{const a=document.createElement("textarea");return a.value=t,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.focus(),a.select(),document.execCommand("copy"),document.body.removeChild(a),A(e,"success"),!0}catch{return A("Gagal menyalin otomatis. Salin manual dari kolom URL.","error"),!1}}function W(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e&&e!=="ESTAFET-VVIP")return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),c=String(t.kelompok_umur||"").trim().toUpperCase(),o=String(t.gender||"").trim().toUpperCase();return`GUEST:${n}|${a}|${c}|${o}`}function qe(t){if(Array.isArray(t))return Math.max(1,t.length);if(typeof t=="string"&&t.trim()){try{const e=JSON.parse(t);if(Array.isArray(e))return Math.max(1,e.length)}catch{}return 1}return 1}function Ve(t){const e=String(t||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return e.length===0?"🏊":e.length===1?e[0].slice(0,2).toUpperCase():(e[0][0]+e[1][0]).toUpperCase()}function We(t){const e=["bg-blue-100 text-blue-800 border-blue-200","bg-emerald-100 text-emerald-800 border-emerald-200","bg-amber-100 text-amber-900 border-amber-200","bg-indigo-100 text-indigo-800 border-indigo-200","bg-cyan-100 text-cyan-800 border-cyan-200","bg-rose-100 text-rose-800 border-rose-200"];let n=0;const a=String(t||"");for(let c=0;c<a.length;c++)n=n*31+a.charCodeAt(c)>>>0;return e[n%e.length]}function be(t,e=!1,n="w-6 h-6 text-[10px]"){const a=String(t||"").trim(),c=a.toLowerCase().replace(/\s+/g," "),o=e?"":H.get(a.toLowerCase())||H.get(c)||"",p=e?"👤":Ve(a),r=e?"bg-purple-100 text-purple-700 border-purple-200":We(a),d=`<span class="w-full h-full flex items-center justify-center font-black leading-none ${r}">${l(p)}</span>`;return o?`<span class="inline-flex items-center justify-center ${n} rounded-full bg-white border border-slate-200 shadow-xs overflow-hidden shrink-0 select-none" title="${l(a)}">
            <img src="${l(o)}" alt="${l(a)}" class="w-full h-full object-contain p-0.5" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
            <span style="display:none" class="w-full h-full items-center justify-center font-black leading-none ${r}">${l(p)}</span>
        </span>`:`<span class="inline-flex items-center justify-center ${n} rounded-full border shadow-xs overflow-hidden shrink-0 select-none" title="${l(a)}">${d}</span>`}function ve(t){const e=String(t||"").trim();if(!e||e==="-"||e.toLowerCase()==="null"||e.toLowerCase()==="undefined")return{key:"__INDIVIDU__",label:"Individu / Non-Klub",isIndividuGroup:!0};const n=e.toLowerCase(),a=n==="individu"||n==="perorangan"||n==="non-klub"||n==="non klub";return{key:a?"__INDIVIDU__":n,label:a?"Individu / Non-Klub":e,isIndividuGroup:a}}function ge(t){return t===1?"🥇":t===2?"🥈":t===3?"🥉":`#${t}`}function Ue(t){if(!Array.isArray(t)||t.length===0)return"";const e=t.filter(r=>r._tier==="main"),n=t.filter(r=>r._tier!=="main"),a=r=>{const d=r.logo_url||"/images/logo.png",b=ae(r.link_url),s=b?`${r.sponsor_name} (Main Sponsor) - Kunjungi Website`:`${r.sponsor_name} (Main Sponsor)`,u=`
            <img src="${l(d)}"
                 alt="${l(r.sponsor_name)}"
                 class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-amber-900 uppercase whitespace-nowrap">${l(r.sponsor_name)}</span>
        `;return b?`<a href="${l(r.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(s)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${u}</a>`:`<div title="${l(s)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${u}</div>`},c=r=>{const d=r.logo_url||"/images/logo.png",b=ae(r.link_url),s=b?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name,u=r._tier==="platinum"?"border-cyan-400":r._tier==="gold"?"border-yellow-300":"border-slate-200/90",m=r._tier==="platinum"?"h-7 w-auto max-w-[92px]":r._tier==="gold"?"h-6 w-auto max-w-[82px]":"h-6 w-auto max-w-[74px]",k=`
            ${r._tier==="platinum"?'<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':""}
            <img src="${l(d)}"
                 alt="${l(r.sponsor_name)}"
                 class="${m} object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-slate-600 uppercase whitespace-nowrap">${l(r.sponsor_name)}</span>
        `;return b?`<a href="${l(r.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(s)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${u} flex items-center gap-1.5 justify-center shrink-0">${k}</a>`:`<div title="${l(s)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${u} flex items-center gap-1.5 justify-center shrink-0">${k}</div>`};let o="";e.length>0&&(o=`
            <div class="bg-gradient-to-r from-amber-50 via-yellow-50/90 to-amber-50/70 py-1.5 flex items-center gap-1.5 sm:gap-2 z-10 ${n.length===0?"w-full justify-center px-4":"shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]"}">
                <span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">👑 MAIN</span>
                <div class="flex items-center gap-1.5 sm:gap-2">
                    ${e.map(a).join("")}
                </div>
            </div>
        `);let p="";if(n.length>0){const r=Math.max(1,Math.ceil(8/n.length)),d=[];for(let u=0;u<r;u++)d.push(...n);const b=d.map(c).join("");p=`
            <div class="sponsor-marquee-viewport flex-1 min-w-0 overflow-hidden py-1.5 flex items-center">
                <div class="sponsor-marquee-track" style="animation-duration: ${Math.max(14,d.length*3.2)}s;">
                    <div class="sponsor-marquee-group">${b}</div>
                    <div class="sponsor-marquee-group" aria-hidden="true">${b}</div>
                </div>
            </div>
        `}return o+p}function Fe(t,e){if(t===0)return[];const n=Math.ceil(t/e),a=Array(n).fill(e);let c=n*e-t;const o=Math.min(n,2);let p=0;for(;c>0;)a[p%o]--,c--,p++;return a}function Je(t){const e=[],n=Math.floor((t+1)/2);let a=!0,c=n,o=n+1;e.push(n);for(let p=1;p<t;p++)a&&o<=t?(e.push(o),o++):!a&&c-1>=1?(c--,e.push(c)):o<=t?(e.push(o),o++):(c--,e.push(c)),a=!a;return e}const Qe=["radityaraja@gmail.com","fajar@f1swimming.com","jagorenangakademi@gmail.com","indra@f1swimming.com","donybaktiar.me@gmail.com"];function Xe(t){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🛑</span>
            <h1 style="font-size:1.75rem;font-weight:900;text-transform:uppercase;margin-bottom:8px;">Akses Internal F1Swimming!</h1>
            <p style="color:#94a3b8;font-size:0.875rem;">Email (${l(t||"Guest")}) tidak memiliki izin akses Super Admin.</p>
        </div>`,setTimeout(()=>window.location.replace("/dashboard.html"),2500)}function Ye(){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🗿</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;">Boss Pintunya lewat Super Admin 🤣</h1>
        </div>`,setTimeout(()=>window.location.replace("/admin.html"),2e3)}async function Ze(){if(sessionStorage.getItem("aztec_key")!=="buka_sesame")return Ye(),!1;const{data:{user:t},error:e}=await N.auth.getUser();return e||!t?(window.location.replace("/auth.html"),!1):Qe.includes(String(t.email||"").toLowerCase())?(je=String(t.email||"").toLowerCase(),!0):(Xe(t.email),!1)}async function et(){if(!await Ze())return;mt();const[e,n,a]=await Promise.all([N.from("events").select("*").order("id",{ascending:!1}).limit(40),N.from("master_sponsors").select("*").order("created_at",{ascending:!1}),N.from("clubs").select("*")]);H.clear(),Array.isArray(a.data)&&a.data.forEach(o=>{const p=String(o.club_name||o.nama_klub||o.name||"").trim(),r=String(o.logo_url||o.logo||o.club_logo||o.image_url||o.avatar_url||"").trim();p&&r&&(H.set(p.toLowerCase(),r),H.set(p.toLowerCase().replace(/\s+/g," "),r))}),te=Array.isArray(n.data)?n.data:[],ne(),B=Array.isArray(e.data)?e.data:[];const c=i("simEventSelect");if(B.length===0){const o=e.error?"Error: "+e.error.message:"Tidak ada event ditemukan";c.innerHTML=`<option value="">${l(o)}</option>`}else{c.innerHTML='<option value="">-- Pilih Event yang Sedang Berjalan / Terdaftar --</option>'+B.map(p=>{const r=p.start_date||p.event_date||"";return`<option value="${l(p.id)}">${l(p.event_name)} ${r?`(${l(r)})`:""}</option>`}).join("");const o=new URLSearchParams(window.location.search).get("id");o&&B.some(p=>String(p.id)===String(o))?(c.value=o,await ye(o)):B[0]&&(c.value=B[0].id,await ye(B[0].id))}await re()}async function ye(t){var p,r,d;if(h=B.find(b=>String(b.id)===String(t)),!h)return;D.clear(),z=[],R="",U="ALL",i("btnResetShadowMedals").classList.add("hidden"),i("chkShareIncludeShadow")&&(i("chkShareIncludeShadow").checked=!1),i("inpShareTitle")&&(i("inpShareTitle").value=h.event_name||"");const[e,n,a]=await Promise.all([N.from("event_registrations").select("*").eq("event_id",t),N.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",t).order("event_number",{ascending:!0}),N.from("event_sponsors").select("*").eq("event_id",t).maybeSingle()]);ee=Array.isArray(e.data)?e.data:[],Se=Array.isArray(n.data)?n.data:[],E.clear(),T={};const c={...((p=h==null?void 0:h.config)==null?void 0:p.sponsor_tiers)||{},...((r=a==null?void 0:a.data)==null?void 0:r.sponsor_tiers)||{}};Object.keys(c).forEach(b=>{T[String(b)]=Q(c[b])}),(((d=a==null?void 0:a.data)==null?void 0:d.sponsor_ids)||[]).forEach(b=>{const s=String(b);E.add(s),T[s]||(T[s]="silver")}),E.size===0&&te.length>0&&te.slice(0,2).forEach((b,s)=>{const u=String(b.id);E.add(u),T[u]||(T[u]=s===0?"main":"platinum")}),ne(),P()}function Ce(){return[...$e,...te].filter(e=>E.has(String(e.id))).map(e=>({...e,_tier:Q(T[String(e.id)]||e._tier||"silver")})).sort((e,n)=>(he[e._tier]??4)-(he[n._tier]??4))}function ne(){const t=i("simSponsorsChecklist"),e=[...$e,...te];if(e.length===0){t.innerHTML='<p class="text-xs text-slate-400 col-span-full">Belum ada master sponsor. Klik "+ Brand Custom" untuk menambahkan.</p>';return}t.innerHTML=e.map(n=>{const a=String(n.id),c=E.has(a),o=Q(T[a]||n._tier||"silver"),p=Object.keys(Ae).map(r=>`<option value="${r}" ${o===r?"selected":""}>${Ae[r]}</option>`).join("");return`<div class="flex items-center justify-between gap-2 p-2 rounded-xl border transition ${c?"bg-blue-50/70 border-blue-400":"bg-white border-slate-200 hover:bg-slate-100"}">
                <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                    <input type="checkbox" data-sim-sp-id="${l(a)}" ${c?"checked":""} class="rounded text-blue-600 shrink-0">
                    <img src="${l(n.logo_url)}" class="w-9 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                    <div class="min-w-0">
                        <p class="text-[11px] font-black text-slate-900 truncate">${l(n.sponsor_name)}</p>
                        <p class="text-[9px] text-slate-500 truncate">${l(n.tagline||"Official Partner")}</p>
                    </div>
                </label>
                <select data-sim-tier-id="${l(a)}" class="px-1.5 py-1 rounded-lg border border-slate-300 bg-white text-[10px] font-black text-slate-800 shrink-0 cursor-pointer">
                    ${p}
                </select>
            </div>`}).join(""),t.querySelectorAll("[data-sim-sp-id]").forEach(n=>{n.onchange=()=>{const a=n.getAttribute("data-sim-sp-id");n.checked?(E.add(a),T[a]||(T[a]="silver")):E.delete(a),ne(),P()}}),t.querySelectorAll("[data-sim-tier-id]").forEach(n=>{n.onchange=()=>{const a=n.getAttribute("data-sim-tier-id");T[a]=Q(n.value),E.add(a),ne(),P()}})}function se(){return Le==="LUNAS"?ee.filter(t=>String(t.status_pembayaran||"").toLowerCase()==="lunas"):ee}function tt(){var e,n,a,c;const t=[];return(e=i("chkShareTabBook"))!=null&&e.checked&&t.push("book"),(n=i("chkShareTabHandbook"))!=null&&n.checked&&t.push("handbook"),(a=i("chkShareTabMedal"))!=null&&a.checked&&t.push("medal"),(c=i("chkShareTabResult"))!=null&&c.checked&&t.push("result"),t}function at(t){var o,p,r;const e=se(),n=Ce(),a={};e.forEach(d=>{const b=String(d.klub_asal||"").trim();if(!b)return;const s=b.toLowerCase(),u=Ie(b).toLowerCase(),m=H.get(s)||H.get(u)||"";m&&(a[s]=m,a[u]=m)});const c=h.config||{};return{version:1,saved_at:new Date().toISOString(),lanes_max:K,reg_scope:Le,handbook_default_club:R||"",event:{event_name:h.event_name||"EVENT TANPA NAMA",start_date:h.start_date||h.event_date||h.tanggal||"",event_date:h.event_date||"",end_date:h.end_date||"",kota:h.kota||"",provinsi:h.provinsi||"",config:{nama_kolam:c.nama_kolam||"",tm_data:{tm_date:((o=c.tm_data)==null?void 0:o.tm_date)||"",tm_warmup:((p=c.tm_data)==null?void 0:p.tm_warmup)||"",tm_notes:((r=c.tm_data)==null?void 0:r.tm_notes)||""}}},sponsors:n.map(d=>({id:String(d.id),sponsor_name:d.sponsor_name||"",tagline:d.tagline||d.description||"",_tier:Q(d._tier||"silver"),logo_url:d.logo_url||"",link_url:ae(d.link_url)?d.link_url:"",target_gender:d.target_gender||"ALL",target_umur:d.target_umur||"ALL"})),club_logos:a,registrations:e.map(d=>({f1_id:d.f1_id||"",nama_peserta:d.nama_peserta||"",klub_asal:d.klub_asal||"Individu",gender:d.gender||"",kelompok_umur:d.kelompok_umur||"",nomor_lomba:d.nomor_lomba||[],logo_klub:d.logo_klub||d.club_logo||""})),heats_order:Se.map(d=>({sesi:d.sesi||"Sesi Pagi",event_number:d.event_number,nomor_lomba:d.nomor_lomba,kelompok_umur:d.kelompok_umur,gender:d.gender})),shadow:t&&D.size>0?{enabled:!0,results:Object.fromEntries(D.entries()),medals:z}:{enabled:!1,results:{},medals:[]}}}async function nt(){if(!h){A("Pilih event target simulasi terlebih dahulu.","error");return}if(Ce().length===0&&!confirm("Belum ada brand sponsor yang dicentang. Tetap simpan link preview tanpa sponsor?"))return;const e=tt();if(e.length===0){A("Minimal 1 tampilan preview (Buku / Handbook / Medal / Result) harus dicentang.","error");return}let n=i("selShareDefaultTab").value||"book";e.includes(n)||(n=e[0],i("selShareDefaultTab").value=n);const a=!!i("chkShareIncludeShadow").checked;if(a&&D.size===0){A('Klik "Simulasi Podium & Waktu Acak" dulu atau hapus centang "Sertakan Podium & Waktu Acak".',"error");return}const c=i("inpShareTitle").value.trim()||h.event_name||"Preview Sponsor F1Swimming",o=i("inpShareClient").value.trim(),p=parseInt(i("selShareExpiry").value,10)||0,r=p>0?new Date(Date.now()+p*864e5).toISOString():null,d=at(a),b=Oe(),s=Math.max(1,Math.round(JSON.stringify(d).length/1024)),u=i("btnSaveSimulation");u.disabled=!0,u.textContent="⏳ Menyimpan...";const{data:m,error:x}=await N.from("sponsor_simulations").insert({share_token:b,event_id:String(h.id),title:c,client_name:o,default_tab:n,enabled_tabs:e,include_shadow:a,payload:d,is_active:!0,expires_at:r,created_by:je||null}).select("id, share_token, event_id, title, client_name, default_tab, enabled_tabs, include_shadow, is_active, expires_at, view_count, last_viewed_at, created_at").single();if(u.disabled=!1,u.textContent="💾 Simpan & Buat Link Preview",x){A("Gagal menyimpan simulasi: "+x.message,"error");return}const k=Pe(m.share_token);I={url:k,title:m.title,client_name:m.client_name||""},i("inpGeneratedPreviewUrl").value=k,i("btnOpenPreviewUrl").href=k,i("savedShareResultBox").classList.remove("hidden"),A(`✅ Link preview tersimpan (${s} KB snapshot). Siap dikirim ke calon client!`,"success"),await re()}async function re(){const t=i("savedSimulationsList"),e=i("savedSimulationsCount");if(!t)return;const{data:n,error:a}=await N.from("sponsor_simulations").select("id, share_token, event_id, title, client_name, default_tab, enabled_tabs, include_shadow, is_active, expires_at, view_count, last_viewed_at, created_at").order("created_at",{ascending:!1}).limit(20);if(a){t.innerHTML=`<p class="text-[11px] text-rose-300">Gagal memuat riwayat: ${l(a.message)}</p>`;return}if(le=Array.isArray(n)?n:[],e&&(e.textContent=le.length),le.length===0){t.innerHTML='<p class="text-[11px] text-slate-500 italic">Belum ada link preview yang disimpan.</p>';return}const c=Date.now();t.innerHTML=le.map(o=>{const p=Pe(o.share_token),r=o.expires_at?new Date(o.expires_at).getTime()<=c:!1,d=o.is_active?r?'<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-black uppercase">Expired</span>':'<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-black uppercase">Aktif</span>':'<span class="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 text-[9px] font-black uppercase">Nonaktif</span>',b=Array.isArray(o.enabled_tabs)?o.enabled_tabs.map(u=>ze[u]||u).join(", "):"-",s=o.expires_at?`s/d ${Ge(o.expires_at)}`:"Tanpa batas";return`<div class="bg-slate-800/80 border border-slate-700 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        ${d}
                        <span class="font-black text-white truncate">${l(o.title)}</span>
                        ${o.client_name?`<span class="text-amber-300 font-bold">• ${l(o.client_name)}</span>`:""}
                    </div>
                    <p class="text-[10px] text-slate-400 mt-0.5">
                        👁 ${Number(o.view_count||0)}x dilihat • Tab: ${l(b)} • ${l(s)}
                    </p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-copy-sim-url="${l(p)}" class="px-2 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-[10px] font-black cursor-pointer">📋 Salin</button>
                    <a href="${l(p)}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black">↗ Buka</a>
                    <button type="button" data-toggle-sim-id="${l(o.id)}" data-next-active="${o.is_active?"0":"1"}" class="px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-[10px] font-bold cursor-pointer">${o.is_active?"Matikan":"Aktifkan"}</button>
                    <button type="button" data-delete-sim-id="${l(o.id)}" data-sim-title="${l(o.title)}" class="px-2 py-1 rounded-lg bg-rose-600/80 hover:bg-rose-500 text-white text-[10px] font-bold cursor-pointer">🗑</button>
                </div>
            </div>`}).join(""),t.querySelectorAll("[data-copy-sim-url]").forEach(o=>{o.onclick=()=>ke(o.getAttribute("data-copy-sim-url"),"Link preview disalin ke clipboard!")}),t.querySelectorAll("[data-toggle-sim-id]").forEach(o=>{o.onclick=async()=>{const p=o.getAttribute("data-toggle-sim-id"),r=o.getAttribute("data-next-active")==="1",{error:d}=await N.from("sponsor_simulations").update({is_active:r}).eq("id",p);if(d)return A("Gagal mengubah status: "+d.message,"error");A(r?"Link diaktifkan kembali.":"Link dinonaktifkan.","info"),await re()}}),t.querySelectorAll("[data-delete-sim-id]").forEach(o=>{o.onclick=async()=>{const p=o.getAttribute("data-delete-sim-id"),r=o.getAttribute("data-sim-title");if(!confirm(`Hapus permanen link preview "${r}"?`))return;const{error:d}=await N.from("sponsor_simulations").delete().eq("id",p);if(d)return A("Gagal menghapus link: "+d.message,"error");A("Link preview dihapus.","info"),await re()}})}function Ke(){const t=se(),e=[];t.forEach(p=>{Array.isArray(p.nomor_lomba)&&p.nomor_lomba.forEach(r=>{const d=typeof r=="object"&&r!==null?r.gaya:r,b=typeof r=="object"&&r!==null&&r.seed_time||"NT";d&&e.push({id_pendaftaran:p.id,f1_id:p.f1_id,nama:p.nama_peserta,klub:p.klub_asal||"Individu",gender:p.gender,ku:p.kelompok_umur,nomor_lomba:d,seed_time:b,status_pembayaran:p.status_pembayaran})})});const n=[],a=new Set;Se.forEach(p=>{const r=`${p.nomor_lomba}|${p.kelompok_umur}|${p.gender}`;a.has(r)||(a.add(r),n.push({eventNumber:p.event_number,sesi:p.sesi||"Sesi Pagi",nomor:p.nomor_lomba,ku:p.kelompok_umur,gender:p.gender}))});let c=n.length>0?Math.max(...n.map(p=>Number(p.eventNumber||0)))+1:1;e.forEach(p=>{const r=`${p.nomor_lomba}|${p.ku}|${p.gender}`;a.has(r)||(a.add(r),n.push({eventNumber:c++,sesi:"Sesi Pagi",nomor:p.nomor_lomba,ku:p.ku,gender:p.gender}))});const o=Je(K);return n.map(p=>{const r=String(p.nomor||"").toLowerCase().includes("estafet"),d=e.filter(m=>m.nomor_lomba!==p.nomor||m.ku!==p.ku?!1:!!(m.gender===p.gender||m.gender==="Regu/Tim"&&r));d.sort((m,x)=>m.seed_time==="NT"&&x.seed_time==="NT"?m.nama.localeCompare(x.nama):m.seed_time==="NT"?-1:x.seed_time==="NT"?1:x.seed_time.localeCompare(m.seed_time));const b=Fe(d.length,K),s=[];let u=0;return b.forEach((m,x)=>{const k=d.slice(u,u+m);u+=m,k.sort((f,S)=>f.seed_time==="NT"&&S.seed_time==="NT"?f.nama.localeCompare(S.nama):f.seed_time==="NT"?1:S.seed_time==="NT"?-1:f.seed_time.localeCompare(S.seed_time));const y={};for(let f=0;f<m;f++)y[o[f]]=k[f];const _=[];for(let f=1;f<=K;f++)_.push({lane:f,swimmer:y[f]||null});s.push({heatNumber:x+1,totalHeats:b.length,lanes:_})}),{...p,swimmersCount:d.length,heats:s}})}function st(t){const e=[];return t.forEach(n=>{n.heats.forEach(a=>{e.push({event_number:n.eventNumber,sesi:n.sesi||"Sesi Pagi",nomor_lomba:n.nomor,kelompok_umur:n.ku,gender:n.gender,heat_number:a.heatNumber,total_heats:a.totalHeats,lanes_data:a.lanes.map(c=>c.swimmer?{lane:c.lane,nama:c.swimmer.nama,klub:c.swimmer.klub,seed_time:c.swimmer.seed_time,f1_id:c.swimmer.f1_id}:{lane:c.lane,nama:null})})})}),e}function P(){if(!h)return;const t=se(),e=new Set(ee.filter(d=>String(d.status_pembayaran||"").toLowerCase()==="lunas").map(W)).size,n=new Set(ee.map(W)).size,a=Ce(),c=Ke();ie=c,de=a,i("simStatsSummary").innerHTML=`
        <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Atlet Terdaftar</span>
            <strong class="text-sm text-amber-300">${n} Atlet</strong> <span class="text-[11px] text-slate-300">(${e} Lunas)</span>
        </div>
        <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Sponsor Disuntikkan</span>
            <strong class="text-sm text-emerald-300">${a.length} Brand</strong>
        </div>
    `;const o=h.config||{},p=[o.nama_kolam?`${o.nama_kolam}`:"",[h.kota,h.provinsi].filter(Boolean).join(", ")].filter(Boolean).join(" - ")||"Lokasi belum dikonfirmasi",r=Re(h.start_date||h.event_date||h.tanggal);rt(c,a,r,p),_e(t,c,a),dt(t,a),ut(c,a)}function Me(t,e,n,a){const c=e.length>0?`<div class="flex items-center gap-2 border-r border-slate-300 pr-3">
            <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
            ${e.map(o=>`<img src="${l(o.logo_url)}" alt="${l(o.sponsor_name)}" class="h-8 w-auto max-w-[115px] object-contain" onerror="this.style.display='none'">`).join("")}
           </div>`:"";return`
        <div class="flex justify-between items-center gap-4 border-b-2 border-black pb-2.5 mb-4 px-1">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-sm sm:text-base font-black uppercase text-black tracking-tight truncate">${l(t)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                ${c}
                <div class="text-right pr-1">
                    <p class="text-xs font-black text-slate-900 tracking-wide">Halaman ${n} dari ${a}</p>
                    <p class="text-[9px] font-mono font-bold text-slate-500">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function xe(t,e){return`
        <div class="flex items-center justify-center">
            <img src="${l(t.logo_url)}"
                 alt="${l(t.sponsor_name)}"
                 class="${e} transition-transform hover:scale-105"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase">${l(t.sponsor_name)}</span>
        </div>`}function rt(t,e,n,a){const c=h.event_name||"EVENT TANPA NAMA";i("bookCoverTitle").textContent=c,i("bookCoverDate").textContent=n,i("bookCoverLocation").textContent=a,i("bookCoverLanes").textContent=`Dokumen Resmi Turnamen • ${K} Lintasan`;const o=e.filter(w=>w._tier==="main"),p=e.filter(w=>["platinum","gold","silver"].includes(w._tier)),r=e.filter(w=>w._tier==="bronze"),d=i("bookCoverMainSponsor");o.length>0?(d.classList.remove("hidden"),d.innerHTML=`
            <div class="sponsor-main-banner">
                <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${o.map(w=>xe(w,"")).join("")}
                </div>
            </div>`):d.classList.add("hidden");const b=i("bookCoverSponsors"),s=i("bookCoverSpecialLabel");p.length>0?(s.classList.remove("hidden"),b.innerHTML=p.map(w=>{const g=w._tier==="platinum"?"sp-tier-platinum":w._tier==="gold"?"sp-tier-gold":"sp-tier-silver";return xe(w,g)}).join("")):(s.classList.add("hidden"),b.innerHTML=o.length===0&&r.length===0?'<span class="text-xs italic text-slate-300 font-bold">Tanpa Dukungan Sponsor</span>':"");const u=i("bookCoverBronzeFooter");r.length>0?(u.classList.remove("hidden"),u.classList.add("flex"),u.innerHTML=`
            <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
            <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                ${r.map(w=>xe(w,"")).join("")}
            </div>`):(u.classList.add("hidden"),u.classList.remove("flex"));const m=i("bookHeatsContainer"),x=i("bookCoverPageNum"),k=t.filter(w=>w.heats.length>0);if(k.length===0){x&&(x.textContent="Halaman 1 dari 2"),m.innerHTML=`
            <div class="a4-sheet">
                ${Me(c,o,2,2)}
                <p class="text-center text-xs text-slate-400 py-8 font-bold">Belum ada data peserta pada event ini.</p>
            </div>`;return}const y=248,_=[[]];let f=_[0],S=18;const j=(w,g)=>{f.length>0&&S+g>y&&(f=[],_.push(f),S=18),f.push(w),S+=g},M={};k.forEach(w=>{const g=w.sesi||"Sesi Pagi";M[g]||(M[g]=[]),M[g].push(w)});const G=e.filter(w=>w._tier==="main"||w._tier==="platinum"),O=G.length>0,pe=O?`<div class="bg-amber-50/80 border border-amber-200 px-3 py-1.5 mb-3 rounded-b-md flex items-center justify-between gap-2">
            <span class="text-[8px] font-black text-amber-900 uppercase tracking-widest">👑 Session Presented By:</span>
            <div class="flex items-center gap-3 flex-wrap">
                ${G.map(w=>`<img src="${l(w.logo_url)}" alt="${l(w.sponsor_name)}" class="${w._tier==="main"?"h-7":"h-4"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";Object.keys(M).forEach(w=>{const g=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-xs sm:text-sm ${O?"mb-0 rounded-t-md":"mb-3 rounded-md"}">
                --- ${l(w)} ---
            </div>${pe}`,$=O?23:12,L=17+Math.max(K,3)*7.2;f.length>0&&S+$+L>y&&(f=[],_.push(f),S=18),f.push(g),S+=$,M[w].forEach(v=>{v.heats.forEach(C=>{const X=C.lanes.map(({lane:Te,swimmer:q})=>q?`<tr class="border-b border-slate-200 text-xs text-slate-800">
                            <td class="py-1.5 px-2 text-center font-bold">${Te}</td>
                            <td class="py-1.5 px-2 font-bold truncate max-w-0" title="${l(String(q.nama).toUpperCase())}">${l(String(q.nama).toUpperCase())}</td>
                            <td class="py-1.5 px-2 font-medium text-slate-600 truncate max-w-0 uppercase" title="${l(q.klub)}">${l(q.klub)}</td>
                            <td class="py-1.5 px-2 text-center font-mono text-slate-500">${l(q.seed_time||"NT")}</td>
                        </tr>`:`<tr class="border-b border-slate-200 text-xs text-slate-300">
                                <td class="py-1.5 px-2 text-center">${Te}</td>
                                <td class="py-1.5 px-2 italic truncate max-w-0">--- Kosong ---</td>
                                <td class="py-1.5 px-2 truncate max-w-0"></td>
                                <td class="py-1.5 px-2"></td>
                            </tr>`).join(""),ue=17+Math.max(K,3)*7.2,me=`
                    <div class="mb-4">
                        <div class="flex justify-between items-end border-b-2 border-slate-700 pb-1 mb-1">
                            <h4 class="font-extrabold text-[11px] uppercase text-slate-900">Event #${v.eventNumber}: ${l(v.nomor)} - ${l(v.gender)} - ${l(v.ku)}</h4>
                            <span class="font-bold text-[10px] text-slate-600 uppercase">SERI/HEAT ${C.heatNumber} of ${C.totalHeats}</span>
                        </div>
                        <table class="w-full text-left border-collapse table-fixed">
                            <thead>
                                <tr class="text-[9px] text-slate-400 uppercase tracking-widest border-b border-slate-200 bg-slate-50/50">
                                    <th class="py-1.5 px-2 w-10 text-center font-bold">LINT</th>
                                    <th class="py-1.5 px-2 w-1/2 font-bold">NAMA ATLET</th>
                                    <th class="py-1.5 px-2 w-1/3 font-bold">KLUB / SEKOLAH</th>
                                    <th class="py-1.5 px-2 text-center font-bold">SEED TIME</th>
                                </tr>
                            </thead>
                            <tbody>${X}</tbody>
                        </table>
                    </div>`;j(me,ue)})})}),r.length>0&&j(`<div class="mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-1.5">
                <span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Supporting Partners</span>
                <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${r.map(w=>`<img src="${l(w.logo_url)}" alt="${l(w.sponsor_name)}" class="h-6 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                </div>
            </div>`,18);const oe=1+_.length;x&&(x.textContent=`Halaman 1 dari ${oe}`),m.innerHTML=_.map((w,g)=>{const $=g+2;return`
                <div class="a4-sheet">
                    ${Me(c,o,$,oe)}
                    <div>${w.join("")}</div>
                </div>`}).join("")}function ot(t,e=[]){const n=new Map;if(!Array.isArray(t)||t.length===0)return n;const a=[...t].sort((u,m)=>{const x=Number(u.event_number||0)-Number(m.event_number||0);return x!==0?x:Number(u.heat_number||0)-Number(m.heat_number||0)}),c=248,p=Array.isArray(e)&&e.some(u=>u._tier==="main"||u._tier==="platinum")?23:12;let r=2,d=18,b="",s=!1;return a.forEach(u=>{const m=u.sesi||"Sesi Pagi",x=Array.isArray(u.lanes_data)?u.lanes_data:[],y=17+Math.max(x.length,3)*7.2;m!==b&&(s&&d+p+y>c&&(r+=1,d=18,s=!1),d+=p,s=!0,b=m),s&&d+y>c?(r+=1,d=18+y):d+=y,s=!0;const _=Number(u.event_number);n.has(_)||n.set(_,r)}),n}function lt(t,e,n,a,c,o){const p=String(n||"").trim().toUpperCase(),r=String(a||"").trim().toUpperCase(),d=String(c||"").trim().toUpperCase(),b=String(o||"").trim().toUpperCase();for(const u of t){if(String(u.nomor_lomba||"").trim().toUpperCase()!==r||String(u.kelompok_umur||"").trim().toUpperCase()!==d||String(u.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const k=(Array.isArray(u.lanes_data)?u.lanes_data:[]).find(y=>y&&y.nama&&String(y.nama).trim().toUpperCase()===p);if(k){const y=Number(u.event_number);return{eventNumber:y,sesi:u.sesi||"Sesi Pagi",heatNumber:u.heat_number,totalHeats:u.total_heats,lane:k.lane,pageNumber:e.get(y)||"-"}}}const s=t.find(u=>String(u.nomor_lomba||"").trim().toUpperCase()===r&&String(u.kelompok_umur||"").trim().toUpperCase()===d&&String(u.gender||"").trim().toUpperCase()===b);if(s){const u=Number(s.event_number);return{eventNumber:u,sesi:s.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:s.total_heats||"-",lane:"-",pageNumber:e.get(u)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function _e(t,e,n){var w;const a=i("simHandbookClubBadge"),c=i("simHandbookClubSelect"),o=i("simHandbookStatusInfo"),p=i("simHandbookArea"),r=!!((w=i("simHandbookHideSponsor"))!=null&&w.checked),d=new Map;t.forEach(g=>{const $=(g.klub_asal||"INDIVIDU").trim(),L=$.toUpperCase(),v=Ie($);if(!d.has(L)){const C=H.get($.toLowerCase())||H.get(v.toLowerCase())||g.logo_klub||g.club_logo||"";d.set(L,{key:L,name:$,logoUrl:C,rows:[]})}d.get(L).rows.push(g)});const b=Array.from(d.values()).sort((g,$)=>g.name.localeCompare($.name,"id"));if(a.textContent=`${b.length} Klub Terdaftar`,b.length===0){c.innerHTML='<option value="">Belum ada peserta terdaftar</option>',o.textContent="",p.innerHTML='<div class="a4-sheet text-center text-xs text-slate-400 font-bold py-10">Belum ada kontingen untuk ditampilkan pada Handbook Klub.</div>';return}(!R||!d.has(R))&&(R=[...b].sort(($,L)=>{const v=new Set($.rows.map(W)).size;return new Set(L.rows.map(W)).size-v||$.name.localeCompare(L.name,"id")})[0].key),c.innerHTML=b.map(g=>{const $=new Set(g.rows.map(W)).size;return`<option value="${l(g.key)}" ${g.key===R?"selected":""}>${l(g.name)} (${$} Atlet)</option>`}).join("");const s=d.get(R),u=st(e),m=ot(u,n),x=h.config||{},k=Re(h.start_date||h.event_date||"","Jadwal Event"),y=[x.nama_kolam,h.kota,h.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",_=new Map;let f=0;s.rows.forEach(g=>{const $=W(g);_.has($)||_.set($,{nama:g.nama_peserta||"ATLET",f1_id:g.f1_id||"-",ku:g.kelompok_umur||"-",gender:g.gender||"-",events:[]});const L=_.get($);(Array.isArray(g.nomor_lomba)?g.nomor_lomba:[]).forEach(C=>{const X=typeof C=="object"&&C!==null?C.gaya:C,ue=typeof C=="object"&&C!==null&&C.seed_time||"NT";if(!X)return;f+=1;const me=lt(u,m,g.nama_peserta,X,g.kelompok_umur,g.gender);L.events.push({nomor:X,seed_time:ue,...me})})});const S=Array.from(_.values()).sort((g,$)=>g.nama.localeCompare($.nama,"id"));S.forEach(g=>{g.events.sort(($,L)=>Number($.eventNumber||9999)-Number(L.eventNumber||9999))}),o.textContent=`Menampilkan Handbook ${s.name}: ${S.length} Atlet • ${f} Nomor Lomba.`;const j=s.logoUrl?`<img src="${l(s.logoUrl)}" alt="${l(s.name)}" onerror="this.style.display='none'" class="w-28 h-28 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"",M=(()=>{if(r||!n||n.length===0)return"";const g=n.filter(v=>v._tier==="main"),$=n.filter(v=>["platinum","gold","silver"].includes(v._tier)),L=n.filter(v=>v._tier==="bronze");return`
            <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                ${g.length>0?`
                    <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                        <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                        <div class="flex items-center justify-center gap-5 flex-wrap">
                            ${g.map(v=>`<img src="${l(v.logo_url)}" alt="${l(v.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${$.length>0?`
                    <div>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${$.map(v=>`<img src="${l(v.logo_url)}" alt="${l(v.sponsor_name)}" class="${v._tier==="platinum"?"h-9":v._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${L.length>0?`
                    <div class="pt-2 border-t border-slate-200">
                        <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${L.map(v=>`<img src="${l(v.logo_url)}" alt="${l(v.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
            </div>`})(),G=x.tm_data||{},O=String(G.tm_notes||"").split(`
`).map(g=>g.trim()).filter(Boolean),pe=O.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${O.map(g=>`<li>${l(g.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,oe=S.map((g,$)=>{const L=g.events.map(v=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${v.eventNumber!=="-"?`#${v.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${l(v.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${l(v.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${v.heatNumber!=="-"?`Seri ${v.heatNumber}/${v.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${v.lane!=="-"?`Lint. ${v.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${l(v.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${v.pageNumber!=="-"?`Hal. ${v.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="mb-4 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${$+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${l(g.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${l(g.ku)} • ${l(g.gender)} • ID: ${l(g.f1_id)}</span>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse min-w-[540px]">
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
                        <tbody>${L}</tbody>
                    </table>
                </div>
            </div>`}).join("");p.innerHTML=`
        <div class="a4-sheet hb-cover space-y-5">
            <div class="w-full flex justify-between items-center text-[10px] font-mono font-bold text-slate-400">
                <span>F1SWIMMING.COM</span>
                <span>OFFICIAL TEAM HANDBOOK</span>
            </div>

            <div class="space-y-5 my-auto">
                <div>
                    <span class="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-widest mb-3">
                        Dokumen Resmi Kontingen
                    </span>
                    <h2 class="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight leading-tight">
                        ${l(h.event_name||"KEJUARAAN RENANG")}
                    </h2>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${l(k)} &nbsp;|&nbsp; 📍 ${l(y)}</p>
                </div>

                <div class="py-5 px-6 sm:px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${j}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900 uppercase mt-0.5">${l(s.name)}</h3>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${S.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${f}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${M}

            <div class="w-full pt-4 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between gap-2 flex-wrap">
                <span>Berisi Hasil Technical Meeting &amp; Indeks Halaman Buku Acara</span>
                <span class="font-bold text-slate-600">Halaman 1</span>
            </div>
        </div>

        <div class="a4-sheet hb-page flex flex-col justify-between gap-5">
            <div class="space-y-4">
                <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                    <div>
                        <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Hasil Technical Meeting (TM)</h3>
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${l(h.event_name)} • Kontingen: ${l(s.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${l(G.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan &amp; Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${l(G.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <h4 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan &amp; Tata Tertib Perlombaan
                    </h4>
                    ${pe}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${l(s.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <div class="a4-sheet hb-page">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Daftar Atlet &amp; Indeks Buku Acara</h3>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${l(s.name)} (${S.length} Atlet • ${f} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${u.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${oe}
        </div>
    `}function Ne(t){return J.has(t)||J.set(t,Math.random()),J.get(t)}function Ee(t,e){return e.emas!==t.emas?e.emas-t.emas:e.perak!==t.perak?e.perak-t.perak:e.perunggu!==t.perunggu?e.perunggu-t.perunggu:F==="random"?Ne(t.key)-Ne(e.key):(e.athleteCount||0)!==(t.athleteCount||0)?(e.athleteCount||0)-(t.athleteCount||0):(e.entryCount||0)!==(t.entryCount||0)?(e.entryCount||0)-(t.entryCount||0):t.label.localeCompare(e.label,"id")}function He(t){let e=0;return t.map((n,a)=>{if(n.total===0)return{...n,displayRank:"-",isTied:!1};if(a===0)return e=1,{...n,displayRank:"1",isTied:!1};const c=t[a-1];return c.emas===n.emas&&c.perak===n.perak&&c.perunggu===n.perunggu?{...n,displayRank:`=${e}`,isTied:!0}:(e=a+1,{...n,displayRank:String(e),isTied:!1})})}function it(t,e){const n=new Map,a=new Map,c=new Set;e.forEach(r=>{const d=ve(r.klub_asal),b=String(r.nama_peserta||"Tanpa Nama").trim(),s=`${b.toLowerCase().replace(/\s+/g," ")}__${d.key}`,u=qe(r.nomor_lomba);c.add(s),n.has(d.key)||n.set(d.key,{key:d.key,label:d.label,isIndividuGroup:d.isIndividuGroup,athleteSet:new Set,athleteNames:new Set,athleteCount:0,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]});const m=n.get(d.key);m.athleteSet.add(s),m.athleteNames.add(b),m.athleteCount=m.athleteSet.size,m.entryCount+=u;const x=`${b.toLowerCase()}__${d.key}`;a.has(x)||a.set(x,{key:x,label:b,klubLabel:d.label,kelompokUmur:r.kelompok_umur||"",gender:r.gender||"",athleteCount:1,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]}),a.get(x).entryCount+=u}),t.forEach(r=>{const d=ve(r.klub_asal),b=String(r.nama_peserta||"Tanpa Nama").trim();n.has(d.key)||n.set(d.key,{key:d.key,label:d.label,isIndividuGroup:d.isIndividuGroup,athleteSet:new Set([`lb_${b.toLowerCase()}`]),athleteNames:new Set([b]),athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const s=n.get(d.key);r.peringkat===1?s.emas++:r.peringkat===2?s.perak++:r.peringkat===3&&s.perunggu++,s.total++,s.items.push(r);const u=`${b.toLowerCase()}__${d.key}`;a.has(u)||a.set(u,{key:u,label:b,klubLabel:d.label,kelompokUmur:r.kelompok_umur||"",gender:r.gender||"",athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const m=a.get(u);r.peringkat===1?m.emas++:r.peringkat===2?m.perak++:r.peringkat===3&&m.perunggu++,m.total++,m.items.push(r)}),Y=Array.from(n.values()),Z=Array.from(a.values()),i("medalStatTotalGold").textContent=t.filter(r=>r.peringkat===1).length,i("medalStatTotalSilver").textContent=t.filter(r=>r.peringkat===2).length,i("medalStatTotalBronze").textContent=t.filter(r=>r.peringkat===3).length,i("medalStatTotalKontingen").textContent=Y.length,i("medalStatTotalAtlet").textContent=Math.max(c.size,Z.length),i("medalCountKontingen").textContent=Y.length,i("medalCountIndividu").textContent=Z.length;const o=i("medalIdleNoticeBanner"),p=i("medalLiveStatusPill");t.length===0?(o.classList.remove("hidden"),p.textContent="⏳ Pre-Race / Idle Lineup",p.className="inline-flex items-center gap-1.5 bg-blue-500/25 text-blue-100 border border-blue-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider"):(o.classList.add("hidden"),p.textContent=`🟢 Live Standings • ${t.length} Medali`,p.className="inline-flex items-center gap-1.5 bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider")}function we(){var b;const t=(((b=i("medalSearchInput"))==null?void 0:b.value)||"").trim().toLowerCase();i("medalBtnSortToolbar").textContent=F==="random"?"🎲 Urut: Posisi Acak":"👥 Urut: Peserta Terbanyak",i("medalBtnToggleIdleSort").textContent=F==="random"?"👥 Urut Peserta Terbanyak":"🎲 Acak Posisi";const e=i("medalTbodyKontingen"),a=He([...Y].sort(Ee)).filter(s=>!t||s.label.toLowerCase().includes(t)||Array.from(s.athleteNames||[]).some(u=>u.toLowerCase().includes(t))?!0:s.items.some(u=>String(u.nama_peserta||"").toLowerCase().includes(t)||String(u.nomor_lomba||"").toLowerCase().includes(t)));a.length===0?e.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data kontingen yang terdaftar pada event ini.</td></tr>':e.innerHTML=a.map((s,u)=>{const m=`sim_detail_kontingen_${u}`,x=s.total>0,k=x&&(s.displayRank==="1"||s.displayRank==="=1");let y='<span class="font-black text-slate-400">-</span>';x&&(s.displayRank==="1"||s.displayRank==="=1"?y=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-xs shadow-xs">${s.displayRank}</span>`:s.displayRank==="2"||s.displayRank==="=2"?y=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-slate-200 text-slate-900 font-black text-xs">${s.displayRank}</span>`:s.displayRank==="3"||s.displayRank==="=3"?y=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-orange-200 text-orange-950 font-black text-xs">${s.displayRank}</span>`:y=`<span class="font-black text-slate-700">${s.displayRank}</span>`);let _="";if(s.items.length>0)_=s.items.sort((f,S)=>f.peringkat-S.peringkat).map(f=>`
                            <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 px-3 bg-white rounded-lg border border-slate-200/80 text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">${ge(f.peringkat)}</span>
                                    <span class="font-extrabold text-slate-800 uppercase">${l(f.nama_peserta)}</span>
                                    <span class="text-slate-500 font-semibold">• ${l(f.nomor_lomba)} (${l(f.kelompok_umur||"")} ${l(f.gender||"")})</span>
                                </div>
                                <span class="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">⏱️ ${l(f.catatan_waktu||"-")}</span>
                            </div>`).join("");else{const f=Array.from(s.athleteNames||[]).sort((S,j)=>S.localeCompare(j,"id"));_=`
                        <div class="bg-white rounded-lg border border-slate-200/80 p-3 text-xs">
                            <p class="font-bold text-slate-500 mb-1.5">🏊‍♂️ Daftar Atlet Terdaftar (${f.length} Atlet • ${s.entryCount} Nomor):</p>
                            <div class="flex flex-wrap gap-1.5">
                                ${f.map(S=>`<span class="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md uppercase text-[11px]">${l(S)}</span>`).join("")}
                            </div>
                        </div>`}return`
                    <tr class="hover:bg-blue-50/40 transition cursor-pointer ${k?"bg-amber-50/50":""}" onclick="document.getElementById('${m}').classList.toggle('hidden')">
                        <td class="py-3.5 px-3 text-center">${y}</td>
                        <td class="py-3.5 px-3">
                            <div class="flex items-center gap-2 min-w-0">
                                ${be(s.label,s.isIndividuGroup,"w-6 h-6 text-[10px]")}
                                <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span class="font-black text-slate-900 uppercase">${l(s.label)}</span>
                                    ${s.isIndividuGroup?'<span class="text-[9px] font-black bg-purple-100 text-purple-700 px-2 py-0.5 rounded uppercase">Individu</span>':""}
                                    <span class="text-[10px] text-blue-600 font-bold">▾</span>
                                </div>
                            </div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${s.athleteCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.emas>0?"text-amber-600":"text-slate-300"}">${s.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perak>0?"text-slate-700":"text-slate-300"}">${s.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perunggu>0?"text-orange-700":"text-slate-300"}">${s.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${x?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${s.total}</td>
                    </tr>
                    <tr id="${m}" class="hidden bg-slate-50">
                        <td colspan="7" class="p-3"><div class="space-y-1.5">${_}</div></td>
                    </tr>`}).join("");const c=i("medalTbodyIndividu"),p=He([...Z].sort(Ee)).filter(s=>t?s.label.toLowerCase().includes(t)||s.klubLabel.toLowerCase().includes(t)||s.items.some(u=>String(u.nomor_lomba||"").toLowerCase().includes(t)):!0);p.length===0?c.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data atlet terdaftar yang sesuai filter.</td></tr>':c.innerHTML=p.map(s=>{const u=s.total>0,m=u&&(s.displayRank==="1"||s.displayRank==="=1"),x=s.items.length>0?s.items.sort((k,y)=>k.peringkat-y.peringkat).map(k=>`<span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 border border-amber-200 text-slate-800 px-2 py-0.5 rounded-md mr-1 mt-1">${ge(k.peringkat)} ${l(k.nomor_lomba)} (${l(k.catatan_waktu||"-")})</span>`).join(""):`<span class="inline-block text-[10px] font-semibold text-slate-400 mt-0.5">${l([s.kelompokUmur,s.gender].filter(Boolean).join(" • ")||"Terdaftar")}</span>`;return`
                    <tr class="hover:bg-blue-50/40 transition ${m?"bg-amber-50/50":""}">
                        <td class="py-3.5 px-3 text-center font-black ${u?"text-amber-600":"text-slate-400"}">${s.displayRank}</td>
                        <td class="py-3.5 px-3">
                            <p class="font-black text-slate-900 uppercase">${l(s.label)}</p>
                            <div class="flex items-center gap-1.5 mt-0.5">
                                ${be(s.klubLabel,s.klubLabel==="Individu / Non-Klub","w-4 h-4 text-[8px]")}
                                <p class="text-[11px] font-bold text-slate-500 truncate">${l(s.klubLabel)}</p>
                            </div>
                            <div>${x}</div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${s.entryCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.emas>0?"text-amber-600":"text-slate-300"}">${s.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perak>0?"text-slate-700":"text-slate-300"}">${s.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${s.perunggu>0?"text-orange-700":"text-slate-300"}">${s.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${u?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${s.total}</td>
                    </tr>`}).join("");const r=i("medalPanelRincian"),d=z.filter(s=>t?String(s.nama_peserta||"").toLowerCase().includes(t)||String(s.klub_asal||"").toLowerCase().includes(t)||String(s.nomor_lomba||"").toLowerCase().includes(t):!0);if(d.length===0)r.innerHTML=`
            <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                <span class="text-4xl block mb-2">⏱️</span>
                <p class="text-slate-700 font-black text-sm">Belum Ada Nomor Lomba yang Selesai / Dipublish Wasit</p>
                <p class="text-xs text-slate-400 mt-1">Klik "🎲 Simulasi Podium &amp; Waktu Acak" di panel atas untuk melihat simulasi perolehan medali per nomor.</p>
            </div>`;else{const s=d.reduce((u,m)=>{const x=`${m.nomor_lomba} ${m.gender||""} ${m.kelompok_umur||""}`.trim();return u[x]||(u[x]=[]),u[x].push(m),u},{});r.innerHTML=Object.entries(s).map(([u,m])=>{m.sort((k,y)=>k.peringkat-y.peringkat);const x=m.map(k=>{const y=ve(k.klub_asal);return`
                            <div class="p-3.5 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="text-2xl shrink-0">${ge(k.peringkat)}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-800 text-xs md:text-sm uppercase truncate">${l(k.nama_peserta)}</p>
                                        <div class="flex items-center gap-1.5 mt-0.5">
                                            ${be(y.label,y.isIndividuGroup,"w-4 h-4 text-[8px]")}
                                            <p class="text-[11px] font-bold text-slate-500 truncate">${l(y.label)}</p>
                                        </div>
                                    </div>
                                </div>
                                <span class="font-mono text-xs font-black bg-sky-100 text-sky-800 px-2.5 py-1 rounded-lg shrink-0">⏱️ ${l(k.catatan_waktu||"-")}</span>
                            </div>`}).join("");return`
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="bg-slate-900 px-4 py-2.5 text-xs font-black text-amber-400 uppercase tracking-wide">
                            🏊‍♂️ ${l(u)}
                        </div>
                        <div class="divide-y divide-slate-100">${x}</div>
                    </div>`}).join("")}}function ce(t){Be=t;const e={kontingen:{btn:i("medalTabKontingen"),panel:i("medalPanelKontingen")},individu:{btn:i("medalTabIndividu"),panel:i("medalPanelIndividu")},rincian:{btn:i("medalTabRincian"),panel:i("medalPanelRincian")}};Object.entries(e).forEach(([n,a])=>{!a.btn||!a.panel||(n===t?(a.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-black bg-white text-blue-950 shadow-sm transition cursor-pointer",a.panel.classList.remove("hidden")):(a.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer",a.panel.classList.add("hidden")))})}function dt(t,e){i("medalEventName").textContent=h.event_name||"EVENT";const n=[h.kota,h.provinsi].filter(Boolean).join(", "),a=h.event_date?h.end_date&&h.end_date!==h.event_date?`${h.event_date} s/d ${h.end_date}`:h.event_date:h.start_date||"";i("medalEventMeta").textContent=[n,a].filter(Boolean).join(" • ")||"Klasemen Medali Resmi";const c=i("medalStickySponsorBar"),o=i("medalStickySponsorContent");e.length>0?(o.innerHTML=Ue(e),c.classList.remove("hidden")):(o.innerHTML="",c.classList.add("hidden")),it(z,t),ce(Be),we()}function ct(t,e){if(!e||e.length===0)return"";const n=String(t.gender||"").toUpperCase(),a=String(t.ku||"").toUpperCase();let c=e.filter(_=>{let f=!1,S=!1;return!_.target_gender||_.target_gender==="ALL"?f=!0:f=n.includes(String(_.target_gender).toUpperCase()),!_.target_umur||_.target_umur==="ALL"?S=!0:_.target_umur==="KIDS"?S=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(M=>a.includes(M)):_.target_umur==="ADULT"&&(S=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(M=>a.includes(M))),f&&S});c.length===0&&(c=e.filter(_=>(!_.target_gender||_.target_gender==="ALL")&&(!_.target_umur||_.target_umur==="ALL"))),c.length===0&&(c=e);const o=c.filter(_=>_._tier!=="bronze"),p=o.length>0?o:c,r=[];p.forEach(_=>{const f=_._tier==="main"?3:_._tier==="platinum"?2:1;for(let S=0;S<f;S++)r.push(_)});const d=parseInt(t.eventNumber,10)||1,b=Math.abs(d-1)%r.length,s=r[b],u=s.logo_url||"/images/logo.png",m=s.tagline||s.description||"",x=ae(s.link_url),k=x?`${s.sponsor_name} - Kunjungi Website`:s.sponsor_name,y=`
        <div class="flex-1 min-w-0 text-left">
            <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                ${l(s.sponsor_name)}
            </p>
            ${m?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${l(m)}</p>`:""}
            ${x?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
        </div>
        <div class="relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
             style="aspect-ratio: 16/9; width: 74px;">
            <img src="${l(u)}"
                 alt="${l(s.sponsor_name)}"
                 class="w-full h-full object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[8px] font-bold text-slate-500 text-center leading-tight uppercase">${l(s.sponsor_name)}</span>
        </div>`;return x?`<a href="${l(s.link_url)}" target="_blank" rel="noopener noreferrer" title="${l(k)}"
                   class="w-full cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${y}</a>`:`<div title="${l(k)}"
                 class="w-full flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${y}</div>`}function pt(t){const e=i("resultSelectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>'+t.map(a=>`<option value="${l(a.eventNumber)}">Event #${l(a.eventNumber)}: ${l(a.nomor)} - ${l(a.gender)} - ${l(a.ku)}</option>`).join(""),U==="ALL"||t.some(a=>String(a.eventNumber)===String(U))||(U="ALL"),e.value=U}function De(t,e){const n=i("resultContainer"),a=t.filter(o=>o.heats.length>0),c=U==="ALL"?a:a.filter(o=>String(o.eventNumber)===String(U));if(c.length===0){n.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}n.innerHTML=c.map(o=>{const p=ct(o,e),r=o.heats.map(d=>{const b=d.lanes.filter(u=>u.swimmer);let s=`
                        <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                            <div class="w-8 text-center">LN</div>
                            <div class="flex-1 pl-2">ATLET &amp; KLUB</div>
                            <div class="w-20 text-right pr-1">WAKTU</div>
                        </div>`;return b.length===0?s+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>':s+=b.map(({lane:u,swimmer:m})=>{const x=D.get(`${o.eventNumber}|${u}|${m.nama}`),k=x?x.timeStr:"NT",y=k!=="NT"&&k!=="DQ"?"text-emerald-600":k==="DQ"?"text-red-500":"text-slate-400";return`
                                    <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                                        <div class="w-8 flex justify-center shrink-0">
                                            <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${u}</div>
                                        </div>
                                        <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                                            <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${l(m.nama)}</p>
                                            <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${l(m.klub||"Individu")}</p>
                                        </div>
                                        <div class="w-20 shrink-0 text-right pr-1">
                                            <span class="font-mono text-xs font-black tracking-wider ${y}">${l(k)}</span>
                                        </div>
                                    </div>`}).join(""),`
                        <div class="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                            <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                            ${p}
                            <div class="pl-2 mb-2.5 flex items-center justify-between">
                                <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${d.heatNumber}</span>
                                <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${d.totalHeats} Seri</span>
                            </div>
                            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                                ${s}
                            </div>
                        </div>`}).join("");return`
                <section class="space-y-3">
                    <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${l(o.eventNumber)}</span>
                            <h3 class="text-sm md:text-base font-black uppercase leading-snug">${l(o.nomor)} - ${l(o.gender)}</h3>
                            <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${l(o.ku)}</p>
                        </div>
                        <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                            ${o.heats.length} Seri
                        </span>
                    </div>
                    <div class="space-y-3">${r}</div>
                </section>`}).join("")}function ut(t,e){i("resultHeaderEventName").textContent=h.event_name||"EVENT";const n=i("resultStickySponsorBar"),a=i("resultStickySponsorContent");e.length>0?(a.innerHTML=Ue(e),n.classList.remove("hidden")):(a.innerHTML="",n.classList.add("hidden"));const c=t.filter(o=>o.heats.length>0);pt(c),De(t,e)}function fe(t){V=t,document.querySelectorAll(".sim-view-tab").forEach(e=>{const n=e.getAttribute("data-sim-tab")===V;e.className=n?"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer":"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer"}),i("simPanelBook").classList.toggle("hidden",V!=="book"),i("simPanelHandbook").classList.toggle("hidden",V!=="handbook"),i("simPanelMedal").classList.toggle("hidden",V!=="medal"),i("simPanelResult").classList.toggle("hidden",V!=="result")}function mt(){i("simEventSelect").onchange=e=>{e.target.value&&ye(e.target.value)},i("simLanesSelect").onchange=e=>{K=parseInt(e.target.value,10)||8,P()},i("simRegScopeSelect").onchange=e=>{Le=e.target.value||"ALL",P()},i("btnSaveSimulation").onclick=nt,i("btnRefreshSavedSims").onclick=re,i("btnCopyPreviewUrl").onclick=()=>{const e=i("inpGeneratedPreviewUrl").value;e&&ke(e,"Link preview disalin!")},i("btnCopyPreviewWa").onclick=()=>{if(!(I!=null&&I.url))return;const n=`Halo tim${I.client_name?` ${I.client_name}`:""}, berikut link preview penempatan brand di platform F1Swimming (${I.title}):
${I.url}`;ke(n,"Pesan WhatsApp + link preview disalin!")},i("simHandbookClubSelect").onchange=e=>{R=e.target.value,_e(se(),ie,de)},i("simHandbookHideSponsor").onchange=()=>{_e(se(),ie,de)},i("medalTabKontingen").onclick=()=>ce("kontingen"),i("medalTabIndividu").onclick=()=>ce("individu"),i("medalTabRincian").onclick=()=>ce("rincian"),i("medalSearchInput").oninput=()=>we();const t=()=>{F==="participants"?(F="random",J.clear(),Y.forEach(e=>J.set(e.key,Math.random())),Z.forEach(e=>J.set(e.key,Math.random()))):F="participants",we()};i("medalBtnSortToolbar").onclick=t,i("medalBtnToggleIdleSort").onclick=t,i("medalNavToResult").onclick=()=>fe("result"),i("resultSelectEvent").onchange=e=>{U=e.target.value||"ALL",De(ie,de)},i("resultNavToMedal").onclick=()=>fe("medal"),i("btnToggleCustomBrandForm").onclick=()=>{i("customBrandFormBox").classList.toggle("hidden")},i("btnAddCustomBrand").onclick=()=>{var r;const e=i("inpCustomBrandName").value.trim(),n=i("inpCustomBrandTagline").value.trim(),a=Q(((r=i("inpCustomBrandTier"))==null?void 0:r.value)||"silver"),c=i("inpCustomBrandLogo").value.trim(),o=i("inpCustomBrandLink").value.trim();if(!e)return alert("Isi nama brand terlebih dahulu.");const p="SIM-"+Date.now().toString(36).toUpperCase();$e.unshift({id:p,sponsor_name:e,tagline:n||"Official Event Partner",_tier:a,logo_url:c||`https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(e)}`,link_url:ae(o)?o:"#",target_gender:"ALL",target_umur:"ALL"}),E.add(p),T[p]=a,i("inpCustomBrandName").value="",i("inpCustomBrandTagline").value="",i("inpCustomBrandLogo").value="",i("inpCustomBrandLink").value="",i("customBrandFormBox").classList.add("hidden"),ne(),P()},document.querySelectorAll(".sim-view-tab").forEach(e=>{e.onclick=()=>fe(e.getAttribute("data-sim-tab"))}),i("btnGenerateShadowMedals").onclick=()=>{const e=Ke();D.clear(),z=[],e.forEach(n=>{const a=[];n.heats.forEach(c=>{c.lanes.forEach(({lane:o,swimmer:p})=>{if(!p)return;const r=Math.floor(26e3+Math.random()*24e3),d=Math.floor(r/1e3),b=Math.floor(r%1e3/10).toString().padStart(2,"0"),s=`00:${String(d).padStart(2,"0")}.${b}`;D.set(`${n.eventNumber}|${o}|${p.nama}`,{ms:r,timeStr:s}),a.push({swimmer:p,ms:r,timeStr:s})})}),a.sort((c,o)=>c.ms-o.ms),a.slice(0,3).forEach((c,o)=>{z.push({peringkat:o+1,nama_peserta:c.swimmer.nama,klub_asal:c.swimmer.klub,nomor_lomba:n.nomor,kelompok_umur:n.ku,gender:n.gender,catatan_waktu:c.timeStr})})}),i("btnResetShadowMedals").classList.remove("hidden"),i("chkShareIncludeShadow")&&(i("chkShareIncludeShadow").checked=!0),P()},i("btnResetShadowMedals").onclick=()=>{D.clear(),z=[],i("btnResetShadowMedals").classList.add("hidden"),i("chkShareIncludeShadow")&&(i("chkShareIncludeShadow").checked=!1),P()}}et();
