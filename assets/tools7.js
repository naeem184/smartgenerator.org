const rg=(a,b)=>Array.from({length:b-a+1},(_,i)=>String.fromCharCode(a+i));
const ZUP=[...rg(0x300,0x314),...rg(0x33D,0x344),...rg(0x34A,0x34C),...rg(0x350,0x352),'\u0357','\u035B',...rg(0x363,0x36F)];
const ZDN=[...rg(0x316,0x319),...rg(0x31C,0x320),...rg(0x323,0x326),...rg(0x329,0x333),...rg(0x339,0x33C),'\u0345',...rg(0x347,0x349),'\u034D','\u034E',...rg(0x353,0x356),'\u0359','\u035A'];
const ZMD=['\u0315','\u031B','\u0321','\u0322','\u0327','\u0328',...rg(0x334,0x338),'\u0358',...rg(0x35C,0x362)];
function zalgo(t,s,o,rnd){const p=a=>a[Math.floor(rnd()*a.length)];let r='';for(const ch of t){r+=ch;if(/\s/.test(ch))continue;
 if(o.u)for(let i=Math.floor(rnd()*(s+1));i>0;i--)r+=p(ZUP);if(o.m)for(let i=Math.floor(rnd()*(s+1));i>0;i--)r+=p(ZMD);if(o.d)for(let i=Math.floor(rnd()*(s+1));i>0;i--)r+=p(ZDN)}return r}
const mkS=(U,L,h={})=>t=>[...t].map(ch=>{const c=ch.charCodeAt(0);if(h[ch])return h[ch];if(c>=65&&c<=90)return String.fromCodePoint(U+c-65);if(c>=97&&c<=122)return String.fromCodePoint(L+c-97);return ch}).join('');
const FRK=mkS(0x1D504,0x1D51E,{C:'ℭ',H:'ℌ',I:'ℑ',R:'ℜ',Z:'ℨ'}),BFR=mkS(0x1D56C,0x1D586);
const GOTHIC=t=>[FRK(t),BFR(t),'† '+FRK(t)+' †','✠ '+BFR(t)+' ✠'];
const SA=['Crimson','Silver','Shadow','Thunder','Iron','Neon','Cosmic','Frost','Blazing','Silent','Golden','Midnight','Atomic','Storm','Phantom','Turbo'],
SN=['Falcon','Comet','Wolf','Titan','Viper','Hawk','Ranger','Guardian','Striker','Phoenix','Knight','Panther','Rocket','Shield','Spark','Blade'],
ST=['Captain','Doctor','Lady','Master','Agent','Commander'],SC=['fist','blade','storm','strike','flare','shade','bolt','force'],
SP=['Super speed','Flight','Invisibility','Telepathy','Super strength','Time control','Shape shifting','Ice control','Fire control','Weather control','Healing','Force fields'];
const pk=(a,r)=>a[Math.floor(r()*a.length)];
function hero(r){const a=pk(SA,r),n=pk(SN,r);switch(Math.floor(r()*5)){case 0:return `${a} ${n}`;case 1:return `${pk(ST,r)} ${n}`;case 2:return `The ${a} ${n}`;case 3:return `${pk(ST,r)} ${a}`;default:return a+pk(SC,r)}}
const EM={cute:['🌸','✨','🍓','💖','🌈','☁️','🧸'],cool:['🔥','⚡','🖤','🚀','💪','🎯','😎'],funny:['😂','🤪','🙃','😅','🤷','🍕','🥴'],aesthetic:['🌙','🤍','🌿','✨','🕊️','🍃','🌅'],business:['📩','🚀','💼','📈','✅','🌟','🤝']};
const DEF={cute:['coffee','books','good vibes'],cool:['hustle','music','travel'],funny:['naps','snacks','memes'],aesthetic:['sunsets','poetry','coffee'],business:['quality','service','creativity']};
const BT={cute:['{n} {e}\n{a} · {b} · {c}\nspreading good vibes {f}','{e} {a} lover | {b} addict\n{c} on my mind {f}','Hi, I\'m {n} {e}\nLoves {a} and {b}\nAlways smiling {f}','{a} + {b} = happy me {e}','soft heart, loud laugh {e}\n{a} | {b} | {c}','{n} ✨ {a} dreamer\n{b} on repeat\n{c} for life {e}','Made of {a}, {b} and a little bit of magic {e}','Collecting happy days & {a} {e}\n{b} · {c}'],
cool:['{n}\n{a} | {b} | {c}\nNo limits. No excuses. {e}','{e} Born to {a}\nLiving for {b}','Less talk, more {a}.\n{b} • {c} {e}','{a} by day, {b} by night {e}','Building my own lane.\n{a} · {b} · {c} {e}','Stay humble. Work hard.\n{a} {e} {b}','{n} — {a}, {b}, repeat {e}','Not here to blend in.\n{a} | {b} {e}'],
funny:['{a} is my love language {e}\nI also like {b}','Professional {a} procrastinator {e}\n{b} on the side','I came here for the {a}. Stayed for the {b} {e}','My brain: 99% {a}, 1% {b} {e}','{n}: fluent in {a} and sarcasm {e}','Running on {a}, {b} and bad ideas {e}','Warning: may talk about {a} nonstop {e}','Powered by {a} and {b} {e}\nSend {c} memes'],
aesthetic:['{e} {a} · {b} · {c}','soft light, slow mornings, {a} {e}','collecting moments\n{a} / {b} / {c} {e}','quiet mind, full heart {e}\n{a} | {b}','{n} ✦ {a} ✦ {b}','golden hour & {a} {e}','somewhere between {a} and {b} {e}','wandering through {a}, {b} and {c} {e}'],
business:['{n} | {a} & {b}\nHelping you with {c} {e}\nDM for details','{a} • {b} • {c}\nQuality you can trust {e}','{e} {a} specialist\nSharing tips on {b}\nEnquiries: DM','Your go-to for {a} {e}\n{b} | {c}\nDM to work with us','Passionate about {a} {e}\n{b} · {c}\nLet\'s connect','{n}\n{a} | {b}\nNew posts every week {e}']};
function bios(vibe,name,ints,n,useEm,rnd){const d=DEF[vibe],I=[0,1,2].map(i=>ints[i]||d[i]),E=EM[vibe],out=[],tries=[];let g=0;
 const T=BT[vibe].filter(t=>name||!t.includes('{n}'));
 while(out.length<Math.min(n,T.length)&&g++<300){const t=pk(T,rnd);if(tries.includes(t))continue;tries.push(t);
  const s=t.replace(/\{n\}/g,name).replace(/\{a\}/g,I[0]).replace(/\{b\}/g,I[1]).replace(/\{c\}/g,I[2]).replace(/\{e\}/g,useEm?pk(E,rnd):'').replace(/\{f\}/g,useEm?pk(E,rnd):'').replace(/[ \t]+\n/g,'\n').replace(/ {2,}/g,' ').trim();
  if([...s].length<=150)out.push(s)}return out}
if(typeof module!=='undefined')module.exports={zalgo,GOTHIC,hero,bios,BT,SA,SN,ST,SC,SP,ZUP,ZDN,ZMD};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
const E7=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
XT['cursed-text-generator']=()=>{const run=()=>{const t=($('#tx').value||'Cursed text').slice(0,100),o={u:$('#zu').checked,m:$('#zm').checked,d:$('#zd').checked};if(!o.u&&!o.m&&!o.d){$('#out').textContent='Choose at least one direction.';return}
 const L=[['Soft',2],['Medium',5],['Heavy',9]].map(([n,s])=>zalgo(t,s,o,rnd));
 show({title:'Cursed text',lines:L.map((x,i)=>`<span style="display:inline-block;padding:16px 0"><b>${['Soft','Medium','Heavy'][i]}:</b> ${E7(x)}</span>`),cp:L,copy:1})};
 ['tx','zu','zm','zd'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['gothic-text-generator']=()=>{const run=()=>{const t=$('#tx').value||'Gothic text',L=GOTHIC(t);show({title:'Gothic text',lines:L,copy:1})};$('#tx').oninput=run;run()};
XT['superhero-name-generator']=()=>{const run=()=>{const n=Math.min(Math.max(+$('#ct').value||10,1),40),o=new Set();let g=0;while(o.size<n&&g++<1000)o.add(hero(rnd));
 const L=[...o].map(x=>x+($('#pw').checked?' — power idea: '+pk(SP,rnd).toLowerCase():''));show({title:'Superhero names',lines:L,copy:1})};['pw'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['instagram-bio-generator']=()=>{const run=()=>{const v=$('#bv').value,nm=$('#bn').value.trim().slice(0,30),it=$('#bi').value.split(',').map(s=>s.trim()).filter(Boolean).slice(0,3),n=Math.min(Math.max(+$('#ct').value||6,1),8);
 const L=bios(v,nm,it,n,$('#be').checked,rnd);show({title:'Instagram bio ideas',lines:L.map(b=>`<span style="white-space:pre-line">${E7(b)}</span> <small>(${[...b].length}/150)</small>`),cp:L,copy:1})};
 ['bv','bn','bi','be'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
}
