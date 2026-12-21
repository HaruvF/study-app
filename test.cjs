const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict')
const code=['bank','app'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n')
function load(saved){
 const w=new JSDOM('<main></main>',{url:'https://study.test',runScripts:'outside-only'}).window
 w.scrollTo=()=>{}
 if(saved)w.localStorage.study1=saved
 w.eval(code+'\nwindow.data=state;window.options=choices')
 return w
}
let w=load()
for(let i=0;i<450;i++){
 const opts=w.options(i)
 assert.equal(new Set(opts).size,4);assert(opts.includes(i))
}
for(let t=-1;t<9;t++)for(const n of [10,20]){
 w.setup(t);w.start(t,n)
 let a=w.data.active
 assert.equal(new Set(a.ids).size,n)
 assert(a.ids.every(id=>t<0||Math.floor(id/50)===t))
 for(let i=0;i<n;i++){
  if(i===4){w=load(w.localStorage.study1);w.quiz();a=w.data.active;assert.equal(a.answers.length,4)}
  const id=a.ids[i]
  w.selectAnswer(i===1?a.options[i].find(x=>x!==id):id)
  w.answer(i===2)
 }
 assert.equal(w.document.querySelectorAll('article').length,n)
 assert.equal(w.document.querySelectorAll('em.good').length,n-2)
 assert.equal(w.document.querySelectorAll('em.bad').length,1)
 assert.equal(w.document.querySelectorAll('em.skip').length,1)
}
w=load(w.localStorage.study1);w.historyView();assert.equal(w.data.history.length,20);w.review(19)
console.log('450 option sets, 20 quizzes, resume, scoring and history passed')
w.subjects()
assert.equal(w.document.querySelectorAll('button.row').length,5)
for(const [index,count] of [450,140,280,400,160].entries()){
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
  const wrong=buttons().find(x=>x.getAttribute('onclick').includes('('+JSON.parse(w.localStorage.getItem('study'+(index+1))).active.ids[0]+')')===false)
  const chosen=wrong.querySelector('span').textContent
  const prompt=w.document.querySelector('h2').textContent
  w.selectAnswer(Number(wrong.getAttribute('onclick').match(/-?\d+/)[0]))
  w.answer(false)
  const skipped=w.document.querySelector('h2').textContent
  w.answer(true)
  const ids=JSON.parse(w.localStorage.getItem('study'+(index+1))).active.ids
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
assert.equal(JSON.parse(w.localStorage.study1).history.length,22)
console.log('All 1,430 questions, subject isolation and clipboard payload passed')
