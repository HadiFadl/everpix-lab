import test from "node:test";
import assert from "node:assert/strict";
import {defaults,start,step,trap,ai,score} from "../model.mjs";
test("reproducible runs and accounting identities",()=>{
 for(let seed=1;seed<=100;seed++){
  let s=start(seed),t=start(seed);
  for(let i=0;i<12;i++){
   const p={...defaults,price:i%2?3:12,compression:i%2,annual:seed%101,capacity:i%3?1:3};
   const prior=s;s=step(s,p);t=step(t,p);assert.deepEqual(s,t);
   if(s===prior)continue;
   const r=s.history.at(-1);
   assert.equal(r.users,r.free+r.paid);assert.ok(r.free>=0&&r.paid>=0);
   assert.ok(Math.abs(r.cash-prior.cash-r.cashFlow-r.funding)<1e-7);
   assert.ok(Math.abs(r.profit-r.revenue+r.cost)<1e-7);
   assert.ok(r.storage>=0&&r.availability<=100&&Number.isFinite(r.revenue));
  }
 }
});
test("calculator edge cases",()=>{
 assert.equal(trap({users:100,conversion:10,price:10,gb:1,storagePrice:.1,transfer:0,processing:0,fixed:0}).profit,90);
 assert.equal(trap({users:100,conversion:0,price:5,gb:1,storagePrice:.1,transfer:0,processing:0,fixed:0}).price,null);
 assert.equal(ai({free:0,paid:0,requests:1,limit:1,cache:0,input:1,output:1,inputPrice:1,outputPrice:1,routing:0,fixed:10,price:1}).profit,-10);
 assert.equal(score([]),null);
});
test("end states, annual cash and storage accumulation",()=>{
 const s=start(42),a=step(s,{...defaults,annual:100}),r=a.history[0];
 assert.ok(r.storage>s.storage);assert.notEqual(r.receipts,r.revenue);
 assert.equal(step({...s,cash:0},defaults).month,0);
 assert.equal(step({...s,month:12},defaults).month,12);
 assert.ok(score(a.history).total>=0&&score(a.history).total<=100);
});
