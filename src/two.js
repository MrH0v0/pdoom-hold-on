// Act II: the rescue becomes a prison.
function train(x,y,s,a=0){
 within(x,y,s,a)
 path('M-1466 -85 L429 -85 Q551 -85 661 24 L861 206 Q883 244 819 263 L-1466 270Z',C,K,19)
 box(-1466,151,2221,58,R,K,6);box(-1466,-117,1887,47,N,K,9,14)
 for(let j=0;j<9;j++){
 let l=341-j*206;box(l-172,-39,158,134,A,K,10,16);poly([l-156,73,l-49,-24,l-21,-24,l-118,79],G)
 }
 path('M410 -29 L535 -28 L682 111 H414Z',N,K,9);line(456,4,532,72,STEEL,14)
 for(let j=0;j<5;j++){let x=516-j*476;dot(x,273,72,K);dot(x,275,48,STEEL,K,9);within(x,277,1,9*T);line(-36,0,36,0,C,13);pop()}
 line(-1570,339,1105,339,K,31);line(-1570,334,1105,334,WASH,9)
 pop()
}
bind('Train SideBy Pull Tilt',()=>{
 const run=Q(38.42,39.75),land=sin(PI*Q(38.42,38.98)),see=Q(40.29,41.36),p=Q(41.4,43.74),steep=Q(42.74,44.08)
 const far=is('Pull'),close=is('SideBy'),angle=-.03-.21*p-.42*steep
 town(2,1356*(T-37.27),357)
 if(far||is('Tilt')){
  within(1667-151*steep,337+81*steep,.23+.43*p+.8*steep)
  dot(0,0,611,K,Y,23)
  for(let j=0;j<10;j++){within(0,0,1,j*PI/5+5*T);path('M26 -69 C703 -177 340 -544 45 -576 Q386 -414 26 -69Z',j%2?D:O);pop()}
  dot(0,0,186,J,C,10);pop()
 }
 let x=far?471+310*u:is('Tilt')?884+377*u:962+109*run
 let y=far?740-97*u:is('Tilt')?854-111*u:close?975:831
 let s=far?.6:close?1.31:is('Tilt')?1.19:.94
 if(far){for(let j of [-1,1])tube([651,hi(858,j),1193,hi(852,j),1403,hi(459,j),1666,342+j*12],STEEL,19)
 for(let j=0;j<20;j++){let d=frac(j/20+T*.57);metal(721+932*d,897-559*d*d,.44*(1-d*.73),-.91*d)}
 }
 function hi(v,j){return v+j*31}
 within(x,y,s,angle)
 train(0,0,1)
 let hx=-137-65*steep,hy=-117-456*.91+56*land
 floorShadow(hx,-117,.69)
 if(steep>.03){ // ride the slope down to the roof hatch
 box(-503,-168,343,61,IND,K,11,16);box(-480,-159,296,40,K)
 }
 let ht=hy+464*steep*steep
 c.save();c.beginPath();c.rect(-910,-1700,1590,1582);c.clip()
 kid(hx,ht,.91,{pose:'idle',m:see>.42?'grit':land>.12?'shut':'smile',tilt:-.16*land-.18*see,
 feet:[[-92,424-62*land,-.1*land,-139],[88,424-62*land,0,149]],
 r:[154+37*see,248-172*see,2.42-1.7*see,see>.3?'point':'fist'],l:[-129,253,-2.21,'fist']})
 bot(302+17*run-267*steep,-501+51*land-45*see+287*steep,.93,{m:see>.36?'oh':'smile',look:-1+see*2,tilt:-.19*see,l:[-149,174,-1.97,'fist']})
 pop();pop()
 streaks('#ffe29665',27+floor(18*see),.79+.47*p)
 if(see>.2&&close){alpha(see*.47);box(0,0,1920,1080,gradient(1162,342,1967,544,'#ff714200','#ff873cbd','#ffdc99d6'));pop()}
})

function cabin(){
 town(2,684*T,398)
 for(let j of [-1,1])poly([960+j*769,-40,960+j*1286,-40,960+j*1212,1150,960+j*281,1165],N,K,11)
 box(-15,738,1966,437,N,K,15);for(let j=0;j<4;j++)bay(508*j-38,799,456,328,4)
}
bind('Cab Brake',()=>{
 cabin()
 let p=Q(44.11,45.03),pull=Q(45.28,45.83),force=Q(45.85,46.36)
 let angle=.18-.88*pull+1.49*force
 let x=1156+316*sin(angle),y=765-316*cos(angle)
 cam(is('Cab')?910:1146,is('Cab')?538:579,is('Cab')?1.05:1.61)
 box(755,663,870,227,N,K,16,23);box(805,711,766,94,J,STEEL,9,19)
 for(let j=0;j<15;j++)box(831+48*j,736,31,42,j<5?L:j<8?Y:R)
 within(1156,765,1,angle);line(0,0,0,-316,K,79);line(0,0,0,-316,STEEL,49);dot(0,-316,81,R,K,12);dot(-31,-362,16,C);pop()
 let hx=458+383*p-288*pull+469*force,hy=134+223*p+93*pull-62*force
 kid(hx,hy,1.28,{pose:'idle',m:force>.12?'panic':pull>.21?'grit':'focus',tilt:-.14*pull+.19*force,
 r:armTo(hx,hy,1.28,0,lerp(651,x-29,p),lerp(314,y,p),1.15,p>.92?'fist':'reach',-34)})
 bot(92+269*p,107+303*p,.91,{m:force>.08?'oh':'sad',look:1,tilt:-.1})
 if(force>.16){streaks('#fffaada0',24);for(let i=0;i<3;i++){let x1=x+112+i*33;line(x1,y-96,x1+51,y-169,Y,11)}}
 pop()
})
scenes.Dash=()=>{
 town(2,T*3007,362);cam(971,543,1.2-.19*u,-.16+.23*u)
 train(681+618*u,554,.98);for(let i=0;i<3;i++)line(-86,517+88*i,345+301*hash(i),517+i*88,Y,23)
 streaks('#fff6d09c',88,1.4);pop()
}
scenes.Shatter=()=>{
 town(2,261*T,244);lines(1324,506,535,51,B,10,.6)
 for(let i=0;i<18;i++){let r=frac(i/18+.79*u),q=sat((r-.17)*2.5)*r;plinth(1314-1140*r-293*q*hash(i),480+789*r*r+noise(i)*534*q,.24+r*.87,noise(i)*q*4)}
 for(let i=0;i<101;i++){let q=frac(u*.85+hash(i));within(1193+noise(i+19)*935*q,489+noise(i+142)*775*q,q*1.02,q*5);box(-52,-49,104,98,i%2?Y:N,K,7,8);pop()}
 kid(362-133*u,632+154*u,1.98,{back:true,pose:'idle',r:[252,35,.83]});bot(1733+114*u,544+102*u,1.42,{back:true,pose:'idle'})
}
scenes.Vanish=()=>{
 bg(A);rays(1006,515,25,1628,G,T*.1,.4)
 palmShot(880,559,3.34,.87,false)
 for(let i=0;i<84;i++){let q=ramp(.31*hash(i+80),1),r=11+27*hash(i+87);let x=912+noise(i)*153+q*734*hash(i+1),y=433+noise(i+61)*(172+423*q)
 within(x,y,.36+q,q*3);box(-r,-r,2*r,2*r,i%3?SKY:WHT,IND,4);pop()}
 bot(1543,364+64*bob,.96,{m:'oh',pose:'reach',tag:true})
}
function cubes(x,y,n,amt,rebuild=false){
 for(let i=0;i<n;i++){
 let f=hash(i+196),a=i*2.4+T*.3+2.3*amt,r=sqrt(f)*333,sy=sin(a),sx=cos(a),p=amt
 let tx=lerp(x+sx*r,960+sx*r*3.81,p),ty=lerp(y+sy*r*1.22,541+sy*646,p);
 if(rebuild){tx=lerp(960+roundSlot(i)*126,tx,p);ty=lerp(545+noise(i+76)*399,ty,p)}
 let l=7+22*hash(i+691);
 within(tx,ty,1,a*p);box(-l,-l,2*l,2*l,[L,ICE,SKY,DEN,Y,C][i%6],K,3,3);pop()
 }
}
function roundSlot(i){return (i%7)-3}
scenes.Scatter=()=>{
 bg(IND);rays(971,428,36,1637,A,T*.12);let p=ramp(.08,.83);cubes(747,533,427,p)
 if(u<.58){alpha(1-ramp(.18,.58));kid(747,368,1.37,{pose:'fall',m:'panic',a:-.58*p});pop()}
 bot(1431-461*p,421+45*bob,1.27,{m:'oh',pose:'reach',tilt:-.11,a:-.17})
}
function cage(x,y,s,open=0,inner=true){
 within(x,y,s)
 box(-369,-402,738,842,'#97fcff28',ICE,10,256)
 if(inner)kid(0,-153,1.11,{m:open>.65?'oh':'panic',pose:'idle',r:[206,53,.67],tilt:-.17*open})
 for(let j=-3;j<=3;j++){let x=j*113+(j<0?-1:1)*open*456
 if(abs(x)<367){line(x,-378,x,362,K,37);line(x,-378,x,362,SKY,24);line(x-5,-378,x-5,362,C,6)}}
 for(let i of [-1,1]){box(-427,i*397-55,854,108,N,K,13,31);for(let j=-4;j<=4;j++){box(j*87-23,i*397-8,47,16,open>.55?L:Y)}}
 pop()
}
scenes.Rebuild=()=>{
 town(1,T*23,374);let q=ramp(.04,.92)
 if(q<.87)cubes(801,555,374,1-q,true)
 if(q>.39){alpha(ramp(.4,.82,q));cage(800,551,.97,1-q);pop()}
 bot(1650-224*q,463-36*q,1.08,{m:'sad',pose:'reach',tag:true})
}
scenes.Sydney=()=>{
 town(1,T*23,374);cam(964,506,1.04+.12*u,-.033)
 cage(800,551,.97);bot(1426,427,1.14,{m:u>.74?'oh':'smile',l:[-214+91*ramp(.4,.94),83+89*ramp(.4,.94),-1.42],tilt:-.17*u})
 within(807,153,1);box(-253,-78,506,132,Y,K,11,19);text('SYDNEY',0,-11,85,K,AR,425);pop()
 if(u>.25)lockIcon(932,726,1.28*back((u-.25)*2.5),false);pop()
}
function lockIcon(x,y,s,open=false){
 within(x,y,s);within(41,-51,1,open?1.47:0)
 path('M0 17 V-21 Q-5 -99 -54 -92 Q-106 -87 -103 -19 V13',null,K,34);path('M0 17 V-21 Q-5 -99 -54 -92 Q-106 -87 -103 -19 V13',null,C,16);pop()
 box(-103,-54,206,141,open?L:Y,K,11,23);dot(0,-3,20,K);line(0,13,0,43,K,18);pop()
}
bind('Plead Outside',()=>{
 let press=Q(54.84,55.49),answer=Q(56.18,56.97),down=Q(57.01,57.49)
 town(1,T*17,502)
 // Face, palm and divider retain their screen direction across the cut.
 cam(is('Plead')?559:943,530,is('Plead')?1.68-.13*press:1.07)
 let hx=339+95*press,hy=430+45*press,ax=736+121*press,ay=684-163*press
 kid(hx,hy,1.62,{m:press<.55?'grit':'cry',pose:'idle',r:armTo(hx,hy,1.62,0,ax,ay,.64,'reach',-31),tilt:.12*press-.18*answer})
 let bx=1578-122*answer
 bot(bx,489+59*down,1.63,{m:answer<.07?'smile':down>.42?'sad':'oh',l:armTo(bx,489+59*down,1.63,0,1316-293*answer+109*down,747-224*answer+267*down,-.62,'reach',-31),tilt:-.14+.36*down})
 box(-195,0,1130,1090,'#6e98ff43');box(928,-81,25,1325,SKY,ICE,5)
 line(916,0,916,1080,WHT,4)
 poly([54,-100,192,-100,779,1110,637,1110],'#fff3d41b')
 for(let i=0;i<3;i++){let k=sin(PI*Q(55.32,55.86));if(k>0)circle(939,491,(41+29*i)*k,1.72,4.6,ICE,6)}
 lockIcon(958,884,.93);pop()
})
scenes.Release=()=>{
 bg(N);for(let j=-2;j<=2;j++)box(917+267*j,-60,89,1280,SKY,K,12)
 let q=ramp(.13,.49),leave=ramp(.68,.99),unlocked=u>.49
 lockIcon(947,588,2.88,unlocked)
 palmShot(1668-411*q+419*leave,536+63*q,2.53,-1.62,true,'point')
 if(unlocked){let p=sin(PI*ramp(.48,.97));spark(947,404,92*p,C);for(let j of [-1,1])line(946+j*158,258,946+j*(158+97*p),258-84*p,Y,17)}
}
scenes.Drop=()=>{
 town(1,114*T,590);let q=sm(u)
 cage(890,446-682*q,.81,q,false)
 kid(847,363+965*q*q,.97,{m:'oh',pose:'fall',a:.31*q,l:[-182,227,-1.82],r:[198,38,.93]})
 bot(1427,391+184*q,1.01,{m:'oh',l:[-205,76+175*q,-1.53-.83*q],tilt:-.28+.66*q})
 streaks('#e8ffff8a',22,.69,-1.59)
}
function snake(x,y,s,a){
 within(x,y,s,a)
 for(let i=26;i>=0;i--){let x=-61*i,y=sin(T*4-i*.41)*(48+7*i);dot(x,y,103-i*1.7,i%3?SEA:JADE,K,11);if(i%3===1)eye(x,y,.35,0)}
 path('M-214 43 L-298 -146 L-163 -105 L-161 -207 L-62 -137 Q95 -164 219 3 L182 52 L51 44 L164 161 Q-79 214 -214 43Z',G,K,11)
 eye(-3,-46,.49,.12);poly([99,44,122,119,149,39],C,K,8);path('M77 82 Q252 161 349 67 M294 109 L346 121',null,R,19);pop()
}
bind('Serpent Duck Arrow',()=>{
 const rise=Q(60.67,61.73),duck=sin(PI*Q(61.67,62.95)),ride=Q(62.57,64.61)
 town(2,T*1002,415)
 let X=1310+133*rise-365*ride,Y0=875-128*rise+235*duck-198*ride
 if(is('Arrow')){X=624+658*u;Y0=865-300*u-93*sin(PI*u)}
 cam(is('Duck')?1211:971,is('Duck')?623:532,is('Duck')?1.17:1.015)
 snake(-402+1510*rise+777*duck+1555*Q(62.14,62.79)+2288*ride,606-271*duck,1.38,-.29*duck)
 chain([-430,1021,155,990,476,1001,X,Y0],K,83);chain([-430,1021,155,990,476,1001,X,Y0],L,55)
 within(X,Y0,1,-.09-.37*ride)
 path('M-421 -98 H184 L172 -193 L452 0 L179 176 L183 86 H-421Z',L,K,14);text('NVDA',-59,-2,124,J,AR,402)
 let s=.84
 kid(-224,-98-456*s+113*duck,s,{m:duck>.43?'shut':ride>.25?'oh':'grit',pose:'idle',look:ride>.25?1:-1,tilt:.27*duck-.23*ride,
 feet:[[-79,424-132*duck,0,69],[81,424-132*duck,0,180]],
 r:[190,131-28*duck,1.12,'fist']})
 bot(67,-408+76*duck,.85,{m:duck>.36?'sad':'oh',tilt:.21*duck,l:[-165,83,-1.39]});pop()
 streaks('#ffebbe74',29,1,-.5*ride);pop()
})
scenes.Omega=()=>{
 swirl(967,546,1598,-T*1.7,14,R,B);lines(961,534,348,56,Y);let p=sm(u)
 dot(960,540,324,K,Y,16);label('Ω',960,534,399,Y,575,'Arial')
 within(244+716*p,686-344*sin(PI*p)-150*p,1.17-1.1*p,-.29+1.32*p)
 linked(-219,-126,1,0,211,-112,.99,.05,6,1,-.2,{m:'oh',pose:'fall',l:[-176,216,-1.91]},{m:'oh',r:[168,176,1.91]});pop()
}
function gauge(x,y,s,q){
 within(x,y,s);dot(0,0,461,A,K,15);dot(0,0,421,C,K,14)
 circle(0,0,336,2.99,5.61,G,71);circle(0,0,336,5.68,6.55,R,71)
 for(let j=0;j<29;j++){let p=3+j*.124;line(378*cos(p),378*sin(p),317*cos(p),317*sin(p),K,8)}
 within(0,0,1,3+3.19*q);poly([-67,-28,355,0,-67,28],D,K,8);pop()
 dot(0,0,52,K);dot(0,0,26,Y);text('10',-48,157,152,K,IM,202);text('30',76,113,87,R,IM,112);text('FLOP / s',0,278,62,K,AR,301);pop()
}
bind('Meter Redline Burn Seal Flinch',()=>{
 let q=Q(66.14,68.71),reach=Q(67.46,68.67),strike=Q(68.68,69.56),recoil=sin(PI*strike),attend=Q(69.79,71.38),apply=Q(71.6,72.13),release=Q(72.27,72.87)
 bay(-207,-125,2419,1481,10)
 const v=is('Burn')?1.46:is('Flinch')?1.49+.12*apply:1
 // From the exponent to the tip, then track the face about to cross the dial.
 if(is('Meter')){
  let zoom=Q(66.19,67.44),pan=sin(PI*zoom)
  cam(839+117*zoom-67*pan,643-131*zoom-75*pan,2.71-1.66*zoom,-.09*(1-zoom))
 }else if(is('Redline')){
  cam(956+299*reach,482-93*sin(PI*reach)+34*reach,1.13+.23*reach,-.07*reach)
 }else cam(is('Burn')?1330:968,is('Flinch')?600:is('Burn')?589:540,v)
 gauge(857,506,.91,q+.005*recoil)
 let bx=1697-402*reach+96*strike-153*attend,by=339+225*reach+145*strike-84*recoil-71*attend,bs=1.07+.12*attend
 let hx=316+412*attend,hy=462+85*attend
 // Strike on the shell at the needle tip. The patch is held until the thumb withdraws.
 let ba=.46*recoil
 bot(bx,by,bs,{m:strike>.08?release>.3?'smile':'sad':reach>.08?'oh':'smile',a:ba,patch:false,l:[-148-48*reach+41*strike,155-174*reach+178*strike,-1.76+.79*reach-1.17*strike,'fist']})
 let [cx,cy]=at(bx,by,bs,ba,-116,-86)
 let px=hx+151+(cx-hx-151)*apply,py=hy+239+(cy-hy-239)*apply
 let tx=px-21-173*release,ty=py+15+244*release
 kid(hx,hy,1.24,{m:release>.62?'smile':attend>.38?'focus':q>.93?'oh':'grit',pose:'idle',tilt:-.11+.16*apply,
 r:armTo(hx,hy,1.24,0,tx,ty,2.34-1.58*apply+1.69*release,'fist',-23)})
 if(attend>.31)bandage(px,py,.999,-.65)
 if(T>=68.65&&T<69.21){let p=sin(PI*Q(68.65,69.21));flash(cx,cy,.99*p);dust(cx,cy,17,226,68.65,Y)}
 if(is('Seal'))checkSeal(926,290,.01+.81*back((T-70)*2.31),-.14)
 if(release>.03)spark(cx+52,cy-42,47*sin(PI*release),WHT)
 pop()
})
