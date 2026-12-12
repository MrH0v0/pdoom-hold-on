// HOLD ON. Actor origins are the centre of each face. Both actors are independently rigged.
const SKY='#90c8ff',ICE='#d4eeff',DEN='#467fcd',IND='#264d91',HAIR='#232337',LIGHT='#47435d',SKIN='#ffc495',BLUSH='#f38869',JADE='#0ba48a',SEA='#14645e',WASH='#b5dddc',STEEL='#577084',UL='#785084';
const scenes={};
function inkHeart(x,y,s,col=R,k=D){
 within(x,y,s);path('M0 29 C-12 18 -39 -1 -31 -20 Q-19 -39 0 -20 Q19 -40 31 -21 C41 -1 9 23 0 29Z',col,k,2.4);oval(-19,-18,6,3.2,WHT,null,0,-.52);pop()
}
function rem(x,y,s=1){
 let m=c.getTransform();within(x,y,m.a*m.d-m.b*m.c<0?-s:s,0,s);inkHeart(-59,1,.763,'#ff2248','#a81739');text('Rem',24,3,57,J,AR,101);pop()
}
function knot(x,y,s,col=C){
 // OpenAI mark via Simple Icons 13.21.0, used as the name badge on an original shell.
 let m=c.getTransform();within(x,y,(m.a*m.d-m.b*m.c<0?-1:1)*s*5.72,0,s*5.72);c.translate(-12,-12);path('M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',col);pop()
}
function cord(x,y,mx,my,ex,ey,col,w,k=K,l=12){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,ex,ey);paint(null,k,w+l);paint(null,col,w)
}
function palm(x,y,s,a=0,type='reach',bot=false){
 within(x,y,s,a);let col=bot?WHT:SKIN,sh=bot?WASH:BLUSH;
 if(type==='point'){
 path('M-26 33 Q-48 17 -32 -12 L-31 -67 C-29 -89 -7 -87 -7 -66 L-4 -24 Q11 -31 18 -19 Q32 -23 39 -10 Q49 4 31 34Z',col,K,6);
 path('M-30 17 Q-57 -8 -39 -18 Q-27 -24 2 -10 Q13 4 -16 5 M13 -17 L13 -3 M31 -12 L28 -2',null,K,4)
 }else if(type==='fist'){
 path('M-34 26 Q-52 8 -40 -21 Q-34 -34 -21 -30 Q-10 -43 5 -34 Q19 -39 24 -28 Q45 -29 44 -7 Q50 17 29 31Z',col,K,6)
 path('M-38 18 Q-54 -6 -37 -15 L-8 -19 Q11 -13 0 -2 L-15 3 Q-14 24 -27 24 M11 -28 L13 -18 M26 -24 L28 -13',null,K,4)
 }else{
 path('M-23 31 Q-51 5 -57 -11 C-62 -25 -46 -31 -31 -16 L-34 -53 C-33 -71 -15 -74 -13 -50 L-11 -36 L-4 -65 C1 -79 19 -75 15 -54 L12 -30 L24 -50 C34 -64 49 -52 41 -36 L34 -17 C47 -31 60 -17 50 -3 L27 32Z',col,K,6)
 path('M-33 -14 Q-18 -13 -8 5 M-10 -24 L-3 -20 M10 -20 L17 -15',null,sh,5)
 }
 box(-31,23,65,19,bot?L:N,K,5,7);pop()
}
function browEye(x,y,s,dir,mode,blink){
 within(x,y,s);
 if(blink||mode==='laugh'||mode==='shut'){bend(-22,2,-11,mode==='laugh'?-17:19,12,mode==='laugh'?-17:19,25,-2,K,8)}
 else{
 let r=mode==='oh'||mode==='panic'||mode==='cry'?1.19:1;oval(0,0,24,32*r,WHT,K,5)
 let x=dir*7,y=mode==='sad'?9:0;oval(x,y,14,25*r,K);oval(x+1,y+12,9,8,IND);dot(x-4,y-10,6,WHT);dot(x+6,y,2,WHT)
 if(mode==='cry'){oval(-3,27,23,8,L,K,2);oval(9,36+frac(T*1.91)*31,6,11,ICE)}
 }
 pop()
}
function mouth(m){
 if(m==='panic'){path('M-30 67 Q-39 37 -9 32 Q39 24 34 64 Q18 76 -30 67Z',B,K,6);path('M-19 62 Q3 45 25 63Z',PK)}
 else if(m==='laugh'){path('M-37 32 Q0 38 42 29 C43 83 -37 88 -37 32Z',B,K,6);path('M-26 37 Q1 43 32 35 L27 45 Q3 52 -21 46Z',WHT);oval(1,61,16,6,PK)}
 else if(m==='grit'){path('M-32 45 Q-10 25 35 36 Q40 56 30 60 Q4 51 -27 61Z',WHT,K,6);line(-20,50,27,45,K,2)}
 else if(m==='oh'||m==='cry')oval(4,49,13,10+7*amp,K,K,3);
 else if(m==='sad'||m==='focus')bend(-21,54,-6,44,1,45,25,48,K,5)
 else bend(-28,39,-9,59,13,60,34,36,K,6)
}
function head(m='smile',look=1,a=0,rear=false){
 within(0,0,1,a)
 path('M-131 28 L-152 80 L-112 61 L-101 98 L-74 67 Q-35 115 85 68 L117 82 L119 36Z',HAIR,K,8)
 let b=frac(T*.484+.27)>.952;oval(113,4,31,65,N,K,8);oval(126,7,22,46,IND,K)
 path('M-126 -16 C-119 -146 119 -164 130 -26 L130 17 Q145 84 35 100 Q-95 112 -115 54Z',SKIN,K,8)
 path('M-122 22 Q-97 75 31 91 Q-92 111 -119 55Z',BLUSH)
 if(!rear){
 within(28,0);let mood=['panic','cry','sad','oh'].includes(m);
 browEye(-37,-1,1.04,look,m,b);browEye(53,-5,.9,look,m,b)
 for(let i of [-1,1]){let a=i*(m==='focus'||m==='grit'?-.39:mood?.3:-.12);within(i<0?-39:54,mood?-51:-42,1,a);bend(-22,0,-12,-6,10,-4,19,0,K,8);pop()}
 path('M13 16 L23 21 L13 25',null,BLUSH,5);for(let i of [-1,1]){oval(i*61+9,26,16,7,'#fa8e70');for(let k=0;k<3;k++)line(i*61+4+k*5,30,i*61+7+k*5,23,'#d86059',2)}
 within(8,0,1);mouth(m);pop();pop()
 }
 path('M-125 58 L-153 34 L-146 -6 L-188 4 L-153 -55 L-198 -59 L-159 -97 L-197 -126 L-116 -136 Q-132 -188 -81 -191 L-87 -163 Q-6 -210 92 -152 L74 -184 Q138 -172 150 -113 L186 -109 Q181 -66 141 -57 L157 -21 L96 -58 L103 -32 Q43 -44 19 -77 Q-4 -41 -54 -28 L-39 -72 Q-75 -24 -102 -19 L-106 31Z',HAIR,K,9)
 path('M-154 -104 L-101 -121 L-109 -142 Q-14 -193 73 -134 Q-13 -152 -49 -113 L-47 -134 L-112 -90Z',LIGHT)
 path('M31 -124 Q115 -136 136 -85 L112 -94 L120 -70Z',LIGHT)
 path('M-137 -119 Q-62 -164 -34 -151 M-147 -110 L-161 -102',null,'#74607b',5)
 if(rear){oval(-3,-17,133,111,HAIR);path('M-126 -44 Q-2 -3 88 -79 Q79 -14 -98 12Z',LIGHT)}
 path('M-134 -14 Q-139 -189 -2 -188 Q99 -188 133 -113',null,K,25);
 path('M-134 -16 Q-139 -191 -2 -188 Q78 -187 126 -124',null,STEEL,11)
 oval(-116,2,47,70,J,K,7,-.09);oval(-126,2,42,61,N,K,7,-.09);oval(-135,2,32,47,IND,ICE,5,-.09);
 line(-147,-8,-147,11,SKY,5);line(-136,-19,-136,15,C,6);line(-125,-6,-125,7,SKY,5);pop()
}
function sneaker(x,y,s,a){
 within(x,y,s,a);path('M-41 -28 L23 -27 L59 -11 Q81 -5 77 24 Q29 36 -44 25Z',J,K,7);path('M-36 -20 H9 L36 -6 L-17 9 L-34 5Z',DEN)
 path('M-44 12 L74 9 Q88 24 72 32 H-43Z',C,K,6);path('M16 -14 L24 1 M29 -12 L36 1',null,C,5);pop()
}
function humanArm(i,pt,behind=false){
 let [ex,ey,a=0,style='reach',bow=0]=pt,bx=ex-28*sin(a),by=ey+28*cos(a);
 let x=80*i,y=156,cx=lerp(x,bx,.53)+i*(42+bow),cy=(y+by)/2+53;
 cord(x,y,cx,cy,bx,by,behind?DEN:SKY,63,K,13);
 if(!behind)cord(x,y-13,cx,cy-15,bx,by-10,ICE,10,ICE,0);
 palm(ex,ey,.83,a,style)
}
function kid(x,y,s=1,o={}){
 let {dir=1,a=0,m='smile',pose='reach',tilt=0,look=1,back=false,l,r}=o
 within(x,y,dir*s,a,s)
 let ph=o.stride??T*1.78,w=cos(ph*TAU),v=sin(ph*TAU),b=0,q=pose==='run',fall=pose==='fall',sit=pose==='sit'
 let arms={
  run:[[-155+55*w,163-78*w,-1.79,'fist'],[165-66*w,143+94*w,1.38+.86*w,'fist']],
  fly:[[-216,212,-1.82],[223,-39,.64]],fall:[[-228,-36+51*b,-.9],[206,-71-38*b,.74]],
  idle:[[-120,264,-2.77,'fist'],[142,261,2.86,'fist']],
  reach:[[-109,239,-1.78,'fist'],[241,73+17*b,1.16]],
  point:[[-116,238,-1.4,'fist'],[206,93,1.33,'point']],
  guard:[[-123,48,-.28],[123,31,.34]],
  hug:[[-9,203,.65,'fist'],[46,238,-.53,'fist']],
  sit:[[-153,216,-1.55,'fist'],[232,179,1.45,'point']],
  up:[[-193,-119,-.51],[182,-139,.31]],
  back:[[-152,231,-2.18,'fist'],[132,254,2.71,'fist']]
 }[pose];l=l||arms[0];r=r||arms[1]
 // A foot travels backwards at the ground speed during stance, then recovers under a bent knee.
 for(let i of [-1,1]){
 let xx=i*62,yy=424,kx=xx,ky=331,ang=0
 if(q){
   const phase=frac(ph+(i===1?0:.5)),plant=phase<.42,f=plant?phase/.42:(phase-.42)/.58;
   let upswing=plant?0:sin(PI*f)
   xx=i*27+(plant?96-192*f:-96+192*sm(f));yy-=upswing*(85+35*cos(PI*f))
   kx=lerp(i*47,xx,.54)+upswing*96+33;ky=331-35*upswing;ang=upswing*(.25-.57*cos(PI*f))
   if(back){xx=i*60;ang=-.13*upswing;kx=i*65;yy+=18*upswing}
 }else if(fall){let drift=sin((T*3.7)+i);xx=i*(109+drift*22);yy-=i===1?74+drift*21:11;kx=xx*.53+67;ang=i*.47}
 if(sit){xx=113+i*66;yy=382;kx=167}
 if(o.feet){[xx,yy,ang=0,kx=(xx+i*47)*.5+37,ky=342]=o.feet[i>0?1:0]}
 cord(i*47,269,kx,ky,xx,yy-18,i===1?N:HAIR,66,K,12)
 within(xx,yy,1,ang);line(-21,-43,17,-43,STEEL,9);sneaker(0,0,1,0);pop()
 }
 if(!o.hideLeft)humanArm(-1,l,true)
 path('M-104 155 Q-84 98 -46 102 H52 Q101 116 102 165 L112 276 Q34 318 -103 283Z',SKY,K,9)
 path('M-104 170 L-75 151 L-64 249 L35 272 L104 234 L106 275 Q-6 307 -100 279Z',DEN)
 path('M-86 130 Q-55 103 41 120 L65 139 L-9 145 L-41 171Z',ICE)
 path('M-101 272 Q21 292 108 261 L106 287 Q18 318 -99 296Z',N,K,6)
 path('M-104 146 Q-139 94 -86 68 L24 94 L87 71 Q123 84 105 136 Q45 186 -104 146Z',N,K,9)
 path('M-92 112 Q-24 155 94 111',null,IND,8);line(8,151,12,169,STEEL,6);line(12,249,14,275,IND,4)
 if(!back)rem(0,210,1.05);else{line(-41,205,38,205,ICE,6);line(-27,222,38,222,DEN,6)}humanArm(1,r)
 head(m,look,tilt,back);
 if(m==='panic'||m==='grit'){within(-188,-38+11*b,.85,-.87);path('M0 -27 Q-27 18 -2 21 Q24 17 0 -27Z',ICE,K,4);pop()}
 pop()
}
function bandage(x,y,s=1,a=-.56){
 within(x,y,s,a);box(-55,-17,110,34,Y,K,5,13);box(-19,-15,38,30,O,null,0,6);for(let i of [-1,1])for(let j of [-1,1])dot(i*35,j*6,2.4,K);pop()
}
function botEyes(m,look,blink){
 for(let i of [-1,1]){
 let x=look*19+i*49;
 if(m==='off'){line(x-20,4,x+20,4,STEEL,6)}
 else if(m==='cross'){line(x-16,-15,x+16,15,L,8);line(x+16,-15,x-16,15,L,8)}
 else if((m==='wink'&&i<0)||blink||m==='happy'){
 let dy=m==='happy'||m==='wink'?-26:7;bend(x-20,4,x-10,dy,x+11,dy,x+21,4,L,9)
 }else if(m==='mad'){line(x-21,-i*8,x+20,i*8,R,14)}
 else if(m==='star')spark(x,-2,28,Y)
 else{oval(x,0,m==='oh'?12:15,m==='oh'?29:25,L);oval(x-4,-11,5,8,WHT)}
 if(m==='sad'||m==='oh'){within(x,-34,1,.45*i);line(-14,0,12,0,L,5);pop()}
 }
 if(m==='off'||m==='cross')return
 if(m==='oh')oval(look*13,29,9,11,L)
 else if(m==='sad'||m==='mad')bend(-16,35,-5,24,6,24,17,36,L,5)
 else bend(-17,23,-10,38,9,38,18,23,L,6)
}
function botHead(m='smile',look=-1,a=0,patch=T>=72.14,rear=false){
 within(0,0,1,a);
 for(let i of [-1,1]){box(143*i-23,-46,46,103,JADE,K,8,21);line(i*171,-21,i*171,31,L,7)}
 let shape='M-157 -11 Q-156 -122 -32 -126 L38 -126 Q157 -121 157 -8 Q160 97 57 104 H-51 Q-159 97 -157 -11Z'
 path(shape,WHT,K,10);path('M-148 25 Q-102 106 26 81 Q135 74 150 -14 Q156 95 48 99 L-50 99 Q-133 94 -148 25Z',WASH)
 if(rear){knot(0,-9,1.1,JADE)}
 else{
 box(-123,-76,246,143,N,K,8,64);box(-114,-69,228,126,J,null,0,55)
 path('M-110 -28 Q-99 -73 -44 -63 L27 -63 Q-71 -56 -110 -9Z',A)
 botEyes(m,look,frac(T*.375+.4)>.949&&m!=='wink')
 for(let i of [-1,1]){line(i*82,25,i*79,16,JADE,4);line(i*92,25,i*89,16,JADE,4)}
 }
 if(patch)bandage(-116,-86,.84,-.65)
 else if(T>=68.73&&T<72.14){path('M-126 -97 L-104 -78 L-125 -61 L-99 -43',null,K,6)}
 pop()
}
function botArm(i,pt){
 let [ex,ey,a=0,style='reach',b=0]=pt;
 cord(i*75,148,(ex+i*75)/2+i*(56+b),(ey+149)*.5+26,ex-sin(a)*35,ey+cos(a)*35,SEA,28,K,11)
 palm(ex,ey,.88,a,style,true)
}
function bot(x,y,s=1,o={}){
 let {m='smile',dir=1,a=0,look=-1,pose='idle',l,r,tilt=0,patch,back=false,tag}=o
 within(x,y,s*dir,a,s);
 let w=0,arms={
 idle:[[-135,185+14*w,-1.83,'fist'],[137,178-15*w,1.88,'fist']],
 hi:[[-185,-91+25*w,-.57+.18*w],[119,172,1.9,'fist']],
 reach:[[-226,42+19*w,-1.28],[152,184,2.07,'fist']],
 lift:[[-183,-104,-.54],[191,-91,.48]],
 fly:[[-201,-50,-.9],[199,178,1.8]],
 guard:[[-179,53,-.91],[169,39,.63]],
 hug:[[-33,209,.44,'fist'],[35,188,-.41,'fist']],
 drop:[[-211,-45-37*w,-.74],[206,-49+41*w,.93]]
 }[pose];l=l||arms[0];r=r||arms[1]
 for(let i of [-1,1]){
 let fy=259+i*5*sin(T*2.7);line(i*42,193,i*53,fy,SEA,35);oval(i*54,fy,37,26,WASH,K,7,i*.28)
 }
 path('M-76 103 Q-117 186 -60 229 Q0 264 57 230 Q119 180 74 93Z',WHT,K,9)
 path('M-81 187 Q0 244 80 184 Q63 253 -3 239 Q-71 236 -81 187Z',WASH);
 dot(0,165,55,JADE,K,6);if(!back){if(o.empty??(T>=107.13&&T<139.17))dot(0,165,39,N,K,5);else knot(0,165,.63,WHT)}else for(let i=-1;i<2;i++)line(-22,168+i*13,22,168+i*13,SEA,7)
 botArm(-1,l);botArm(1,r)
 botHead(m,look,tilt,patch,back)
 if(tag??(T>=10.45&&T<96.59&&!back))pin(91,143,.47,.28)
 pop()
}
function pin(x,y,s,a=0,col=Y){
 within(x,y,s,a);let d='M-38 32 L-38 -56 C-38 -114 45 -114 45 -56 L45 63 C45 106 -19 106 -19 63 V-42 C-19 -71 21 -71 21 -42 V53'
 path(d,null,K,22);path(d,null,col,13);path('M-40 -23 V-56 Q-39 -86 -12 -90 M44 -38 V46',null,WHT,3);pop()
}
function palmShot(x,y,s,a,robot,style='reach'){
 within(x,y,s,a);
 box(-42,33,84,740,robot?SEA:SKY,K,9,23);box(-60,45,120,72,robot?WASH:N,K,8,16)
 box(-32,132,12,579,robot?JADE:ICE);line(-38,88,38,88,robot?K:SKY,7);
 palm(0,0,1.43,0,style,robot);pop()
}
// Arms are authored against prop anchors in stage coordinates. Solve once in the actor's frame.
function armTo(x,y,s,a,tx,ty,facing,grip='fist',bend=0,dir=1){
 const dx=(tx-x)/s,dy=(ty-y)/s
 return [(dx*cos(a)+dy*sin(a))*dir,dy*cos(a)-dx*sin(a),dir*(facing-a),grip,bend]
}
function at(x,y,s,a,dx,dy){return [x+s*(dx*cos(a)-dy*sin(a)),y+s*(dx*sin(a)+dy*cos(a))]}
function clasp(x,y,s,a=-.35){
 within(x,y,s,a)
 path('M-53 -23 L-19 -30 Q-6 -42 13 -25 L32 1 L14 31 Q-9 38 -25 25 L-53 22Z',SKIN,K,5)
 path('M52 -22 L25 -27 Q7 -39 -8 -28 L-34 -6 Q-45 9 -24 10 L-7 1 Q-2 29 27 22 L53 24Z',WHT,K,5)
 for(let i=0;i<3;i++){within(-15+i*13,22+i*2,1,.24);box(-8,-9,15,20,SKIN,K,3,7);pop()}
 path('M-45 -20 L-24 -28 Q3 -37 8 -24 Q12 -15 -5 -13 L-18 -4',SKIN,K,4)
 pop()
}
function linked(hx,hy,hs,ha,bx,by,bs,ba,x,y,angle,h={},b={}){
 const s=(hs+bs)*.5,dx=cos(angle)*22*s,dy=sin(angle)*22*s
 kid(hx,hy,hs,{pose:'idle',a:ha,...h,r:armTo(hx,hy,hs,ha,x-dx,y-dy,angle+PI/2,'fist',-29)})
 bot(bx,by,bs,{a:ba,...b,l:armTo(bx,by,bs,ba,x+dx,y+dy,angle-PI/2,'fist',-30)})
 clasp(x,y,s*1.11,angle)
}
function groundRun(x,ground,s,stride,o={}){
 let phase=frac(stride*2),jump=14*sin(PI*phase)**2
 floorShadow(x,ground+2,s*.88)
 kid(x,ground-s*(456+jump),s,{pose:'run',stride,tilt:.09,...o})
}
