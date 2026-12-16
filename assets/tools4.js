const CT=[['Forest','wood','#2e7d32',4],['Pasture','sheep','#8bc34a',4],['Fields','wheat','#f2b81c',4],['Hills','brick','#c8553d',3],['Mountains','ore','#78909c',3],['Desert','none','#e3d3a1',1]];
const CROWS=[3,4,5,4,3],CNUM=[2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12];
function catan(rnd){
 const pos=[];CROWS.forEach((n,r)=>{for(let i=0;i<n;i++)pos.push({r,i,x:(5-n)/2+i+.5,y:r*.866})});
 const adj=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<1.01,hot=n=>n===6||n===8;
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 for(let t=1;t<=3000;t++){
  const types=sh(CT.flatMap(([name,res,col,k])=>Array(k).fill({name,res,col}))),nums=sh(CNUM);let k=0;
  const tiles=pos.map((p,i)=>({...p,...types[i],num:types[i].res==='none'?0:nums[k++]}));
  if(tiles.every(a=>!hot(a.num)||tiles.every(b=>b===a||!adj(a,b)||!hot(b.num))))return{tiles,tries:t}}
 return null}
const ASC={detailed:' .:-=+*#%@',simple:' .oO@',blocks:' ░▒▓█',binary:' 01'};
function asciiOf(px,w,h,ramp,inv){let s='';for(let y=0;y<h;y++){for(let x=0;x<w;x++){const i=(y*w+x)*4,a=px[i+3]/255,lum=(0.299*px[i]+0.587*px[i+1]+0.114*px[i+2])*a+255*(1-a);let t=1-lum/255;if(inv)t=1-t;s+=ramp[Math.round(t*(ramp.length-1))]}s+='\n'}return s}
const DFMT=(d,s)=>{const L=undefined;switch(s){case't':return d.toLocaleTimeString(L,{hour:'numeric',minute:'2-digit'});case'T':return d.toLocaleTimeString(L,{timeStyle:'medium'});case'd':return d.toLocaleDateString(L,{dateStyle:'short'});case'D':return d.toLocaleDateString(L,{dateStyle:'long'});case'f':return d.toLocaleString(L,{dateStyle:'long',timeStyle:'short'});case'F':return d.toLocaleString(L,{dateStyle:'full',timeStyle:'short'});
 default:{const sec=(d-Date.now())/1000,u=[['year',31536000],['month',2592000],['day',86400],['hour',3600],['minute',60],['second',1]];for(const[n,v]of u)if(Math.abs(sec)>=v||n==='second')return new Intl.RelativeTimeFormat(L,{numeric:'auto'}).format(Math.round(sec/v),n)}}};
if(typeof module!=='undefined')module.exports={catan,asciiOf,DFMT,ASC};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
const E4=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
XT['catan-board-generator']=()=>{
 const run=()=>{const b=catan(rnd);if(!b){$('#out').textContent='Please try again.';return}
  const U=90,W=5*U+20,H=Math.round(4*.866*U+1.1547*U+20),cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,H);
  const R=U/Math.sqrt(3),pips={},cnt={};
  b.tiles.forEach(t=>{const cx=10+t.x*U,cy=10+.5774*U+t.y*U;c.beginPath();for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-90);c.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a))}c.closePath();c.fillStyle=t.col;c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();
   c.textAlign='center';c.fillStyle='#fff';c.font='bold 12px sans-serif';c.fillText(t.res==='none'?'Desert':t.res,cx,cy-24);cnt[t.name]=(cnt[t.name]||0)+1;
   if(t.num){c.beginPath();c.arc(cx,cy+4,19,0,7);c.fillStyle='#f6ecd0';c.fill();const hot=t.num===6||t.num===8;c.fillStyle=hot?'#c62828':'#222';c.font='bold 20px sans-serif';c.fillText(t.num,cx,cy+11);const p=6-Math.abs(7-t.num);pips[t.res]=(pips[t.res]||0)+p;
    for(let k=0;k<p;k++){c.beginPath();c.arc(cx+(k-(p-1)/2)*5,cy+30,1.8,0,7);c.fillStyle=hot?'#c62828':'#222';c.fill()}}});cv.className='qr';
  const RS=['wood','brick','sheep','wheat','ore'],nm={wood:'Wood',brick:'Brick',sheep:'Sheep',wheat:'Wheat',ore:'Ore'};
  show({title:'Catan board',lines:['Hexes: 19 (18 with number tokens)','Forest '+cnt.Forest+' · Pasture '+cnt.Pasture+' · Fields '+cnt.Fields+' · Hills '+cnt.Hills+' · Mountains '+cnt.Mountains+' · Desert '+cnt.Desert,...RS.map(r=>`${nm[r]} dots (chance): ${pips[r]||0}`),'6 and 8 are never next to each other.'],chart:{labels:RS.map(r=>nm[r]),values:RS.map(r=>pips[r]||0),cap:'Total dots on each resource. More dots means that resource is rolled more often.'},img:cv})};
 $('#go').onclick=run;run()};
XT['discord-timestamp-generator']=()=>{
 const now=()=>{const d=new Date(Date.now()-new Date().getTimezoneOffset()*6e4);$('#dt').value=d.toISOString().slice(0,16)};
 const N={t:'Short time',T:'Long time',d:'Short date',D:'Long date',f:'Short date and time',F:'Long date and time',R:'Relative time'};
 const run=()=>{const d=new Date($('#dt').value);if(isNaN(d)){$('#out').textContent='Please choose a date and time.';return}const u=Math.floor(d/1000),codes=Object.keys(N).map(s=>`<t:${u}:${s}>`);
  show({title:'Discord timestamps',big:'Unix time: '+u,lines:Object.keys(N).map((s,i)=>`<b>${N[s]}</b> <code>${E4(codes[i])}</code> → ${E4(DFMT(d,s))}`),cp:codes,copy:1})};
 $('#dt').oninput=run;$('#nw').onclick=()=>{now();run()};now();run()};
XT['ascii-art-generator']=()=>{let src=null;
 const sample=()=>{const c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,200,200);const g=x.createRadialGradient(100,100,10,100,100,90);g.addColorStop(0,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.beginPath();x.arc(100,100,90,0,7);x.fill();x.fillStyle='#fff';x.fillRect(65,70,18,28);x.fillRect(117,70,18,28);x.lineWidth=10;x.strokeStyle='#fff';x.beginPath();x.arc(100,110,45,.15*Math.PI,.85*Math.PI);x.stroke();return c};
 src=sample();
 const run=()=>{const cols=Math.min(Math.max(+$('#cl').value||80,20),200),sw=src.width,sh=src.height,rows=Math.max(1,Math.round(cols*sh/sw*.5)),c=document.createElement('canvas');c.width=cols;c.height=rows;const x=c.getContext('2d');x.drawImage(src,0,0,cols,rows);
  const t=asciiOf(x.getImageData(0,0,cols,rows).data,cols,rows,ASC[$('#cs').value],$('#iv').checked),L=t.split('\n'),o=document.createElement('canvas'),fs=10;o.width=cols*6+20;o.height=rows*fs+20;const y=o.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,o.width,o.height);y.fillStyle='#000';y.font=fs+'px monospace';L.forEach((l,i)=>y.fillText(l,10,10+(i+1)*fs-2));
  show({title:'ASCII art',raw:t,html:`<pre class="ascii">${E4(t)}</pre>`,lines:[`Size: ${cols} × ${rows} characters`,'Characters: "'+ASC[$('#cs').value]+'"'],img:o})};
 $('#im').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{src=im;run()};im.src=URL.createObjectURL(f)};
 ['cl','cs','iv'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
const YN={en:['Yes','No','Maybe'],de:['Ja','Nein','Vielleicht'],da:['Ja','Nej','Måske']};
XT['yes-or-no-generator']=()=>{const T=[0,0,0];
 const run=()=>{const L=YN[$('#lg').value],k=$('#mb').checked?3:2,i=Math.floor(rnd()*k),q=$('#qn').value.trim();T[i]++;
  show({title:'Yes or no',big:L[i].toUpperCase()+'!',lines:[q?'Question: '+E4(q):'','Answer: '+L[i],'Answers so far in this visit: '+T.reduce((a,b)=>a+b,0)].filter(Boolean),chart:{labels:L.slice(0,k),values:T.slice(0,k),cap:'Your answers so far in this visit.'}})};
 $('#go').onclick=run;$('#lg').oninput=()=>{T.fill(0)}};
}
