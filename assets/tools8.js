const q8m=(U,L,h={},d)=>t=>[...t].map(ch=>{const c=ch.codePointAt(0);if(h[ch])return h[ch];if(c>=65&&c<=90)return String.fromCodePoint(U+c-65);if(c>=97&&c<=122)return String.fromCodePoint(L+c-97);if(d!==undefined&&c>=48&&c<=57)return String.fromCodePoint(d+c-48);return ch}).join('');
const q8Up=m=>t=>m(t.toUpperCase());
const q8Comb=cp=>t=>[...t].map(ch=>/\s/.test(ch)?ch:ch+String.fromCharCode(cp)).join('');
const CT8=[['Bold script',q8m(0x1D4D0,0x1D4EA)],['Script',q8m(0x1D49C,0x1D4B6,{B:'ℬ',E:'ℰ',F:'ℱ',H:'ℋ',I:'ℐ',L:'ℒ',M:'ℳ',R:'ℛ',e:'ℯ',g:'ℊ',o:'ℴ'})],['Bold',q8m(0x1D400,0x1D41A,{},0x1D7CE)],['Italic',q8m(0x1D434,0x1D44E,{h:'ℎ'})],['Bold italic',q8m(0x1D468,0x1D482)],['Sans bold',q8m(0x1D5D4,0x1D5EE,{},0x1D7EC)],
['Fraktur',q8m(0x1D504,0x1D51E,{C:'ℭ',H:'ℌ',I:'ℑ',R:'ℜ',Z:'ℨ'})],['Bold fraktur',q8m(0x1D56C,0x1D586)],['Double-struck',q8m(0x1D538,0x1D552,{C:'ℂ',H:'ℍ',N:'ℕ',P:'ℙ',Q:'ℚ',R:'ℝ',Z:'ℤ'},0x1D7D8)],['Monospace',q8m(0x1D670,0x1D68A,{},0x1D7F6)],
['Bubble',t=>[...t].map(ch=>{const c=ch.charCodeAt(0);if(c>=65&&c<=90)return String.fromCharCode(0x24B6+c-65);if(c>=97&&c<=122)return String.fromCharCode(0x24D0+c-97);if(c===48)return '⓪';if(c>=49&&c<=57)return String.fromCharCode(0x2460+c-49);return ch}).join('')],
['Black bubble',q8Up(q8m(0x1F150,0x1F150))],['Squares',q8Up(q8m(0x1F130,0x1F130))],
['Wide',t=>[...t].map(ch=>{const c=ch.charCodeAt(0);return c>32&&c<127?String.fromCharCode(c+0xFEE0):ch}).join('')],
['Small caps',t=>[...t].map(ch=>{const i='abcdefghijklmnopqrstuvwxyz'.indexOf(ch.toLowerCase());return i>=0?[...'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ'][i]:ch}).join('')],
['Strikethrough',q8Comb(0x336)],['Underline',q8Comb(0x332)],['Slashed',q8Comb(0x338)]];
const IGS={cute:['sunny','bloom','honey','petal','dream','cozy','pixie','peach'],cool:['urban','nova','pulse','vibe','apex','blaze','echo','flux'],aesthetic:['soft','golden','velvet','mist','lune','haze','muse','willow'],pro:['studio','works','hub','official','daily','tips','co','labs']};
const IGN=['luna','nova','river','sky','ember','leo','aria','max','kai','zoe','ivy','finn'];
function igNames(name,kw,style,num,n,rnd){const pk=a=>a[Math.floor(rnd()*a.length)],cl=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,14),o=new Set();let g=0;
 while(o.size<n&&g++<600){const nm=cl(name)||pk(IGN),w=pk(IGS[style]),k=cl(kw)||pk(IGS[style]);
  const P=[`${nm}.${w}`,`${nm}_${w}`,`${w}${nm}`,`${nm}${w}`,`${w}_${nm}`,`${nm}.${k}`,`${k}.by.${nm}`,`${nm}_${k}`,`the${nm}`,`${nm}.${w}.${k}`];
  let u=pk(P);if(num)u+=Math.floor(rnd()*100);u=u.replace(/\.{2,}/g,'.').replace(/^\.+|\.+$/g,'');if(u.length>=3&&u.length<=30)o.add(u)}return[...o]}
const CPX={english:[['Ash','Brook','Cold','Dun','Fair','Green','High','Iron','Kings','Mill','Oak','Stone'],['ton','ford','ham','bury','field','mouth','wick','stead','worth','minster']],
fantasy:[['Eld','Aur','Thal','Vor','Zan','Mir','Kael','Dra','Syl','Orm','Fen','Gal'],['moor','heim','gard','vale','holm','spire','reach','crest','haven','watch']],
coastal:[['Salt','Shell','Gull','Tide','Pearl','Storm','Cape','Reef','Sand','Fog','Drift','Wave'],['port','haven','bay','point','harbor','cove','mouth','landing','rock','sound']]};
const CMOD=['New ','Old ','Upper ','Lower ','Port '];
function cityName(style,mod,rnd){const[p,s]=CPX[style],pk=a=>a[Math.floor(rnd()*a.length)];let n=pk(p)+pk(s);if(mod&&rnd()<.35)n=pk(CMOD)+n;return n}
function uuid4(b){b=Uint8Array.from(b);b[6]=(b[6]&0x0f)|0x40;b[8]=(b[8]&0x3f)|0x80;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`}
function uuidInfo(s){const m=/^\{?([0-9a-f]{8})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{12})\}?$/i.exec((s||'').trim());if(!m)return null;const v=parseInt(m[3][0],16),y=parseInt(m[4][0],16);
 return{v,variant:y>=8&&y<=11?'RFC 4122 / 9562 (standard)':y>=12&&y<=13?'Microsoft':y<8?'NCS (old)':'reserved',std:`${m[1]}-${m[2]}-${m[3]}-${m[4]}-${m[5]}`.toLowerCase()}}
if(typeof module!=='undefined')module.exports={CT8,igNames,cityName,uuid4,uuidInfo,CPX,IGS};
if(typeof document!=='undefined'){
window.XT=window.XT||{};
const E8=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
XT['cool-text-generator']=()=>{const run=()=>{const t=$('#tx').value||'Cool text',L=CT8.map(([n,f])=>f(t));show({title:'Cool text styles',lines:L.map((x,i)=>`<span><small style="color:var(--mut)">${CT8[i][0]}</small><br>${E8(x)}</span>`),cp:L,copy:1})};$('#tx').oninput=run;run()};
XT['instagram-name-generator']=()=>{const run=()=>{const L=igNames($('#nm').value,$('#kw').value,$('#st').value,$('#nu').checked,Math.min(Math.max(+$('#ct').value||10,1),40),rnd),f=($('#nm').value.trim()||'Your Name'),k=$('#kw').value.trim();
 show({title:'Instagram name ideas',lines:[...L,...(k?['Name field idea: '+E8(f+' | '+k)]:[])],cp:[...L,...(k?[f+' | '+k]:[])],copy:1})};['nm','kw','st','nu'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['city-name-generator']=()=>{const run=()=>{const n=Math.min(Math.max(+$('#ct').value||10,1),40),o=new Set();let g=0;while(o.size<n&&g++<800)o.add(cityName($('#cs').value,$('#cm').checked,rnd));show({title:'City name ideas',lines:[...o],copy:1})};['cs','cm'].forEach(i=>$('#'+i).oninput=run);$('#go').onclick=run;run()};
XT['uuid-generator']=()=>{const gen=()=>uuid4(crypto.getRandomValues(new Uint8Array(16)));
 const run=()=>{const n=Math.min(Math.max(Math.floor(+$('#ct').value)||1,1),100),L=[];for(let i=0;i<n;i++){let u=gen();if($('#nh').checked)u=u.replace(/-/g,'');if($('#up').checked)u=u.toUpperCase();if($('#br').checked)u='{'+u+'}';L.push(u)}
  show({title:'UUID v4',lines:[...L,'Copy all of the UUIDs above in one go'],cp:[...L,L.join('\n')],copy:1})};
 const chk=()=>{const r=uuidInfo($('#ck').value);$('#cr').textContent=$('#ck').value.trim()?(r?`Valid UUID. Version ${r.v}. Variant: ${r.variant}.`:'This is not a valid UUID.'):''};
 ['ct','nh','up','br'].forEach(i=>$('#'+i).oninput=run);$('#ck').oninput=chk;$('#go').onclick=run;run()};
}
