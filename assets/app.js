const $=(s,r=document)=>r.querySelector(s);
const rnd=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
$('#th').onclick=()=>{const d=document.documentElement,n=d.dataset.t==='dark'?'light':'dark';d.dataset.t=n;try{localStorage.t=n}catch(e){}};
(()=>{const q=$('#q'),r=$('#res');q.oninput=()=>{const v=q.value.trim().toLowerCase();if(!v){r.style.display='none';return}
const m=(window.TOOLS||[]).filter(t=>t.k.toLowerCase().includes(v)||v.split(' ').every(w=>t.k.toLowerCase().includes(w)));
r.innerHTML=m.length?m.map(t=>`<a href="${t.u}">${t.t}</a>`).join(''):'<a>No tool found</a>';r.style.display='block'};
document.addEventListener('click',e=>{if(!e.target.closest('.sr'))r.style.display='none'})})();
const pl=s=>String(s).replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&amp;/g,'&');
const txt=r=>r.raw?r.raw:[r.title,r.big,...r.lines.map(pl)].filter(Boolean).join('\n');
function chart(cv,L,V,tc){const c=cv.getContext('2d'),W=cv.width,H=cv.height,m=Math.max(...V,1),bw=(W-40)/V.length;c.clearRect(0,0,W,H);c.font='13px sans-serif';c.textAlign='center';
V.forEach((v,i)=>{const h=(H-60)*v/m,x=30+i*bw;c.fillStyle=i===V.length-1&&V.length<5?'#ff5a36':'#0b7a75';c.fillRect(x+5,H-30-h,bw-10,h);c.fillStyle=tc;c.fillText(L[i],x+bw/2,H-12);c.fillText(v,x+bw/2,H-34-h)})}
function show(r){window.R=r;const o=$('#out');o.innerHTML=(r.big?`<div class="big">${r.big}</div>`:'')+'<ul>'+r.lines.map(l=>`<li><span>${l}</span>${r.copy?'<button data-c>Copy</button>':''}</li>`).join('')+'</ul>'+(r.html||'');
if(r.copy)o.querySelectorAll('[data-c]').forEach((b,i)=>b.onclick=()=>cp(r.cp?r.cp[i]:pl(r.lines[i]),b));
if(r.chart){const cv=document.createElement('canvas');cv.width=700;cv.height=250;o.append(cv);chart(cv,r.chart.labels,r.chart.values,getComputedStyle(document.body).color);o.insertAdjacentHTML('beforeend',`<p class="cap">${r.chart.cap}</p>`)}
if(r.img)o.prepend(r.img);$('#ex').hidden=false}
function cp(t,b){navigator.clipboard.writeText(t).then(()=>{const o=b.textContent;b.textContent='Copied ✓';setTimeout(()=>b.textContent=o,1200)})}
function dl(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),999)}
function wrap(c,t,x,y,w,lh){let l='';for(const ch of t){if(c.measureText(l+ch).width>w){c.fillText(l,x,y);y+=lh;l=''}l+=ch}c.fillText(l,x,y);return y+lh}
function card(){const r=R,t=document.createElement('canvas');t.width=900;t.height=1800;const c=t.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,900,1800);c.fillStyle='#0b7a75';c.fillRect(0,0,900,70);c.fillStyle='#fff';c.font='bold 28px sans-serif';c.fillText('SmartGenerator.org',30,45);
c.fillStyle='#0d2b2a';c.font='bold 30px sans-serif';let y=120;c.fillText(r.title,30,y);y+=50;
if(r.big){c.fillStyle='#0b7a75';c.font='bold 34px sans-serif';y=wrap(c,r.big,30,y,840,44)+10}
if(r.img){const k=r.img,s=Math.min(1,600/k.width);c.drawImage(k,30,y-20,k.width*s,k.height*s);y+=k.height*s+10}
c.fillStyle='#0d2b2a';c.font='22px sans-serif';(r.cardLines||r.lines).forEach(l=>{y=wrap(c,pl(l),30,y,840,32)});
if(r.chart){const k=document.createElement('canvas');k.width=700;k.height=250;chart(k,r.chart.labels,r.chart.values,'#0d2b2a');c.drawImage(k,100,y+10);y+=270}
c.fillStyle='#4f6b69';c.font='16px sans-serif';c.fillText('Made with smartgenerator.org',30,y+30);y+=60;
const f=document.createElement('canvas');f.width=900;f.height=y;f.getContext('2d').drawImage(t,0,0);return f}
function pdf(cv){const j=atob(cv.toDataURL('image/jpeg',.92).split(',')[1]),W=cv.width,H=cv.height,cs=`q ${W} 0 0 ${H} 0 0 cm /I Do Q`;
const ob=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>',`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>`,
`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n${j}\nendstream`,`<</Length ${cs.length}>>\nstream\n${cs}\nendstream`];
let s='%PDF-1.4\n',x=[];ob.forEach((b,i)=>{x.push(s.length);s+=`${i+1} 0 obj\n${b}\nendobj\n`});const xr=s.length;
s+='xref\n0 6\n0000000000 65535 f \n'+x.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size 6/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:'application/pdf'})}
const ex=$('#ex');if(ex)ex.onclick=e=>{const a=e.target.dataset.x;if(!a||!window.R)return;const n='smartgenerator-'+$('#tool').dataset.tool;
if(a==='copy')cp(txt(R),e.target);if(a==='txt')dl(new Blob([txt(R)],{type:'text/plain'}),n+'.txt');
if(a==='svg')dl(new Blob([R.svg],{type:'image/svg+xml'}),n+'.svg');if(a==='png')card().toBlob(b=>dl(b,n+'.png'));if(a==='pdf')dl(pdf(card()),n+'.pdf')};
const T={
'random-number-generator'(){const g=i=>$('#'+i);document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const p=b.dataset.r.split(',');g('mn').value=p[0];g('mx').value=p[1];run()});g('go').onclick=run;
function run(){let a=Math.floor(+g('mn').value),z=Math.floor(+g('mx').value),n=Math.min(Math.max(+g('ct').value||1,1),1000);if(isNaN(a)||isNaN(z))return;if(a>z)[a,z]=[z,a];const sp=z-a+1,u=g('un').checked;if(u&&n>sp)n=sp;
const o=[],s=new Set();while(o.length<n){const v=a+Math.floor(rnd()*sp);if(u&&s.has(v))continue;s.add(v);o.push(v)}
const sum=o.reduce((x,y)=>x+y,0),bn=Math.min(10,sp),bw=sp/bn,h=Array(bn).fill(0),lb=[];o.forEach(v=>h[Math.min(bn-1,Math.floor((v-a)/bw))]++);for(let i=0;i<bn;i++)lb.push(Math.round(a+i*bw));
show({title:`Random numbers (${a} to ${z})`,big:o.join(', '),lines:['Count: '+n,'Sum: '+sum,'Average: '+(sum/n).toFixed(2),'Lowest: '+Math.min(...o),'Highest: '+Math.max(...o)],chart:{labels:lb,values:h,cap:'How many numbers fell in each range (labels show the start of each range).'}})}run()},
'password-generator'(){const S={u:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',l:'abcdefghijklmnopqrstuvwxyz',n:'0123456789',s:'!@#$%^&*()-_=+[]{};:,.?'};
$('#len').oninput=()=>$('#lv').textContent=$('#len').value;document.querySelectorAll('[data-len]').forEach(b=>b.onclick=()=>{$('#len').value=b.dataset.len;$('#lv').textContent=b.dataset.len;run()});
const run=()=>{const L=+$('#len').value;let p='';for(const k in S)if($('#'+k).checked)p+=S[k];if(!p){$('#out').textContent='Please choose at least one character type.';return}
let w='';for(let i=0;i<L;i++)w+=p[Math.floor(rnd()*p.length)];const e=Math.round(L*Math.log2(p.length)),lv=e<40?'Weak':e<60?'Fair':e<80?'Strong':'Very strong';
show({title:'Your password',big:w.replace(/&/g,'&amp;').replace(/</g,'&lt;'),lines:['Length: '+L,'Character pool: '+p.length,'Entropy: about '+e+' bits','Strength: '+lv],chart:{labels:['Fair 40','Strong 60','Great 80','Yours'],values:[40,60,80,e],cap:'Your entropy in bits compared with strength levels.'}});R.big=w};
$('#go').onclick=run;run()},
'cursive-text-generator'(){const mk=(U,L,h={})=>t=>[...t].map(ch=>{const c=ch.charCodeAt(0);if(h[ch])return h[ch];if(c>=65&&c<=90)return String.fromCodePoint(U+c-65);if(c>=97&&c<=122)return String.fromCodePoint(L+c-97);return ch}).join('');
const S=[mk(0x1D4D0,0x1D4EA),mk(0x1D49C,0x1D4B6,{B:'ℬ',E:'ℰ',F:'ℱ',H:'ℋ',I:'ℐ',L:'ℒ',M:'ℳ',R:'ℛ',e:'ℯ',g:'ℊ',o:'ℴ'}),mk(0x1D434,0x1D44E,{h:'ℎ'}),mk(0x1D56C,0x1D586)];
const run=()=>{const t=$('#tx').value||'Your text';show({title:'Cursive text',lines:S.map(f=>f(t)),copy:1})};$('#tx').oninput=run;run()},
'generation-calculator'(){const G=[['Silent Generation',1928,1945],['Baby Boomers',1946,1964],['Generation X',1965,1980],['Millennials (Gen Y)',1981,1996],['Generation Z',1997,2012],['Generation Alpha',2013,2024],['Generation Beta',2025,2039]];
const run=()=>{const y=+$('#by').value;if(!y||y<1900||y>2100)return;const g=G.find(x=>y>=x[1]&&y<=x[2]);
show({title:'My generation',big:g?g[0]:'Born before 1928 (Greatest Generation)',lines:['Birth year: '+y,'Age this year: about '+(new Date().getFullYear()-y),...(g?['Generation years: '+g[1]+' to '+g[2]]:[])],chart:{labels:G.map(x=>x[1]),values:G.map(x=>x[2]-x[1]+1),cap:'Length of each generation in years (labels show the start year).'}})};
$('#go').onclick=run;run()}};

const AZ='abcdefghijklmnopqrstuvwxyz',ms=(s,d)=>t=>[...t].map(c=>{const i=AZ.indexOf(c.toLowerCase());if(i>=0)return [...s][i];const n='0123456789'.indexOf(c);return d&&n>=0?[...d][n]:c}).join('');
const mk2=(U,L,h={})=>t=>[...t].map(ch=>{const c=ch.charCodeAt(0);if(h[ch])return h[ch];if(c>=65&&c<=90)return String.fromCodePoint(U+c-65);if(c>=97&&c<=122)return String.fromCodePoint(L+c-97);return ch}).join('');
const UD='ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz';
const FT={'bold-text-generator':[mk2(0x1D400,0x1D41A),mk2(0x1D5D4,0x1D5EE),mk2(0x1D468,0x1D482),mk2(0x1D63C,0x1D656)],
'italic-text-generator':[mk2(0x1D434,0x1D44E,{h:'ℎ'}),mk2(0x1D468,0x1D482),mk2(0x1D608,0x1D622)],
'upside-down-text-generator':[t=>[...t.toLowerCase()].map(c=>{const i=AZ.indexOf(c);return i>=0?UD[i]:({'?':'¿','!':'¡','.':'˙',',':"'"})[c]||c}).reverse().join('')],
'tiny-text-generator':[ms('ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ','⁰¹²³⁴⁵⁶⁷⁸⁹'),ms('ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz','₀₁₂₃₄₅₆₇₈₉'),ms('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ')]};
Object.keys(FT).forEach(k=>T[k]=()=>{const run=()=>{const t=$('#tx').value||'Your text';show({title:'Styled text',lines:FT[k].map(f=>f(t)),copy:1})};$('#tx').oninput=run;run()});
const NM={'fantasy-name-generator':[['Ael','Thal','Eri','Kor','Vael','Mor','Syl','Dra','Fen','Isil','Zar','Bran'],['an','ir','eth','or','ael'],['dor','wyn','iel','thas','mir','gorn','ia','os']],
'dragon-name-generator':[['Ember','Storm','Shadow','Ash','Frost','Iron','Night','Blaze','Thunder','Gold','Venom','Moon'],0,['fang','wing','scale','claw','flame','tail','roar','heart']],
'cute-name-generator':[['Peachy','Fluffy','Mochi','Sunny','Bubbly','Honey','Cotton','Snuggly','Tiny','Sweet','Dandy','Lucky'],0,['Bean','Pie','Button','Cloud','Pudding','Muffin','Bunny','Dumpling'],' '],
'warrior-cat-name-generator':[['Fire','Storm','Dust','Leaf','Moon','Shadow','Frost','Bramble','Ash','Fern','Mist','River'],0,['heart','pelt','claw','fur','tail','whisker','stripe','fall']]};
Object.keys(NM).forEach(k=>T[k]=()=>{const[p,m,s,sp]=NM[k],pk=a=>a[Math.floor(rnd()*a.length)];
const run=()=>{const n=Math.min(Math.max(+$('#ct').value||10,1),50),o=new Set();let g=0;while(o.size<n&&g++<500){o.add(pk(p)+(m&&rnd()<.4?pk(m):'')+(sp||'')+pk(s))}show({title:'Name ideas',lines:[...o],copy:1})};$('#go').onclick=run;run()});
T['coin-flip-generator']=()=>{const run=()=>{const n=Math.min(Math.max(+$('#ct').value||1,1),1000);let h=0,st=0,mx=0,last=-1;for(let i=0;i<n;i++){const x=rnd()<.5?1:0;h+=x;st=x===last?st+1:1;last=x;mx=Math.max(mx,st)}const t=n-h;
show({title:'Coin flip',big:n===1?(h?'HEADS':'TAILS'):`Heads ${h} · Tails ${t}`,lines:['Flips: '+n,`Heads: ${h} (${(h/n*100).toFixed(1)}%)`,`Tails: ${t} (${(t/n*100).toFixed(1)}%)`,'Longest streak: '+mx],chart:{labels:['Heads','Tails'],values:[h,t],cap:'Number of heads and tails.'}})};$('#go').onclick=run;run()};
T['dice-roller']=()=>{const run=()=>{const n=Math.min(Math.max(+$('#dc').value||1,1),20),s=+$('#sd').value,r=[];for(let i=0;i<n;i++)r.push(1+Math.floor(rnd()*s));const sum=r.reduce((a,b)=>a+b,0),f=Array(Math.min(s,20)).fill(0);
if(s<=20)r.forEach(v=>f[v-1]++);show({title:`Dice roll (${n}d${s})`,big:r.join(' + ')+' = '+sum,lines:['Total: '+sum,'Average: '+(sum/n).toFixed(2),'Lowest: '+Math.min(...r),'Highest: '+Math.max(...r)],chart:s<=20?{labels:f.map((_,i)=>i+1),values:f,cap:'How many times each face came up.'}:null})};$('#go').onclick=run;run()};
T['random-letter-generator']=()=>{const run=()=>{const n=Math.min(Math.max(+$('#ct').value||1,1),200),c=$('#cs').value;let o=[];for(let i=0;i<n;i++){let l=AZ[Math.floor(rnd()*26)];l=c==='u'?l.toUpperCase():c==='l'?l:(rnd()<.5?l.toUpperCase():l);o.push(l)}
const v=o.filter(x=>'aeiou'.includes(x.toLowerCase())).length;show({title:'Random letters',big:o.join(' '),lines:['Count: '+n,'Vowels: '+v,'Consonants: '+(n-v)],chart:{labels:['Vowels','Consonants'],values:[v,n-v],cap:'Vowels compared with consonants.'}})};$('#go').onclick=run;run()};
const tl=$('#tool'),fn=tl&&(T[tl.dataset.tool]||(window.XT&&XT[tl.dataset.tool]));if(fn)fn();
const cf=$('#cf');if(cf)cf.onsubmit=async e=>{e.preventDefault();const m=$('#cm');m.textContent='Sending…';try{const r=await fetch(cf.action,{method:'POST',body:new FormData(cf)});const j=await r.json();m.textContent=j.success?'Thank you! Your message was sent.':'Sorry, it failed. Please email us.';if(j.success)cf.reset()}catch(x){m.textContent='Network error. Please try again.'}};
