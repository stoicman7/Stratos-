const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../engine.js');

test('weighted ranking normalizes weights',()=>{
  const r=E.weightedRanking([{name:'A',scores:[10,0]},{name:'B',scores:[0,10]}],[3,1]);
  assert.equal(r[0].name,'A');
  assert.equal(r[0].score,7.5);
});
test('weighted ranking rejects invalid weights',()=>{
  assert.throws(()=>E.weightedRanking([{scores:[1]}],[0]),RangeError);
});
test('expected value validates probability mass',()=>{
  assert.equal(E.expectedValue([.25,.75],[100,0]),25);
  assert.throws(()=>E.expectedValue([.2,.2],[1,2]),RangeError);
});
test('Prisoner dilemma has mutual defection as pure Nash equilibrium',()=>{
  const r=E.solve2x2([[[3,3],[0,5]],[[5,0],[1,1]]]);
  assert.deepEqual(r.pure.map(x=>[x.row,x.column]),[[1,1]]);
});
test('matching pennies has no pure equilibrium and an interior mixed candidate',()=>{
  const r=E.solve2x2([[[1,-1],[-1,1]],[[-1,1],[1,-1]]]);
  assert.equal(r.pure.length,0);
  assert.ok(Math.abs(r.mixed.rowUp-.5)<1e-10);
  assert.ok(Math.abs(r.mixed.columnLeft-.5)<1e-10);
});
test('Bayesian update produces correct posterior',()=>{
  const r=E.bayesUpdate(.3,.8,.2,1);
  assert.ok(Math.abs(r.posterior-.631578947368421)<1e-10);
});
test('Nash bargaining respects reservation values and feasibility',()=>{
  const r=E.nashBargain(30,25,100,.5);
  assert.equal(r.allocationA,52.5);
  assert.equal(r.allocationB,47.5);
  assert.equal(E.nashBargain(60,50,100,.5).feasible,false);
});
test('Monte Carlo is reproducible for a fixed seed',()=>{
  const a=E.monteCarloTriangular({min:-10,mode:5,max:20,runs:1000,threshold:0,seed:7});
  const b=E.monteCarloTriangular({min:-10,mode:5,max:20,runs:1000,threshold:0,seed:7});
  assert.equal(a.mean,b.mean);
  assert.equal(a.downsideProbability,b.downsideProbability);
  assert.equal(a.values.length,1000);
});
test('Brier score uses squared probability error',()=>{
  assert.ok(Math.abs(E.brierScore(.7,1)-.09)<1e-12);
  assert.ok(Math.abs(E.brierScore(.2,0)-.04)<1e-12);
});
