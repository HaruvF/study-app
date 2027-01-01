const fs=require('fs'), assert=require('assert')
const courses=[]
for(const [file,name,count] of [
 ['developmental','Developmental Psychology I',180],
 ['history','History of Psychology',105],
 ['cognitive','General and Cognitive Psychology I',140],
 ['anatomy','Human Anatomy, Physiology, and Genetics',240],
 ['evolution','Evolution and the Human Mind',180]
]){
 const topics=require('./courses/'+file+'.json')
 const items=topics.flatMap(t=>t.items)
 assert.equal(items.length,count)
 for(const t of topics){
  assert.equal(t.items.length,topics[0].items.length)
  for(const row of t.items){
   assert.equal(row.length,7)
   assert(row.slice(0,6).every(x=>x?.trim()&&!x.includes('\uFFFD')))
   assert(typeof row[6]==='string'&&!row[6].includes('\uFFFD'))
   assert.equal(new Set(row.slice(0,5)).size,5)
  }
 }
 courses.push({name,topics})
}
fs.writeFileSync('web/bank.js','const courses='+JSON.stringify(courses)+';')
