'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const labels={Apps:'Launchpad',Files:'Files',About:'About me',Projects:'Projects',Skills:'Skills',Live:'Deployments',Ask:'Ask Rishav OS',Resume:'Résumé',Game:'Games',Contact:'Contact',Film:'Project reel',Excel:'Excel',Slides:'PowerPoint',Search:'Search',Help:'Help',Music:'Music',Notes:'Description',Education:'Education',Simple:'Classic view',GitHub:'GitHub',Kaggle:'Kaggle'}
const outside={Excel:'https://excel.cloud.microsoft/',Slides:'https://powerpoint.cloud.microsoft/',GitHub:'https://github.com/rishav-84ya',Kaggle:'https://www.kaggle.com/rishav84ya',Simple:'classic.html'}
const library=['About','Notes','Projects','Skills','Live','Education','Resume','Contact','Film','Game']
const colors={Projects:['67ccff','267aff'],Skills:['dbacff','9751ef'],Live:['79f7d5','04b69a'],About:['ffdb77','f99032'],Files:['86deff','128cff']}
const tiles={Apps:'68839c',Resume:'ff5444',Ask:'9459ff',Game:'764aff',Film:'f15486',Contact:'159dff',Music:'fe395d',Search:'477bcf',Excel:'14965b',Slides:'e66435',GitHub:'263557',Kaggle:'09a4de',Education:'415dde',Notes:'e0a229',Simple:'5c739f'}
const paths={
 About:'M32 24a6 6 0 1 0 .01 0M21 47q0-10 11-10t11 10Z',
 Projects:'m25 28-8 7 8 7m14-14 8 7-8 7m-4-18-6 22',
 Live:'M21 44h-1a6 6 0 0 1 0-12 11 11 0 0 1 22-1 7 7 0 0 1 1 14h-3m-9 2V32m-6 6 6-6 6 6',
 Skills:'M20 43V34m11 9V24m11 19V30',
 Files:'M20 27v4m23-4v4M21 40q11 10 22 0M34 20l-4 15h5v12',
 Ask:'M29 12Q27 32 10 34q17 1 19 19 2-18 19-19Q31 31 29 12ZM48 8l-2 7-7 2 7 2 2 7 2-7 6-2-6-2Z',
 Contact:'M11 18h42v29H11Zm0 0 21 17 21-17M11 47l15-16m27 16L38 31',
 Game:'M19 19q-7 0-10 21t15 3h16q18 18 15-3t-10-21ZM17 31h11m-6-5v11m17-3h1m6-6h1',
 Film:'M11 15h42v34H11ZM26 24l14 8-14 8Z',
 Resume:'M18 10h20l9 10v34H18Zm19 0v12h10M25 31h15m-15 8h15m-15 7h10',
 Notes:'M14 13h36v39H14ZM21 23h22m-22 9h22m-22 9h14',
 Search:'M43 26a16 16 0 1 1-32 0 16 16 0 0 1 32 0Zm-5 12 15 15',
 Music:'M25 43V18l23-5v26M25 42a7 6 0 1 1-14 0 7 6 0 1 1 14 0M48 38a7 6 0 1 1-14 0 7 6 0 1 1 14 0'}
let counter=0
function icon(k){
 const id='ic'+counter++,folder=colors[k],col=tiles[k]||'487ac5'
 const shape=folder?'<path fill="#c7eaff" d="M3 17Q3 9 10 9H24L31 15H55Q61 15 61 22V49H3Z"/><rect x="2" y="18" width="60" height="38" rx="6" stroke="#ffffff75" fill="url(#'+id+')"/>':'<rect x="3" y="3" width="58" height="58" rx="14" fill="url(#'+id+')" stroke="#ffffff85"/>'
 let detail=k==='Apps'?Array.from({length:9},(_,i)=>'<rect x="'+(12+14*(i%3))+'" y="'+(12+14*Math.floor(i/3))+'" width="11" height="11" rx="3" fill="#'+['5fffc3','ffd445','ff717f','75bfff','fafafa','d2a3ff','ffb240','77efff','f883b9'][i]+'"/>').join(''):paths[k]?'<path d="'+paths[k]+'" fill="'+(k==='Ask'?'white':'none')+'" stroke="'+(folder?'#07295888':'white')+'" stroke-width="'+(k==='Ask'?1:3.4)+'" stroke-linecap="round" stroke-linejoin="round"/>':'<text x="32" y="44" text-anchor="middle" fill="white" font-size="'+(k==='GitHub'?21:34)+'" font-weight="bold">'+({Excel:'X',Slides:'P',GitHub:'Git',Kaggle:'k',Education:'A',Simple:'↗'}[k]||'?')+'</text>'
 return '<svg class="icon" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="#'+(folder?folder[0]:col)+'"/><stop offset="1" stop-color="#'+(folder?folder[1]:col)+'"/><stop offset="1" stop-color="black"/></linearGradient></defs>'+shape+detail+'</svg>'
}
function tile(k,type){
 const title=labels[k],dock=type==='dock',tag=outside[k]?'a':'button'
 return '<'+tag+' aria-label="'+title+'" '+(outside[k]?'href="'+outside[k]+'" target="_blank" rel="noopener"':'data-app="'+k+'"')+' class="'+type+(['Excel','Slides','Contact','Resume','Music'].includes(k)&&dock?' secondary':'')+'">'+icon(k)+(dock?'<label>'+title+'</label>':title)+'</'+tag+'>'
}
const tilesFor=(list,kind='file')=>list.map(k=>tile(k,kind)).join('')
$('#left').innerHTML=tilesFor(['About','Projects','Skills','Live'],'shortcut')
$('#right').innerHTML=tilesFor(['Resume','Film','Game','Contact'],'shortcut')
$('#dock').innerHTML=tilesFor(['Apps','Files','Ask','Resume','Contact','Excel','Slides'],'dock')+'<hr>'+tilesFor(['Game','Film','Music','Search'],'dock')
function clock(){
 const now=new Date()
 $('time').textContent=now.toLocaleString('en-US',innerWidth<741?{hour:'numeric',minute:'2-digit'}:{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})
}
clock();setInterval(clock,10000)
for(let i=0;i<60;i++){
 const b=document.createElement('b')
 b.style.cssText='left:'+Math.random()*98+'%;top:'+Math.random()*28+'%;animation-delay:-'+Math.random()*4+'s'
 $('#stars').append(b)
}
const music=$('#music')
music.volume=.35
function toggleMusic(){if(music.paused)music.play().catch(()=>openApp('Music'));else music.pause()}
music.onplaying=music.onpause=()=>{
 $('#waves').setAttribute('d',music.paused?'m16 9 6 6m0-6-6 6':'M16 8q5 4 0 8m3-11q8 7 0 14')
 $('#sound').setAttribute('aria-label',music.paused?'Play music':'Pause music')
 $('#sound').title=music.paused?'Play music':'Pause music'
 const ctrl=$('[data-action="music"]');if(ctrl)ctrl.textContent=music.paused?'Play':'Pause'
}
$('#sound').onclick=toggleMusic
const desk=$('#windows'),wins=new Map()
let z=1
function updateDock(){
 for(const el of all('#dock [data-app]'))el.classList.toggle('running',wins.has(el.dataset.app))
}
function focusWin(w){
 updateDock()
 for(const other of wins.values())other.classList.remove('active')
 w.hidden=false;w.style.zIndex=++z;w.classList.add('active')
}
function limit(w,x,y){
 w.style.left=Math.max(0,Math.min(desk.clientWidth-w.offsetWidth,x))+'px'
 w.style.top=Math.max(0,Math.min(desk.clientHeight-w.offsetHeight,y))+'px'
}
function hide(w){
 w.querySelector('video')?.pause();w.hidden=true
}
function dispose(w){
 hide(w);clearInterval(w.timer);wins.delete(w.dataset.key);w.remove();updateDock()
}
function makeWindow(k,name){
 const w=document.createElement('section')
 w.dataset.key=k;w.className='window';w.role='dialog';w.setAttribute('aria-label',name)
 w.innerHTML='<div class="bar"><div class="traffic">'+['Close','Minimize','Maximize'].map((v,i)=>'<button aria-label="'+v+'" title="'+v+'"><span>'+['×','−','+'][i]+'</span></button>').join('')+'</div><strong></strong></div><div class="body"></div>'
 const bar=w.firstChild
 bar.lastChild.textContent=name
 desk.append(w)
 const offset=(wins.size%4)*22
 limit(w,(desk.clientWidth-w.offsetWidth)/2+offset,(desk.clientHeight-w.offsetHeight)/2+offset)
 const [close,min,max]=bar.querySelectorAll('button')
 close.onclick=()=>dispose(w);min.onclick=()=>hide(w)
 function expand(){w.classList.toggle('full');max.title=w.classList.contains('full')?'Restore':'Maximize';max.setAttribute('aria-label',max.title)}
 max.onclick=expand;bar.ondblclick=e=>{if(!e.target.closest('button'))expand()}
 w.onpointerdown=()=>focusWin(w)
 w.onfocusin=()=>{if(!w.classList.contains('active'))focusWin(w)}
 bar.onpointerdown=e=>{
 if(e.target.closest('button')||w.classList.contains('full')||innerWidth<=740)return
 const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop
 bar.setPointerCapture(e.pointerId)
 bar.onpointermove=v=>limit(w,v.clientX-x,v.clientY-y)
 bar.onlostpointercapture=()=>bar.onpointermove=null
 }
 wins.set(k,w);focusWin(w)
 return w
}
window.addEventListener('resize',()=>{clock();for(const w of wins.values())if(!w.hidden&&!w.classList.contains('full'))limit(w,w.offsetLeft,w.offsetTop)})
function desktop(){wins.forEach(hide)}
$('#hide').onclick=desktop
$('#homeKey').onclick=desktop
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener">'+escapeText(title)+'</a>'
const openBtn=(key,text,style='inline')=>'<button class="'+style+'" data-app="'+key+'">'+escapeText(text)+'</button>'
const row=(key,k,name,desc='')=>'<button class="row" data-app="'+key+'">'+icon(k)+'<span><b>'+escapeText(name)+'</b>'+escapeText(desc)+'</span></button>'
let projects=[],skills=[],doc
const data=fetch('classic.html').then(r=>{if(!r.ok)throw Error();return r.text()}).then(html=>{
 doc=new DOMParser().parseFromString(html,'text/html')
 projects=[...doc.querySelectorAll('#catalog li')].map((li,i)=>{
 const a=li.querySelector('h3 a'),live=li.querySelector('.actions a:nth-child(2)')
 return {i,name:a.textContent,repo:a.getAttribute('href'),live:live?.getAttribute('href'),desc:li.querySelector('p').textContent,topic:li.dataset.topic}
 })
 skills=[...doc.querySelectorAll('#skills p')].map((p,i)=>({i,name:p.firstChild.textContent,desc:p.lastChild.textContent}))
 if(projects.length<1)throw Error()
 return true
}).catch(()=>false)
const files=list=>'<div class="files">'+tilesFor(list)+'</div>'
const intro='I’m Rishav Chaurasiya, a computer science and engineering student at Echelon Institute of Technology. I build AI tools, analyze data and develop multiplayer games for Android.'
const contact='<div class="actions">'+link('mailto:chaurasiyarishav1@gmail.com','Email Rishav')+link('https://www.linkedin.com/in/rishav-chaurasiya-3517a7380/','LinkedIn')+link(outside.GitHub,'GitHub')+link(outside.Kaggle,'Kaggle')+'</div>'
function projectPage(p){
 const extra=[...doc.querySelectorAll('#work article')].find(x=>x.querySelector('a')?.getAttribute('href')===p.repo)
 return '<small>'+escapeText(p.topic)+'</small><h2>'+escapeText(p.name)+'</h2><p>'+escapeText(extra?.querySelector('p')?.textContent||p.desc)+'</p>'+(extra?.querySelector('details p')?.outerHTML||'')+'<div class="actions">'+link(p.repo,'View source')+(p.live?link(p.live,p.name==='RIVA'?'Open demo (sign-in required)':'Open website'):'')+openBtn('Ask','Ask about this project','chip')+'</div>'
}
function directory(body,k){
 const live=k==='Live',search=k==='Search'
 let topic=''
 body.innerHTML='<input type="search" aria-label="Search" placeholder="'+(search?'Search files, projects and skills':'Search projects')+'"><div class="actions"></div><div class="results"></div>'
 const input=body.firstChild,filters=body.children[1],out=body.lastChild
 function refresh(){
 const q=input.value.toLowerCase().trim()
 let results=''
 if(live&&(!q||'portfolio'.includes(q)))results+='<div class="box"><b>Rishav OS</b>'+link(location.origin,'Portfolio website')+'</div>'
 if(search){
 results+=Object.keys(labels).filter(i=>!outside[i]&&i!=='Search'&&labels[i].toLowerCase().includes(q)).map(i=>row(i,i,labels[i])).join('')
 results+=skills.filter(s=>(s.name+s.desc).toLowerCase().includes(q)).map(s=>row('s'+s.i,'Skills',s.name)).join('')
 }
 results+=projects.filter(p=>(!live||p.live)&&(!topic||p.topic===topic)&&q.split(/\s+/).every(term=>(p.name+' '+p.desc+' '+p.topic+' '+p.repo).toLowerCase().split(/[^a-z0-9+#]+/).some(word=>word.startsWith(term)))).map(p=>'<div class="box"><small>'+escapeText(p.topic)+'</small><b>'+escapeText(p.name)+'</b><p>'+escapeText(p.desc)+'</p><div class="actions">'+openBtn('p'+p.i,'Details')+link(p.repo,'GitHub')+(p.live?link(p.live,p.i===0?'Demo · login required':'Website'):'')+'</div></div>').join('')
 out.innerHTML=results||'<p>No matches. Try another search.</p>'
 }
 if(!search&&!live)for(const t of ['',...new Set(projects.map(p=>p.topic))]){
 const btn=document.createElement('button');btn.className='chip'+(!t?' selected':'');btn.textContent=t||'All'
 btn.onclick=()=>{filters.querySelector('.selected').classList.remove('selected');btn.classList.add('selected');topic=t;refresh()};filters.append(btn)
 }
 input.oninput=refresh;refresh();if(search)input.focus()
}
function chat(body){
 body.classList.add('chat')
 body.innerHTML='<div class="log" role="log" aria-live="polite"></div><div class="suggestions"></div><form class="composer"><input aria-label="Ask about Rishav" maxlength="300" placeholder="Ask about a project or skill…" required><button class="submit">Send</button></form>'
 const [log,buttons,form]=body.children,input=form.firstChild
 let last=null
 function message(html,mine=false){
 const div=document.createElement('div');div.className='reply'+(mine?' mine':'')
 div.innerHTML=html;log.append(div);log.scrollTop=div.getBoundingClientRect().top-log.getBoundingClientRect().top+log.scrollTop-12
 }
 function answer(q){
 const lists=arr=>arr.map(p=>openBtn('p'+p.i,p.name)).join('')
 const match=(/v44|b44/.test(q)?projects[11]:null)||projects.find(p=>q.includes(p.name.toLowerCase()))||projects.find(p=>p.name.toLowerCase().split(' ')[0].length>3&&q.includes(p.name.toLowerCase().split(' ')[0]))||(/ipl|cricket/.test(q)?projects[2]:/computer vision|tracking/.test(q)?projects[1]:/v44/.test(q)?projects[11]:/v45/.test(q)?projects[10]:null)
 if(match)last=match
 const p=match||(/this|it\b|that|इस/.test(q)?last:null)
 if(/deploy|live|hosted|डिप्लॉय|लाइव|demo/.test(q)){
 if(p)return p.live?link(p.live,p.name+(p.i===0?' · sign-in required':'')):'No public demo listed. '+link(p.repo,'Open GitHub')
 return 'These projects have websites. RIVA needs sign-in.'+projects.filter(x=>x.live).map(x=>'<div>'+link(x.live,x.name)+'</div>').join('')+link(location.origin,'This portfolio')
 }
 if(p)return projectPage(p).replace(openBtn('Ask','Ask about this project','chip'),'')
 if(/skill|stack|language|स्किल|कौशल|tools/.test(q))return 'Explore these skill files.'+skills.map(s=>openBtn('s'+s.i,s.name)+'<p>'+escapeText(s.desc)+'</p>').join('')
 if(/contact|email|hire|linkedin|संपर्क/.test(q))return contact
 if(/resume|résumé|cv\b|रिज्यूम/.test(q))return openBtn('Resume','Open résumé')
 if(/educat|college|degree|certif|पढ़ाई/.test(q))return 'B.Tech in Computer Science and Engineering, expected July 2027. DataCamp Certified Data Analyst Associate.'+openBtn('Education','Education and certificates')
 if(/game|गेम/.test(q))return lists(projects.filter(x=>x.topic==='Games'))+openBtn('Game','Play Pixel Rush')
 if(/data science|data analysis|analytics/.test(q))return 'Data projects'+lists([projects[2],projects[3],projects[7]])+openBtn('s3','Data analysis skills')
 if(/machine learning|deep learning|ai projects/.test(q))return 'AI and machine learning'+lists(projects.filter(x=>x.topic==='AI & ML'))
 if(/project|repo|work|प्रोजेक्ट|परियोजना/.test(q))return 'Here are the public repositories. Select one for details.'+lists(projects)
 if(/about|rishav|who|रिशव|कौन/.test(q))return intro+openBtn('About','About Rishav')
 const s=skills.find(x=>q.length>1&&x.desc.toLowerCase().split(', ').some(term=>term.length>2&&q.includes(term)))
 if(s)return openBtn('s'+s.i,s.name)+escapeText(s.desc)
 return 'I can look up this portfolio. Try “List projects”, “What is RIVA?”, “Skills” or “Live demos”.'
 }
 function send(t){if(!t.trim())return;message(escapeText(t),true);input.value='';message(answer(t.toLowerCase().trim()))}
 for(const v of ['Projects','Skills','Live demos','Games','Contact']){
 const b=document.createElement('button');b.className='chip';b.textContent=v;b.onclick=()=>send(v);buttons.append(b)
 }
 message('<small>✦ PORTFOLIO ASSISTANT</small><p>Ask me about Rishav’s work. I use predefined answers from this site. Questions stay in this window.</p>')
 form.onsubmit=e=>{e.preventDefault();send(input.value)}
 body.ask=send
}
function game(w,body){
 body.innerHTML='<small>ARCADE</small><h2>Pixel Rush</h2><p>Hit the lit tile before it moves. Tap a tile or press 1–9.</p><div id="stats" role="status">Score 0 · 15 seconds</div><div id="pad"></div><button class="submit">Start game</button>'
 const pad=body.querySelector('#pad'),stats=body.querySelector('#stats'),start=body.querySelector('.submit')
 let score=0,target=-1,end,next
 function move(){
 let old=target
 do{target=Math.floor(Math.random()*9)}while(target===old)
 Array.from(pad.children).forEach((el,i)=>el.classList.toggle('hot',i===target))
 next=Date.now()+Math.max(450,1050-score*25)
 }
 function tick(){
 const left=Math.ceil((end-Date.now())/1000)
 if(left<=0){clearInterval(w.timer);target=-1;stats.textContent='Final score '+score;start.textContent='Play again';for(const b of pad.children){b.disabled=true;b.className=''}return}
 if(Date.now()>=next)move()
 stats.textContent='Score '+score+' · '+left+'s'
 }
 w.hit=i=>{if(target===i&&Date.now()<end){score++;move();tick()}}
 for(let i=0;i<9;i++){
 const tile=document.createElement('button');tile.textContent=i+1;tile.disabled=true;tile.onclick=()=>w.hit(i);pad.append(tile)
 }
 start.onclick=()=>{clearInterval(w.timer);score=0;end=Date.now()+15000;start.textContent='Restart';for(const b of pad.children)b.disabled=false;move();tick();w.timer=setInterval(tick,90)}
}
async function openApp(k,question){
 if(outside[k])return
 if(!await data){location.href='classic.html';return}
 const p=/^p\d+$/.test(k)?projects[Number(k.slice(1))]:null
 const s=/^s\d+$/.test(k)?skills[Number(k.slice(1))]:null
 const name=labels[k]||p?.name||s?.name
 if(!name)return
 let w=wins.get(k)
 if(k==='Apps'&&w){dispose(w);w=null}
 if(w){focusWin(w);limit(w,w.offsetLeft,w.offsetTop);if(question)w.lastChild.ask(question);return}
 w=makeWindow(k,name)
 const body=w.lastChild
 if(p)body.innerHTML=projectPage(p)
 else if(s)body.innerHTML='<small>SKILLS / '+escapeText(s.name.toUpperCase())+'</small><h2>'+escapeText(s.name)+'</h2><p>'+escapeText(s.desc)+'</p><h3>Related projects</h3>'+[ [0,8,10],[1,2,4],[0],[2,3,7],[8,0,16],[17,0] ][s.i].map(i=>row('p'+i,'Projects',projects[i].name,projects[i].desc)).join('')
 else switch(k){
 case 'Files':body.innerHTML='<h2>Portfolio files</h2>'+files(library);break
 case 'Apps':body.innerHTML='<button class="chip" data-home>Show desktop</button><div class="actions">'+[...wins.entries()].filter(([id])=>id!=='Apps').reverse().map(([id,v])=>openBtn(id,v.getAttribute('aria-label'),'chip')).join('')+'</div><h3>All apps</h3>'+files([...library,'Ask','Search','Excel','Slides','Kaggle','GitHub','Music','Simple','Help']);break
 case 'About':body.innerHTML='<img src="avatar.webp" class="profile" alt="Rishav"><small>OPEN TO INTERNSHIPS</small><h2>Rishav Chaurasiya</h2><p>'+intro+'</p><p>Faridabad, India · From Birgunj, Nepal</p>'+contact+files(['Resume','Skills','Education','Notes']);break
 case 'Notes':body.innerHTML='<h2>What I build</h2>'+[...doc.querySelectorAll('#about>p')].slice(0,2).map(n=>n.outerHTML).join('')+files(['Projects','Live','Film']);break
 case 'Education':body.innerHTML=doc.querySelector('#about').innerHTML.split('<h3>Education</h3>').pop();break
 case 'Skills':body.innerHTML='<h2>Skill files</h2>'+skills.map(s=>row('s'+s.i,'Notes',s.name,s.desc.split(', ').slice(0,3).join(', '))).join('');break
 case 'Projects':case 'Live':case 'Search':directory(body,k);break
 case 'Resume':body.classList.add('viewer');body.innerHTML='<iframe title="Rishav’s résumé" src="resume.html"></iframe>';break
 case 'Film':music.pause();body.classList.add('viewer');body.innerHTML='<video controls playsinline src="work.mp4" poster="arena.webp"></video>';body.firstChild.play().catch(()=>{});break
 case 'Music':body.innerHTML='<img src="studio.webp" style="width:100%;border-radius:13px" alt="Night studio"><h2>Studio nights</h2><p>Original instrumental loop · 24 seconds</p><button class="submit" data-action="music">'+(music.paused?'Play':'Pause')+'</button>';body.querySelector('button').onclick=toggleMusic;break
 case 'Contact':body.innerHTML='<h2>Get in touch</h2><p>I’m looking for internships in data science, machine learning and game development.</p>'+link('mailto:chaurasiyarishav1@gmail.com','chaurasiyarishav1@gmail.com')+contact+files(['Resume','Kaggle','GitHub']);break
 case 'Ask':chat(body);if(question)body.ask(question);break
 case 'Game':game(w,body);break
 case 'Help':body.innerHTML='<h2>Explore Rishav OS</h2><p>Select a folder to open it. On laptops, drag a title bar or resize from the bottom right. The red, yellow and green controls close, minimize and maximize. Select the same icon or use the app switcher to reopen a window.</p><p>Press Ctrl or ⌘ + K to search and Escape to minimize. Excel and PowerPoint open Microsoft’s web apps in a separate tab and may ask you to sign in.</p>'+files(['Apps','Ask','Simple']);break
 }
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-home]'))return desktop()
 const btn=e.target.closest('[data-app]')
 if(!btn)return
 const key=btn.dataset.app
 if(btn.closest('.window')?.dataset.key==='Apps')hide(btn.closest('.window'))
 const parent=btn.closest('.window')?.dataset.key
 const question=key==='Ask'&&parent?.startsWith('p')?'What is '+projects[Number(parent.slice(1))].name+'?':null
 openApp(key,question)
})
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openApp('Search');return}
 const w=[...wins.values()].filter(v=>!v.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
 if(!w)return
 if(e.key==='Escape')hide(w)
 if(w.hit&&!e.repeat&&/^[1-9]$/.test(e.key)&&e.target.tagName!=='INPUT')w.hit(Number(e.key)-1)
})
if(location.hash)location.replace('classic.html'+location.hash)
