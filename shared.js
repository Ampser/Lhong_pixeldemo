/* ใช้ร่วมกันทั้งโหมดกล้องจริง (index.html) และโหมดซ้อม (demo.html) */
/* ---------- pixel sprites: 32x32 buffer, drawn with shapes, outlined automatically ---------- */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const buf=()=>Array(1024).fill(0);
function pen(b){
 const set=(x,y,c,on)=>{x|=0;y|=0;if(x<0||y<0||x>31||y>31||(on&&!b[y*32+x]))return;b[y*32+x]=c};
 return{
  e(cx,cy,rx,ry,c,on){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.02)set(x,y,c,on)},
  r(x,y,w,h,c,on){for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c,on)},
  t(cx,y,w,h,c,on){for(let j=0;j<h;j++){const k=Math.round((j+1)/h*w/2);for(let i=-k;i<k;i++)set(cx+i,y+j,c,on)}}
 }}
const shade=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*k))).toString(16).padStart(2,'0')).join('');
function bake(b,g){
 const at=(x,y)=>x<0||y<0||x>31||y>31?0:b[y*32+x];
 for(let y=0;y<32;y++)for(let x=0;x<32;x++){const c=at(x,y);
  if(c){g.fillStyle=!at(x,y+1)||!at(x+1,y)?shade(c,.8):!at(x,y-1)?shade(c,1.14):c;g.fillRect(x,y,1,1)}
  else if(at(x+1,y)||at(x-1,y)||at(x,y+1)||at(x,y-1)){g.fillStyle='#1d1a26';g.fillRect(x,y,1,1)}}}
const K='#1d1a26',W='#ffffff';
const eyes=(p,y=14,d=4,c=K)=>{for(const s of[-1,1]){const x=s<0?16-d-1:16+d-1;p.r(x,y-1,2,3,c);p.r(x,y-1,1,1,W)}};
const body=(p,c,l)=>{p.e(15.5,25,6.5,5,c);p.r(10,28,4,3,c);p.r(18,28,4,3,c);if(l)p.e(15.5,26,3.5,3.4,l)};
const head=(p,c,rx=9,ry=7.5,y=14)=>p.e(15.5,y,rx,ry,c);
const blush=p=>{p.r(8,17,2,1,'#ff9fb0',1);p.r(22,17,2,1,'#ff9fb0',1)};
const DRAW={
 calico(p){p.e(24,25,2,5,'#33303c');p.t(9,3,7,7,'#e8893a');p.t(23,3,7,7,'#33303c');body(p,'#fdf8ef');head(p,'#fdf8ef');p.e(9,10,5,5,'#e8893a',1);p.e(22,9,5,5,'#33303c',1);p.e(20,25,3,3,'#e8893a',1);eyes(p);p.r(15,17,2,1,'#e0607a');blush(p)},
 orange(p){p.e(24,25,2,5,'#d97722');p.t(9,3,7,7,'#f0963c');p.t(23,3,7,7,'#f0963c');body(p,'#f0963c','#ffe3bd');head(p,'#f0963c');for(const x of[12,15,18])p.r(x,7,1,4,'#c5641a',1);p.e(15.5,18,4,2.6,'#ffe3bd',1);eyes(p);p.r(15,16,2,1,'#c0485e')},
 dog(p){body(p,'#c98f55','#f7e6cd');head(p,'#c98f55');p.e(6.5,14,2.5,6,'#7c4d2a');p.e(24.5,14,2.5,6,'#7c4d2a');p.e(15.5,18,4.5,3.4,'#f7e6cd',1);eyes(p,13);p.r(14,16,4,2,K);p.r(15,19,2,2,'#ef6f86')},
 pigeon(p){p.r(12,28,2,3,'#e2694f');p.r(18,28,2,3,'#e2694f');p.e(15.5,22,8,7,'#8f9bb0');p.e(8,22,3,5,'#66718a');p.e(23,22,3,5,'#66718a');p.e(15.5,16,5.5,4,'#3f9c86');p.e(15.5,10,6,5.5,'#7d8aa3');eyes(p,10,3,'#c2412d');p.t(16,12,4,2,'#f3efe2');p.r(15,14,2,2,'#e8b04a')},
 squirrel(p){p.e(25,17,4.5,9,'#b5602f');p.e(26,16,2,6,'#dd9159');p.t(10,3,5,6,'#a04f24');p.t(22,3,5,6,'#a04f24');body(p,'#b5602f','#fbe2c4');head(p,'#b5602f',8.5,7);p.e(15.5,17,5,3,'#fbe2c4',1);eyes(p);p.r(15,16,2,1,K);p.e(15.5,25,2,2,'#7a4a22')},
 monitor(p){p.e(26,27,5,2,'#59633c');p.r(28,24,2,3,'#59633c');body(p,'#59633c','#d8cf8a');head(p,'#59633c',9,6.5);p.e(15.5,18,6.5,3.4,'#6f7a4b');for(const[x,y]of[[10,9],[14,8],[18,8],[22,10],[11,24],[20,24]])p.r(x,y,2,2,'#e6d35c',1);eyes(p,13,5);p.r(13,17,1,1,K);p.r(18,17,1,1,K);p.r(15,20,1,4,'#e2557e');p.r(14,24,1,1,'#e2557e');p.r(16,24,1,1,'#e2557e')},
 penguin(p){p.r(11,29,4,2,'#f39a2d');p.r(17,29,4,2,'#f39a2d');p.e(6.5,22,2.5,6,'#2a2f45');p.e(24.5,22,2.5,6,'#2a2f45');p.e(15.5,21,8,8.5,'#2a2f45');head(p,'#2a2f45',8.5,7.5,12);p.e(15.5,24,5.5,5.5,W,1);p.e(12,13.5,4,4.5,W,1);p.e(19,13.5,4,4.5,W,1);eyes(p,13);p.t(16,15,5,1,'#f39a2d');p.r(14,15,4,2,'#f39a2d')},
 flamingo(p){p.r(13,24,1,7,'#e0557f');p.r(18,24,1,7,'#e0557f');p.r(12,30,3,1,'#e0557f');p.r(17,30,3,1,'#e0557f');p.e(14,20,8,5,'#ff8fb2');p.e(11,19,5,3,'#f0668f',1);p.r(19,8,3,11,'#ff8fb2');p.e(17.5,8,5.5,5,'#ff8fb2');eyes(p,8,2);p.r(13,10,6,2,'#fbe9dd');p.r(13,12,3,2,K)},
 giraffe(p){p.r(12,1,2,4,'#7a4a22');p.r(18,1,2,4,'#7a4a22');p.e(8,8,3,1.8,'#f3c65a');p.e(23,8,3,1.8,'#f3c65a');p.r(13,14,6,10,'#f3c65a');body(p,'#f3c65a');p.e(15.5,9.5,6,5.5,'#f3c65a');p.e(15.5,13,4.5,2.6,'#fbe7bb',1);for(const[x,y]of[[13,17],[17,19],[14,22],[11,25],[18,25],[15,28],[12,6],[18,6]])p.r(x,y,2,2,'#a8642c',1);eyes(p,9,4);p.r(14,13,1,1,K);p.r(17,13,1,1,K)},
 gibbon(p){p.e(4.5,11,2,8,'#d9b98a');p.e(26.5,11,2,8,'#d9b98a');p.r(5,17,6,3,'#d9b98a');p.r(21,17,6,3,'#d9b98a');body(p,'#d9b98a');head(p,'#d9b98a',8,7);p.e(15.5,14.5,6.2,5.2,W,1);p.e(15.5,14.5,5,4.1,'#3a3038',1);eyes(p,14,3,'#e8a24a');p.r(14,17,4,1,'#8d6f78')},
 rhino(p){p.t(8,4,4,5,'#8c8f98');p.t(24,4,4,5,'#8c8f98');body(p,'#a9acb5','#c3c6cd');head(p,'#a9acb5',9,7);p.e(15.5,18,7,4,'#b9bcc5');eyes(p,12,6);p.t(16,9,5,8,'#f2ead6');p.r(12,19,2,1,K);p.r(18,19,2,1,K)},
 lion(p){p.e(25,24,1.5,5,'#e9dfca');p.e(25,20,2.4,2.4,'#cdbb95');body(p,'#f6efdf',W);p.e(15.5,13.5,12,10.5,'#d9c8a2');p.e(8,6,2.5,2.5,'#f6efdf');p.e(23,6,2.5,2.5,'#f6efdf');head(p,'#f6efdf',7.5,7);p.e(15.5,17.5,3.8,2.5,W);eyes(p,13,3,'#2b6fa8');p.r(14,16,4,1,'#d77f86');p.r(15,17,2,1,'#d77f86')},
 koala(p){p.e(6,9,5.2,5.2,'#8f98a8');p.e(25,9,5.2,5.2,'#8f98a8');p.e(6,9.5,3,3,'#f2d9df');p.e(25,9.5,3,3,'#f2d9df');body(p,'#9da6b5',W);head(p,'#9da6b5',9,7.8);eyes(p,13,5);p.e(15.5,15.5,2.2,3.6,'#2b2733');blush(p)},
 kangaroo(p){p.e(25,27,5,2,'#b4562f');p.e(10,4.5,2,5,'#c7683c');p.e(21,4.5,2,5,'#c7683c');p.e(10,5,1,3,'#f3c3ac');p.e(21,5,1,3,'#f3c3ac');body(p,'#c7683c','#f6dcc2');head(p,'#c7683c',7.5,6.8);p.e(15.5,17.5,4.3,3,'#f6dcc2',1);eyes(p,13,4);p.r(14,16,4,1,K);p.e(15.5,25,2.6,2.2,'#a04a26');p.r(14,24,1,1,W);p.r(17,24,1,1,W)},
 langur(p){p.e(26,22,1.6,7,W);body(p,'#7b7f8c');p.r(10,27,4,4,'#8c2338');p.r(18,27,4,4,'#8c2338');head(p,'#5d6170',8.5,7.5);p.e(15.5,19,7,4.4,W);p.e(15.5,14.5,6,5,'#f0a35c');p.r(10,8,12,1,'#2c2a36',1);eyes(p,14,3);p.r(15,17,2,1,'#a55d2f');p.r(13,23,6,1,'#c9702f')},
 cassowary(p){p.r(11,26,2,5,'#8a8f7c');p.r(18,26,2,5,'#8a8f7c');p.r(10,30,4,1,'#8a8f7c');p.r(17,30,4,1,'#8a8f7c');p.e(15.5,22,9,6,'#2a2630');p.r(13,12,6,8,'#2b7fd0');p.e(15.5,4,3,3.6,'#a08a5e');p.e(15.5,10,5.5,4.8,'#3f9be8');eyes(p,9,3);p.t(16,11,4,2,'#4a4438');p.r(15,13,2,2,'#4a4438');p.r(13,16,2,5,'#e63950');p.r(17,16,2,5,'#e63950')},
 seal(p){p.e(26,28,4,2,'#5b6b80');p.e(15.5,25,11,5,'#6f8198');p.e(6,27,3.5,2,'#5b6b80');head(p,'#6f8198',9.5,8.5,14);p.e(15.5,24,5,4,'#b9c6d4',1);p.e(12.8,18,3,2.4,'#c9d4df');p.e(18.2,18,3,2.4,'#c9d4df');eyes(p,13,5);p.r(14,16,4,2,K);p.r(5,18,3,1,W);p.r(24,18,3,1,W)},
 hippo(p){p.e(8,6.5,2.2,2.2,'#6b5a6c');p.e(23,6.5,2.2,2.2,'#6b5a6c');body(p,'#6b5a6c','#c99aa6');head(p,'#6b5a6c',9.5,7.5,13);p.e(15.5,18,9.5,5,'#8a7186');p.e(15.5,20.5,6.5,2,'#d59fae',1);eyes(p,11,6);p.r(12,16,2,1,K);p.r(18,16,2,1,K);p.r(9,8,3,1,'#a08fa2',1);p.r(12,21,8,1,'#7c3f55');p.r(13,20,1,1,W);p.r(18,20,1,1,W)}
};
/* head top, eye row, eye gap, neck row */
const ANCH={pigeon:[5,10,3,16],penguin:[5,13,4,20],flamingo:[4,8,2,14,17],giraffe:[5,9,4,16],cassowary:[2,9,3,15],hippo:[6,11,6,23],lion:[4,13,3,23],seal:[6,13,5,23],kangaroo:[7,13,4,21],rhino:[7,12,6,22]};
const anch=i=>ANCH[i]||[7,14,4,22];
const ACC={
 straw:{n:'หมวกสาน',s:'head',d(p,a,x){p.e(x,a[0],10,1.8,'#e3bd62');p.e(x,a[0]-3,5,3,'#f0d07c');p.r(x-5,a[0]-2,11,1,'#d3465f')}},
 ranger:{n:'หมวกเดินป่า',s:'head',d(p,a,x){p.e(x,a[0],9,1.6,'#5f7d3a');p.e(x,a[0]-3,5,3.2,'#7b9c4b');p.r(x-1,a[0]-4,3,2,'#ffd23f')}},
 flower:{n:'มงกุฎดอกไม้',s:'head',d(p,a,x){[-7,-3.5,0,3.5,7].forEach((o,i)=>{p.e(x+o,a[0]+Math.abs(o)/4-.5,1.8,1.8,i%2?'#ffffff':'#ff6fa5');p.r(Math.round(x+o),Math.round(a[0]+Math.abs(o)/4-.5),1,1,'#ffd23f')})}},
 crown:{n:'มงกุฎทอง',s:'head',d(p,a,x){p.r(x-5,a[0]-2,11,3,'#ffc928');for(const o of[-4,0,4])p.t(x+o+.5,a[0]-5,4,4,'#ffc928');p.r(x,a[0]-1,1,1,'#e63950')}},
 shades:{n:'แว่นดำ',s:'eyes',d(p,a,x){const y=a[1]-1;p.r(16-a[2]-3,y,2*a[2]+6,1,K);p.r(16-a[2]-2,y,4,3,K);p.r(16+a[2]-2,y,4,3,K);p.r(16-a[2]-1,y+1,1,1,'#8fd0ff');p.r(16+a[2]-1,y+1,1,1,'#8fd0ff')}},
 bow:{n:'โบว์ชมพู',s:'neck',d(p,a,x){p.t(x-2.5,a[3]-1,5,4,'#ff4f8f');p.t(x+3.5,a[3]-1,5,4,'#ff4f8f');p.r(x,a[3],2,2,'#c9205f')}},
 scarf:{n:'ผ้าขาวม้า',s:'neck',d(p,a,x){p.r(x-5,a[3],12,2,'#d3324a');for(let i=-4;i<6;i+=3)p.r(x+i,a[3],1,2,W);p.r(x+3,a[3]+2,3,4,'#d3324a');p.r(x+3,a[3]+4,3,1,W)}}
};
const cache={};
function sprite(id,fit){
 const k=id+JSON.stringify(fit||0);if(cache[k])return cache[k];
 const c=mk(34,38),g=c.getContext('2d');g.translate(1,5);
 const b=buf();DRAW[id](pen(b));bake(b,g);
 if(fit)for(const s of['neck','eyes','head'])if(fit[s]&&ACC[fit[s]]){const q=buf(),a=anch(id),up=s=='head'?4:0,A=[a[0]+up,a[1],a[2],a[3]];ACC[fit[s]].d(pen(q),A,a[4]||15);g.save();g.translate(0,-up);bake(q,g);g.restore()}
 return cache[k]=c}
function accSprite(id){const k='a'+id;if(cache[k])return cache[k];const c=mk(34,38),g=c.getContext('2d'),b=buf();g.translate(1,5);ACC[id].d(pen(b),[17,16,4,14],15);bake(b,g);return cache[k]=c}
const put=(cv,s)=>{cv.width=s.width;cv.height=s.height;cv.getContext('2d').drawImage(s,0,0)};

/* ---------- animals and rewards ---------- */
const RAR=[{n:'ทั่วไป',p:10,c:'#6e8b7a'},{n:'ไม่ธรรมดา',p:30,c:'#2f86d6'},{n:'หายาก',p:100,c:'#e58a00'},{n:'ซิกเนเจอร์',p:300,c:'#d81f6a'}];
const A=[
 ['calico','แมวสามสี','city',0,'แมวสามสีเกือบทั้งหมดเป็นตัวเมีย'],['orange','แมวส้ม','city',0,'แมวส้มส่วนใหญ่เป็นตัวผู้'],
 ['dog','หมาวัด','city',0,'หมาจำกลิ่นคนที่คุ้นเคยได้ดีมาก'],['pigeon','นกพิราบ','city',0,'นกพิราบจดจำใบหน้าคนได้'],
 ['squirrel','กระรอก','city',1,'กระรอกใช้หางช่วยทรงตัว'],['monitor','ตัวเงินตัวทอง','city',1,'ช่วยกินซากสัตว์ในแหล่งน้ำ'],
 ['flamingo','ฟลามิงโก','green',1,'สีชมพูมาจากอาหารที่กิน'],['penguin','เพนกวิน','green',2,'เพนกวินว่ายน้ำเก่งแต่บินไม่ได้'],
 ['gibbon','ชะนีมือขาว','green',2,'ชะนีคู่ผัวเมียร้องเพลงโต้ตอบกัน'],['giraffe','ยีราฟ','green',2,'ลายของยีราฟแต่ละตัวไม่ซ้ำกัน'],
 ['rhino','แรดขาว','green',2,'นอของแรดเป็นเคราตินแบบเดียวกับเล็บ'],['lion','สิงโตขาว','green',3,'ขนสีขาวมาจากยีนด้อย ไม่ใช่เผือก'],
 ['kangaroo','จิงโจ้แดง','pink',2,'จิงโจ้แดงเป็นสัตว์มีกระเป๋าหน้าท้องที่ใหญ่ที่สุด'],['koala','โคอาลา','pink',2,'โคอาลานอนได้ราว 20 ชั่วโมงต่อวัน'],
 ['cassowary','นกแคสโซวารี','pink',2,'พ่อนกเป็นฝ่ายกกไข่และเลี้ยงลูก'],['seal','แมวน้ำ','pink',2,'หนวดของแมวน้ำรับแรงสั่นในน้ำได้'],
 ['langur','ค่างห้าสี','pink',3,'ลิงที่ได้ชื่อว่าสีสวยที่สุดชนิดหนึ่งของโลก'],['hippo','ฮิปโปแคระ','pink',3,'ตัวเล็กกว่าฮิปโปธรรมดามากและชอบอยู่ลำพัง']
].map(([id,n,z,r,f])=>({id,n,z,r,f}));
const by=Object.fromEntries(A.map(a=>[a.id,a]));
const REW=[{id:'shop',n:'ส่วนลด 15% ร้านค้าโซนชมพู',d:'ใช้ได้วันที่แลก เฉพาะร้านในโซนสีชมพู',c:300,k:'pk'},{id:'drink',n:'เครื่องดื่มฟรี 1 แก้ว',d:'รับที่ร้านในโซนสีชมพู',c:500,k:'pk'},{id:'pin',n:'เข็มกลัดสัตว์ที่คุณจับได้',d:'รับที่ร้านของที่ระลึก',c:800},{id:'ticket',n:'ส่วนลดค่าเข้า 20% ครั้งถัดไป',d:'ใช้ได้ภายใน 90 วัน',c:1200}];

/* ---------- map tiles ---------- */
const TW=24,TH=12,tiles={};
function dia(col,edge){const c=mk(TW+4,TH),g=c.getContext('2d');for(let y=0;y<TH;y++){const h=(y<6?y+1:TH-y)*2;g.fillStyle=col;g.fillRect(12-h,y,2*h,1);if(edge){g.fillStyle=edge;g.fillRect(12-h,y,2,1)}}return c}
function blob(g,cx,cy,rx,ry,c){g.fillStyle=c;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y/(ry+.4))**2)));g.fillRect(cx-w,cy+y,2*w,1)}}
function tree(a,b,c){const s=mk(24,34),g=s.getContext('2d');blob(g,13,29,9,3,'#00000030');g.fillStyle='#7b5233';g.fillRect(11,20,3,9);blob(g,12,14,10,9,a);blob(g,12,12,9,8,b);blob(g,9,8,5,4,c);return s}
function house(h,wall,roof,win){const s=mk(24,h+14),g=s.getContext('2d');
 for(let i=0;i<12;i++){const o=Math.floor(i/2);g.fillStyle=wall;g.fillRect(i,6+o,1,h);g.fillStyle=shade(wall,.82);g.fillRect(23-i,6+o,1,h)}
 g.fillStyle=win;for(let y=11;y<h;y+=7)for(const x of[3,7]){const o=x>>1;g.fillRect(x,y+o,2,3);g.fillRect(22-x,y+o,2,3)}
 g.drawImage(dia(roof),0,0);return s}
Object.assign(tiles,{g0:dia('#8fce78'),g1:dia('#86c670'),p0:dia('#f5b6c8'),p1:dia('#efaabf'),c0:dia('#d8dfcf'),c1:dia('#ced7c5'),path:dia('#f4e3b2','#e3cd92'),road:dia('#a9b4b8','#98a4a9'),w0:dia('#5cbfdc'),w1:dia('#6fcbe4'),
 tg:tree('#2f7d43','#43995a','#6bbd73'),tg2:tree('#246b45','#358557','#58a873'),tp:tree('#d4598a','#f07fab','#ffb3cf'),tp2:tree('#b9477a','#df6b9c','#fba0c3'),
 h0:house(14,'#f7efdf','#e2705a','#6fa8c4'),h1:house(20,'#e8d6b8','#5c8f92','#5d87a3'),h2:house(28,'#dfe6ea','#8a93a8','#6d9cc0'),shop:house(16,'#fff4f8','#ff6fa5','#7fc3d8'),hut:house(14,'#fff6dc','#ffd23f','#6fa8c4')});
const fog=mk(34,24);{const g=fog.getContext('2d');blob(g,17,14,16,8,'#c4dce0');blob(g,17,12,15,8,'#eef8f6');blob(g,12,9,8,5,'#ffffff')}
const hero=mk(16,26);{const g=hero.getContext('2d'),f=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};f(K,3,1,10,24);f(K,1,12,14,8);f('#0d5b3e',4,2,8,3);f('#0d5b3e',4,5,10,1);f('#f1c49c',4,6,8,6);f(K,6,8,1,2);f(K,10,8,1,2);f('#ff6fa5',4,12,8,7);f('#f1c49c',2,13,2,5);f('#f1c49c',12,13,2,5);f('#ffd23f',5,13,1,5);f('#ffd23f',10,13,1,5);f('#2f4f7c',4,19,8,3);f('#2f4f7c',4,22,3,2);f('#2f4f7c',9,22,3,2)}
