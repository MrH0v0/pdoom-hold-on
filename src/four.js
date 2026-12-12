// The one unit on the line which breaks synchrony.
function factory(p=0){
 bg(N)
 for(let j=0;j<4;j++){
 let s=.56+j*.078,y=105+j*258
 for(let i=-6;i<=6;i++){
 let x=982+(i+(j%2)*.39)*s*393-p
 if(x<-188||x>2110)continue
 let marked=j===2&&i===0,ack=Q(113.41,113.99),blink=sin(PI*Q(113.66,114.29))
 line(x,y-211,x,y,K,17*s);metal(x,y+109*s,s,0,N)
 let m=marked?(T<112.46?'off':T<113.65?'sad':blink>.35?'wink':'smile'):sin(T*6.91)>.19?'happy':'off'
 within(x,y,s,marked?-.14*ack:.042*sin(T*6.91))
 botHead(m,marked?-.87:0,0,marked)
 pop()
 }
 box(-34,y+161*s,2012,39,A,K,9)
 for(let k=-1;k<14;k++){let x=k*177-44-p%177;line(x,y+161*s+16,x+51,y+161*s+16,k%3?STEEL:L,7)}
 }
}
function badge(x,y,s,a=0){
 within(x,y,s,a);dot(0,0,77,JADE,K,9);dot(0,0,69,null,L,4);knot(0,0,.78);pop()
}
bind('Line Search Match Disobey',()=>{
 let travel=Q(109.33,111.98),find=Q(112.06,113.43),ack=Q(113.56,114.43)
 let offset=-851*(1-travel)
 cam(is('Line')?962:989,is('Line')?571:619,is('Line')?1.49-.44*u:is('Search')?1.03:1.36+1.94*find,-.09*(1-travel))
 factory(offset)
 if(is('Search')){
 let x=403+107*u,y=699
 kid(x,y,1.93,{back:true,pose:'idle',r:[165,-11,.51,'fist'],tilt:-.05+.24*u})
 badge(x+343,y-42,1.11)
 }
 if(is('Match')||is('Disobey')){
 const flash=sin(PI*Q(112.56,113.46))
 if(flash>.01)spark(890,564,34*flash,Y)
 if(ack>0)spark(1047,543,26*sin(PI*ack),L)
 }
 pop()
})
function reader(x,y,s,on){
 within(x,y,s);box(-140,-163,280,371,STEEL,K,18,33);box(-125,-147,250,333,N,K,11,27)
 dot(0,-12,109,J,on?L:R,11);dot(0,-12,81,A,K,12);knot(0,-12,.78,WASH)
 for(let i=-1;i<=1;i++)box(-22+65*i,132,44,19,on?L:R,K,4,6)
 pop()
}
function gate(x,open){
 box(x-126,-85,260,1245,A,K,16,17);for(let i=0;i<6;i++)box(x-91,89+i*181,175,95,K,STEEL,7,16)
 let y=-974*open
 within(x+116,y)
 for(let i=0;i<9;i++){let k=i*112;box(k,-112,105,1000,STEEL,K,11,6);line(k+22,-94,k+22,865,WASH,6)}
 for(let k of [175,819]){box(-21,k,1055,99,K,K,9);for(let m=0;m<11;m++)line(31+m*95,k+24,85+m*95,k+74,Y,26)}
 pop()
}
bind('RunBack Press Fence',()=>{
 let run=Q(114.54,115.48),press=Q(115.54,116.32),wait=Q(116.56,117.03),open=Q(116.7,117.85),through=Q(117.77,118.89)
 let x=278+511*run+1067*through,y=460
 cam(is('Press')?1084:958,is('Press')?575:541,is('Press')?1.78+.16*press:1.01)
 factory(45-62*(T-114.54));slab(827)
 if(through<.1){
  gate(1114,open);reader(1114,597,.96,press>.82)
 }
 if(is('RunBack')||through>.1){
 let stride=(x-268)/464
 groundRun(x,918,1.03,stride,{m:'focus',r:[177,109,1.14,'fist']});badge(x+212,553-15*sin(PI*frac(2*stride))**2,.73)
 }else{
  let tx=1001+113*press-121*wait,ty=564+22*press+25*wait
  kid(x,y,1.01,{pose:'idle',m:open>.1?'smile':'focus',tilt:-.17*open,r:armTo(x,y,1.01,0,tx-54,ty+14,1.29)})
  badge(tx,ty,.84,.17*(press-wait))
  if(press>.88&&wait<.78)spark(tx+71,ty-51,58*sin(PI*Q(116.11,116.87)),Y)
 }
 if(through>=.1){gate(1114,open);reader(1114,597,.96,true)}
 pop()
})
scenes.Racks=()=>{
 bg(J)
 let d=go(u)
 for(let i=0;i<9;i++){let z=1.03/(i+1.14-frac(3.04*T))
 line(960-961*z,552+557*z,960+961*z,552+557*z,IND,12*z)}
 for(let i of [-1,1]){line(960,530,960+631*i,1121,G,11);line(960,530,960+357*i,1112,A,9)}
 for(let j=13;j>=1;j--){let z=1.05/(j-frac(T*3.04)+.17)
 for(let i of [-1,1]){
 let x=960+790*z*i
 box(x-311*z,540-1200*z,622*z,2400*z,A,K,9*z)
 for(let k=-4;k<=4;k++){let y=540+k*z*221;box(x-279*z,y-102*z,558*z,204*z,N,STEEL,5*z)
 for(let m of [-1,0,1]){let b=x+m*176*z;dot(b,y,76*z,J,G,6*z)
 for(let e=0;e<4;e++){let a=e*PI/2+T*9;oval(b+34*z*cos(a),y+34*z*sin(a),26*z,13*z,((j+k)%5)?L:Y,null,0,a+.4)}}}
 }}
 groundRun(957,1083-389*d,1.21-.81*d,3.37*u,{back:true,r:[146,164,1.59,'fist']})
 text('100,000 GPU',961,128,103,Y,IM,867,K,15)
}
function reward(x,y,s,n){
 within(x,y,s);box(-411,-151,844,321,K,K,9,47);box(-426,-167,838,308,C,K,11,47)
 text('RLHF',0,-89,71,K,AR,295)
 for(let j=0;j<5;j++)star((j-2)*151,39,66,j<n?Y:STEEL,K,8)
 pop()
}
bind('Likes Steal',()=>{
 let steal=Q(121.93,122.89),tap=Q(123,123.3)
 let n=min(5,floor(5.64*Q(120.66,122.03)))
 let p=Q(120.68,122.03),ix=813+151*min(4,p*5)
 bay(-227,-45,2492,1231,13)
 box(881,30,498,1100,K,N,22,41);for(let j=0;j<5;j++)box(905+95*j,52,63,1025,A)
 let x=1115,y=603
 reward(x,y,1,tap>.73?1:n)
 let h=418+111*steal,hy=425+21*steal
 // The system awards itself five stars. H enters one as soon as the claw lifts.
 let sx=ix-51+373*steal,sy=844+19*cos(10*PI*p)-89*steal
 claw(sx,sy,.61,.08+1.18*steal,.79)
 kid(h,hy,1.32,{pose:'idle',m:steal>.2?'focus':'grit',r:armTo(h,hy,1.32,0,677+50*steal,754-58*steal,1.45,tap>.07?'point':'fist')})
 if(tap>.1)spark(816,638,66*sin(PI*tap),C)
 within(1105,220,1.04);botHead(steal>.67?'oh':'happy',-.44,0,false);pop()

})
scenes.Snap=()=>{
 // The same wrist insert breaks into candidate paths.
 bg(J);let p=ramp(.05,.86)
 within(960,540,1.53+3.04*p,-.26+.26*p);c.translate(-960,-540);watch(99,1)
 for(let j=0;j<3;j++){let d=168;chain([1026,318,1020,318+d*.49,1088,318+d,964,318+1.6*d,1001,318+2.21*d],K,7)}
 for(let j=-4;j<=4;j++){
 let x=963+377*p,y=536+57*j*p
 chain([959,513,882+78*(1-p),516+12*j,711+54*p,549+j*57*p],j%2?A:JADE,5*p)
 bend(959,513,1020,524,1054,y,x,y,abs(j)===2?Y:JADE,6*p)
 }
 pop();alpha(p);bg(J);pop()
 let move=Q(125.03,125.91)
 if(move>0){
  let x=949-1012*move
  alpha(move)
  for(let j=-4;j<=4;j++){
   let y=540+j*124
   bend(x,531,lerp(989,466,move),524,lerp(1477,881,move),y,2051,y,j===2?Y:A,10)
   for(let k=0;k<10;k++){let v=frac(.4*T+k/11),sx=lerp(x,2015,v)
    dot(sx,lerp(531,y,sm(v*1.65)),6,j===2?Y:G)}
  }
  pop()
 }
}
function future(solo,x,y,s,selected=false){
 within(x,y,s)
 oval(0,130,316,71,selected?SEA:N,selected?L:STEEL,9)
 if(solo)kid(0,-149,.58,{pose:'idle',m:'sad',tilt:.19})
 else linked(-137,-155,.62,0,147,-95,.59,0,10,-79,-.17,{m:'smile'},{m:'happy',empty:false})
 pop()
}
bind('Branch Choose',()=>{
 let p=Q(125.91,126.92),q=Q(127.13,127.99)
 bg(J);glitter(76,SKY,77,.45,.044)
 for(let i=-4;i<=4;i++){let y=540+124*i
 bend(-63,531,466,524,881,y,2051,y,i===2?Y:A,11)
 for(let k=0;k<11;k++){let x=frac(.4*T+k/11)*2114-91;dot(x,lerp(529,y,ramp(0,1388,x)),7,i===2?Y:G)}
 }
 text('LOOM',959,93,75,C,AR,389)
 alpha(1-q);future(true,1200+77*p,282,.09+.79*p);pop()
 future(false,1198-173*q,747-196*q,.22+.71*p+.63*q,true)
 let x=291+198*p-198*q,y=771+46*q
 kid(x,y,1.74,{back:true,pose:'idle',r:[159+63*p,101-144*p,1.5,'point'],tilt:.16*p})
 if(q>.09)glints(1026,532,322,L,9)
})
scenes.Word=()=>{
 bg(SEA);rays(934,525,29,1597,A,.12*T)
 let p=ramp(.17,.73),x=1468-501*p,y=315+247*p
 note(968,560,2.48,0,-.084,true,true)
 let a=-.084
 within(x,y,2.43,a)
 circle(0,-11,62,PI,TAU,ICE,14);for(let i of [-1,1])box(i*60-11,-18,22,49,SKY,K,4,10);inkHeart(0,1,1.27)
 pop()
 if(p>.88)spark(1103,448,83*sin(PI*ramp(.59,.98)),C)
}
scenes.Loop=()=>{
 bg(K)
 let a=u*2.22
 for(let j=0;j<6;j++){let z=3.6*3.06**(frac(a)-j)
 within(961,540,z);monitor(0,0,1,1,'');bot(-231,-43,.52,{pose:'idle',look:1,m:'sad',patch:true});note(202,-48,.54,0,-.07)
 pop()}
}
scenes.Rip=()=>{
 bg(D);rays(960,534,31,1681,B,-T*.19)
 let p=ramp(.22,.9),take=ramp(0,.23)
 note(1088+142*p,668+911*p,2.61,0,.13+.44*p,false)
 let [ax,ay]=at(1088,668,2.61,.13,-167,-125)
 let x=ax-230*p,y=ay-176*p
 pin(x,y,2.04,-.02-.42*p)
 palmShot(x-103-349*(1-take),y+29,1.72,1.27,false,'fist')
 if(p>.16){dust(x,y,33,442,130.81,Y);spark(x+93,y+26,91*sin(p*PI),C)}
}
scenes.White=()=>{
 let p=sm(u);bg(A);lines(960,548,461,57,N)
 for(let j=0;j<5;j++){let a=j*TAU/5-.37,d=417+841*p;claw(960+d*cos(a),457+d*sin(a),.86,a-PI/2,1-p)}
 bot(960,406+357*p*p,1.19,{m:'off',a:-.21*p,l:[-116,242,-2.98,'fist'],r:[103,258,2.99,'fist']})
 alpha(.85*ramp(.62,1));bg(C);pop()
}
bind('Lost Leap',()=>{
 let step=Q(133.64,134.75),jump=sat((T-134.77)/1.38),fall=Q(133.38,136.14),tuck=sin(PI*jump)
 // Establish H on the right ledge. The next close-up reverses the first rescue.
 town(0,65*T,622+116*fall)
 cam(is('Lost')?977:954,is('Lost')?534:518,is('Lost')?1:1.12)
 let foot=782-421*jump,edge=1294+184*jump
 box(edge,foot,1196,661,N,K,17);plinth(edge+366,foot+4,1.61)
 let x=1657-286*step-198*jump-55*tuck,y=foot-467+299*jump-21*tuck+135*jump*jump,s=1.02,a=-.033*step-1.1*jump
 if(jump===0)floorShadow(x,foot-75,.89)
 let bx=847-311*fall,by=226+683*fall-104*jump
 bot(bx,by,1.12,{m:'off',a:-.31*fall,l:[-143,201,-2.52,'fist'],r:[135+73*step,197-279*step,.41,'reach']})
 kid(x,y,s,{m:jump<.11?'panic':'grit',pose:'idle',a,dir:-1,tilt:-.13,
 r:armTo(x,y,s,a,x-224-63*jump,y+148+62*jump,-1.98,'reach',-31,-1),
 l:[-127,192-48*jump,-2.03,'fist'],
 feet:[[-87+92*sin(PI*step),362-36*tuck-51*sin(PI*step),.23*jump,12],[67-52*sin(PI*step),363-91*tuck,-.61*jump,116]]})
 let [px,py]=at(x,y,s,a,120,182-48*jump)
 badge(px+24,py,.72)
 if(jump>.06)streaks('#fff5d783',32,.72,-1.46)
 pop()
})
scenes.Eye=()=>{
 // H uses the free hand to put the badge back in the socket.
 let p=Q(138.63,139.17),lift=Q(139.19,139.65),withdraw=Q(139.15,139.67)
 sky(0,T*85);let reveal=Q(139.22,139.73)
 cam(849+186*reveal,676-171*reveal,2.69-1.6*reveal)
 let bx=772,by=436-51*lift,s=1.56,meet=448+109*lift
 bot(bx,by,s,{m:p<.98?'off':lift<.92?'oh':'happy',look:1,tilt:.08*lift,r:armTo(bx,by,s,0,1046,meet,.84,'fist',-27)})
 let hx=1374,hy=357+75*lift
 kid(hx,hy,1.54,{dir:-1,pose:'idle',m:lift<.59?'focus':'smile',tilt:.13-.29*lift,
 r:armTo(hx,hy,1.54,0,1102,meet,-1.74,'fist',-23,-1),hideLeft:true})
 clasp(1071,meet,1.67,-.27)
 let x=1128-356*p,y=797-(797-by-165*s)*p
 let hand=x+101+683*withdraw,wy=y+25+196*withdraw
 cord(hx+123,hy+251,1401+203*withdraw,897,hand+31,wy,SKY,89,K,15)
 palm(hand,wy,1.41,-1.27,'fist')
 if(T<139.17)badge(x,y,1.08-.11*p)
 if(lift>.03)glints(bx,by+164*s,108,L,6)
 pop()
}
scenes.Screen=()=>{
 lab(0);let q=go(u)
 cam(966,521,2.9-1.76*q,.035-.071*q);monitor(969,512,1.32,1,'')
 box(538,228,861,478,A,K,9,30)
 bot(816,394,.67,{m:'happy',look:1,r:[196,88,1.12,'fist']})
 kid(1107,385,.58,{m:'smile',dir:-1,pose:'idle',r:[227,116,1.33,'fist']})
 clasp(961,454,.74,-.12)
 box(557,581,819,117,J);text('SIMULATION  /  001',960,640,58,L,AR,653)
 pop()
}
scenes.RepeatLab=()=>{
 let p=ramp(.09,.77)
 cam(961,561,1+.08*p)
 lab(0,false)
 kid(486,479,1.37,{m:p>.92?'smile':'oh',pose:'idle',tilt:.19*p,r:[158+86*p,234-39*p,2.46-.72*p,'fist']})
 bot(1367,461+21*p,1.32,{m:'sad',pose:'idle',patch:true,tilt:-.21*p})
 bench(808);note(991,902,.88,0,-.15)
 pop()
}
scenes.Rewrite=()=>{
 bg(STEEL);bench(111)
 let q=ramp(.09,.66),r=ramp(.67,.97)
 note(958,551,2.52,ramp(.56,.68),-.064,true)
 let x=1371-203*q+657*r,y=68+417*q-572*r
 // Peel and place a second portrait under the shield.
 palmShot(x,y,1.74,-2.43,false,'fist')
 if(q<.94){
 within(x-53,y+49,.79,-.12)
 botHead('smile',-.3,0,false);pop()
 }else spark(1191,456,48*sin(PI*r),C)
}
bind('Offer Decision',()=>{
 let q=Q(144.19,145.17),look=Q(145.05,145.81),accept=Q(145.78,146.5),relax=Q(146.53,147.21)
 cam(960,503,is('Offer')?1.04:1.33-.17*relax)
 lab(0,false)
 let hx=513+103*accept,hy=381+11*relax,bx=1365-76*q,by=394+8*look
 let hand=1182-183*q,y=635-91*q+52*relax
 let x=717+232*accept
 kid(hx,hy,1.28,{m:accept>.93?'laugh':look>.73?'smile':'oh',pose:'idle',tilt:.23*q-.39*look+.21*accept,
 r:armTo(hx,hy,1.28,0,x,716-172*accept+52*relax,2.14-.79*accept,accept>.95?'fist':'reach',-16)})
 bot(bx,by,1.32,{m:accept>.9?'happy':'smile',tilt:-.18*q+.22*relax,
 l:armTo(bx,by,1.32,0,hand,y,-1.39,accept>.95?'fist':'reach',-19)})
 if(accept>.95){clasp(974,y,1.44,-.15);spark(984,y-92,57*sin(PI*relax),Y)}
 bench(877);note(967,932,.82,1,-.096)
 pop()
})
bind('ExitLab Dawn',()=>{
 let p=Q(147.22,148.65),move=Q(147.82,149.65),wide=Q(148.62,150.22)
 town(0,159*wide,445)
 slab(816)
 if(is('ExitLab')){
 for(let j of [-1,1]){let x=960+j*(457+607*p)-457;box(x,-77,914,1199,A,K,17);box(x+43,101,826,666,N,K,13,37);line(x+275,992,x+605,992,L,15)}
 }
 let s=1.34-.46*move-.29*wide,gy=1088-167*move,offset=21*sin(3.5*PI*move)*(1-wide)
 cam(960,536,is('ExitLab')?1.15:1.02)
 within(960,gy,s)
 floorShadow(-218,1,.94);floorShadow(222,1,.87)
 linked(-218,-457+offset*.47,.99,0,240,-385+offset*.47,.97,0,4,-315+offset*.56,-.17,
 {back:true,pose:'idle',feet:[[-46,424-max(0,offset),0,-71],[48,424+min(0,offset),0,62]]},
 {back:true})
 pop()
 if(is('Dawn')){
 for(let j=0;j<5;j++)pathBird(336+j*172+291*u,271+noise(j)*73,.82)
 alpha(.58);dot(1465,283,502,radial(1465,283,502,'#fffcebb9','#ffebac01'));pop()
 }
 pop()
})
function pathBird(x,y,s){within(x,y,s);let d=38*wave(x*.001);bend(-51,d,-23,11,-17,-4,0,24,K,7);bend(0,24,13,0,21,11,57,d,K,7);pop()}
function world(x,y,r,a){
 within(x,y,r/400,a);dot(0,0,400,IND,K,15);c.save();c.clip()
 path('M-447 -68 L-330 -337 L-162 -339 L-99 -252 L-189 -198 L-237 -57 L-94 -21 L-26 87 L-114 151 L-120 331 L-186 281 L-232 116 L-354 77Z M82 -363 L366 -325 L451 -153 L285 -94 L221 -15 L345 51 L257 193 L182 317 L135 129 L-13 31 L63 -87 L165 -137 L-13 -183Z',G,L,9)
 path('M-346 -142 Q-223 -346 128 -309 M-439 -49 Q-161 -152 48 -127 M29 197 Q242 102 459 84 M-89 331 Q38 296 149 303',null,ICE,26)
 path('M-370 72 Q184 392 326 -313 L587 347 L-68 524Z','#12153671');pop();circle(0,0,388,2.9,4.92,L,12);pop()
}
bind('World Pin Blink',()=>{
 let p=Q(150.2,151.77),q=Q(151.54,152.78),e=Q(152.95,153.63);bg(J);glitter(107,C,87,.72,.21)
 let y=624-88*p;world(966,y,1452-1066*go(p),-.21+.38*p+.03*wave())
 if(p>.66){let d=go(q);pin(1453-223*d,y-1113+957*d,3.46,.41);if(q>.58)glints(1248,258,167,Y,7)}
 if(e>0){alpha(e);eye(969,538,2.79,.01,pow(sin(e*PI),8));pop()}
 if(T>153.78)iris(967,539,1443*(1-Q(153.78,154.1)),J)
})
bind('Title Tag',()=>{
 bg(N);rays(972,508,24,1821,'#243959',.035*T,.4,121);glitter(86,SKY,12,.75)
 let q=back(Q(154.08,154.64));within(966,419,max(.03,q),-.058);text("I’m Upping My",-36,-157,148,C,SC,981,K,12);show('P(DOOM)',0,59,281,Y,1340,CO,K,25);pop()
 let p=Q(154.33,154.91);linked(795,1198-408*p,.57,0,1071,1172-349*p,.61,0,938,1250-404*p,-.08,{m:'smile'},{m:'wink'})
 if(T>155.56){let dr=back((T-155.56)/.54);pin(1408,-168+966*dr,1.63,.46+dr*2.67)}
 if(T>156.31)iris(960,813,max(0,1714*(1-Q(156.31,156.645))),J)
})
