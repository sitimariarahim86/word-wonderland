// ===== Original illustrations (drawn with code) — Safaa Safiyyah Word Wonderland =====
const K='#4b2e83',W='#ffffff',PK='#ff8fc7',LPK='#ffd3ea',PU='#9b6bd6',LP='#e3d3ff',Y='#ffd84d',O='#ffa94d',G='#86d67a',DG='#3fa65a',B='#7cc8ff',DB='#4f8fd8',BR='#b07a4a',DBR='#7b4f2c',SK='#f7cfa6',RD='#ff6b6b',GR='#cfcfdc',DGR='#8c8ca3',TL='#5ed6c8',CR='#fff3d6',INK='#2d1b4e';
const NS='stroke="none"';
const C=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const E=(x,y,rx,ry,f,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
const R=(x,y,w,h,f,rx=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${a}/>`;
const P=(d,f='none',a='')=>`<path d="${d}" fill="${f}" ${a}/>`;
const Ln=(x1,y1,x2,y2,a='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${a}/>`;
const eyes=(a,b,y,r=3.4)=>[a,b].map(x=>C(x,y,r,INK,NS)+C(x+r*.3,y-r*.35,r*.36,W,NS)).join('');
const smile=(x,y,w,a='')=>P(`M${x-w} ${y}Q${x} ${y+w*.9} ${x+w} ${y}`,'none',a);
const blush=(a,b,y)=>E(a,y,4.5,3,PK,'stroke="none" opacity=".55"')+E(b,y,4.5,3,PK,'stroke="none" opacity=".55"');
const T=(x,y,s,inner)=>`<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const rot=(a,cx,cy,inner)=>`<g transform="rotate(${a} ${cx} ${cy})">${inner}</g>`;
// union of circles: outline first, then fill (no inner lines)
const blob=(items,f)=>items.map(i=>C(i[0],i[1],i[2],f,'stroke-width="5"')).join('')+items.map(i=>C(i[0],i[1],i[2],f,NS)).join('');
const star=(cx,cy,R1,r1,f=Y,a='')=>{let p=[];for(let i=0;i<10;i++){const ang=-Math.PI/2+i*Math.PI/5,r=i%2?r1:R1;p.push((cx+r*Math.cos(ang)).toFixed(1)+' '+(cy+r*Math.sin(ang)).toFixed(1));}return P('M'+p.join('L')+'Z',f,a);};
const ART={};

// ---------- BODY PARTS ----------
ART.head=()=>E(18,52,6,9,SK)+E(82,52,6,9,SK)+E(50,50,31,35,SK)+P('M18 46Q16 10 50 10Q84 10 82 46Q72 26 50 28Q28 26 18 46Z',DBR)+eyes(38,62,52,4)+blush(29,71,62)+P('M47 58Q50 61 53 58','none','stroke-width="2"')+smile(50,66,8);
ART.hair=()=>P('M14 55Q8 14 50 10Q92 14 86 55Q90 82 78 94Q70 80 63 94Q56 82 50 96Q44 82 37 94Q30 80 22 94Q10 82 14 55Z',DBR)+P('M32 24Q22 52 30 80','none','stroke="#d9a066" stroke-width="3.5"')+P('M50 18Q44 50 50 86','none','stroke="#d9a066" stroke-width="3.5"')+P('M68 24Q78 52 70 80','none','stroke="#d9a066" stroke-width="3.5"')+P('M76 22L92 12L92 34Z',PK)+P('M76 22L60 12L60 34Z',PK)+C(76,22,5.5,'#ff5fae');
ART.eye=()=>P('M6 56Q50 14 94 56Q50 98 6 56Z',W)+C(50,56,20,PU)+C(50,56,10,INK,NS)+C(57,49,5,W,NS)+C(44,63,2.3,W,NS)+P('M14 40L5 30M30 29L25 16M50 24L50 10M70 29L75 16M86 40L95 30','none','stroke-width="3.5"');
ART.ear=()=>C(18,58,50,SK)+P('M-4 44Q-2 6 40 6Q68 8 74 30Q54 18 30 26Q8 34 -4 44Z',DBR)+E(62,54,19,29,SK,'transform="rotate(8 62 54)"')+P('M60 33Q78 38 76 56Q74 72 62 74','none','stroke="#e2a577" stroke-width="3"')+P('M58 46Q69 50 66 63','none','stroke="#e2a577" stroke-width="3"')+C(58,82,9,SK)+C(58,86,3.4,PK,'stroke-width="1.5"')+C(24,56,3.6,INK,NS)+blush(16,22,66);
ART.nose=()=>C(50,52,40,SK)+eyes(33,67,34,4.2)+P('M50 38Q44 58 34 65Q34 78 50 75Q66 78 66 65Q56 58 50 38Z','#f7b08c')+E(42,69,3,4,'#a85a4a',NS)+E(58,69,3,4,'#a85a4a',NS)+blush(22,78,66);
ART.mouth=()=>P('M12 40Q50 30 88 40Q86 84 50 86Q14 84 12 40Z','#7a1f4d')+P('M30 76Q50 56 70 76Q62 86 50 86Q38 86 30 76Z',PK,NS)+P('M12 40Q30 28 50 38Q70 28 88 40','none','stroke="#ff5d8f" stroke-width="6"')+P('M14 50Q50 94 86 50','none','stroke="#ff5d8f" stroke-width="5"');
ART.teeth=()=>T(0,-8,1,P('M8 34Q46 24 84 34Q82 70 46 72Q10 70 8 34Z','#ff7fa8')+R(20,38,52,18,W,7)+[30,41,52,62].map(x=>Ln(x,38,x,56,'stroke-width="1.8"')).join(''))+R(6,80,64,10,PK,5)+R(64,72,30,24,W,6)+[69,75,81,87].map(x=>R(x,64,3,12,B,1.5,'stroke-width="1.2"')).join('')+R(68,82,22,9,LP,3,NS);
ART.hand=()=>R(34,14,11,46,SK,5.5)+R(46,8,11,52,SK,5.5)+R(58,12,11,48,SK,5.5)+R(70,24,10,36,SK,5)+rot(-38,34,72,R(14,50,13,32,SK,6.5))+R(28,48,54,42,SK,18)+R(36,50,38,12,SK,0,NS)+P('M44 76Q54 84 66 76','none','stroke="#e2a577" stroke-width="2.5"');
ART.foot=()=>P('M44 92Q26 84 30 58Q32 34 50 32Q70 34 68 58Q70 84 56 92Q50 96 44 92Z',SK)+C(38,24,8.5,SK)+C(53,19,6.8,SK)+C(63,24,5.8,SK)+C(69,32,5,SK)+C(72,42,4.2,SK)+P('M34 70Q50 82 64 70','none','stroke="#e2a577" stroke-width="2.5"');

// ---------- PEOPLE BUST ----------
const bust=(o={})=>{const {skin=SK,hair=null,hijab=null,cloth=PU,beard=null,mus=null,cap=null,glasses=false,back='',front='',wrink=false}=o;
 let s=back+P('M14 100Q14 70 50 66Q86 70 86 100Z',cloth)+R(44,56,12,12,skin,3);
 if(hijab){s+=E(50,44,27,29,hijab)+P('M22 100Q22 76 50 64Q78 76 78 100Z',hijab)+E(50,48,17,19,skin);}
 else{s+=C(50,46,19,skin);if(hair)s+=P('M30 44Q28 20 50 20Q72 20 70 44Q62 31 50 32Q38 31 30 44Z',hair);}
 if(beard)s+=P('M31 48Q33 71 50 72Q67 71 69 48Q62 61 50 61Q38 61 31 48Z',beard);
 if(cap)s+=cap;
 s+=eyes(43,57,47,2.7);
 if(glasses)s+=C(43,47,7,W,'fill-opacity=".35" stroke-width="1.8"')+C(57,47,7,W,'fill-opacity=".35" stroke-width="1.8"')+Ln(50,47,50,47,'stroke-width="1.8"');
 if(wrink)s+=P('M34 50L37 51M66 50L63 51','none','stroke-width="1.4"');
 if(mus){s+=P('M41 54Q46 50 50 54Q54 50 59 54Q54 58 50 55Q46 58 41 54Z',mus,'stroke-width="1.5"')+smile(50,58,4,'stroke-width="2"');}
 else s+=blush(38,62,54)+smile(50,54,5,'stroke-width="2.2"');
 return s+front;};
const sk={fill:'#2a2438'};
ART.mother=()=>bust({hijab:PK,cloth:PU});
ART.father=()=>bust({hair:'#3a2a20',cap:P('M33 30Q33 17 50 17Q67 17 67 30Z','#2a2438'),cloth:DB,mus:null});
ART.brother=()=>bust({hair:'#3a2a20',cloth:DG,front:P('M44 20Q46 10 54 14','none','stroke="#3a2a20" stroke-width="4"')});
ART.sister=()=>bust({hair:'#7b4f2c',cloth:PK,back:C(24,50,10,'#7b4f2c')+C(76,50,10,'#7b4f2c'),front:C(25,40,5,Y)+C(75,40,5,Y)});
ART.baby=()=>P('M26 100Q26 82 50 80Q74 82 74 100Z',LPK)+P('M40 82Q50 92 60 82Z',W)+C(50,54,27,SK)+P('M24 48Q24 24 50 24Q76 24 76 48Q62 38 50 38Q38 38 24 48Z',LPK)+P('M50 26Q42 16 52 12','none','stroke="#7b4f2c" stroke-width="3"')+eyes(40,60,54,4)+blush(32,68,63)+C(50,66,5.5,PK)+C(50,66,2,PK,'stroke-width="1.5"');
ART.grandmother=()=>bust({hijab:'#d8c8f2',cloth:'#a98ad6',glasses:true,wrink:true,front:P('M88 40Q96 40 94 50L94 98','none','stroke="#8a5a2b" stroke-width="4"')});
ART.grandfather=()=>bust({hair:'#eee',cap:P('M33 30Q33 17 50 17Q67 17 67 30Z',W),beard:'#f4f4fa',glasses:true,wrink:true,cloth:'#6b8fd6',front:P('M88 56Q96 56 94 64L94 98','none','stroke="#8a5a2b" stroke-width="4"')});
ART.uncle=()=>bust({hair:'#3a2a20',mus:'#3a2a20',cloth:TL,front:R(56,72,34,26,PK,3)+R(70,72,6,26,Y,0,'stroke-width="1.5"')+R(56,82,34,6,Y,0,'stroke-width="1.5"')+P('M73 72Q66 62 70 66T73 72Q80 62 76 66T73 72','none','stroke-width="2.5"')});
ART.aunt=()=>bust({hijab:TL,cloth:'#c28ae6',front:R(60,78,30,20,Y,5)+P('M66 78Q75 62 84 78','none','stroke-width="3"')});
ART.family=()=>T(0,6,.56,ART.father())+T(44,6,.56,ART.mother())+T(14,40,.5,ART.brother())+T(40,44,.5,ART.sister())+P('M50 14Q46 6 40 10Q36 16 50 22Q64 16 60 10Q54 6 50 14Z','#ff6fae','stroke-width="1.5"');

// ---------- VEHICLES ----------
ART.car=()=>P('M6 70L6 56Q6 50 14 48L28 46L38 30Q41 26 47 26L66 26Q71 26 75 32L84 46L92 48Q96 50 96 56L96 70Z',PK)+P('M37 46L44 32Q45 30 48 30L60 30L60 46Z',B)+P('M64 30L72 32L80 46L64 46Z',B)+R(88,54,8,7,Y,3)+R(6,60,6,6,RD,2)+C(28,70,12,'#3a2a5a')+C(28,70,5,GR)+C(76,70,12,'#3a2a5a')+C(76,70,5,GR);
ART.bus=()=>R(5,24,90,50,PU,10)+[11,30,49,68].map(x=>R(x,32,16,18,B,3)).join('')+R(5,58,90,6,PK,0,NS)+R(86,32,9,24,B,3)+R(88,64,8,6,Y,2)+C(26,76,11,'#3a2a5a')+C(26,76,5,GR)+C(72,76,11,'#3a2a5a')+C(72,76,5,GR);
ART.train=()=>C(24,14,6,W)+C(34,8,8,W,'')+R(8,44,52,28,PU,10)+P('M16 30L34 30L32 46L18 46Z',DBR)+R(52,26,38,46,PK,6)+R(60,34,22,16,B,3)+R(2,66,12,8,Y,3)+C(22,78,9,'#3a2a5a')+C(22,78,4,GR)+C(44,78,9,'#3a2a5a')+C(44,78,4,GR)+C(76,78,9,'#3a2a5a')+C(76,78,4,GR)+R(0,88,100,4,GR,2);
ART.plane=()=>rot(-8,50,50,P('M52 48L34 20L52 20L70 46Z',LP)+P('M14 46L4 22L22 22L32 44Z',PK)+E(50,50,44,12,W)+P('M80 40Q94 42 96 50Q82 46 80 40Z',PK,NS)+P('M48 56L22 86L42 86L68 56Z',PU)+[36,48,60,72].map(x=>C(x,48,3.2,B)).join(''));
ART.boat=()=>R(46,14,4,50,DBR,1)+P('M52 16L52 58L86 58Z',W)+P('M46 24L46 58L20 58Z',LP)+P('M50 14L62 10L50 6Z',RD,'stroke-width="1.5"')+P('M8 62L92 62L80 84L20 84Z',PK)+P('M0 92Q10 84 20 92T40 92T60 92T80 92T100 92','none','stroke="#7cc8ff" stroke-width="4"');
ART.ship=()=>R(46,14,12,20,Y,2)+C(52,10,5,W)+R(22,44,56,18,W,3)+R(34,32,32,14,PK,3)+[30,42,54,66].map(x=>C(x,53,3.5,B)).join('')+P('M4 60L96 60L84 84L18 84Z',PU)+P('M0 92Q10 84 20 92T40 92T60 92T80 92T100 92','none','stroke="#7cc8ff" stroke-width="4"');
ART.bike=()=>C(24,68,20,'none','stroke-width="5"')+C(76,68,20,'none','stroke-width="5"')+C(24,68,3,K)+C(76,68,3,K)+P('M24 68L42 40L66 40L76 68M42 40L50 68L24 68M50 68L66 40','none','stroke="#ff5fae" stroke-width="5"')+P('M66 40L64 28L74 26','none','stroke-width="4.5"')+R(34,32,18,6,K,3)+Ln(42,38,44,42)+C(50,68,5,Y);
ART.truck=()=>R(4,26,58,44,PU,5)+R(10,34,46,6,PK,0,NS)+R(10,46,46,6,PK,0,NS)+P('M62 38L80 38L94 54L94 70L62 70Z',PK)+P('M68 43L78 43L86 54L68 54Z',B)+R(90,60,6,6,Y,2)+C(22,72,11,'#3a2a5a')+C(22,72,5,GR)+C(50,72,11,'#3a2a5a')+C(50,72,5,GR)+C(80,72,11,'#3a2a5a')+C(80,72,5,GR);

// ---------- SCHOOL ----------
ART.book=()=>P('M4 34Q28 22 50 36Q72 22 96 34L96 88Q72 78 50 90Q28 78 4 88Z',PU)+P('M9 32Q30 24 49 36L49 84Q30 74 9 82Z',W)+P('M91 32Q70 24 51 36L51 84Q70 74 91 82Z',W)+['M14 44Q30 40 42 46','M14 54Q30 50 42 56','M14 64Q30 60 42 66','M58 46Q70 40 86 44','M58 56Q70 50 86 54','M58 66Q70 60 86 64'].map(d=>P(d,'none','stroke="#cdb7f0" stroke-width="2.5"')).join('')+P('M70 80L70 98L76 92L82 98L82 82Z',PK,'stroke-width="1.5"');
ART.pencil=()=>rot(-38,50,50,R(22,40,56,20,Y,2)+P('M78 40L98 50L78 60Z','#f2c48d')+P('M91 46.5L98 50L91 53.5Z',K)+R(12,40,12,20,GR,2)+R(2,40,12,20,PK,6)+Ln(30,40,30,60,'stroke-width="1.5"')+Ln(44,40,44,60,'stroke-width="1.5"')+Ln(58,40,58,60,'stroke-width="1.5"')+Ln(14,45,24,45,'stroke-width="1.5"')+Ln(14,55,24,55,'stroke-width="1.5"'));
ART.bag=()=>P('M40 24Q40 6 50 6Q60 6 60 24','none','stroke-width="5"')+R(22,24,56,68,PU,16)+R(22,24,56,30,'#b08ad9',14)+R(32,62,36,24,PK,8)+Ln(34,70,66,70,'stroke-width="2"')+C(50,54,4,Y)+R(16,50,8,30,PK,4)+R(76,50,8,30,PK,4);
ART.table=()=>R(6,36,88,14,BR,5)+R(14,50,9,42,DBR,2)+R(77,50,9,42,DBR,2)+R(23,64,54,6,DBR,2)+Ln(14,43,86,43,'stroke="#d9a066" stroke-width="2"');
ART.ruler=()=>rot(-28,50,50,R(4,36,92,28,'#ffe28a',4)+Array.from({length:15},(_,i)=>Ln(10+i*5.8,36,10+i*5.8,i%5==0?54:i%2?44:48,'stroke-width="2"')).join('')+C(88,50,3.5,'#fff3c4','stroke-width="1.5"'));
ART.class=()=>R(8,6,84,40,DG,4,'stroke="#a86b3c" stroke-width="5"')+P('M18 22Q26 14 32 24T46 24','none','stroke="#fff" stroke-width="2.5"')+C(64,24,6,'none','stroke="#fff" stroke-width="2.5"')+Ln(20,36,52,36,'stroke="#fff" stroke-width="2.5"')+[[22,SK,'#3a2a20',PK],[50,SK,'#7b4f2c',B],[78,SK,'#3a2a20',Y]].map(([x,s,h,c])=>P(`M${x-15} 100Q${x-15} 82 ${x} 82Q${x+15} 82 ${x+15} 100Z`,c)+C(x,70,12,s)+P(`M${x-12} 68Q${x-12} 55 ${x} 55Q${x+12} 55 ${x+12} 68Q${x} 62 ${x-12} 68Z`,h)+eyes(x-4.5,x+4.5,71,1.9)+smile(x,76,3,'stroke-width="1.6"')).join('');
ART.board=()=>R(8,10,84,58,DG,4,'stroke="#c58a54" stroke-width="6"')+P('M20 30Q30 20 38 32T54 32T70 30','none','stroke="#fff" stroke-width="3"')+Ln(20,48,52,48,'stroke="#fff" stroke-width="3"')+star(72,52,8,3.4,W,'stroke="#fff" stroke-width="1"')+R(6,72,88,7,BR,3)+R(62,64,12,6,W,2)+R(22,64,16,8,PK,3);
ART.school=()=>Ln(50,18,50,4)+P('M50 4L66 8L50 13Z',RD,'stroke-width="1.5"')+R(12,40,76,52,LPK,2)+P('M6 42L50 16L94 42Z',PU)+C(50,32,6.5,W)+Ln(50,32,50,28,'stroke-width="1.8"')+Ln(50,32,53,33,'stroke-width="1.8"')+R(42,64,16,28,PU,7)+[[18,52],[18,70],[68,52],[68,70]].map(([x,y])=>R(x,y,14,12,B,2)).join('');

// ---------- HOME ----------
ART.house=()=>R(66,18,10,24,DBR,1)+R(16,46,68,46,'#ffe9c2')+P('M6 50L50 12L94 50Z',PK)+R(42,62,16,30,PU,3)+C(54,78,1.8,Y,NS)+[[22,56],[64,56]].map(([x,y])=>R(x,y,14,14,B,2)+Ln(x+7,y,x+7,y+14,'stroke-width="1.5"')+Ln(x,y+7,x+14,y+7,'stroke-width="1.5"')).join('');
ART.door=()=>R(20,6,60,90,DBR,4)+R(26,12,48,84,'#c58a54',2)+R(33,20,34,28,'#a86b3c',3)+R(33,54,34,34,'#a86b3c',3)+C(66,54,3.8,Y)+R(26,26,4,8,GR,1,'stroke-width="1.2"')+R(26,66,4,8,GR,1,'stroke-width="1.2"');
ART.window=()=>R(6,8,88,86,PK,4)+R(14,14,72,70,W,2)+[[18,18],[52,18],[18,52],[52,52]].map(([x,y])=>R(x,y,30,30,B,2)).join('')+blob([[30,34,5],[37,32,6],[44,35,5]],W).replace(/stroke-width="5"/g,'stroke-width="1.5"')+C(66,68,6,Y,NS)+R(8,86,84,8,DBR,3);
ART.bed=()=>R(6,22,10,66,BR,3)+R(10,52,80,18,W,5)+R(18,42,24,12,LP,6)+R(40,48,50,24,PK,7)+Ln(54,50,54,70,'stroke="#ff5fae" stroke-width="2"')+R(84,44,10,44,BR,3)+R(10,88,8,6,DBR)+R(82,88,8,6,DBR);
ART.chair=()=>R(26,8,8,52,BR,2)+R(66,8,8,52,BR,2)+R(26,8,48,10,BR,3)+[40,48,56].map(x=>R(x,18,4,30,DBR,1)).join('')+R(20,52,60,12,PK,4)+R(26,64,8,30,DBR,2)+R(66,64,8,30,DBR,2);
ART.sofa=()=>R(12,24,76,40,PU,14)+R(4,40,22,42,'#b08ad9',10)+R(74,40,22,42,'#b08ad9',10)+R(20,52,60,26,'#b08ad9',9)+R(26,34,22,22,PK,6)+R(52,34,22,22,LPK,6)+R(12,82,7,10,DBR,2)+R(81,82,7,10,DBR,2);
ART.lamp=()=>C(50,36,36,'#fff4b8','stroke="none" opacity=".75"')+P('M30 16L70 16L80 56L20 56Z',PK)+R(46,56,8,28,PU,2)+E(50,88,20,7,PU)+C(50,48,3,Y,NS);
ART.clock=()=>C(22,16,11,PK)+C(78,16,11,PK)+Ln(30,90,24,98,'stroke-width="5"')+Ln(70,90,76,98,'stroke-width="5"')+C(50,54,40,PU)+C(50,54,32,W)+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return Ln((50+26*Math.sin(a)).toFixed(1),(54-26*Math.cos(a)).toFixed(1),(50+30*Math.sin(a)).toFixed(1),(54-30*Math.cos(a)).toFixed(1),'stroke-width="2.4"');}).join('')+Ln(50,54,50,32,'stroke-width="4"')+Ln(50,54,66,62,'stroke-width="4"')+C(50,54,3.5,PK);
ART.room=()=>R(6,8,88,56,LPK,3)+P('M6 64L94 64L100 96L0 96Z','#e6b97c')+R(12,16,28,26,B,2)+Ln(26,16,26,42,'stroke-width="1.5"')+Ln(12,29,40,29,'stroke-width="1.5"')+R(58,16,24,18,Y,2)+C(70,25,4,PK,NS)+R(52,50,38,16,PK,5)+R(54,44,16,8,LP,4)+E(30,82,24,8,PU)+Ln(52,66,52,72)+Ln(88,66,88,72);
ART.mirror=()=>R(44,74,12,22,PK,5)+E(50,40,32,38,PU)+E(50,40,26,32,'#dff3ff')+P('M36 28L54 12','none','stroke="#fff" stroke-width="4"')+P('M30 44L44 28','none','stroke="#fff" stroke-width="3"')+star(68,52,6,2.4,W,'stroke="#9bd0f2" stroke-width="1"');
