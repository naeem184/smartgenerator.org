/* QR (versions 1-10), Code 128-B, EAN-13 encoders. No dependencies. */
const QR=(()=>{
const EC=[[7,10,15,20,26,18,20,24,30,18],[10,16,26,18,24,16,18,22,22,26],[13,22,18,26,18,24,18,22,20,24],[17,28,22,16,22,28,26,26,24,28]];
const NB=[[1,1,1,1,1,2,2,2,2,4],[1,1,1,2,2,4,4,4,5,5],[1,1,2,2,4,4,6,6,8,8],[1,1,2,4,4,4,5,6,8,8]];
const FMT=[1,0,3,2];
const bit=(x,i)=>((x>>>i)&1)!=0;
const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z};
const gen=d=>{const r=Array(d).fill(0);r[d-1]=1;let root=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=mul(r[j],root);if(j+1<d)r[j]^=r[j+1]}root=mul(root,2)}return r};
const rem=(data,g)=>{const r=Array(g.length).fill(0);for(const b of data){const f=b^r.shift();r.push(0);g.forEach((c,i)=>r[i]^=mul(c,f))}return r};
const raw=v=>{let r=(16*v+128)*v+64;if(v>=2){const a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r>>3};
function encode(text,ecl){
 const bytes=[...new TextEncoder().encode(text)];let v=0,cap=0;
 for(let k=1;k<=10;k++){cap=(raw(k)-EC[ecl][k-1]*NB[ecl][k-1])*8;if(4+(k<10?8:16)+bytes.length*8<=cap){v=k;break}}
 if(!v)return null;
 const bits=[];const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1)};
 put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(b=>put(b,8));
 put(0,Math.min(4,cap-bits.length));put(0,(8-bits.length%8)%8);
 for(let p=0xEC;bits.length<cap;p^=0xEC^0x11)put(p,8);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));
 const nb=NB[ecl][v-1],el=EC[ecl][v-1],rc=raw(v),ns=nb-rc%nb,sl=Math.floor(rc/nb),g=gen(el),blocks=[];
 for(let i=0,k=0;i<nb;i++){const d=data.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;const e=rem(d,g);if(i<ns)d.push(0);blocks.push(d.concat(e))}
 const cw=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!=sl-el||j>=ns)cw.push(b[i])});
 const n=v*4+17,M=Array.from({length:n},()=>Array(n).fill(false)),F=Array.from({length:n},()=>Array(n).fill(false));
 const sf=(x,y,d)=>{M[y][x]=d;F[y][x]=true};
 for(let i=0;i<n;i++){sf(6,i,i%2==0);sf(i,6,i%2==0)}
 const fd=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<n&&yy>=0&&yy<n)sf(xx,yy,d!=2&&d!=4)}};
 fd(3,3);fd(n-4,3);fd(3,n-4);
 if(v>1){const na=Math.floor(v/7)+2,st=Math.ceil((v*4+4)/(na*2-2))*2,ap=[6];for(let p=n-7;ap.length<na;p-=st)ap.splice(1,0,p);
  ap.forEach((a,i)=>ap.forEach((b,j)=>{if(!((i==0&&j==0)||(i==0&&j==na-1)||(i==na-1&&j==0)))for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)sf(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}))}
 const fb=m=>{const d=(FMT[ecl]<<3)|m;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412;
  for(let i=0;i<=5;i++)sf(8,i,bit(b,i));sf(8,7,bit(b,6));sf(8,8,bit(b,7));sf(7,8,bit(b,8));for(let i=9;i<15;i++)sf(14-i,8,bit(b,i));
  for(let i=0;i<8;i++)sf(n-1-i,8,bit(b,i));for(let i=8;i<15;i++)sf(8,n-15+i,bit(b,i));sf(8,n-8,true)};
 fb(0);
 if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(v<<12)|r;for(let i=0;i<18;i++){const t=bit(b,i),a=n-11+i%3,c=Math.floor(i/3);sf(a,c,t);sf(c,a,t)}}
 let i=0;for(let right=n-1;right>=1;right-=2){if(right==6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,y=((right+1)&2)==0?n-1-vert:vert;if(!F[y][x]&&i<cw.length*8){M[y][x]=bit(cw[i>>>3],7-(i&7));i++}}}
 const mask=m=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(F[y][x])continue;let inv;switch(m){case 0:inv=(x+y)%2==0;break;case 1:inv=y%2==0;break;case 2:inv=x%3==0;break;case 3:inv=(x+y)%3==0;break;case 4:inv=(Math.floor(x/3)+Math.floor(y/2))%2==0;break;case 5:inv=x*y%2+x*y%3==0;break;case 6:inv=(x*y%2+x*y%3)%2==0;break;default:inv=((x+y)%2+x*y%3)%2==0}if(inv)M[y][x]=!M[y][x]}};
 const pen=()=>{let r=0;const lines=[];
  for(let y=0;y<n;y++){let s='',s2='';for(let x=0;x<n;x++){s+=M[y][x]?1:0;s2+=M[x][y]?1:0}lines.push(s,s2)}
  lines.forEach(s=>{const m=s.match(/0{5,}|1{5,}/g);if(m)m.forEach(t=>r+=t.length-2);for(const p of['00001011101','10111010000']){let k=-1;while((k=s.indexOf(p,k+1))>=0)r+=40}});
  for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const c=M[y][x];if(c==M[y][x+1]&&c==M[y+1][x]&&c==M[y+1][x+1])r+=3}
  let d=0;M.forEach(row=>row.forEach(c=>{if(c)d++}));r+=Math.floor(Math.abs(d*20-n*n*10)/(n*n))*10;return r};
 let best=0,bp=1e9;for(let m=0;m<8;m++){mask(m);fb(m);const p=pen();if(p<bp){bp=p;best=m}mask(m)}
 mask(best);fb(best);return{n,M,v}}
return{encode}})();
const C128=['212222','222122','222221','121223','121322','131222','122213','122312','132212','221213','221312','231212','112232','122132','122231','113222','123122','123221','223211','221132','221231','213212','223112','312131','311222','321122','321221','312212','322112','322211','212123','212321','232121','111323','131123','131321','112313','132113','132311','211313','231113','231311','112133','112331','132131','113123','113321','133121','313121','211331','231131','213113','213311','213131','311123','311321','331121','312113','312311','332111','314111','221411','431111','111224','111422','121124','121421','141122','141221','112214','112412','122114','122411','142112','142211','241211','221114','413111','241112','134111','111242','121142','121241','114212','124112','124211','411212','421112','421211','212141','214121','412121','111143','111341','131141','114113','114311','411113','411311','113141','114131','311141','411131','211412','211214','211232','2331112'];
function code128(t){const v=[104];let sum=104;[...t].forEach((c,i)=>{const x=c.charCodeAt(0)-32;v.push(x);sum+=x*(i+1)});v.push(sum%103,106);
 let bars='',dark=true;v.forEach(k=>{[...C128[k]].forEach(w=>{bars+=(dark?'1':'0').repeat(+w);dark=!dark});dark=true});return bars}
function ean13(s){const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'],R=L.map(x=>[...x].map(b=>b^1).join('')),G=R.map(x=>[...x].reverse().join('')),
 P=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
 const d=[...s].map(Number);let sum=0;for(let i=0;i<12;i++)sum+=d[i]*(i%2?3:1);const ck=(10-sum%10)%10;
 let b='101';for(let i=1;i<7;i++)b+=(P[d[0]][i-1]=='L'?L:G)[d[i]];b+='01010';for(let i=7;i<12;i++)b+=R[d[i]];b+=R[ck]+'101';return{bars:b,ck,full:s.slice(0,12)+ck}}
if(typeof module!=='undefined')module.exports={QR,code128,ean13,C128};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
const draw=(rows,scale,fg,bg,quiet)=>{const w=rows[0].length,h=rows.length,cv=document.createElement('canvas');cv.width=(w+quiet*2)*scale;cv.height=(h+quiet*2)*scale;const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,cv.width,cv.height);c.fillStyle=fg;
 rows.forEach((r,y)=>r.forEach((d,x)=>{if(d)c.fillRect((x+quiet)*scale,(y+quiet)*scale,scale,scale)}));cv.className='qr';return cv};
const svgOf=(rows,fg,bg,q)=>{const w=rows[0].length+q*2,h=rows.length+q*2;let p='';rows.forEach((r,y)=>r.forEach((d,x)=>{if(d)p+=`M${x+q},${y+q}h1v1h-1z`}));return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges"><rect width="${w}" height="${h}" fill="${bg}"/><path d="${p}" fill="${fg}"/></svg>`};
XT['qr-code-generator']=()=>{
 const TY={text:['Text or link'],wifi:['Network name','Password','Security: WPA, WEP or nopass'],upi:['UPI ID','Payee name','Amount (optional)'],geo:['Latitude','Longitude'],email:['Email address','Subject','Message'],phone:['Phone number'],sms:['Phone number','Message']};
 const f=[$('#f1'),$('#f2'),$('#f3')],lab=[$('#l1'),$('#l2'),$('#l3')];
 const lay=()=>{const t=TY[$('#qt').value];f.forEach((e,i)=>{e.parentElement.hidden=i>=t.length;lab[i].textContent=t[i]||''})};
 const val=()=>{const t=$('#qt').value,a=f.map(x=>x.value.trim()),e=encodeURIComponent;
  if(t==='wifi')return `WIFI:T:${a[2]||'WPA'};S:${a[0]};P:${a[1]};;`;
  if(t==='upi')return `upi://pay?pa=${a[0]}&pn=${e(a[1])}${a[2]?'&am='+a[2]:''}&cu=INR`;
  if(t==='geo')return `geo:${a[0]},${a[1]}`;
  if(t==='email')return `mailto:${a[0]}?subject=${e(a[1])}&body=${e(a[2])}`;
  if(t==='phone')return 'tel:'+a[0];if(t==='sms')return `SMSTO:${a[0]}:${a[1]}`;return a[0]};
 const run=()=>{const s=val();if(!s){$('#out').textContent='Please fill in the box above.';return}
  const q=QR.encode(s,+$('#ec').value);if(!q){$('#out').textContent='This is too long. Please use fewer than about 200 characters.';return}
  const fg=$('#fg').value,bg=$('#bg').value,sc=Math.max(3,Math.floor(+$('#sz').value/(q.n+8)));
  show({title:'QR code',lines:['Content: '+s,'QR version: '+q.v+' ('+q.n+' × '+q.n+' modules)','Image size: '+(q.n+8)*sc+' px'],img:draw(q.M,sc,fg,bg,4),svg:svgOf(q.M,fg,bg,4)})};
 $('#qt').onchange=()=>{lay();run()};['f1','f2','f3','ec','fg','bg','sz'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;lay();run()};
XT['barcode-generator']=()=>{
 const run=()=>{const ty=$('#bt').value;let v=$('#bv').value.trim(),bars,label,info;
  if(ty==='ean'){if(!/^\d{12,13}$/.test(v)){$('#out').textContent='Enter 12 or 13 digits for EAN-13.';return}const e=ean13(v);bars=e.bars;label=e.full;info=['Check digit: '+e.ck,v.length===13&&+v[12]!==e.ck?'Note: your last digit was replaced with the right check digit.':'Check digit is correct.']}
  else{if(!v||/[^\x20-\x7e]/.test(v)){$('#out').textContent='Use letters, numbers and common signs only.';return}bars=code128(v);label=v;info=['Characters: '+v.length,'Bars and spaces: '+bars.length+' modules']}
  const sc=+$('#bs').value,qz=ty==='ean'?9:10,hh=110,cv=document.createElement('canvas');cv.width=(bars.length+qz*2)*sc;cv.height=hh+36;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#000';
  [...bars].forEach((b,i)=>{if(b==='1')c.fillRect((i+qz)*sc,10,sc,hh)});c.font='bold 18px monospace';c.textAlign='center';c.fillText(label,cv.width/2,hh+30);cv.className='qr';
  const row=[...bars].map(b=>b==='1');const r2=Array(1).fill(row);
  show({title:(ty==='ean'?'EAN-13':'Code 128')+' barcode',lines:['Type: '+(ty==='ean'?'EAN-13 (also used for ISBN)':'Code 128'),'Value: '+label,...info],img:cv,svg:svgOf(Array(60).fill(row),'#000','#fff',qz)})};
 ['bt','bv','bs'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
const WL={easy:'sun,house,tree,cat,dog,fish,car,bus,ball,book,chair,table,cup,hat,star,moon,flower,apple,banana,bed,door,clock,key,shoe,cake,pizza,phone,boat,bird,cloud,heart,bike,spoon,glasses,umbrella,snowman,rainbow,candle,balloon,ladder',
hard:'democracy,jealousy,gravity,tradition,mystery,freedom,recycling,insomnia,nightmare,strategy,bargain,evolution,silence,sarcasm,privacy,deadline,celebration,imagination,time travel,global warming,traffic jam,awkward silence,déjà vu,hide and seek,rush hour,brain freeze,stage fright,peer pressure,jet lag,small talk',
animals:'elephant,giraffe,penguin,octopus,kangaroo,butterfly,snail,crocodile,owl,dolphin,camel,spider,rabbit,turtle,shark,monkey,horse,peacock,bat,hedgehog,seahorse,parrot,zebra,lion,frog,bee,crab,duck,cow,pig',
actions:'swimming,dancing,brushing teeth,cooking,sleeping,climbing,juggling,fishing,driving,sneezing,painting,riding a horse,playing guitar,taking a selfie,blowing bubbles,walking a dog,throwing a ball,washing dishes,shopping,laughing,crying,flying a kite,playing chess,combing hair,planting a tree,vacuuming,skiing,boxing,doing yoga,typing',
food:'pizza,burger,ice cream,spaghetti,popcorn,pancake,sandwich,watermelon,carrot,cheese,sushi,donut,taco,noodles,egg,bread,chocolate,lemon,pineapple,strawberry,cupcake,corn,mushroom,soup,cookie'};
XT['pictionary-word-generator']=()=>{let tm=0;
 const run=()=>{const L=WL[$('#wc').value].split(','),n=Math.min(Math.max(+$('#ct').value||1,1),L.length),o=new Set();while(o.size<n)o.add(L[Math.floor(rnd()*L.length)]);
  show({title:'Pictionary / charades words',lines:[...o],copy:1})};
 $('#go').onclick=run;$('#tm').onclick=()=>{clearInterval(tm);let s=60;const t=$('#tv');t.textContent=s+'s';tm=setInterval(()=>{s--;t.textContent=s>0?s+'s':"Time’s up!";if(s<=0)clearInterval(tm)},1000)};run()};
}
