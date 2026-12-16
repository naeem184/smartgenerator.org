const OBJ={Household:'lamp,chair,mirror,clock,pillow,blanket,candle,vase,curtain,rug,broom,bucket,basket,umbrella,suitcase,backpack,wallet,key,watch,glasses',
Kitchen:'spoon,fork,knife,plate,bowl,cup,teapot,kettle,toaster,blender,whisk,frying pan,rolling pin,cutting board,colander,jar,bottle,tray,apron,lunch box',
'Tools and work':'hammer,screwdriver,wrench,saw,drill,tape measure,ladder,paintbrush,scissors,stapler,pencil,notebook,calculator,laptop,printer,headphones,microphone,camera,flashlight,compass',
'Toys and fun':'kite,balloon,skateboard,bicycle,football,guitar,drum,violin,chess board,puzzle,teddy bear,yo-yo,paper plane,telescope,globe,trophy,dice,playing cards,tent,sunglasses',
Nature:'leaf,pinecone,seashell,feather,rock,acorn,cactus,sunflower,mushroom,snowflake,rainbow,cloud,volcano,waterfall,beehive,bird nest,anchor,lighthouse,windmill,campfire'};
const GT={cool:[['Shadow','Neon','Turbo','Frost','Iron','Silent','Rapid','Cosmic','Savage','Blaze','Ghost','Thunder'],['Wolf','Viper','Hawk','Ninja','Falcon','Phantom','Raider','Striker','Titan','Reaper','Storm','Blade']],
cute:[['Fluffy','Sunny','Pixel','Bubbly','Mochi','Sparkle','Peachy','Cozy','Tiny','Dreamy','Candy','Lucky'],['Panda','Bunny','Kitten','Cloud','Muffin','Star','Bean','Pudding','Fox','Duckling','Bee','Cookie']],
fantasy:[['Aether','Dusk','Ember','Moon','Raven','Thorn','Ash','Silver','Storm','Wyrm','Elder','Mist'],['wing','blade','born','weaver','heart','song','walker','fall','bane','rider','shade','guard']]};
const BA=['Velvet','Electric','Broken','Silent','Golden','Midnight','Crimson','Paper','Wild','Lonely','Neon','Rusty','Cosmic','Hollow','Burning','Faded'];
const BN=[['Tiger','Tigers'],['Echo','Echoes'],['Ghost','Ghosts'],['Rider','Riders'],['Machine','Machines'],['Dreamer','Dreamers'],['Wolf','Wolves'],['Engine','Engines'],['Shadow','Shadows'],['Pilot','Pilots'],['Orchid','Orchids'],['Thief','Thieves'],['Heart','Hearts'],['Satellite','Satellites'],['Lantern','Lanterns'],['Rebel','Rebels']];
const pick=(a,rnd)=>a[Math.floor(rnd()*a.length)];
function band(rnd){const a=pick(BA,rnd),n=pick(BN,rnd);switch(Math.floor(rnd()*4)){case 0:return `The ${a} ${n[1]}`;case 1:return `${a} ${n[1]}`;case 2:return `${n[0]} and the ${pick(BN,rnd)[1]}`;default:return `The ${n[1]}`}}
function gamertag(style,num,under,rnd){const[a,n]=GT[style];let x=pick(a,rnd),y=pick(n,rnd);if(style==='fantasy')y=y.toLowerCase();else y=y[0].toUpperCase()+y.slice(1);let t=under?x+'_'+y:x+y;if(num)t+=Math.floor(rnd()*100);return t}
function seat(names,groups,per,rnd){
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const used=new Set(groups.flat()),units=groups.map(g=>g.slice()).concat(names.filter(n=>!used.has(n)).map(n=>[n]));
 const total=units.reduce((s,u)=>s+u.length,0),T=Math.max(1,Math.ceil(total/per)),tables=Array.from({length:T},()=>[]);
 const u2=sh(units).sort((a,b)=>b.length-a.length);let extra=0;
 for(const u of u2){let best=-1,free=-1;const ok=[];tables.forEach((t,i)=>{const f=per-t.length;if(f>=u.length)ok.push([i,f])});
  if(!ok.length){tables.push([]);best=tables.length-1;extra++}else{const mx=Math.max(...ok.map(o=>o[1])),c=ok.filter(o=>o[1]===mx);best=c[Math.floor(rnd()*c.length)][0]}
  sh(u).forEach(n=>tables[best].push(n))}
 return{tables:tables.map(t=>sh(t)),extra}}
if(typeof module!=='undefined')module.exports={OBJ,GT,band,gamertag,seat,BA,BN};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
const E5=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
XT['random-object-generator']=()=>{const run=()=>{const cat=$('#oc').value,all=[];for(const k in OBJ)if(cat==='all'||cat===k)OBJ[k].split(',').forEach(n=>all.push([n,k]));
 const n=Math.min(Math.max(+$('#ct').value||1,1),all.length),o=[],s=new Set();while(o.length<n){const i=Math.floor(rnd()*all.length);if(!s.has(i)){s.add(i);o.push(all[i])}}
 const cnt={};o.forEach(x=>cnt[x[1]]=(cnt[x[1]]||0)+1);const ks=Object.keys(cnt);
 show({title:'Random objects',big:o.map(x=>x[0]).join(', '),lines:[...o.map(x=>`${x[0]} (${x[1]})`),'Pool size: '+all.length+' objects'],chart:ks.length>1?{labels:ks.map(k=>k.split(' ')[0]),values:ks.map(k=>cnt[k]),cap:'How many picked objects come from each group.'}:null})};
 $('#go').onclick=run;$('#oc').oninput=run;run()};
XT['gamertag-generator']=()=>{const run=()=>{const n=Math.min(Math.max(+$('#ct').value||10,1),50),o=new Set();let g=0;while(o.size<n&&g++<1000)o.add(gamertag($('#gs').value,$('#gn').checked,$('#gu').checked,rnd));
 show({title:'Gamertag ideas',lines:[...o],copy:1})};['gs','gn','gu'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['band-name-generator']=()=>{const run=()=>{const n=Math.min(Math.max(+$('#ct').value||10,1),50),o=new Set();let g=0;while(o.size<n&&g++<1000)o.add(band(rnd));show({title:'Band name ideas',lines:[...o],copy:1})};$('#go').onclick=run;run()};
XT['seating-chart-generator']=()=>{const run=()=>{const nm=$('#nm').value.split('\n').map(s=>s.trim()).filter(Boolean),per=Math.min(Math.max(Math.floor(+$('#sp').value)||4,2),20);
 const gr=$('#tg').value.split('\n').map(l=>l.split(',').map(s=>s.trim()).filter(Boolean)).filter(g=>g.length>1).map(g=>g.filter(x=>nm.includes(x)));
 if(nm.length<2){$('#out').textContent='Add at least two names, one on each line.';return}
 if(gr.some(g=>g.length>per)){$('#out').textContent='One "sit together" group is bigger than the seats at a table.';return}
 const r=seat(nm,gr,per,rnd),T=r.tables,cols=Math.min(3,T.length),w=250,rowsN=Math.ceil(T.length/cols),hh=48+per*24,cv=document.createElement('canvas');cv.width=cols*w+20;cv.height=rowsN*(hh+16)+20;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);
 T.forEach((t,i)=>{const x=10+(i%cols)*w,y=10+Math.floor(i/cols)*(hh+16);c.fillStyle='#e8f3f1';c.fillRect(x,y,w-12,hh);c.strokeStyle='#0b7a75';c.lineWidth=2;c.strokeRect(x,y,w-12,hh);c.fillStyle='#0b7a75';c.fillRect(x,y,w-12,32);c.fillStyle='#fff';c.font='bold 17px sans-serif';c.textAlign='left';c.fillText(`Table ${i+1} (${t.length}/${per})`,x+10,y+22);
  c.fillStyle='#0d2b2a';c.font='16px sans-serif';t.forEach((n,k)=>c.fillText((k+1)+'. '+n.slice(0,24),x+10,y+56+k*24))});cv.className='qr';
 show({title:'Seating chart',lines:[...T.map((t,i)=>`<b>Table ${i+1}</b> (${t.length}): ${t.map(E5).join(', ')}`),...(r.extra?['Note: '+r.extra+' extra table(s) were added so that every group fits.']:[])],cp:[...T.map((t,i)=>`Table ${i+1}: ${t.join(', ')}`),...(r.extra?['Note: extra table added']:[])],copy:1,chart:{labels:T.map((_,i)=>'T'+(i+1)),values:T.map(t=>t.length),cap:'Number of guests at each table.'},img:cv})};
 $('#go').onclick=run;run()};
}
