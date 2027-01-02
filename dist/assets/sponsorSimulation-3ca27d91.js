import"./modulepreload-polyfill-3cfb730f.js";/* empty css              */import{s as N}from"./supabase-d7f51e06.js";import{c as Ge,r as et,n as Ve}from"./venue-placement-aff34a48.js";let Fe="",I=[],x=null,re=[],Te=[],oe=[],Ae=[],B=new Set,M={},j=new Map,A="book",K=8,Me="ALL",D=new Map,G=[],H="",Ee="kontingen",Q="participants",X=new Map,ne=[],ae=[],z="ALL",ue=[],se=[],pe=[],R=null,be=Ge();const tt=["main","platinum","gold","silver","bronze"],ve={all:0,main:1,platinum:2,gold:3,silver:4,bronze:5},je={all:"🌟 Semua Tier",main:"👑 Main",platinum:"💎 Platinum",gold:"🥇 Gold",silver:"🥈 Silver",bronze:"🥉 Bronze"},nt={book:"Buku",handbook:"Handbook",medal:"Medal",result:"Result",venue:"Venue"},i=t=>document.getElementById(t),d=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function ie(t){const e=String(t||"").trim();return/^https?:\/\//i.test(e)}function Y(t){const e=String(t||"").trim().toLowerCase();return Object.prototype.hasOwnProperty.call(ve,e)?e:"silver"}function ge(t){if(!Array.isArray(t))return[];const e=[];return t.forEach(n=>{n&&n._tier==="all"?tt.forEach(a=>e.push({...n,_tier:a,_isAllTier:!0})):n&&e.push(n)}),e}function qe(t){return String(t||"").trim().toUpperCase().replace(/\s+/g," ")}function Ne(t,e="Jadwal belum dikonfirmasi"){if(!t)return e;const n=new Date(t);return isNaN(n.getTime())?String(t):n.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}function at(t){if(!t)return"-";const e=new Date(t);return isNaN(e.getTime())?"-":e.toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}function We(t){return`${window.location.origin}/sponsor/preview.html?s=${encodeURIComponent(t)}`}function st(){var n;const t="abcdefghijkmnpqrstuvwxyz23456789";let e="";if((n=window.crypto)!=null&&n.getRandomValues){const a=new Uint8Array(12);window.crypto.getRandomValues(a);for(let l=0;l<a.length;l++)e+=t[a[l]%t.length];return e}for(let a=0;a<12;a++)e+=t[Math.floor(Math.random()*t.length)];return e}function E(t,e="info"){const n=i("savedShareFeedback");if(!n)return;const a=e==="error"?"rounded-lg px-3 py-2 text-[11px] font-bold bg-rose-500/20 border border-rose-400/40 text-rose-200":e==="success"?"rounded-lg px-3 py-2 text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/40 text-emerald-200":"rounded-lg px-3 py-2 text-[11px] font-bold bg-blue-500/20 border border-blue-400/40 text-blue-200";n.className=a,n.textContent=t}async function ye(t,e){var n;try{if((n=navigator.clipboard)!=null&&n.writeText)return await navigator.clipboard.writeText(t),E(e,"success"),!0}catch{}try{const a=document.createElement("textarea");return a.value=t,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.focus(),a.select(),document.execCommand("copy"),document.body.removeChild(a),E(e,"success"),!0}catch{return E("Gagal menyalin otomatis. Salin manual dari kolom URL.","error"),!1}}function W(t){const e=String(t.f1_id||"").trim().toUpperCase();if(e&&e!=="ESTAFET-VVIP")return`F1:${e}`;const n=String(t.nama_peserta||"").trim().toUpperCase(),a=String(t.klub_asal||"INDIVIDU").trim().toUpperCase(),l=String(t.kelompok_umur||"").trim().toUpperCase(),s=String(t.gender||"").trim().toUpperCase();return`GUEST:${n}|${a}|${l}|${s}`}function rt(t){if(Array.isArray(t))return Math.max(1,t.length);if(typeof t=="string"&&t.trim()){try{const e=JSON.parse(t);if(Array.isArray(e))return Math.max(1,e.length)}catch{}return 1}return 1}function ot(t){const e=String(t||"").replace(/[^a-zA-Z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean);return e.length===0?"🏊":e.length===1?e[0].slice(0,2).toUpperCase():(e[0][0]+e[1][0]).toUpperCase()}function it(t){const e=["bg-blue-100 text-blue-800 border-blue-200","bg-emerald-100 text-emerald-800 border-emerald-200","bg-amber-100 text-amber-900 border-amber-200","bg-indigo-100 text-indigo-800 border-indigo-200","bg-cyan-100 text-cyan-800 border-cyan-200","bg-rose-100 text-rose-800 border-rose-200"];let n=0;const a=String(t||"");for(let l=0;l<a.length;l++)n=n*31+a.charCodeAt(l)>>>0;return e[n%e.length]}function he(t,e=!1,n="w-6 h-6 text-[10px]"){const a=String(t||"").trim(),l=a.toLowerCase().replace(/\s+/g," "),s=e?"":j.get(a.toLowerCase())||j.get(l)||"",c=e?"👤":ot(a),p=e?"bg-purple-100 text-purple-700 border-purple-200":it(a),r=`<span class="w-full h-full flex items-center justify-center font-black leading-none ${p}">${d(c)}</span>`;return s?`<span class="inline-flex items-center justify-center ${n} rounded-full bg-white border border-slate-200 shadow-xs overflow-hidden shrink-0 select-none" title="${d(a)}">
            <img src="${d(s)}" alt="${d(a)}" class="w-full h-full object-contain p-0.5" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
            <span style="display:none" class="w-full h-full items-center justify-center font-black leading-none ${p}">${d(c)}</span>
        </span>`:`<span class="inline-flex items-center justify-center ${n} rounded-full border shadow-xs overflow-hidden shrink-0 select-none" title="${d(a)}">${r}</span>`}function _e(t){const e=String(t||"").trim();if(!e||e==="-"||e.toLowerCase()==="null"||e.toLowerCase()==="undefined")return{key:"__INDIVIDU__",label:"Individu / Non-Klub",isIndividuGroup:!0};const n=e.toLowerCase(),a=n==="individu"||n==="perorangan"||n==="non-klub"||n==="non klub";return{key:a?"__INDIVIDU__":n,label:a?"Individu / Non-Klub":e,isIndividuGroup:a}}function ke(t){return t===1?"🥇":t===2?"🥈":t===3?"🥉":`#${t}`}function Je(t){if(!Array.isArray(t)||t.length===0)return"";const e=ge(t),n=e.filter(r=>r._tier==="main"),a=e.filter(r=>r._tier!=="main"),l=r=>{const b=r.logo_url||"/images/logo.png",o=ie(r.link_url),u=o?`${r.sponsor_name} (Main Sponsor) - Kunjungi Website`:`${r.sponsor_name} (Main Sponsor)`,m=`
            <img src="${d(b)}"
                 alt="${d(r.sponsor_name)}"
                 class="h-7 sm:h-8 w-auto max-w-[84px] sm:max-w-[104px] object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-amber-900 uppercase whitespace-nowrap">${d(r.sponsor_name)}</span>
        `;return o?`<a href="${d(r.link_url)}" target="_blank" rel="noopener noreferrer" title="${d(u)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${m}</a>`:`<div title="${d(u)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border-2 border-amber-400 shadow-2xs flex items-center justify-center shrink-0">${m}</div>`},s=r=>{const b=r.logo_url||"/images/logo.png",o=ie(r.link_url),u=o?`${r.sponsor_name} - Kunjungi Website`:r.sponsor_name,m=r._tier==="platinum"?"border-cyan-400":r._tier==="gold"?"border-yellow-300":"border-slate-200/90",k=r._tier==="platinum"?"h-7 w-auto max-w-[92px]":r._tier==="gold"?"h-6 w-auto max-w-[82px]":"h-6 w-auto max-w-[74px]",v=`
            ${r._tier==="platinum"?'<span class="text-[7px] font-black bg-cyan-100 text-cyan-800 px-1 py-0.5 rounded uppercase">PLATINUM</span>':""}
            <img src="${d(b)}"
                 alt="${d(r.sponsor_name)}"
                 class="${k} object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[10px] font-black text-slate-600 uppercase whitespace-nowrap">${d(r.sponsor_name)}</span>
        `;return o?`<a href="${d(r.link_url)}" target="_blank" rel="noopener noreferrer" title="${d(u)}"
                       class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${m} flex items-center gap-1.5 justify-center shrink-0">${v}</a>`:`<div title="${d(u)}" class="sponsor-item bg-white px-2.5 py-1 rounded-lg border ${m} flex items-center gap-1.5 justify-center shrink-0">${v}</div>`};let c="";n.length>0&&(c=`
            <div class="bg-gradient-to-r from-amber-50 via-yellow-50/90 to-amber-50/70 py-1.5 flex items-center gap-1.5 sm:gap-2 z-10 ${a.length===0?"w-full justify-center px-4":"shrink-0 px-2.5 sm:px-3.5 border-r border-amber-300/90 shadow-[4px_0_12px_-4px_rgba(0,0,0,0.08)]"}">
                <span class="text-[8px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">👑 MAIN</span>
                <div class="flex items-center gap-1.5 sm:gap-2">
                    ${n.map(l).join("")}
                </div>
            </div>
        `);let p="";if(a.length>0){const r=Math.max(1,Math.ceil(8/a.length)),b=[];for(let m=0;m<r;m++)b.push(...a);const o=b.map(s).join("");p=`
            <div class="sponsor-marquee-viewport flex-1 min-w-0 overflow-hidden py-1.5 flex items-center">
                <div class="sponsor-marquee-track" style="animation-duration: ${Math.max(14,b.length*3.2)}s;">
                    <div class="sponsor-marquee-group">${o}</div>
                    <div class="sponsor-marquee-group" aria-hidden="true">${o}</div>
                </div>
            </div>
        `}return c+p}function lt(t,e){if(t===0)return[];const n=Math.ceil(t/e),a=Array(n).fill(e);let l=n*e-t;const s=Math.min(n,2);let c=0;for(;l>0;)a[c%s]--,l--,c++;return a}function dt(t){const e=[],n=Math.floor((t+1)/2);let a=!0,l=n,s=n+1;e.push(n);for(let c=1;c<t;c++)a&&s<=t?(e.push(s),s++):!a&&l-1>=1?(l--,e.push(l)):s<=t?(e.push(s),s++):(l--,e.push(l)),a=!a;return e}const ct=["radityaraja@gmail.com","fajar@f1swimming.com","jagorenangakademi@gmail.com","indra@f1swimming.com","donybaktiar.me@gmail.com"];function pt(t){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🛑</span>
            <h1 style="font-size:1.75rem;font-weight:900;text-transform:uppercase;margin-bottom:8px;">Akses Internal F1Swimming!</h1>
            <p style="color:#94a3b8;font-size:0.875rem;">Email (${d(t||"Guest")}) tidak memiliki izin akses Super Admin.</p>
        </div>`,setTimeout(()=>window.location.replace("/dashboard.html"),2500)}function ut(){document.body.innerHTML=`
        <div style="height:100vh;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#0f172a;color:#f87171;font-family:sans-serif;text-align:center;position:fixed;top:0;left:0;z-index:999999;">
            <span style="font-size:5rem;margin-bottom:16px;">🗿</span>
            <h1 style="font-size:2rem;font-weight:900;text-transform:uppercase;">Boss Pintunya lewat Super Admin 🤣</h1>
        </div>`,setTimeout(()=>window.location.replace("/admin.html"),2e3)}async function mt(){if(sessionStorage.getItem("aztec_key")!=="buka_sesame")return ut(),!1;const{data:{user:t},error:e}=await N.auth.getUser();return e||!t?(window.location.replace("/auth.html"),!1):ct.includes(String(t.email||"").toLowerCase())?(Fe=String(t.email||"").toLowerCase(),!0):(pt(t.email),!1)}async function bt(){if(!await mt())return;Lt();const[e,n,a]=await Promise.all([N.from("events").select("*").order("id",{ascending:!1}).limit(40),N.from("master_sponsors").select("*").order("created_at",{ascending:!1}),N.from("clubs").select("*")]);j.clear(),Array.isArray(a.data)&&a.data.forEach(s=>{const c=String(s.club_name||s.nama_klub||s.name||"").trim(),p=String(s.logo_url||s.logo||s.club_logo||s.image_url||s.avatar_url||"").trim();c&&p&&(j.set(c.toLowerCase(),p),j.set(c.toLowerCase().replace(/\s+/g," "),p))}),oe=Array.isArray(n.data)?n.data:[],le(),I=Array.isArray(e.data)?e.data:[];const l=i("simEventSelect");if(I.length===0){const s=e.error?"Error: "+e.error.message:"Tidak ada event ditemukan";l.innerHTML=`<option value="">${d(s)}</option>`}else{l.innerHTML='<option value="">-- Pilih Event yang Sedang Berjalan / Terdaftar --</option>'+I.map(c=>{const p=c.start_date||c.event_date||"";return`<option value="${d(c.id)}">${d(c.event_name)} ${p?`(${d(p)})`:""}</option>`}).join("");const s=new URLSearchParams(window.location.search).get("id");s&&I.some(c=>String(c.id)===String(s))?(l.value=s,await we(s)):I[0]&&(l.value=I[0].id,await we(I[0].id))}await ce()}async function we(t){var c,p,r;if(x=I.find(b=>String(b.id)===String(t)),!x)return;D.clear(),G=[],H="",z="ALL",be=Ge(),i("btnResetShadowMedals").classList.add("hidden"),i("chkShareIncludeShadow")&&(i("chkShareIncludeShadow").checked=!1),i("inpShareTitle")&&(i("inpShareTitle").value=x.event_name||"");const[e,n,a]=await Promise.all([N.from("event_registrations").select("*").eq("event_id",t),N.from("event_heats").select("sesi, event_number, nomor_lomba, kelompok_umur, gender").eq("event_id",t).order("event_number",{ascending:!0}),N.from("event_sponsors").select("*").eq("event_id",t).maybeSingle()]);re=Array.isArray(e.data)?e.data:[],Te=Array.isArray(n.data)?n.data:[],B.clear(),M={};const l={...((c=x==null?void 0:x.config)==null?void 0:c.sponsor_tiers)||{},...((p=a==null?void 0:a.data)==null?void 0:p.sponsor_tiers)||{}};Object.keys(l).forEach(b=>{M[String(b)]=Y(l[b])}),(((r=a==null?void 0:a.data)==null?void 0:r.sponsor_ids)||[]).forEach(b=>{const o=String(b);B.add(o),M[o]||(M[o]="silver")}),B.size===0&&oe.length>0&&oe.slice(0,2).forEach((b,o)=>{const u=String(b.id);B.add(u),M[u]||(M[u]=o===0?"main":"platinum")}),le(),U()}function He(){return[...Ae,...oe].filter(e=>B.has(String(e.id))).map(e=>({...e,_tier:Y(M[String(e.id)]||e._tier||"silver")})).sort((e,n)=>(ve[e._tier]??4)-(ve[n._tier]??4))}function le(){const t=i("simSponsorsChecklist"),e=[...Ae,...oe];if(e.length===0){t.innerHTML='<p class="text-xs text-slate-400 col-span-full">Belum ada master sponsor. Klik "+ Brand Custom" untuk menambahkan.</p>';return}t.innerHTML=e.map(n=>{const a=String(n.id),l=B.has(a),s=Y(M[a]||n._tier||"silver"),c=Object.keys(je).map(p=>`<option value="${p}" ${s===p?"selected":""}>${je[p]}</option>`).join("");return`<div class="flex items-center justify-between gap-2 p-2 rounded-xl border transition ${l?s==="all"?"bg-amber-50/90 border-amber-400":"bg-blue-50/70 border-blue-400":"bg-white border-slate-200 hover:bg-slate-100"}">
                <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                    <input type="checkbox" data-sim-sp-id="${d(a)}" ${l?"checked":""} class="rounded text-blue-600 shrink-0">
                    <img src="${d(n.logo_url)}" class="w-9 h-6 object-contain bg-white rounded border border-slate-100 p-0.5 shrink-0" onerror="this.style.display='none'">
                    <div class="min-w-0">
                        <p class="text-[11px] font-black text-slate-900 truncate">${d(n.sponsor_name)}</p>
                        <p class="text-[9px] text-slate-500 truncate">${d(n.tagline||"Official Partner")}</p>
                    </div>
                </label>
                <select data-sim-tier-id="${d(a)}" class="px-1.5 py-1 rounded-lg border border-slate-300 bg-white text-[10px] font-black text-slate-800 shrink-0 cursor-pointer">
                    ${c}
                </select>
            </div>`}).join(""),t.querySelectorAll("[data-sim-sp-id]").forEach(n=>{n.onchange=()=>{const a=n.getAttribute("data-sim-sp-id");n.checked?(B.add(a),M[a]||(M[a]="silver")):B.delete(a),le(),U()}}),t.querySelectorAll("[data-sim-tier-id]").forEach(n=>{n.onchange=()=>{const a=n.getAttribute("data-sim-tier-id");M[a]=Y(n.value),B.add(a),le(),U()}})}function de(){return Me==="LUNAS"?re.filter(t=>String(t.status_pembayaran||"").toLowerCase()==="lunas"):re}function gt(){var e,n,a,l,s;const t=[];return(e=i("chkShareTabBook"))!=null&&e.checked&&t.push("book"),(n=i("chkShareTabHandbook"))!=null&&n.checked&&t.push("handbook"),(a=i("chkShareTabMedal"))!=null&&a.checked&&t.push("medal"),(l=i("chkShareTabResult"))!=null&&l.checked&&t.push("result"),(s=i("chkShareTabVenue"))!=null&&s.checked&&t.push("venue"),t}function xt(t){var s,c,p;const e=de(),n=He(),a={};e.forEach(r=>{const b=String(r.klub_asal||"").trim();if(!b)return;const o=b.toLowerCase(),u=qe(b).toLowerCase(),m=j.get(o)||j.get(u)||"";m&&(a[o]=m,a[u]=m)});const l=x.config||{};return{version:1,saved_at:new Date().toISOString(),lanes_max:K,reg_scope:Me,handbook_default_club:H||"",event:{event_name:x.event_name||"EVENT TANPA NAMA",start_date:x.start_date||x.event_date||x.tanggal||"",event_date:x.event_date||"",end_date:x.end_date||"",kota:x.kota||"",provinsi:x.provinsi||"",config:{nama_kolam:l.nama_kolam||"",tm_data:{tm_date:((s=l.tm_data)==null?void 0:s.tm_date)||"",tm_warmup:((c=l.tm_data)==null?void 0:c.tm_warmup)||"",tm_notes:((p=l.tm_data)==null?void 0:p.tm_notes)||""}}},sponsors:n.map(r=>({id:String(r.id),sponsor_name:r.sponsor_name||"",tagline:r.tagline||r.description||"",_tier:Y(r._tier||"silver"),logo_url:r.logo_url||"",link_url:ie(r.link_url)?r.link_url:"",target_gender:r.target_gender||"ALL",target_umur:r.target_umur||"ALL"})),club_logos:a,registrations:e.map(r=>({f1_id:r.f1_id||"",nama_peserta:r.nama_peserta||"",klub_asal:r.klub_asal||"Individu",gender:r.gender||"",kelompok_umur:r.kelompok_umur||"",nomor_lomba:r.nomor_lomba||[],logo_klub:r.logo_klub||r.club_logo||""})),heats_order:Te.map(r=>({sesi:r.sesi||"Sesi Pagi",event_number:r.event_number,nomor_lomba:r.nomor_lomba,kelompok_umur:r.kelompok_umur,gender:r.gender})),shadow:t&&D.size>0?{enabled:!0,results:Object.fromEntries(D.entries()),medals:G}:{enabled:!1,results:{},medals:[]},venue:Ve(be)}}async function ft(){if(!x){E("Pilih event target simulasi terlebih dahulu.","error");return}if(He().length===0&&!confirm("Belum ada brand sponsor yang dicentang. Tetap simpan link preview tanpa sponsor?"))return;const e=gt();if(e.length===0){E("Minimal 1 tampilan preview (Buku / Handbook / Medal / Result / Venue) harus dicentang.","error");return}let n=i("selShareDefaultTab").value||"book";e.includes(n)||(n=e[0],i("selShareDefaultTab").value=n);const a=!!i("chkShareIncludeShadow").checked;if(a&&D.size===0){E('Klik "Simulasi Podium & Waktu Acak" dulu atau hapus centang "Sertakan Podium & Waktu Acak".',"error");return}const l=i("inpShareTitle").value.trim()||x.event_name||"Preview Sponsor F1Swimming",s=i("inpShareClient").value.trim(),c=parseInt(i("selShareExpiry").value,10)||0,p=c>0?new Date(Date.now()+c*864e5).toISOString():null,r=xt(a),b=st(),o=Math.max(1,Math.round(JSON.stringify(r).length/1024)),u=i("btnSaveSimulation");u.disabled=!0,u.textContent="⏳ Menyimpan...";const{data:m,error:k}=await N.from("sponsor_simulations").insert({share_token:b,event_id:String(x.id),title:l,client_name:s,default_tab:n,enabled_tabs:e,include_shadow:a,payload:r,is_active:!0,expires_at:p,created_by:Fe||null}).select("id, share_token, event_id, title, client_name, default_tab, enabled_tabs, include_shadow, is_active, expires_at, view_count, last_viewed_at, created_at").single();if(u.disabled=!1,u.textContent="💾 Simpan & Buat Link Preview",k){E("Gagal menyimpan simulasi: "+k.message,"error");return}const f=We(m.share_token);R={url:f,title:m.title,client_name:m.client_name||""},i("inpGeneratedPreviewUrl").value=f,i("btnOpenPreviewUrl").href=f,i("savedShareResultBox").classList.remove("hidden"),E(`✅ Link preview tersimpan (${o} KB snapshot). Siap dikirim ke calon client!`,"success"),await ce()}async function ce(){const t=i("savedSimulationsList"),e=i("savedSimulationsCount");if(!t)return;const{data:n,error:a}=await N.from("sponsor_simulations").select("id, share_token, event_id, title, client_name, default_tab, enabled_tabs, include_shadow, is_active, expires_at, view_count, last_viewed_at, created_at").order("created_at",{ascending:!1}).limit(20);if(a){t.innerHTML=`<p class="text-[11px] text-rose-300">Gagal memuat riwayat: ${d(a.message)}</p>`;return}if(pe=Array.isArray(n)?n:[],e&&(e.textContent=pe.length),pe.length===0){t.innerHTML='<p class="text-[11px] text-slate-500 italic">Belum ada link preview yang disimpan.</p>';return}const l=Date.now();t.innerHTML=pe.map(s=>{const c=We(s.share_token),p=s.expires_at?new Date(s.expires_at).getTime()<=l:!1,r=s.is_active?p?'<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-black uppercase">Expired</span>':'<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-black uppercase">Aktif</span>':'<span class="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 text-[9px] font-black uppercase">Nonaktif</span>',b=Array.isArray(s.enabled_tabs)?s.enabled_tabs.map(u=>nt[u]||u).join(", "):"-",o=s.expires_at?`s/d ${at(s.expires_at)}`:"Tanpa batas";return`<div class="bg-slate-800/80 border border-slate-700 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        ${r}
                        <span class="font-black text-white truncate">${d(s.title)}</span>
                        ${s.client_name?`<span class="text-amber-300 font-bold">• ${d(s.client_name)}</span>`:""}
                    </div>
                    <p class="text-[10px] text-slate-400 mt-0.5">
                        👁 ${Number(s.view_count||0)}x dilihat • Tab: ${d(b)} • ${d(o)}
                    </p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-copy-sim-url="${d(c)}" class="px-2 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-[10px] font-black cursor-pointer">📋 Salin</button>
                    <a href="${d(c)}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black">↗ Buka</a>
                    <button type="button" data-toggle-sim-id="${d(s.id)}" data-next-active="${s.is_active?"0":"1"}" class="px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-[10px] font-bold cursor-pointer">${s.is_active?"Matikan":"Aktifkan"}</button>
                    <button type="button" data-delete-sim-id="${d(s.id)}" data-sim-title="${d(s.title)}" class="px-2 py-1 rounded-lg bg-rose-600/80 hover:bg-rose-500 text-white text-[10px] font-bold cursor-pointer">🗑</button>
                </div>
            </div>`}).join(""),t.querySelectorAll("[data-copy-sim-url]").forEach(s=>{s.onclick=()=>ye(s.getAttribute("data-copy-sim-url"),"Link preview disalin ke clipboard!")}),t.querySelectorAll("[data-toggle-sim-id]").forEach(s=>{s.onclick=async()=>{const c=s.getAttribute("data-toggle-sim-id"),p=s.getAttribute("data-next-active")==="1",{error:r}=await N.from("sponsor_simulations").update({is_active:p}).eq("id",c);if(r)return E("Gagal mengubah status: "+r.message,"error");E(p?"Link diaktifkan kembali.":"Link dinonaktifkan.","info"),await ce()}}),t.querySelectorAll("[data-delete-sim-id]").forEach(s=>{s.onclick=async()=>{const c=s.getAttribute("data-delete-sim-id"),p=s.getAttribute("data-sim-title");if(!confirm(`Hapus permanen link preview "${p}"?`))return;const{error:r}=await N.from("sponsor_simulations").delete().eq("id",c);if(r)return E("Gagal menghapus link: "+r.message,"error");E("Link preview dihapus.","info"),await ce()}})}function Qe(){const t=de(),e=[];t.forEach(c=>{Array.isArray(c.nomor_lomba)&&c.nomor_lomba.forEach(p=>{const r=typeof p=="object"&&p!==null?p.gaya:p,b=typeof p=="object"&&p!==null&&p.seed_time||"NT";r&&e.push({id_pendaftaran:c.id,f1_id:c.f1_id,nama:c.nama_peserta,klub:c.klub_asal||"Individu",gender:c.gender,ku:c.kelompok_umur,nomor_lomba:r,seed_time:b,status_pembayaran:c.status_pembayaran})})});const n=[],a=new Set;Te.forEach(c=>{const p=`${c.nomor_lomba}|${c.kelompok_umur}|${c.gender}`;a.has(p)||(a.add(p),n.push({eventNumber:c.event_number,sesi:c.sesi||"Sesi Pagi",nomor:c.nomor_lomba,ku:c.kelompok_umur,gender:c.gender}))});let l=n.length>0?Math.max(...n.map(c=>Number(c.eventNumber||0)))+1:1;e.forEach(c=>{const p=`${c.nomor_lomba}|${c.ku}|${c.gender}`;a.has(p)||(a.add(p),n.push({eventNumber:l++,sesi:"Sesi Pagi",nomor:c.nomor_lomba,ku:c.ku,gender:c.gender}))});const s=dt(K);return n.map(c=>{const p=String(c.nomor||"").toLowerCase().includes("estafet"),r=e.filter(m=>m.nomor_lomba!==c.nomor||m.ku!==c.ku?!1:!!(m.gender===c.gender||m.gender==="Regu/Tim"&&p));r.sort((m,k)=>m.seed_time==="NT"&&k.seed_time==="NT"?m.nama.localeCompare(k.nama):m.seed_time==="NT"?-1:k.seed_time==="NT"?1:k.seed_time.localeCompare(m.seed_time));const b=lt(r.length,K),o=[];let u=0;return b.forEach((m,k)=>{const f=r.slice(u,u+m);u+=m,f.sort((g,_)=>g.seed_time==="NT"&&_.seed_time==="NT"?g.nama.localeCompare(_.nama):g.seed_time==="NT"?1:_.seed_time==="NT"?-1:g.seed_time.localeCompare(_.seed_time));const v={};for(let g=0;g<m;g++)v[s[g]]=f[g];const C=[];for(let g=1;g<=K;g++)C.push({lane:g,swimmer:v[g]||null});o.push({heatNumber:k+1,totalHeats:b.length,lanes:C})}),{...c,swimmersCount:r.length,heats:o}})}function ht(t){const e=[];return t.forEach(n=>{n.heats.forEach(a=>{e.push({event_number:n.eventNumber,sesi:n.sesi||"Sesi Pagi",nomor_lomba:n.nomor,kelompok_umur:n.ku,gender:n.gender,heat_number:a.heatNumber,total_heats:a.totalHeats,lanes_data:a.lanes.map(l=>l.swimmer?{lane:l.lane,nama:l.swimmer.nama,klub:l.swimmer.klub,seed_time:l.swimmer.seed_time,f1_id:l.swimmer.f1_id}:{lane:l.lane,nama:null})})})}),e}function U(){if(!x)return;const t=de(),e=new Set(re.filter(r=>String(r.status_pembayaran||"").toLowerCase()==="lunas").map(W)).size,n=new Set(re.map(W)).size,a=He(),l=Qe();ue=l,se=a,i("simStatsSummary").innerHTML=`
        <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Atlet Terdaftar</span>
            <strong class="text-sm text-amber-300">${n} Atlet</strong> <span class="text-[11px] text-slate-300">(${e} Lunas)</span>
        </div>
        <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Sponsor Disuntikkan</span>
            <strong class="text-sm text-emerald-300">${a.length} Brand</strong>
        </div>
    `;const s=x.config||{},c=[s.nama_kolam?`${s.nama_kolam}`:"",[x.kota,x.provinsi].filter(Boolean).join(", ")].filter(Boolean).join(" - ")||"Lokasi belum dikonfirmasi",p=Ne(x.start_date||x.event_date||x.tanggal);kt(l,a,p,c),$e(t,l,a),wt(t,a),Ct(l,a),Et(a)}function Ie(t,e,n,a){const l=e.length>0?`<div class="book-main-badge">
            <div class="flex flex-col items-start gap-0.5 shrink-0">
                <span class="text-[8px] font-black text-amber-700 uppercase tracking-wider">Presented By:</span>
                <span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-main">1 Main</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
                ${e.map(s=>`<img src="${d(s.logo_url)}" alt="${d(s.sponsor_name)}" onerror="this.style.display='none'">`).join("")}
            </div>
           </div>`:"";return`
        <div class="book-page-header">
            <div class="text-left flex-1 min-w-0">
                <h3 class="text-xs sm:text-base font-black uppercase text-black tracking-tight leading-snug break-words">${d(t)}</h3>
                <p class="text-[9px] font-bold text-slate-500 mt-0.5 uppercase">Buku Acara Resmi (Official Start List)</p>
            </div>
            <div class="book-page-header-right">
                ${l}
                <div class="text-right shrink-0">
                    <p class="text-[11px] sm:text-xs font-black text-slate-900 tracking-wide whitespace-nowrap">Halaman ${n} dari ${a}</p>
                    <p class="text-[8px] sm:text-[9px] font-mono font-bold text-slate-500 whitespace-nowrap">f1swimming.com • SCS</p>
                </div>
            </div>
        </div>
    `}function Se(t,e){return`
        <div class="flex items-center justify-center">
            <img src="${d(t.logo_url)}"
                 alt="${d(t.sponsor_name)}"
                 class="${e} transition-transform hover:scale-105"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="bg-white border border-slate-200 px-2.5 py-1 rounded text-[10px] font-black text-slate-600 uppercase">${d(t.sponsor_name)}</span>
        </div>`}function kt(t,e,n,a){const l=x.event_name||"EVENT TANPA NAMA";i("bookCoverTitle").textContent=l,i("bookCoverDate").textContent=n,i("bookCoverLocation").textContent=a,i("bookCoverLanes").textContent=`Dokumen Resmi Turnamen • ${K} Lintasan`;const s=ge(e),c=s.filter(h=>h._tier==="main"),p=s.filter(h=>["platinum","gold","silver"].includes(h._tier)),r=s.filter(h=>h._tier==="bronze"),b=i("bookCoverMainSponsor");c.length>0?(b.classList.remove("hidden"),b.innerHTML=`
            <div class="sponsor-main-banner">
                <span class="block text-[8px] font-black text-amber-800 uppercase tracking-widest mb-1.5">
                    👑 PRESENTED BY • MAIN SPONSOR
                </span>
                <div class="flex items-center justify-center gap-6 flex-wrap">
                    ${c.map(h=>Se(h,"")).join("")}
                </div>
                <div class="book-pinpoint-meta mt-2.5 pt-2 border-t border-amber-300/70 flex flex-wrap items-center justify-center gap-1.5 text-amber-900">
                    <span class="book-pinpoint-pill book-pinpoint-main"><span class="book-pinpoint-num">1</span> 👑 Main Sponsor</span>
                    <span class="text-[8.5px] font-extrabold">Cover Utama &bull; Header Tiap Halaman &bull; Strip Sesi &bull; Footer Akhir</span>
                </div>
            </div>`):b.classList.add("hidden");const o=i("bookCoverSponsors"),u=i("bookCoverSpecialLabel");p.length>0?(u.classList.remove("hidden"),o.innerHTML=Tt(p)):(u.classList.add("hidden"),o.innerHTML=c.length===0&&r.length===0?'<span class="text-xs italic text-slate-300 font-bold">Tanpa Dukungan Sponsor</span>':"");const m=i("bookCoverBronzeFooter");r.length>0?(m.classList.remove("hidden"),m.classList.add("flex"),m.innerHTML=`
            <div class="book-bronze-card">
                <div class="flex flex-wrap items-center justify-center gap-1.5">
                    <span class="book-pinpoint-meta book-pinpoint-pill book-pinpoint-bronze"><span class="book-pinpoint-num">5</span> 🥉 Bronze</span>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Supporting Partners</p>
                </div>
                <div class="sponsor-bronze-footer-logos flex items-center justify-center gap-4 flex-wrap">
                    ${r.map(h=>Se(h,"")).join("")}
                </div>
                <span class="book-pinpoint-meta book-tier-slot-note text-orange-800">22px &bull; Footer Cover &amp; Footer Akhir Buku</span>
            </div>`):(m.classList.add("hidden"),m.classList.remove("flex"));const k=i("bookHeatsContainer"),f=i("bookCoverPageNum"),v=t.filter(h=>h.heats.length>0);if(v.length===0){f&&(f.textContent="Halaman 1 dari 2"),k.innerHTML=`
            <div class="a4-sheet">
                ${Ie(l,c,2,2)}
                <p class="text-center text-xs text-slate-400 py-8 font-bold">Belum ada data peserta pada event ini.</p>
            </div>`;return}const C=248,g=[[]];let _=g[0],L=18;const V=(h,S)=>{_.length>0&&L+S>C&&(_=[],g.push(_),L=18),_.push(h),L+=S},T={};v.forEach(h=>{const S=h.sesi||"Sesi Pagi";T[S]||(T[S]=[]),T[S].push(h)});const Z=s.filter(h=>h._tier==="main"||h._tier==="platinum"),ee=Z.length>0,xe=ee?`<div class="bg-amber-50/80 border border-amber-200 px-2.5 sm:px-3 py-1.5 mb-3 rounded-b-md flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                <span class="text-[8px] font-black text-amber-900 uppercase tracking-wider">👑 Session Presented By:</span>
                <span class="book-pinpoint-meta text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/80 text-amber-800 border border-amber-300">Slot Sesi: Main + Platinum</span>
            </div>
            <div class="flex items-center gap-2 sm:gap-3 flex-wrap">
                ${Z.map(h=>{const S=h._tier==="main",$=S?'<span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-main">1 Main</span>':'<span class="book-pinpoint-meta book-pinpoint-mini book-pinpoint-platinum">2 Plat</span>',w=S?"h-6 sm:h-7 max-w-[96px] sm:max-w-[130px]":"h-4 max-w-[78px] sm:max-w-[110px]";return`<div class="flex flex-col items-center gap-0.5">
                            <img src="${d(h.logo_url)}" alt="${d(h.sponsor_name)}" class="${w} w-auto object-contain" onerror="this.style.display='none'">
                            ${$}
                        </div>`}).join("")}
            </div>
           </div>`:"";Object.keys(T).forEach(h=>{const S=`
            <div class="bg-slate-800 text-white p-2 text-center font-black uppercase tracking-widest text-xs sm:text-sm ${ee?"mb-0 rounded-t-md":"mb-3 rounded-md"}">
                --- ${d(h)} ---
            </div>${xe}`,$=ee?23:12,w=17+Math.max(K,3)*7.2;_.length>0&&L+$+w>C&&(_=[],g.push(_),L=18),_.push(S),L+=$,T[h].forEach(P=>{P.heats.forEach(te=>{const fe=te.lanes.map(({lane:Pe,swimmer:q})=>q?`<tr class="border-b border-slate-200 text-[10.5px] sm:text-xs text-slate-800">
                            <td class="py-1.5 px-1 sm:px-2 text-center font-bold">${Pe}</td>
                            <td class="py-1.5 px-1 sm:px-2 font-bold whitespace-nowrap" title="${d(String(q.nama).toUpperCase())}">${d(String(q.nama).toUpperCase())}</td>
                            <td class="py-1.5 px-1 sm:px-2 font-medium text-slate-600 whitespace-nowrap uppercase" title="${d(q.klub)}">${d(q.klub)}</td>
                            <td class="py-1.5 px-1 sm:px-2 text-center font-mono text-[10px] sm:text-xs text-slate-500 whitespace-nowrap">${d(q.seed_time||"NT")}</td>
                        </tr>`:`<tr class="border-b border-slate-200 text-[10.5px] sm:text-xs text-slate-300">
                                <td class="py-1.5 px-1 sm:px-2 text-center">${Pe}</td>
                                <td class="py-1.5 px-1 sm:px-2 italic whitespace-nowrap">--- Kosong ---</td>
                                <td class="py-1.5 px-1 sm:px-2"></td>
                                <td class="py-1.5 px-1 sm:px-2"></td>
                            </tr>`).join(""),Ye=17+Math.max(K,3)*7.2,Ze=`
                    <div class="book-heat-card mb-4">
                        <div class="book-heat-header">
                            <h4 class="font-extrabold text-[10.5px] sm:text-[11px] uppercase text-slate-900 leading-snug break-words min-w-0 flex-1">Event #${P.eventNumber}: ${d(P.nomor)} - ${d(P.gender)} - ${d(P.ku)}</h4>
                            <span class="book-heat-badge font-bold text-[9.5px] sm:text-[10px] text-slate-700 uppercase shrink-0">SERI/HEAT ${te.heatNumber} of ${te.totalHeats}</span>
                        </div>
                        <div class="w-full overflow-x-auto">
                            <table class="book-heat-table text-left">
                                <thead>
                                    <tr class="text-[8.5px] sm:text-[9px] text-slate-400 uppercase tracking-normal sm:tracking-wider border-b border-slate-200 bg-slate-50/50">
                                        <th class="book-col-lint py-1.5 px-1 sm:px-2 text-center font-bold">LINT</th>
                                        <th class="book-col-nama py-1.5 px-1 sm:px-2 font-bold">NAMA ATLET</th>
                                        <th class="book-col-klub py-1.5 px-1 sm:px-2 font-bold"><span class="book-label-short">KLUB</span><span class="book-label-full">KLUB / SEKOLAH</span></th>
                                        <th class="book-col-seed py-1.5 px-1 sm:px-2 text-center font-bold"><span class="book-label-short">SEED</span><span class="book-label-full">SEED TIME</span></th>
                                    </tr>
                                </thead>
                                <tbody>${fe}</tbody>
                            </table>
                        </div>
                    </div>`;V(Ze,Ye)})})});const F=Mt(s);F&&V(F.html,F.mm);const y=1+g.length;f&&(f.textContent=`Halaman 1 dari ${y}`),k.innerHTML=g.map((h,S)=>{const $=S+2;return`
                <div class="a4-sheet">
                    ${Ie(l,c,$,y)}
                    <div>${h.join("")}</div>
                </div>`}).join("")}function vt(t,e=[]){const n=new Map;if(!Array.isArray(t)||t.length===0)return n;const a=[...t].sort((u,m)=>{const k=Number(u.event_number||0)-Number(m.event_number||0);return k!==0?k:Number(u.heat_number||0)-Number(m.heat_number||0)}),l=248,c=Array.isArray(e)&&e.some(u=>u._tier==="all"||u._tier==="main"||u._tier==="platinum")?23:12;let p=2,r=18,b="",o=!1;return a.forEach(u=>{const m=u.sesi||"Sesi Pagi",k=Array.isArray(u.lanes_data)?u.lanes_data:[],v=17+Math.max(k.length,3)*7.2;m!==b&&(o&&r+c+v>l&&(p+=1,r=18,o=!1),r+=c,o=!0,b=m),o&&r+v>l?(p+=1,r=18+v):r+=v,o=!0;const C=Number(u.event_number);n.has(C)||n.set(C,p)}),n}function yt(t,e,n,a,l,s){const c=String(n||"").trim().toUpperCase(),p=String(a||"").trim().toUpperCase(),r=String(l||"").trim().toUpperCase(),b=String(s||"").trim().toUpperCase();for(const u of t){if(String(u.nomor_lomba||"").trim().toUpperCase()!==p||String(u.kelompok_umur||"").trim().toUpperCase()!==r||String(u.gender||"").trim().toUpperCase()!==b&&b!=="REGU/TIM")continue;const f=(Array.isArray(u.lanes_data)?u.lanes_data:[]).find(v=>v&&v.nama&&String(v.nama).trim().toUpperCase()===c);if(f){const v=Number(u.event_number);return{eventNumber:v,sesi:u.sesi||"Sesi Pagi",heatNumber:u.heat_number,totalHeats:u.total_heats,lane:f.lane,pageNumber:e.get(v)||"-"}}}const o=t.find(u=>String(u.nomor_lomba||"").trim().toUpperCase()===p&&String(u.kelompok_umur||"").trim().toUpperCase()===r&&String(u.gender||"").trim().toUpperCase()===b);if(o){const u=Number(o.event_number);return{eventNumber:u,sesi:o.sesi||"Sesi Pagi",heatNumber:"-",totalHeats:o.total_heats||"-",lane:"-",pageNumber:e.get(u)||"-"}}return{eventNumber:"-",sesi:"-",heatNumber:"-",totalHeats:"-",lane:"-",pageNumber:"-"}}function $e(t,e,n){var F;const a=i("simHandbookClubBadge"),l=i("simHandbookClubSelect"),s=i("simHandbookStatusInfo"),c=i("simHandbookArea"),p=!!((F=i("simHandbookHideSponsor"))!=null&&F.checked),r=new Map;t.forEach(y=>{const h=(y.klub_asal||"INDIVIDU").trim(),S=h.toUpperCase(),$=qe(h);if(!r.has(S)){const w=j.get(h.toLowerCase())||j.get($.toLowerCase())||y.logo_klub||y.club_logo||"";r.set(S,{key:S,name:h,logoUrl:w,rows:[]})}r.get(S).rows.push(y)});const b=Array.from(r.values()).sort((y,h)=>y.name.localeCompare(h.name,"id"));if(a.textContent=`${b.length} Klub Terdaftar`,b.length===0){l.innerHTML='<option value="">Belum ada peserta terdaftar</option>',s.textContent="",c.innerHTML='<div class="a4-sheet text-center text-xs text-slate-400 font-bold py-10">Belum ada kontingen untuk ditampilkan pada Handbook Klub.</div>';return}(!H||!r.has(H))&&(H=[...b].sort((h,S)=>{const $=new Set(h.rows.map(W)).size;return new Set(S.rows.map(W)).size-$||h.name.localeCompare(S.name,"id")})[0].key),l.innerHTML=b.map(y=>{const h=new Set(y.rows.map(W)).size;return`<option value="${d(y.key)}" ${y.key===H?"selected":""}>${d(y.name)} (${h} Atlet)</option>`}).join("");const o=r.get(H),u=ht(e),m=vt(u,n),k=x.config||{},f=Ne(x.start_date||x.event_date||"","Jadwal Event"),v=[k.nama_kolam,x.kota,x.provinsi].filter(Boolean).join(", ")||"Lokasi Kolam",C=new Map;let g=0;o.rows.forEach(y=>{const h=W(y);C.has(h)||C.set(h,{nama:y.nama_peserta||"ATLET",f1_id:y.f1_id||"-",ku:y.kelompok_umur||"-",gender:y.gender||"-",events:[]});const S=C.get(h);(Array.isArray(y.nomor_lomba)?y.nomor_lomba:[]).forEach(w=>{const P=typeof w=="object"&&w!==null?w.gaya:w,te=typeof w=="object"&&w!==null&&w.seed_time||"NT";if(!P)return;g+=1;const fe=yt(u,m,y.nama_peserta,P,y.kelompok_umur,y.gender);S.events.push({nomor:P,seed_time:te,...fe})})});const _=Array.from(C.values()).sort((y,h)=>y.nama.localeCompare(h.nama,"id"));_.forEach(y=>{y.events.sort((h,S)=>Number(h.eventNumber||9999)-Number(S.eventNumber||9999))}),s.textContent=`Menampilkan Handbook ${o.name}: ${_.length} Atlet • ${g} Nomor Lomba.`;const L=o.logoUrl?`<img src="${d(o.logoUrl)}" alt="${d(o.name)}" onerror="this.style.display='none'" class="w-28 h-28 object-contain mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">`:"",V=(()=>{if(p||!n||n.length===0)return"";const y=ge(n),h=y.filter(w=>w._tier==="main"),S=y.filter(w=>["platinum","gold","silver"].includes(w._tier)),$=y.filter(w=>w._tier==="bronze");return`
            <div class="w-full max-w-lg mx-auto space-y-2.5 pt-2">
                ${h.length>0?`
                    <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                        <span class="text-[8px] font-black text-amber-800 uppercase tracking-widest block mb-1.5">👑 Presented By • Main Sponsor</span>
                        <div class="flex items-center justify-center gap-5 flex-wrap">
                            ${h.map(w=>`<img src="${d(w.logo_url)}" alt="${d(w.sponsor_name)}" class="h-14 w-auto max-w-[160px] object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${S.length>0?`
                    <div>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Official Event Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${S.map(w=>`<img src="${d(w.logo_url)}" alt="${d(w.sponsor_name)}" class="${w._tier==="platinum"?"h-9":w._tier==="gold"?"h-7":"h-5"} w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
                ${$.length>0?`
                    <div class="pt-2 border-t border-slate-200">
                        <span class="text-[8px] font-black text-orange-700/80 uppercase tracking-widest block mb-1">🥉 Bronze &amp; Supporting Partners</span>
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${$.map(w=>`<img src="${d(w.logo_url)}" alt="${d(w.sponsor_name)}" class="h-5 w-auto object-contain" onerror="this.style.display='none'">`).join("")}
                        </div>
                    </div>`:""}
            </div>`})(),T=k.tm_data||{},Z=String(T.tm_notes||"").split(`
`).map(y=>y.trim()).filter(Boolean),ee=Z.length>0?`<ol class="list-decimal pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">${Z.map(y=>`<li>${d(y.replace(/^\d+[\.\)]\s*/,""))}</li>`).join("")}</ol>`:`<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p class="font-bold">Catatan Hasil Technical Meeting belum diisi oleh panitia.</p>
                <p class="mt-1 text-[11px]">Keputusan dan tata tertib perlombaan akan tampil di sini setelah diperbarui oleh panitia.</p>
               </div>`,xe=_.map((y,h)=>{const S=y.events.map($=>`
                    <tr class="border-b border-slate-200 text-[11px]">
                        <td class="py-1.5 px-2 font-mono font-black text-slate-900 text-center">${$.eventNumber!=="-"?`#${$.eventNumber}`:"-"}</td>
                        <td class="py-1.5 px-2 text-slate-600">${d($.sesi)}</td>
                        <td class="py-1.5 px-2 font-bold text-slate-900">${d($.nomor)}</td>
                        <td class="py-1.5 px-2 text-center font-bold">${$.heatNumber!=="-"?`Seri ${$.heatNumber}/${$.totalHeats}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-black text-blue-700">${$.lane!=="-"?`Lint. ${$.lane}`:"-"}</td>
                        <td class="py-1.5 px-2 text-center font-mono text-slate-500">${d($.seed_time)}</td>
                        <td class="py-1.5 px-2 text-center font-black bg-amber-50 text-amber-900">${$.pageNumber!=="-"?`Hal. ${$.pageNumber}`:"-"}</td>
                    </tr>`).join("");return`
            <div class="hb-athlete-card mb-4 border border-slate-300 rounded-xl overflow-hidden">
                <div class="bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[10px] font-mono font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">${h+1}</span>
                        <h4 class="text-xs font-black uppercase truncate">${d(y.nama)}</h4>
                    </div>
                    <span class="text-[10px] font-bold text-slate-300 shrink-0">${d(y.ku)} • ${d(y.gender)} • ID: ${d(y.f1_id)}</span>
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
                        <tbody>${S}</tbody>
                    </table>
                </div>
            </div>`}).join("");c.innerHTML=`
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
                        ${d(x.event_name||"KEJUARAAN RENANG")}
                    </h2>
                    <p class="text-xs font-bold text-slate-500 mt-2">📅 ${d(f)} &nbsp;|&nbsp; 📍 ${d(v)}</p>
                </div>

                <div class="py-5 px-6 sm:px-8 rounded-3xl bg-white border-2 border-slate-200 shadow-lg max-w-md mx-auto space-y-4">
                    ${L}
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontingen / Klub</p>
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900 uppercase mt-0.5">${d(o.name)}</h3>
                    </div>
                    <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-slate-900 block">${_.length}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Registered</span>
                        </div>
                        <div class="bg-slate-50 rounded-xl p-2.5">
                            <span class="text-lg font-black text-emerald-700 block">${g}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase">Nomor Lomba</span>
                        </div>
                    </div>
                </div>
            </div>

            ${V}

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
                        <p class="text-[10px] font-bold text-slate-500 uppercase">${d(x.event_name)} • Kontingen: ${d(o.name)}</p>
                    </div>
                    <span class="text-xs font-mono font-black text-slate-500">Hal. 2</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-black text-slate-400 uppercase block">Pelaksanaan TM</span>
                        <span class="font-bold text-slate-800">${d(T.tm_date||"Sesuai jadwal panitia")}</span>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <span class="text-[10px] font-black text-emerald-700 uppercase block">Pemanasan &amp; Mulai Lomba</span>
                        <span class="font-bold text-emerald-950">${d(T.tm_warmup||"Sesuai susunan sesi di Buku Acara")}</span>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <h4 class="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                        📋 Keputusan &amp; Tata Tertib Perlombaan
                    </h4>
                    ${ee}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
                <span>${d(o.name)} — Official Event Handbook</span>
                <span>Halaman 2</span>
            </div>
        </div>

        <div class="a4-sheet hb-page">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b-2 border-slate-900 pb-3 mb-5">
                <div>
                    <h3 class="text-sm sm:text-base font-black text-slate-900 uppercase">Daftar Atlet &amp; Indeks Buku Acara</h3>
                    <p class="text-[10px] font-bold text-slate-500 uppercase">Kontingen: ${d(o.name)} (${_.length} Atlet • ${g} Nomor)</p>
                </div>
                <span class="text-[10px] font-black bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                    ${u.length>0?"Start List Terkunci ✓":"Menunggu Kunci Start List"}
                </span>
            </div>

            ${xe}
        </div>
    `}function Re(t){return X.has(t)||X.set(t,Math.random()),X.get(t)}function Ue(t,e){return e.emas!==t.emas?e.emas-t.emas:e.perak!==t.perak?e.perak-t.perak:e.perunggu!==t.perunggu?e.perunggu-t.perunggu:Q==="random"?Re(t.key)-Re(e.key):(e.athleteCount||0)!==(t.athleteCount||0)?(e.athleteCount||0)-(t.athleteCount||0):(e.entryCount||0)!==(t.entryCount||0)?(e.entryCount||0)-(t.entryCount||0):t.label.localeCompare(e.label,"id")}function ze(t){let e=0;return t.map((n,a)=>{if(n.total===0)return{...n,displayRank:"-",isTied:!1};if(a===0)return e=1,{...n,displayRank:"1",isTied:!1};const l=t[a-1];return l.emas===n.emas&&l.perak===n.perak&&l.perunggu===n.perunggu?{...n,displayRank:`=${e}`,isTied:!0}:(e=a+1,{...n,displayRank:String(e),isTied:!1})})}function _t(t,e){const n=new Map,a=new Map,l=new Set;e.forEach(p=>{const r=_e(p.klub_asal),b=String(p.nama_peserta||"Tanpa Nama").trim(),o=`${b.toLowerCase().replace(/\s+/g," ")}__${r.key}`,u=rt(p.nomor_lomba);l.add(o),n.has(r.key)||n.set(r.key,{key:r.key,label:r.label,isIndividuGroup:r.isIndividuGroup,athleteSet:new Set,athleteNames:new Set,athleteCount:0,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]});const m=n.get(r.key);m.athleteSet.add(o),m.athleteNames.add(b),m.athleteCount=m.athleteSet.size,m.entryCount+=u;const k=`${b.toLowerCase()}__${r.key}`;a.has(k)||a.set(k,{key:k,label:b,klubLabel:r.label,kelompokUmur:p.kelompok_umur||"",gender:p.gender||"",athleteCount:1,entryCount:0,emas:0,perak:0,perunggu:0,total:0,items:[]}),a.get(k).entryCount+=u}),t.forEach(p=>{const r=_e(p.klub_asal),b=String(p.nama_peserta||"Tanpa Nama").trim();n.has(r.key)||n.set(r.key,{key:r.key,label:r.label,isIndividuGroup:r.isIndividuGroup,athleteSet:new Set([`lb_${b.toLowerCase()}`]),athleteNames:new Set([b]),athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const o=n.get(r.key);p.peringkat===1?o.emas++:p.peringkat===2?o.perak++:p.peringkat===3&&o.perunggu++,o.total++,o.items.push(p);const u=`${b.toLowerCase()}__${r.key}`;a.has(u)||a.set(u,{key:u,label:b,klubLabel:r.label,kelompokUmur:p.kelompok_umur||"",gender:p.gender||"",athleteCount:1,entryCount:1,emas:0,perak:0,perunggu:0,total:0,items:[]});const m=a.get(u);p.peringkat===1?m.emas++:p.peringkat===2?m.perak++:p.peringkat===3&&m.perunggu++,m.total++,m.items.push(p)}),ne=Array.from(n.values()),ae=Array.from(a.values()),i("medalStatTotalGold").textContent=t.filter(p=>p.peringkat===1).length,i("medalStatTotalSilver").textContent=t.filter(p=>p.peringkat===2).length,i("medalStatTotalBronze").textContent=t.filter(p=>p.peringkat===3).length,i("medalStatTotalKontingen").textContent=ne.length,i("medalStatTotalAtlet").textContent=Math.max(l.size,ae.length),i("medalCountKontingen").textContent=ne.length,i("medalCountIndividu").textContent=ae.length;const s=i("medalIdleNoticeBanner"),c=i("medalLiveStatusPill");t.length===0?(s.classList.remove("hidden"),c.textContent="⏳ Pre-Race / Idle Lineup",c.className="inline-flex items-center gap-1.5 bg-blue-500/25 text-blue-100 border border-blue-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider"):(s.classList.add("hidden"),c.textContent=`🟢 Live Standings • ${t.length} Medali`,c.className="inline-flex items-center gap-1.5 bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider")}function Ce(){var b;const t=(((b=i("medalSearchInput"))==null?void 0:b.value)||"").trim().toLowerCase();i("medalBtnSortToolbar").textContent=Q==="random"?"🎲 Urut: Posisi Acak":"👥 Urut: Peserta Terbanyak",i("medalBtnToggleIdleSort").textContent=Q==="random"?"👥 Urut Peserta Terbanyak":"🎲 Acak Posisi";const e=i("medalTbodyKontingen"),a=ze([...ne].sort(Ue)).filter(o=>!t||o.label.toLowerCase().includes(t)||Array.from(o.athleteNames||[]).some(u=>u.toLowerCase().includes(t))?!0:o.items.some(u=>String(u.nama_peserta||"").toLowerCase().includes(t)||String(u.nomor_lomba||"").toLowerCase().includes(t)));a.length===0?e.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data kontingen yang terdaftar pada event ini.</td></tr>':e.innerHTML=a.map((o,u)=>{const m=`sim_detail_kontingen_${u}`,k=o.total>0,f=k&&(o.displayRank==="1"||o.displayRank==="=1");let v='<span class="font-black text-slate-400">-</span>';k&&(o.displayRank==="1"||o.displayRank==="=1"?v=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-xs shadow-xs">${o.displayRank}</span>`:o.displayRank==="2"||o.displayRank==="=2"?v=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-slate-200 text-slate-900 font-black text-xs">${o.displayRank}</span>`:o.displayRank==="3"||o.displayRank==="=3"?v=`<span class="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-orange-200 text-orange-950 font-black text-xs">${o.displayRank}</span>`:v=`<span class="font-black text-slate-700">${o.displayRank}</span>`);let C="";if(o.items.length>0)C=o.items.sort((g,_)=>g.peringkat-_.peringkat).map(g=>`
                            <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 px-3 bg-white rounded-lg border border-slate-200/80 text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="text-base">${ke(g.peringkat)}</span>
                                    <span class="font-extrabold text-slate-800 uppercase">${d(g.nama_peserta)}</span>
                                    <span class="text-slate-500 font-semibold">• ${d(g.nomor_lomba)} (${d(g.kelompok_umur||"")} ${d(g.gender||"")})</span>
                                </div>
                                <span class="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">⏱️ ${d(g.catatan_waktu||"-")}</span>
                            </div>`).join("");else{const g=Array.from(o.athleteNames||[]).sort((_,L)=>_.localeCompare(L,"id"));C=`
                        <div class="bg-white rounded-lg border border-slate-200/80 p-3 text-xs">
                            <p class="font-bold text-slate-500 mb-1.5">🏊‍♂️ Daftar Atlet Terdaftar (${g.length} Atlet • ${o.entryCount} Nomor):</p>
                            <div class="flex flex-wrap gap-1.5">
                                ${g.map(_=>`<span class="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md uppercase text-[11px]">${d(_)}</span>`).join("")}
                            </div>
                        </div>`}return`
                    <tr class="hover:bg-blue-50/40 transition cursor-pointer ${f?"bg-amber-50/50":""}" onclick="document.getElementById('${m}').classList.toggle('hidden')">
                        <td class="py-3.5 px-3 text-center">${v}</td>
                        <td class="py-3.5 px-3">
                            <div class="flex items-center gap-2 min-w-0">
                                ${he(o.label,o.isIndividuGroup,"w-6 h-6 text-[10px]")}
                                <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span class="font-black text-slate-900 uppercase">${d(o.label)}</span>
                                    ${o.isIndividuGroup?'<span class="text-[9px] font-black bg-purple-100 text-purple-700 px-2 py-0.5 rounded uppercase">Individu</span>':""}
                                    <span class="text-[10px] text-blue-600 font-bold">▾</span>
                                </div>
                            </div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${o.athleteCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${o.emas>0?"text-amber-600":"text-slate-300"}">${o.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${o.perak>0?"text-slate-700":"text-slate-300"}">${o.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${o.perunggu>0?"text-orange-700":"text-slate-300"}">${o.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${k?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${o.total}</td>
                    </tr>
                    <tr id="${m}" class="hidden bg-slate-50">
                        <td colspan="7" class="p-3"><div class="space-y-1.5">${C}</div></td>
                    </tr>`}).join("");const l=i("medalTbodyIndividu"),c=ze([...ae].sort(Ue)).filter(o=>t?o.label.toLowerCase().includes(t)||o.klubLabel.toLowerCase().includes(t)||o.items.some(u=>String(u.nomor_lomba||"").toLowerCase().includes(t)):!0);c.length===0?l.innerHTML='<tr><td colspan="7" class="py-10 px-4 text-center text-slate-400 font-bold">Belum ada data atlet terdaftar yang sesuai filter.</td></tr>':l.innerHTML=c.map(o=>{const u=o.total>0,m=u&&(o.displayRank==="1"||o.displayRank==="=1"),k=o.items.length>0?o.items.sort((f,v)=>f.peringkat-v.peringkat).map(f=>`<span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 border border-amber-200 text-slate-800 px-2 py-0.5 rounded-md mr-1 mt-1">${ke(f.peringkat)} ${d(f.nomor_lomba)} (${d(f.catatan_waktu||"-")})</span>`).join(""):`<span class="inline-block text-[10px] font-semibold text-slate-400 mt-0.5">${d([o.kelompokUmur,o.gender].filter(Boolean).join(" • ")||"Terdaftar")}</span>`;return`
                    <tr class="hover:bg-blue-50/40 transition ${m?"bg-amber-50/50":""}">
                        <td class="py-3.5 px-3 text-center font-black ${u?"text-amber-600":"text-slate-400"}">${o.displayRank}</td>
                        <td class="py-3.5 px-3">
                            <p class="font-black text-slate-900 uppercase">${d(o.label)}</p>
                            <div class="flex items-center gap-1.5 mt-0.5">
                                ${he(o.klubLabel,o.klubLabel==="Individu / Non-Klub","w-4 h-4 text-[8px]")}
                                <p class="text-[11px] font-bold text-slate-500 truncate">${d(o.klubLabel)}</p>
                            </div>
                            <div>${k}</div>
                        </td>
                        <td class="py-3.5 px-2 text-center font-bold text-slate-500">${o.entryCount}</td>
                        <td class="py-3.5 px-2 text-center font-black ${o.emas>0?"text-amber-600":"text-slate-300"}">${o.emas}</td>
                        <td class="py-3.5 px-2 text-center font-black ${o.perak>0?"text-slate-700":"text-slate-300"}">${o.perak}</td>
                        <td class="py-3.5 px-2 text-center font-black ${o.perunggu>0?"text-orange-700":"text-slate-300"}">${o.perunggu}</td>
                        <td class="py-3.5 px-3 text-center font-black ${u?"text-blue-950 bg-slate-100/80":"text-slate-400 bg-slate-50"}">${o.total}</td>
                    </tr>`}).join("");const p=i("medalPanelRincian"),r=G.filter(o=>t?String(o.nama_peserta||"").toLowerCase().includes(t)||String(o.klub_asal||"").toLowerCase().includes(t)||String(o.nomor_lomba||"").toLowerCase().includes(t):!0);if(r.length===0)p.innerHTML=`
            <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                <span class="text-4xl block mb-2">⏱️</span>
                <p class="text-slate-700 font-black text-sm">Belum Ada Nomor Lomba yang Selesai / Dipublish Wasit</p>
                <p class="text-xs text-slate-400 mt-1">Klik "🎲 Simulasi Podium &amp; Waktu Acak" di panel atas untuk melihat simulasi perolehan medali per nomor.</p>
            </div>`;else{const o=r.reduce((u,m)=>{const k=`${m.nomor_lomba} ${m.gender||""} ${m.kelompok_umur||""}`.trim();return u[k]||(u[k]=[]),u[k].push(m),u},{});p.innerHTML=Object.entries(o).map(([u,m])=>{m.sort((f,v)=>f.peringkat-v.peringkat);const k=m.map(f=>{const v=_e(f.klub_asal);return`
                            <div class="p-3.5 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="text-2xl shrink-0">${ke(f.peringkat)}</span>
                                    <div class="min-w-0">
                                        <p class="font-black text-slate-800 text-xs md:text-sm uppercase truncate">${d(f.nama_peserta)}</p>
                                        <div class="flex items-center gap-1.5 mt-0.5">
                                            ${he(v.label,v.isIndividuGroup,"w-4 h-4 text-[8px]")}
                                            <p class="text-[11px] font-bold text-slate-500 truncate">${d(v.label)}</p>
                                        </div>
                                    </div>
                                </div>
                                <span class="font-mono text-xs font-black bg-sky-100 text-sky-800 px-2.5 py-1 rounded-lg shrink-0">⏱️ ${d(f.catatan_waktu||"-")}</span>
                            </div>`}).join("");return`
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="bg-slate-900 px-4 py-2.5 text-xs font-black text-amber-400 uppercase tracking-wide">
                            🏊‍♂️ ${d(u)}
                        </div>
                        <div class="divide-y divide-slate-100">${k}</div>
                    </div>`}).join("")}}function me(t){Ee=t;const e=i("medalPrintSubTabLabel");if(e){const a={kontingen:"Klasemen Medali — Kontingen",individu:"Klasemen Medali — Individu",rincian:"Rincian Medali per Nomor Lomba"};e.textContent=a[t]||"Klasemen Medali"}const n={kontingen:{btn:i("medalTabKontingen"),panel:i("medalPanelKontingen")},individu:{btn:i("medalTabIndividu"),panel:i("medalPanelIndividu")},rincian:{btn:i("medalTabRincian"),panel:i("medalPanelRincian")}};Object.entries(n).forEach(([a,l])=>{!l.btn||!l.panel||(a===t?(l.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-black bg-white text-blue-950 shadow-sm transition cursor-pointer",l.panel.classList.remove("hidden")):(l.btn.className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer",l.panel.classList.add("hidden")))})}function wt(t,e){i("medalEventName").textContent=x.event_name||"EVENT";const n=[x.kota,x.provinsi].filter(Boolean).join(", "),a=x.event_date?x.end_date&&x.end_date!==x.event_date?`${x.event_date} s/d ${x.end_date}`:x.event_date:x.start_date||"";i("medalEventMeta").textContent=[n,a].filter(Boolean).join(" • ")||"Klasemen Medali Resmi";const l=i("medalStickySponsorBar"),s=i("medalStickySponsorContent");e.length>0?(s.innerHTML=Je(e),l.classList.remove("hidden")):(s.innerHTML="",l.classList.add("hidden")),_t(G,t),me(Ee),Ce()}function St(t,e){if(!e||e.length===0)return"";const n=ge(e),a=String(t.gender||"").toUpperCase(),l=String(t.ku||"").toUpperCase();let s=n.filter(g=>{let _=!1,L=!1;return!g.target_gender||g.target_gender==="ALL"?_=!0:_=a.includes(String(g.target_gender).toUpperCase()),!g.target_umur||g.target_umur==="ALL"?L=!0:g.target_umur==="KIDS"?L=["PEMULA","TAHUN","THN","SD","TK","GRUP","GROUP","KIDS","UMUR","YOUTH"].some(T=>l.includes(T)):g.target_umur==="ADULT"&&(L=["OPEN","SENIOR","DEWASA","MAHASISWA","MASTER","BEBAS"].some(T=>l.includes(T))),_&&L});s.length===0&&(s=n.filter(g=>(!g.target_gender||g.target_gender==="ALL")&&(!g.target_umur||g.target_umur==="ALL"))),s.length===0&&(s=n);const c=s.filter(g=>g._tier!=="bronze"),p=c.length>0?c:s,r=[];p.forEach(g=>{const _=g._tier==="main"?3:g._tier==="platinum"?2:1;for(let L=0;L<_;L++)r.push(g)});const b=parseInt(t.eventNumber,10)||1,o=Math.abs(b-1)%r.length,u=r[o],m=u.logo_url||"/images/logo.png",k=u.tagline||u.description||"",f=ie(u.link_url),v=f?`${u.sponsor_name} - Kunjungi Website`:u.sponsor_name,C=`
        <div class="flex-1 min-w-0 text-left">
            <p class="text-xs md:text-sm font-extrabold text-slate-800 group-hover:text-blue-800 leading-snug break-words transition-colors">
                ${d(u.sponsor_name)}
            </p>
            ${k?`<p class="text-[11px] font-medium text-slate-600 leading-relaxed break-words mt-1">${d(k)}</p>`:""}
            ${f?'<span class="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full mt-1.5">Kunjungi ↗</span>':""}
        </div>
        <div class="relative bg-white p-1.5 rounded-lg border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
             style="aspect-ratio: 16/9; width: 74px;">
            <img src="${d(m)}"
                 alt="${d(u.sponsor_name)}"
                 class="w-full h-full object-contain pointer-events-none"
                 loading="lazy"
                 onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none" class="text-[8px] font-bold text-slate-500 text-center leading-tight uppercase">${d(u.sponsor_name)}</span>
        </div>`;return f?`<a href="${d(u.link_url)}" target="_blank" rel="noopener noreferrer" title="${d(v)}"
                   class="w-full cursor-pointer flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 hover:from-blue-50/70 hover:to-blue-50/40 transition-colors border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${C}</a>`:`<div title="${d(v)}"
                 class="w-full flex items-start justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30 border-b border-slate-200/80 px-4 py-3 -mx-3 -mt-3 md:-mx-4 md:-mt-4 mb-3 rounded-t-xl group">${C}</div>`}function $t(t){const e=i("resultSelectEvent");if(!e)return;e.innerHTML='<option value="ALL">-- Semua Nomor Lomba --</option>'+t.map(a=>`<option value="${d(a.eventNumber)}">Event #${d(a.eventNumber)}: ${d(a.nomor)} - ${d(a.gender)} - ${d(a.ku)}</option>`).join(""),z==="ALL"||t.some(a=>String(a.eventNumber)===String(z))||(z="ALL"),e.value=z,Be()}function Be(){const t=i("resultSelectEvent"),e=i("resultPrintFilterLabel");if(!e||!t)return;const n=t.options[t.selectedIndex],a=n?n.textContent.replace(/^--\s*|\s*--$/g,""):"Semua Nomor Lomba";e.textContent="Filter: "+a}function Xe(t,e){const n=i("resultContainer"),a=t.filter(s=>s.heats.length>0),l=z==="ALL"?a:a.filter(s=>String(s.eventNumber)===String(z));if(l.length===0){n.innerHTML=`
            <div class="text-center py-10 bg-white rounded-2xl border border-slate-200">
                <div class="text-3xl mb-2">🏊‍♂️</div>
                <h3 class="text-sm font-bold text-slate-600">Belum ada data Seri/Heat untuk nomor lomba ini.</h3>
            </div>`;return}n.innerHTML=l.map(s=>{const c=St(s,e),p=s.heats.map(r=>{const b=r.lanes.filter(u=>u.swimmer);let o=`
                        <div class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2 px-1">
                            <div class="w-8 text-center">LN</div>
                            <div class="flex-1 pl-2">ATLET &amp; KLUB</div>
                            <div class="w-20 text-right pr-1">WAKTU</div>
                        </div>`;return b.length===0?o+='<p class="text-[10px] text-slate-400 italic text-center py-3">Tidak ada data atlet di Seri/Heat ini.</p>':o+=b.map(({lane:u,swimmer:m})=>{const k=D.get(`${s.eventNumber}|${u}|${m.nama}`),f=k?k.timeStr:"NT",v=f!=="NT"&&f!=="DQ"?"text-emerald-600":f==="DQ"?"text-red-500":"text-slate-400";return`
                                    <div class="flex items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1">
                                        <div class="w-8 flex justify-center shrink-0">
                                            <div class="w-5 h-5 rounded bg-slate-200 text-slate-600 text-[10px] font-black flex items-center justify-center">${u}</div>
                                        </div>
                                        <div class="flex-1 pl-2 flex flex-col sm:flex-row sm:items-center min-w-0">
                                            <p class="text-xs font-black text-slate-800 uppercase truncate mr-2">${d(m.nama)}</p>
                                            <p class="text-[9px] font-bold text-slate-400 uppercase truncate sm:border-l sm:border-slate-300 sm:pl-2 mt-0.5 sm:mt-0">${d(m.klub||"Individu")}</p>
                                        </div>
                                        <div class="w-20 shrink-0 text-right pr-1">
                                            <span class="font-mono text-xs font-black tracking-wider ${v}">${d(f)}</span>
                                        </div>
                                    </div>`}).join(""),`
                        <div class="result-heat-card bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                            <div class="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-10"></div>
                            ${c}
                            <div class="pl-2 mb-2.5 flex items-center justify-between">
                                <span class="text-[11px] font-black text-slate-800 uppercase tracking-wider">SERI / HEAT ${r.heatNumber}</span>
                                <span class="text-[10px] font-bold text-slate-400 uppercase">Dari ${r.totalHeats} Seri</span>
                            </div>
                            <div class="bg-slate-50/50 rounded-lg p-2 border border-slate-100">
                                ${o}
                            </div>
                        </div>`}).join("");return`
                <section class="space-y-3">
                    <div class="bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-md flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <span class="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">EVENT #${d(s.eventNumber)}</span>
                            <h3 class="text-sm md:text-base font-black uppercase leading-snug">${d(s.nomor)} - ${d(s.gender)}</h3>
                            <p class="text-[11px] font-bold text-slate-300 uppercase mt-0.5">${d(s.ku)}</p>
                        </div>
                        <span class="text-[10px] font-black bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0">
                            ${s.heats.length} Seri
                        </span>
                    </div>
                    <div class="space-y-3">${p}</div>
                </section>`}).join("")}function Ct(t,e){i("resultHeaderEventName").textContent=x.event_name||"EVENT";const n=i("resultStickySponsorBar"),a=i("resultStickySponsorContent");e.length>0?(a.innerHTML=Je(e),n.classList.remove("hidden")):(a.innerHTML="",n.classList.add("hidden"));const l=t.filter(s=>s.heats.length>0);$t(l),Xe(t,e)}function J(t){var n;A=t,document.querySelectorAll(".sim-view-tab").forEach(a=>{const l=a.getAttribute("data-sim-tab")===A;a.className=l?"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-black bg-white text-slate-900 shadow-xs cursor-pointer":"sim-view-tab px-3 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-600 cursor-pointer"}),i("simPanelBook").classList.toggle("hidden",A!=="book"),i("simPanelHandbook").classList.toggle("hidden",A!=="handbook"),i("simPanelMedal").classList.toggle("hidden",A!=="medal"),i("simPanelResult").classList.toggle("hidden",A!=="result"),(n=i("simPanelVenue"))==null||n.classList.toggle("hidden",A!=="venue");const e=i("lblFloatingPrintTab");if(e){const a={book:"Cetak Buku Acara",handbook:"Cetak Handbook",medal:"Cetak Medal Tally",result:"Cetak Live Result",venue:"Cetak Venue Placement"};e.textContent=a[A]||"Cetak Tab"}}const Ke={book:"Buku_Acara",handbook:"Handbook_Klub",medal:"Medal_Tally",result:"Live_Result",venue:"Venue_Placement"};function De(t){return String(t||"Event").replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,50)||"Event"}function Le(){var n;const t=((n=i("selPrintOrientation"))==null?void 0:n.value)==="landscape"?"landscape":"portrait";document.body.setAttribute("data-print-orient",t);let e=i("dynamicPrintPageStyle");return e||(e=document.createElement("style"),e.id="dynamicPrintPageStyle",document.head.appendChild(e)),e.textContent=`@page { size: A4 ${t}; margin: 8mm; }`,t}let O=null;function Oe(t){const e=Ke[t]?t:A;if(!x){alert("Pilih event target simulasi terlebih dahulu sebelum mencetak.");return}O&&(clearTimeout(O),O=null);const n=A,a=document.title;Le(),e==="result"&&Be(),J(e),document.body.setAttribute("data-printing-tab",e);const l=De(x.event_name),s=e==="handbook"&&H?"_"+De(H):e==="medal"?"_"+Ee:"";document.title=`${Ke[e]}${s}_${l}`;let c=!1;const p=()=>{c||(c=!0,O&&(clearTimeout(O),O=null),document.body.removeAttribute("data-printing-tab"),document.title=a,n&&n!==A&&J(n),window.removeEventListener("afterprint",p))};window.addEventListener("afterprint",p),requestAnimationFrame(()=>{requestAnimationFrame(()=>{setTimeout(()=>{try{window.print()}finally{O=setTimeout(p,6e4)}},120)})})}function Lt(){i("simEventSelect").onchange=e=>{e.target.value&&we(e.target.value)},i("simLanesSelect").onchange=e=>{K=parseInt(e.target.value,10)||8,U()},i("simRegScopeSelect").onchange=e=>{Me=e.target.value||"ALL",U()},i("btnSaveSimulation").onclick=ft,i("btnRefreshSavedSims").onclick=ce,i("btnCopyPreviewUrl").onclick=()=>{const e=i("inpGeneratedPreviewUrl").value;e&&ye(e,"Link preview disalin!")},i("btnCopyPreviewWa").onclick=()=>{if(!(R!=null&&R.url))return;const n=`Halo tim${R.client_name?` ${R.client_name}`:""}, berikut link preview penempatan brand di platform F1Swimming (${R.title}):
${R.url}`;ye(n,"Pesan WhatsApp + link preview disalin!")},i("simHandbookClubSelect").onchange=e=>{H=e.target.value,$e(de(),ue,se)},i("simHandbookHideSponsor").onchange=()=>{$e(de(),ue,se)},i("medalTabKontingen").onclick=()=>me("kontingen"),i("medalTabIndividu").onclick=()=>me("individu"),i("medalTabRincian").onclick=()=>me("rincian"),i("medalSearchInput").oninput=()=>Ce();const t=()=>{Q==="participants"?(Q="random",X.clear(),ne.forEach(e=>X.set(e.key,Math.random())),ae.forEach(e=>X.set(e.key,Math.random()))):Q="participants",Ce()};i("medalBtnSortToolbar").onclick=t,i("medalBtnToggleIdleSort").onclick=t,i("medalNavToResult").onclick=()=>J("result"),i("resultSelectEvent").onchange=e=>{z=e.target.value||"ALL",Xe(ue,se)},i("resultNavToMedal").onclick=()=>J("medal"),i("btnToggleCustomBrandForm").onclick=()=>{i("customBrandFormBox").classList.toggle("hidden")},i("btnAddCustomBrand").onclick=()=>{var p;const e=i("inpCustomBrandName").value.trim(),n=i("inpCustomBrandTagline").value.trim(),a=Y(((p=i("inpCustomBrandTier"))==null?void 0:p.value)||"silver"),l=i("inpCustomBrandLogo").value.trim(),s=i("inpCustomBrandLink").value.trim();if(!e)return alert("Isi nama brand terlebih dahulu.");const c="SIM-"+Date.now().toString(36).toUpperCase();Ae.unshift({id:c,sponsor_name:e,tagline:n||"Official Event Partner",_tier:a,logo_url:l||`https://placehold.co/320x120/0f172a/fbbf24?text=${encodeURIComponent(e)}`,link_url:ie(s)?s:"#",target_gender:"ALL",target_umur:"ALL"}),B.add(c),M[c]=a,i("inpCustomBrandName").value="",i("inpCustomBrandTagline").value="",i("inpCustomBrandLogo").value="",i("inpCustomBrandLink").value="",i("customBrandFormBox").classList.add("hidden"),le(),U()},document.querySelectorAll(".sim-view-tab").forEach(e=>{e.onclick=()=>J(e.getAttribute("data-sim-tab"))}),i("btnGenerateShadowMedals").onclick=()=>{const e=Qe();D.clear(),G=[],e.forEach(n=>{const a=[];n.heats.forEach(l=>{l.lanes.forEach(({lane:s,swimmer:c})=>{if(!c)return;const p=Math.floor(26e3+Math.random()*24e3),r=Math.floor(p/1e3),b=Math.floor(p%1e3/10).toString().padStart(2,"0"),o=`00:${String(r).padStart(2,"0")}.${b}`;D.set(`${n.eventNumber}|${s}|${c.nama}`,{ms:p,timeStr:o}),a.push({swimmer:c,ms:p,timeStr:o})})}),a.sort((l,s)=>l.ms-s.ms),a.slice(0,3).forEach((l,s)=>{G.push({peringkat:s+1,nama_peserta:l.swimmer.nama,klub_asal:l.swimmer.klub,nomor_lomba:n.nomor,kelompok_umur:n.ku,gender:n.gender,catatan_waktu:l.timeStr})})}),i("btnResetShadowMedals").classList.remove("hidden"),i("chkShareIncludeShadow")&&(i("chkShareIncludeShadow").checked=!0),U()},i("btnResetShadowMedals").onclick=()=>{D.clear(),G=[],i("btnResetShadowMedals").classList.add("hidden"),i("chkShareIncludeShadow")&&(i("chkShareIncludeShadow").checked=!1),U()},i("selPrintOrientation")&&(i("selPrintOrientation").onchange=Le),Le(),document.querySelectorAll("[data-print-tab]").forEach(e=>{e.onclick=()=>Oe(e.getAttribute("data-print-tab"))}),i("btnFloatingPrintActiveTab")&&(i("btnFloatingPrintActiveTab").onclick=()=>Oe(A)),i("resultSelectEvent")&&i("resultSelectEvent").addEventListener("change",Be),J(A)}bt();function Tt(t){return[{tier:"platinum",num:"2",label:"💎 Platinum",size:"44px",note:"Cover + Strip Sesi + Footer Akhir",pillCls:"book-pinpoint-platinum",cardCls:"book-tier-group-platinum",noteCls:"text-cyan-800",logoCls:"sp-tier-platinum"},{tier:"gold",num:"3",label:"🥇 Gold",size:"32px",note:"Cover + Footer Akhir",pillCls:"book-pinpoint-gold",cardCls:"book-tier-group-gold",noteCls:"text-amber-800",logoCls:"sp-tier-gold"},{tier:"silver",num:"4",label:"🥈 Silver",size:"24px",note:"Cover + Footer Akhir",pillCls:"book-pinpoint-silver",cardCls:"book-tier-group-silver",noteCls:"text-slate-600",logoCls:"sp-tier-silver"}].map(n=>{const a=t.filter(s=>s._tier===n.tier);if(a.length===0)return"";const l=a.map(s=>Se(s,n.logoCls)).join("");return`<div class="book-tier-group ${n.cardCls}">
                <span class="book-pinpoint-meta book-pinpoint-pill ${n.pillCls}"><span class="book-pinpoint-num">${n.num}</span> ${n.label}</span>
                <div class="book-tier-logos">${l}</div>
                <span class="book-pinpoint-meta book-tier-slot-note ${n.noteCls}">${n.size} &bull; ${n.note}</span>
            </div>`}).join("")}function At(){const t=()=>{const e=i("bookCoverMainSponsor");if(!e||i("bookPinPointToggleBar"))return;const n=e.closest(".a4-sheet");if(!n||!n.parentNode)return;const a=document.createElement("div");a.id="bookPinPointToggleBar",a.className="no-print book-pinpoint-toggle-bar",a.innerHTML=`
            <label class="inline-flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" id="chkShowBookPinPoints" class="w-4 h-4 accent-amber-600 cursor-pointer" checked>
                <span class="text-[11px] font-black text-slate-800">Tampilkan Pin Point Tier (1&ndash;5)</span>
            </label>
            <span class="text-[10px] font-bold text-slate-500">Matikan centang untuk tampilan / cetak Buku Acara resmi polos</span>
        `,n.parentNode.insertBefore(a,n);const l=a.querySelector("#chkShowBookPinPoints"),s=()=>{document.body.classList.toggle("hide-book-pinpoints",!l.checked)};l.addEventListener("change",s),s()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t):t()}At();function Mt(t){if(!Array.isArray(t)||t.length===0)return null;const e={main:1,platinum:2,gold:3,silver:4,bronze:5},n={main:{size:"max-height:36px;max-width:140px;",badge:"1 Main",cls:"book-pinpoint-main"},platinum:{size:"max-height:28px;max-width:108px;",badge:"2 Plat",cls:"book-pinpoint-platinum"},gold:{size:"max-height:23px;max-width:92px;",badge:"3 Gold",cls:"book-pinpoint-gold"},silver:{size:"max-height:19px;max-width:80px;",badge:"4 Silv",cls:"book-pinpoint-silver"},bronze:{size:"max-height:17px;max-width:72px;",badge:"5 Bronze",cls:"book-pinpoint-bronze"}},a=[...t].sort((f,v)=>(e[f._tier]||4)-(e[v._tier]||4)),l=a.filter(f=>f._tier==="main"),s=a.filter(f=>f._tier!=="main"),c=f=>{const v=n[f._tier]||n.silver,C=d(f.logo_url),g=d(f.sponsor_name||"Sponsor");return'<div class="flex flex-col items-center gap-0.5"><img src="'+C+'" alt="'+g+'" style="'+v.size+`width:auto;height:auto;object-fit:contain;" onerror="this.style.display='none'"><span class="book-pinpoint-meta book-pinpoint-mini `+v.cls+'">'+v.badge+"</span></div>"},p=l.length>0||s.some(f=>f._tier!=="bronze")?"Official Event Sponsors &amp; Partners":"Supporting Partners",r=l.length>0?'<div class="flex items-center justify-center gap-4 flex-wrap'+(s.length>0?" pb-2 border-b border-slate-200 w-full":"")+'">'+l.map(c).join("")+"</div>":"",b=s.length>0?'<div class="flex items-center justify-center gap-3 flex-wrap">'+s.map(c).join("")+"</div>":"",o='<div class="avoid-break mt-6 pt-3 border-t-2 border-slate-300 flex flex-col items-center gap-2" style="break-inside:avoid;page-break-inside:avoid;"><span class="text-[8px] font-black text-slate-500 uppercase tracking-widest">'+p+"</span>"+r+b+"</div>",u=l.length>0?Math.ceil(l.length/3):0,m=s.length>0?Math.ceil(s.length/5):0,k=18+u*16+m*13+(l.length>0&&s.length>0?4:0);return{html:o,mm:k}}function Et(t=se){const e=i("simPanelVenue");if(!e||!x)return;const a=[(x.config||{}).nama_kolam||"",[x.kota,x.provinsi].filter(Boolean).join(", ")].filter(Boolean).join(" - ")||"Lokasi belum dikonfirmasi",l=Ne(x.start_date||x.event_date||x.tanggal);et({container:e,mode:"admin",eventMeta:{event_name:x.event_name||"EVENT TANPA NAMA",lokasi:a,jadwal:l},sponsors:t,venueConfig:be,supabaseClient:N,storageBucket:"sponsor-ads",storagePrefix:"venue-placement",onConfigChange:s=>{be=Ve(s)}})}
