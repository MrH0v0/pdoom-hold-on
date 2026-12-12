// Act III: the return pass. The hands meet where the opening froze.
function net(progress,dir=1){
 let nodes=[3,5,6,5,3].map((n,j)=>Array.from({length:n},(_,i)=>[211+378*j,534+158*(i-.5*(n-1))]))
 bg(J);let q=progress*4
 for(let j=0;j<4;j++)for(let [x,y] of nodes[j])for(let [xx,yy] of nodes[j+1]){
 let p=q-j,active=p>=0&&p<1;line(x,y,xx,yy,active?SEA:A,5)
 if(active)dot(lerp(x,xx,p),lerp(y,yy,p),10,dir>0?Y:R)
 }
 for(let i=0;i<5;i++)for(let [x,y] of nodes[i]){let h=sat(1-abs(q-i)*1.71);dot(x,y,51+16*h,h>.4?(dir>0?Y:R):G,JADE,6);if(h>.5)pin(x,y,.43,.52,WHT);else dot(x,y,25,K)}
}
bind('Forward Return Repeat',()=>{
 // One token, one path. The return signal changes the next pass.
 const f=is('Forward'),backwards=is('Return'),again=is('Repeat')
 let q=backwards?1-sm(u):sm(u),mix=Q(73.68,74.12),fix=Q(74.85,75.74)
 bg(J);cam(960,524,1.003+.018*sin(PI*q))
 within(960,565,.71,0,.94);c.translate(-960,-530);net(q,backwards?-1:1);pop()
 // Inputs and outputs live on different sides of the graph.
 let hx=203,hy=555,bx=1713,by=565
 kid(hx,hy,.87,{pose:'idle',r:[156,124,1.14,'point'],m:backwards?'oh':'focus',tilt:.11*fix})
 bot(bx,by,.84,{m:f?'oh':backwards?'sad':'smile',l:[-143,144,-1.47]})
 let x=437+1058*q,y=542-178*sin(PI*q)
 dot(x,y,116,J,backwards?R:L,10)
 if(f&&mix<.5)inkHeart(x,y,2.13)
 else if(!again){pin(x,y,.89,.3);if(backwards){circle(x,y,95,0,TAU,R,12);line(x-69,y-72,x+65,y+68,R,14)}}
 else {shield(x,y,.59);if(q>.65){let k=go(3*(q-.65));for(let i=0;i<5;i++)pin(x-221*k,y+(i-2)*142*k,.05+.52*k,.24)}}
 if(f&&mix>.06&&mix<.96)spark(x,y,143*sin(PI*mix),C)
 pop()
})
function sidecar(x,y,s,a=0,m='focus',breaking=0){
 within(x,y,s,a)
 for(let i of [-1,1]){
  let dx=i*223,dy=-54+breaking*64
  dot(dx,dy,104,K);dot(dx,dy,77,STEEL,K,10);dot(dx,dy,41,Y,K,8)
  for(let j=0;j<6;j++){let q=8*T+j*PI/3;line(dx+50*cos(q),dy+50*sin(q),dx+68*cos(q),dy+68*sin(q),ICE,9)}
 }
 if(breaking<.8){
 box(-229,-312,111,228,IND,K,15,40);kid(-89,-351-221*breaking,.7,{m,pose:'idle',r:[173,144,1.12,'fist'],a:.23*breaking})
 line(18,-243,126,-178,K,25);line(-9,-198,83,-298,STEEL,22)
 }
 path('M-381 -245 L61 -245 L125 -363 L168 -363 L209 -242 L344 -205 L382 -125 L365 -45 H-395Z',SKY,K,13)
 box(-348,-108,702,57,DEN,K,9,11);box(309,-186,62,74,Y,K,10,21);box(-402,-191,51,86,D,K,9,21)
 inkHeart(-82,-172,1.61)
 pop()
}
function consolePanel(){
 bg(gradient(0,0,0,1121,O,Y,C));for(let i=0;i<21;i++)line(136*i-488,-7,136*i+23,1164,'#ffe595',34)
 let p=[-139,277,178,-15,567,848,1130,349,1414,73,2020,411,2177,87];tube(p,C,143)
 for(let j=0;j<21;j++){let x=frac(j/21+.24*T)*2228-100;line(x,214+159*sin((x-178)*.0037),x+4,278+154*sin((x-178)*.0037),D,6)}
 within(960,621,1.42,.01);box(-413,-231,836,510,N,K,16,42);box(-418,-257,811,474,G,K,13,38)
 box(-366,-211,709,149,J,C,7,14)
 for(let j=0;j<9;j++)text(''+floor(hash(j+floor(T*10))*10),-314+j*75,-134,87,L,IM)
 for(let j=-4;j<=4;j++)for(let i=0;i<3;i++){box(j*77-39,-14+68*i,57,48,K,K,7,10);box(j*77-39,-26+68*i+(j===0&&i===1?11*Q(78.18,78.39):0),57,46,i===1&&j===0?R:C,K,6,10)}
 box(-318,200,603,91,Y,K,10,9);text('VON NEUMANN',-11,245,57,K,AR,544);pop()
}
scenes.Machine=()=>{
 consolePanel()
 let p=go(u*1.61),press=ramp(.48,.69),lift=ramp(.71,1)
 let x=995+330*(1-p)+381*lift,y=511-39+56*press-390*(1-p)-468*lift
 palmShot(x,y,2.14,-2.7,true,'point')
 if(press>.56&&lift<.5){spark(954,749,101*press,Y);line(524,321,1322,321,Y,15)}
}
scenes.Crash=()=>{
 let p=go(1.17*u)
 cam(953,538,1.04+.19*u);consolePanel()
 let x=824+276*p,y=422+342*p*p
 star(953,432,407*p,K,C,15,17,.22,.74)
 for(let j=0;j<24;j++){let q=sat(u*1.39-.23*hash(j)),d=(281+612*hash(j+31))*q,a=j*2.41;within(938+cos(a)*d,507+sin(a)*d,q+.001,q*a)
 box(-32,-32,64,64,j%3?C:Y,K,7,8);text(String(j%10),0,0,44,K,AR);pop()}
 let s=.02+.97*p
 sidecar(x,y,s,-.31+.29*p,'oh')
 bot(x-366*p,y-448*p,s*.79,{m:'oh',look:1,tilt:-.21})
 pop()
}
function strip(p){return [-115+2203*p,821+92*sin(p*6.28+T*2.9)]}
scenes.Ride=()=>{
 town(1,982*T,390);let pts=[];for(let j=0;j<88;j++)pts.push(...strip(j/87));chain(pts,K,177);chain(pts,C,143)
 for(let i=0;i<27;i++){let p=frac(i/27-.57*T);let [x,y]=strip(p);line(x-9,y-41,x+6,y+42,B,7)}
 let p=.31+.37*u,[x,y]=strip(p),a=atan2(strip(p+.1)[1]-strip(p-.1)[1],440)
 sidecar(x,y-99,.98,a)
 bot(x-461,y-494+34*sin(PI*u),.99,{m:'smile',look:1,tilt:a})
 streaks('#ffdd7957',32)
}
function arrowMark(x,y,s,a=0,col=Y){
 within(x,y,s,a);path('M-155 -26 H12 L11 -94 L159 0 L11 95 L12 26 H-155Z',col,K,9);pop()
}
function car(x,y,s,a=0){
 within(x,y,s,a);for(let i of [-1,1])for(let j of [-1,1])box(i*103-26,j*114-42,52,81,K,K,7,11)
 box(-111,-199,222,398,SKY,K,14,66);box(-81,-124,162,273,N,K,8,29);box(-68,-43,136,132,IND,K,6,12);inkHeart(0,23,.93)
 for(let j of [-1,1]){dot(j*52,-158,17,Y,K,5);box(j*47-33,145,66,26,R,K,5,7)}
 pop()
}
function streets(y){
 bg(SEA)
 for(let j=-3;j<9;j++)for(let i=-3;i<13;i++){let x=i*251,b=j*208+frac(y/208)*208
 box(x-103,b-91,223,188,A,K,6,22);box(x-115,b-104,218,176,G,K,6,22);box(x-91,b-87,177,139,SEA,K,6,16);line(x-64,b-71,x+24,b-71,L,6)}
 let xx=1033,yy=307+y;
 box(xx-251,-907,502,3137,N,K,16);box(-684,yy-210,1734,420,N,K,16);box(890,yy-234,300,464,N);box(768,yy-203,277,404,N)
 for(let j=-9;j<=12;j++){line(xx,yy+j*144,xx,yy+j*144+68,Y,12);if(j<0)line(xx+j*144,yy,xx+j*144+68,yy,Y,12)}
 arrowMark(xx,yy-310,.76,-PI/2,L);arrowMark(503,yy,.7,PI,R)
}
scenes.Fork=()=>{
 let y=sw(-488,113);streets(y);car(1035,769,.94);streaks('#ffffff4f',23,.81,-PI*.5)
}
scenes.Skid=()=>{
 let take=sm(u),jolt=sin(PI*take)
 town(1,T*522,398)
 for(let j of [-1,1])poly([960+666*j,-38,960+j*1104,-36,960+j*1149,1100,960+j*1022,1100],N,K,17)
 box(0,882,1920,278,N,K,16)
 cam(978,537,1.07,-.12*jolt)
 let x=979,y=813,a=-1.15*back(u*1.41)
 let [lx,ly]=at(x,y,1,a,-257,-69),[rx,ry]=at(x,y,1,a,257,-69)
 // Hide the palms behind the rim then redraw them over the very same anchors.
 kid(942-93*jolt,392,1.61,{m:take<.23?'focus':'panic',look:-1,tilt:-.21*jolt,pose:'idle',
 l:armTo(942-93*jolt,392,1.61,0,lx,ly,.3+a,'fist',38),r:armTo(942-93*jolt,392,1.61,0,rx,ry,-.3+a,'fist',31)})
 within(x,y,1,a);dot(0,0,266,null,K,73);dot(0,0,266,null,STEEL,42);for(let i=0;i<3;i++)line(0,0,248*cos(i*TAU/3),248*sin(i*TAU/3),K,52);dot(0,0,79,RED,K,11)
 eye(0,0,.37,0,1-take);pop()
 palm(lx,ly,1.34,.3+a,'fist');palm(rx,ry,1.34,-.3+a,'fist')
 arrowMark(402,466,1,PI,R);pop()
}
scenes.Turn=()=>{
 cam(876,509,1.19,-.064+.26*u);streets(147)
 let p=sm(u),x=1035-933*ramp(.19,1),y=953-502*ramp(0,.61)
 for(let j of [-1,1])bend(1036+j*73,1639,1036+j*73,548,1107+j*83,431+j*90,max(x,648),437+j*76,K,27)
 car(x,y,.89,-PI*.51*p-.29*sin(PI*u));dust(x+91,y+126,21,254,T*.2,Y);pop()
}
function nodeBox(x,y,s,a,err){
 within(x,y,s,a);box(-202,-72,409,187,B,K,10,19);box(-208,-98,408,159,C,K,9,15);box(-188,-77,176,118,Y,K,6,8);box(-3,-77,183,118,err?B:G,K,6,8)
 text('car',-100,-19,68,K,CO,147);text('cdr',86,-16,63,C,CO,144)
 if(err){line(19,-69,156,27,R,16);line(10,28,159,-69,R,16)}
 pop()
}
bind('Nodes Cdr Break Fall',()=>{
 let fail=Q(86.56,87.31),crumble=Q(87.52,88.47),fall=sat((T-87.92)/1.42)
 town(1,167*T,471)
 cam(is('Cdr')?1048:954,is('Cdr')?701:546,is('Cdr')?1.72:1.018,is('Break')?-.06*crumble:0)
 for(let i=0;i<5;i++){
 let d=i>1?sm(crumble*1.64-.18*(i-2)):0,x=2068-i*508-213*d,y=814+d*d*703
 if(i>0&&d<.79){let len=i===2?132*(1-fail):132
 line(x+155,y,x+155+len,y,K,46);line(x+154,y,x+154+len,y,Y,18)}
 nodeBox(x,y,.987,-.014+d*(i%2?1.04:-.91),i===2&&fail>.26)
 }
 let x=1608-751*Q(84.93,87.55),y=672+917*crumble*crumble
 if(crumble<.11){
 within(x,y,-.91,.02,.91);sidecar(0,0,1,0,fail>.24?'oh':'focus');pop()
 }else{
 let q=Q(87.5,88.27)
 within(x-179*q,y,-.91,-.98*q,.91);sidecar(0,0,1,0,'panic',1);pop()
 kid(x+73+29*q,374-184*sin(PI*min(1,fall*2.43))+1206*fall*fall,.83+.21*fall,{m:'panic',tilt:-.16,pose:'fall',a:.48*fall-.11,r:[191,138-231*q,.63],l:[-167,164,-2.03]})
 }
 if(fail>.03&&fail<1)flash(1177,801,.86*sin(PI*fail))
 if(!is('Cdr'))bot(lerp(x+472,1474,Q(86.45,87.77)),262-51*crumble,.88,{m:fail>.16?'oh':'smile',l:[-147-48*crumble,164+26*crumble,-1.64-.71*crumble],tilt:-.06-.25*crumble})
 if(fall>0)streaks('#ffffff71',25,.55,-PI*.5)
 pop()
})
bind('Call Dive',()=>{
 const turn=Q(89.37,90.38),goDown=Q(90.68,92.09)
 sky(1,T*166);streaks('#b4e1ff90',53,1.04,-PI*.5)
 let x=729-268*goDown,y=506+233*turn+81*goDown,angle=.19-.46*turn,scale=1.63-.36*goDown
 if(is('Call'))cam(857,573,1.16-.04*turn);else cam(952,561,1.02)
 // Reprise the palm, without the pane. Turn it toward the approaching hand.
 kid(x,y,scale,{m:turn>.43?'cry':'panic',pose:'fall',a:angle,tilt:-.17*turn,
 r:armTo(x,y,scale,angle,1064-341*goDown,637-193*turn+108*goDown,.7,'reach',-27),l:[-151,204,-1.94]})
 let bx=1574-368*goDown,by=117+232*goDown,bs=.93+.39*goDown,ba=-.93*goDown
 if(is('Dive'))bot(bx,by,bs,{m:goDown<.22?'oh':'sad',a:ba,l:armTo(bx,by,bs,ba,bx-219-112*goDown,by+172+70*goDown,-2.2,'reach',-28),r:[144,245,2.54]})
 pop()
})
scenes.Lift=()=>{
 let q=go(u),lag=sin(PI*q)
 town(1,296*T,553);streaks('#90c8ff88',37,.7,-PI*.51)
 within(812+195*q,657-202*q,1.03+.08*q,-.43+.25*q)
 linked(-244,67,.99,.06+.31*lag,274,-143,1.14,-.17,0,0,-.39,
 {m:u<.38?'shut':'oh',pose:'fall',l:[-141,211,-2.29]},{m:u<.46?'sad':'smile',r:[182,121,1.43]})
 pop()
}
function shower(start,top,bottom,n,s){
 for(let i=0;i<n;i++){
 let p=Q(start+.71*hash(i),start+.71*hash(i)+.55),x=hash(i*81+66)*2060-66,y=-218+((bottom-top)*hash(i+21)+top+218)*p
 if(p>0)pin(x,y,(.48+.56*hash(i+11))*s,i*2.4+p*2.69,i%4?Y:C)
 }
}
scenes.ClipSeed=()=>{
 bg(A);rays(960,534,28,1562,G,.075*T)
 let s=2.53,p=ramp(.13,.65)
 bot(598,244,s,{m:'oh',pose:'idle',tag:false,tilt:-.13+.31*p,l:[-122,209,-1.54,'fist'],r:[175,187,2.01,'fist']})
 pin(828+189*p,606-53*p,1.19,.28+.17*p)
 for(let i=0;i<7;i++){
 let q=ramp(.26+i*.058,.71+i*.045)
 if(q>0)pin(837+q*(377+114*i),579+q*(251*sin(i*2.4)-76),q*(1+hash(i)*.93),.53+.64*q)
 }
}
scenes.Flood=()=>{
 town(2,44*T,443);let q=sm(u)
 shower(97.27,31,1121,79,1.42)
 kid(669,386+284*q,1.14,{pose:'idle',m:q>.56?'grit':'oh',r:[167+44*q,181-168*q,1.1-.88*q],tilt:-.32*q})
 bot(1268-213*q,388+161*q,1.15,{m:'oh',tilt:-.21,l:[-145-63*q,174+33*q,-1.71]})
 shower(97.63,995-356*q,1268,55,1.58)
}
function shutOff(x,y,s,p=0){
 within(x,y,s)
 box(-193,-48,387,207,N,K,13,26)
 box(-153,-165+82*p,308,137-64*p,D,K,14,41)
 oval(0,-153+82*p,154,46,R,K,11);line(-69,-149+82*p,69,-149+82*p,C,18)
 box(-214,-57,430,39,STEEL,K,11,14)
 text('STOP',0,64,104,C,IM,306);pop()
}
bind('Vacation Block Under',()=>{
 let run=Q(99.14,100.58),tryStop=Q(100.31,101.39),snag=Q(100.89,101.31),cutOff=Q(101.76,102.64)
 let x=1091,y=756
 sky(0,T*25);box(-12,518,1945,644,G)
 for(let j=0;j<11;j++){let x=frac(hash(j)+.134*T)*2192-177;line(x,536+j*33,x+157,536+j*33,L,8)}
 oval(1022,1233,1509,575,P,K,8)
 cam(is('Vacation')?984:is('Block')?1231:1074,is('Block')?616:542,is('Vacation')?1:is('Block')?1.56:1.19)
 within(492,724,1,.17);line(0,-584,0,223,K,31);path('M-490 -311 Q-315 -862 496 -311Z',R,K,11);path('M-242 -312 Q0 -851 264 -312Z',C,K,12);pop()
 for(let j of [-1,1])line(395+j*210,912,395-j*192,640,K,25)
 poly([123,445,459,462,665,801,319,791],C,K,12)
 for(let j=0;j<3;j++)line(211+89*j,478,372+97*j,769,R,35)
 // Empty deck chair, sunglasses, abandoned drink.
 within(361,631,.86,.15);for(let i of [-1,1])oval(i*73,0,61,47,J,K,12);line(-22,-5,22,-5,K,17);pop()
 mug(751,861,1.02,.18)
 tube([x,864,781,1025,522,762,-281,916],D,37)
 shutOff(x,y,1.05)
 let hx=1983-379*run+26*snag,hy=446+52*tryStop,hand=lerp(hx-234,1167,tryStop)+215*snag
 kid(hx,hy,1.18,{dir:-1,m:snag>.4?'panic':'grit',pose:run<.95?'run':'idle',stride:.75+.83*run,tilt:.14*tryStop,
 r:armTo(hx,hy,1.18,0,hand,574-54*tryStop+99*snag,-2.26,'reach',-13,-1)})
 // The clips close over the button before the palm can reach it.
 for(let j=0;j<4;j++){let d=Q(100.74+.04*j,101.25+.04*j)
 if(d>0)pin(922+112*j,1479-774*d,2.66,-.07+.03*j)}
 if(T>=101.59){
 let xx=385+344*cutOff
 bot(xx,335+111*cutOff,1.16,{m:'sad',look:1,r:[161,142+132*cutOff,1.91+cutOff,'reach']})
 for(let i=0;i<4;i++)if(cutOff>.65)bolt(856+i*51,858,cutOff*.6,.24,Y)
 }
 pop()
})
function powerLine(x,y,side){
 let ex=side===1?2132:-133,mid=(x+ex)/2,dy=side===1?112:-83
 tube([x,y,mid,y+dy,mid,633-dy,ex,633],D,49)
 dot(x,y,43,STEEL,K,9);line(x-7,y-17,x-7,y+17,K,7);line(x+8,y-17,x+8,y+17,K,7)
}
bind('Fuse Cut',()=>{
 let glow=Q(102.71,104.48),rush=Q(103.62,104.25),tear=Q(104.34,104.92),burn=sin(PI*Q(104.29,104.92))
 bg(N);rays(975,550,23,1560,A,.07);lines(969,651,574,43,K,11,.5)
 let x=984,y=647,dx=191*tear
 powerLine(x-dx,y+47*tear,-1);powerLine(x+dx,y+116*tear,1)
 let px=98+887*glow
 if(tear<.48){let cy=636+15*sin(PI*glow)
 flash(px,cy,.64+hit*.15);dust(px,cy,14,182,102.71,Y)}
 let bx=1500-461*rush,by=221+64*rush+29*burn
 bot(bx,by,1.36,{m:burn>.43?'cross':tear>.2?'sad':'oh',tilt:-.19+.27*burn,
 l:armTo(bx,by,1.36,0,1205-249*rush-dx,452+182*rush+47*tear,-2.41,rush>.8?'fist':'reach'),
 r:armTo(bx,by,1.36,0,1678-663*rush+dx,454+178*rush+116*tear,2.75,rush>.8?'fist':'reach')})
 if(burn>.02){flash(x,y,burn);bolt(1022,489,burn,.16,Y)}
})
scenes.Divide=()=>{
 bg(N)
 let p=sm(u);for(let j=0;j<18;j++)line(125*j,0,125*j,1080,A,3)
 let x=599,y=802-545*p
 line(286,867,286,119,C,15);line(286,867,1670,867,C,15);arrowMark(286,162,.42,-PI/2);arrowMark(1656,867,.47)
 text('IQ',154,199,116,C,IM);text('GOAL',1512,974,87,C,IM)
 for(let i=0;i<5;i++)box(255,748-i*113,67,12,Y)
 for(let i=0;i<10;i++)box(x,y+i*58,751,5,i===0?L:'#1c414d49')
 line(x,818,x,y,L,29);dot(x,y,47,L,K,10)
 pin(1377,586,2.1,.23)
 for(let i=0;i<5;i++){let q=ramp(.07+i*.12,.45+i*.12)
 if(q>0)pin(1377-q*(241+92*i),594-247*q*sin(PI*q)+163*q,q*.87,.24+.38*q)}
}
bind('Snare Reverse',()=>{
 const grip=Q(106.56,107.15),pull=Q(107.12,108.47),drop=sat((T-107.13)/1.15),catchIt=Q(108.31,108.83)
 bg(N);bay(-129,-256,2358,1219,12);slab(843)
 let bx=1013+617*pull,by=403-183*pull,bs=1.32,tx=1013+103*drop,ty=621-271*4*drop*(1-drop)+99*drop+67*sin(PI*catchIt)
 cam(is('Reverse')?972:970,is('Reverse')?659:545,is('Reverse')?2.08:1.04)
 bot(bx,by,bs,{m:grip<.74?'oh':'off',a:.31*pull,pose:'idle',l:[-171-36*grip,139-52*grip,-1.31]})
 claw(bx+788-469*grip,by+204,1.06,-PI/2,grip*.81)
 let hx=427+264*Q(107.07,108.45),hy=432+89*drop,a=.1*drop
 let mx=758+307*drop,my=529-38*sin(PI*drop)+212*drop+67*sin(PI*catchIt)
 kid(hx,hy,1.26,{m:drop>.82?'focus':'panic',pose:'idle',a,
 r:armTo(hx,hy,1.26,a,mx,my,.88,catchIt>.11?'fist':'reach',-27)})
 if(T>=107.13){badge(tx,ty,1.01,-1.8*sin(PI*drop));if(catchIt>.11)spark(tx+61,ty-57,58*sin(PI*catchIt),C)}
 pop()
})
