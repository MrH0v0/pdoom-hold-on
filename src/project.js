function draw(ctx,time,quality=true){
 c=ctx;T=time;frame=Math.round(T*30);beat=T*2.2;hit=pow(1-frac(beat),4);bob=wave()
 ;[bass,amp,snap]=score[Math.min(score.length-1,Math.round(T*100))].map(a=>a/255)
 idx=cuts.findLastIndex(z=>frame>=Math.round(z[0]*30));let cue=cuts[idx];shot=cue[1];t=Math.max(0,T-cue[0]);u=sat(t/((cuts[idx+1]?.[0]||156.66667)-cue[0]))
 c.save();c.scale(c.canvas.width/W,c.canvas.height/H);c.lineCap='round';c.lineJoin='round';bg(K)
 within(0,0)
 if(!scenes[shot])throw Error('Missing cue '+shot)
 scenes[shot]()
 pop();if(quality)texture();c.restore()
}
if(typeof window!=='undefined'){
 const ctx=document.querySelector('#gate').getContext('2d',{alpha:false});
 window.paintScore=time=>draw(ctx,max(0,time));
 window.addEventListener('hf-seek',e=>window.paintScore(e.detail.time));
 if(window.gsap){
   const clock={s:0},tl=window.gsap.timeline({paused:true})
   tl.to(clock,{s:4700/30,duration:4700/30,ease:'none',onUpdate:()=>window.paintScore(clock.s)},0)
   window.__timelines=window.__timelines||{}
   window.__timelines['the-show']=tl
 }
 window.paintScore(0)
}
