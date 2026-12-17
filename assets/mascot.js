// Original SMV helper robot: stays in the bottom-left corner and lets clicks pass through.
(()=>{
// Original SMV helper robot. draw(t) returns SVG for any moment, so motion is smooth at any frame rate.
const RDEFS=`<defs>
<linearGradient id="rb-shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".38" stop-color="#eef1fa"/><stop offset=".62" stop-color="#c3cbe0"/><stop offset=".82" stop-color="#8f9abb"/><stop offset="1" stop-color="#dfe5f6"/></linearGradient><linearGradient id="rb-chrome" x1="0" x2="1"><stop offset="0" stop-color="#59627f"/><stop offset=".35" stop-color="#f4f6ff"/><stop offset=".6" stop-color="#8a94b4"/><stop offset="1" stop-color="#454d69"/></linearGradient><linearGradient id="rb-gold" x1="0" x2="1"><stop offset="0" stop-color="#b9772a"/><stop offset=".5" stop-color="#ffe3a0"/><stop offset="1" stop-color="#b9772a"/></linearGradient>
<linearGradient id="rb-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a52"/><stop offset=".5" stop-color="#ed1c24"/><stop offset="1" stop-color="#990b12"/></linearGradient>
<linearGradient id="rb-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2747"/><stop offset="1" stop-color="#070a16"/></linearGradient>
<linearGradient id="rb-flame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#7fe9ff"/><stop offset="1" stop-color="#2a7bff" stop-opacity="0"/></linearGradient>
<radialGradient id="rb-glow"><stop offset="0" stop-color="#6fe6ff" stop-opacity=".55"/><stop offset="1" stop-color="#6fe6ff" stop-opacity="0"/></radialGradient><filter id="rb-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5"/></filter></defs>`;
function draw(t){
 const u=t%12,n=v=>v.toFixed(1),seg=(a,b)=>Math.max(0,Math.min(1,(u-a)/.35,(b-u)/.35));
 const hover=Math.sin(t*2.4)*5,drift=Math.sin(t*1.1)*4,lean=Math.cos(t*1.1)*3;
 const wave=seg(.2,3),sms=seg(3,6),chat=seg(6,9),call=seg(9,12);
 const blink=(t%3.3)>3.15,flick=1+Math.sin(t*31)*.09+Math.sin(t*17)*.07;
 const glow='#6fe6ff';
 const eyes=blink?`<path d="M74 82h18M108 82h18" stroke="${glow}" stroke-width="4" stroke-linecap="round"/>`
  :(wave>.5||chat>.5)?`<path d="M74 86q9-14 18 0M108 86q9-14 18 0" stroke="${glow}" stroke-width="5" fill="none" stroke-linecap="round"/>`
  :`<rect x="76" y="72" width="14" height="19" rx="7" fill="${glow}"/><rect x="110" y="72" width="14" height="19" rx="7" fill="${glow}"/><circle cx="80" cy="77" r="3" fill="#fff"/><circle cx="114" cy="77" r="3" fill="#fff"/>`;
 const mouth=call>.5?`<g stroke="${glow}" stroke-width="3" stroke-linecap="round">${[0,1,2,3,4].map(i=>{const h=2+Math.abs(Math.sin(t*9+i*1.3))*6;return`<path d="M${88+i*6} ${n(102-h)}V${n(102+h*.4)}"/>`}).join('')}</g>`:`<path d="M90 99q10 8 20 0" stroke="${glow}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
 // right arm waves first, then presents each service
 const ra=wave>.05?-118*wave+Math.sin(t*10)*20*wave:-28*Math.max(sms,chat,call)+Math.sin(t*3)*4;
 const la=10+Math.sin(t*2.4+1)*7;
 const arm=(x,y,a,s)=>`<g transform="rotate(${n(a)} ${x} ${y})"><path d="M${x} ${y}q${s*18} 8 ${s*20} 30" stroke="url(#rb-chrome)" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="${x+s*21}" cy="${y+36}" r="11" fill="url(#rb-shell)" stroke="#8f9ab8" stroke-width="1.5"/><circle cx="${x+s*21}" cy="${y+36}" r="5.5" fill="url(#rb-red)" stroke="url(#rb-gold)" stroke-width="1.5"/><path d="M${x+s*21-7} ${y+31}q4-5 11-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="7" fill="url(#rb-chrome)"/></g>`;
 const icon=(o,x,y,body)=>o?`<g opacity="${n(o)}" transform="translate(${x} ${n(y)}) scale(${n(.6+.4*o)})">${body}</g>`:'';
 const fly=(k)=>(t*.9+k)%1;
 return `<g transform="translate(${n(drift)} ${n(hover)}) rotate(${n(lean)} 100 130)">
 <ellipse cx="100" cy="212" rx="34" ry="${n(34*flick)}" fill="url(#rb-glow)"/>
 <path d="M84 182q16 ${n(62*flick)} 32 0z" fill="url(#rb-flame)"/><path d="M92 182q8 ${n(34*flick)} 16 0z" fill="#fff" opacity=".9"/>
 ${arm(68,138,la,-1)}
 <path d="M66 132q0-12 14-12h40q14 0 14 12l-6 30q-4 18-28 20q-24-2-28-20z" fill="url(#rb-shell)" stroke="#8f9ab8" stroke-width="1.5"/>
 <path d="M72 134q2-8 14-8M70 160q30 12 60 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".9"/><path d="M70 158q30 12 60 0" stroke="#7b86a8" stroke-width="1" fill="none"/><path d="M80 176h40l-6 10H86z" fill="url(#rb-chrome)"/><circle cx="100" cy="148" r="18" fill="url(#rb-gold)"/><circle cx="100" cy="148" r="15" fill="url(#rb-red)"/><path d="M92 143h16v10h-9l-5 5v-5h-2z" fill="#fff"/>
 <rect x="88" y="112" width="24" height="12" rx="4" fill="url(#rb-chrome)"/>
 <path d="M100 38V20" stroke="#8f9ab8" stroke-width="4"/><circle cx="100" cy="17" r="${n(7+Math.sin(t*6))}" fill="url(#rb-red)"/><circle cx="98" cy="15" r="2" fill="#fff"/>
 <rect x="52" y="36" width="96" height="82" rx="36" fill="url(#rb-shell)" stroke="#8f9ab8" stroke-width="1.5"/>
 <rect x="63" y="54" width="74" height="58" rx="24" fill="url(#rb-glass)"/><path d="M72 66q10-10 30-9" stroke="#fff" stroke-opacity=".25" stroke-width="4" fill="none" stroke-linecap="round"/>
 <rect x="63" y="54" width="74" height="58" rx="24" fill="none" stroke="url(#rb-chrome)" stroke-width="3"/><g opacity=".35" filter="url(#rb-blur)">${eyes}</g>${eyes}${mouth}<path d="M60 60q6-18 30-21" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M144 86q-2 22-20 29" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/>
 <path d="M56 70q0-36 44-36t44 36" stroke="#ed1c24" stroke-width="6" fill="none"/><rect x="42" y="64" width="17" height="32" rx="8" fill="url(#rb-red)"/><rect x="141" y="64" width="17" height="32" rx="8" fill="url(#rb-red)"/>
 ${arm(132,138,ra,1)}
 </g>
 ${icon(sms,168,84+hover,[0,.5].map(k=>{const p=fly(k);return`<g transform="translate(${n(p*16-8)} ${n(14-p*46)})" opacity="${n(Math.sin(p*Math.PI))}"><rect x="-15" y="-10" width="30" height="21" rx="3" fill="#fff" stroke="#ed1c24" stroke-width="2.5"/><path d="M-14-9L0 2l14-11" fill="none" stroke="#ed1c24" stroke-width="2.5"/></g>`}).join(''))}
 ${icon(chat,166,70+hover,`<path d="M-22-18h44q8 0 8 8v18q0 8-8 8H-6l-13 11V16h-3q-8 0-8-8v-18q0-8 8-8z" fill="#25d366"/>${[-11,0,11].map((x,i)=>`<circle cx="${x}" cy="${n(-1-Math.max(0,Math.sin(t*7-i))*5)}" r="3.6" fill="#fff"/>`).join('')}`)}
 ${icon(call,168,74+hover,`<circle r="19" fill="#ed1c24"/><path d="M-9-9h5l3 7-4 3q4 7 9 9l3-4 7 3v5q-1 4-6 4q-17-2-20-20q0-6 6-7z" fill="#fff"/>${[0,.5].map(k=>{const p=fly(k);return`<circle r="${n(21+p*14)}" fill="none" stroke="#ed1c24" stroke-width="2" opacity="${n(1-p)}"/>`}).join('')}`)}`}
function caption(t){const u=t%12;return u<3?'Hi! Welcome to SMV':u<6?'Sending Bulk SMS':u<9?'Running WhatsApp campaigns':'Making voice calls'}

const lines={index:['Welcome to SMV','Sending Bulk SMS...','Starting WhatsApp campaign...','Dialling voice calls...'],'about-us':['SMV since 10 years','Support mode: 24/7'],gallery:['Loading our gallery...','Tap a picture to view'],'product-plans':['Loading plans...','Calculating your quote...','Ready to send on WhatsApp'],'contact-us':['Opening contact channel...','Awaiting your enquiry...'],'terms-conditions':['Displaying terms...'],'privacy-policy':['Data protection: ON']}[document.body.dataset.page];
if(!lines)return;
try{if(performance.getEntriesByType('navigation')[0]?.type==='reload')sessionStorage.removeItem('smvBotClosed');if(sessionStorage.getItem('smvBotClosed'))return}catch(e){}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const box=document.createElement('div');box.className='guide';
box.innerHTML=`<svg viewBox="30 0 180 245" aria-hidden="true">${RDEFS}<g></g></svg><div class="cmd" role="status"><small>SMV-BOT</small><span></span></div><button class="shut" type="button" aria-label="Close robot" title="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>`;
document.body.append(box);
const g=box.querySelector('svg>g'),cmd=box.querySelector('.cmd'),out=cmd.querySelector('span');
let dead=false,start=null,n=0,typing,hide,loop,first;
// type each command letter by letter, hold it briefly, then clear the screen
const say=()=>{const text='> '+lines[n++%lines.length];let i=0;clearInterval(typing);clearTimeout(hide);cmd.classList.add('on');out.textContent='';
 typing=setInterval(()=>{out.textContent=text.slice(0,++i);if(i>=text.length){clearInterval(typing);hide=setTimeout(()=>cmd.classList.remove('on'),2600)}},calm?0:40)};
function frame(now){if(dead)return;if(start===null)start=now;const t=(now-start)/1000;
 g.innerHTML=draw(t);requestAnimationFrame(frame)}
if(calm)g.innerHTML=draw(1.5);else requestAnimationFrame(frame);
first=setTimeout(()=>{say();loop=setInterval(say,9000)},calm?0:1200);
box.querySelector('.shut').addEventListener('click',()=>{dead=true;clearTimeout(first);clearTimeout(hide);clearInterval(loop);clearInterval(typing);box.remove();try{sessionStorage.setItem('smvBotClosed','1')}catch(e){}});
})();
