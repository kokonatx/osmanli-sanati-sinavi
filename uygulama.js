{
const KONU=[["Osmanlı'nın Doğuşu","#8f3a26","19_0"],["Erken Osmanlı Yapıları","#9a4a1c","13_1"],["Klasik Dönem ve Külliye","#1b4a9c","38_0"],["Büyük Camiler ve Kavramlar","#34408f","50_0"],["Minyatürün Doğuşu","#7d5510","61.2_0"],["Matrakçı ve Büyük Şenlik","#1d6a4d","73_0"],["Levni ve Minyatürün Sonu","#a5283f","88_1"],["Lale Devri","#0f6672","101_0"],["Boğaziçi ve Asker Ressamlar","#245a78","110_0"],["Osman Hamdi ve Kuşağı","#5f2d70","139_0"]];
// dizideki videolar: konu sırasıyla aynı. [ad, süre (sn), bağlantı]. Video internete yüklenirse bağlantıyı üçüncü alana yaz.
const VIDEO=[["Osmanlı'nın Doğuşu ve Erken Mimari",333,""],["Erken Osmanlı Yapıları Turu",308,""],["Klasik Dönem ve Fatih Külliyesi",356,""],["Süleymaniye, Selimiye, Sultanahmet",339,""],["Osmanlı Minyatürü: Doğuş ve Yükseliş",393,""],["Matrakçı Nasuh ve Büyük Şenlik",473,""],["Levni ve Minyatürün Vedası",223,""],["Batıya Açılan Kapı: Lale Devri",294,""],["Boğaziçi Ressamları ve Asker Ressamlar",472,""],["Üç Ressam ve Osman Hamdi Bey",552,""]];
const dk=s=>(s/60|0)+':'+String(s%60).padStart(2,'0');
// en çok yanlış gelen iki video. Eşitlikte önce yanlış oranına, sonra geçmişte biriken yanlışlara bakar
function oner(l){return VIDEO.map((v,t)=>{const q=l.filter(r=>r.q.t===t),y=q.filter(r=>r.c!==0);return{t,v,y,o:q.length?y.length/q.length:0,g:yanlislar().filter(x=>x.t===t).length}}).filter(a=>a.y.length).sort((a,b)=>b.y.length-a.y.length||b.o-a.o||b.g-a.g||a.t-b.t).slice(0,2)}
function videoKart(a,i){const m=new Map;for(const {q} of a.y){const e=m.get(q.b)||{n:0,z:q.z};e.n++;e.z=Math.min(e.z,q.z);m.set(q.b,e)}
  const k=[...m].sort((x,y)=>y[1].n-x[1].n||x[1].z-y[1].z).slice(0,4).sort((x,y)=>x[1].z-y[1].z),[ad,sn,u]=a.v;
  return`<article class="vid" style="background:${KONU[a.t][1]}"><img src="g/${KONU[a.t][2]}.webp" alt=""><div><small>${i?'Sonra bunu izle':'Önce bunu izle'}</small><h3>${a.t+1}. bölüm: ${ad}</h3><p>${a.y.length} yanlışın bu videodan. Süresi ${dk(sn)}.</p></div><ul>${k.map(([b,e])=>`<li><b>${dk(e.z)}</b><span>${esc(b)}</span></li>`).join('')}</ul>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">Videoyu aç</a>`:''}</article>`}
const S=window.SORULAR,BY=Object.fromEntries(S.map(q=>[q.id,q])),$=(s,k=document)=>k.querySelector(s),app=$('#app'),sheet=$('#sheet');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const kar=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={x:svg('<path d="M6 6l12 12M18 6L6 18"/>'),ok:svg('<path d="M4 12.5l5.5 5.5L20 7"/>'),git:svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),ses:svg('<path d="M4 9.5v5h4l5 4v-13l-5 4zM17 9a4 4 0 010 6"/>'),sus:svg('<path d="M4 9.5v5h4l5 4v-13l-5 4zM17 9.5l5 5M22 9.5l-5 5"/>'),buy:svg('<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>')};
const KAP=c=>`<svg class="${c||''}" viewBox="0 0 64 36" aria-hidden="true"><path d="M14 27l-3 8h7l2-7zM40 27l1 8h7l-2-9z" fill="#7fae5a"/><path d="M48 22c3-1 4-8 9-8 4 0 6 3 6 6s-3 5-6 5l-9 3zM10 27l-8 2 7-6z" fill="#96c46c"/><path d="M7 28C8 12 18 4 29 4s21 9 22 24z" fill="#c9863b"/><path d="M7 28C8 12 18 4 29 4c-6 6-9 14-9 24z" fill="#a9682a"/><path d="M29 7l8 6-3 9H24l-3-9z" fill="#e9b768"/><rect x="6" y="25" width="46" height="4.5" rx="2.2" fill="#8b521d"/><circle cx="58" cy="18.500" r="1.400" fill="#1b2a14"/></svg>`;
// kayıt
let K={y:{},d:{},ses:1,o:null};
try{K={...K,...JSON.parse(localStorage.osmanliSinav||'{}')}}catch(e){}
if(K.o&&!K.o.l.every(x=>BY[x.id]))K.o=null;
const yaz=()=>{try{localStorage.osmanliSinav=JSON.stringify(K)}catch(e){}};
// his: ses, titreşim, konfeti
let ac;
const nota=(f,t=0,s=.14,g=.05,tip='triangle')=>{if(!K.ses)return;try{ac=ac||new AudioContext;ac.resume();const o=ac.createOscillator(),v=ac.createGain(),n=ac.currentTime+t;o.type=tip;o.frequency.value=f;v.gain.setValueAtTime(g,n);v.gain.exponentialRampToValueAtTime(.0001,n+s);o.connect(v).connect(ac.destination);o.start(n);o.stop(n+s)}catch(e){}};
const titre=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const konfeti=()=>{if(az)return;const c=$('#konfeti'),x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,r=['#ff6a4d','#1fa5a8','#e9b768','#1b4a9c','#fff'];let p=Array.from({length:110},()=>({x:W/2,y:H*.32,a:(Math.random()-.5)*15,b:-Math.random()*14-3,s:5+Math.random()*7,r:Math.random()*6,c:r[Math.random()*5|0]})),t=0;(function f(){x.clearRect(0,0,W,H);for(const q of p){q.x+=q.a;q.y+=q.b;q.b+=.42;q.a*=.985;q.r+=.15;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.c;x.fillRect(-q.s/2,-q.s/2,q.s,q.s*.6);x.restore()}++t<170?requestAnimationFrame(f):x.clearRect(0,0,W,H)})()};
const renk=c=>{document.documentElement.style.setProperty('--k',c);$('meta[name=theme-color]').content=c};
const kapat=()=>{sheet.className='';sheet.innerHTML='';sheet.inert=true};
const yanlislar=()=>S.filter(q=>K.y[q.id]);
let ekran='ana';

function ana(){
  ekran='ana';kapat();renk('#0f5a66');document.body.classList.remove('metinac');
  const ys=yanlislar().length,gs=S.filter(q=>q.i).length,o=K.o;
  app.innerHTML=`<header class="kapak k"><div class="ic"><div><h1>Osmanlı Sanatı Sınavı</h1><p>${S.length} soru, ${gs} görselli. Yanlış yaparsan seçtiğin şıkkın aslında ne olduğunu da öğrenirsin.</p></div><img class="tablo" src="g/134_0.webp" alt="Osman Hamdi Bey'in Kaplumbağa Terbiyecisi tablosu"></div><div class="yol"></div>${KAP('kap')}</header>
  <div class="liste">${o?`<button class="ana" data-m="devam"><span>Kaldığın yerden devam et<small>${o.s} / ${o.l.length} soru çözüldü</small></span>${I.git}</button>`:`<button class="ana" data-m="hizli"><span>Hızlı sınavı başlat<small>Her konudan karışık 20 soru</small></span>${I.git}</button>`}
  <div class="modlar">${o?'<button data-m="hizli"><b>20</b>Yeni hızlı sınav</button>':`<button data-m="gorsel"><b>${gs}</b>Görselli sorular</button>`}<button data-m="hepsi"><b>${S.length}</b>Tüm sorular</button><button data-m="yanlis" ${ys?'':'disabled'}><b>${ys}</b>Yanlışlarım</button></div>
  <h2>Konu seç</h2><div class="konular">${KONU.map(([a,c,g],t)=>{const q=S.filter(x=>x.t===t),d=q.filter(x=>K.d[x.id]).length;return`<button class="konu" data-t="${t}" style="background:${c};color:#fff;--w:${d/q.length*100}%"><img src="g/${g}.webp" alt="" loading="lazy"><div><b>${a}</b><i></i></div><span>${d}/${q.length}</span></button>`}).join('')}</div>
  <div class="dip"><span>İlerlemen yalnız bu cihazda saklanır.</span>${Object.keys(K.d).length+ys?'<button data-m="sifir">İlerlemeyi sıfırla</button>':''}</div></div>`;
  scrollTo(0,0);
}
function basla(qs,ad){if(!qs.length)return;K.o={ad,s:0,seri:0,l:qs.map(q=>({id:q.id,p:kar([0,1,2,3,4])}))};yaz();soru()}
function hizli(){const g=kar(KONU.map((_,t)=>t)).flatMap(t=>kar(S.filter(q=>q.t===t)).slice(0,2));return kar(g)}

function soru(){
  ekran='soru';kapat();const o=K.o;if(o.s>=o.l.length)return sonuc();
  const r=o.l[o.s],q=BY[r.id],n=o.l.length;renk(KONU[q.t][1]);document.body.classList.toggle('metinac',!q.i);
  app.innerHTML=`<div class="sinav k ${q.i?'':'metin'}"><div class="ust"><button data-m="cik" aria-label="Ana ekrana dön">${I.x}</button><div class="ray" style="--p:${o.s/n*100}%"><i style="width:${o.s/n*100}%"></i>${KAP().replace('<svg','<svg style="left:'+o.s/n*100+'%"')}</div><span class="say">${o.s+1}/${n}</span><button data-m="ses" aria-label="Sesi aç ya da kapat">${K.ses?I.ses:I.sus}</button></div>
  <div class="sahne">${q.i?`<button class="res" data-m="buyut" aria-label="Görseli büyüt"><img src="g/${q.i}.webp" width="${q.w}" height="${q.h}" alt="Soru görseli"><span>${I.buy}</span></button>`:`<span class="etiket">${KONU[q.t][0]}</span>`}</div>
  <div class="kart"><div><h2 tabindex="-1">${esc(q.q)}</h2>${r.p.map((x,i)=>`<button class="sik" style="--n:${i}" data-s="${x}"><b>${'ABCDE'[i]}</b><span>${esc(q.o[x][0])}</span><em></em></button>`).join('')}</div></div></div>`;
  scrollTo(0,0);$('.kart h2').focus({preventScroll:true});
  const s=o.l[o.s+1]&&BY[o.l[o.s+1].id];if(s&&s.i)new Image().src=`g/${s.i}.webp`;
  if(r.c!=null)goster(r.c,1);
}
const ovgu=['Doğru!','Harika!','Aynen öyle!','Tam isabet!','Süper!'];
function goster(x,eski){
  const o=K.o,r=o.l[o.s],q=BY[r.id],ok=x===0;
  if(!eski){r.c=x;if(ok){o.seri++;K.d[q.id]=1;delete K.y[q.id]}else{o.seri=0;K.y[q.id]=1;delete K.d[q.id]}yaz();
    if(ok){titre(18);nota(660);nota(990,.09,.22)}else{titre([30,50,30]);nota(210,0,.2,.045);nota(165,.11,.26,.045)}}
  for(const b of app.querySelectorAll('.sik')){const y=+b.dataset.s;b.disabled=true;b.classList.add(y===0?'d':y===x?'y':'sol');b.lastElementChild.innerHTML=y===0?I.ok:y===x?I.x:''}
  const n=o.l.length,w=(o.s+1)/n*100;$('.ray i').style.width=w+'%';$('.ray svg').style.left=w+'%';$('.ray').classList.add('adim');
  const dg=[1,2,3,4].filter(y=>y!==x);
  sheet.inert=false;sheet.innerHTML=`<div class="govde"><h3>${ok?(o.seri>=3?o.seri+' doğru üst üste!':ovgu[o.s%5]):'Olmadı ama öğrendin'}</h3>
  ${ok?'':`<div class="kutu yn"><small>Senin seçtiğin aslında ne?</small><b>${esc(q.o[x][0])}</b><p>${esc(q.o[x][1])}</p></div>`}
  <div class="kutu dg"><small>Doğru cevap</small><b>${esc(q.o[0][0])}</b><p>${esc(q.e)}</p></div>${q.c?`<p class="kap">Görsel: ${esc(q.c)}</p>`:''}
  <details><summary>Diğer şıklar neydi?</summary>${dg.map(y=>`<div class="kutu"><b>${esc(q.o[y][0])}</b><p>${esc(q.o[y][1])}</p></div>`).join('')}</details></div>
  <div class="alt-bar"><button class="alt" data-m="ileri">${o.s+1<n?'Devam':'Sonucu gör'}</button></div>`;
  sheet.className=ok?'':'y';
  setTimeout(()=>{if(ekran!=='soru'||!sheet.innerHTML)return;sheet.classList.add('ac');const k=$('.kart');if(innerWidth<900||!q.i)k.style.paddingBottom=sheet.offsetHeight+16+'px';
    const b=$('.sik.y')||$('.sik.d'),a=b.getBoundingClientRect().bottom,l=innerHeight-sheet.offsetHeight-12;if(a>l)scrollBy({top:a-l,behavior:az?'auto':'smooth'})},eski?0:ok?260:420);
}
function ileri(){if(ekran!=='soru'||K.o.l[K.o.s].c==null)return;titre(8);nota(520,0,.06,.025);K.o.s++;yaz();soru()}

function sonuc(){
  ekran='sonuc';kapat();document.body.classList.remove('metinac');const o=K.o;K.o=null;yaz();
  const l=o.l.map(r=>({...r,q:BY[r.id]})),d=l.filter(r=>r.c===0).length,y=l.filter(r=>r.c!==0),p=Math.round(d/l.length*100);son={y,p,d,n:l.length};const on=oner(l);
  renk(p>=70?'#0b6a55':p>=45?'#0f5a66':'#8f3a26');
  app.innerHTML=`<header class="puan k">${KAP('kap')}<b>${p}</b><p>${l.length} sorudan ${d} doğru. ${p>=90?'Bu konu sende!':p>=70?'Çok iyi gidiyorsun.':p>=45?'Temel tamam, yanlışlarını bir kez daha çöz.':'Yanlışlarını okuyup yeniden dene, hızla artar.'}</p></header>
  <div class="liste"><div class="dug">${y.length?`<button class="ana" data-m="tekrar"><span>Yanlışları tekrar çöz<small>${y.length} soru</small></span>${I.git}</button>`:''}<button class="iki" data-m="ana">Ana ekran</button><button class="iki" data-m="paylas">Arkadaşına gönder</button></div>
  ${on.length?`<section><h2>${on.length>1?'Sana önerim: bu iki video':'Sana önerim: bu video'}</h2><div class="vidler">${on.map(videoKart).join('')}</div></section>`:'<section><h2>Hiç yanlışın yok</h2><p>Video önermeme gerek kalmadı. İstersen tüm soruları dene.</p></section>'}
  <section><h2>Konulara göre</h2>${KONU.map(([a,c],t)=>{const q=l.filter(r=>r.q.t===t),k=q.filter(r=>r.c===0).length;return q.length?`<div class="sat" style="--c:light-dark(${c},color-mix(in srgb,${c} 55%,#fff));--w:${k/q.length*100}%"><span>${a}</span><span>${k}/${q.length}</span><i></i></div>`:''}).join('')}</section>
  ${y.length?`<section><h2>Yanlışların</h2><div class="yan">${y.map(({q,c})=>`<article>${q.i?`<img src="g/${q.i}.webp" alt="" loading="lazy">`:''}<h3>${esc(q.q)}</h3><p class="d1">${esc(q.o[0][0])}</p><p>${esc(q.e)}</p><p class="y1"><b>${esc(q.o[c][0])}:</b> ${esc(q.o[c][1])}</p><p class="yer">Videoda: ${q.t+1}. bölüm, ${dk(q.z)}</p></article>`).join('')}</div></section>`:''}</div>`;
  scrollTo(0,0);if(p>=70){konfeti();[523,659,784,1046].forEach((f,i)=>nota(f,i*.11,.3))}
}
let son,sil=0;
async function paylas(b){const u=location.href.split('#')[0],t=`Osmanlı Sanatı Sınavı'nda ${son.n} sorudan ${son.d} doğru yaptım. Sen de dene:`;try{if(navigator.share)return await navigator.share({title:'Osmanlı Sanatı Sınavı',text:t,url:u});await navigator.clipboard.writeText(t+' '+u);b.textContent='Bağlantı kopyalandı'}catch(e){if(e.name!=='AbortError')b.textContent=u}}
const is={devam:soru,hizli:()=>basla(hizli(),'Hızlı'),gorsel:()=>basla(kar(S.filter(q=>q.i)),'Görsel'),hepsi:()=>basla(kar(S),'Hepsi'),yanlis:()=>basla(kar(yanlislar()),'Yanlış'),tekrar:()=>basla(kar(son.y.map(r=>r.q)),'Tekrar'),ana,cik:ana,ileri,paylas,
 ses:b=>{K.ses=K.ses?0:1;yaz();b.innerHTML=K.ses?I.ses:I.sus;nota(660)},
 buyut:()=>{const z=$('#zoom');$('img',z).src=$('.sahne img').src;$('img',z).className='';z.showModal()},
 sifir:b=>{if(!sil){sil=1;b.textContent='Emin misin? Silmek için tekrar dokun';setTimeout(()=>{sil=0;if(b.isConnected)b.textContent='İlerlemeyi sıfırla'},3500);return}sil=0;K.y={};K.d={};K.o=null;yaz();ana()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.m)is[d.m](b);else if(d.t)basla(kar(S.filter(q=>q.t===+d.t)),KONU[d.t][0]);else if(d.s&&K.o&&K.o.l[K.o.s].c==null)goster(+d.s)});
$('#zoom').addEventListener('click',e=>{if(e.target.tagName==='IMG')e.target.classList.toggle('b');else $('#zoom').close()});
document.addEventListener('keydown',e=>{if(ekran!=='soru'||$('#zoom').open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),i='abcde'.includes(k)?'abcde'.indexOf(k):+k-1,b=app.querySelectorAll('.sik')[i];if(b&&!b.disabled)b.click();else if(e.key==='Enter'&&sheet.classList.contains('ac')&&!e.target.closest('button,summary')){e.preventDefault();ileri()}});
ana();
}
