{
const $=i=>document.getElementById(i);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J=[['Body','Movement, food, sleep','#d81745',"How you look after the one home you'll always live in."],['Mind','Feelings, focus, learning','#1d56dd',"What you pay attention to, and how you speak to yourself."],['Spirit','Meaning, practice, wonder','#7d2fd6',"What connects you to your higher sense of purpose."],['Love','Partnership and family','#f0488d',"The people closest to you, and how you show up for them."],['Community','Friends, neighbours, belonging','#f56a0c',"Where you belong, and who can count on you."],['Household','Home, money, daily life','#0a9a5e',"How your home runs, and how it feels to walk in."],['Craft','Work, creativity, contribution','#f2ae0c',"What you make, and what you offer the world."],['Play','Joy, rest, adventure','#0fb0c2',"What you do simply because it makes you feel alive."]];

const P=[
{id:'year-behind',g:1,kind:'Session one',t:'The year behind me',time:'45 min',d:'Take stock of your year and see which jewels are shining.'},
{id:'who-i-want-to-be',g:2,kind:'Session two',t:'Who do I want to be in a year?',time:'35 min',d:'Picture yourself a year from now, jewel by jewel, and choose three to focus on.'},
{id:'next-week',g:5,kind:'Session three',t:'Time to make it real',time:'45 min',d:'Work back from your vision, then turn it into weekly, monthly and quarterly acts.'},
{id:'ten-years',g:0,kind:'Bonus reflection',bonus:1,t:'Ten year visions',time:'20 min',d:'Imagine an ordinary day ten years from now, one jewel at a time.'},
{id:'three-lives',g:7,kind:'Bonus reflection',bonus:1,t:'What if?',time:'15 min',d:'Picture three very different lives five years from now, and notice what stays the same.'}
];
const M=P.filter(p=>!p.bonus),B=P.filter(p=>p.bonus),gi=(i,c='gem')=>`<img class="${c}" src="art/jewel-${i}.webp" alt="">`;

/* ---------- home ---------- */
const thumb=p=>p.bonus?`<a href="#${p.id}"><img src="art/${p.id}.webp" alt=""><span><b>${p.t}</b><small>${p.time}</small></span></a>`:`<a href="#${p.id}"><img src="art/${p.id}.webp" alt=""><b>${p.t}</b><small>${p.time}</small></a>`;
const line=p=>`<a href="#${p.id}"><img src="art/${p.id}.webp" alt=""><div><h3>${p.t}</h3><span>${p.d}</span><small>${p.bonus?'Optional':p.kind} · ${p.time}</small></div></a>`;
const link=p=>`<a href="#${p.id}"${p.bonus?' class="bo"':''}><img src="art/${p.bonus?p.id:'jewel-'+p.g}.webp" alt=""><span>${p.t}</span><span>${p.time}</span></a>`;
$('mainrow').innerHTML=M.map(thumb).join('<span class="nx" aria-hidden="true">›</span>');
{const m=$('mainrow'),b=$('more'),upd=()=>b.classList.toggle('end',m.scrollLeft+m.clientWidth>=m.scrollWidth-8);m.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);setTimeout(upd,300);b.addEventListener('click',()=>{const c=m.querySelector('a');m.scrollBy({left:c.offsetWidth+24,behavior:'smooth'})})}$('bonusrow').innerHTML=B.map(thumb).join('');
$('path').innerHTML=M.map(line).join('');$('extra').innerHTML=B.map(line).join('');
$('menulist').innerHTML='<a href="#about" class="ab"><img src="art/logo-small.webp" alt=""><span>What is this?</span><span></span></a><a href=\"The-Eight-Jewels-Workbook.pdf\" download target=\"_blank\" rel=\"noopener\" class=\"ab dl\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v11M7 10l5 5 5-5M5 20h14\"/></svg><span>Download free workbook</span><span>PDF</span></a><p>Main path</p><div class="mpath">'+M.map(link).join('')+'</div>'+'<p>Bonus reflections</p>'+B.map(link).join('');
/* ---------- timers: the jewel colours itself in as the time goes ---------- */
let ac=null,active=null,lock=null;
const audio=()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch(e){}};
const chime=()=>{try{ac&&[523.25,784,1046.5].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.14/(i+1),t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+2.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+2.5)})}catch(e){}try{navigator.vibrate?.([160,100,160])}catch(e){}};
const awake=async on=>{try{if(on&&!lock)lock=await navigator.wakeLock?.request('screen');else if(!on&&lock){const l=lock;lock=null;await l.release()}}catch(e){}};
const mmss=s=>{s=Math.max(0,Math.ceil(s-.05));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const timer=(secs,paint,done)=>({secs,left:secs,run:false,over:false,end:0,paint,done,
  cur(){return this.run?Math.max(0,(this.end-Date.now())/1000):this.left},
  frac(){return this.over?1:1-this.cur()/this.secs},
  begun(){return this.over||this.cur()<this.secs},
  start(){audio();if(this.over){this.left=this.secs;this.over=false}if(active&&active!==this)active.pause();active=this;this.end=Date.now()+this.left*1000;this.run=true;awake(1);this.paint(this)},
  pause(){if(!this.run)return;this.left=this.cur();this.run=false;if(active===this){active=null;awake(0)}this.paint(this)},
  toggle(){this.run?this.pause():this.start()},
  reset(){this.run=false;this.over=false;this.left=this.secs;if(active===this){active=null;awake(0)}this.paint(this)}});
setInterval(()=>{const t=active;if(!t)return;if(t.cur()<=0){t.run=false;t.left=0;t.over=true;active=null;awake(0);chime();t.paint(t);t.done?.()}else t.paint(t)},250);

/* ---------- the net: tap a jewel and it opens in the middle, never over another jewel ---------- */
const RM=!matchMedia('(prefers-reduced-motion:reduce)').matches,CX=200,CY=240,JR=40,pt=J.map((_,i)=>{const a=(i*45-90)*Math.PI/180;return[CX+155*Math.cos(a),CY+174*Math.sin(a)].map(v=>+v.toFixed(1))});
const up=i=>i<2||i==7;let nid=0,openNet=null;
const mountNet=(box,o)=>{
  const u='n'+(nid++),svg=box.querySelector('.net'),P=box.querySelector('.pop'),T=[];let d='',ln='',gm='',n=0;
  pt.forEach((a,i)=>pt.forEach((b,k)=>{if(k<=i)return;const p=`x1="${a[0]}" y1="${a[1]}" x2="${b[0]+.01}" y2="${b[1]+.01}"`;
    d+=`<linearGradient id="${u}l${n}" gradientUnits="userSpaceOnUse" ${p}><stop stop-color="${J[i][2]}"/><stop offset="1" stop-color="${J[k][2]}"/></linearGradient>`;
    ln+=`<line data-a="${i}" data-b="${k}" ${p} stroke="url(#${u}l${n++})" stroke-width="2" opacity=".5"/>`}));
  pt.forEach((a,i)=>{const c=J[i][2];d+=`<radialGradient id="${u}h${i}"><stop offset=".42" stop-color="${c}" stop-opacity=".7"/><stop offset=".66" stop-color="${c}" stop-opacity=".26"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    gm+=`<g class="j" data-i="${i}" role="button" tabindex="0" aria-expanded="false" aria-label="${J[i][0]}"><circle class="halo" cx="${a[0]}" cy="${a[1]}" r="${JR*1.5}" fill="url(#${u}h${i})"/><circle class="hit" cx="${a[0]}" cy="${a[1]}" r="${JR+3}"/><image href="art/jewel-${i}.webp" x="${a[0]-JR}" y="${a[1]-JR}" width="${JR*2}" height="${JR*2}"/><text class="lab" x="${a[0]}" y="${a[1]+(up(i)?-JR-10:JR+12)}">${J[i][0]}</text></g>`});
  svg.innerHTML=`<defs>${d}<radialGradient id="${u}rc" gradientUnits="userSpaceOnUse" cx="${CX}" cy="${CY}" r="100"><stop offset=".38" stop-color="#000"/><stop offset=".85" stop-color="#fff"/></radialGradient><mask id="${u}ma" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="478"><rect width="400" height="478" fill="url(#${u}rc)"/></mask></defs><g class="thr" mask="url(#${u}ma)">${ln}</g>${pt.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${JR-5}" fill="#fff"/>`).join('')}<text class="mid" x="${CX}" y="${CY}">${o.mid}</text>`+gm;
  let cur=-1,fly=null;
  /* in a timed net each jewel keeps its own timer; the open jewel's rim fills with colour as it runs */
  const paintJ=i=>t=>{if(cur!==i)return;const b=P.querySelector('.tp');P.classList.toggle('timing',t.begun()&&!t.over);P.style.setProperty('--p',(t.over||!t.begun()?100:t.frac()*100).toFixed(2)+'%');
    b.textContent=t.over?'Next: '+J[(i+1)%8][0]+' ›':t.run?'Pause · '+mmss(t.cur()):t.begun()?'Resume · '+mmss(t.cur()):'Start · '+mmss(t.secs)};
  const doneJ=i=>()=>{const l=svg.querySelector(`.j[data-i="${i}"] .lab`);l.textContent=J[i][0]+' ✓';l.parentNode.classList.add('done')};
  P.addEventListener('click',e=>{const b=e.target.closest('.tp');if(!b)return;e.stopPropagation();const t=T[cur];if(t.over)box._pick((cur+1)%8);else t.toggle()});
  const from=i=>{const k=box.clientWidth/400;return`translate(${(pt[i][0]-CX)*k}px,${(pt[i][1]-CY)*k}px) scale(.3)`};
  const mark=()=>{svg.classList.toggle('sel',cur>=0);svg.querySelectorAll('.j').forEach(e=>{const t=+e.dataset.i===cur;e.classList.toggle('on',t);e.setAttribute('aria-expanded',t)});svg.querySelectorAll('.thr line').forEach(e=>e.classList.toggle('on',+e.dataset.a===cur||+e.dataset.b===cur))};
  /* shrink the words a little if a jewel has more to say than fits inside it */
  const fit=()=>{const t=P.querySelector('.tx');t.style.fontSize='';let f=parseFloat(getComputedStyle(t).fontSize);const x=P.querySelector('.x,.tp'),gap=()=>x.getBoundingClientRect().top-t.getBoundingClientRect().bottom;while((gap()<5||t.offsetHeight>P.clientHeight*.62)&&f>10.5){f-=.5;t.style.fontSize=f+'px'}};
  box._reset=()=>{if(fly){fly.cancel();fly=null}T.forEach(t=>t?.pause());cur=-1;box.classList.remove('open');P.hidden=true;mark();if(openNet===box)openNet=null};
  box._pick=i=>{
    const old=cur;cur=i===cur?-1:i;openNet=cur>=0?box:null;mark();T[old]?.pause();box.classList.toggle('open',cur>=0);if(cur>=0)box.style.setProperty('--gc',J[cur][2]);if(fly){fly.onfinish=null;fly.cancel();fly=null}
    if(cur<0){if(!RM||!P.animate){P.hidden=true;return}P.querySelector('.tx').style.opacity=0;fly=P.animate([{transform:'none',opacity:1},{transform:from(old),opacity:0}],{duration:230,easing:'ease-in',fill:'forwards'});fly.onfinish=()=>{P.hidden=true;fly.cancel();fly=null};return}
    P.hidden=false;P.style.setProperty('--img',`url(art/open-${cur}.webp)`);P.style.setProperty('--p','100%');P.classList.remove('timing');
    P.innerHTML=`<i class="rim glow"></i><i class="rim dim"></i><i class="rim lit"></i><div class="tx">${o.body(cur)}</div>${o.jmin?'<button class="tp"></button>':`<button class="x" aria-label="Close ${J[cur][0]}">×</button>`}`;
    if(o.jmin){const t=T[cur]||=timer(o.jmin*60,paintJ(cur),doneJ(cur));t.paint(t)}fit();
    if(RM&&P.animate){fly=P.animate([{transform:from(cur),opacity:.5},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.9,.25,1.06)'});P.querySelector('.tx').animate([{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:520})}
  };
};
document.addEventListener('click',e=>{const j=e.target.closest('.net .j');if(j){const b=j.closest('.netbox');if(openNet&&openNet!==b)openNet._reset();b._pick(+j.dataset.i);return}if(openNet&&(e.target.closest('.pop .x')||!e.target.closest('.pop')))openNet._pick(-2)});
document.addEventListener('keydown',e=>{const j=e.target.closest?.('.net .j');if(j&&(e.key==='Enter'||e.key===' ')){e.preventDefault();j.dispatchEvent(new MouseEvent('click',{bubbles:true}))}if(e.key==='Escape'&&openNet)openNet._pick(-2)});
addEventListener('load',()=>setTimeout(()=>J.forEach((_,i)=>{new Image().src=`art/open-${i}.webp`}),300));
mountNet($('homenet'),{mid:'Your life',body:i=>`<h3>${J[i][0]}</h3><p class="soft">${J[i][1]}</p><p>${J[i][3]}</p>`});

/* ---------- session pages: the screen guides, the writing happens on paper ---------- */
const icon=g=>`<img src="art/${g=='all'?'logo-small':'jewel-'+g}.webp" alt="">`;
const sessionPage=(p,g)=>{const n=P.find(x=>x.id==g.next);
  $('view').innerHTML=`<a class="back" href="#home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Home</a><img class="hero" src="art/${p.id}.webp" alt=""><h1 tabindex="-1" id="title">${p.t}</h1><p class="lead">${g.lead}</p>
<div class="box kit"><img src="art/s-write.webp" alt=""><div><b>You'll need:</b><ul>${g.need.map(x=>`<li>${x}</li>`).join('')}</ul><a class="wbdl" href="The-Eight-Jewels-Workbook.pdf" download target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Download PDF workbook</a></div></div>
<div id="tools"><span>${g.parts.length} steps · about ${p.time}</span><button class="sm" id="all" aria-controls="parts">Expand all</button></div>
<div id="parts">${g.parts.map((s,k)=>`${s.h?`<h2 class="group"><span>${s.h[0]}</span><small>${s.h[1]}</small></h2>`:''}<details class="part"><summary>${icon(s.g)}<h3>${s.t}</h3>${s.min?`<span class="mins">${s.min} min</span>`:'<span></span>'}</summary><div class="in">${s.art?`<img class="draw" src="art/${s.art}.webp" alt="" loading="lazy">`:''}${[].concat(s.p||[]).map(x=>`<p>${x}</p>`).join('')}${s.min&&!s.net?`<div class="tm${s.big?' big':''}" data-s="${s.min*60}"><div class="dial"><img class="dim" src="art/logo.webp" alt=""><img class="lit" src="art/logo.webp" alt=""></div><div class="row2"><div><b role="timer"></b><span class="st" aria-live="polite"></span></div><button class="sm tgo"></button><button class="tre" aria-label="Reset the timer">↺</button></div></div>`:''}${s.net?`<div class="netbox" data-n="${k}"><svg class="net" viewBox="0 0 400 478" role="group" aria-label="Eight jewels. Choose one to see its questions in the middle."></svg><div class="pop" role="status" hidden></div></div>`:''}${s.w?`<div class="nb"><p class="note">In your notebook</p><ul>${s.w.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}</div></details>`).join('')}</div>
${g.end?`<p class="end">${g.end}</p>`:'<div style="height:20px"></div>'}<div id="foot"><a class="go" href="#${n?n.id:'home'}">${n?'Next: '+n.t:'Back to home'}</a></div>`;
  document.querySelectorAll('#view .netbox').forEach(b=>{const s=g.parts[b.dataset.n];mountNet(b,{mid:s.mid||'Your life',jmin:s.jmin,body:i=>`<h3>${J[i][0]}</h3>${s.net[i].map(x=>`<p>${x}</p>`).join('')}`})});document.querySelectorAll('#view .tm').forEach(el=>{const big=el.classList.contains('big');el._t=timer(+el.dataset.s,t=>{const on=t.begun()&&!t.over;el.classList.toggle('on',on);el.style.setProperty('--p',(big&&!on?100:t.frac()*100).toFixed(2)+'%');el.querySelector('b').textContent=mmss(t.cur());el.querySelector('.tgo').textContent=t.over?'Again':t.run?'Pause':t.begun()?'Resume':'Start';el.querySelector('.st').textContent=t.over?'Time\'s up':t.run?'Running':t.begun()?'Paused':'Ready when you are';el.querySelector('.tre').hidden=t.run||!t.begun();el.classList.toggle('over',t.over)});el._t.paint(el._t)});label()};
const parts=()=>[...document.querySelectorAll('#parts details')];
const label=()=>{const b=$('all');if(b)b.textContent=parts().every(d=>d.open)?'Collapse all':'Expand all'};
document.addEventListener('toggle',e=>{if(e.target.matches?.('#parts details')){label();if(!e.target.open&&openNet&&e.target.contains(openNet))openNet._reset()}},true);
document.addEventListener('click',e=>{const m=e.target.closest('.tm');if(m){if(e.target.closest('.tgo'))m._t.toggle();else if(e.target.closest('.tre'))m._t.reset()}if(e.target.closest('#all')){const open=!parts().every(x=>x.open);parts().forEach(x=>x.open=open)}});

/* ---------- what is this? ---------- */
const aboutPage=()=>{$('view').innerHTML=`<a class="back" href="#home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Home</a>
<img class="hero" src="art/year-behind.webp" alt=""><h1 tabindex="-1" id="title">What is this?</h1>
<div class="about">
<p class="lead">I wanted to create a simple end-of-year reflection exercise that encouraged a holistic view of where you are in life, where you want to go, and the practical steps you need to take in order to get there. It draws from many different ideas and several tools that I found helpful in the past and reimagines them in a new context. I hope you find it useful.</p>
<p class="by"><b>Ants Cabraal</b><br><a href="https://antscabraal.com" target="_blank" rel="noopener">antscabraal.com</a></p>
<h2 class="big2">Where did it come from?</h2>
<h3>Indra's net</h3>
<p>There's an old image from the Buddhist Avatamsaka Sutra. Above the palace of the god Indra hangs a vast net. At every knot sits a jewel, and every jewel reflects every other jewel. Look closely at any one of them and you'll see the whole net shining back at you.</p>
<h3>The self as a web</h3>
<p>We often think of ourselves as one solid thing, and of growth as fixing one part at a time. Indra's net offers another way to see it. The self is relational: a system made of interconnected parts that each reflect the others.</p>
<p>Sleep better and you're more patient with the people you love. Find somewhere you belong and your work gets braver. Let play slip and everything dims a little.</p>
<h3>Why eight jewels</h3>
<p>This programme turns that idea into eight jewels: body, mind, spirit, love, community, household, craft and play. To grow, we need to think holistically, look at all of them together, and notice how a goal in one part of life feeds or pulls against the others.</p>
<h3>Acknowledgments</h3>
<p>The Eight Jewels stands on the shoulders of others. Scoring each part of your life comes from the wheel of life, which many people know as the life pizza. The What if? reflection is inspired by the Odyssey Plans in Designing Your Life, from Bill Burnett and Dave Evans's work at Stanford. And the net itself comes from Indra's net, as the Huayan school of Buddhism described it.</p>
<div class="sig"><img src="art/logo-small.webp" alt=""><p>Made and shared by Ants Cabraal<br><a href="https://antscabraal.com" target="_blank" rel="noopener">antscabraal.com</a></p></div>
</div>
<div id="foot" style="margin-top:28px"><a class="go" href="#year-behind">Start session one</a></div>`};

/* ---------- the workbook: a plain link on any website; inside Claude, the platform's save prompt ---------- */
let DL=null;try{window.claude?.use?.('downloads').then(d=>{DL=d},()=>{})}catch(e){}
document.addEventListener('click',async e=>{const a=e.target.closest('a[download]');if(!a||!DL)return;e.preventDefault();
  try{const b=await (await fetch(a.getAttribute('href'))).blob();await DL.save({filename:'The-Eight-Jewels-Workbook.pdf',data:b})}
  catch(x){if(x?.code&&x.code!=='declined'&&x.code!=='rate_limited')alert('The workbook can\'t be saved here. Try opening this page in a browser or on a computer.')}});

/* ---------- routing ---------- */
let seen=true;const bar=()=>$('top').classList.toggle('on',$('home').hidden?false:!seen);
const startIO=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;bar()},{rootMargin:'-57px 0px 0px 0px'});startIO.observe($('start'));
const show=first=>{
  const h=location.hash.slice(1),p=P.find(x=>h==x.id||h.startsWith(x.id+'-')),ab=h==='about';
  $('menu').open=false;if(openNet)openNet._reset();if(active)active.pause();$('home').hidden=!!p||ab;$('page').hidden=!p&&!ab;bar();
  if(p)sessionPage(p,GUIDE[p.id]);else if(ab)aboutPage();
  if(!first||p||ab){scrollTo(0,0);if(p||ab)$('title').focus({preventScroll:true})}
};
addEventListener('hashchange',()=>show());show(true);
document.addEventListener('click',e=>{if(!$('menu').contains(e.target)||e.target.closest('#menu a'))$('menu').open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('menu').open=false});
}
