const assert=require('node:assert/strict')
const test=require('node:test')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const source=html.split('<script>')[1].split('</script>')[0]
new Function(source)
const {plan,gcode,readZip,validated,weightGrams}=new Function(source.split('// Interface')[0]+';return {plan,gcode,readZip,validated,weightGrams}')()
const row=(stock,use,price=0)=>({stock,use,price})
test('batch with one shortage',()=>{
 const p=plan([row(350,65,1500),row(60,15,1800)],4,10)
 assert.equal(p.max,3);assert.equal(p.parts[1].balance,-6);assert.equal(p.parts[0].balance,64)
 assert.equal(p.total,547.8);assert.equal(p.weight,352)
})
test('fractional weights and empty slots',()=>{
 assert.equal(plan([row(.3,.1),row(0,0)],3,0).max,3)
 assert.equal(plan([row(0,1)],1,0).max,0)
 assert.equal(plan([row(10,5)],1,100).max,1)
 assert.equal(plan([row(1.1,1)],1,10).max,1)
})
test('per-filament estimates preserve gaps and override totals',()=>{
 const p=gcode('; total filament weight [g] : 42\n; filament used [g] = 12.5, 0, 29.5\r\n')[0]
 assert.deepEqual(p.parts,[{id:1,use:12.5},{id:3,use:29.5}]);assert.ok(!p.totalOnly)
})
test('weight only requires single material',()=>{
 assert.ok(gcode('; total filament weight [g] : 7.14')[0].totalOnly)
})
test('invalid inputs',()=>{
 for(const data of ['G1 X20','; filament used [g] = -2','; filament used [g] = 0','; filament used [g] = 2,abc'])assert.throws(()=>gcode(data))
 assert.throws(()=>validated([{id:1,use:2},{id:1,use:3}]))
})
test('compressed 3MF metadata and broken archive',async()=>{
 const data=new Blob([Buffer.from('UEsDBBQAAAAIACiOIV6qvuo2CAAAAAYAAAAWAAAATWV0YWRhdGEvcGxhdGVfMS5nY29kZXM3VIgwMgAAUEsDBBQAAAAIACiOIV7cdJIeQgAAAEsAAAAaAAAATWV0YWRhdGEvc2xpY2VfaW5mby5jb25maWezSc7PS8tMt7MpyEksSbWzScvMScxNzStRyEyxVTJUUigtTk2JTwcyjfRMlRRKKgtSbZUCfByV9O1s9KFa9KFGAABQSwECFAMUAAAACAAojiFeqr7qNggAAAAGAAAAFgAAAAAAAAAAAAAAgAEAAAAATWV0YWRhdGEvcGxhdGVfMS5nY29kZVBLAQIUAxQAAAAIACiOIV7cdJIeQgAAAEsAAAAaAAAAAAAAAAAAAACAATwAAABNZXRhZGF0YS9zbGljZV9pbmZvLmNvbmZpZ1BLBQYAAAAAAgACAIwAAAC2AAAAAAA=','base64')])
 assert.match(await readZip(data),/used_g="12.5"/)
 await assert.rejects(readZip(new Blob(['x'])))
})
const parseFile=new Function(source.split('// Interface')[0]+';return readGcode')()
test('a decimal crossing the 1 MiB boundary must not become a smaller weight',async()=>{
 const prefix='; filament used [g] = 8.00, 1'
 const head=';'.repeat(2**20-prefix.length-1)+'\n'+prefix+'4.36\n'
 for(const extra of [0,2**21]){
  const batch=await parseFile(new Blob([head,';'.repeat(extra)]))
  assert.equal(batch[0].parts[1].use,14.36)
 }
})
test('preserve a footer at EOF without a newline',async()=>{
 const file=new Blob([';'.repeat(2**22),'\r\n; filament used [g] = 1.05, 2.2'])
 assert.equal((await parseFile(file))[0].parts[1].use,2.2)
})
test('sample matches the batch documented in README',async()=>{
 const data=require('node:fs').readFileSync(__dirname+'/examples/two-colours.gcode')
 const {parts}= (await parseFile(new Blob([data])))[0]
 const p=plan(parts.map((f,i)=>row([350,60][i],f.use)),4,10)
 assert.equal(p.max,3);assert.equal(p.parts[1].balance,-6)
})
test('reject malformed weights instead of silently rounding or guessing',()=>{
 for(const bad of ['5g','-1','1,2','4.02.1','1e3',''])assert.throws(()=>weightGrams(bad))
 assert.equal(weightGrams(' 2.50000 '),2.5)
})
