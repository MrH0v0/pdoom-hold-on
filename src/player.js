// Keep the timeline usable even when the soundtrack is not installed.
;(() => {
  const $ = id => document.getElementById(id)
  const stage=$('the-show'), audio=$('song'), scrub=$('scrub'), button=$('toggle')
  const fps=30, duration=4700/fps
  let url='', running=false, elapsed=0, origin=0, last=-1, raf=0, timer
  function show(seconds) {
    elapsed=Math.max(0,Math.min(duration,seconds))
    const f=Math.min(4699, Math.floor(elapsed*fps+1e-5))
    if(f===last)return
    window.paintScore(f/fps)
    last=f
    scrub.value=String(f)
    $('clock').textContent=Math.floor(elapsed/60)+':'+String(Math.floor(elapsed%60)).padStart(2,'0')+' / 2:36'
  }
  function pause() {
    running=false
    cancelAnimationFrame(raf)
    audio.pause()
    button.textContent='播放 · Play'
    stage.classList.remove('running')
  }
  function tick() {
    if(!running)return
    show(url ? audio.currentTime : (performance.now()-origin)/1000)
    if(elapsed>=duration){pause();return}
    raf=requestAnimationFrame(tick)
  }
  function toggle() {
    if(running){pause();return}
    if(elapsed>=duration-1/fps || audio.ended)seek(0)
    running=true
    button.textContent='暂停 · Pause'
    stage.classList.add('running')
    origin=performance.now()-elapsed*1000
    if(url)audio.play().catch(err=>{if(err.name!=='AbortError')fail()})
    tick()
  }
  function seek(t) {
    show(t)
    origin=performance.now()-elapsed*1000
    if(url)audio.currentTime=elapsed
  }
  function fail(){
    pause()
    URL.revokeObjectURL(url)
    url=''
    audio.removeAttribute('src')
    audio.load()
    $('clock').textContent='音频不可用 · Audio error'
  }
  function reveal(){
    stage.classList.add('active')
    clearTimeout(timer)
    timer=setTimeout(()=>stage.classList.remove('active'),1600)
  }
  $('audioFile').onchange=e=>{
    const file=e.target.files[0]
    if(!file)return
    pause()
    if(url)URL.revokeObjectURL(url)
    audio.src=url=URL.createObjectURL(file)
    e.target.value=''
    e.target.blur()
    seek(0)
    toggle()
  }
  audio.onended=()=>{if(audio.duration>=duration-.08)show(duration);pause()}
  audio.onerror=()=>{if(url)fail()}
  stage.onpointermove=reveal
  button.onclick=()=>{button.blur();toggle()}
  $('gate').onclick=()=>{document.activeElement.blur();toggle();reveal()}
  scrub.oninput=()=>seek(Number(scrub.value)/fps)
  scrub.onchange=()=>scrub.blur()
  window.addEventListener('keydown',e=>{
    if(e.target.matches('input,button'))return
    if(e.code==='Space'){e.preventDefault();toggle();reveal()}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){seek(elapsed+(e.key==='ArrowLeft'?-5:5));reveal()}
  })
  window.addEventListener('hf-seek',e=>{pause();seek(e.detail.time)})
  show(0)
})()
