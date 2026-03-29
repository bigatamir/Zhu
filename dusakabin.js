
// ─── SUPABASE (fetch tabanlı, config.js bağımsız) ───
const SB_URL = typeof BT_SU !== 'undefined' ? BT_SU : 'https://uptozoyunyjbyyzeieil.supabase.co';
const SB_KEY = typeof BT_SK !== 'undefined' ? BT_SK : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwdG96b3l1bnlqYnl5emVpZWlsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1Njg1NTAsImV4cCI6MjA4OTE0NDU1MH0.YI8uxSt67nSrJCsRdgOTqg4Cax7Rb_HDfpUbHTcxuz0';
const sbH=()=>({'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json'});

async function sbGet(tablo,params=''){
  try{
    const r=await fetch(`${SB_URL}/rest/v1/${tablo}?${params}`,{headers:sbH()});
    if(!r.ok) return [];
    return r.json();
  }catch(e){return [];}
}
async function sbPost(tablo,data){
  try{
    window.__sbLastError='';
    const r=await fetch(`${SB_URL}/rest/v1/${tablo}`,{method:'POST',headers:{...sbH(),'Prefer':'return=representation'},body:JSON.stringify(data)});
    if(!r.ok){const e=await r.text();window.__sbLastError=e;toast('Kayıt hatası: '+e.slice(0,60),'err');return null;}
    const d=await r.json();
    return Array.isArray(d)?d[0]:d;
  }catch(e){window.__sbLastError=e?.message||String(e);return null;}
}
async function sbPatch(tablo,filters,data){
  try{
    const r=await fetch(`${SB_URL}/rest/v1/${tablo}?${filters}`,{method:'PATCH',headers:{...sbH(),'Prefer':'return=representation'},body:JSON.stringify(data)});
    if(!r.ok) return null;
    const d=await r.json();
    return Array.isArray(d)?d[0]:d;
  }catch(e){return null;}
}

// ─── VERİ TABANI (localStorage destekli) ───
const VT = {
  kategoriler:[
    {id:'mika',  ad:'Mika',         ikon:'🪟', alt:'Mika Duşakabin'},
    {id:'cam',   ad:'Cam',          ikon:'🚿', alt:'Cam Duşakabin'},
    {id:'tamir', ad:'Tamir',        ikon:'🔧', alt:'Tamir & Onarım'},
    {id:'camDeg',ad:'Cam Değişimi', ikon:'🔲', alt:'Cam Ölçü & Değişim'},
  ],
  mika:[
    {id:'mika-kose',  ad:'Köşe Duşakabin', aktif:true, url:'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=70', sat:11000, olculer:[{etiket:'80x80', fiyat:11000},{etiket:'90x90', fiyat:11900},{etiket:'100x100', fiyat:12900},{etiket:'Özel Ölçü', fiyat:11000}]},
    {id:'mika-oval',  ad:'Oval Duşakabin', aktif:true, url:'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=300&q=70', sat:13000, olculer:[{etiket:'80x80', fiyat:13000},{etiket:'90x90', fiyat:13900},{etiket:'Özel Ölçü', fiyat:13000}]},
    {id:'mika-surt',  ad:'Sürtme Kapılı', aktif:true, url:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=300&q=70', sat:10000, olculer:[{etiket:'100 cm', fiyat:10000},{etiket:'120 cm', fiyat:10900},{etiket:'140 cm', fiyat:11900},{etiket:'Özel Ölçü', fiyat:10000}]},
    {id:'mika-katla', ad:'Katlanır Kapılı', aktif:true, url:'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=300&q=70', sat:11500, olculer:[{etiket:'80 cm', fiyat:11500},{etiket:'90 cm', fiyat:12300},{etiket:'100 cm', fiyat:13100},{etiket:'Özel Ölçü', fiyat:11500}]},
  ],
  cam:[
    {id:'cam-kose', ad:'Köşe Cam Duşakabin', aktif:true, url:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=300&q=70', sat:21000, olculer:[{etiket:'80x80', fiyat:21000},{etiket:'90x90', fiyat:22500},{etiket:'100x100', fiyat:24200},{etiket:'Özel Ölçü', fiyat:21000}]},
    {id:'cam-duz',  ad:'Düz Cam Duşakabin', aktif:true, url:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=300&q=70', sat:17000, olculer:[{etiket:'100 cm', fiyat:17000},{etiket:'120 cm', fiyat:18200},{etiket:'140 cm', fiyat:19600},{etiket:'Özel Ölçü', fiyat:17000}]},
    {id:'cam-yari', ad:'Yarım Cam Duşakabin', aktif:true, url:'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&q=70', sat:14000, olculer:[{etiket:'80 cm', fiyat:14000},{etiket:'90 cm', fiyat:14900},{etiket:'100 cm', fiyat:15800},{etiket:'Özel Ölçü', fiyat:14000}]},
  ],
  camDeg:[
    {id:'cd1', ad:"60×80 cm'e kadar", sat:1400},
    {id:'cd2', ad:"80×100 cm'e kadar", sat:1700},
    {id:'cd3', ad:"100×120 cm'e kadar", sat:2100},
    {id:'cd4', ad:"120×140 cm'e kadar", sat:2600},
    {id:'cd5', ad:"140+ cm / Özel", sat:0},
  ],
  tamir:[
    {id:'t1', ad:'Conta değişimi',            sat:500},
    {id:'t2', ad:'Menteşe tamir',             sat:400},
    {id:'t3', ad:'Kapı ayar & sıkılaştırma', sat:300},
    {id:'t4', ad:'Profil değişimi',           sat:800},
    {id:'t5', ad:'Genel bakım & temizlik',    sat:350},
  ],
  profilRenkleri:[
    {ad:'Beyaz',  hex:'#f5f5f5', fark:0, aktif:true},
    {ad:'Krom',   hex:'#c0c0c0', fark:0, aktif:true},
    {ad:'Siyah',  hex:'#222222', fark:750, aktif:true},
    {ad:'Altın',  hex:'#c8a84b', fark:2500, aktif:true},
    {ad:'Mat Siyah', hex:'#333333', fark:1200, aktif:true},
  ],
  camTipleri:[
    {ad:'Şeffaf', fark:0, aktif:true},
    {ad:'Füme', fark:1000, aktif:true},
    {ad:'Kumlama', fark:1500, aktif:true},
    {ad:'Karolajlı', fark:2500, aktif:true},
  ],
  ekHizmetler:[
    {ad:'Silikon', varsayilan:0, aktif:true},
    {ad:'Montaj Malzemesi', varsayilan:0, aktif:true},
    {ad:'Eski Kabin Söküm', varsayilan:0, aktif:true},
    {ad:'Mermer Eşik', varsayilan:0, aktif:true},
    {ad:'Özel İşçilik', varsayilan:0, aktif:true},
    {ad:'Diğer', varsayilan:0, aktif:true},
  ]
};

let DB = JSON.parse(JSON.stringify(VT));

function parseOlcuMetni(txt,baz=0){
  return String(txt||'').split(/\n+/).map(x=>x.trim()).filter(Boolean).map((line,idx)=>{
    const m=line.split(':');
    const etiket=(m[0]||'').trim();
    const fiyat=parseFloat((m[1]||'').replace(/[^\d.,-]/g,'').replace(',','.'));
    if(!etiket) return null;
    return {etiket,fiyat:isFinite(fiyat)?fiyat:baz||0,sira:idx};
  }).filter(Boolean);
}
function olcuMetniYap(list){
  return (list||[]).map(o=>`${o.etiket}: ${o.fiyat||0}`).join('\n');
}
function ensureProductShape(p){
  if(!p) return p;
  if(typeof p.aktif!=='boolean') p.aktif=true;
  if(!Array.isArray(p.olculer)||!p.olculer.length){
    p.olculer=[{etiket:'Standart', fiyat:parseFloat(p.sat)||0}];
  }
  p.sat=parseFloat(p.sat)||parseFloat(p.olculer?.[0]?.fiyat)||0;
  p.olculer=p.olculer.map((o,idx)=>({etiket:o.etiket||'Standart', fiyat:parseFloat(o.fiyat)||0, sira:idx}));
  return p;
}
function normalizeDB(){
  ['mika','cam'].forEach(k=>DB[k]=(DB[k]||[]).map(ensureProductShape));
  DB.profilRenkleri=(DB.profilRenkleri||[]).map(r=>({ad:r.ad,hex:r.hex||'#999999',fark:parseFloat(r.fark)||0,aktif:r.aktif!==false}));
  DB.camTipleri=(DB.camTipleri||[]).map(c=>typeof c==='string'?{ad:c,fark:0,aktif:true}:{ad:c.ad,fark:parseFloat(c.fark)||0,aktif:c.aktif!==false});
  DB.ekHizmetler=(DB.ekHizmetler||[]).map(e=>({ad:e.ad||'',varsayilan:parseFloat(e.varsayilan)||0,aktif:e.aktif!==false})).filter(e=>e.ad);
}
function urunBaslangicFiyati(u){
  if(!u) return 0;
  const fiyatlar=(u.olculer||[]).map(o=>parseFloat(o.fiyat)||0).filter(x=>x>0);
  return fiyatlar.length?Math.min(...fiyatlar):(parseFloat(u.sat)||0);
}
function aktifListe(list){return (list||[]).filter(x=>x.aktif!==false);}
function urunOlculeri(u){return (u?.olculer||[]).sort((a,b)=>(a.sira||0)-(b.sira||0));}


function musteriAdGetir(m){return m?.ad_soyad||m?.ad||'';}
function telTemizle(v){return String(v||'').replace(/\D/g,'');}
function adresNormalize(v){return String(v||'').trim().replace(/\s+/g,' ').toLowerCase();}
function adreslerFarkli(a,b){return !!adresNormalize(a||'') && !!adresNormalize(b||'') && adresNormalize(a)!==adresNormalize(b);}
function metinEsc(v){return String(v||'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));}
async function musteriTelefonIleBul(tel){
  const temiz=telTemizle(tel);
  if(!temiz) return null;
  let sonuc=await sbGet('bt_musteriler',`telefon=eq.${encodeURIComponent(temiz)}&limit=1`);
  if(sonuc.length) return sonuc[0];
  sonuc=await sbGet('bt_musteriler',`telefon=eq.${encodeURIComponent(tel)}&limit=1`);
  return sonuc.length?sonuc[0]:null;
}
async function musteriOrtakBul({tel='',ad=''}) {
  let m=await musteriTelefonIleBul(tel);
  if(m) return m;
  const adTemiz=String(ad||'').trim();
  if(adTemiz){
    let r=await sbGet('bt_musteriler',`ad_soyad=eq.${encodeURIComponent(adTemiz)}&limit=1`);
    if(r.length) return r[0];
    r=await sbGet('bt_musteriler',`ad=eq.${encodeURIComponent(adTemiz)}&limit=1`);
    if(r.length) return r[0];
  }
  return null;
}
async function musteriBirlesikKaydet({adSoyad,tel,adres}){
  const temizTel=telTemizle(tel);
  let musteri=seciliMusteri||await musteriOrtakBul({tel:temizTel,ad:adSoyad});
  if(musteri?.id){
    const mevcutAd=musteriAdGetir(musteri)||adSoyad;
    const mevcutAdres=musteri.adres||'';
    let guncelle={};
    if(!musteri.telefon && temizTel) guncelle.telefon=temizTel;
    if(!musteri.ad_soyad && adSoyad) guncelle.ad_soyad=adSoyad;
    if(adreslerFarkli(mevcutAdres,adres)){
      const yanit=confirm(`Bu telefon numarasına kayıtlı müşteri bulundu:

${mevcutAd}${musteri.telefon?' · '+musteri.telefon:''}
Eski adres: ${mevcutAdres || '-'}
Yeni adres: ${adres}

Tamam = müşteri kartındaki varsayılan adresi güncelle
İptal = müşteri aynı kalsın, sadece bu işte yeni adres kullanılsın`);
      if(yanit) guncelle.adres=adres;
    }else if(!mevcutAdres && adres){
      guncelle.adres=adres;
    }
    if(Object.keys(guncelle).length){
      const up=await sbPatch('bt_musteriler',`id=eq.${musteri.id}`,guncelle);
      if(up) musteri={...musteri,...up}; else musteri={...musteri,...guncelle};
    }
    seciliMusteri=musteri;
    return {musteriId:musteri.id,musteri,isAdresi:adres||musteri.adres||'',adSoyad:musteriAdGetir(musteri)||adSoyad};
  }
  const kod=await yeniMusteriKodu();
  const adaylar=[
    {ad_soyad:adSoyad,telefon:temizTel||null,adres:adres||null,musteri_kodu:kod,kaynak:'dusakabin'},
    {ad_soyad:adSoyad,telefon:temizTel||null,adres:adres||null,musteri_kodu:kod},
    {ad_soyad:adSoyad,telefon:temizTel||null,adres:adres||null}
  ];
  let yeni=null;
  for(const payload of adaylar){
    yeni=await sbPost('bt_musteriler',payload);
    if(yeni) break;
  }
  if(yeni){
    seciliMusteri=yeni;
    return {musteriId:yeni.id,musteri:yeni,isAdresi:adres||'',adSoyad:musteriAdGetir(yeni)||adSoyad};
  }
  return {musteriId:null,musteri:null,isAdresi:adres||'',adSoyad};
}

function dbYukle(){try{const k=localStorage.getItem('dk-db');if(k){const p=JSON.parse(k);Object.assign(DB,p);}}catch(e){} normalizeDB();}
function dbKaydet(){normalizeDB();localStorage.setItem('dk-db',JSON.stringify(DB));}
dbYukle();

// ─── STATE ───
let S={kat:null,urunId:null,sepet:[],oz:{},kayitlar:[]};
let seciliMusteri=null;
let musteriTmr=null;

// ─── YARDIMCI ───
const fmt=x=>Math.round(x).toLocaleString('tr-TR')+'₺';
function toast(msg,tip='ok'){
  const t=document.getElementById('tst');
  t.textContent=msg;t.className='toast '+tip;t.style.display='block';
  clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',2400);
}
function setStep(n){
  for(let i=1;i<=4;i++){
    const e=document.getElementById('s'+i);
    e.classList.remove('on','dn');
    if(i<n)e.classList.add('dn');
    else if(i===n)e.classList.add('on');
  }
}

// ─── TAB ───
function sw(tab,el){
  ['yeni','kayitlar','ayarlar'].forEach(x=>{
    const t=document.getElementById('t-'+x);
    if(t) t.classList.remove('on');
  });
  document.getElementById('t-'+tab).classList.add('on');
  document.querySelectorAll('.ttab').forEach(b=>b.classList.remove('on'));
  el.classList.add('on');
  if(tab==='kayitlar') rKayit('tümü');
  if(tab==='ayarlar') ayarlarRender();
}

// ─── MÜŞTERİ ARAMA ───
async function musteriAra(val){
  const liste=document.getElementById('musteri-onerileri');
  if(!val||val.length<2){liste.style.display='none';return;}
  clearTimeout(musteriTmr);
  musteriTmr=setTimeout(async()=>{
    const tel=telTemizle(val);
    let sonuc=[];
    if(tel.length>5){
      sonuc=await sbGet('bt_musteriler',`telefon=ilike.*${encodeURIComponent(tel)}*&limit=8`);
    }else{
      const ad1=await sbGet('bt_musteriler',`ad_soyad=ilike.*${encodeURIComponent(val)}*&limit=8`);
      const ad2=await sbGet('bt_musteriler',`ad=ilike.*${encodeURIComponent(val)}*&limit=8`);
      const map=new Map();
      [...ad1,...ad2].forEach(m=>{if(m?.id&&!map.has(m.id)) map.set(m.id,m);});
      sonuc=[...map.values()];
    }
    if(!sonuc.length){liste.style.display='none';return;}
    liste.innerHTML=sonuc.map(m=>`
      <div class="oneri-item" onclick='musteriSec(${JSON.stringify(m)})'>
        <div class="oneri-ad">${metinEsc(musteriAdGetir(m))}</div>
        <div class="oneri-alt">${metinEsc(m.telefon||'')} ${m.adres?'· '+metinEsc(m.adres):''}</div>
      </div>`).join('');
    liste.style.display='block';
  },280);
}

function musteriSec(m){
  if(typeof m==='string') m=JSON.parse(m);
  seciliMusteri=m;
  document.getElementById('mad').value=musteriAdGetir(m)||'';
  document.getElementById('mtel').value=m.telefon||'';
  document.getElementById('madr').value=m.adres||'';
  document.getElementById('musteri-onerileri').style.display='none';
  const b=document.getElementById('secili-badge');
  b.innerHTML='<span>✓</span> '+metinEsc(musteriAdGetir(m))+' <span onclick="musteriTemizle()" style="cursor:pointer;margin-left:6px;color:var(--tx3)">✕</span>';
  b.style.display='inline-flex';
}

function musteriTemizle(){
  seciliMusteri=null;
  document.getElementById('secili-badge').style.display='none';
  document.getElementById('mad').value='';
  document.getElementById('mtel').value='';
  document.getElementById('madr').value='';
}

document.addEventListener('click',e=>{
  if(!e.target.closest('#mad')&&!e.target.closest('#musteri-onerileri'))
    document.getElementById('musteri-onerileri').style.display='none';
});

async function yeniMusteriKodu(){
  try{
    const r=await sbGet('bt_musteriler','select=musteri_kodu&order=id.desc&limit=1');
    if(r.length&&r[0].musteri_kodu){
      const n=parseInt(r[0].musteri_kodu.replace('MUS-',''))+1;
      return 'MUS-'+String(n).padStart(5,'0');
    }
  }catch(e){}
  return 'MUS-00501';
}

// ─── ADIM 1 ───
function adim1(){
  if(!document.getElementById('mad').value.trim()){toast('Müşteri adı girin','err');return;}
  document.getElementById('c2').style.display='block';
  document.getElementById('cek').style.display='block';
  setStep(2);
  renderKat();
  document.getElementById('c2').scrollIntoView({behavior:'smooth',block:'nearest'});
}

// ─── KATEGORİ ───
function renderKat(){
  document.getElementById('kat-grid').innerHTML=DB.kategoriler.map(k=>`
    <div class="cb ${S.kat===k.id?'on':''}" onclick="katSec('${k.id}',event)">
      <div class="ci">${k.ikon}</div>
      <div class="cn">${k.ad}</div>
      <div class="cs">${k.alt}</div>
    </div>`).join('');
}

function katSec(id,ev){
  S.kat=id;S.urunId=null;S.oz={};
  document.querySelectorAll('.cb').forEach(b=>b.classList.remove('on'));
  ev.currentTarget.classList.add('on');
  const kat=DB.kategoriler.find(k=>k.id===id);
  document.getElementById('c3h').textContent='📦 3 — '+kat.ad+' Seç';
  renderUrun(id);
  document.getElementById('c3').style.display='block';
  document.getElementById('c4').style.display='none';
  setStep(3);
  document.getElementById('c3').scrollIntoView({behavior:'smooth',block:'nearest'});
}

// ─── ÜRÜN ───
function renderUrun(katId){
  const el=document.getElementById('urun-alan');
  if(katId==='mika'||katId==='cam'){
    const liste=aktifListe(DB[katId]);
    el.innerHTML=`<div class="model-grid">${liste.map(m=>`
      <div class="model-kart ${S.urunId===m.id?'on':''}" id="mk-${m.id}" onclick="urunSec('${m.id}','${katId}')">
        <div class="check-over">✓</div>
        ${m.url
          ?`<img class="model-img" src="${m.url}" alt="${m.ad}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="model-img-ph" style="display:none">🚿</div>`
          :`<div class="model-img-ph">🚿</div>`}
        <div class="zoom-btn" onclick="event.stopPropagation();gorselAc('${m.url}','${m.ad}','Başlangıç '+fmt(urunBaslangicFiyati(m))">🔍</div>
        <div class="model-bilgi">
          <div class="model-ad">${m.ad}</div>
          <div class="model-fiyat">Başlangıç: ${fmt(urunBaslangicFiyati(m))}</div>
        </div>
      </div>`).join('')}</div>`;
  } else if(katId==='camDeg'){
    el.innerHTML=`<div class="aralik-grid">${DB.camDeg.map(a=>`
      <div class="aralik-item ${S.urunId===a.id?'on':''}" id="cd-${a.id}" onclick="aralikSec('${a.id}')">
        <div class="aralik-ad">${a.ad}</div>
        <div class="aralik-fiyat">${a.sat?fmt(a.sat):'Özel'}</div>
      </div>`).join('')}</div>`;
  } else if(katId==='tamir'){
    el.innerHTML=`<div class="aralik-grid">${DB.tamir.map(t=>`
      <div class="aralik-item ${S.urunId===t.id?'on':''}" id="ti-${t.id}" onclick="tamirSec('${t.id}')">
        <div class="aralik-ad">${t.ad}</div>
        <div class="aralik-fiyat">${fmt(t.sat)}</div>
      </div>`).join('')}</div>`;
  }
}

function urunSec(id,katId){
  S.urunId=id;S.oz={profil:null,cam:null};
  document.querySelectorAll('.model-kart').forEach(k=>k.classList.remove('on'));
  document.getElementById('mk-'+id)?.classList.add('on');
  renderOzellik(katId);
  document.getElementById('c4').style.display='block';
  setStep(4);
  document.getElementById('c4').scrollIntoView({behavior:'smooth',block:'nearest'});
}

function aralikSec(id){
  S.urunId=id;S.oz={cam:null};
  document.querySelectorAll('.aralik-item').forEach(k=>k.classList.remove('on'));
  document.getElementById('cd-'+id)?.classList.add('on');
  renderOzellik('camDeg');
  document.getElementById('c4').style.display='block';
  setStep(4);
  document.getElementById('c4').scrollIntoView({behavior:'smooth',block:'nearest'});
}

function tamirSec(id){
  S.urunId=id;
  document.querySelectorAll('.aralik-item').forEach(k=>k.classList.remove('on'));
  document.getElementById('ti-'+id)?.classList.add('on');
  const item=DB.tamir.find(t=>t.id===id);
  if(item) ekTamir(item);
}

// ─── ÖZELLİK ───
function renderOzellik(katId){
  const el=document.getElementById('ozellik-alan');
  let h='';

  if(katId==='mika'||katId==='cam'){
    const u=DB[katId].find(x=>x.id===S.urunId);
    const baz=urunBaslangicFiyati(u);
    h+=`<div style="background:var(--s3);border-radius:var(--rs);padding:10px 12px;margin-bottom:14px;font-size:12px;color:var(--tx2)">
      <b style="color:var(--ac)">${u.ad}</b> &nbsp;·&nbsp; Başlangıç ${fmt(baz)}
      <div id="anlik-fiyat" style="margin-top:6px;font-size:15px;font-weight:800;color:var(--tx)">Anlık Fiyat: <span style="color:var(--ac)">${fmt(baz)}</span></div>
      <div id="anlik-detay" style="margin-top:4px;font-size:11px;color:var(--tx3)">Ölçü, profil ve cam seçtikçe fiyat güncellenir.</div>
    </div>`;

    h+=`<div class="oz-grup">
      <div class="oz-bas">Ölçü Seç</div>
      <select class="fi" id="oz-olcu" onchange="olcuDegisti()">
        <option value="">Ölçü seç...</option>
        ${urunOlculeri(u).map(o=>`<option value="${o.etiket}">${o.etiket} · ${fmt(o.fiyat||0)}</option>`).join('')}
      </select>
    </div>`;

    h+=`<div class="oz-grup">
      <div class="oz-bas">Profil Rengi</div>
      <div class="oz-chips">${aktifListe(DB.profilRenkleri).map(r=>`
        <div class="oz-chip renk-chip ${S.oz.profil===r.ad?'on':''}" onclick="ozSec('profil','${r.ad}',this)">
          <div class="renk-daire" style="background:${r.hex}"></div>${r.ad}${r.fark?` (+${fmt(r.fark)})`:''}
        </div>`).join('')}</div>
    </div>`;

    h+=`<div class="oz-grup">
      <div class="oz-bas">Cam Tipi</div>
      <div class="oz-chips">${aktifListe(DB.camTipleri).map(c=>`
        <div class="oz-chip ${S.oz.cam===c.ad?'on':''}" onclick="ozSec('cam','${c.ad}',this)">${c.ad}${c.fark?` (+${fmt(c.fark)})`:''}</div>`).join('')}</div>
    </div>`;

    h+=`<div class="oz-grup">
      <div class="oz-bas">Not (opsiyonel)</div>
      <textarea class="fi" id="oz-not" placeholder="Ölçü detayı, özel not, dikkat edilecek noktalar..." style="resize:none;height:60px"></textarea>
    </div>`;

    h+=`<button class="ba" style="width:100%;padding:11px" onclick="sepeteEkle('${katId}')">+ Sepete Ekle</button>`;

  } else if(katId==='camDeg'){
    const a=DB.camDeg.find(x=>x.id===S.urunId);
    const ozel=!a.sat;
    h+=`<div style="background:var(--s3);border-radius:var(--rs);padding:10px 12px;margin-bottom:14px;font-size:12px;color:var(--tx2)">
      <b style="color:var(--ac)">${a.ad}</b>${!ozel?' &nbsp;·&nbsp; '+fmt(a.sat):''}
    </div>`;

    h+=`<div class="fr c2" style="margin-bottom:12px">
      <div class="fg"><label class="fl">Net En (cm)</label><input class="fi" id="oz-cd-en" type="number" placeholder="örn: 75"></div>
      <div class="fg"><label class="fl">Net Boy (cm)</label><input class="fi" id="oz-cd-boy" type="number" placeholder="örn: 90"></div>
    </div>`;

    if(ozel) h+=`<div class="fg" style="margin-bottom:12px"><label class="fl">Özel Fiyat (₺)</label><input class="fi" id="oz-cd-fiyat" type="number" placeholder="0"></div>`;

    h+=`<div class="oz-grup">
      <div class="oz-bas">Cam Tipi</div>
      <div class="oz-chips">${aktifListe(DB.camTipleri).map(c=>`
        <div class="oz-chip ${S.oz.cam===c.ad?'on':''}" onclick="ozSec('cam','${c.ad}',this)">${c.ad}${c.fark?` (+${fmt(c.fark)})`:''}</div>`).join('')}</div>
    </div>`;

    h+=`<div class="fg" style="margin-bottom:12px"><label class="fl">Not (opsiyonel)</label>
      <textarea class="fi" id="oz-not" placeholder="..." style="resize:none;height:50px"></textarea>
    </div>`;

    h+=`<button class="ba" style="width:100%;padding:11px" onclick="sepeteEkleCamDeg()">+ Sepete Ekle</button>`;
  }

  el.innerHTML=h;
}

function ozSec(tip,val,el){
  S.oz[tip]=val;
  const grup=el.closest('.oz-chips');
  grup.querySelectorAll('.oz-chip').forEach(c=>c.classList.remove('on'));
  el.classList.add('on');
  fiyatOnizlemeGuncelle();
}
function olcuDegisti(){
  S.oz.olcu=document.getElementById('oz-olcu')?.value||null;
  fiyatOnizlemeGuncelle();
}
function seciliOlcuObjesi(katId){
  const u=DB[katId]?.find(x=>x.id===S.urunId);
  if(!u) return null;
  const sec=S.oz.olcu||document.getElementById('oz-olcu')?.value||'';
  return urunOlculeri(u).find(o=>o.etiket===sec)||null;
}
function fiyatHesapla(katId){
  const u=DB[katId]?.find(x=>x.id===S.urunId);
  if(!u) return {toplam:0,baz:0,profilFark:0,camFark:0,olcu:''};
  const olcu=seciliOlcuObjesi(katId);
  const baz=parseFloat(olcu?.fiyat)||urunBaslangicFiyati(u)||0;
  const profilFark=parseFloat(DB.profilRenkleri.find(r=>r.ad===S.oz.profil)?.fark)||0;
  const camFark=parseFloat(DB.camTipleri.find(c=>c.ad===S.oz.cam)?.fark)||0;
  return {toplam:baz+profilFark+camFark,baz,profilFark,camFark,olcu:olcu?.etiket||''};
}
function fiyatOnizlemeGuncelle(){
  const kutu=document.getElementById('anlik-fiyat');
  const detay=document.getElementById('anlik-detay');
  if(!kutu||!detay||!S.kat) return;
  const h=fiyatHesapla(S.kat);
  kutu.innerHTML=`Anlık Fiyat: <span style="color:var(--ac)">${fmt(h.toplam)}</span>`;
  const parc=[];
  parc.push(`Ürün/ölçü: ${fmt(h.baz)}`);
  if(h.profilFark) parc.push(`Profil farkı: ${fmt(h.profilFark)}`);
  if(h.camFark) parc.push(`Cam farkı: ${fmt(h.camFark)}`);
  detay.textContent=parc.join(' · ');
}


// ─── SEPETE EKLE ───
function sepeteEkle(katId){
  const u=DB[katId].find(x=>x.id===S.urunId);
  if(!u){toast('Ürün seçin','err');return;}
  const olcu=document.getElementById('oz-olcu')?.value||S.oz.olcu||'';
  if(!olcu){toast('Ölçü seçin','err');return;}
  const not=document.getElementById('oz-not')?.value||'';
  const h=fiyatHesapla(katId);
  const det=[];
  det.push('Ölçü: '+olcu);
  if(S.oz.profil) det.push('Profil: '+S.oz.profil);
  if(S.oz.cam) det.push('Cam: '+S.oz.cam);
  S.sepet.push({id:Date.now(),tip:'urun',katId,katAd:DB.kategoriler.find(k=>k.id===katId)?.ad||katId,
    ad:u.ad,sat:h.toplam,det:det.join(' · '),not,
    meta:{urunId:u.id,olcu,baz:h.baz,profil:S.oz.profil||null,profilFark:h.profilFark,cam:S.oz.cam||null,camFark:h.camFark}});
  rSepet();toast('Sepete eklendi ✓');
  S.urunId=null;S.oz={};
  document.getElementById('c4').style.display='none';
  setStep(2);
}

function sepeteEkleCamDeg(){
  const a=DB.camDeg.find(x=>x.id===S.urunId);
  if(!a){toast('Aralık seçin','err');return;}
  const en=document.getElementById('oz-cd-en')?.value||'';
  const boy=document.getElementById('oz-cd-boy')?.value||'';
  const not=document.getElementById('oz-not')?.value||'';
  const ozel=!a.sat;
  const sat=ozel?(parseFloat(document.getElementById('oz-cd-fiyat')?.value)||0):a.sat;
  const det=[];
  if(en&&boy) det.push('Ölçü: '+en+'×'+boy+' cm');
  if(S.oz.cam) det.push('Cam: '+S.oz.cam);
  S.sepet.push({id:Date.now(),tip:'camDeg',katAd:'Cam Değişimi',
    ad:'Cam Değişimi — '+a.ad,mal:a.mal||0,sat,det:det.join(' · '),not});
  rSepet();toast('Sepete eklendi ✓');
  S.urunId=null;S.oz={};
  document.getElementById('c4').style.display='none';setStep(2);
}

function ekTamir(item){
  S.sepet.push({id:Date.now(),tip:'tamir',katAd:'Tamir',
    ad:'Tamir: '+item.ad,mal:0,sat:item.sat,det:'',not:''});
  rSepet();toast('Sepete eklendi ✓');
  S.urunId=null;
}
function renderEkHizmetSecenekleri(){
  const sl=document.getElementById('ek-ac');
  if(!sl) return;
  sl.innerHTML='<option value="">Hizmet seç...</option>'+aktifListe(DB.ekHizmetler).map((e,i)=>`<option value="${e.ad}">${e.ad}</option>`).join('');
}
function ekHizmetSecildi(){
  const ad=document.getElementById('ek-ac')?.value||'';
  const hizmet=DB.ekHizmetler.find(x=>x.ad===ad);
  if(hizmet) document.getElementById('ek-tu').value=hizmet.varsayilan||0;
}

function ekEkle(){
  const ac=document.getElementById('ek-ac').value.trim();
  const tu=parseFloat(document.getElementById('ek-tu').value);
  if(!ac||!tu||tu<=0){toast('Hizmet ve tutar girin','err');return;}
  S.sepet.push({id:Date.now(),tip:'ek',katAd:'Ek',ad:ac,mal:0,sat:tu,det:'',not:''});
  rSepet();toast('Ek hizmet eklendi ✓');
  document.getElementById('ek-ac').value='';document.getElementById('ek-tu').value='';
}

function sepetSil(id){S.sepet=S.sepet.filter(i=>i.id!==id);rSepet();}
function temizle(){if(!confirm('Sepeti temizle?'))return;S.sepet=[];rSepet();}

function rSepet(){
  const liste=document.getElementById('sepet-liste');
  const say=document.getElementById('sepet-say');
  const topBlok=document.getElementById('sepet-toplam-blok');
  if(!S.sepet.length){
    liste.innerHTML='<div class="se"><div class="sei">🚿</div><div>Ürün ekleyin</div></div>';
    say.textContent='Henüz ürün yok';
    topBlok.style.display='none';return;
  }
  say.textContent=S.sepet.length+' kalem';
  topBlok.style.display='block';
  const bMap={urun:'b-siparis',camDeg:'b-tamir',tamir:'b-tamir',ek:'b-ek'};
  liste.innerHTML=S.sepet.map(it=>`
    <div class="sit">
      <div class="sitp">
        <div>
          <span class="badge ${bMap[it.tip]||'b-ek'}">${it.katAd}</span>
          <div class="sitn" style="margin-top:4px">${it.ad}</div>
        </div>
        <button class="sitd" onclick="sepetSil(${it.id})">✕</button>
      </div>
      <div class="sitdt">${it.det}${it.not?' · '+it.not:''}</div>
      <div class="sitb"><div class="sitp2">${fmt(it.sat)}</div></div>
    </div>`).join('');
  const top=S.sepet.reduce((a,i)=>a+i.sat,0);
  document.getElementById('sepet-top').textContent=fmt(top);
}

function detayMetnindenAlan(det){
  const out={};
  (det||'').split(' · ').forEach(parca=>{
    const [k,...rest]=parca.split(':');
    if(!rest.length) return;
    const v=rest.join(':').trim();
    const key=(k||'').trim().toLowerCase();
    if(key==='profil') out.profil=v;
    else if(key==='cam') out.cam=v;
    else if(key==='ölçü' || key==='olcu') out.olcu=v;
  });
  return out;
}
async function btIsEkle(payload){
  const adaylar=[
    {...payload, toplam_tutar:payload.iscilik, odenen:0},
    {...payload, toplam_tutar:payload.iscilik},
    {...payload, odenen:0},
    {...payload}
  ];
  let sonHata='';
  for(const aday of adaylar){
    const kayit=await sbPost('bt_isler',aday);
    if(kayit&&kayit.id) return kayit;
    if(window.__sbLastError) sonHata=window.__sbLastError;
  }
  throw new Error(sonHata||'bt_isler kaydı oluşturulamadı');
}
async function btDusakabinDetayEkle(isKaydi){
  if(!isKaydi?.id || !S.sepet.length) return;
  const urun=S.sepet.find(i=>i.tip==='urun')||null;
  const camDeg=S.sepet.find(i=>i.tip==='camDeg')||null;
  const ekstralar=S.sepet.filter(i=>i.tip!=='urun'&&i.tip!=='camDeg').map(i=>({ad:i.ad,label:i.ad,tutar:Math.round(i.sat||0),not:i.not||'',det:i.det||'',tip:i.tip||'ek'}));
  const urunDet=detayMetnindenAlan(urun?.det||camDeg?.det||'');
  const aciklama=S.sepet.map(i=>[i.ad,i.det,i.not].filter(Boolean).join(' · ')).join(' | ');
  const toplam=Math.round(S.sepet.reduce((a,i)=>a+(parseFloat(i.sat)||0),0));
  const payloadlar=[
    {
      is_id:isKaydi.id,
      urun_adi:urun?.ad||camDeg?.ad||S.sepet[0]?.ad||'Duşakabin',
      olcu:urunDet.olcu||null,
      cam_tipi:urunDet.cam||null,
      profil_rengi:urunDet.profil||null,
      aciklama,
      ekstralar_json:ekstralar,
      toplam_tutar:toplam
    },
    {
      is_id:isKaydi.id,
      urun_adi:urun?.ad||camDeg?.ad||S.sepet[0]?.ad||'Duşakabin',
      olcu:urunDet.olcu||null,
      cam_tipi:urunDet.cam||null,
      profil_rengi:urunDet.profil||null,
      toplam_tutar:toplam
    },
    {
      is_id:isKaydi.id,
      urun_adi:urun?.ad||camDeg?.ad||S.sepet[0]?.ad||'Duşakabin'
    },
    {is_id:isKaydi.id}
  ];
  for(const payload of payloadlar){
    const det=await sbPost('bt_dusakabin',payload);
    if(det) return det;
  }
  return null;
}

// ─── KAYDET ───
async function kaydet(durum){
  if(!S.sepet.length){toast('Sepet boş','err');return null;}
  const adInput=document.getElementById('mad').value.trim();
  const adSoyad=adInput||'Bilinmiyor';
  const tel=document.getElementById('mtel').value.trim();
  const adres=document.getElementById('madr').value.trim();
  const tarih=document.getElementById('mtar').value;
  const saat=document.getElementById('msat').value;
  const ts=Math.round(S.sepet.reduce((a,i)=>a+(parseFloat(i.sat)||0),0));

  try{
    let musteriId=seciliMusteri?.id||null;
    let kayitAdi=adSoyad;
    let isAdresi=adres||'';

    if(adSoyad!=='Bilinmiyor' || tel){
      const bag=await musteriBirlesikKaydet({adSoyad:adSoyad==='Bilinmiyor'?(seciliMusteri?musteriAdGetir(seciliMusteri):'Bilinmiyor'):adSoyad,tel,adres});
      musteriId=bag.musteriId||musteriId;
      kayitAdi=bag.adSoyad||kayitAdi;
      isAdresi=bag.isAdresi||isAdresi;
      if(seciliMusteri){
        document.getElementById('mad').value=musteriAdGetir(seciliMusteri)||document.getElementById('mad').value;
        if(!document.getElementById('mtel').value && seciliMusteri.telefon) document.getElementById('mtel').value=seciliMusteri.telefon;
      }
    }

    const aciklama=S.sepet.map(i=>[i.ad,i.det,i.not].filter(Boolean).join(' · ')).join(' | ');
    const durumDb=durum==='siparis'?'bekliyor':'teklif';
    const notPayload={
      kalemler:S.sepet,
      randevu:tarih?(tarih+' '+(saat||'')):'',
      adres:isAdresi,
      musteri_adres:seciliMusteri?.adres||adres||'',
      ortak_musteri:true,
      toplam:ts
    };
    const isPayload={
      musteri_id:musteriId||null,
      musteri_ad:kayitAdi,
      musteri_tel:telTemizle(tel)||tel||null,
      modul:'dusakabin',
      kaynak_modul:'dusakabin',
      aciklama,
      notlar:JSON.stringify(notPayload),
      adres:isAdresi||null,
      durum:durumDb,
      tarih:tarih||new Date().toISOString().split('T')[0],
      saat:saat||null,
      iscilik:ts
    };

    const isKaydi=await btIsEkle(isPayload);
    await btDusakabinDetayEkle(isKaydi);

    toast(durum==='teklif'?'Teklif kaydedildi ✓':"Sipariş Tamir Defteri'ne gönderildi ✓");
    if(durum==='siparis'){
      S.sepet=[];rSepet();
      setTimeout(()=>{ sw('kayitlar',document.querySelectorAll('.ttab')[1]); },600);
    }
    return isKaydi;
  }catch(e){
    console.error(e);
    toast('Kayıt hatası: '+(e.message||'Bilinmeyen hata'),'err');
    return null;
  }
}

// ─── TEKLİF MODAL ───
async function teklifModalAc(){
  if(!S.sepet.length){toast('Sepet boş','err');return;}
  const ad=document.getElementById('mad').value.trim()||'Değerli Müşterimiz';
  const tel=document.getElementById('mtel').value.trim();
  const adres=document.getElementById('madr').value.trim();
  const tarih=document.getElementById('mtar').value;
  const ts=S.sepet.reduce((a,i)=>a+i.sat,0);
  let tarihStr='';
  if(tarih){const d=new Date(tarih);tarihStr=d.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});}

  document.getElementById('teklif-icerik').innerHTML=`
    <div style="font-size:16px;font-weight:800;color:var(--ac);margin-bottom:12px">🚿 Biga Duşakabin<br>
      <span style="font-size:10px;color:var(--tx3);font-weight:400">Teklif Formu</span>
    </div>
    <div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--bd)">
      <div><b>${ad}</b></div>
      ${tel?`<div>${tel}</div>`:''}
      ${adres?`<div>${adres}</div>`:''}
      ${tarihStr?`<div style="color:var(--ac)">📅 ${tarihStr}</div>`:''}
    </div>
    ${S.sepet.map((it,i)=>`
      <div style="padding:7px 0;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;align-items:flex-start">
        <div style="flex:1">
          <span style="color:var(--tx3)">${i+1}.</span> <b>${it.ad}</b>
          ${it.det?`<div style="font-size:10px;color:var(--tx3);margin-top:2px">${it.det}</div>`:''}
          ${it.not?`<div style="font-size:10px;color:var(--tx3)">${it.not}</div>`:''}
        </div>

      </div>`).join('')}
    <div style="margin-top:10px;display:flex;justify-content:space-between;font-size:16px;font-weight:800">
      <span>TOPLAM</span><span style="color:var(--ac)">${fmt(ts)}</span>
    </div>
    <div style="font-size:10px;color:var(--tx3);margin-top:8px">✓ Montaj dahil · ✓ Yerinde ölçüm · 15 gün geçerli</div>`;

  document.getElementById('teklif-modal').classList.add('open');
  await kaydet('teklif');
}

function teklifKapat(e){
  if(!e||e.target===document.getElementById('teklif-modal'))
    document.getElementById('teklif-modal').classList.remove('open');
}

function teklifWAMusteri(){
  const ad=document.getElementById('mad').value.trim()||'Değerli Müşterimiz';
  const tel=document.getElementById('mtel').value.trim();
  if(!tel){toast('Müşteri telefonu girilmemiş','err');return;}
  const ts=S.sepet.reduce((a,i)=>a+i.sat,0);
  let msg='🚿 *BİGA DUŞAKABIN*\n*TEKLİF FORMU*\n──────────────────\n\n';
  msg+=`👤 ${ad}\n`;
  if(tel) msg+=`📞 ${tel}\n`;
  msg+='\n';
  S.sepet.forEach((it,i)=>{
    msg+=`${i+1}. *${it.ad}*\n`;
    if(it.det) msg+=`   ${it.det}\n`;
    if(it.not) msg+=`   Not: ${it.not}\n`;
    msg+=`\n`; 
  });
  msg+=`──────────────────\n💰 *${fmt(ts)}*\n\n▪ Montaj dahildir.\n▪ 15 gün geçerlidir.\n\nBiga Duşakabin\nbigadusakabin.com\n0541 345 00 17`;
  window.open(`https://wa.me/90${tel.replace(/^0/,'').replace(/\s/g,'')}?text=${encodeURIComponent(msg)}`,'_blank');
}

function waToptan(){
  if(!S.sepet.length){toast('Sepet boş','err');return;}
  const urunler=S.sepet.filter(i=>i.tip==='urun'||i.tip==='camDeg');
  if(!urunler.length){toast('Ürün kalemi yok','err');return;}
  const wa=localStorage.getItem('dk-wa')||'05413450017';
  const mad=document.getElementById('mad').value.trim()||'Belirtilmedi';
  let msg='📦 *BİGA DUŞAKABIN*\n*TEDARİKÇİ SİPARİŞ FORMU*\n━━━━━━━━━━━━━━━━━━━━\n\n';
  msg+=`👤 Müşteri: ${mad}\n\n`;
  urunler.forEach((p,i)=>{
    if(urunler.length>1) msg+=`*${i+1}. ÜRÜN*\n`;
    msg+=`📦 Ürün: ${p.ad}\n`;
    if(p.det) msg+=`${p.det}\n`;
    if(p.not) msg+=`Not: ${p.not}\n`;
    if(i<urunler.length-1) msg+=`\n`;
  });
  msg+=`\n━━━━━━━━━━━━━━━━━━━━\n\n⚠️ Belirtilen ölçüler net üretim ölçüsüdür.\n\nBiga Duşakabin\n0541 345 00 17`;
  window.open(`https://wa.me/90${wa.replace(/^0/,'').replace(/\s/g,'')}?text=${encodeURIComponent(msg)}`,'_blank');
}

function teklifKopyala(){
  const el=document.getElementById('teklif-icerik');
  navigator.clipboard.writeText(el.innerText||el.textContent)
    .then(()=>toast('Kopyalandı ✓')).catch(()=>toast('Kopyalanamadı','err'));
}

// ─── KAYITLAR ───
async function rKayit(f){
  const el=document.getElementById('kl');
  el.innerHTML='<div style="color:var(--tx3);font-size:12px;padding:20px;text-align:center">Yükleniyor...</div>';
  let sorgu='kategori=eq.dusakabin&order=id.desc&limit=50';
  if(f!=='tümü') sorgu+=`&durum=eq.${f}`;
  const data=await sbGet('bt_isler',sorgu);
  const bMap={teklif:'b-teklif',siparis:'b-siparis',tamamlandi:'b-tamamlandi'};
  const lMap={teklif:'Teklif',siparis:'Sipariş',tamamlandi:'Tamamlandı'};
  if(!data.length){el.innerHTML='<div style="color:var(--tx3);font-size:12px;padding:20px;text-align:center">Kayıt yok</div>';return;}
  el.innerHTML=data.map(k=>`
    <div class="ki">
      <div class="kit"><div class="kim">${k.musteri_ad||'—'}</div><span class="badge ${bMap[k.durum]||'b-teklif'}">${lMap[k.durum]||k.durum}</span></div>
      <div class="kidet">${k.musteri_tel||''} ${k.tarih?'· '+k.tarih:''}</div>
      <div class="kidet" style="color:var(--tx3);font-size:10px">${(k.aciklama||'').slice(0,90)}${(k.aciklama||'').length>90?'...':''}</div>
      <div class="kib"><div class="kit2">${fmt(k.toplam_tutar||0)}</div><div style="font-size:10px;color:var(--tx3)">${k.tarih||''}</div></div>
    </div>`).join('');
}

function filt(f,el){document.querySelectorAll('.fb').forEach(b=>b.classList.remove('on'));el.classList.add('on');rKayit(f);}

// ─── GORSEL ───
function gorselAc(url,ad,fiyat){
  if(!url){toast('Görsel yok','err');return;}
  document.getElementById('gorsel-baslik').textContent=ad;
  document.getElementById('gorsel-img').src=url;
  document.getElementById('gorsel-alt').textContent='Satış: '+fiyat;
  document.getElementById('gorsel-modal').classList.add('open');
}
function gorselKapat(e){
  if(!e||e.target===document.getElementById('gorsel-modal'))
    document.getElementById('gorsel-modal').classList.remove('open');
}

// ─── AYARLAR ───
function ayarlarRender(){
  const wa=localStorage.getItem('dk-wa')||'';
  const waad=localStorage.getItem('dk-waad')||'';
  document.getElementById('adwa').value=wa;
  document.getElementById('adwaad').value=waad;

  const modelSatirlari=(liste,key)=> (DB[key]||[]).map((m,i)=>`
    <div style="display:grid;grid-template-columns:1.4fr 1.6fr 90px 90px 70px;gap:8px;align-items:center;margin-bottom:8px;background:var(--s3);border-radius:var(--rs);padding:8px">
      <input class="at-inp" value="${m.ad}" id="${key}-ad-${i}" placeholder="Model adı">
      <textarea class="at-inp" id="${key}-olcu-${i}" placeholder="80x80: 11000&#10;90x90: 12500" style="min-height:66px;resize:vertical">${olcuMetniYap(m.olculer)}</textarea>
      <input class="at-inp" type="number" value="${urunBaslangicFiyati(m)}" id="${key}-sat-${i}" placeholder="Başlangıç">
      <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--tx2)"><input type="checkbox" id="${key}-aktif-${i}" ${m.aktif!==false?'checked':''}> Aktif</label>
      <button class="sil-btn" onclick="${key}ModelSil(${i})">✕</button>
      <input class="at-inp" value="${m.url||''}" id="${key}-url-${i}" placeholder="Görsel URL" style="grid-column:1 / span 5">
    </div>`).join('')+
    `<button class="btn-kaydet" onclick="${key}Kaydet()">💾 Kaydet</button>`;

  document.getElementById('mika-liste').innerHTML=modelSatirlari(DB.mika,'mika');
  document.getElementById('cam-liste').innerHTML=modelSatirlari(DB.cam,'cam');

  document.getElementById('camDeg-liste').innerHTML=DB.camDeg.map((a,i)=>`
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
      <input class="at-inp" value="${a.ad}" id="cd-ad-${i}" style="flex:2">
      <input class="at-inp" type="number" value="${a.sat}" id="cd-sat-${i}" placeholder="Satış" style="width:110px">
      <button class="sil-btn" onclick="cdSil(${i})">✕</button>
    </div>`).join('')+`<button class="btn-kaydet" onclick="cdKaydet()">💾 Kaydet</button>`;

  document.getElementById('tamir-liste').innerHTML=DB.tamir.map((t,i)=>`
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
      <input class="at-inp" value="${t.ad}" id="tamir-ad-${i}" style="flex:2">
      <input class="at-inp" type="number" value="${t.sat}" id="tamir-sat-${i}" placeholder="Satış" style="width:100px">
      <button class="sil-btn" onclick="tamirSilA(${i})">✕</button>
    </div>`).join('')+`<button class="btn-kaydet" onclick="tamirKaydet()">💾 Kaydet</button>`;

  document.getElementById('profil-liste').innerHTML=DB.profilRenkleri.map((r,i)=>`
    <div style="display:grid;grid-template-columns:18px 1fr 80px 70px 60px;gap:8px;align-items:center;margin-bottom:6px">
      <div style="width:18px;height:18px;border-radius:50%;background:${r.hex};border:1px solid var(--bd2)"></div>
      <input class="at-inp" value="${r.ad}" id="pr-ad-${i}">
      <input class="at-inp" type="number" value="${r.fark||0}" id="pr-fark-${i}" placeholder="Fark">
      <input class="at-inp" type="color" value="${r.hex}" id="pr-hex-${i}" style="width:50px;height:32px;padding:2px">
      <button class="sil-btn" onclick="prSil(${i})">✕</button>
      <label style="grid-column:2 / span 4;display:flex;align-items:center;gap:6px;font-size:11px;color:var(--tx2)"><input type="checkbox" id="pr-aktif-${i}" ${r.aktif!==false?'checked':''}> Aktif</label>
    </div>`).join('')+`<button class="btn-kaydet" onclick="prKaydet()">💾 Kaydet</button>`;

  document.getElementById('cam-tipi-liste').innerHTML=DB.camTipleri.map((c,i)=>`
    <div style="display:grid;grid-template-columns:1fr 100px 70px 60px;gap:8px;align-items:center;margin-bottom:6px">
      <input class="at-inp" value="${c.ad}" id="ct-ad-${i}">
      <input class="at-inp" type="number" value="${c.fark||0}" id="ct-fark-${i}" placeholder="Fark">
      <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--tx2)"><input type="checkbox" id="ct-aktif-${i}" ${c.aktif!==false?'checked':''}> Aktif</label>
      <button class="sil-btn" onclick="ctSil(${i})">✕</button>
    </div>`).join('')+`<button class="btn-kaydet" onclick="ctKaydet()">💾 Kaydet</button>`;

  document.getElementById('ek-hizmet-liste').innerHTML=DB.ekHizmetler.map((e,i)=>`
    <div style="display:grid;grid-template-columns:1fr 110px 70px 60px;gap:8px;align-items:center;margin-bottom:6px">
      <input class="at-inp" value="${e.ad}" id="eh-ad-${i}">
      <input class="at-inp" type="number" value="${e.varsayilan||0}" id="eh-var-${i}" placeholder="Varsayılan">
      <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--tx2)"><input type="checkbox" id="eh-aktif-${i}" ${e.aktif!==false?'checked':''}> Aktif</label>
      <button class="sil-btn" onclick="ehSil(${i})">✕</button>
    </div>`).join('')+`<button class="btn-kaydet" onclick="ehKaydet()">💾 Kaydet</button>`;
}
function svWa(){
  localStorage.setItem('dk-wa',document.getElementById('adwa').value);
  localStorage.setItem('dk-waad',document.getElementById('adwaad').value);
  toast('Kaydedildi ✓');
}

function mikaKaydet(){
  DB.mika.forEach((m,i)=>{
    m.ad=document.getElementById('mika-ad-'+i)?.value||m.ad;
    m.url=document.getElementById('mika-url-'+i)?.value||'';
    m.sat=parseFloat(document.getElementById('mika-sat-'+i)?.value)||m.sat||0;
    m.olculer=parseOlcuMetni(document.getElementById('mika-olcu-'+i)?.value,m.sat);
    m.aktif=document.getElementById('mika-aktif-'+i)?.checked!==false;
  });
  dbKaydet();renderEkHizmetSecenekleri();toast('Kaydedildi ✓');
}
function mikaModelSil(i){DB.mika.splice(i,1);dbKaydet();ayarlarRender();}
function mikaEkle(){
  const ad=document.getElementById('yeni-mika-ad').value.trim();
  const sat=parseFloat(document.getElementById('yeni-mika-sat').value)||0;
  if(!ad){toast('Model adı girin','err');return;}
  DB.mika.push(ensureProductShape({id:'mika-'+Date.now(),ad,url:'',sat,aktif:true,olculer:[{etiket:'Standart',fiyat:sat}] }));
  dbKaydet();ayarlarRender();
  document.getElementById('yeni-mika-ad').value='';
  document.getElementById('yeni-mika-sat').value='';
  toast('Eklendi ✓');
}

function camKaydet(){
  DB.cam.forEach((m,i)=>{
    m.ad=document.getElementById('cam-ad-'+i)?.value||m.ad;
    m.url=document.getElementById('cam-url-'+i)?.value||'';
    m.sat=parseFloat(document.getElementById('cam-sat-'+i)?.value)||m.sat||0;
    m.olculer=parseOlcuMetni(document.getElementById('cam-olcu-'+i)?.value,m.sat);
    m.aktif=document.getElementById('cam-aktif-'+i)?.checked!==false;
  });
  dbKaydet();renderEkHizmetSecenekleri();toast('Kaydedildi ✓');
}
function camModelSil(i){DB.cam.splice(i,1);dbKaydet();ayarlarRender();}
function camEkle(){
  const ad=document.getElementById('yeni-cam-ad').value.trim();
  const sat=parseFloat(document.getElementById('yeni-cam-sat').value)||0;
  if(!ad){toast('Model adı girin','err');return;}
  DB.cam.push(ensureProductShape({id:'cam-'+Date.now(),ad,url:'',sat,aktif:true,olculer:[{etiket:'Standart',fiyat:sat}] }));
  dbKaydet();ayarlarRender();
  document.getElementById('yeni-cam-ad').value='';
  document.getElementById('yeni-cam-sat').value='';
  toast('Eklendi ✓');
}

function cdKaydet(){
  DB.camDeg.forEach((a,i)=>{
    a.ad=document.getElementById('cd-ad-'+i)?.value||a.ad;
    a.sat=parseFloat(document.getElementById('cd-sat-'+i)?.value)||0;
  });
  dbKaydet();toast('Kaydedildi ✓');
}
function cdSil(i){DB.camDeg.splice(i,1);dbKaydet();ayarlarRender();}
function cdEkle(){
  const ad=document.getElementById('yeni-cd-ad').value.trim();
  const sat=parseFloat(document.getElementById('yeni-cd-sat').value)||0;
  if(!ad){toast('Aralık adı girin','err');return;}
  DB.camDeg.push({id:'cd'+Date.now(),ad,sat});
  dbKaydet();ayarlarRender();
  document.getElementById('yeni-cd-ad').value='';
  document.getElementById('yeni-cd-sat').value='';
  toast('Eklendi ✓');
}

function tamirKaydet(){
  DB.tamir.forEach((t,i)=>{
    t.ad=document.getElementById('tamir-ad-'+i)?.value||t.ad;
    t.sat=parseFloat(document.getElementById('tamir-sat-'+i)?.value)||0;
  });
  dbKaydet();toast('Kaydedildi ✓');
}
function tamirSilA(i){DB.tamir.splice(i,1);dbKaydet();ayarlarRender();}
function tamirEkle(){
  const ad=document.getElementById('yeni-tamir-ad').value.trim();
  const sat=parseFloat(document.getElementById('yeni-tamir-sat').value)||0;
  if(!ad){toast('İşlem adı girin','err');return;}
  DB.tamir.push({id:'t'+Date.now(),ad,sat});
  dbKaydet();ayarlarRender();
  document.getElementById('yeni-tamir-ad').value='';
  document.getElementById('yeni-tamir-sat').value='';
  toast('Eklendi ✓');
}

function prKaydet(){
  DB.profilRenkleri.forEach((r,i)=>{
    r.ad=document.getElementById('pr-ad-'+i)?.value||r.ad;
    r.hex=document.getElementById('pr-hex-'+i)?.value||r.hex;
    r.fark=parseFloat(document.getElementById('pr-fark-'+i)?.value)||0;
    r.aktif=document.getElementById('pr-aktif-'+i)?.checked!==false;
  });
  dbKaydet();toast('Kaydedildi ✓');
}
function prSil(i){DB.profilRenkleri.splice(i,1);dbKaydet();ayarlarRender();}
function prEkle(){
  const ad=document.getElementById('yeni-pr-ad').value.trim();
  const hex=document.getElementById('yeni-pr-hex').value;
  if(!ad){toast('Renk adı girin','err');return;}
  DB.profilRenkleri.push({ad,hex,fark:0,aktif:true});
  dbKaydet();ayarlarRender();
  document.getElementById('yeni-pr-ad').value='';
  toast('Eklendi ✓');
}
function ctKaydet(){
  DB.camTipleri.forEach((c,i)=>{
    c.ad=document.getElementById('ct-ad-'+i)?.value||c.ad;
    c.fark=parseFloat(document.getElementById('ct-fark-'+i)?.value)||0;
    c.aktif=document.getElementById('ct-aktif-'+i)?.checked!==false;
  });
  dbKaydet();renderEkHizmetSecenekleri();toast('Kaydedildi ✓');
}
function ctSil(i){DB.camTipleri.splice(i,1);dbKaydet();ayarlarRender();}
function ctEkle(){
  const ad=document.getElementById('yeni-ct-ad').value.trim();
  const fark=parseFloat(document.getElementById('yeni-ct-fark').value)||0;
  if(!ad){toast('Cam tipi adı girin','err');return;}
  DB.camTipleri.push({ad,fark,aktif:true});
  dbKaydet();ayarlarRender();
  document.getElementById('yeni-ct-ad').value='';
  document.getElementById('yeni-ct-fark').value='';
  toast('Eklendi ✓');
}
function ehKaydet(){
  DB.ekHizmetler.forEach((e,i)=>{
    e.ad=document.getElementById('eh-ad-'+i)?.value||e.ad;
    e.varsayilan=parseFloat(document.getElementById('eh-var-'+i)?.value)||0;
    e.aktif=document.getElementById('eh-aktif-'+i)?.checked!==false;
  });
  dbKaydet();renderEkHizmetSecenekleri();toast('Kaydedildi ✓');
}
function ehSil(i){DB.ekHizmetler.splice(i,1);dbKaydet();ayarlarRender();}
function ehEkle(){
  const ad=document.getElementById('yeni-eh-ad').value.trim();
  const varsayilan=parseFloat(document.getElementById('yeni-eh-var').value)||0;
  if(!ad){toast('Hizmet adı girin','err');return;}
  DB.ekHizmetler.push({ad,varsayilan,aktif:true});
  dbKaydet();ayarlarRender();
  document.getElementById('yeni-eh-ad').value='';
  document.getElementById('yeni-eh-var').value='';
  toast('Eklendi ✓');
}
renderEkHizmetSecenekleri();
