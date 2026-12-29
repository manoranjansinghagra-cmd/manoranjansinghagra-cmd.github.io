(()=>{'use strict';
const d=document;
if(d.getElementById('v67-newyear'))return;
const nowParts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const part=k=>nowParts.find(x=>x.type===k)?.value||'';
const today=`${part('year')}-${part('month')}-${part('day')}`;
// Campaign window is inclusive in India Standard Time: 29 Dec 2026–2 Jan 2027.
if(today<'2026-12-29'||today>'2027-01-02')return;
if(sessionStorage.getItem('v67-newyear-dismissed')==='1')return;
const header=d.querySelector('header.nav')||d.querySelector('header');
if(!header)return;
const link=d.createElement('link');link.rel='stylesheet';link.href='./v67-new-year.css?v=67';d.head.appendChild(link);
const el=d.createElement('aside');el.id='v67-newyear';el.setAttribute('aria-label','New Year 2027 greetings');el.innerHTML=`
<button class="v67-close" type="button" aria-label="Dismiss New Year greeting">×</button>
<div class="v67-inner"><div><div class="v67-eyebrow">Season’s Greetings · 2027</div><h2 class="v67-title">Wishing You a <em>Happy New Year 2027</em></h2><p class="v67-copy">May the year ahead bring new opportunities, good health, meaningful achievements and continued success. Wishing you and your family happiness, peace and prosperity.</p><div class="v67-sign">Warm regards, Manoranjan Singh</div></div>
<div class="v67-side"><div><div class="v67-count" id="v67-countdown">Welcome, 2027</div><div class="v67-count-label" id="v67-count-label">Countdown to a new beginning · IST</div></div><div class="v67-actions"><button class="v67-btn" id="v67-share" type="button">Share wishes ↗</button><button class="v67-btn secondary" id="v67-copy" type="button">Copy message</button></div></div></div>`;
header.insertAdjacentElement('afterend',el);
const target=new Date('2027-01-01T00:00:00+05:30').getTime();
const count=d.getElementById('v67-countdown'),label=d.getElementById('v67-count-label');
const tick=()=>{const left=target-Date.now();if(left<=0){el.classList.add('v67-after-midnight');count.textContent='Welcome, 2027';label.textContent='A new year. New possibilities.';return}const days=Math.floor(left/86400000),hours=Math.floor(left%86400000/3600000),mins=Math.floor(left%3600000/60000),secs=Math.floor(left%60000/1000);count.textContent=`${days}d ${String(hours).padStart(2,'0')}h ${String(mins).padStart(2,'0')}m ${String(secs).padStart(2,'0')}s`;};tick();const timer=setInterval(tick,1000);
const message='Wishing you a very Happy New Year 2027! May the year ahead bring new opportunities, good health, meaningful achievements, happiness, peace and prosperity to you and your family. Warm regards, Manoranjan Singh.\n\nhttps://manoranjansingh.in';
const toast=(t)=>{let n=d.getElementById('v67-toast');if(!n){n=d.createElement('div');n.id='v67-toast';n.setAttribute('role','status');n.style.cssText='position:fixed;z-index:6000;left:50%;bottom:24px;transform:translateX(-50%);padding:11px 16px;border-radius:999px;background:#10283b;color:#fff;border:1px solid #d6ad55;box-shadow:0 8px 30px #0005;font:600 12px system-ui';d.body.appendChild(n)}n.textContent=t;n.hidden=false;clearTimeout(n._t);n._t=setTimeout(()=>n.hidden=true,2300)};
d.getElementById('v67-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message);toast('New Year message copied')}catch(e){toast('Please select and copy the greeting text')}});
d.getElementById('v67-share').addEventListener('click',async()=>{try{if(navigator.share)await navigator.share({title:'Happy New Year 2027',text:message,url:'https://manoranjansingh.in'});else{await navigator.clipboard.writeText(message);toast('Greeting and website link copied')}}catch(e){if(e.name!=='AbortError')toast('Sharing is not available in this browser')}});
el.querySelector('.v67-close').addEventListener('click',()=>{sessionStorage.setItem('v67-newyear-dismissed','1');el.remove();clearInterval(timer)});
})();
