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


test('N-player solver identifies a stable profile',()=>{
  const rows=[
    {profile:[0,0,0],payoffs:[3,3,3]},{profile:[0,0,1],payoffs:[1,1,5]},
    {profile:[0,1,0],payoffs:[1,5,1]},{profile:[0,1,1],payoffs:[0,4,4]},
    {profile:[1,0,0],payoffs:[5,1,1]},{profile:[1,0,1],payoffs:[4,0,4]},
    {profile:[1,1,0],payoffs:[4,4,0]},{profile:[1,1,1],payoffs:[2,2,2]}
  ];
  const r=E.solveNPlayerPureNash(rows,[2,2,2]);
  assert.ok(r.equilibria.some(x=>x.profile.join(',')==='1,1,1'));
});
test('Bayesian game solver identifies type-contingent equilibrium',()=>{
  const t0=[[[0,0],[0,0]],[[-2,2],[3,1]]];
  const t1=[[[0,0],[0,0]],[[-2,-1],[3,2]]];
  const payoffs=[[t0,t1],[t0,t1]];
  const r=E.solveBayesian2x2Game([.2,.5],payoffs);
  assert.ok(r.equilibria.some(x=>x.player1.join(',')==='1,1'&&x.player2.join(',')==='0,1'));
});
test('robust decision reports maximin and minimax regret',()=>{
  const r=E.robustDecision([[80,40,-20],[60,50,10],[30,55,25]],[.4,.35,.25],.5);
  assert.equal(r.rows.length,3);
  assert.ok(r.maximin.index>=0&&r.minimaxRegret.index>=0);
});
test('replicator dynamics produces a bounded trajectory and ESS test',()=>{
  const r=E.replicatorDynamics([[3,0],[5,1]],.5,10,.05);
  assert.ok(r.series.length>10);
  assert.ok(r.finalShare>=0&&r.finalShare<=1);
  assert.equal(r.essB,true);
});
test('stratified causal estimate distinguishes crude and adjusted effects',()=>{
  const r=E.stratifiedATE([{nT:80,nC:20,treatY:8,controlY:6,targetWeight:.5},{nT:20,nC:80,treatY:12,controlY:9,targetWeight:.5}]);
  assert.ok(Math.abs(r.crudeATE-.4)<1e-10);
  assert.equal(r.adjustedATE,2.5);
});
test('linear counterfactual holds background factors fixed',()=>{
  const r=E.linearCounterfactual(10,2,1.5,2);
  assert.equal(r.outcomeNoTreatment,13);
  assert.equal(r.outcomeTreatment,15);
});
test('sensitivity grid returns strategy win shares',()=>{
  const r=E.strategySensitivity({A:{base:60,sx:2,sy:-1},B:{base:52,sx:-1,sy:2},xMin:-5,xMax:5,yMin:-5,yMax:5,steps:5});
  assert.equal(r.total,25);
  assert.equal(r.winsA+r.winsB+r.ties,25);
});
test('public goods simulation is reproducible',()=>{
  const config={agents:[{name:'A',policy:'contribute'},{name:'B',policy:'free'},{name:'C',policy:'conditional'}],rounds:20,cost:1,multiplier:2,threshold:.5,initialCooperation:.5,seed:5};
  const a=E.simulatePublicGoods(config),b=E.simulatePublicGoods(config);
  assert.deepEqual(a.history,b.history);
});
test('two-phase simplex solves a continuous LP',()=>{
  const r=E.solveLinearProgram({c:[3,5],constraints:[{coefficients:[2,1],sense:'<=',rhs:8},{coefficients:[1,2],sense:'<=',rhs:8},{coefficients:[0,1],sense:'<=',rhs:4}]});
  assert.equal(r.status,'optimal');
  assert.ok(Math.abs(r.objective-21.3333333333)<1e-6);
});
test('branch and bound solves a small integer program',()=>{
  const r=E.solveIntegerProgram({c:[3,5],constraints:[{coefficients:[2,1],sense:'<=',rhs:8},{coefficients:[1,2],sense:'<=',rhs:8},{coefficients:[0,1],sense:'<=',rhs:4}]});
  assert.equal(r.status,'optimal');
  assert.equal(r.objective,21);
  assert.deepEqual(r.variables,[2,3]);
});
test('linear solver detects infeasible constraints',()=>{
  const r=E.solveLinearProgram({c:[1],constraints:[{coefficients:[1],sense:'<=',rhs:1},{coefficients:[1],sense:'>=',rhs:2}]});
  assert.equal(r.status,'infeasible');
});

test('three-player Shapley values distribute coalition worth',()=>{
  const r=E.shapleyValueThree({A:10,B:20,C:30,AB:30,AC:40,BC:50,ABC:60});
  assert.equal(r.A,10);
  assert.equal(r.B,20);
  assert.equal(r.C,30);
  assert.equal(r.sum,60);
});
test('Bayesian equilibrium responds to the hidden-type prior',()=>{
  const t0=[[[0,0],[0,0]],[[-2,2],[3,1]]];
  const t1=[[[0,0],[0,0]],[[-2,-1],[3,2]]];
  const payoffs=[[t0,t1],[t0,t1]];
  const enter=E.solveBayesian2x2Game([.2,.5],payoffs);
  const stay=E.solveBayesian2x2Game([.2,.2],payoffs);
  assert.ok(enter.equilibria.some(x=>x.player1.join(',')==='1,1'&&x.player2.join(',')==='0,1'));
  assert.ok(stay.equilibria.some(x=>x.player1.join(',')==='0,0'));
});
test('linear programming handles minimization by objective sign reversal',()=>{
  const r=E.solveLinearProgram({c:[1,2],sense:'min',constraints:[{coefficients:[1,1],sense:'>=',rhs:5},{coefficients:[1,0],sense:'>=',rhs:2}]});
  assert.equal(r.status,'optimal');
  assert.ok(Math.abs(r.objective-5)<1e-8);
});

test('replicator dynamics ends exactly at the requested horizon',()=>{
  const horizon=1.03,step=.2;
  const r=E.replicatorDynamics([[3,0],[5,1]],.4,horizon,step);
  assert.equal(r.series.at(-1).time,horizon);
  assert.ok(r.series.length>1);
  assert.ok(r.series.slice(0,-1).every((point,i)=>point.time<horizon&&(i===0||point.time>r.series[i-1].time)));
});

test('stratified ATE rejects a target stratum without both groups',()=>{
  assert.throws(()=>E.stratifiedATE([
    {nT:10,nC:0,treatY:5,controlY:0,targetWeight:.5},
    {nT:10,nC:10,treatY:6,controlY:4,targetWeight:.5}
  ]),/treated and control observations/);
});

test('two-asset minimum-variance metrics use the exact analytical weight',()=>{
  const config={returnA:.12,returnB:.06,volatilityA:.19,volatilityB:.11,correlation:.23,riskFree:.02};
  const r=E.twoAssetPortfolio(config);
  const cov=config.correlation*config.volatilityA*config.volatilityB;
  const expected=(config.volatilityB**2-cov)/(config.volatilityA**2+config.volatilityB**2-2*cov);
  assert.ok(Math.abs(r.minimumVarianceWeightA-expected)<1e-12);
  assert.equal(r.minimumVariance.weightA,r.minimumVarianceWeightA);
  assert.ok(Math.abs(r.minimumVariance.volatility-Math.sqrt(
    expected**2*config.volatilityA**2+(1-expected)**2*config.volatilityB**2+2*expected*(1-expected)*cov
  ))<1e-12);
});

test('integer solver distinguishes an unbounded LP relaxation from no integer solution',()=>{
  const r=E.solveIntegerProgram({c:[1],constraints:[{coefficients:[0],sense:'<=',rhs:1}]});
  assert.equal(r.status,'unbounded-relaxation');
});

test('general bimatrix solver finds matching-pennies mixed equilibrium',()=>{
  const r=E.solveBimatrixNash([[[1,-1],[-1,1]],[[-1,1],[1,-1]]]);
  assert.equal(r.equilibria.length,1);
  assert.ok(Math.abs(r.equilibria[0].rowStrategy[0]-.5)<1e-10);
  assert.ok(Math.abs(r.equilibria[0].columnStrategy[0]-.5)<1e-10);
  assert.ok(Math.abs(r.equilibria[0].expectedPayoffs[0])<1e-10);
});

test('general bimatrix solver handles rectangular action spaces',()=>{
  const r=E.solveBimatrixNash([
    [[1,-1],[-1,1]],
    [[-1,1],[1,-1]],
    [[-2,0],[-2,0]]
  ]);
  assert.equal(r.actions.row,3);
  assert.equal(r.actions.column,2);
  assert.equal(r.equilibria.length,1);
  assert.deepEqual(r.equilibria[0].rowStrategy,[.5,.5,0]);
  assert.deepEqual(r.equilibria[0].columnStrategy,[.5,.5]);
});

test('general bimatrix solver reports all three equilibria in a coordination game',()=>{
  const r=E.solveBimatrixNash([[[4,4],[0,0]],[[0,0],[3,3]]]);
  assert.equal(r.equilibria.length,3);
  assert.equal(r.equilibria.filter(x=>x.rowSupport.length===1&&x.columnSupport.length===1).length,2);
  assert.ok(r.equilibria.some(x=>Math.abs(x.rowStrategy[0]-(3/7))<1e-10));
});

test('general bimatrix solver rejects malformed payoff matrices',()=>{
  assert.throws(()=>E.solveBimatrixNash([[[1,2],[3,4]],[[5,6]]]),TypeError);
});

test('general Bayesian solver accepts correlated multi-type priors',()=>{
  const payoffs=[
    [
      [[[3,3],[1,4]],[[4,1],[0,0]]],
      [[[3,2],[1,3]],[[4,0],[0,1]]]
    ],
    [
      [[[2,3],[0,4]],[[5,1],[1,0]]],
      [[[2,2],[0,3]],[[5,0],[1,1]]]
    ]
  ];
  const r=E.solveBayesianGame({typeJointProbabilities:[[.3,.2],[.1,.4]],payoffs});
  assert.equal(r.players,2);
  assert.deepEqual(r.types,[2,2]);
  assert.deepEqual(r.actions,[2,2]);
  assert.equal(r.strategyProfilesChecked,16);
  assert.deepEqual(r.marginalTypeProbabilities[0],[.5,.5]);
  assert.ok(Math.abs(r.marginalTypeProbabilities[1][0]-.4)<1e-10&&Math.abs(r.marginalTypeProbabilities[1][1]-.6)<1e-10);
  assert.ok(r.equilibria.length>0);
});

test('general Bayesian solver rejects a joint prior that does not sum to one',()=>{
  assert.throws(()=>E.solveBayesianGame({typeJointProbabilities:[[.2,.2],[.2,.2]],payoffs:[]}),RangeError);
});

test('bimatrix support enumeration returns the fully mixed matching-pennies equilibrium',()=>{
  const r=E.solveBimatrixNash([[[1,-1],[-1,1]],[[-1,1],[1,-1]]]);
  assert.equal(r.equilibria.length,1);
  assert.ok(Math.abs(r.equilibria[0].rowStrategy[0]-.5)<1e-10);
  assert.ok(Math.abs(r.equilibria[0].columnStrategy[0]-.5)<1e-10);
  assert.ok(r.equilibria[0].expectedPayoffs.every(x=>Math.abs(x)<1e-10));
});

test('bimatrix support enumeration handles a rectangular 3-by-2 game',()=>{
  const r=E.solveBimatrixNash([
    [[1,-1],[-1,1]],
    [[-1,1],[1,-1]],
    [[-2,0],[-2,0]]
  ]);
  assert.equal(r.actions.row,3);
  assert.equal(r.actions.column,2);
  assert.equal(r.equilibria.length,1);
  assert.deepEqual(r.equilibria[0].rowStrategy,[.5,.5,0]);
  assert.deepEqual(r.equilibria[0].columnStrategy,[.5,.5]);
});

test('bimatrix support enumeration returns pure and mixed coordination equilibria',()=>{
  const r=E.solveBimatrixNash([[[4,4],[0,0]],[[0,0],[3,3]]]);
  assert.equal(r.equilibria.length,3);
  assert.equal(r.equilibria.filter(x=>x.rowSupport.length===1&&x.columnSupport.length===1).length,2);
  assert.ok(r.equilibria.some(x=>Math.abs(x.rowStrategy[0]-(3/7))<1e-10));
});

test('bimatrix solver rejects malformed or inconsistent payoff matrices',()=>{
  assert.throws(()=>E.solveBimatrixNash([[[1,2],[3,4]],[[5,6]]]),TypeError);
});

test('general Bayesian solver accepts a correlated joint type prior',()=>{
  const payoffs=[
    [
      [[[3,3],[1,4]],[[4,1],[0,0]]],
      [[[3,2],[1,3]],[[4,0],[0,1]]]
    ],
    [
      [[[2,3],[0,4]],[[5,1],[1,0]]],
      [[[2,2],[0,3]],[[5,0],[1,1]]]
    ]
  ];
  const r=E.solveBayesianGame({typeJointProbabilities:[[.3,.2],[.1,.4]],payoffs});
  assert.equal(r.players,2);
  assert.deepEqual(r.types,[2,2]);
  assert.deepEqual(r.actions,[2,2]);
  assert.equal(r.strategyProfilesChecked,16);
  assert.deepEqual(r.marginalTypeProbabilities[0],[.5,.5]);
  assert.ok(Math.abs(r.marginalTypeProbabilities[1][0]-.4)<1e-10&&Math.abs(r.marginalTypeProbabilities[1][1]-.6)<1e-10);
  assert.ok(r.equilibria.length>0);
});

test('general Bayesian solver supports unequal action counts and more than two types',()=>{
  const matrix=[
    [[3,0],[0,1]],
    [[0,1],[2,0]],
    [[1,0],[0,1]]
  ];
  const r=E.solveBayesianGame({typeJointProbabilities:[[.2,.3],[.1,.4]],payoffs:[[matrix,matrix],[matrix,matrix]]});
  assert.deepEqual(r.types,[2,2]);
  assert.deepEqual(r.actions,[3,2]);
  assert.equal(r.strategyProfilesChecked,3**2*2**2);
});

test('general Bayesian solver rejects invalid joint prior mass',()=>{
  assert.throws(()=>E.solveBayesianGame({typeJointProbabilities:[[.2,.2],[.2,.2]],payoffs:[]}),RangeError);
});


test('bimatrix support polytopes find unequal supports and describe a continuum',()=>{
  const r=E.solveBimatrixNash([
    [[2,0],[2,0],[2,-1]],
    [[1,5],[3,5],[0,5]]
  ]);
  const equilibrium=r.equilibria.find(x=>x.rowSupport.join(',')==='0'&&x.columnSupport.join(',')==='0,1');
  assert.ok(equilibrium,'Expected a pure row strategy against a two-action column support');
  assert.equal(r.completeForFiniteGames,true);
  assert.equal(equilibrium.rowStrategy[0],1);
  assert.ok(Math.abs(equilibrium.columnStrategy[0]-.75)<1e-7);
  assert.ok(Math.abs(equilibrium.columnStrategy[1]-.25)<1e-7);
  assert.equal(equilibrium.columnStrategyPolytope.continuum,true);
  assert.ok(equilibrium.columnStrategyPolytope.probabilityMaxima[0]>.99);
  assert.ok(Math.abs(equilibrium.columnStrategyPolytope.probabilityMaxima[1]-.5)<1e-7);
});

test('N-player mixed solver identifies an interior equilibrium with a pure third player',()=>{
  const rows=[];
  for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++){
    const first=a===b?1:-1;
    rows.push({profile:[a,b,c],payoffs:[first,-first,c===0?1:0]});
  }
  const r=E.solveNPlayerMixedNash(rows,[2,2,2],{starts:12});
  const equilibrium=r.equilibria.find(x=>
    Math.abs(x.strategies[0][0]-.5)<1e-6&&
    Math.abs(x.strategies[1][0]-.5)<1e-6&&
    x.strategies[2][0]>.999
  );
  assert.ok(equilibrium,'Expected the matching-pennies mixture and player three choosing action zero');
  assert.ok(equilibrium.maxRegret<1e-7);
  assert.equal(r.complete,false);
});

test('mixed Bayesian solver finds the matching-pennies BNE',()=>{
  const matchingPennies=[
    [[1,-1],[-1,1]],
    [[-1,1],[1,-1]]
  ];
  const r=E.solveBayesianMixedGame({
    typeJointProbabilities:[[1]],
    payoffs:[[matchingPennies]]
  },{starts:12});
  assert.ok(r.equilibria.length>0);
  const equilibrium=r.equilibria[0];
  assert.ok(Math.abs(equilibrium.player1[0][0]-.5)<1e-6);
  assert.ok(Math.abs(equilibrium.player2[0][0]-.5)<1e-6);
  assert.ok(equilibrium.maxRegret<1e-7);
});
