const fs=require('fs'), assert=require('assert')
const parts=fs.readFileSync('bank.md','utf8').split(/^## Topic \d+: /m).slice(1)
assert.equal(parts.length,9)
const topics=parts.map(part=>{
 const title=part.split(' (50 Questions)')[0]
 const items=[...part.matchAll(/^(\d+)\. \*\*(.+?)\*\*\s+\*Answer:\* (.+)/gm)].map(([,n,q,a],i)=>{
  assert.equal(+n,i+1)
  return [q,a].map(x=>x.replace(/\*+/g,'').trim())
 })
 assert.equal(items.length,50)
 return {title,items}
})
const courses=[{name:'Developmental Psychology I',topics}]
for(const [file,name,count] of [
 ['history','History of Psychology',140],
 ['cognitive','General and Cognitive Psychology I',280],
 ['anatomy','Human Anatomy',400],
 ['evolution','Evolution and the Human Mind',160]
]){
 const topics=require('./courses/'+file+'.json')
 const items=topics.flatMap(t=>t.items)
 assert.equal(items.length,count)
 const suggested=items[0].length===2
 for(const t of topics){
  assert.equal(t.items.length,topics[0].items.length)
  for(const row of t.items){
   assert.equal(row.length,suggested?2:5)
   assert(row.every(x=>x?.trim()&&!x.includes('�')))
   assert.equal(new Set(row).size,row.length)
  }
 }
 courses.push({name,topics,suggested})
}
fs.writeFileSync('web/bank.js','const courses='+JSON.stringify(courses)+';')
