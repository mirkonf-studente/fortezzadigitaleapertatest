
"use strict";
const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CITIES={
'Venezia':{c:[12.3155,45.4408],d:'La capitale',p:'Repubblica di Venezia fino al 1797',r:'Centro politico della Repubblica.'},
'Palmanova':{c:[13.3099,45.9056],d:'La città-fortezza stellata',p:'Fondata nel 1593',r:'Fortezza della Terraferma orientale.',v:1},
'Peschiera del Garda':{c:[10.6956,45.4388],d:'La fortezza sull’acqua',p:'[da integrare]',r:'Piazzaforte tra lago di Garda e Mincio.',v:1},
'Bergamo':{c:[9.6626,45.704],d:'L’avamposto occidentale',p:'Mura: 1561–1588',r:'Nodo strategico occidentale.',v:1}};
const GATES={'Porta San Giacomo':[9.662958,45.701208,'Lato sud della cinta.'],'Porta Sant’Agostino':[9.672072,45.70417,'Lato est; ospita il museo delle Mura.'],'Porta San Lorenzo':[9.662822,45.706622,'Lato nord; detta anche Porta Garibaldi.'],'Porta Sant’Alessandro':[9.657842,45.706489,'Lato ovest della cinta.']};
const ST={motore:'video Google Earth Studio',video:'in caricamento',three:false,audio:'speechSynthesis' in window};
let P=0,T=0,chap=0,tour=null,paused=false,ready=false,last=0;
const note=t=>$('#note').textContent=t,vid=$('#volo');
const KT=[[0,0],[.16,3],[.3,7.5],[.42,9.2],[.55,11],[.64,13],[.92,19.95],[1,19.95]];
const timeAt=p=>{let i=0;while(i<KT.length-2&&p>KT[i+1][0])i++;const[a,x]=KT[i],[b,y]=KT[i+1];return x+(y-x)*Math.max(0,Math.min(1,(p-a)/(b-a)))};
async function initVideo(){note('Caricamento del volo…');
 try{const r=await fetch(Math.max(innerWidth,innerHeight)<1000?'volo-mobile.mp4':'volo.mp4');if(!r.ok)throw new Error(r.status);
  vid.src=URL.createObjectURL(await r.blob());vid.onloadeddata=()=>{ready=true;ST.video='pronto';note('');vid.pause()};vid.onerror=()=>note('Video non riproducibile su questo dispositivo.');vid.load()}
 catch(e){ST.video='non disponibile';note('Volo non disponibile: controlla la connessione.')}}
addEventListener('touchstart',()=>{if(!tour)vid.play().then(()=>vid.pause()).catch(()=>{})},{once:true,passive:true});
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.1,(now-last)/1000);last=now;if(!ready||tour||document.hidden)return;
 const target=timeAt(P),d=target-T;if(Math.abs(d)>.005)T+=reduced?d:d*(1-Math.exp(-dt*5));if(!vid.seeking&&Math.abs(vid.currentTime-T)>.025)vid.currentTime=T}
function go(i){scrollTo({top:[0,.36,.6,.96][i]*($('#story').offsetHeight-innerHeight),behavior:reduced?'auto':'smooth'})}
function look(c,z){go(z>9?3:c[0]>14?1:2)}
function card(h){const a=$('#card');a.innerHTML='<button onclick="closeCard()">Chiudi</button>'+h;a.hidden=false}
function closeCard(){$('#card').hidden=true}
function pick(n){const c=CITIES[n];if(!c)return;card(`<div class="ph">Fotografia da inserire</div><h3>${n}</h3><p><i>${c.d}</i><br>${c.p}</p><p>${c.r}</p><button onclick="say(this.previousElementSibling.textContent)">Ascolta (sintesi vocale)</button>${c.v?`<button onclick="open360('${n}')">Visore 360°</button>`:''}`)}
const gate=n=>card(`<h3>${n}</h3><p>${GATES[n][2]}</p>`);
$('#gates').innerHTML=Object.keys(GATES).map(n=>`<button onclick="gate('${n}')">${n.replace('Porta ','')}</button>`).join('');
const LV=['Serenissima','Due domini','Stato da Terra','Bergamo'];
$('#journey').innerHTML=LV.map((n,i)=>`<button onclick="closeCard();go(${i})" aria-label="${n}"><span>${n}</span></button>`).join('');
function mark(c){[...$('#journey').children].forEach((b,i)=>i===c?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}mark(0);
const lv=p=>p<.22?0:p<.48?1:p<.72?2:3;
let edTop=0,storyH=1,queued=false;
function level(p){const c=lv(p),ed=edTop-scrollY;document.body.classList.toggle('ed',ed<innerHeight*.7);$('header').classList.toggle('is-light',ed<-150);
 document.querySelectorAll('.ch').forEach((e,i)=>e.classList.toggle('on',i===c&&ed>innerHeight*.7));if(c!==chap){chap=c;mark(c)}}
function measure(){edTop=$('#ed').offsetTop;storyH=$('#story').offsetHeight-innerHeight||1}measure();addEventListener('load',measure);
function onScroll(){if(tour)return;P=Math.max(0,Math.min(1,scrollY/storyH));level(P)}
function queue(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;onScroll()})}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{measure();queue()});
$('#bTour').onclick=()=>{if(!ready)return note('Volo non ancora pronto.');closeCard();scrollTo(0,0);tour=true;paused=false;$('#story').classList.add('touring');$('#tour').hidden=false;$('#tP').textContent='Pausa';$('#cap').textContent='Dal globo a Città Alta';vid.currentTime=0;vid.play().catch(stopTour);vid.onended=stopTour};
$('#tP').onclick=()=>{paused=!paused;$('#tP').textContent=paused?'Riprendi':'Pausa';paused?vid.pause():vid.play()};
function stopTour(){tour=null;vid.onended=null;vid.pause();T=vid.currentTime;$('#tour').hidden=true;$('#story').classList.remove('touring');onScroll()}
/* Audio (sintesi vocale provvisoria) */
let narr=false,timer,sec=0,state=0;
function say(t,end){if(!ST.audio)return note('Sintesi vocale non disponibile.');speechSynthesis.cancel();clearInterval(timer);state=0;$('#aPlay').textContent='▶';$('#aT').value=0;const u=new SpeechSynthesisUtterance(t);u.lang='it-IT';u.onend=end||null;speechSynthesis.speak(u)}
$('#aPlay').onclick=()=>{if(!ST.audio)return;const b=$('#aPlay');
 if(state===1){speechSynthesis.pause();state=2;b.textContent='▶';return}if(state===2){speechSynthesis.resume();state=1;b.textContent='⏸';return}
 say(document.querySelectorAll('.ch')[1].querySelector('p').textContent,()=>{state=0;clearInterval(timer);b.textContent='▶'});state=1;sec=0;b.textContent='⏸';timer=setInterval(()=>{if(state===1)$('#aT').value=++sec},1000)};
/* 360: aggiungere file in PANOS */
const PANOS={'Bergamo':[],'Peschiera del Garda':[],'Palmanova':[]}; // {nome,src:'panorami/x.jpg',descrizione,data}
let ren,cam,scene,mat,lon=0,lat=0,auto=false;
function demo(){const c=document.createElement('canvas');c.width=2048;c.height=1024;const x=c.getContext('2d');x.fillStyle='#141414';x.fillRect(0,0,2048,1024);x.strokeStyle='#333';for(let i=0;i<2048;i+=128){x.beginPath();x.moveTo(i,0);x.lineTo(i,1024);x.stroke()}x.fillStyle='#9E1B1B';x.fillRect(0,510,2048,5);x.fillStyle='#fff';x.font='48px serif';x.textAlign='center';['O','N','E','S'].forEach((l,i)=>x.fillText(l,i*512+256,470));x.fillText('Ambiente dimostrativo',768,600);return c}
function setTex(img){const t=new THREE.Texture(img);t.minFilter=THREE.LinearFilter;t.needsUpdate=true;mat.map&&mat.map.dispose();mat.map=t;mat.needsUpdate=true}
function show(){const p=PANOS[$('#sc').value][$('#sp').value];if(!p){setTex(demo());$('#pm').textContent='Ambiente dimostrativo, non è una fotografia reale.';return}const i=new Image();i.onload=()=>{setTex(i);$('#pm').textContent=p.descrizione||p.nome};i.onerror=()=>$('#pm').textContent='File non trovato: '+p.src;i.src=p.src}
function fill(){$('#sp').innerHTML=PANOS[$('#sc').value].map((p,i)=>`<option value="${i}">${p.nome}</option>`).join('')||'<option>Nessun panorama</option>';show()}
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js',loading={};
function loadScriptOnce(u){return loading[u]||(loading[u]=new Promise((ok,ko)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{delete loading[u];e.remove();ko()};document.head.appendChild(e)}))}
function open360(city){if(window.THREE)return view360(city);const d=$('#d360');$('#sc').value=city;d.showModal();$('#pm').textContent='Caricamento visore 360°…';loadScriptOnce(THREE_URL).then(()=>{ST.three=true;if(d.open)view360($('#sc').value)},()=>$('#pm').textContent='Visore 360° non disponibile: controlla la connessione.')}
let raf=0,vw=0,vh=0;
$('#d360').addEventListener('close',()=>{cancelAnimationFrame(raf);if(!ren)return;scene.traverse(o=>o.geometry&&o.geometry.dispose());mat.map&&mat.map.dispose();mat.dispose();ren.dispose();ren.forceContextLoss();ren.domElement.remove();ren=null});
function view360(city){const d=$('#d360');$('#sc').value=city;d.showModal();
 if(!window.THREE){$('#pm').textContent='Visore 360° non disponibile: libreria non caricata.';return}
 if(!ren){try{ren=new THREE.WebGLRenderer();ren.setPixelRatio(Math.min(devicePixelRatio||1,2))}catch(e){$('#pm').textContent='WebGL non disponibile.';return}
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(75,1,.1,100);const g=new THREE.SphereGeometry(10,60,40);g.scale(-1,1,1);mat=new THREE.MeshBasicMaterial();scene.add(new THREE.Mesh(g,mat));const e=ren.domElement;$('#pano').appendChild(e);let px,py;
  e.onpointerdown=v=>{px=v.clientX;py=v.clientY;e.setPointerCapture(v.pointerId)};e.onpointermove=v=>{if(!e.hasPointerCapture(v.pointerId))return;lon-=(v.clientX-px)*.15;lat=Math.max(-85,Math.min(85,lat+(v.clientY-py)*.15));px=v.clientX;py=v.clientY};
  e.addEventListener('wheel',v=>{v.preventDefault();cam.fov=Math.max(35,Math.min(95,cam.fov+v.deltaY*.04));cam.updateProjectionMatrix()},{passive:false});
  $('#pano').onkeydown=v=>{const k={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,5],ArrowDown:[0,-5]}[v.key];if(k){v.preventDefault();lon+=k[0];lat+=k[1]}}}
 fill();cancelAnimationFrame(raf);vw=vh=0;const loop=()=>{if(!d.open)return;const w=$('#pano').clientWidth,h=$('#pano').clientHeight;if(w!==vw||h!==vh){vw=w;vh=h;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}if(auto)lon+=.08;const a=THREE.MathUtils.degToRad(90-lat),b=THREE.MathUtils.degToRad(lon);cam.lookAt(Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b));ren.render(scene,cam);raf=requestAnimationFrame(loop)};loop()}
$('#sc').onchange=fill;$('#sp').onchange=show;$('#rot').onclick=()=>auto=!auto;
$('#up').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f||!ren)return;const url=URL.createObjectURL(f),i=new Image();
 i.onerror=()=>$('#pm').textContent='Formato non leggibile. Usa JPG o PNG.';
 i.onload=()=>{if(Math.abs(i.width/i.height-2)>.04)return $('#pm').textContent=`Immagine ${i.width}×${i.height}: serve un equirettangolare 2:1.`;const max=ren.capabilities.maxTextureSize;if(i.width>max)return $('#pm').textContent=`Immagine troppo grande: larghezza massima ${max} px.`;
  const list=PANOS[$('#sc').value];list.push({nome:f.name.replace(/[<>&]/g,''),src:url});fill();$('#sp').value=list.length-1;show()};i.src=url};
$('#arch').innerHTML=Object.keys(PANOS).map(n=>`<article><div class="tav">▣ Spazio fotografico · Insta360 X3</div><h3>${n}</h3><p>${CITIES[n].d}.${PANOS[n].length?` Panorami: ${PANOS[n].length}.`:''}</p><button class="red" onclick="open360('${n}')">Apri il visore 360°</button></article>`).join('');
function style(sat){vid.style.filter=sat===0?'none':'brightness(.8) saturate(.85)'}
function settings(){$('#diag').textContent=Object.entries(ST).map(([k,v])=>k+': '+v).join('\n');$('#ds').showModal()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#card').hidden)closeCard()});
initVideo();requestAnimationFrame(frame);
onScroll();
