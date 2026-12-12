// All positions are in a 1920 x 1080 camera gate. No dependence on render order.
const W=1920,H=1080, PI=Math.PI, TAU=PI*2, {sin,cos,abs,max,min,floor,sqrt,pow,atan2}=Math;
const K='#15182d', J='#0c1126', C='#fff0cb', P='#ffdc99', WHT='#fff7e2', R='#fa4034', D='#b51f39', B='#641e40', O='#ff8036', Y='#ffc43f', G='#098c79', L='#65f2ca', A='#164456', N='#1c2c4a', INK='#2a1b28', PK='#ff9280';
const CO='Cooper Black',IM='Impact',SC='Brush Script MT',AR='Franklin Gothic Heavy',RO='Rockwell Extra Bold',BR='Broadway';
let c,T=0,t=0,u=0,beat=0,hit=0,bob=0,amp=0,bass=0,snap=0,shot='',idx=0,frame=0;
const sat=x=>min(1,max(0,x)),lerp=(a,b,p)=>a+(b-a)*p, frac=x=>x-floor(x), sm=x=>(x=sat(x),x*x*(3-2*x)),ramp=(a,b,x=u)=>sm((x-a)/(b-a)),go=x=>1-(1-sat(x))**3,back=x=>1+2.69*(sat(x)-1)**3+1.69*(sat(x)-1)**2;
function hash(i){let n=(Math.imul(floor(i)+7757,1597334677)>>>0); n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>15))>>>0)/4294967296}
function noise(i){return 2*hash(i)-1}
function wave(x=0){return sin(PI*(beat+x))}
function within(x,y,s=1,a=0,sy=s){c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1||sy!==1)c.scale(s,sy)}
function pop(){c.restore()}
function alpha(a){c.save();c.globalAlpha*=sat(a)}
function view(x,y,z=1,a=0,tx=960,ty=540){within(tx,ty,z,a);c.translate(-x,-y)}
function paint(f,k,w=5){if(f){c.fillStyle=f;c.fill()}if(k&&w>0){c.strokeStyle=k;c.lineWidth=w;c.stroke()}}
function box(x,y,w,h,f,k,l=5,r=0){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,k,l)}
function oval(x,y,rx,ry,f,k,w=5,a=0){c.beginPath();c.ellipse(x,y,max(.0001,rx),max(.0001,ry),a,0,TAU);paint(f,k,w)}
function dot(x,y,r,f,k,w=5){oval(x,y,r,r,f,k,w)}
function circle(x,y,r,a,b,k,w=4){c.beginPath();c.arc(x,y,r,a,b);paint(null,k,w)}
function line(x,y,xx,yy,k=K,w=5){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);paint(null,k,w)}
function poly(points,f,k,w=5,close=true){c.beginPath();c.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);if(close)c.closePath();paint(f,k,w)}
function chain(points,k,w){poly(points,null,k,w,false)}
function bend(x,y,X,Y,a,b,d,e,k,w){c.beginPath();c.moveTo(x,y);c.bezierCurveTo(X,Y,a,b,d,e);paint(null,k,w)}
const paths=new Map();
function path(s,f,k,w=5){let p=paths.get(s);if(!p){p=new Path2D(s);if(paths.size<380)paths.set(s,p)}if(f){c.fillStyle=f;c.fill(p)}if(k&&w>0){c.lineWidth=w;c.strokeStyle=k;c.stroke(p)}return p}
function gradient(x,y,xx,yy,...cols){let g=c.createLinearGradient(x,y,xx,yy);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function radial(x,y,r,...cols){let g=c.createRadialGradient(x,y,0,x,y,r);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function bg(f){c.fillStyle=f;c.fillRect(-60,-60,2040,1200)}
function text(s,x,y,h,f=C,font=CO,maxW=0,k=null,w=4,angle=0){
 within(x,y,1,angle);c.font=h+'px "'+font+'", sans-serif';c.textAlign='center';c.textBaseline='alphabetic';
 let m=c.measureText(s), r=maxW?min(1,maxW/max(1,m.width)):1; c.scale(r,1);
 let baseline=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
 if(k){c.strokeStyle=k;c.lineWidth=w;c.strokeText(s,0,baseline)}
 c.fillStyle=f;c.fillText(s,0,baseline);pop()
}
function show(s,x,y,h,f=C,width=1540,font=CO,k=K,dep=12,a=0){
 within(x,y,1,a);text(s,dep*.5,dep,h,k,font,width,k,h*.092);text(s,0,0,h,f,font,width,k,h*.072);pop()
}
function spark(x,y,r,f=C,a=0,aspect=1.25){
 within(x,y,r,a,r*aspect);path('M0 -1 Q.08 -.1 .92 0 Q.08 .08 0 1 Q-.08 .08 -.92 0 Q-.06 -.1 0 -1Z',f);pop()
}
function star(x,y,r,f=C,k=null,w=4,n=5,a=-PI/2,ratio=.48){let pts=[];for(let i=0;i<2*n;i++){let p=a+PI*i/n,z=i%2?r*ratio:r;pts.push(x+z*cos(p),y+z*sin(p))}poly(pts,f,k,w)}
function rays(x,y,n,r,f,a=0,fill=.5,inner=0){
 c.beginPath();for(let i=0;i<n;i++){let q=a+i*TAU/n,z=q+TAU/n*fill;c.moveTo(x+inner*cos(q),y+inner*sin(q));c.lineTo(x+r*cos(q),y+r*sin(q));c.lineTo(x+r*cos(z),y+r*sin(z));c.lineTo(x+inner*cos(z),y+inner*sin(z));c.closePath()}paint(f)
}
function glitter(n,col=C,seed=2,scale=1,speed=0){
 for(let i=1;i<=n;i++){let x=frac(hash(i+seed)+speed*T*(.01+hash(i+900)*.02))*2040-60,y=hash(i+180+seed)*1160-50;
 let r=(4+hash(i+201)*21)*scale*(.7+.3*sin(T*5+i*37));if(i%4)spark(x,y,r,col,noise(i+456)*.35);else dot(x,y,r*.37,col)}
}
function flecks(n=60,s=1,from=0){
 for(let i=1;i<=n;i++){let z=hash(i*7+30),p=T-from,x=hash(i)*2050-65+sin(i+3*p)*50,y=frac(hash(i+304)+p*(.24+.35*z))*1280-100;
 within(x,y,(.45+z)*s,i+p*5);box(-5,-14,10+sin(i+T*12)*6,28,[R,C,L,Y,PK][i%5],K,1);pop()}
}
function lines(x,y,r=340,n=50,col=K,seed=0,str=1){
 for(let i=0;i<n;i++){let a=TAU*(i+hash(i+45)*.8)/n,q=(.84+hash(i+seed+14)*.85)*r, w=(.7+hash(i)*2.6)*str,dx=cos(a),dy=sin(a);
 poly([x+dx*q,y+dy*q,x+dx*1900-dy*w*5,y+dy*1900+dx*w*5,x+dx*1900+dy*w*5,y+dy*1900-dx*w*5],col)}
}
function tube(p,fill=R,w=21,k=K){for(let [col,z] of [[k,w+10],[fill,w]]){c.beginPath();c.moveTo(...p.slice(0,2));for(let i=2;i<p.length;i+=6)c.bezierCurveTo(...p.slice(i,i+6));paint(null,col,z)}}
function glints(x,y,r,col=C,n=8){
 for(let i=0;i<n;i++){let q=i*TAU/n+T*.42;let z=r*(.9+hash(i+20)*.44);spark(x+cos(q)*z,y+sin(q)*z,(16+hash(i)*25)*(.7+.3*wave(i*.7)),col,q)}
}
function bulb(x,y,r,on=true){dot(x+1,y+3,r+3,K);dot(x,y,r,on?C:O,K,2);dot(x-r*.26,y-r*.28,r*.4,on?WHT:P)}
function archBulbs(x,y,rx,ry,n,r,a=PI,b=2*PI){for(let i=0;i<n;i++){let p=lerp(a,b,i/(n-1));bulb(x+rx*cos(p),y+ry*sin(p),r,(i+floor(beat*2))%4!==0)}}
function stageFloor(y=805,f=B,k=INK){
 box(-20,y,1960,1200-y,gradient(0,y,0,1130,f,k));for(let i=-14;i<=14;i++){let x=960+110*i;line(x,y,960+210*i,1180,K,4)}
 for(let j=0;j<4;j++)line(0,y+21+j*j*34,1920,y+21+j*j*34,'#130e1a88',3)
 box(-10,y-12,1940,21,Y,K,6);line(0,y-7,1920,y-7,C,4)
}
function drape(side,reach=.24,color=R){
 within(side<0?0:1920,0,side<0?1:-1,0,1);c.scale(reach/.24,1);
 path('M-20 -60 L530 -60 Q450 365 165 642 Q270 826 342 1160 H-20Z',B,K,11)
 for(let i=0;i<5;i++){
 let x=494-i*96,y=55+i*120;
 c.beginPath();c.moveTo(x,-25);c.bezierCurveTo(x-12,220+i*20,x*.67,442+i*13,x*.27+20,639);c.bezierCurveTo(x*.52,800,x*.64,1016,x*.61,1150);c.lineTo(x*.61-121,1150);c.quadraticCurveTo(x*.5-70,725,x*.27-12,631);c.quadraticCurveTo(x*.41,418,x-99,-25);c.closePath();paint(i%2?D:color,K,5)
 }
 path('M-30 572 Q62 636 194 598 L211 655 Q45 709 -30 637Z',Y,K,8);path('M-20 589 Q92 655 193 616',null,C,8)
 line(176,661,215,755,Y,8);dot(215,755,17,Y,K);path('M214 763 L201 844 L257 825 Q246 783 226 758Z',Y,K,6);pop()
}
function curtain(open=1){
 for(let j=0;j<2;j++){within(j?1920:0,0,j?-1:1,0,1);let d=1000-985*open;c.translate(d-1000,0);
 for(let i=0;i<11;i++){let x=i*98-62;box(x,-50,110,1190,gradient(x,0,x+110,0,B,D,R,D,B),K,3,30);line(x+42,0,x+42,960,'#ff927044',6);circle(x+55,952,49,0,PI,Y,11)}
 pop()}
}
function stage(p=0,side=.19){
 bg([D,A,K,B][p]);rays(960,688,23,1800,[R,G,N,D][p],.115*T,.48);glitter(55,[Y,L,C,O][p],12,.88);
 stageFloor(815);oval(960,917,731,100,'#ffca5666');
 for(let i of [-1,1]){let x=960+i*600,s=sin(T*1.93+i)*235;poly([x-46,-45,x+46,-45,1100+i*s,919,720+i*s,919],'#fff4b624')}
 if(side){drape(-1,side);drape(1,side)}
}
function footlights(){box(-20,1045,1960,75,K);for(let i=0;i<17;i++){let x=40+i*115;oval(x,1055,47,32,K);oval(x,1047,34,19,(floor(beat)+i)%3===0?O:Y,K);oval(x,1044,24,13,C)}}
function iris(x,y,r,col=K){if(r>2250)return;c.beginPath();c.rect(-32,-32,1990,1150);c.moveTo(x+max(0,r),y);c.arc(x,y,max(0,r),0,TAU,true);c.fillStyle=col;c.fill('evenodd')}
function bolt(x,y,s,a,col=Y){within(x,y,s,a);path('M-23 -94 L51 -102 L7 -19 L56 -23 L-58 112 L-17 23 L-63 29Z',col,K,7);pop()}
const textures=[];
function texture(){
 if(!textures.length){
 let bit=makeSurface(480,360),g=bit.getContext('2d');g.clearRect(0,0,480,360);
 for(let y=0;y<360;y+=6)for(let x=0;x<480;x+=8){g.beginPath();g.arc(x+((y/6)%2)*4,y,1.14,0,TAU);g.fillStyle='rgba(30,10,20,.105)';g.fill()}
 for(let j=0;j<1;j++){
 let q=makeSurface(480,360),a=q.getContext('2d'),d=a.createImageData(480,360);
 for(let i=0;i<d.data.length;i+=4){let v=noise(i+1741*j);let z=v>0?255:12;d.data[i]=z;d.data[i+1]=z;d.data[i+2]=z;d.data[i+3]=abs(v)*10}
 a.putImageData(d,0,0);a.drawImage(bit,0,0);textures.push(q)
 }}
 let st=floor(T*12);let tile=textures[0];for(let i=0;i<4;i++)for(let j=0;j<3;j++)c.drawImage(tile,i*480,j*360)
 for(let i=0;i<36;i++){let j=i+st*37;let x=hash(j)*1920,y=hash(j+3123)*1080;line(x,y,x+noise(j+31)*4,y+hash(j+876)*4,i%2?'#fff3b851':'#18072258',1+hash(j)*2)}
 let g=c.createRadialGradient(960,500,482,960,500,1170);g.addColorStop(0,'#120c1400');g.addColorStop(.7,'#120c1411');g.addColorStop(1,'#120c1455');box(-5,-5,1930,1090,g)
}
