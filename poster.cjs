const fs=require('fs'),path=require('path')
process.chdir(__dirname)
fs.mkdirSync("review",{recursive:true})
const sk=require('@napi-rs/canvas')
const code=['ink','cast','world','one','two','three','four'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')
function art(ctx){
 c=ctx;c.lineJoin='round';c.lineCap='round';T=95.1;beat=3.02;bob=.17;hit=.23;amp=.84;frame=2853;
 town(1,393,417);alpha(.77);rays(965,596,29,1867,'#1b4c688c',.12,.45);pop()
 for(let i=0;i<16;i++){let a=TAU*i/16+.24;let r=691+noise(i)*64;within(945+r*cos(a),454+r*sin(a),1,a+1.571);
 tube([0,32,15,-167,-185,-172,-135,-387,7,-723,21,-626,83,-708],i%2?A:B,90,K)
 eye(-42,-163,.44,.46);pop()}
 glitter(44,Y,91,.83)
 within(1002,219,.91,-.043)
 text('I’m Upping My',-13,-151,120,C,SC,995,K,13)
 text('P(DOOM)',14,48,285,K,CO,1211,K,44)
 text('P(DOOM)',13,39,285,D,CO,1211,R,29)
 text('P(DOOM)',0,11,285,Y,CO,1211,K,21)
 spark(-552,-145,39,L,.32);spark(483,-149,31,L,.13);pop()
 pin(147,206,1.66,-.42);pin(1751,181,1.62,.52)
 linked(545,646,1.53,.16,1367,589,1.51,-.11,967,659,-.26,
  {pose:'idle',m:'grit',tilt:-.07,l:[-149,183,-2.14,'fist']},{m:'oh',r:[147,183,1.92,'fist']})
 spark(911,582,35,C,.14);spark(951,754,26,Y,.28);spark(996,579,31,L,.14)
 within(1086,926,1,-.084);box(-246,-60,492,124,J,SKY,8,34);text('HOLD ON  /  III',1,1,67,C,AR,429);pop()
 texture()
}
const a=sk.createCanvas(1920,1080)
new Function('ctx','Path2D','makeSurface',code+'\n;('+art.toString()+')(ctx)')(a.getContext('2d'),sk.Path2D,sk.createCanvas)
fs.writeFileSync('review/Hold-On.jpg',a.toBuffer('image/jpeg',92))
