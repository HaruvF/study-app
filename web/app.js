const root=document.querySelector('main')
let course,topics,size,all,state,screen,key
function openCourse(index){
 course=courses[index]
 topics=course.topics
 size=topics[0].items.length
 all=topics.flatMap((t,i)=>t.items.map((_,j)=>i*size+j))
 key='study'+(index+1)
 state=JSON.parse(localStorage.getItem(key)||'{"history":[],"last":{}}')
 localStorage.setItem('currentCourse',index)
 home()
}
const item=id=>topics[Math.floor(id/size)].items[id%size]
const title=t=>t<0?'All topics':topics[t].title
const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const option=(id,j)=>j<0?item(id)[1-j]:item(j)[1]
const label=()=>course.suggested?'Suggested answer':'Correct answer'
function save(){localStorage.setItem(key,JSON.stringify(state))}
function subjects(){
 show('subjects','<header><button class="plain" onclick="home()">‹ Back</button><em>Study</em></header><h1>Subjects</h1>'+courses.map((c,i)=>{
  const progress=JSON.parse(localStorage.getItem('study'+(i+1))||'{}')
  const count=c.topics.reduce((n,t)=>n+t.items.length,0)
  return '<button class="row" onclick="openCourse('+i+')"><div><strong>'+esc(c.name)+'</strong><br><small>'+c.topics.length+' topics · '+Object.keys(progress.last||{}).length+'/'+count+' seen'+(progress.active?' · In progress':'')+'</small></div>›</button>'
 }).join(''))
}
function show(name,html){screen=name;root.innerHTML=html;window.scrollTo(0,0)}
function pool(t){return all.filter(id=>t<0||Math.floor(id/size)===t)}
function stats(t){
 const ids=pool(t), counts=[1,0,2].map(n=>ids.filter(id=>state.last[id]===n).length)
 const [c,w,s]=counts
 return '<div class="track">'+counts.map(n=>'<i style="width:'+100*n/ids.length+'%"></i>').join('')+'</div><small>'+ (c+w+s? (c+w?Math.round(100*c/(c+w))+'% correct · ':'')+(c+w+s)+'/'+ids.length+' seen · '+s+' skipped':'0/'+ids.length+' seen')+'</small>'
}
const back='<header><button class="plain" onclick="home()">‹ Course</button><em>Study</em></header>'
function home(){
 const a=state.active
 show('home',`<header><button class="plain" onclick="subjects()">◈ &nbsp; Subjects ⌄</button><button class="plain" onclick="historyView()">History ↗</button></header>
 <h1>${esc(course.name)}</h1>${course.suggested?'<p class="muted">Practice with suggested answer cues. The original prompts have no answer key. Check these summaries against your notes.</p>':''}
 ${a?`<button class="primary" onclick="quiz()">Resume quiz · ${a.answers.length}/${a.ids.length} complete →</button>`:''}
 <section class="hero"><svg viewBox="0 0 120 120" fill="none" stroke="#d6f595">${Array.from({length:13},(_,i)=>`<ellipse cx="60" cy="60" rx="22" ry="54" transform="rotate(${i*14} 60 60)"/>`).join('')}</svg>
 <em>Course progress</em><h2>${Object.keys(state.last).length} / ${all.length}</h2>${stats(-1)}
 <button class="lime" onclick="setup(-1)">Mixed quiz &nbsp; ↗</button></section>
 <div class="row"><h2>Topics</h2><small>${topics.length} topics · ${size} each</small></div>
 ${topics.map((t,i)=>`<button class="row" onclick="setup(${i})"><span class="num">${String(i+(course===courses[4]?2:1)).padStart(2,"0")}</span><div class="grow"><strong>${esc(t.title)}</strong>${stats(i)}</div>›</button>`).join('')}
 <p class="muted">Bars show the latest result for each question. Green means correct, red means wrong and yellow means skipped. Accuracy excludes skips.</p>`)
}
function setup(t){
 show('setup',back+`<em>${t<0?'Mixed quiz':'Topic '+(t+1)}</em><h1>${esc(title(t))}</h1>${stats(t)}
 <h2>How many questions?</h2><p class="muted">Random selection from ${pool(t).length} questions. Review your answers at the end.</p>
 ${state.active?'<p>Starting a new quiz replaces your unfinished quiz. Recorded answers stay in your progress.</p>':''}
 ${[10,20].map(n=>`<button class="primary" onclick="start(${t},${n})">Start ${n} questions →</button>`).join('')}`)
}
function shuffle(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function choices(id){
 if(item(id).length===5)return shuffle([id,-1,-2,-3])
 const answer=item(id)[1], words=x=>new Set(x.toLowerCase().match(/[a-z]{5,}/g)||[])
 const terms=words(item(id).join(' ')), seen=new Set([answer.toLowerCase()])
 const options=pool(Math.floor(id/size)).filter(j=>{
  let a=item(j)[1].toLowerCase()
  if(seen.has(a))return false
  seen.add(a);return true
 }).map(j=>({j,score:[...words(item(j).join(' '))].filter(w=>terms.has(w)).length-Math.abs(Math.log(item(j)[1].length/answer.length))+Math.random()*2}))
 return shuffle([id,...options.sort((a,b)=>b.score-a.score).slice(0,3).map(o=>o.j)])
}
function start(t,n){
 const ids=shuffle(pool(t)).slice(0,n)
 state.active={t,ids,options:ids.map(choices),answers:[],pick:null}
 save();quiz()
}
function quiz(){
 const a=state.active,k=a.answers.length,id=a.ids[k]
 show('quiz',`<header><button class="plain" onclick="home()">‹ Save & exit</button>${k+1} / ${a.ids.length}</header>
 <div class="track"><i style="width:${100*k/a.ids.length}%"></i></div><p><em>Topic ${(course===courses[4]?2:1)+Math.floor(id/size)}</em></p>
 <h2>${esc(item(id)[0])}</h2>
 ${a.options[k].map((j,i)=>`<button class="choice" aria-pressed="false" onclick="selectAnswer(${j})"><b>${'ABCD'[i]}</b><span>${esc(option(id,j))}</span></button>`).join('')}
 <button id="submit" class="primary" onclick="answer(false)">${k+1===a.ids.length?'See results':'Next question →'}</button>
 <div class="center"><button class="plain" onclick="answer(true)">Not sure · Skip</button></div>`)
 selectAnswer(a.pick)
}
function selectAnswer(j){
 const a=state.active;a.pick=j
 document.querySelectorAll('.choice').forEach((el,i)=>{
 const on=a.options[a.answers.length][i]===j
 el.classList.toggle('selected',on);el.setAttribute('aria-pressed',String(on))
 })
 document.querySelector('#submit').disabled=j===null;save()
}
function answer(skip){
 const a=state.active,id=a.ids[a.answers.length],j=skip?null:a.pick
 a.answers.push(j);a.pick=null;state.last[id]=j===null?2:+(j===id)
 if(a.answers.length<a.ids.length){save();quiz();return}
 delete a.options;a.date=Date.now();state.history.unshift(a);delete state.active;save();review(0)
}
function score(a){return a.ids.filter((id,i)=>id===a.answers[i]).length}
function historyView(){
 show('history',back+'<h1>Quiz history</h1>'+(state.history.map((a,i)=>`<button onclick="review(${i})"><strong>${score(a)}/${a.ids.length} · ${esc(title(a.t))}</strong><br><small>${new Date(a.date).toLocaleString()}</small></button>`).join('')||'Your completed quizzes will appear here.'))
}
function review(i){
 const a=state.history[i],c=score(a),s=a.answers.filter(x=>x===null).length
 show('review',back+`<em>Quiz results</em><h2>${esc(title(a.t))}</h2><section class="hero"><div class="big">${c} / ${a.ids.length}</div>${c} correct · ${a.ids.length-c-s} wrong · ${s} skipped</section>
 ${a.ids.length-c-s?'<button class="lime" onclick="copyMistakes('+i+',this)">Copy mistakes for AI</button>':''}
 <button class="primary" onclick="setup(${a.t})">New quiz</button><h2>Answer review</h2>`+
 a.ids.map((id,k)=>{
 const j=a.answers[k],ok=id===j
 return `<article class="card"><em class="${ok?'good':j===null?'skip':'bad'}">${k+1} · ${ok?'Correct':j===null?'Skipped':'Wrong'}</em><p><strong>${esc(item(id)[0])}</strong></p>
 ${!ok&&j!==null?`<p class="bad">Your answer — ${esc(option(id,j))}</p>`:''}
 <p class="good">${label()} — ${esc(item(id)[1])}</p></article>`
 }).join('')+back)
}
function goBack(){if(screen==='home')return false;home();return true}
function mistakes(a){
 const lines=['I am studying '+course.name+'. For each mistake, explain why my choice is wrong, explain the answer and give a memory tip.'+(course.suggested?' Check the suggested answers for accuracy first.':'')]
 a.ids.forEach((id,k)=>{
  const j=a.answers[k]
  if(j!==null&&j!==id)lines.push((k+1)+'. '+item(id)[0]+'\nMy answer: '+option(id,j)+'\n'+label()+': '+item(id)[1])
 })
 return lines.join('\n\n')
}
async function copyMistakes(i,button){
 const text=mistakes(state.history[i])
 try{
  if(window.StudyClipboard)window.StudyClipboard.copy(text)
  else await navigator.clipboard.writeText(text)
  button.textContent='Copied ✓'
 }catch{
  const area=document.createElement('textarea')
  area.value=text
  button.replaceWith(area)
  area.select()
 }
}
openCourse(Number(localStorage.getItem('currentCourse')||0))
