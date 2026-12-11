const defaults={"price":5,"freeGB":8,"premiumGB":35,"marketing":7000,"acquisition":1,"conversion":1,"staff":45000,"fundraise":0,"tiering":0,"compression":0,"dedup":0,"cache":0,"cdn":0,"capacity":1,"processing":1,"replication":2,"commit":0,"hybrid":0,"annual":50};
const initial={"month":0,"free":17000,"monthly":1500,"cohorts":[{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5},{"n":125,"rate":4.5}],"storage":120000,"cash":280000,"satisfaction":90,"availability":99.9,"cloud":0,"revenue":0,"cost":0,"history":[],"funded":false,"seed":42,"scenario":"standard"};
const events=[{"name":"Quiet month","growth":1,"upload":1,"rate":1,"churn":0,"renew":1,"outage":0},{"name":"Viral review","growth":2.8,"upload":1.1,"rate":1,"churn":0,"renew":1,"outage":0},{"name":"Larger photo uploads","growth":1,"upload":1.8,"rate":1,"churn":0,"renew":1,"outage":0},{"name":"Provider price increase","growth":1,"upload":1,"rate":1.3,"churn":0,"renew":1,"outage":0},{"name":"Free competitor","growth":0.75,"upload":1,"rate":1,"churn":0.03,"renew":0.8,"outage":0},{"name":"Investor rejection","growth":1,"upload":1,"rate":1,"churn":0,"renew":1,"outage":0,"reject":true},{"name":"Service outage","growth":0.9,"upload":1,"rate":1,"churn":0.035,"renew":0.85,"outage":0.9},{"name":"Cheaper storage offer","growth":1,"upload":1,"rate":0.8,"churn":0,"renew":1,"outage":0},{"name":"Compression breakthrough","growth":1,"upload":0.8,"rate":1,"churn":0,"renew":1,"outage":0},{"name":"Weak annual renewals","growth":1,"upload":1,"rate":1,"churn":0,"renew":0.55,"outage":0}];
function clamp(x,a,b){return Math.min(b,Math.max(a,x))}
function random(seed,month){let x=(Math.imul(seed|0,1664525)+Math.imul(month,1013904223))|0;x^=x>>>16;x=Math.imul(x,0x45d9f3b);x^=x>>>16;return (x>>>0)/4294967296}
function eventFor(s){let i=Math.floor(random(s.seed,s.month+1)*events.length);if(s.scenario==="viral"&&s.month===1)i=1;if(s.scenario==="funding"&&s.month===2)i=5;return events[i]}
function start(seed=42,scenario="standard"){return {...initial,seed:Number(seed)||42,scenario,cohorts:initial.cohorts.map(x=>({...x})),history:[],cash:scenario==="funding"?120000:280000}}
function step(s,p){if(s.month>=12||s.cash<=0)return s;const e=eventFor(s),oldPaid=s.monthly+s.cohorts.reduce((a,c)=>a+c.n,0),oldUsers=s.free+oldPaid,price=p.price;
const newUsers=Math.round((1100+p.marketing/(p.acquisition===2?8:p.acquisition===1?12:20))*Math.pow(p.freeGB/8,.28)*e.growth*(s.satisfaction/100));
const freeChurn=Math.round(s.free*clamp(.025+e.churn+(90-s.satisfaction)*.001+Math.max(0,8-p.freeGB)*.004,0,.4));
const monthlyChurn=Math.round(s.monthly*clamp(.025+e.churn+(price-5)*.006+(90-s.satisfaction)*.001,0,.45));
const due=s.cohorts[0],renew=Math.round(due.n*clamp((.8-(price-5)*.035+(s.satisfaction-90)*.004)*e.renew,0,.98));
const pool=Math.max(0,s.free-freeChurn+newUsers+monthlyChurn+due.n-renew);
const converts=Math.min(pool,Math.round(pool*clamp(.015*p.conversion*Math.pow(5/price,.8)*Math.pow(p.premiumGB/35,.25)*(s.satisfaction/90)*(p.acquisition===2?.7:p.acquisition===0?1.3:1),0,.25)));
const annualNew=Math.round(converts*p.annual/100),monthly=s.monthly-monthlyChurn+converts-annualNew,annualRate=price*.85;
const cohorts=[...s.cohorts.slice(1),{n:renew+annualNew,rate:annualRate}];
const paid=monthly+cohorts.reduce((a,c)=>a+c.n,0),free=pool-converts,users=free+paid;
const upload=(free*Math.min(p.freeGB/8,2)*.6+paid*Math.min(p.premiumGB/35,2)*2.4)*e.upload;
const retained=s.storage*(1-(oldUsers?freeChurn/oldUsers:0)*.6);
const logical=retained+upload,physical=logical*(1-.30*p.compression)*(1-.23*p.dedup);
const transfer=users*.8*(1-.22*p.cache)*(1-.12*p.cdn);
const demand=users*(.22+.08*p.compression+.04*p.dedup)*e.upload*(1-.18*p.processing);
const capacity=6500*p.capacity,load=demand/capacity;
const availability=clamp(99.95-Math.max(0,load-1)*2.5-(2-p.replication)*.45-e.outage-(p.hybrid?.12:0),85,99.99);
const satisfaction=clamp(94-(price-5)*1.6-(8-p.freeGB)*.7+(p.premiumGB-35)*.08-6*p.tiering-4*p.compression-4*Math.max(0,load-1)-Math.max(0,99.9-availability)*5+2*p.cdn,35,100);
const storage=physical*p.replication/2*.055*(1-.32*p.tiering)*(1-.2*p.hybrid)*e.rate;
const network=transfer*.085*(1-.15*p.cdn)*e.rate+users*.012*p.cdn;
const compute=(Math.max(capacity*.35,demand)*.42+upload*.045*(1+.4*p.compression-.2*p.processing))*(1-.22*p.commit)*e.rate;
const commitment=p.commit?capacity*.07:0,hybridCost=p.hybrid?2200:0;
const cloud=storage+network+compute+commitment+hybridCost+1600+users*.035;
const fixed=p.staff+8500, cost=cloud+fixed+p.marketing;
const revenue=monthly*price+cohorts.reduce((a,c)=>a+c.n*c.rate,0),receipts=monthly*price+(renew+annualNew)*annualRate*12;
const funding=p.fundraise&&!s.funded&&!e.reject&&s.month<6&&s.satisfaction>=75&&s.cash>=20000?150000:0;
const cashFlow=receipts-cost,cash=s.cash+cashFlow+funding;
const profit=revenue-cost,burn=Math.max(0,-cashFlow),runway=burn?Math.max(0,cash)/burn:null;
const row={month:s.month+1,event:e.name,users,free,paid,conversion:paid/Math.max(1,users),revenue,receipts,cloud,cost,profit,cashFlow,cash,burn,runway,satisfaction,availability,storage:logical,physical,transfer,acquired:newUsers,cac:p.marketing/Math.max(1,newUsers),paidCAC:converts?p.marketing/converts:null,unit:cloud/Math.max(1,users),arpu:revenue/Math.max(1,users),gross:(revenue-cloud)/Math.max(1,revenue),funding,load,storageCost:storage,networkCost:network,computeCost:compute,params:{...p},warnings:[...(s.cloud&&s.revenue&&cloud/s.cloud>revenue/s.revenue?["Cloud costs outpace revenue"]:[]),...(cloud>revenue?["Negative cloud contribution"]:[]),...(runway!==null&&runway<3?["Runway under 3 months"]:[]),...(load>1?["Capacity exceeded"]:[]),...(availability<99||satisfaction<75?["Quality at risk"]:[]),...(users>oldUsers&&profit<0?["Growth without profitability"]:[])]};
return {...s,month:row.month,free,monthly,cohorts,storage:logical,cash,satisfaction,availability,cloud,revenue,cost,funded:s.funded||funding>0,history:[...s.history,row]}}
function trap(p){const variable=p.gb*p.storagePrice+p.transfer*.085+p.processing, revenue=p.users*p.conversion/100*p.price,cloud=p.users*variable,total=cloud+p.fixed;return{revenue,cloud,total,profit:revenue-total,conversion:p.users&&p.price?100*total/(p.users*p.price):null,price:p.users&&p.conversion?total/(p.users*p.conversion/100):null,marginal:variable,contribution:p.conversion/100*p.price-variable}}
function ai(p){const freeReq=p.free*Math.min(p.requests,p.limit),paidReq=p.paid*p.requests,requests=freeReq+paidReq,effective=requests*(1-p.cache/100),unit=(p.input*p.inputPrice+p.output*p.outputPrice)/1e6*(1-.65*p.routing/100),inference=effective*unit,other=requests*.0008+p.fixed,revenue=p.paid*p.price;return{requests,inference,other,revenue,profit:revenue-inference-other,unit,breakEven:p.paid?(inference+other)/p.paid:null}}
function score(rows){if(!rows.length)return null;const last=rows.at(-1),avg=k=>rows.reduce((a,r)=>a+r[k],0)/rows.length;const financial=clamp((last.cash>0?45:0)+55*clamp(last.profit/Math.max(1,last.revenue)+.5,0,1),0,100),efficiency=clamp(avg("gross")*100,0,100),quality=avg("satisfaction"),reliability=clamp((avg("availability")-95)*20,0,100),growth=100*rows.filter(r=>r.profit>=0&&r.cashFlow>=0&&r.acquired>0).length/rows.length;return{financial,efficiency,quality,reliability,growth,total:(financial+efficiency+quality+reliability+growth)/5}}
export {defaults,events,start,step,eventFor,trap,ai,score};
