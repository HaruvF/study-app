const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict')
const code=['bank','app'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n')
function load(saved){
 const w=new JSDOM('<main></main>',{url:'https://study.test',runScripts:'outside-only'}).window
 w.scrollTo=()=>{}
 if(saved)w.localStorage['studyV2-1']=saved
 w.eval(code+'\nwindow.data=state;window.options=choices')
 return w
}
let w=load()
for(let i=0;i<180;i++){
 const opts=w.options(i)
 assert.equal(new Set(opts).size,4);assert(opts.includes(i))
}
for(let t=-1;t<9;t++)for(const n of [10,20]){
 w.setup(t);w.start(t,n)
 let a=w.data.active
 assert.equal(new Set(a.ids).size,n)
 assert(a.ids.every(id=>t<0||Math.floor(id/20)===t))
 for(let i=0;i<n;i++){
  if(i===4){w=load(w.localStorage['studyV2-1']);w.quiz();a=w.data.active;assert.equal(a.answers.length,4)}
  const id=a.ids[i]
  if(i===2){w.answer(true);continue}
  w.selectAnswer(i===1?a.options[i].find(x=>x!==id):id)
  if(i===1){
   w=load(w.localStorage['studyV2-1']);w.quiz();a=w.data.active
   w.selectAnswer(id)
   assert.notEqual(a.pick,id)
  }
  assert.equal(w.document.querySelectorAll('.choice:disabled').length,4)
  assert.equal(w.document.querySelectorAll('.right').length,1)
  assert.equal(w.document.querySelectorAll('.wrong').length,i===1?1:0)
  assert(w.document.querySelector('[role=status]').textContent.startsWith(i===1?'Incorrect':'Correct'))
  const whyBox=w.document.querySelector('#why')
  if(i===1){assert(!whyBox.hidden&&whyBox.textContent.includes('Why this answer is correct')&&whyBox.textContent.length>35)}
  else assert(whyBox.hidden)
  w.answer(false)
 }
 assert.equal(w.document.querySelectorAll('article').length,n)
 assert.equal(w.document.querySelectorAll('em.good').length,n-2)
 assert.equal(w.document.querySelectorAll('em.bad').length,1)
 assert.equal(w.document.querySelectorAll('em.skip').length,1)
}
w=load(w.localStorage['studyV2-1']);w.historyView();assert.equal(w.data.history.length,20);w.review(19)
console.log('180 option sets, 20 quizzes, resume, scoring and history passed')
w.subjects()
assert.equal(w.document.querySelectorAll('button.row').length,5)
for(const [index,count] of [180,105,140,240,180].entries()){
 w.openCourse(index)
 assert.equal(w.pool(-1).length,count)
 for(const id of w.pool(-1)){
  const opts=w.options(id)
  assert(opts.includes(id))
  assert.equal(new Set(opts).size,4)
 }
 for(const n of [10,20]){
  w.start(-1,n)
  const buttons=()=>[...w.document.querySelectorAll('.choice')]
  const wrong=buttons().find(x=>x.getAttribute('onclick').includes('('+JSON.parse(w.localStorage.getItem('studyV2-'+(index+1))).active.ids[0]+')')===false)
  const chosen=wrong.querySelector('span').textContent
  const prompt=w.document.querySelector('h2').textContent
  w.selectAnswer(Number(wrong.getAttribute('onclick').match(/-?\d+/)[0]))
  w.answer(false)
  const skipped=w.document.querySelector('h2').textContent
  w.answer(true)
  const ids=JSON.parse(w.localStorage.getItem('studyV2-'+(index+1))).active.ids
  for(const id of ids.slice(2)){w.selectAnswer(id);w.answer(false)}
  w.historyView();w.review(0)
  const button=w.document.querySelector('[onclick^="copyMistakes"]')
  assert(button)
  let copied=''
  w.StudyClipboard={copy:text=>copied=text}
  w.copyMistakes(0,button)
  assert(copied.includes(prompt)&&copied.includes(chosen)&&!copied.includes(skipped))
  assert.equal(copied.split('My answer:').length,2)
  assert(copied.includes(w.document.querySelector('article .good').textContent.split(' — ')[1]))
 }
}
w.openCourse(0)
assert.equal(JSON.parse(w.localStorage['studyV2-1']).history.length,22)
console.log('All 745 questions, subject isolation and clipboard payload passed')

for(const topic of [-1,2]){
 const quiz=load(), ids=quiz.pool(topic)
 const [fresh,wrong,skipped]=ids
 for(const id of ids)quiz.data.last[id]=1
 delete quiz.data.last[fresh]
 quiz.data.last[wrong]=0
 quiz.data.last[skipped]=2
 quiz.start(topic,10)
 const selected=quiz.data.active.ids
 assert.deepEqual(new Set(selected.slice(0,2)),new Set([fresh,wrong]))
 assert.equal(new Set(selected).size,10)
 for(const id of selected){
  quiz.selectAnswer(id)
  quiz.answer(false)
 }
 const next=ids.slice(10)
 for(const id of next)delete quiz.data.last[id]
 quiz.start(topic,10)
 assert(quiz.data.active.ids.every(id=>next.includes(id)))
}
console.log('Mixed and topic priority, fallback and corrected answers passed')

{
 const q=load()
 assert(q.document.querySelector('[onclick="courseMistakes()"]'))
 q.courseMistakes()
 assert.equal(q.document.querySelectorAll('article').length,0)
 assert(!q.document.querySelector('[onclick^="retryCourseMistakes"]'))
 q.openCourse(0)
 q.start(0,10)
 const active=()=>JSON.parse(q.localStorage['studyV2-1']).active
 const ids=[...active().ids]
 const wrong0=active().options[0].find(x=>x!==ids[0])
 const wrong1=active().options[1].find(x=>x!==ids[1])
 const p0=q.document.querySelector('h2').textContent
 q.selectAnswer(wrong0);q.answer(false)
 const p1=q.document.querySelector('h2').textContent
 q.selectAnswer(wrong1);q.answer(false)
 const p2=q.document.querySelector('h2').textContent
 for(const id of ids.slice(2)){q.selectAnswer(id);q.answer(false)}
 q.home()
 assert(q.document.querySelector('[onclick="courseMistakes()"]').textContent.includes('2 where last answer was wrong'))
 const homeCopyBtn=q.document.querySelector('[onclick="copyCourseMistakes(this,-1)"]')
 assert(homeCopyBtn&&homeCopyBtn.textContent.includes('2 currently wrong'))
 let homeCopied=''
 q.StudyClipboard={copy:text=>homeCopied=text}
 q.copyCourseMistakes(homeCopyBtn,-1)
 assert(homeCopied.includes(p0)&&homeCopied.includes(p1)&&!homeCopied.includes(p2))
 q.setup(0)
 assert(q.document.querySelector('[onclick="copyCourseMistakes(this,0)"]'))
 q.courseMistakes()
 assert.equal(q.document.querySelectorAll('article').length,2)
 let copied=''
 q.StudyClipboard={copy:text=>copied=text}
 const copyBtn=q.document.querySelector('[onclick^="copyCourseMistakes"]')
 assert(copyBtn)
 q.copyCourseMistakes(copyBtn)
 assert(copied.includes(p0)&&copied.includes(p1)&&!copied.includes(p2))
 assert(copied.includes('My last answer:')&&copied.includes('Correct answer:'))
 q.openCourse(1)
 assert(q.document.querySelector('[onclick="courseMistakes()"]').textContent.includes('No incorrect questions'))
 q.openCourse(0)
 q.courseMistakes()
 q.retryCourseMistakes()
 assert.deepEqual(new Set(active().ids),new Set([ids[0],ids[1]]))
 for(const id of [...active().ids]){q.selectAnswer(id);q.answer(false)}
 q.home()
 assert(q.document.querySelector('[onclick="courseMistakes()"]').textContent.includes('No incorrect questions'))
 console.log('Standalone course incorrect questions list, retry and AI prompt passed')
}
