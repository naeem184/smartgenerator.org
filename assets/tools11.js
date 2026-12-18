function xwBuild(items,rnd,tries){let best=null;const key=(x,y)=>x+','+y;
 for(let t=0;t<tries;t++){
  const order=items.slice().sort((a,b)=>b.w.length-a.w.length+(t?(rnd()-.5)*4:0)),cells=new Map(),placed=[],un=[],get=(x,y)=>cells.get(key(x,y));
  const fits=(w,x,y,d)=>{const dx=d==='a'?1:0,dy=d==='d'?1:0;if(get(x-dx,y-dy)||get(x+dx*w.length,y+dy*w.length))return -1;let n=0;
   for(let i=0;i<w.length;i++){const cx=x+dx*i,cy=y+dy*i,c=get(cx,cy);
    if(c){if(c.ch!==w[i]||(d==='a'&&c.h)||(d==='d'&&c.v))return -1;n++}else if(d==='a'){if(get(cx,cy-1)||get(cx,cy+1))return -1}else if(get(cx-1,cy)||get(cx+1,cy))return -1}return n};
  const put=(it,x,y,d)=>{const dx=d==='a'?1:0,dy=d==='d'?1:0;for(let i=0;i<it.w.length;i++){const k=key(x+dx*i,y+dy*i),c=cells.get(k)||{ch:it.w[i],h:false,v:false};if(d==='a')c.h=true;else c.v=true;cells.set(k,c)}placed.push({...it,x,y,d})};
  const bbox=()=>{let a=1e9,b=1e9,c=-1e9,e=-1e9;for(const k of cells.keys()){const[x,y]=k.split(',').map(Number);a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);e=Math.max(e,y)}return[a,b,c,e]};
  put(order[0],0,0,'a');
  for(const it of order.slice(1)){let cand=[];
   for(const[k,c]of cells){if(c.h&&c.v)continue;const[cx,cy]=k.split(',').map(Number);
    for(let i=0;i<it.w.length;i++){if(it.w[i]!==c.ch)continue;const d=c.h?'d':'a',x=d==='a'?cx-i:cx,y=d==='d'?cy-i:cy,n=fits(it.w,x,y,d);
     if(n>=1){const[a,b,e,f]=bbox(),dx=d==='a'?it.w.length-1:0,dy=d==='d'?it.w.length-1:0,w2=Math.max(e,x+dx)-Math.min(a,x)+1,h2=Math.max(f,y+dy)-Math.min(b,y)+1;
      cand.push({x,y,d,sc:n*6-Math.max(w2,h2)*1.5-w2*h2*.05+rnd()*.5})}}}
   if(!cand.length){un.push(it);continue}cand.sort((p,q)=>q.sc-p.sc);put(it,cand[0].x,cand[0].y,cand[0].d)}
  const[a,b,e,f]=bbox(),W=e-a+1,H=f-b+1,sc=placed.length*1000-Math.max(W,H)*10-W*H*.1;
  if(!best||sc>best.sc)best={sc,placed:placed.map(p=>({...p,x:p.x-a,y:p.y-b})),un,W,H}}
 const starts=[...new Set(best.placed.map(p=>p.y*100+p.x))].sort((p,q)=>p-q),num=new Map(starts.map((s,i)=>[s,i+1]));
 best.placed.forEach(p=>p.n=num.get(p.y*100+p.x));
 const grid=Array.from({length:best.H},()=>Array(best.W).fill(''));best.placed.forEach(p=>{for(let i=0;i<p.w.length;i++)grid[p.y+(p.d==='d'?i:0)][p.x+(p.d==='a'?i:0)]=p.w[i]});best.grid=grid;return best}
function xwParse(text){const seen=new Set(),out=[],bad=[];for(const line of text.split('\n')){const s=line.trim();if(!s)continue;const i=s.indexOf(','),w=(i<0?s:s.slice(0,i)).trim().toUpperCase(),c=(i<0?'':s.slice(i+1)).trim();
 if(!/^[A-Z]{3,15}$/.test(w)){bad.push(s.slice(0,20));continue}if(seen.has(w))continue;seen.add(w);out.push({w,c:c||`${w.length} letters`})}return{items:out.slice(0,20),bad}}
function ytParse(s){s=(s||'').trim();if(!s)return null;const H=/^[A-Za-z0-9._-]{3,30}$/,ID=/^UC[A-Za-z0-9_-]{22}$/;
 if(/^https?:\/\//i.test(s)||/^(www\.|m\.)?youtube\.com\//i.test(s)){let u;try{u=new URL(/^https?:/i.test(s)?s:'https://'+s)}catch(e){return null}if(!/(^|\.)youtube\.com$/i.test(u.hostname))return null;const p=u.pathname.split('/').filter(Boolean);
  if(p[0]&&p[0][0]==='@'&&H.test(p[0].slice(1)))return{kind:'handle',path:p[0]};if(p[0]==='channel'&&ID.test(p[1]||''))return{kind:'channel ID',path:'channel/'+p[1]};if((p[0]==='c'||p[0]==='user')&&/^[A-Za-z0-9._-]{2,60}$/.test(p[1]||''))return{kind:'custom name',path:p[0]+'/'+p[1]};return null}
 if(ID.test(s))return{kind:'channel ID',path:'channel/'+s};const h=s.replace(/^@/,'');return H.test(h)?{kind:'handle',path:'@'+h}:null}
function ytLinks(path){const url=`https://www.youtube.com/${path}?sub_confirmation=1`;return{url,html:`<a href="${url}" target="_blank" rel="noopener">Subscribe</a>`,md:`[Subscribe](${url})`}}
function anaCounts(s){const c={};for(const ch of s.toLowerCase().replace(/[^a-z]/g,''))c[ch]=(c[ch]||0)+1;return c}
function anaPerms(s){const L=s.toLowerCase().replace(/[^a-z]/g,''),c=anaCounts(L);let r=1n;for(let i=2n;i<=BigInt(L.length);i++)r*=i;for(const k in c)for(let i=2n;i<=BigInt(c[k]);i++)r/=i;return r}
function anaCheck(a,b){const x=a.toLowerCase().replace(/[^a-z]/g,''),y=b.toLowerCase().replace(/[^a-z]/g,'');if(!x||!y)return'empty';if(x===y)return'same';const p=anaCounts(x),q=anaCounts(y);return Object.keys({...p,...q}).every(k=>(p[k]||0)===(q[k]||0))?'yes':'no'}
function anaScramble(text,mode,n,rnd){const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},low=text.toLowerCase();
 const one=()=>{if(mode==='words')return low.replace(/[a-z]+/g,w=>sh([...w]).join(''));const L=sh([...low].filter(c=>/[a-z]/.test(c)));let i=0;return[...low].map(c=>/[a-z]/.test(c)?L[i++]:c).join('')};
 const max=Number(anaPerms(low)>50n?50n:anaPerms(low)),out=new Set();let g=0;while(out.size<Math.min(n,max-1)&&g++<400){const s=one();if(s!==low)out.add(s)}return[...out]}
function saBuild(mode,N,m,D){const seg=[];const L=(a,b)=>{const g=Math.min(Math.abs(a-b),N-Math.abs(a-b));return D*Math.sin(Math.PI*g/N)};let path=null;
 if(mode==='star'){const g=(a,b)=>b?g(b,a%b):a,loops=g(N,m);path=[];for(let s=0;s<loops;s++){const p=[];let c=s;do{p.push(c);c=(c+m)%N}while(c!==s);p.push(s);path.push(p)}path.forEach(p=>{for(let i=0;i<p.length-1;i++)seg.push([p[i],p[i+1]])})}
 else for(let i=1;i<N;i++){const j=(i*m)%N;if(j!==i)seg.push([i,j])}
 return{seg,path,len:seg.reduce((s,[a,b])=>s+L(a,b),0)}}
if(typeof module!=='undefined')module.exports={xwBuild,xwParse,ytParse,ytLinks,anaCounts,anaPerms,anaCheck,anaScramble,saBuild};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
const E11=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const bigFmt=b=>{const s=b.toString();return s.length>15?`${s[0]}.${s.slice(1,4)} × 10^${s.length-1}`:s.replace(/\B(?=(\d{3})+(?!\d))/g,',')};
XT['crossword-puzzle-generator']=()=>{const run=()=>{const{items,bad}=xwParse($('#cw').value);if(items.length<3){$('#out').textContent='Please add at least 3 words, one on each line, like: ELEPHANT, Largest land animal'+(bad.length?'. Skipped: '+bad.join('; '):'');return}
 const r=xwBuild(items,rnd,80),cs=Math.max(26,Math.min(40,Math.floor(720/Math.max(r.W,r.H)))),ans=$('#sa').checked,cv=document.createElement('canvas');cv.width=r.W*cs+4;cv.height=r.H*cs+4;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.textAlign='center';
 const nums=new Map();r.placed.forEach(p=>nums.set(p.x+','+p.y,p.n));
 r.grid.forEach((row,y)=>row.forEach((ch,x)=>{if(!ch)return;c.strokeStyle='#0d2b2a';c.lineWidth=1.5;c.fillStyle='#fff';c.fillRect(x*cs+2,y*cs+2,cs,cs);c.strokeRect(x*cs+2,y*cs+2,cs,cs);const n=nums.get(x+','+y);if(n){c.fillStyle='#0b7a75';c.font='bold '+Math.round(cs*.3)+'px sans-serif';c.textAlign='left';c.fillText(n,x*cs+5,y*cs+2+Math.round(cs*.32));c.textAlign='center'}
  if(ans){c.fillStyle='#0d2b2a';c.font='bold '+Math.round(cs*.55)+'px sans-serif';c.fillText(ch,x*cs+2+cs/2,y*cs+2+cs*.72)}}));cv.className='qr';
 const A=r.placed.filter(p=>p.d==='a').sort((p,q)=>p.n-q.n),D=r.placed.filter(p=>p.d==='d').sort((p,q)=>p.n-q.n),ln=p=>`${p.n}. ${p.c} (${p.w.length})`;
 const lines=['<b>Across</b>',...A.map(p=>E11(ln(p))),'<b>Down</b>',...D.map(p=>E11(ln(p)))],
  raw='Crossword puzzle\n\nAcross\n'+A.map(ln).join('\n')+'\n\nDown\n'+D.map(ln).join('\n')+'\n\nAnswers\n'+r.placed.slice().sort((p,q)=>p.n-q.n||(p.d>q.d?1:-1)).map(p=>`${p.n} ${p.d==='a'?'Across':'Down'}: ${p.w}`).join('\n');
 show({title:'Crossword puzzle',img:cv,raw,lines:[...lines,...(r.un.length?['Not placed: '+E11(r.un.map(u=>u.w).join(', '))+' (no crossing letters found; try other words)']:[]),...(bad.length?['Skipped lines: '+E11(bad.join('; '))]:[]),`Grid size: ${r.W} × ${r.H}`]})};
 ['cw','sa'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['anagram-generator']=()=>{const run=()=>{const a=$('#a1').value,b=$('#a2').value,cnt=anaCounts(a),ks=Object.keys(cnt).sort(),L=a.toLowerCase().replace(/[^a-z]/g,'');if(!L){$('#out').textContent='Please type some letters (A to Z).';return}
 const sc=anaScramble(a,$('#sm').value,Math.min(Math.max(+$('#ct').value||5,1),20),rnd),ch=b.trim()?anaCheck(a,b):null;
 const msg={yes:'Yes – these two texts are anagrams of each other.',no:'No – the letters are different.',same:'These use the same letters in the same order, so they are the same text.',empty:'Type letters in both boxes to check.'};
 show({title:'Anagram generator',lines:[...sc.map(E11),...(ch?['Check: '+msg[ch]]:[]),`Letters: ${L.length}`,`Different arrangements: ${bigFmt(anaPerms(a))}`],cp:[...sc,...(ch?[msg[ch]]:[]),String(L.length),bigFmt(anaPerms(a))],copy:1,chart:{labels:ks.map(k=>k.toUpperCase()),values:ks.map(k=>cnt[k]),cap:'How many times each letter appears in your text.'}})};
 ['a1','a2','sm','ct'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['youtube-subscribe-link-generator']=()=>{const run=()=>{const p=ytParse($('#yc').value);if(!p){$('#out').textContent='Please type a channel handle such as @yourchannel, a channel ID that starts with UC, or a channel link.';return}
 const l=ytLinks(p.path);show({title:'YouTube subscribe link',big:'',html:`<p class="big" style="font-size:18px;word-break:break-all">${E11(l.url)}</p>`,raw:l.url,lines:['Link type: '+p.kind,E11(l.url),E11(l.html),E11(l.md)],cp:[p.kind,l.url,l.html,l.md],copy:1})};$('#yc').oninput=run;$('#go').onclick=run;run()};
XT['string-art-generator']=()=>{const run=()=>{const mode=$('#sm').value,N=Math.min(Math.max(Math.floor(+$('#sn').value)||36,5),200),m=Math.min(Math.max(Math.floor(+$('#sk').value)||2,2),N-1),D=Math.max(+$('#sd').value||50,5),cv=document.createElement('canvas');cv.width=cv.height=600;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,600,600);
 const R=270,P=i=>{const a=2*Math.PI*i/N-Math.PI/2;return[300+R*Math.cos(a),300+R*Math.sin(a)]},r=saBuild(mode,N,m,D);
 c.strokeStyle='#0b7a75';c.lineWidth=.8;c.globalAlpha=.75;r.seg.forEach(([a,b])=>{const p=P(a),q=P(b);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()});c.globalAlpha=1;c.fillStyle='#ff5a36';for(let i=0;i<N;i++){const p=P(i);c.beginPath();c.arc(p[0],p[1],N>80?1.5:3,0,7);c.fill()}
 if(N<=60){c.fillStyle='#0d2b2a';c.font='11px sans-serif';c.textAlign='center';for(let i=0;i<N;i++){const a=2*Math.PI*i/N-Math.PI/2;c.fillText(i,300+(R+16)*Math.cos(a),304+(R+16)*Math.sin(a))}}cv.className='qr';
 const num=i=>i,seq=mode==='star'?r.path.map((p,i)=>`Thread ${i+1}: ${p.map(num).join(' → ')}`):r.seg.slice(0,60).map(([a,b])=>`${num(a)} → ${num(b)}`);
 show({title:'String art pattern',img:cv,raw:`String art: ${mode==='star'?'star polygon':'times table circle'}, ${N} nails, step ${m}, board ${D} cm\nThreads: ${r.seg.length}\nThread needed: about ${(r.len/100).toFixed(1)} m\n\n`+seq.join('\n'),
  lines:[`Nails: ${N} (numbered 0 to ${N-1} clockwise from the top)`,`Thread lines: ${r.seg.length}`,`Thread needed: about ${(r.len/100).toFixed(1)} metres for a ${D} cm board`,...(mode==='star'&&r.path.length>1?[`This pattern makes ${r.path.length} separate loops`]:[]),...seq.slice(0,mode==='star'?10:25).map(E11),...(seq.length>(mode==='star'?10:25)?['… the full list is in the TXT file']:[])]})};
 ['sm','sn','sk','sd'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
}
