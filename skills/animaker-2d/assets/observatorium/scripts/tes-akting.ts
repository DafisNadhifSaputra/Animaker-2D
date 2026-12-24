import assert from 'node:assert/strict'
import {lengan,genggam,transformasi,ujiLintasan} from '../src/akting'
for(const arah of [-1,1] as const){
 const pose=(f:number)=>lengan([0,0],[arah*(72+16*Math.cos(f/30)),18+45*Math.sin(f/30)],65,72,arah)
 ujiLintasan(0,1800,5,pose)
 for(let f=0;f<1800;f++){
  const {siku:[x,y],pergelangan:[a,b]}=pose(f)
  assert.ok(Math.abs(Math.hypot(x,y)-65)<1e-8)
  assert.ok(Math.abs(Math.hypot(a-x,b-y)-72)<1e-8)
  const s=1+.3*Math.sin(f/90),r=f*Math.PI/180
  const p=genggam([a,b],[14,-5],f,s)
  assert.ok(Math.abs(p.x+s*(14*Math.cos(r)+5*Math.sin(r))-a)<1e-8)
  assert.ok(Math.abs(p.y+s*(14*Math.sin(r)-5*Math.cos(r))-b)<1e-8)
 }
 assert.throws(()=>ujiLintasan(0,60,5,f=>f===30?{...pose(f),siku:[100,100]}:pose(f)),/siku meloncat pada frame 30/)
}
assert.equal(transformasi({x:11,y:2,derajat:-24,skala:1}),'translate(11 2) rotate(-24) scale(1)')
assert.throws(()=>lengan([0,0],[111,0],30,70,1))
assert.throws(()=>lengan([0,0],[0,0],50,50,1))
assert.throws(()=>genggam([0,0],[0,0],5,-1))
assert.throws(()=>transformasi({x:NaN,y:0,derajat:30,skala:1}))
console.log('3.600 pose dua arah, kontak benda, batas gerak dan transformasi lulus')
