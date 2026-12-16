const E2=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const itl=T=>/[.?!]$/.test(T)?`<i>${T}</i>`:`<i>${T}</i>.`;
const dot=s=>/[.?!]$/.test(s)?s:s+'.';
const ini=f=>f.split(/[\s-]+/).filter(Boolean).map(w=>w[0].toUpperCase()+'.').join(' ');
const names=s=>s.split(';').map(x=>x.trim()).filter(Boolean).map(x=>{let l,f;if(x.includes(',')){[l,f]=x.split(',').map(y=>y.trim())}else{const p=x.split(/\s+/);l=p.pop();f=p.join(' ')}return{l,f:f||''}});
function cite(st,ty,o){
 const N=names(o.au),n=N.length,y=o.yr||'n.d.',T=o.ti,C=o.co,U=o.ur,pg=(o.pg||'').replace(/-/g,'–'),m=(o.vi||'').match(/^\s*([^()\s]+)\s*(?:\((.+)\))?\s*$/)||[],vol=m[1]||'',iss=m[2]||'';
 const J=a=>a.filter(Boolean).join(' ');let ref='',it='',A='';
 if(st==='apa'){
  const a=N.map(x=>x.f?`${x.l}, ${ini(x.f)}`:x.l);A=n==0?'':n==1?a[0]:n<=20?a.slice(0,-1).join(', ')+', & '+a[n-1]:a.slice(0,19).join(', ')+', . . . '+a[n-1];
  it=n==0?`("${T}", ${y})`:n==1?`(${N[0].l}, ${y})`:n==2?`(${N[0].l} & ${N[1].l}, ${y})`:`(${N[0].l} et al., ${y})`;
  if(ty==='journal')ref=J([n?dot(A):'',`(${y}).`,n?'':'',dot(T),`<i>${C}</i>,`,vol?`<i>${vol}</i>${iss?'('+iss+')':''},`:'',pg?pg+'.':'',U])
  else if(ty==='book')ref=n?J([dot(A),`(${y}).`,itl(T),C?dot(C):'']):J([itl(T),`(${y}).`,C?dot(C):''])
  else ref=n?J([dot(A),`(${y}).`,itl(T),C?dot(C):'',U]):J([itl(T),`(${y}).`,C?dot(C):'',U]);
  if(ty==='journal'&&!n)ref=J([dot(T),`(${y}).`,`<i>${C}</i>,`,vol?`<i>${vol}</i>${iss?'('+iss+')':''},`:'',pg?pg+'.':'',U]);
 }else if(st==='mla'){
  A=n==0?'':n==1?`${N[0].l}, ${N[0].f}`.replace(/, $/,''):n==2?`${N[0].l}, ${N[0].f}, and ${N[1].f} ${N[1].l}`:`${N[0].l}, ${N[0].f}, et al.`;
  it=n==0?`("${T}")`:n==1?`(${N[0].l})`:n==2?`(${N[0].l} and ${N[1].l})`:`(${N[0].l} et al.)`;
  const u=(U||'').replace(/^https?:\/\//,''),q=`"${dot(T)}"`;
  if(ty==='book')ref=J([n?dot(A):'',itl(T),(C?C+', ':'')+y+'.']);
  else if(ty==='journal')ref=J([n?dot(A):'',q,`<i>${C}</i>,`,[vol?'vol. '+vol:'',iss?'no. '+iss:'',y,pg?(pg.includes('–')?'pp. ':'p. ')+pg:'',u].filter(Boolean).join(', ')+'.']);
  else ref=J([n?dot(A):'',q,`<i>${C}</i>,`,[y,u].filter(Boolean).join(', ')+'.']);
 }else{
  const a=N.map(x=>x.f?`${x.l}, ${ini(x.f)}`:x.l);A=n==0?'':n==1?a[0]:n<4?a.slice(0,-1).join(', ')+' and '+a[n-1]:a[0]+' et al.';
  it=n==0?`("${T}", ${y})`:n==1?`(${N[0].l}, ${y})`:n==2?`(${N[0].l} and ${N[1].l}, ${y})`:`(${N[0].l} et al., ${y})`;
  const d=new Date(),acc=`${d.getDate()} ${['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()]} ${d.getFullYear()}`,au=n?A:`<i>${T}</i>`;
  if(ty==='book')ref=J([au,`(${y})`,n?itl(T):'',C?dot(C):'']);
  else if(ty==='journal')ref=J([au,`(${y})`,n?`'${T}',`:'',`<i>${C}</i>,`,vol?`${vol}${iss?'('+iss+')':''},`:'',pg?(pg.includes('–')?'pp. ':'p. ')+pg+'.':'',U?'Available at: '+U:'']).replace(/,\s*$/,'.');
  else ref=J([au,`(${y})`,n?itl(T):'',C?dot(C):'',U?`Available at: ${U} (Accessed: ${acc}).`:'']);
 }
 return{ref:ref.replace(/\s+/g,' ').trim(),it};
}
if(typeof module!=='undefined')module.exports={cite};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
XT['citation-generator']=()=>{
 const L={website:'Website name',book:'Publisher',journal:'Journal name'};
 const lay=()=>{$('#cl').textContent=L[$('#ty').value];$('#jr').hidden=$('#ty').value!=='journal'};
 const run=()=>{const o={au:$('#au').value,ti:E2($('#ti').value.trim()),co:E2($('#co').value.trim()),yr:$('#yr').value.trim(),vi:$('#vi').value,pg:$('#pg').value.trim(),ur:E2($('#ur').value.trim())};
  if(!o.ti){$('#out').textContent='Please type the title of the source.';return}
  const r=cite($('#st').value,$('#ty').value,o),pl=s=>s.replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&amp;/g,'&');
  show({title:'Citation ('+$('#st').selectedOptions[0].text+')',lines:['<b>Reference list:</b> '+r.ref,'<b>In-text:</b> '+r.it],cp:[pl(r.ref),pl(r.it)],copy:1})};
 $('#ty').onchange=()=>{lay();run()};['st','au','ti','co','yr','vi','pg','ur'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;lay();run()};
XT['pie-chart-generator']=()=>{
 const P=['#0b7a75','#ff5a36','#5b3cc4','#e0861a','#2f6fed','#d6336c','#2b9348','#8a6f00','#00a6a6','#7a4b2a','#6c757d','#b02a37'];
 const run=()=>{const rows=$('#dt').value.split('\n').map(l=>l.split(/[,\t:]/)).map(a=>[(a[0]||'').trim(),parseFloat(a[1])]).filter(a=>a[0]&&a[1]>0);
  if(rows.length<2||rows.length>12){$('#out').textContent='Please enter 2 to 12 lines. Each line: label, value (for example: Rent, 800).';return}
  const tot=rows.reduce((s,r)=>s+r[1],0),W=760,H=460,cx=210,cy=250,R=170,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  const ti=$('#ti').value.trim(),dn=$('#dn').checked,pc=$('#pc').checked;c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#0d2b2a';c.font='bold 26px sans-serif';c.textAlign='left';c.fillText(ti,30,40);
  let svg=`<rect width="${W}" height="${H}" fill="#fff"/><text x="30" y="40" font-family="Arial" font-weight="bold" font-size="26" fill="#0d2b2a">${E2(ti)}</text>`,a0=-Math.PI/2;
  rows.forEach((r,i)=>{const a=r[1]/tot*2*Math.PI,a1=a0+a,col=P[i%P.length],pct=(r[1]/tot*100).toFixed(1);
   c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R,a0,a1);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();
   svg+=`<path d="M${cx},${cy}L${cx+R*Math.cos(a0)},${cy+R*Math.sin(a0)}A${R},${R} 0 ${a>Math.PI?1:0} 1 ${cx+R*Math.cos(a1)},${cy+R*Math.sin(a1)}Z" fill="${col}" stroke="#fff" stroke-width="2"/>`;
   if(pc&&a>.3){const mid=(a0+a1)/2,rr=R*(dn?.78:.62),tx=cx+Math.cos(mid)*rr,ty=cy+Math.sin(mid)*rr+5;c.fillStyle='#fff';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText(pct+'%',tx,ty);svg+=`<text x="${tx}" y="${ty}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="16" fill="#fff">${pct}%</text>`}
   const ly=80+i*30,lb=E2(r[0].slice(0,24));c.fillStyle=col;c.fillRect(440,ly-14,18,18);c.fillStyle='#0d2b2a';c.font='17px sans-serif';c.textAlign='left';c.fillText(`${r[0].slice(0,24)} – ${pct}%`,468,ly);
   svg+=`<rect x="440" y="${ly-14}" width="18" height="18" fill="${col}"/><text x="468" y="${ly}" font-family="Arial" font-size="17" fill="#0d2b2a">${lb} – ${pct}%</text>`;a0=a1});
  if(dn){c.beginPath();c.arc(cx,cy,R*.5,0,7);c.fillStyle='#fff';c.fill();svg+=`<circle cx="${cx}" cy="${cy}" r="${R*.5}" fill="#fff"/>`}
  const big=rows.reduce((m,r)=>r[1]>m[1]?r:m,rows[0]);cv.className='qr';
  show({title:ti||'Pie chart',lines:['Total: '+tot,...rows.map(r=>`${E2(r[0])}: ${r[1]} (${(r[1]/tot*100).toFixed(1)}%, ${(r[1]/tot*360).toFixed(0)}°)`),'Largest slice: '+E2(big[0])],img:cv,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${svg}</svg>`})};
 ['ti','dt','pc','dn'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
const TD={k:{t:['What is your favourite food in the whole world?','What is the silliest thing you have ever done?','What is one thing you are afraid of?','Who is your best friend and why?','What was the funniest dream you ever had?','What is the worst gift you have ever got?','If you could have any pet, which would you pick?','What is your favourite thing about school?','What is the most embarrassing thing that happened in class?','What would you do with a million dollars?','Which cartoon character are you most like?','What is your favourite smell?','What is something you are really good at?','What is your favourite holiday and why?','If you could be invisible for a day, what would you do?'],
 d:['Make an animal sound for 10 seconds.','Do your best dance for 15 seconds.','Talk like a robot until your next turn.','Walk like a crab across the room.','Sing your favourite song in a silly voice.','Balance a book on your head for 10 seconds.','Say the alphabet as fast as you can.','Hop on one foot ten times.','Pretend to be a monkey for 20 seconds.','Do ten jumping jacks.','Make a funny face and hold it for 10 seconds.','Speak in a whisper until your next turn.','Tell a joke to the group.','Draw a cat with your eyes closed.','Give a pillow a big hug and say it is your best friend.']},
 e:{t:['What is the most embarrassing song on your playlist?','What is a habit you wish you could stop?','What is the last lie you told?','Whose life would you swap with for one day?','What is your biggest worry about the future?','What is the most awkward text you have ever sent?','What is a talent that nobody knows you have?','What is the nicest thing a friend has done for you?','What is a rule you broke and never got caught?','Which app do you use the most?','What is your most useless skill?','If you had one wish, what would it be?','What is the best advice you have ever got?','Which school subject do you like the least?','What do you do when you cannot sleep?'],
 d:['Talk in an accent for the next three rounds.','Do your best impression of someone in the room.','Let the group pick a song and dance to it.','Say the alphabet backwards.','Do 15 squats.','Try to lick your own elbow.','Sing the chorus of any song as loudly as you can.','Speak only in questions for two minutes.','Do a catwalk across the room.','Hold a plank for 30 seconds.','Name ten animals in 15 seconds.','Tell a story in one minute using three words the group gives you.','Act like a news reporter and report on the weather.','Let someone draw a harmless doodle on your hand with a pen.','Spin around five times and then try to walk in a straight line.']}};
XT['truth-or-dare-generator']=()=>{const run=()=>{let md=$('#md').value;const lv=$('#lv').value;if(md==='r')md=rnd()<.5?'t':'d';const L=TD[lv][md],p=L[Math.floor(rnd()*L.length)];
 show({title:'Truth or dare',big:(md==='t'?'TRUTH: ':'DARE: ')+p,lines:['Type: '+(md==='t'?'Truth':'Dare'),'Group: '+(lv==='k'?'Kids and family':'Teens and friends'),'Rule: you may skip once. Safety and kindness come first.']})};$('#go').onclick=run;run()};
XT['random-team-generator']=()=>{const run=()=>{const nm=$('#nm').value.split('\n').map(s=>s.trim()).filter(Boolean),k=Math.min(Math.max(Math.floor(+$('#tc').value)||2,2),12);
 if(nm.length<k){$('#out').textContent='Add at least '+k+' names, one per line.';return}
 const a=nm.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 const T=Array.from({length:k},()=>[]);a.forEach((x,i)=>T[i%k].push(x));
 show({title:'Random teams',lines:T.map((t,i)=>`<b>Team ${i+1}</b> (${t.length}): ${t.map(E2).join(', ')}`),cp:T.map((t,i)=>`Team ${i+1}: ${t.join(', ')}`),copy:1,chart:{labels:T.map((_,i)=>'Team '+(i+1)),values:T.map(t=>t.length),cap:'Number of players in each team.'}})};
 $('#go').onclick=run;run()};
}
