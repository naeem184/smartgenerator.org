const DAY=864e5,ymd=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');if(!m)return NaN;const t=Date.UTC(+m[1],+m[2]-1,+m[3]),d=new Date(t);return d.getUTCMonth()===+m[2]-1&&d.getUTCDate()===+m[3]?t:NaN};
function pickDates(a,b,n,flt,uniq,rnd){const s=ymd(a),e=ymd(b);if(isNaN(s)||isNaN(e)||e<s||(e-s)/DAY>36600)return null;const pool=[];
 for(let t=s;t<=e;t+=DAY){const w=new Date(t).getUTCDay();if(flt==='wd'&&(w===0||w===6))continue;if(flt==='we'&&w!==0&&w!==6)continue;pool.push(t)}
 if(!pool.length)return{pool:0,out:[]};const out=[],used=new Set();n=uniq?Math.min(n,pool.length):n;
 while(out.length<n){const i=Math.floor(rnd()*pool.length);if(uniq&&used.has(i))continue;used.add(i);out.push(pool[i])}return{pool:pool.length,out}}
const STOP=new Set('a,an,the,and,or,but,of,to,in,on,at,for,with,from,by,is,are,was,were,be,it,this,that,my,your,our,how,what,why,i,you,we,as,so,do,does,can,will,vs'.split(','));
function ytTags(title,extra,limit){const clean=s=>s.toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu,' ').replace(/\s+/g,' ').trim();
 const t=clean(title),words=t.split(' ').filter(Boolean),all=[],add=x=>{x=x.trim();if(x&&!all.includes(x))all.push(x)};
 const ex=extra.split(',').map(clean).filter(Boolean);ex.forEach(add);if(t&&t.length<=60)add(t);
 for(let n=3;n>=2;n--)for(let i=0;i+n<=words.length;i++){const g=words.slice(i,i+n);if(!STOP.has(g[0])&&!STOP.has(g[n-1]))add(g.join(' '))}
 words.filter(w=>!STOP.has(w)&&w.length>1).forEach(add);
 const res=[];let len=0;for(const x of all){const c=x.length+(res.length?1:0);if(len+c>limit)continue;res.push(x);len+=c}
 const tag=x=>'#'+x.split(' ').map(w=>w[0].toUpperCase()+w.slice(1)).join('');const hs=[...ex,...words.filter(w=>!STOP.has(w)&&w.length>2)].filter((x,i,a)=>a.indexOf(x)===i).slice(0,5).map(tag);
 return{tags:res,len,found:all.length,hs}}
function wheelRot(rot,i,n,off,spins){const seg=2*Math.PI/n,want=-Math.PI/2-(i+off)*seg,d=((want-rot)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);return rot+2*Math.PI*spins+d}
function wheelIdx(rot,n){const seg=2*Math.PI/n;return Math.floor((((-Math.PI/2-rot)%(2*Math.PI))+2*Math.PI)%(2*Math.PI)/seg)}
if(typeof module!=='undefined')module.exports={pickDates,ytTags,wheelRot,wheelIdx};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
const E6=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const W=['zero','one','two','three','four','five','six','seven','eight','nine'];
XT['tambola-number-generator']=()=>{let bag,called,tm=null;
 const reset=()=>{bag=Array.from({length:90},(_,i)=>i+1);for(let i=89;i>0;i--){const j=Math.floor(rnd()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}called=[]};
 const board=()=>{const cv=document.createElement('canvas'),s=44;cv.width=10*s+20;cv.height=9*s+20;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.textAlign='center';c.font='bold 18px sans-serif';
  for(let n=1;n<=90;n++){const x=10+((n-1)%10)*s,y=10+Math.floor((n-1)/10)*s,on=called.includes(n);c.fillStyle=on?(n===called[called.length-1]?'#ff5a36':'#0b7a75'):'#eef3f1';c.fillRect(x+2,y+2,s-4,s-4);c.fillStyle=on?'#fff':'#6b7f7d';c.fillText(n,x+s/2,y+s/2+6)}cv.className='qr';return cv};
 const out=()=>{const k=called.length,last=called[k-1],dec=Array(9).fill(0);called.forEach(n=>dec[Math.floor((n-1)/10)]++);
  show({title:'Tambola numbers called',big:k?String(last):'Press the button',raw:called.join(', ')||'No numbers yet',lines:['Numbers called: '+k+' of 90','Numbers left: '+(90-k),'Last five: '+(called.slice(-5).reverse().join(', ')||'none')],chart:{labels:['1-10','11-20','21-30','31-40','41-50','51-60','61-70','71-80','81-90'],values:dec,cap:'How many numbers were called in each row of the board.'},img:board()})};
 const next=()=>{if(!bag.length){if(tm){clearInterval(tm);tm=null;$('#au').textContent='▶ Auto call'}return}const n=bag.pop();called.push(n);out();
  if($('#sp').checked&&window.speechSynthesis){const t=n<10?W[n]:W[Math.floor(n/10)]+' '+W[n%10]+', '+n;speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t))}};
 $('#go').onclick=next;$('#rs').onclick=()=>{if(tm){clearInterval(tm);tm=null;$('#au').textContent='▶ Auto call'}reset();out()};
 $('#au').onclick=()=>{if(tm){clearInterval(tm);tm=null;$('#au').textContent='▶ Auto call';return}$('#au').textContent='■ Stop';next();tm=setInterval(next,Math.max(2,+$('#iv').value||6)*1000)};
 reset();out()};
XT['random-date-generator']=()=>{const F={iso:d=>new Date(d).toISOString().slice(0,10),long:d=>new Date(d).toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'}),us:d=>new Date(d).toLocaleDateString('en-US',{timeZone:'UTC'}),eu:d=>new Date(d).toLocaleDateString('en-GB',{timeZone:'UTC'})};
 const run=()=>{const n=Math.min(Math.max(Math.floor(+$('#ct').value)||1,1),100),r=pickDates($('#sd').value,$('#ed').value,n,$('#wf').value,$('#un').checked,rnd);
  if(!r){$('#out').textContent='Please choose a start date and an end date that is the same or later (up to 100 years).';return}if(!r.pool){$('#out').textContent='No days match your filter in this range.';return}
  let o=r.out;if($('#so').checked)o=o.slice().sort((a,b)=>a-b);const wd=Array(7).fill(0);o.forEach(t=>wd[(new Date(t).getUTCDay()+6)%7]++);const f=F[$('#fm').value];
  show({title:'Random dates',big:o.length===1?F.long(o[0]):'',lines:[...o.map(t=>f(t)),'Days to choose from: '+r.pool],chart:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],values:wd,cap:'How many of the dates fall on each weekday.'}})};
 const y=new Date().getFullYear();$('#sd').value=y+'-01-01';$('#ed').value=y+'-12-31';['sd','ed','fm','wf','so','un','ct'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['number-generator-wheel']=()=>{let rot=0,busy=false,hist=[];const P=['#0b7a75','#ff5a36','#5b3cc4','#e0861a','#2f6fed','#d6336c','#2b9348','#8a6f00','#00a6a6','#7a4b2a'];
 const items=()=>{if($('#md').value==='n'){const n=Math.min(Math.max(Math.floor(+$('#nn').value)||10,2),50);return Array.from({length:n},(_,i)=>String(i+1))}return $('#li').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,50)};
 const draw=()=>{const L=items(),n=L.length,cv=$('#wh'),c=cv.getContext('2d'),S=cv.width,R=S/2-14,seg=2*Math.PI/n;c.clearRect(0,0,S,S);c.save();c.translate(S/2,S/2);c.rotate(rot);
  L.forEach((t,i)=>{c.beginPath();c.moveTo(0,0);c.arc(0,0,R,i*seg,(i+1)*seg);c.closePath();c.fillStyle=P[i%P.length];c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();c.save();c.rotate((i+.5)*seg);c.fillStyle='#fff';c.textAlign='right';c.font='bold '+Math.max(11,Math.min(22,Math.floor(600/n)))+'px sans-serif';c.fillText(t.slice(0,16),R-12,6);c.restore()});c.restore();
  c.beginPath();c.moveTo(S/2-14,2);c.lineTo(S/2+14,2);c.lineTo(S/2,32);c.closePath();c.fillStyle='#222';c.fill();c.beginPath();c.arc(S/2,S/2,16,0,7);c.fillStyle='#fff';c.fill()};
 const spin=()=>{if(busy)return;const L=items();if(L.length<2){$('#out').textContent='Add at least two items.';return}busy=true;const n=L.length,w=Math.floor(rnd()*n),fin=wheelRot(rot,w,n,.1+rnd()*.8,5+Math.floor(rnd()*3)),st=rot,t0=performance.now(),D=4200;
  const step=t=>{const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);rot=st+(fin-st)*e;draw();if(p<1)requestAnimationFrame(step);else{busy=false;const r=L[wheelIdx(rot,n)];hist.push(r);
   show({title:'Wheel result',big:E6(r),lines:['Winner: '+E6(r),'Spins so far: '+hist.length,'Recent results: '+E6(hist.slice(-8).reverse().join(', '))]});
   if($('#rm').checked&&$('#md').value==='l'){const ls=$('#li').value.split('\n'),k=ls.findIndex(x=>x.trim()===r);if(k>=0){ls.splice(k,1);$('#li').value=ls.join('\n');draw()}}}};requestAnimationFrame(step)};
 ['md','nn','li'].forEach(i=>$('#'+i).oninput=()=>{hist=[];draw()});$('#go').onclick=spin;draw()};
XT['youtube-tag-generator']=()=>{const run=()=>{const t=$('#tt').value.trim();if(!t){$('#out').textContent='Please type your video title or topic.';return}
 const r=ytTags(t,$('#kx').value,500);if(!r.tags.length){$('#out').textContent='Please use letters or numbers in your title.';return}
 const txt=r.tags.join(', ');show({title:'YouTube tags',big:'',raw:txt+'\n\nHashtags: '+r.hs.slice(0,3).join(' '),html:`<p class="big" style="font-size:18px">${E6(txt)}</p>`,lines:['Tags: '+r.tags.length+' (from '+r.found+' ideas)','Characters used: '+r.len+' of 500','Suggested hashtags: '+r.hs.join(' ')],chart:{labels:['Used','Left'],values:[r.len,500-r.len],cap:'Characters used and left of the 500 character tag limit.'}})};
 $('#go').onclick=run;run()};
}
