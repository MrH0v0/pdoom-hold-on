// Act I: an apparently trivial training example
bind('FlashCatch Reach Grip Swap Hold',()=>{
 let swapped=is('Swap')||is('Hold'),hook=is('FlashCatch')||is('Reach')||is('Swap'),p=hook?go(u):1
 sky(swapped?0:1,T*380);streaks('#fff2c7a0',59,1.2,-1.13)
 let d=swapped?-.23:.14;cam(958,542,1+.16*p+.044*hit,d)
 let q=hook?0:ramp(0,.28);hands(q,hook?568-477*p:93-162*q,swapped,(p-.5)*.29);
 if(!hook){dust(960,539,24,404,t,C);if(u<.34)spark(965,517,194*sin(PI*u/.34),C,.44)}
 pop()
})
scenes.Rewind=()=>{
 bg(N);cam(960,540,1.45-.42*u,.036*wave());lab();monitor(978,495,1,1,'');keyBoard(925,922,.93);
 for(let i=0;i<2;i++)poly([760+i*225,466,953+i*225,353,953+i*225,579],L)
 pop();for(let j=0;j<11;j++){let y=frac(j/11+u)*1180-60;box(0,y,1920,14,'#8afede32')}
}
scenes.Wake=()=>{
 let q=ramp(.19,.74);bg(J);cam(983,469,1.87-.31*q,-.045+.052*q);lab();monitor(980,482,1.11,q);keyBoard(928,903,1.1);
 if(q<.91){alpha(1-q);line(943,463,1009,463,L,11);pop()}
 if(q>.45)glints(976,426,244,ICE,7);pop()
}
scenes.PopOut=()=>{
 let q=go(u*1.24),r=ramp(.18,.84);lab();monitor(980,489,1,1,'');keyBoard(936,913,.89)
 for(let j=0;j<5;j++)oval(961,458,42+j*65,21+j*30,null,j%2?JADE:L,8)
 let S=.26+.97*r,y=467-165*sin(PI*r)+11*r
 floorShadow(1058,875,q)
 bot(980+212*q,y,S,{a:-.2*(1-r),pose:'idle',m:u<.37?'oh':'smile',look:-1,tilt:-.17*r,l:[-120-61*q,174-91*q,-1.88,'fist']})
 kid(253-67*q,631+12*q,2.37,{back:true,pose:'idle',tilt:.19*r})
}
scenes.Hello=()=>{
 cam(962,504,1+.094*u);lab(1,false);let p=ramp(.04,.62),q=ramp(.37,1)
 kid(541,386,1.41,{m:q<.06?'oh':'smile',pose:'idle',r:[139+87*p,243-144*p,2.53-1.12*p,p<.32?'fist':'point'],tilt:-.17+.23*q})
 bot(1342-77*q,423-12*q,1.31,{m:q>.6?'smile':'oh',l:[-140-44*q,170-106*q,-2+.29*q,q<.11?'fist':'point'],tilt:-.16+.26*q})
 bench(952);pop()
}
scenes.Touch=()=>{
 bg(A);rays(960,534,29,1510,G,.17);let q=ramp(0,.49),zap=ramp(.48,.74)
 // Index tips meet at the centre, then snap apart.
 let gap=192*(1-q)+340*ramp(.61,.97)
 palmShot(765-gap,610,1.74,1.465,false,'point');palmShot(1155+gap,472,1.74,-1.675,true,'point')
 if(zap>0){for(let j=0;j<8;j++){let a=j*.785+T*.27;bolt(960+cos(a)*357*zap,540+sin(a)*357*zap,zap,a+1.48,L)}
 flash(963,534,1.34*sin(PI*ramp(.45,.99)));dust(960,548,36,634,5.91,C)}
}
bind('Static Laugh',()=>{
 const z=Q(7.05,7.46),p=Q(7.38,8.16),q=Q(8.24,8.78),jump=sin(PI*z)
 cam(is('Static')?648+113*p:1160,503,is('Static')?1.52-.27*p:1.29)
 lab(1,false)
 let x=593-86*z+46*p,y=432-99*jump
 if(p<.84){
   star(x,y,339*(1-p),HAIR,K,14,17,.02,.7)
   for(let i of [-1,1])for(let k=0;k<2;k++)bolt(x+i*(336+79*k),332+237*k,.89*(1-p),i*.37,Y)
 }
 kid(x,y,1.46,{m:z<.82?'panic':q<.38?'grit':'laugh',pose:'idle',tilt:-.12+.17*q,
 r:[184+29*p,45-152*jump+72*p,.38+1.03*p,z<.8?'reach':'fist'],l:[-143,197-21*jump,-2.18,'fist']})
 bot(1331-130*q,456-29*q+16*q*sin((T-8.34)*22),1.6,{m:T<8.3?'oh':'happy',tilt:-.26+.18*q,l:[-185+86*q,99+29*q,-1.46+.89*q,q>.16?'fist':'point']})
 bench(946);pop()
})
scenes.Lesson=()=>{
 bg(STEEL);bench(83);keyBoard(1483,38,.86,.08)
 let q=ramp(.09,.62),r=ramp(.63,.98),s=2.18
 note(998,596,s,0,-.075,false)
 let [x,y]=at(998,596,s,-.075,-167,-125)
 y-=474*(1-q);pin(x,y,s*.78,-.225)
 palmShot(x-82-791*r,y-16+52*r,1.42,1.32,false,'fist')
 if(q>.95&&r<.8)spark(x+91,y-58,51*sin(PI*r),WHT)
 bot(1774-116*q,808-76*q,1.34,{m:'oh',tilt:-.23,tag:false})
}
scenes.Drill=()=>{
 lab(1,false);let d=sat((u-.16)/.53),q=ramp(.33,.69),b=sin(PI*ramp(.69,1)),e=ramp(.01,.2)
 let h=473-36*e
 kid(h,463,1.12,{m:d<1?'focus':'smile',pose:'idle',r:armTo(h,463,1.12,0,737-71*e,349+72*e,.79,d===0?'fist':'reach')})
 let x=801+116*d,y=335+351*d*d+47*b
 let bx=1433-233*q,by=429+36*b
 bot(bx,by,1.26,{m:d<1?'oh':'happy',l:armTo(bx,by,1.26,0,1184-279*q,658+76*q+43*b,-1.29,'reach',-29),tilt:-.14})
 // The miniature makes the training target tangible.
 kid(x,y-88,.293,{pose:'idle',m:d===1?'smile':'oh',tilt:.08})
 bench(984);if(d===1)spark(x-112,y-68,42*b,Y)
}
scenes.Loss=()=>{
 bg(J);let p=ramp(.06,.73);cam(960,575,1.04+.08*p);monitor(975,565,2.14,1,'')
 for(let i=0;i<6;i++)line(269,161+i*127,1681,161+i*127,A,4)
 let x=333+1111*p,y=301+391*ramp(.34,.77,p)
 chain([278,318,333,301,min(x,711),301,Math.min(x,1189),y,x,y],L,16);dot(x,y,31,Y,K,5)
 text('LOSS',539,563,121,C,IM,486);text((1-p).toFixed(3),1299,339,125,L,IM,426)
 if(p>.93)checkSeal(892,545,1.53*back((u-.63)*3.91),-.12)
 pop()
}
function mug(x,y,s,a,full=false){
 within(x,y,s,a);dot(70,-4,37,null,K,21);dot(70,-4,37,null,ICE,10);box(-66,-59,136,132,C,K,9,20);oval(2,-55,66,19,full?B:P,K,8);inkHeart(1,12,1)
 if(full)for(let j=0;j<2;j++)bend(-31+49*j,-81,32+37*j,-125,-44+24*j,-126,7+37*j,-170-18*wave(j*.33),WHT,8);pop()
}
bind('Salute Orders',()=>{
 const pass=Q(13.13,14.19),take=Q(14.39,15.09),away=Q(15.07,15.66)
 cam(is('Orders')?917:961,530,is('Orders')?1.42:1.05);lab(1,false)
 const x=1139-153*pass-146*away,y=674-63*pass+92*away
 let hx=505+68*take
 kid(hx,418,1.34,{pose:'idle',m:pass<.43?'laugh':take<.85?'oh':'grit',tilt:-.075+.15*take,
 r:armTo(hx,418,1.34,0,706+198*take-146*away,752-149*take+91*away,.84,take<.88?'reach':'fist')})
 bot(1417,431-25*pass,1.38,{m:away>.1?'happy':'smile',tilt:.09*pass,
 l:armTo(1417,431-25*pass,1.38,0,x+114+300*away,y+25+48*away,-1.48,away>.2?'reach':'fist')})
 mug(x,y,1.39,0);bench(897);pop()
})
bind('Tea Save Worry',()=>{
 // The filled mug changes hands. Both characters follow the spill, then the platter.
 const trip=Q(16.12,16.75),fly=sat((T-16.42)/.94),catching=Q(16.74,17.36),bounce=sin(PI*Q(17.36,17.81)),hold=Q(17.48,18.26),look=Q(18.38,18.98)
 let hx=465+166*Q(15.69,16.35)+272*trip-135*hold,hy=405+111*trip-87*hold,a=.64*trip-.52*hold
 let x=1047+222*fly,y=510-348*4*fly*(1-fly)+83*fly+41*bounce,rot=-.41*sin(fly*TAU)
 let bx=1755-333*catching,by=363+62*bounce
 cam(is('Tea')?917:is('Worry')?1020:1071,is('Worry')?508:536,is('Worry')?1.39:1.03)
 lab(1,false)
 tube([-104,945,241,962,601,793,822,916,1071,1074,1258,876,2098,950],R,24)
 if(T<16.42){x=hx+296-16*trip;y=510}
 let tx=987+65*catching-45*hold,ty=657+40*bounce-61*hold
 let release=Q(16.39,16.76),rx=lerp(x-86,tx-19,release),ry=lerp(542,ty,release)
 kid(hx,hy,1.16,{pose:'idle',m:T<16.18?'smile':fly<1?'panic':look>.27?'oh':'grit',a,look:1,tilt:-.29*trip+.47*look,
 r:armTo(hx,hy,1.16,a,rx,ry,1.19,release<.09||fly===1?'fist':'reach',-28),l:[-145-58*trip,222-188*trip+188*hold,-2.43+.73*trip-.94*hold],
 feet:[[-94+95*(1-Q(15.69,16.21)),419-48*sin(PI*Q(15.71,16.16)),.03,2],[60-73*(1-Q(15.7,16.21)),424-53*trip-53*sin(PI*Q(15.89,16.24)),-.42*trip,119]]})
 bot(bx,by,1.23,{m:fly<1?'oh':look<.75?'happy':'oh',tilt:-.19*catching+.37*look,
 l:armTo(bx,by,1.23,0,lerp(bx-155,tx+26,catching),lerp(by+212,ty,catching),-1.42,fly>.97?'fist':'reach',-35),
 r:armTo(bx,by,1.23,0,lerp(bx+166,x+100,Q(16.5,17.36)),lerp(by+212,y,Q(16.5,17.36)),-1.43,fly>.96?'fist':'reach',-20)})
 mug(x,y,1.17,rot,true)
 if(fly===1)clasp(tx,ty,1.29,-.12)
 if(bounce>0)spark(x+103,y-109,54*bounce,Y)
 if(look>0){within(945,1132-204*look,1);oval(0,69,739,173,STEEL,K,19);oval(0,29,737,159,WASH,K,14);oval(0,6,614,111,ICE,STEEL,13);pop()}
 pop()
})
bind('Grow Mouth Swallow',()=>{
 const z=Q(19.31,20.56),p=Q(20.42,21.81),q=Q(21.84,22.93)
 lab(1,false)
 // Reveal that the serving platter is carrying the pair, then lower the cloche.
 let s=1.01-.32*z-.085*p,tx=940+41*p,ty=887-131*z-102*p-131*sin(PI*q)+845*q*q
 cam(tx,555,is('Mouth')?1.07:is('Swallow')?1.29:1)
 within(tx,ty,s,-.06*p)
 oval(0,93,1047,216,A,K,23);oval(0,16,1052,205,WASH,K,21);oval(0,-6,921,157,ICE,STEEL,16)
 for(let i of [-1,1]){oval(i*754,2,115,54,G,K,8);dot(i*779,-37,67,R,K,9);dot(i*721,-15,37,O,K,7)}
 linked(-274,-556,1.18,0,335,-501,1.23,.02,47,-411,.014,{m:p>.09?'panic':'oh',tilt:-.29*p},{m:'oh',tilt:.16*p})
 mug(613,-108,1.18,.14,true)
 pop()
 for(let i of [-1,1]){
 within(tx+i*(1241-431*z-106*p),ty-222-97*p,1,i*.28)
 if(i<0){line(0,-206,0,669,K,61);line(0,-206,0,669,WASH,37);for(let j=-1;j<=1;j++)line(j*61,-489,j*61,-196,WASH,36);line(-57,-198,57,-198,WASH,49)}
 else path('M-46 -53 Q-167 -406 21 -592 L41 -590 L42 612 L-28 612 L-27 33Z',ICE,K,11)
 pop()}
 let lid=ty-1614+1624*p+16*q
 within(tx,lid,s,-.06*p)
 dot(0,-878,115,Y,K,19);box(-91,-828,182,85,N,K,12,24)
 path('M-1041 0 Q-944 -777 0 -792 Q953 -777 1041 0Z',STEEL,K,25)
 path('M-922 -42 Q-666 -747 79 -735 Q-445 -597 -511 -42Z',WASH)
 path('M298 -704 Q829 -510 941 -24 H675 Q717 -431 298 -704Z',A)
 box(-1081,-85,2162,132,ICE,K,21,53)
 knot(0,-386,2.5,C);pop()
 if(q>0){claw(tx,lid-981*s-359*(1-Q(21.6,22.2)),.68,PI,.96*Q(21.6,22.2))}
 if(p>.84&&q<.33){lines(tx,ty-153,621,39,K,5,.65)}
 pop()
})

scenes.Foom=()=>{
 bg(Y);rays(930,911,31,1902,O,.24*T);let p=go(u);for(let j=0;j<6;j++){let d=back((u-j*.081)*3.85);if(d<=0)continue;
 let n=2**j;for(let i=0;i<n;i++){let s=1.56*(.535**j)*d;within(960+(i+.5-n/2)*(1620/n),883-152*j,s,.06*bob);botHead('star',0);pop()}}
 kid(364-77*p,694+64*p,1.21,{m:u<.49?'oh':'panic',pose:'idle',tilt:-.39*p,r:[151+34*p,211-161*p,.49]});if(u>.49){let q=back((u-.49)*4);within(1040,399,q,-.17);star(0,0,381,C,K,12,14,T*.2,.68);show('FOOM!',0,0,284,R,1035,CO,K,22);pop()}
}
function room(){
 bg(B);for(let j=0;j<9;j++)box(-22,j*153,2080,103,D,K,6);box(305,84,1310,920,O,K,13,34);box(351,121,1216,848,P,K,10)
 for(let i=0;i<10;i++)line(391+123*i,142,391+123*i,962,'#cc7d5375',8)
 for(let i of [0,1])box(248+i*1237,351,184,314,K,K,18,17)
}
scenes.Room=()=>{
 room();let q=go(u)
 kid(750,396,1.08,{pose:'idle',m:'oh',look:-1,tilt:.12*q})
 bot(1244,472,1.08,{m:'smile',l:[-154-90*q,141,-1.78]})
 note(182+771*q,668,.88,0,-.15+.19*q,false)
}
scenes.Stamp=()=>{
 bg(P);cam(960,539,1.29,-.085);note(980,581,1.84,0,.04,false);let p=ramp(.04,.48),q=ramp(.51,.9)
 if(p>.93)checkSeal(1134,605,1.16,.11)
 let y=-318+726*(p-q);box(1036,y-326,181,421,N,K,19,38);box(901,y,458,203,D,K,16,41);box(893,y+182,478,52,J,K,7,11);pop()
}
function shroom(x,y,s,a){
 within(x,y,s,a);path('M-38 -14 Q-27 37 -55 81 Q-8 117 46 85 L33 -26Z',C,K,9);path('M-133 0 C-90 -159 78 -160 133 -1 Q0 36 -133 0Z',R,K,8);for(let i=-1;i<=1;i++)dot(i*62,-74+31*i*i,14,C);eye(0,44,.22,.13);pop()
}
scenes.Spore=()=>{
 room();kid(820,530,1.21,{m:'grit',pose:'guard',tilt:.18*bob});bot(1232,413,1.05,{m:'oh',pose:'drop'})
 for(let i=0;i<18;i++){let p=back((u-hash(i)*.48)*2.55);if(p>0)shroom(i%2?1610+noise(i)*291:314+noise(i)*346,1132-p*hash(i+48)*1074,p*(.84+hash(i+4)),wave(i*.4)*.4)}
 shroom(945,1320-503*go(u),2.36,.086*bob)
}
bind('Grin Peel',()=>{
 let p=Q(30.8,32.13),r=Q(29.59,30.61)
 bg(B);cam(981,533,is('Grin')?1.04:1.19-.16*p)
 tentacles(1141,504,.99);let x=1127-787*p,y=530+234*p
 smilePlate(x,y,1.87-.36*p,-1.11*p)
 let hx=254+205*r-229*p,hy=648-55*r,a=-.2*p
 kid(hx,hy,1.23,{m:p>.49?'grit':'focus',pose:'idle',back:p<.32,
 r:armTo(hx,hy,1.23,a,x-427-206*(1-r)+631*p,y+14-182*p,.85,r>.79?'fist':'reach',-39),a})
 if(p>.49)lines(1124,509,532,35,R,18,.56)
 pop()
})
scenes.Hive=()=>{
 bg(D);cam(966,523,1.27-.25*u,-.15);tentacles(1271,502,.94)
 for(let j=0;j<4;j++)tube([1272,361+127*j,1049,1214*hash(j),811,216*j,716,517+j*28],j%2?L:R,26)
 bot(695,508,1.34,{m:'sad',pose:'drop',tag:true,tilt:-.068});kid(213,688,1.06,{m:'oh',pose:'guard'});pop()
}
scenes.Scan=()=>{
 bg(IND);streaks('#93beff87',25);let p=ramp(.08,.67)
 const y=141+433*p
 kid(739,594,2.86,{m:'focus',pose:'idle',r:armTo(739,594,2.86,0,1230,y+19,.34,'fist',25)})
 within(878,y,1,-.053);box(-339,-118,675,249,'#123854d2',K,17,64);line(-296,-88,277,-88,L,12);line(-245,9,203,9,L,7);dot(98,6,55,null,R,9);pop()
}
scenes.See=()=>{
 bg(A);rays(960,540,27,1660,N,T*.26);let q=ramp(.21,.69);kid(962,356,1.51,{pose:'fall',m:'panic',a:.07*bob});alpha(q)
 oval(966,355,231,149,K);skull(963,350,1.44,.05*bob);for(let i=0;i<5;i++)line(858+11*i,537+i*31,1069-i*11,537+i*31,C,17);pop()
 for(let j of [-1,1]){claw(960+j*343,574,1.11,-j*1.48,.66);eye(960+j*644,312,1.1,j*.43)}
 iris(960,516,850+54*bob)
}
scenes.Flee=()=>{
 bg(D);tentacles(67-385*u,511,.9);slab(836)
 groundRun(576+707*u,914,1.11,.01+1.43*u,{m:'grit',look:u<.44?-1:1})
 bot(1130+551*u,459-102*ramp(.62,1),1,{pose:'idle',m:'oh',l:[-209,153,-1.68],tilt:-.15})
 claw(42+784*u,555,.93,1.52,.1+.9*ramp(.54,.91));streaks('#ffb76755',31)
}
scenes.Jump=()=>{
 town(2,t*1162,347)
 let q=sin(PI*u),x=379+637*u,y=902-168*u
 box(-67-845*u,900,671,400,N,K,16);plinth(144-845*u,919,1.02)
 train(1957-974*u,839,.9)
 let hx=x-139*u,hy=y-.94*456-186*q
 linked(hx,hy,.94,.25*q,hx+427,hy+43-26*q,.93,-.14, hx+218,hy+133-72*q,-.27,{m:'grit',pose:'fall',feet:[[-97,423-46*q,-.36*q],[66,422-69*q,.54*q]]},{m:'oh'})
}
