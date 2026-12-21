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
