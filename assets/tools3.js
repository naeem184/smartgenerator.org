const MC=(d,mode)=>{const c=(d-1)/2,r2=d*d/4,ins=(x,y)=>x>=0&&y>=0&&x<d&&y<d&&((x-c)**2+(y-c)**2<=r2),g=[];
 for(let y=0;y<d;y++){const row=[];for(let x=0;x<d;x++){let on=ins(x,y);
  if(on&&mode!=='f'){const n4=!(ins(x-1,y)&&ins(x+1,y)&&ins(x,y-1)&&ins(x,y+1));const n8=n4||!(ins(x-1,y-1)&&ins(x+1,y-1)&&ins(x-1,y+1)&&ins(x+1,y+1));on=mode==='t'?n8:n4}
  row.push(on)}g.push(row)}return g};
const MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.','.':'.-.-.-',',':'--..--','?':'..--..',"'":'.----.','!':'-.-.--','/':'-..-.','(':'-.--.',')':'-.--.-','&':'.-...',':':'---...',';':'-.-.-.','=':'-...-','+':'.-.-.','-':'-....-','_':'..--.-','"':'.-..-.','$':'...-..-','@':'.--.-.'};
const toMorse=t=>t.toUpperCase().split(/\s+/).filter(Boolean).map(w=>[...w].filter(c=>MORSE[c]).map(c=>MORSE[c]).join(' ')).filter(Boolean).join(' / ');
const fromMorse=m=>{const R=Object.fromEntries(Object.entries(MORSE).map(([k,v])=>[v,k]));return m.trim().split(/\s*\/\s*|\s{3,}/).map(w=>w.split(/\s+/).map(c=>R[c]||'?').join('')).join(' ')};
const WORLD={Africa:'Algeria,Angola,Botswana,Cameroon,Egypt,Ethiopia,Ghana,Ivory Coast,Kenya,Libya,Madagascar,Mali,Morocco,Mozambique,Namibia,Nigeria,Rwanda,Senegal,South Africa,Sudan,Tanzania,Tunisia,Uganda,Zambia,Zimbabwe',
Asia:'Afghanistan,Bangladesh,Bhutan,Cambodia,China,India,Indonesia,Iran,Iraq,Japan,Jordan,Kazakhstan,Laos,Malaysia,Maldives,Mongolia,Nepal,Oman,Pakistan,Philippines,Qatar,Saudi Arabia,Singapore,South Korea,Sri Lanka,Thailand,Turkey,United Arab Emirates,Uzbekistan,Vietnam',
Europe:'Albania,Austria,Belgium,Bulgaria,Croatia,Czech Republic,Denmark,Estonia,Finland,France,Germany,Greece,Hungary,Iceland,Ireland,Italy,Latvia,Lithuania,Luxembourg,Malta,Netherlands,Norway,Poland,Portugal,Romania,Serbia,Slovakia,Slovenia,Spain,Sweden,Switzerland,Ukraine,United Kingdom',
'North America':'Canada,Costa Rica,Cuba,Dominican Republic,El Salvador,Guatemala,Haiti,Honduras,Jamaica,Mexico,Nicaragua,Panama,United States',
'South America':'Argentina,Bolivia,Brazil,Chile,Colombia,Ecuador,Guyana,Paraguay,Peru,Suriname,Uruguay,Venezuela',
Oceania:'Australia,Fiji,New Zealand,Papua New Guinea,Samoa,Solomon Islands,Tonga,Vanuatu'};
if(typeof module!=='undefined')module.exports={MC,toMorse,fromMorse,WORLD};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
XT['minecraft-circle-generator']=()=>{
 const run=()=>{const d=Math.min(Math.max(Math.floor(+$('#dm').value)||5,3),100),mode=$('#md').value,g=MC(d,mode);
  const rc=g.map(r=>r.filter(Boolean).length),n=rc.reduce((a,b)=>a+b,0),cs=Math.max(4,Math.min(16,Math.floor(640/d))),cv=document.createElement('canvas');cv.width=cv.height=d*cs;const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);let svg='';
  g.forEach((row,y)=>row.forEach((on,x)=>{c.fillStyle=on?'#2e8b57':'#eef3f1';c.fillRect(x*cs,y*cs,cs,cs);if(on)svg+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#2e8b57"/>`;if(cs>=8){c.strokeStyle='rgba(0,0,0,.12)';c.strokeRect(x*cs+.5,y*cs+.5,cs,cs)}}));
  const half=Math.ceil(d/2),odd=d%2===1;cv.className='qr';
  show({title:`Minecraft circle, diameter ${d}`,lines:[`Diameter: ${d} blocks (radius ${d/2})`,`Blocks needed: ${n}`,`Stacks of 64: ${Math.floor(n/64)} full + ${n%64} blocks`,`Centre: ${odd?'one centre block':'a 2 × 2 centre'}`,`Style: ${{o:'Outline',t:'Thick outline',f:'Filled'}[mode]}`],chart:{labels:rc.slice(0,half).map((_,i)=>i+1),values:rc.slice(0,half),cap:'Blocks in each row, counted from the top to the middle. The bottom half is the same.'},img:cv,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d} ${d}" shape-rendering="crispEdges"><rect width="${d}" height="${d}" fill="#fff"/>${svg}</svg>`})};
 ['dm','md'].forEach(i=>$('#'+i).oninput=run);document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{$('#dm').value=b.dataset.d;run()});$('#go').onclick=run;run()};
XT['frequency-generator']=()=>{let ac,osc,gn,on=false;
 const N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],note=f=>{const n=Math.round(12*Math.log2(f/440)+69);return N[(n%12+12)%12]+(Math.floor(n/12)-1)};
 const wave=(t,f)=>{const p=f%1;return t==='sine'?Math.sin(2*Math.PI*p):t==='square'?(p<.5?1:-1):t==='sawtooth'?2*(p-Math.floor(p+.5)):2*Math.abs(2*(p-Math.floor(p+.5)))-1};
 const run=()=>{const f=Math.min(Math.max(+$('#fq').value||440,20),20000),t=$('#wv').value,cv=document.createElement('canvas');cv.width=700;cv.height=180;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,700,180);c.strokeStyle='#0b7a75';c.lineWidth=3;c.beginPath();
  for(let x=0;x<=700;x++){const y=90-70*wave(t,3*x/700);x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();cv.className='qr';
  const band=f<60?'sub-bass':f<250?'bass':f<2000?'midrange':f<6000?'upper mids':'treble';
  if(osc){osc.frequency.setTargetAtTime(f,ac.currentTime,.01);osc.type=t;gn.gain.setTargetAtTime(+$('#vl').value/100*.5,ac.currentTime,.02)}
  show({title:'Tone settings',big:f+' Hz',lines:['Wave: '+t,'Nearest note: '+note(f),'Period: '+(1000/f).toFixed(3)+' ms','Wavelength in air: '+(343/f).toFixed(3)+' m (at about 343 m/s)','Range: '+band],img:cv})};
 $('#pl').onclick=()=>{if(on){osc.stop();on=false;osc=null;$('#pl').textContent='▶ Play tone';return}
  ac=ac||new(window.AudioContext||window.webkitAudioContext)();osc=ac.createOscillator();gn=ac.createGain();gn.gain.value=0;osc.connect(gn).connect(ac.destination);osc.start();on=true;$('#pl').textContent='■ Stop';run()};
 document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{$('#fq').value=b.dataset.f;run()});['fq','wv','vl'].forEach(i=>$('#'+i).oninput=run);run()};
XT['morse-code-generator']=()=>{let ac;
 const run=()=>{const m=$('#mm').value,v=$('#mi').value;const out=m==='t'?toMorse(v):fromMorse(v);if(!out){$('#out').textContent='Please type something to translate.';return}
  const dots=(out.match(/\./g)||[]).length,dash=(out.match(/-/g)||[]).length;window.MO=m==='t'?out:v;
  show({title:m==='t'?'Text to Morse code':'Morse code to text',big:out.replace(/&/g,'&amp;').replace(/</g,'&lt;'),lines:['Dots: '+dots,'Dashes: '+dash,'Characters: '+out.replace(/[ /]/g,'').length],chart:{labels:['Dots','Dashes'],values:[dots,dash],cap:'Number of dots and dashes.'}});R.big=out};
 $('#pb').onclick=()=>{if(!window.MO)run();ac=ac||new(window.AudioContext||window.webkitAudioContext)();let t=ac.currentTime+.05;const u=.08;
  for(const ch of window.MO){if(ch==='.'||ch==='-'){const o=ac.createOscillator(),g=ac.createGain(),l=ch==='.'?u:3*u;o.frequency.value=600;g.gain.value=.2;o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l);t+=l+u}else if(ch===' ')t+=2*u;else if(ch==='/')t+=2*u}};
 ['mm','mi'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['random-country-generator']=()=>{const run=()=>{const ct=$('#cn').value,all=[];for(const k in WORLD)if(ct==='all'||ct===k)WORLD[k].split(',').forEach(n=>all.push([n,k]));
  const n=Math.min(Math.max(+$('#ct').value||1,1),all.length),o=[],s=new Set();while(o.length<n){const i=Math.floor(rnd()*all.length);if(!s.has(i)){s.add(i);o.push(all[i])}}
  const cnt={};o.forEach(x=>cnt[x[1]]=(cnt[x[1]]||0)+1);const ks=Object.keys(cnt);
  show({title:'Random countries',big:o.map(x=>x[0]).join(', '),lines:[...o.map(x=>`${x[0]} (${x[1]})`),'Pool size: '+all.length+' countries'],chart:ks.length>1?{labels:ks.map(k=>k.replace('North ','N. ').replace('South ','S. ')),values:ks.map(k=>cnt[k]),cap:'How many picked countries come from each continent.'}:null})};
 $('#go').onclick=run;$('#cn').oninput=run;run()};
}
