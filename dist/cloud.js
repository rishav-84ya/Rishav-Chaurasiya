const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d'), button=document.querySelector('#motion')
const {sin,cos,PI}=Math, tau=PI*2
let spin=.35, tilt=.24, drag, last=0, visible=true, play=!matchMedia('(prefers-reduced-motion: reduce)').matches
// Sweep a ring along a trefoil, using the local tangent for orientation.
function knot(t){return [sin(t)+2*sin(t*2),cos(t)-2*cos(t*2),-sin(t*3)]}
const dots=[],stars=Array.from({length:420},()=>[Math.random(),Math.random(),Math.random()])
for(let i=0;i<390;i++){
 const t=i*tau/390, [x,y,z]=knot(t), [a,b,c]=knot(t+.001).map((v,j)=>v-[x,y,z][j])
 const h=Math.hypot(a,b),l=Math.hypot(h,c)
 for(let j=0;j<54;j++){
  const u=j*tau/54+t*3,r=.62+.06*sin(6*t+3*u),s=r*sin(u),q=r*cos(u)
  dots.push([x-q*b/h-s*a*c/h/l,y+q*a/h-s*b*c/h/l,z+s*h/l,cos(u*3+t*5),j])
 }
}
function resize(){
 const ratio=Math.min(devicePixelRatio,2)
 canvas.width=canvas.clientWidth*ratio;canvas.height=canvas.clientHeight*ratio
 draw()
}
function draw(){
 const w=canvas.width,h=canvas.height,m=Math.min(w,h), k=m/7.95
 ctx.clearRect(0,0,w,h)
 ctx.fillStyle='#a4edff'
 for(const [x,y,v] of stars){
  ctx.globalAlpha=v*.65
  ctx.fillRect(x*w,y*h,v*m/360,v*m/360)
 }
 const ca=cos(spin),sa=sin(spin),cb=cos(tilt),sb=sin(tilt)
 ctx.globalCompositeOperation='lighter'
 const shades=['#1956ea','#167cf5','#00a3ed','#00bada','#00d9ab','#28f9ae','#88ffcc']
 for(const [x,y,z,f,j] of dots){
  const a=x*ca+z*sa,b=z*ca-x*sa,d=y*sb+b*cb,v=y*cb-b*sb
  const scale=k*(1+d*.045),X=w*.5+a*scale,Y=h*.49-v*scale
  const light=Math.min(1,Math.max(.1,.62+d*.13+f*.16))
  ctx.globalAlpha=light
  ctx.fillStyle=shades[Math.min(6,Math.max(0,Math.floor(3.6+v*.7-a*.5+f)))]
  const size=m*(.0012+.0022*light)
  ctx.fillRect(X,Y,size,size)
  if(j%6===0){ctx.globalAlpha=light*.07;ctx.fillRect(X-size,Y-size,3*size,3*size)}
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function loop(now){
 if(play&&visible&&!drag&&now-last>32){spin+=Math.min(45,now-last)*.00022;last=now;draw()}
 requestAnimationFrame(loop)
}
function label(){button.textContent=play?'Ⅱ':'▷';button.setAttribute('aria-label',play?'Pause animation':'Play animation')}
button.onclick=()=>{play=!play;label()}
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){spin+=(e.clientX-drag[0])*.01;tilt+=(e.clientY-drag[1])*.01;drag=[e.clientX,e.clientY];draw()}}
canvas.onlostpointercapture=()=>drag=null
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas)
window.addEventListener('resize',resize)
label();resize();requestAnimationFrame(loop)
const net=document.querySelector('#network')
let edges='',nodes='',prev=[]
for(const [i,n] of [3,5,7,5,3].entries()){
 const layer=[]
 for(let j=0;j<n;j++){
  const x=62+i*99,y=117+(j-(n-1)/2)*30
  for(const [a,b] of prev)edges+='<line x1="'+a+'" y1="'+b+'" x2="'+x+'" y2="'+y+'" stroke="#4be5e6" opacity=".29"/>'
  layer.push([x,y])
  nodes+='<circle cx="'+x+'" cy="'+y+'" r="11" fill="#3fffff22"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="'+(i<2?'#64baff':'#73ffcc')+'"/>'
 }
 prev=layer
}
net.innerHTML=edges+nodes

const filterForm=document.querySelector('#filter')
const query=document.querySelector('#query')
const topic=document.querySelector('#topic')
const entries=[...document.querySelectorAll('#catalog li')]
function filterProjects(){
 const terms=query.value.toLowerCase().trim().split(/\s+/)
 let matches=0
 for(const row of entries){
  const data=(row.dataset.name+' '+row.textContent).toLowerCase()
  row.hidden=!!(topic.value && row.dataset.topic!==topic.value)||!terms.every(term=>data.includes(term))
  if(!row.hidden) matches++
 }
 document.querySelector('#count').textContent=matches?matches+' of '+entries.length+' repositories':'No matches. Try a different topic or clear the search.'
}
filterForm.hidden=false
filterForm.oninput=filterProjects
filterForm.onreset=()=>setTimeout(filterProjects,0)
filterForm.onsubmit=event=>event.preventDefault()
document.querySelector('#lab details').addEventListener('toggle',resize)
const select=s=>document.querySelector(s)
const stopMotion=select('#stop')
function motion(paused){
 document.body.classList.toggle('still',paused)
 stopMotion.textContent=paused?'▷':'Ⅱ'
 stopMotion.setAttribute('aria-label',paused?'Play motion':'Pause motion')
 play=!paused;label()
}
motion(!play)
stopMotion.onclick=()=>motion(!document.body.classList.contains('still'))
for(let i=0;i<85;i++){
 const star=document.createElement('b')
 star.style.cssText='left:'+Math.random()*99+'%;top:'+Math.random()*38+'%;animation-delay:-'+Math.random()*4+'s'
 select('#sky').append(star)
}
const music=select('#music'),sound=select('#sound'),film=select('dialog'),video=select('video')
music.volume=.45
function soundLabel(){
 sound.setAttribute('aria-pressed',String(!music.paused))
 sound.lastElementChild.textContent=music.paused?'Sound off':'Sound on'
}
music.onplaying=music.onpause=soundLabel
sound.onclick=()=>music.paused?music.play().catch(()=>sound.lastElementChild.textContent='Retry sound'):music.pause()
let resumeMusic=false
function showFilm(time){
 resumeMusic=!music.paused
 music.pause()
 film.showModal()
 video.currentTime=time
 video.volume=.6
 video.play().catch(()=>{})
}
select('#watch').onclick=()=>showFilm(0)
select('.gameFilm').onclick=()=>showFilm(12)
select('#closeFilm').onclick=()=>film.close()
film.onclose=()=>{video.pause();if(resumeMusic)music.play().catch(soundLabel)}
const tiles=select('#tiles'),start=select('#start'),score=select('#score')
let target=-1,points=0,until,moveAt,timer
function nextPixel(){
 const old=target
 do{target=Math.floor(Math.random()*9)}while(target===old)
 Array.from(tiles.children).forEach((tile,i)=>{
 tile.classList.toggle('target',i===target)
 tile.textContent=(i===target?'◆ ':'')+(i+1)
 })
 moveAt=performance.now()+Math.max(460,1050-points*26)
}
function hit(i){
 if(target===i&&performance.now()<until){points++;nextPixel();tick()}
}
for(let i=0;i<9;i++){
 const tile=document.createElement('button')
 tile.disabled=true;tile.textContent=i+1;tile.onclick=()=>hit(i);tiles.append(tile)
}
function tick(){
 const now=performance.now(),left=Math.ceil((until-now)/1000)
 if(left<=0){
 clearInterval(timer);target=-1
 for(const [i,tile] of Array.from(tiles.children).entries()){tile.disabled=true;tile.className='';tile.textContent=i+1}
 score.textContent='Final score '+points;start.textContent='Play again';return
 }
 if(now>=moveAt)nextPixel()
 score.textContent='Score '+points+' · '+left+'s'
}
start.onclick=()=>{
 clearInterval(timer);points=0;until=performance.now()+15000
 for(const tile of tiles.children)tile.disabled=false
 start.textContent='Restart';nextPixel();tick();timer=setInterval(tick,80)
}
document.addEventListener('keydown',e=>{
 if(target>=0&&!film.open&&!e.repeat&&/^[1-9]$/.test(e.key)&&!e.target.matches('input,select'))hit(Number(e.key)-1)
})
