import test from "node:test";
import assert from "node:assert/strict";
import {climate,cloud,network,bars,eventStyle,breakEven,eclipse} from "../design.mjs";
import {start,step,defaults} from "../model.mjs";
test("climate is derived from simulated metrics",()=>{assert.equal(climate(null)[0],"calm");assert.equal(climate({cash:0})[0],"offline");assert.equal(climate({cash:100,runway:.5,availability:99.9})[0],"critical");assert.equal(climate({cash:100,runway:2,availability:99.9,profit:-10})[0],"warning");assert.equal(climate({cash:100,runway:null,availability:99.9,profit:10,cashFlow:10,load:.8})[0],"calm");let s=start(42);for(let i=0;i<12&&s.cash>0;i++){s=step(s,defaults);assert.ok(["calm","warning","critical","offline"].includes(climate(s.history.at(-1))[0]));}});
test("break-even edge cases",()=>{assert.equal(breakEven(0,1),null);assert.equal(breakEven(-2,1),null);assert.equal(breakEven(2,100),50);assert.equal(breakEven(0,0),0);});
test("diagram nodes, labels and visual state",()=>{const nodes=Array.from({length:9},(_,i)=>["Node "+i]);const svg=network(nodes,100000,2);assert.equal((svg.match(/data-node=/g)||[]).length,9);assert.ok(svg.includes('aria-pressed="true"'));assert.ok(svg.includes("overload"));assert.ok(cloud("critical",1).includes("tone-critical"));assert.ok(eventStyle("Viral review")[0]==="PRESS WIRE");assert.ok(bars([["<",1,""]],2,String).includes("&lt;"));});

test("Eclipse SVG scopes its paint definitions",()=>{assert.ok(eclipse("critical",.9,"mission").includes('id="mission-rim"'));assert.ok(eclipse("calm",.3,"landing").includes('id="landing-rim"'));assert.ok(eclipse("offline",1,"post").includes("tone-offline"));});

test("Eclipse data rain follows workload and shutdown state",()=>{const low=eclipse("calm",0,"low"),high=eclipse("critical",1,"high"),offline=eclipse("offline",1,"offline");const drops=s=>(s.match(/class="data-drop"/g)||[]).length;assert.equal(drops(low),9);assert.equal(drops(high),26);assert.equal(drops(offline),5);assert.ok(high.includes('clip-path="url(#high-rain-clip)"'));assert.ok(high.includes("--rain-duration:"));assert.ok(high.includes("--rain-delay:-"));assert.ok(high.includes("data-code"));});
