// Sets and recurring props
const CN='Microsoft YaHei',RED='#ec293b',MEL='#f7a762',SEA2='#146977';
const bind=(names,fn)=>names.split(' ').forEach(k=>scenes[k]=fn)
const Q=(a,b)=>ramp(a,b,T),tw=(a,b)=>ramp(a,b,t),sw=(a,b)=>lerp(a,b,sm(u)),is=k=>shot===k;
function cam(x=960,y=540,z=1,a=0){view(x,y,z,a)}
function label(s,x,y,h,f=C,m=800,font=CN){text(s,x,y,h,f,font,m,f,max(1,h*.025))}
function shine(x,y,h,col=Y){let f=back(u*2.3);spark(x,y,h*f,col,T);spark(x,y,h*f*.51,C,T+.48)}
function floorShadow(x,y,s=1){oval(x,y,188*s,26*s,'#0e0c264c');oval(x,y,112*s,14*s,'#1009216b')}
function dust(x,y,n=19,r=224,offset=0,f=C){
 for(let j=0;j<n;j++){let p=frac((T-offset)*.99+hash(j)),a=j*2.411,d=r*p*(.51+hash(j+33));let X=x+d*cos(a),Y0=y+d*sin(a)+p*p*79;
 line(X,Y0,X+cos(a)*d*.134,Y0+sin(a)*d*.134,f,1+10*(1-p))}
}
function streaks(col=C,n=43,speed=1,angle=0){
 within(960,540,1,angle)
 for(let i=0;i<n;i++){let z=hash(i+92),x=frac(hash(i+56)-speed*T*(.54+z*.97))*3100-1720,y=noise(i+5)*1384;
 poly([x,y,x+130+240*z,y-5*z,x+254+223*z,y],col)}
 pop()
}
function sky(phase=0,off=0,sun=1460){
 let night=phase===1,doom=phase===2
 box(-1705,-1355,5360,3740,gradient(0,-73,0,1060,...(night?[J,N,IND,MEL]:doom?[B,D,O,Y]:['#2b78af','#68caca','#ffdb99','#f48c66'])))
 if(night||doom)glitter(68,C,7,.45)
 dot(sun,291,193,night?ICE:doom?Y:C)
 for(let i=0;i<12;i++){let j=hash(i+98),x=frac(hash(i)-off*.000047)*3620-787,y=16+548*hash(i+25)
 within(x,y,j+.33);path('M-263 0 L-107 -13 Q-84 -50 -24 -40 Q-3 -104 82 -79 Q128 -68 142 -28 L307 0Z',night?'#8fc3ff36':'#fff1c664');pop()}
}
function town(phase=0,off=0,top=398,tilt=0){
 sky(phase,off)
 for(let j=0;j<3;j++){
 let w=93+j*44,fac=[.21,.63,1.39][j],col=(phase===2?['#b64243',B,N]:phase===1?['#38588d',N,J]:['#528aaa','#285879',N])[j];
 for(let i=-4;i<Math.ceil(2600/w);i++){let k=i+floor(off*fac/w)+j*201;
 let x=i*w-frac(off*fac/w)*w,y=top+j*176+noise(k+83)*(159+j*38)+tilt*(x-960),ww=w-7
 box(x,y,ww,1658,col)
 if(k%3){box(x+w*.22,y-29,w*.58,39,col);line(x+.37*w,y-28,x+.37*w,y-83,col,6);if(j)dot(x+.37*w,y-83,4,R)}
 box(x,y,7,849,phase===2?O:'#95d4ff66')
 if(j)for(let r=0;r<6;r++)for(let m=0;m<4;m++)if(hash(r*7+m+k*11)>.46)box(x+17+m*ww*.222,y+19+r*35,13+6*j,11,hash(m+k+8)>.61?Y:'#6bcace88')
 }}
}
function slab(y=822){
 box(-600,y,3200,971,N,K,15);box(-560,y+16,3160,21,STEEL)
 for(let i=-13;i<=13;i++){let x=960+156*i;line(x,y+52,x+81*i,y+460,J,9)}
 for(let i=0;i<4;i++)line(-531,y+77+85*i,2450,y+77+85*i,A,4)
}
function bay(x,y,w,h,cols=3){
 box(x,y,w,h,N,K,10,17);let g=(w-29)/cols
 for(let j=0;j<Math.floor(h/63);j++)for(let i=0;i<cols;i++){
 let xx=x+19+i*g,yy=y+17+63*j;box(xx,yy,g-9,40,J,K,4,6);dot(xx+17,yy+21,7,(i+j+floor(beat))%5?JADE:Y);line(xx+34,yy+20,xx+g-26,yy+20,A,6)}
}
function lab(day=1,table=true){
 town(day,T*11,394);
 for(let x of [-39,388,1494,1932]){box(x-23,-125,46,1028,N,K,9);line(x+11,-97,x+11,791,STEEL,6)}
 box(-166,-304,2222,417,N,K,14);box(-278,35,2460,12,STEEL);
 for(let i=0;i<5;i++)box(129+i*400,92,151,28,WHT,K,8,13)
 for(let i=0;i<2;i++){let x=i*1920;
 for(let j=0;j<3;j++)bend(x-324,-139,x-99,412+88*j,x+91,219+83*j,x+458,-74,K,21);
 bay(i?1649:-116,382,386,636)}
 slab(748);
 if(table)bench()
}
function bench(y=802){
 poly([-340,y+369,-30,y,1950,y,2260,y+369],gradient(0,y,0,y+373,STEEL,A,N),K,14)
 line(-114,y+29,2050,y+29,ICE,9);for(let j=-1;j<7;j++)line(j*437,y,j*461-109,y+487,N,5)
 for(let i=0;i<3;i++){let x=1707+51*i;box(x-64,928-24*i,315,36,i===0?Y:i===1?R:C,K,8,9)}
}
function monitor(x,y,s,on=1,words='ChatGPT',a=0){
 within(x,y,s,a);box(-57,124,114,201,STEEL,K,12);box(-194,291,388,48,N,K,10,14);box(-419,-261,838,501,STEEL,K,17,48);
 box(-411,-271,813,481,WASH,K,12,44);box(-375,-231,742,397,J,K,10,29);dot(341,184,10,L,K,4);
 if(on>0){alpha(on);if(words==='ChatGPT'){knot(0,-84,1.13,L);text(words,0,71,83,WHT,AR,629)}else if(words){label(words,0,-48,93,L,664);line(-187,59,197,59,JADE,11)}pop()}
 pop()
}
function keyBoard(x,y,s,a=0){within(x,y,s,a);poly([-418,98,-363,-83,367,-83,423,98],K,K,9);for(let j=0;j<4;j++)for(let i=0;i<13;i++){let f=i===12&&j>1;box(-338+i*53-5*j,-65+39*j,44+2*j,29,f?R:STEEL,J,4,5)}pop()}
function shield(x,y,s,duo=0,showH=1){
 within(x,y,s)
 path('M0 -121 C50 -89 114 -94 153 -89 L148 6 Q138 83 0 132 Q-138 83 -148 6 L-153 -89 Q-69 -85 0 -121Z',IND,K,9)
 path('M-137 -73 Q-37 -73 0 -103 Q57 -74 136 -73 L132 11 Q119 66 0 113 Q-123 68 -132 6Z',null,SKY,5)
 if(showH){within(-62*duo,0,1-.23*duo);circle(0,-11,62,PI,TAU,ICE,14);for(let i of [-1,1])box(i*60-11,-18,22,49,SKY,K,4,10);inkHeart(0,1,1.27);pop()}
 if(duo>0){within(62,-9,.313*duo);botHead('smile',0,0,false);pop()}
 pop()
}
function note(x,y,s,duo=0,a=0,clip=true,hidden=false){
 within(x,y,s,a);box(-212,-132,449,292,K,null,0,12);path('M-230 -147 H232 V84 L167 146 H-230Z',C,K,10)
 path('M168 145 L170 83 L229 84Z',Y,K,6)
 for(let i of [-1,1])for(let j of [-1,0,1])line(166*i,j*30,194*i,j*30,O,5)
 shield(0,0,.98,duo,!hidden)
 if(clip)pin(-167,-125,.78,-.15);pop()
}
function checkSeal(x,y,s,a=0){
 within(x,y,s,a);dot(0,0,112,C,G,13);dot(0,0,91,null,G,6);chain([-50,-4,-11,36,56,-45],G,27);pop()
}
function port(x,y,s,col=R){
 within(x,y,s);dot(0,0,150,K);dot(0,0,133,A,STEEL,8);dot(0,0,107,J,K,6)
 for(let j=0;j<12;j++){within(0,0,1,j*PI/6+T*.47);box(-8,-133,16,38,j%3?Y:C,K,3);pop()}
 dot(0,0,80,col,K,7);dot(0,0,43,J);dot(-17,-24,15,WHT);pop()
}
function metal(x,y,s,a,f=STEEL){
 within(x,y,s,a);box(-113,-89,226,190,f,K,13,35);box(-89,-68,181,136,A,K,8,25);for(let i of [-1,1]){line(i*57,-58,i*57,57,N,14);dot(i*83,62,8,C,K)}pop()
}
function claw(x,y,s,a=0,grip=0){
 within(x,y,s,a);box(-84,33,168,1461,N,K,16);for(let j=0;j<9;j++){let y=114+j*149;metal(0,y,.89,0)}
 for(let i of [-1,1]){within(i*65,0,i,i*(.31-grip*.71),1);path('M-46 23 L-39 -116 L4 -223 L-66 -315 L38 -273 L96 -207 L62 -69 L45 4Z',STEEL,K,12);path('M32 -242 L58 -207 L20 -66',null,P,11);dot(11,-103,21,D,K,7);pop()}
 box(-124,-7,248,81,STEEL,K,10,17);dot(0,6,68,K);dot(0,6,43,R);dot(-7,-8,20,Y);pop()
}
function eye(x,y,s,a=0,close=0){
 within(x,y,s,a,s*max(.03,1-close));path('M-192 0 Q-9 -179 192 0 Q7 167 -192 0Z',C,K,11);dot(0,0,79,R,K,7);oval(8*wave(),0,26,65,K);dot(-15,-26,14,C);pop()
}
function smilePlate(x,y,s,a=0){
 within(x,y,s,a);dot(6,13,239,K);dot(0,0,237,Y,K,12);circle(0,0,216,3.51,4.74,C,11)
 for(let i of [-1,1])oval(74*i,-49,23,54,K)
 path('M-142 17 C-84 170 87 168 143 16 M-153 24 L-127 7 M131 7 L157 24',null,K,17);pop()
}
function tentacles(x,y,s,tear=1){
 within(x,y,s)
 for(let i=0;i<18;i++){let a=i*PI/9+sin(T*.86)*.23,z=527*tear+hash(i)*409;within(0,0,1,a);let q=293*sin(T*2+i)
 tube([0,0,-142,-204,q,-251,q,-z,q,-z-94,q-122,-z-169,q-207,-z+33],i%2?B:A,93,K);eye(q,-z,.45,.9,RndBlink(i));pop()}
 oval(0,0,445,382,K)
 for(let i=0;i<26;i++){let a=i*2.4+T*.22,d=pow(i/26,.64)*431;eye(d*cos(a),d*sin(a)*.81,.33+.27*hash(i),sin(a)*.7,RndBlink(i))}
 pop()
}
function RndBlink(i){return pow(max(0,sin(T*3.7+i*9.66)),22)}
function skull(x,y,s,a=0){
 within(x,y,s,a);path('M-61 44 C-161 -23 -84 -109 0 -109 C107 -109 155 -8 65 44 L52 86 H-58Z',C,K,8)
 for(let i of [-1,1]){dot(43*i,-17,33,K);line(i*21,62,i*21,84,K,8)}poly([0,17,-12,33,12,33],K);line(0,61,0,85,K,7);pop()
}
function swirl(x,y,size,q,n=7,col=A,back=K){
 bg(back);within(x,y,size,q)
 for(let i=0;i<n;i++){let p=[];for(let k=0;k<132;k++){let d=k<66?k/65:(131-k)/65,a=i*TAU/n+d*4.5+(k<66?0:PI/n);p.push(d*cos(a),d*sin(a))}poly(p,col)}
 pop()
}
function flash(x,y,s){star(x,y,182*s,R,K,6,16,T,.65);star(x,y,134*s,Y,null,0,11,T);spark(x,y,96*s,C,T)}
function plinth(x,y,s,a=0){
 within(x,y,s,a);box(-232,-54,464,108,STEEL,K,10,19);box(-209,-28,418,55,N,K,5,8)
 for(let i=0;i<6;i++)poly([-192+i*64,19,-165+i*64,-19,-121+i*64,-19,-148+i*64,19],Y);pop()
}
function watch(v,size=1,a=0){
 within(960,536,size,a)
 box(-1559,-204,3100,410,SKY,K,18);box(-1306,82,2120,127,DEN);line(-1484,-159,1319,-159,ICE,24)
 box(-390,-272,780,547,IND,K,21,69);box(-373,-286,746,534,N,K,15,66)
 box(-308,-231,616,411,J,STEEL,6,33);box(391,-95,72,141,R,K,12,18)
 for(let i of [-1,1])for(let j of [-1,1])dot(i*336,j*188-24,11,Y,K,4)
 text('P(DOOM)',0,-151,68,C,AR,512)
 for(let i=0;i<14;i++)box(-255+i*37,116,27,31,i<v*.14?(i<6?L:i<10?Y:R):A)
 text(String(v).padStart(2,'0')+'%',0,-5,188,v<30?L:v<70?Y:R,IM,497)
 pop()
}
function risk(i){
 let vals=[2,24,56,89,99],q=go((u-.06)*1.45),v=Math.round(lerp(vals[i],vals[i+1],q))
 if(i===0)lab(1,false);else if(i===1||i===2)town(1,500*T);else bay(-200,-200,2400,1500,12)
 alpha(.62);bg(i>1?B:J);pop()
 let y=420*(1-go(u*2.32)),ang=-.34+.225*q-i*.037
 within(960,540+y,1+.14*i+.18*q,ang);c.translate(-960,-540)
 watch(v,1,0)
 if(i===3){for(let k=0;k<3;k++){
 let d=168*ramp(.32+k*.11,.67+k*.135);if(d>0)chain([1026,318,1020,318+d*.49,1088,318+d,964,318+1.6*d,1001,318+2.21*d],K,7)
 }}
 let gleam=-356+690*ramp(.33,.84)
 c.save();c.beginPath();c.roundRect(653,305,614,410,33);c.clip()
 poly([940+gleam,290,1000+gleam,290,802+gleam,754,746+gleam,754],'#aaddff23');pop()
 pop()
}
for(let i=0;i<4;i++)scenes['Risk'+(i+1)]=()=>risk(i)
function hands(phase=0,dist=0,reverse=false,turn=0){
let p=dist,x=960-p*.55,y=544+p*.28;within(960,540,1,turn);c.translate(-960,-540)
 if(phase<.35){
 palmShot(x-92,y+51,1.78,.91,reverse)
 palmShot(1920-x+76,1080-y-38,1.83,-2.14,!reverse)
 }else{
 let a=reverse?WHT:SKIN,b=reverse?SKIN:WHT,q=back((phase-.35)*1.54)
 within(960,540,1.18+.1*q,-.45);
 for(let i of [-1,1]){
 let mech=(i===1)!==reverse;within(0,0,i,0,1)
 box(117,-71,1449,142,mech?SEA:SKY,K,12,9);box(194,-52,1426,18,mech?L:ICE)
 box(112,-88,123,174,mech?WASH:N,K,11,17);line(189,-67,189,67,mech?G:SKY,13);pop()
 }
 path('M-119 -59 L-67 -60 Q2 -103 54 -52 L100 -5 L51 72 Q-4 103 -67 60 L-119 58Z',a,K,9)
 path('M129 -59 L73 -61 Q13 -102 -28 -43 L-78 17 Q-79 44 -51 69 Q13 103 73 55 L127 56Z',b,K,9)
 for(let j=0;j<3;j++){within(-52+j*31,55+8*sin(j),1,.34);box(-18,-18,35,59,a,K,6,17);pop()}
 path('M-121 -51 L-55 -67 L-8 -77 Q28 -85 38 -58 Q49 -37 17 -30 L-9 -21 Q-28 6 -59 4',a,K,7)
 within(56,-14-23*(1-q),1,-.2);path('M61 -30 Q-13 -86 -55 -35 L-105 4 Q-128 26 -102 40 Q-88 47 -67 34 L-17 6 Q18 27 43 13',b,K,8);pop()
 for(let j=0;j<3;j++){within(66-j*27,20+j*13,1,-.43);box(-13,-17,31,57,b,K,6,14);pop()}
 pop();glints(960,540,218,Y,7)
 }
 pop()
}
function closeup(who,expr,z=1,x=960,y=522,a=0,look=1){
 if(who==='h')kid(x,y,z,{pose:'idle',m:expr,tilt:a,look})
 else bot(x,y,z,{m:expr,look:-look,tilt:a})
}
