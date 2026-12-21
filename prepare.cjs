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
fs.writeFileSync('web/bank.js','const topics='+JSON.stringify(topics)+';')
