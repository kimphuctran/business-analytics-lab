const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const models=html.match(/<script id="models">([\s\S]*?)<\/script>/)[1];
const M=vm.runInNewContext(models+'\nModels');
const approx=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);
const perf=M.performance({weeks:26,channel:'All',discount:0,cost:0});
assert.equal(perf.rows.length,26*4*3);approx(perf.revenue,M.sum(perf.rows.map(x=>x.revenue)));approx(perf.margin,perf.revenue-M.sum(perf.rows.map(x=>x.cost)));
assert.ok(M.performance({weeks:26,channel:'All',discount:20,cost:0}).margin<perf.margin);
const fp={noise:12,seed:12,method:'Seasonal naïve',window:5,horizon:8};
const f=M.forecast(fp);assert.equal(f.evals.length,12);assert.equal(f.future.length,8);assert.equal(f.evals[0].prediction,f.y[24]);approx(f.wape,100*M.sum(f.evals.map(x=>Math.abs(x.actual-x.prediction)))/M.sum(f.evals.map(x=>x.actual)));
for(const method of ['Naïve','Seasonal naïve','Moving average','Linear trend']){const d=M.forecast({...fp,method});assert.ok(Number.isFinite(d.mae));assert.ok(d.future.every(x=>Number.isFinite(x.prediction)&&x.prediction>=0))}
const customer=M.customers({seed:24,recency:60,frequency:7,spend:450});assert.equal(M.sum(customer.groups.map(x=>x.count)),180);approx(M.sum(customer.groups.map(x=>x.revenue)),customer.revenue);
const pr=M.pricing({price:80,elasticity:1.8,cost:38,fixed:12000});approx(pr.current.demand,1000);approx(pr.current.profit,30000);approx(pr.delta,0);assert.ok(pr.curve.every(x=>x.profit<=pr.best.profit));
const inv=M.inventory({seed:8,target:180,demand:30,volatility:10,lead:4});assert.equal(inv.rows.length,90);assert.ok(inv.rows.every(x=>x.stock>=0&&x.sold+x.shortage===x.demand));approx(inv.fill,100*(inv.total-inv.lost)/inv.total);approx(inv.cost,M.sum(inv.rows.map(x=>x.cost)));assert.deepEqual(inv,M.inventory({seed:8,target:180,demand:30,volatility:10,lead:4}));
const supplier=M.suppliers({cost:35,quality:40,delivery:25,minimum:95});approx(M.sum(supplier.weights),1);assert.ok(supplier.best.quality>=95);assert.ok(supplier.rows.filter(x=>x.eligible).every(x=>x.score<=supplier.best.score));assert.equal(M.suppliers({cost:0,quality:0,delivery:0,minimum:100}).best,null);
console.log('PASS: all six analytical modules; accounting identities, validation, deterministic simulation and eligibility.');
