const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const onScroll=()=>{$('header').classList.toggle('solid',scrollY>30);$('#progress').style.transform=`scaleX(${scrollY/Math.max(1,document.body.scrollHeight-innerHeight)})`};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const burger=$('#burger'),menu=$('#menu');
const setMenu=o=>{document.body.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>setMenu(!document.body.classList.contains('menu-open'));
$('.veil').onclick=()=>setMenu(false);
$$('a',menu).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
matchMedia('(min-width:901px)').addEventListener('change',()=>setMenu(false));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('in');
 $$('[data-count]',t).forEach(n=>{const end=+n.dataset.count,s=performance.now();const f=now=>{const p=Math.min(1,(now-s)/1500);n.textContent=Math.round(end*(1-(1-p)**3));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}),{threshold:.12});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
if(!calm&&matchMedia('(hover:hover)').matches)$$('.card.tilt').forEach(c=>{
 c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transitionDelay='0ms';c.style.transform=`perspective(800px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-6px)`};
 c.onmouseleave=()=>c.style.transform=''});
const cv=$('#net');
if(cv&&!calm){const x=cv.getContext('2d');let w,h,pts=[];
 const size=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight;pts=Array.from({length:Math.min(80,w/18|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))};
 size();addEventListener('resize',size);
 (function draw(t){x.clearRect(0,0,w,h);pts.forEach((p,i)=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;
  x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fill();
  for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){x.strokeStyle=`rgba(255,110,100,${(1-d/130)*.28})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();
   if((i+j)%17===0){const k=((t||0)/1800+i*.13)%1;x.fillStyle='#25d366';x.beginPath();x.arc(p.x+(q.x-p.x)*k,p.y+(q.y-p.y)*k,2.4,0,7);x.fill()}}}});
  requestAnimationFrame(draw)})()}
const calc=$('#calc');
if(calc){const R={'Bulk SMS':[.12,.11,.10],'Bulk WhatsApp':[.12,.11,.10],'Button WhatsApp':[.12,.11,.10],'Business Verified WhatsApp':[.51,.51,.51],'Voice Call':[.25,.23,.22]},Q=[1,5,10];
 const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
 const read=()=>{const d=new FormData(calc),s=d.get('service'),q=+d.get('qty'),rate=R[s][q],base=rate*Q[q]*1e5;return{d,s,lakh:Q[q],rate,base,tax:base*.18,total:base*1.18,add:d.getAll('addon')}};
 const show=()=>{const v=read();$('#rate').textContent=`${v.s} · ${v.lakh} Lakh · ₹${v.rate.toFixed(2)} each`;$('#total').textContent=money(v.total);$('#base').textContent=money(v.base);$('#tax').textContent=money(v.tax);$('#picked').textContent=v.add.length||'None'};
 calc.oninput=show;calc.onchange=show;
 calc.onsubmit=e=>{e.preventDefault();const v=read(),g=k=>(v.d.get(k)||'').trim();
  const lines=['Hello SMV Business Solutions,','I would like to enquire about a campaign.','',
  '*My Details*',`Name: ${g('name')}`,`Phone: ${g('phone')}`,...(g('company')?[`Business: ${g('company')}`]:[]),...(g('biz')?[`Business type: ${g('biz')}`]:[]),'',
  '*Campaign*',`Service: ${v.s}`,`Quantity: ${v.lakh} Lakh (${(v.lakh*1e5).toLocaleString('en-IN')})`,`Rate: ₹${v.rate.toFixed(2)} each + 18% tax`,'',
  '*Estimate*',`Amount: ${money(v.base)}`,`Tax (18%): ${money(v.tax)}`,`Total: ${money(v.total)}`,
  ...(v.add.length?['','*Add-On Support Needed*',...v.add.map(a=>'- '+a)]:[]),
  ...(g('msg')?['','*My Requirement*',g('msg')]:[]),
  '','Please share the next steps and a free demo.'];
  open('https://wa.me/917395809980?text='+encodeURIComponent(lines.filter((l,i)=>l!==''||i===2||lines[i-1]!=='').join('\n')),'_blank','noopener')};
 $$('[data-s]').forEach(b=>b.onclick=()=>{$(`input[value="${b.dataset.s}"]`,calc).checked=true;show();$('#quote').scrollIntoView()});show()}
const dlg=$('dialog');
if(dlg){$$('.gallery button').forEach(b=>b.onclick=()=>{$('img',dlg).src=$('img',b).src;$('img',dlg).alt=$('img',b).alt;dlg.showModal()});dlg.onclick=()=>dlg.close()}
const f=$('#enq');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);open('https://wa.me/917358100804?text='+encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\n${d.get('msg')}`),'_blank','noopener')};

$$('.slider').forEach(s=>{const tr=$('.track',s),items=[...tr.children],dots=$('.dots',s);let i=0,timer,x0=null;
 const per=()=>innerWidth>900?3:innerWidth>600?2:1,max=()=>items.length-per();
 const go=n=>{i=n>max()?0:n<0?max():n;tr.style.transform=`translateX(${-items[i].offsetLeft+items[0].offsetLeft}px)`;
  items.forEach((el,k)=>el.classList.toggle('mid',k===i+(per()===3?1:0)));$$('button',dots).forEach((d,k)=>d.classList.toggle('on',k===i))};
 const build=()=>{dots.innerHTML='';for(let k=0;k<=max();k++){const d=document.createElement('button');d.setAttribute('aria-label','Review '+(k+1));d.onclick=()=>go(k);dots.append(d)}go(Math.min(i,max()))};
 const stop=()=>clearInterval(timer),play=()=>{stop();if(!calm)timer=setInterval(()=>go(i+1),3800)};
 $('.prev',s).onclick=()=>go(i-1);$('.next',s).onclick=()=>go(i+1);
 s.onmouseenter=s.onfocusin=stop;s.onmouseleave=s.onfocusout=play;
 tr.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;stop()},{passive:true});
 tr.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(i+(d<0?1:-1));play()});
 addEventListener('resize',build);build();play()});
$$('.year').forEach(e=>e.textContent=new Date().getFullYear());
// Focus outlines show for keyboard users only, never on mouse click or tap
addEventListener('keydown',e=>{if(e.key==='Tab')document.body.classList.add('kbd')});
addEventListener('pointerdown',()=>document.body.classList.remove('kbd'));
