// =====================================================================
//  ANIMATION ENGINE
//  Everything that moves lives here: scroll animations, page routing,
//  cursor, smoke, mobile menu. The page CONTENT lives in pages/ and
//  components/ (React) and in data/ (your text). This file only reads
//  the DOM those components create, so class names / ids used below
//  (e.g. .rv, .big, .card, #theme) must stay in sync with the JSX.
//  Runs once, after React has rendered (see App.jsx).
// =====================================================================
import { SITE, MARQUEE_TEXT } from '../data/site'
import { PROJECTS } from '../data/projects'

export default function initEngine(){


// ====================================================================
//  1) THEME SWITCH + HOME WORK FILTERS
//  The light/dark switch and the filter buttons on the home 'Selected work' strip.
//  To change colours edit the CSS variables at the top of styles/styles.css.
// ====================================================================
const root=document.documentElement;
// Force dark mode on initial load
if(!root.hasAttribute('data-theme')) root.setAttribute('data-theme','dark');

document.getElementById('theme').onclick=()=>{
  const dark=getComputedStyle(root).getPropertyValue('--bg').trim()==='#141414';
  root.setAttribute('data-theme',dark?'light':'dark');
};
const cards=[...document.querySelectorAll('.card')];
document.querySelectorAll('.filters .pill').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.filters .pill').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');
  const f=b.dataset.f;let n=0;
  cards.forEach(c=>{const show=f==='all'||c.dataset.t.split(' ').includes(f);c.classList.toggle('hide',!show);if(show)n++});
  window.onFilter&&window.onFilter(n);
});
document.getElementById('copy').onclick=function(){
  try{navigator.clipboard.writeText(SITE.email)}catch(e){}
  this.textContent='Copied';setTimeout(()=>this.textContent='Copy',1500);
};


const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const body=document.body;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)body.classList.add('nomo');
const mo=()=>!body.classList.contains('nomo');
// Touch devices: no scroll easing, and a viewport height that does NOT change when the browser's address bar shows/hides
const touch=matchMedia('(pointer:coarse)').matches;
const vhProbe=document.createElement('div');vhProbe.style.cssText='position:fixed;left:0;top:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none';body.appendChild(vhProbe);
const VH=()=>touch?(vhProbe.offsetHeight||innerHeight):innerHeight;
let lastW=innerWidth;const sizeChanged=()=>{if(touch&&innerWidth===lastW)return false;lastW=innerWidth;return true};
$('#mot').onclick=()=>body.classList.toggle('nomo');


// ====================================================================
//  2) TEXT EFFECTS: LETTER SPLIT + REVEAL ON SCROLL
//  split() turns every .big headline into letters (they fade up). Anything with class 'rv'
//  fades/slides in when it scrolls into view. Also: mobile/desktop helpers (mo = motion on?).
// ====================================================================
/* split headline letters */
function split(el){let i=0;el.setAttribute('aria-label',el.textContent);(function w(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.textContent=ch;s.style.transitionDelay=(i++*45)+'ms';f.appendChild(s)});c.replaceWith(f)}else w(c)})})(el)}
$$('.big,.intro h2').forEach(split);
$$('.top .brand,nav,.hero .foot,.bar .t,.bar .filters,.bar .count,.intro p,.intro>a,.card h3,.card .meta,.card .row,.bio .l,.bio .r,.hint,.about .label,.list div,.legal').forEach((e,i)=>{e.classList.add('rv');e.style.transitionDelay=(i%3*.12)+'s'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.2});
const spb=document.createElement('div');spb.id='sp';body.appendChild(spb);
const ring=document.createElement('div');ring.id='ring';body.appendChild(ring);
let rx=0,ry=0,rmx=-100,rmy=-100,mhov=false;
addEventListener('pointermove',e=>{rmx=e.clientX;rmy=e.clientY;const h=!!e.target.closest('a,button,.card');ring.classList.toggle('hov',h);$('#dot').classList.toggle('hov',h)});
$('.marq').onmouseenter=()=>mhov=true;$('.marq').onmouseleave=()=>mhov=false;
$$('nav a,.foot a,a.label').forEach(a=>{const t=a.textContent;a.innerHTML='<span class="rl"><span>'+t+'</span><span>'+t+'</span></span>'});
$$('.pill,.sw').forEach(b=>{b.addEventListener('pointermove',e=>{if(!mo()||e.pointerType==='touch')return;const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});b.addEventListener('pointerleave',()=>b.style.transform='')});
$$('.card .shot').forEach(s=>{s.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;s.style.setProperty('--mx',x*100+'%');s.style.setProperty('--my',y*100+'%');if(mo())s.style.transform='perspective(900px) rotateX('+((.5-y)*8)+'deg) rotateY('+((x-.5)*10)+'deg) scale(1.02)'});s.addEventListener('pointerleave',()=>s.style.transform='')});
$('#theme').onclick=e=>{if(touch)return; /* phones: React's own handler switches instantly, no circle animation */const dark=getComputedStyle(root).getPropertyValue('--bg').trim()==='#141414',set=()=>root.setAttribute('data-theme',dark?'light':'dark');if(!document.startViewTransition||!mo()){set();return}const r=e.currentTarget.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));document.startViewTransition(set).ready.then(()=>root.animate({clipPath:['circle(0 at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},{duration:750,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'}))};
if(mo()){const ld=document.createElement('div');ld.id='ld';ld.innerHTML='<span>'+SITE.name+'</span><b>000</b>';body.appendChild(ld);root.style.overflow='hidden';const lb=ld.querySelector('b'),t0=performance.now();(function f(){const p=clamp((performance.now()-t0)/1300);lb.textContent=String(Math.round(p*100)).padStart(3,'0');if(p<1)requestAnimationFrame(f);else{ld.style.transform='translateY(-100%)';setTimeout(()=>{ld.remove();root.style.overflow=''},1000)}})()}
setTimeout(()=>$$('.big,.intro h2,.rv').forEach(e=>io.observe(e)),mo()?1500:0);


// ====================================================================
//  3) HOME › STATEMENT
//  The paragraph that turns from grey to black word by word while you scroll.
// ====================================================================
/* statement words */
const stmt=$('#stmt');
stmt.innerHTML=stmt.textContent.split(' ').map(w=>'<span class="w">'+w+'</span>').join(' ');
const words=$$('.w');


// ====================================================================
//  4) HOME › MARQUEE STRIP
//  The scrolling skills strip. Text = MARQUEE_TEXT in data/site.js. It speeds up with your scroll speed.
// ====================================================================
/* marquee */
const marq=$('.marq');
const T=MARQUEE_TEXT+'';
marq.innerHTML='<div class="mq"><span>'+T+'</span><span>'+T+'</span></div>';
const mq=marq.firstChild.animate([{transform:'translateX(0)'},{transform:'translateX(-50%)'}],{duration:45000,iterations:Infinity});
mq.currentTime=1e7;


// ====================================================================
//  5) HOME › SELECTED WORK (pinned, scrolls sideways)
//  measure() sizes the section so vertical scroll moves the cards horizontally.
//  roll() animates the 01 / 05 counter.
// ====================================================================
/* work: horizontal scroll */
const work=$('.work'),track=$('.track'),wcards=$$('.card'),intro=$('.intro'),bar=$('.bar'),cnt=$('#cnt'),tot=$('#tot'),progI=$('.prog i');
let popT=-1e5,maxX=0,shown=wcards,active=-1;
function measure(){shown=wcards.filter(c=>!c.classList.contains('hide'));const last=shown[shown.length-1];maxX=Math.max(0,last.offsetLeft+last.offsetWidth-track.clientWidth+40);work.style.height=(VH()+maxX)+'px';tot.textContent='0'+shown.length}
window.onFilter=n=>{measure();active=-1;popT=performance.now();scrollTo(0,work.offsetTop)};
addEventListener('resize',()=>{if(sizeChanged())measure()});addEventListener('load',measure);measure();
function roll(i){cnt.textContent='0'+(i+1);if(mo())cnt.animate([{transform:'translateY(100%)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.7,.1,1)'})}


// ====================================================================
//  6) HOME › ABOUT PORTRAIT
//  Portrait follows the mouse; 'Hi, I'm' and the name slide in from the sides.
// ====================================================================
/* about */
const hi=$('.hi'),pt=$('.portrait'),ha=$('.hi .a'),hb=$('.hi .b'),disp=$('#disp');
let tx=0,ty=0,px=0,py=0,dev=0,he=0;
hi.addEventListener('pointermove',e=>{const b=hi.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5;dev=0});


// ====================================================================
//  7) SMOKE CANVAS + CURSOR
//  The animated smoke background (hero + contact) and the cursor dot/ring.
// ====================================================================
/* smoke canvas */
const cv=$('#smoke'),cx=cv.getContext('2d');let W,H,mx=-1,my=-1,lx=-1,ly=-1,col='95,105,135';
function rs(){W=cv.width=innerWidth/2|0;H=cv.height=innerHeight/2|0}rs();addEventListener('resize',rs);
addEventListener('pointermove',e=>{mx=e.clientX/2;my=e.clientY/2;const d=$('#dot');d.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;d.classList.toggle('hov',!!e.target.closest('a,button'))});
function blob(x,y,r,a){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');cx.fillStyle=g;cx.fillRect(x-r,y-r,r*2,r*2)}
function smoke(t){
  cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,.03)';cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over';
  const dark=root.getAttribute('data-theme')!=='light';col=dark?'180,190,220':'95,105,135';
  for(let i=0;i<4;i++){const a=t/4200+i*1.7;blob(W*(.5+.42*Math.sin(a*.9+i)),H*(.5+.35*Math.cos(a*.7+i*2)),W*.11,.025)}
  if(mx>=0){if(lx>=0){const d=Math.hypot(mx-lx,my-ly),n=Math.ceil(d/5);for(let k=1;k<=n;k++)blob(lx+(mx-lx)*k/n,ly+(my-ly)*k/n,34,.07)}lx=mx;ly=my}
}


// ====================================================================
//  8) MAIN LOOP (runs every frame)
//  One requestAnimationFrame loop that drives everything: smooth scroll, parallax,
//  statement words, horizontal work scroll, counter, marquee speed, portrait, smoke.
//  It also calls window.tick() (section 10) for the inner pages.
// ====================================================================
/* main loop */
let sy=scrollY,last=sy,vel=0,rate=1;
function loop(t){
  const m=mo(),target=scrollY;
  sy=m&&!touch?sy+(target-sy)*.12:target;if(Math.abs(target-sy)<.1)sy=target;
  vel=vel*.88+(target-last)*.12;last=target;
  const vh=innerHeight;

  spb.style.transform='scaleX('+clamp(sy/(document.documentElement.scrollHeight-vh))+')';rx+=(rmx-rx)*.15;ry+=(rmy-ry)*.15;ring.style.transform='translate('+rx+'px,'+ry+'px)';
  const so=m?((typeof cur==='undefined'||cur==='home')?Math.max(clamp(1-sy/(vh*.9)),clamp((sy+vh-$('#contact').offsetTop)/vh)):cur==='contact-me'?.9:clamp(1-sy/(vh*.9))):0;cv.style.opacity=so;
  if(m){if(so>.01)smoke(t)}else cx.clearRect(0,0,W,H);

  $$('.big').forEach(b=>{if(!m){b.firstChild&&($$('.l,.r',b).forEach(s=>s.style.transform=''));return}const r=b.getBoundingClientRect(),c=clamp((r.top+r.height/2-vh/2)/vh,-1.2,1.2)*(innerWidth<820?.35:1);b.querySelector('.l').style.transform='translate3d('+(-c*110)+'px,0,0)';b.querySelector('.r').style.transform='translate3d('+(c*110)+'px,0,0)'});

  const s=$('#intro'),sp=clamp((sy-s.offsetTop+vh*.45)/(s.offsetHeight-vh+vh*.45));
  const n=words.length;words.forEach((w,i)=>{const k=clamp(sp*n*1.12-i);if(w._k!==k){w._k=k;w.style.setProperty('--k',k.toFixed(2))}});
  $('.sline i').style.transform='scaleX('+sp+')';

  const wt=work.offsetTop-sy,wp=clamp(-wt/(work.offsetHeight-vh)),en=clamp((vh-wt)/vh),ez=1-Math.pow(1-en,3),x=-wp*maxX;
  track.style.transform='translate3d('+x+'px,0,0)';
  bar.style.transform='translateY('+((1-ez)*40)+'px)';bar.style.opacity=ez;
  intro.style.transform='translateY('+((1-ez)*vh*.35)+'px)';
  shown.forEach((c,i)=>{const cr=c.getBoundingClientRect(),mid=(cr.left+cr.width/2)/innerWidth,o=.45+.55*(1-clamp(Math.abs(mid-.5)*1.4)),q=clamp((t-popT-i*90)/800),qe=1-Math.pow(1-q,3);c.style.transform='translateY('+((1-ez)*(vh*.4+i*vh*.18)+(1-qe)*90)+'px)';c.style.opacity=ez*Math.max(.45,o)*qe});
  progI.style.transform='scaleX('+wp+')';
  let a=0;shown.forEach((c,i)=>{if(c.getBoundingClientRect().left<innerWidth*.6)a=i});
  if(a!==active){active=a;roll(a)}

  rate=Math.max(-6,Math.min(8,1+vel*.3))*(mhov?.12:1);mq.playbackRate=rate;

  const hr=hi.getBoundingClientRect(),he0=clamp((vh-hr.top)/(vh*.85));he+=(he0-he)*.08;
  const sl=(1-he)*30;ha.style.transform='translateX('+(-sl)+'vw)';hb.style.transform='translateX('+sl+'vw)';ha.style.opacity=hb.style.opacity=he;
  dev*=.95;px+=(tx-px)*.07;py+=(ty-py)*.07;
  disp.setAttribute('scale',(dev*70).toFixed(1));
  pt.style.transform='translate(calc(-50% + '+(px*50)+'px),'+(py*30)+'px) scale('+(.85+.15*he)+')';
  pt.style.opacity=he*.9;
  pt.style.filter=dev>.01?'url(#dev) blur('+(dev*6).toFixed(1)+'px) grayscale(1) contrast('+(1+dev*.5)+')':'grayscale(1)';
  window.tick&&window.tick(t,sy,vh,m);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);



// Case-study page: React renders it (pages/CaseStudyPage.jsx, content in data/projects.js),
// then we hook the scroll animations up to the freshly created elements.
function renderCase(i){
  i=Math.min(5,Math.max(1,i||1));const V=document.getElementById('v-case');
  window.__setCase(i);                                   // render the project synchronously
  inV('.big',V).forEach(split);                          // split headline into letters
  inV('.scrub',V).forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>'<span class="w">'+w+'</span>').join(' ');el._w=[...el.children]});
  inV('.big,.rv',V).forEach(e=>io.observe(e));           // reveal-on-scroll
  setTimeout(()=>{$$('.hs').forEach(h=>{if(!h.offsetParent)return;const tr=h.querySelector('.hs-track');if(tr){h._max=Math.max(0,tr.scrollWidth-innerWidth+innerWidth*.05);h.style.height=(VH()+h._max)+'px'}})},0)
}
const VIEWS={home:$('#v-home'),'about-me':$('#v-about'),works:$('#v-works'),'contact-me':$('#v-contact'),'case':$('#v-case')};

// ====================================================================
//  9) ROUTER – which page is shown
//  Pages are switched with the URL hash: #about-me, #works, #contact-me, #case-1..#case-5.
//  Anything else = home. apply() swaps the view, swap() adds the dark curtain transition.
//  To add a page: add a view in React, add it to VIEWS + LABEL + nameOf().
// ====================================================================
const LABEL={home:'Home','about-me':'About',works:'Work','contact-me':'Contact','case':'Case study'};
const inV=(s,r)=>[...r.querySelectorAll(s)];
let cur='home',swapping=false,pvx=0,pvy=0,curH='';
const nameOf=()=>{const h=location.hash.slice(1);return /^case-[1-5]$/.test(h)?'case':(h!=='case'&&VIEWS[h]?h:'home')};
let hsW=innerWidth;
function hsMeasure(){$$('.hs').forEach(h=>{if(!h.offsetParent)return;const tr=h.querySelector('.hs-track');if(!tr)return;h._max=Math.max(0,tr.scrollWidth-innerWidth+innerWidth*.05);h.style.height=(VH()+h._max)+'px'})}
addEventListener('resize',()=>{if(!touch||innerWidth!==hsW){hsW=innerWidth;hsMeasure()}});addEventListener('load',hsMeasure);
function apply(n,hash){
  const old=VIEWS[cur];old.classList.remove('on');inV('.in',old).forEach(e=>e.classList.remove('in'));
  cur=n;curH=location.hash.slice(1);if(n==='case')renderCase(+curH.slice(5));VIEWS[n].classList.add('on');body.classList.toggle('inner',n!=='home');body.classList.remove('hdn');
  let pageTitle = n === 'home' ? SITE.name + ' – ' + SITE.role : LABEL[n] + ' – ' + SITE.name;
  if (n === 'case' && curH) {
    const id = +curH.slice(5);
    const p = PROJECTS.find(item => item.id === id);
    if (p) pageTitle = p.title.join(' ') + ' – ' + SITE.name;
  }
  document.title = pageTitle;
  inV('[data-count]',VIEWS[n]).forEach(e=>{e._s=0;e.textContent='0'});
  scrollTo({top:0,behavior:'instant'});sy=0;
  if(n==='home'){measure()}hsMeasure();
  if(n==='home'&&hash&&hash!=='top'){const el=document.getElementById(hash);if(el)scrollTo({top:el.offsetTop,behavior:'instant'})}
}
function swap(n,hash){
  if(swapping)return;
  if(!mo()){apply(n,hash);return}
  swapping=true;const pt=$('#pt');
  let label = LABEL[n];
  if (n === 'case' && hash) {
    const id = +hash.slice(5);
    const p = PROJECTS.find(item => item.id === id);
    if (p) label = p.title.join(' ');
  }
  pt.firstChild.textContent=label;
  pt.style.transition='none';pt.style.transform='translateY(100%)';pt.offsetHeight;
  pt.style.transition='transform .75s cubic-bezier(.7,0,.2,1)';pt.style.transform='none';
  setTimeout(()=>{apply(n,hash);pt.style.transition='transform .75s cubic-bezier(.7,0,.2,1) .15s';pt.style.transform='translateY(-100%)';setTimeout(()=>swapping=false,950)},800);
}
addEventListener('hashchange',()=>{const n=nameOf(),h=location.hash.slice(1);if(n!==cur||(n==='case'&&h!==curH))swap(n,h)});
$$('.card,.sk').forEach(c=>c.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const a=c.querySelector('a.pill');if(a)location.hash=a.getAttribute('href').slice(1)}));
if(nameOf()!=='home')apply(nameOf());
$('#mot2').onclick=()=>body.classList.toggle('nomo');


// ====================================================================
//  10) INNER PAGES (About / Work / Contact / Case studies)
//  scrub text, work filters + hover preview, contact form, live clock, and window.tick():
//  the per-frame animations for inner pages (counters, timeline line, horizontal galleries,
//  stacked cards, parallax images, floating preview).
// ====================================================================
/* scrub text */
$$('.scrub').forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>'<span class="w">'+w+'</span>').join(' ');el._w=[...el.children]});
/* works filter + preview */
const rows=$$('.rw'),pv=$('#pv');
$$('.fl .pill').forEach(b=>b.onclick=()=>{$$('.fl .pill').forEach(x=>x.classList.remove('on'));b.classList.add('on');const f=b.dataset.f;let i=0;rows.forEach(r=>{const s=f==='all'||r.dataset.t.split(' ').includes(f);r.classList.toggle('hide',!s);r.classList.remove('in');if(s){setTimeout(()=>r.classList.add('in'),60+i*90);i++}})});
rows.forEach(r=>{r.addEventListener('mouseenter',()=>{pv.style.background=r.dataset.img?'url('+r.dataset.img+') center/84% no-repeat, '+r.dataset.c:r.dataset.c;pv.classList.add('on')});r.addEventListener('mouseleave',()=>pv.classList.remove('on'))});
/* contact */
$$('.chips .pill').forEach(c=>c.onclick=()=>c.classList.toggle('on'));
$('.cp').onclick=function(){try{navigator.clipboard.writeText(SITE.email)}catch(e){}this.textContent='Copied';setTimeout(()=>this.textContent='Copy',1500)};
$('#cform').onsubmit=e=>{e.preventDefault();const b=$('.send'),s=b.firstChild;
  // Really send: open the visitor's email app with the message filled in
  const topics=$$('.chips .pill.on').map(c=>c.textContent.trim()).join(', '),nm=$('#f1').value.trim(),em=$('#f2').value.trim(),msg=$('#f3').value.trim();
  location.href='mailto:'+SITE.email+'?subject='+encodeURIComponent('Portfolio enquiry'+(nm?' from '+nm:''))+'&body='+encodeURIComponent((topics?'Topic: '+topics+'\n':'')+(nm?'Name: '+nm+'\n':'')+(em?'Email: '+em+'\n':'')+'\n'+msg);
  b.classList.add('on');s.textContent='Opening your email app…';setTimeout(()=>{b.classList.remove('on');s.textContent='Send message →';e.target.reset();$$('.chips .pill').forEach(c=>c.classList.remove('on'))},3200)};
setInterval(()=>{$('#clock').textContent=new Date().toLocaleTimeString('en-US',{timeZone:SITE.timeZone,hour12:false})+' '+SITE.timeLabel},1000);

window.tick=(t,sy,vh,m)=>{
  if(vel>3&&sy>300)body.classList.add('hdn');else if(vel<-3||sy<300)body.classList.remove('hdn');
  if(cur==='home')return;
  const V=VIEWS[cur];
  inV('.scrub',V).forEach(el=>{const r=el.getBoundingClientRect(),p=clamp((vh*.9-r.top)/(vh*.55+r.height)),n=el._w.length;el._w.forEach((w,i)=>{const k=clamp(p*n*1.2-i);if(w._k!==k){w._k=k;w.style.setProperty('--k',k.toFixed(2))}})});
  inV('[data-count]',V).forEach(e=>{if(!e._s&&e.closest('.stat').classList.contains('in'))e._s=t;if(e._s){const q=clamp((t-e._s)/1800);e.textContent=Math.round((1-Math.pow(1-q,4))*e.dataset.count)+(q>=1&&e.dataset.suf||'')}});
  inV('.tl',V).forEach(tl=>{const r=tl.getBoundingClientRect();tl.querySelector('.tl-fill').style.transform='scaleY('+clamp((vh*.6-r.top)/r.height)+')'});
  inV('.hs',V).forEach(h=>{const tr=h.querySelector('.hs-track'),r=h.getBoundingClientRect(),p=clamp(-r.top/Math.max(1,h.offsetHeight-vh));tr.style.transform='translate3d('+(-p*(h._max||0))+'px,0,0)';[...tr.children].forEach((c,i)=>{c.firstElementChild.style.transform='translateX('+(p*-70*(i%2?1:-1))+'px)'})});
  const sk=inV('.sk',V);sk.forEach((c,i)=>{if(i===sk.length-1)return;const nx=sk[i+1].getBoundingClientRect().top,st=parseFloat(getComputedStyle(c).top),d=clamp(1-(nx-st)/(vh*.65));c.style.transform='scale('+(1-.07*d)+')';c.style.filter='brightness('+(1-.25*d)+')'});
  inV('[data-par]',V).forEach(e=>{const r=e.parentElement.getBoundingClientRect(),c=(r.top+r.height/2-vh/2)/vh;e.style.transform='translate3d(0,'+(c*parseFloat(e.dataset.par)*-300)+'px,0)'});
  const orb=$('#orb');if(cur==='about-me'&&orb)orb.style.transform='translate3d('+((rmx/innerWidth-.5)*50)+'px,'+(sy*.35+(rmy/innerHeight-.5)*30)+'px,0) scale('+(1+sy/1800)+')';
  pvx+=(rmx-pvx)*.12;pvy+=(rmy-pvy)*.12;pv.style.transform='translate('+(pvx+30)+'px,'+(pvy-90)+'px) rotate('+clamp((rmx-pvx)*.08,-12,12)+'deg) scale('+(pv.classList.contains('on')?1:.6)+')';
};


// ====================================================================
//  11) MOBILE MENU
//  Open/close the full-screen menu on phones.
// ====================================================================
/* ===== mobile menu ===== */
const menuOpen=o=>{body.classList.toggle('menu-open',o);$('#menu').setAttribute('aria-hidden',o?'false':'true');root.style.overflow=o?'hidden':''};
$$('.menu-btn').forEach(b=>b.onclick=()=>menuOpen(true));
$('#menuX').onclick=()=>menuOpen(false);
$$('.mlinks a').forEach((a,i)=>{a.style.setProperty('--i',i);a.addEventListener('click',()=>menuOpen(false))});
$('#mot3').onclick=()=>body.classList.toggle('nomo');
addEventListener('hashchange',()=>menuOpen(false));
addEventListener('resize',()=>{if(innerWidth>820)menuOpen(false)});

}
