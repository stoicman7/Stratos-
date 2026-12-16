/* Pure STRATOS mathematics. No DOM, storage, network, or UI dependencies. */
(function(root){
'use strict';
function finite(x,name){const n=Number(x);if(!Number.isFinite(n))throw new TypeError(name+' must be finite');return n}
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function weightedRanking(alternatives,weights){
  if(!Array.isArray(alternatives)||!alternatives.length||!Array.isArray(weights)||!weights.length)throw new TypeError('Alternatives and weights are required');
  const w=weights.map(x=>finite(x,'weight'));if(w.some(x=>x<0)||w.reduce((a,b)=>a+b,0)<=0)throw new RangeError('Weights must be non-negative with positive sum');
  const total=w.reduce((a,b)=>a+b,0);
  return alternatives.map((a,index)=>({name:a.name||('Option '+(index+1)),score:a.scores.reduce((s,x,i)=>s+clamp(finite(x,'score'),0,10)*w[i]/total,0)})).sort((a,b)=>b.score-a.score);
}
function expectedValue(probabilities,payoffs){
  if(probabilities.length!==payoffs.length||!probabilities.length)throw new TypeError('Probabilities and payoffs must have equal non-zero length');
  const p=probabilities.map(x=>finite(x,'probability'));if(p.some(x=>x<0)||Math.abs(p.reduce((a,b)=>a+b,0)-1)>1e-8)throw new RangeError('Probabilities must sum to one');
  return p.reduce((s,x,i)=>s+x*finite(payoffs[i],'payoff'),0);
}
function solve2x2(matrix){
  if(!Array.isArray(matrix)||matrix.length!==2||matrix.some(r=>!Array.isArray(r)||r.length!==2||r.some(c=>!Array.isArray(c)||c.length!==2||c.some(x=>!Number.isFinite(Number(x))))))throw new TypeError('Expected a 2×2 matrix of payoff pairs');
  const pure=[];
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const cell=matrix[i][j],rowBest=cell[0]>=matrix[1-i][j][0],colBest=cell[1]>=matrix[i][1-j][1];
    if(rowBest&&colBest)pure.push({row:i,column:j,payoffs:cell.slice()});
  }
  const [a,b,c,d]=[matrix[0][0][0],matrix[0][1][0],matrix[1][0][0],matrix[1][1][0]];
  const [e,f,g,h]=[matrix[0][0][1],matrix[0][1][1],matrix[1][0][1],matrix[1][1][1]];
  const rowDen=e-f-g+h,colDen=a-b-c+d;
  let mixed=null;
  if(Math.abs(rowDen)>1e-12&&Math.abs(colDen)>1e-12){
    const rowUp=(h-g)/rowDen,columnLeft=(d-b)/colDen;
    if(rowUp>=0&&rowUp<=1&&columnLeft>=0&&columnLeft<=1)mixed={rowUp,columnLeft};
  }
  return {pure,mixed};
}
function combinationsOfSize(n,k){
  const out=[],current=[];
  function visit(start){
    if(current.length===k){out.push(current.slice());return}
    for(let i=start;i<=n-(k-current.length);i++){current.push(i);visit(i+1);current.pop()}
  }
  visit(0);return out;
}
function solveDenseLinearSystem(matrix,rhs){
  const n=matrix.length;
  if(!n||rhs.length!==n||matrix.some(row=>!Array.isArray(row)||row.length!==n))return null;
  const a=matrix.map((row,i)=>row.map(x=>finite(x,'linear-system coefficient')).concat(finite(rhs[i],'linear-system right-hand side')));
  for(let col=0;col<n;col++){
    let pivot=col;
    for(let row=col+1;row<n;row++)if(Math.abs(a[row][col])>Math.abs(a[pivot][col]))pivot=row;
    if(Math.abs(a[pivot][col])<1e-10)return null;
    if(pivot!==col){const temp=a[col];a[col]=a[pivot];a[pivot]=temp}
    const scale=a[col][col];for(let j=col;j<=n;j++)a[col][j]/=scale;
    for(let row=0;row<n;row++)if(row!==col){const factor=a[row][col];if(Math.abs(factor)>1e-14)for(let j=col;j<=n;j++)a[row][j]-=factor*a[col][j]}
  }
  return a.map(row=>row[n]);
}
function solveBestResponsePolytope(payoffMatrix,ownSupport,opponentSupport,tolerance=1e-8){
  const reference=ownSupport[0],constraints=[{coefficients:opponentSupport.map(()=>1),sense:'=',rhs:1}];
  const indifference=[],outside=[];
  ownSupport.slice(1).forEach(action=>{
    const coefficients=opponentSupport.map(j=>Number(payoffMatrix[action][j])-Number(payoffMatrix[reference][j]));
    indifference.push({action,coefficients});
    constraints.push({coefficients,sense:'=',rhs:0});
  });
  for(let action=0;action<payoffMatrix.length;action++)if(!ownSupport.includes(action)){
    const coefficients=opponentSupport.map(j=>Number(payoffMatrix[action][j])-Number(payoffMatrix[reference][j]));
    outside.push({action,coefficients});
    constraints.push({coefficients,sense:'<=',rhs:0});
  }
  const maximizingPoints=[],probabilityMaxima=[];
  for(let j=0;j<opponentSupport.length;j++){
    const objective=opponentSupport.map((_,index)=>index===j?1:0);
    const result=solveLinearProgram({c:objective,constraints});
    if(result.status!=='optimal'||result.objective<=tolerance)return null;
    maximizingPoints.push(result.variables);
    probabilityMaxima.push(result.objective);
  }
  const representative=opponentSupport.map((_,j)=>maximizingPoints.reduce((sum,point)=>sum+point[j],0)/maximizingPoints.length);
  const total=representative.reduce((sum,value)=>sum+value,0);
  if(!(total>0))return null;
  const probabilities=representative.map(value=>value/total);
  if(probabilities.some(value=>value<=tolerance))return null;
  const continuum=maximizingPoints.some(point=>point.some((value,j)=>Math.abs(value-probabilities[j])>1e-7));
  return {
    actionIndices:opponentSupport.slice(),
    probabilities,
    probabilityMaxima,
    continuum,
    indifferenceEquations:indifference,
    outsideActionInequalities:outside,
    method:'Linear feasibility and coordinate-wise maximization over the best-response polytope'
  };
}
function solveBimatrixNash(matrix,options={}){
  if(!Array.isArray(matrix)||matrix.length<2||matrix.length>10||!Array.isArray(matrix[0])||matrix[0].length<2||matrix[0].length>10)throw new TypeError('Provide a payoff matrix with 2–10 actions per player');
  const rows=matrix.length,cols=matrix[0].length;
  if(matrix.some(row=>!Array.isArray(row)||row.length!==cols||row.some(cell=>!Array.isArray(cell)||cell.length!==2||cell.some(x=>!Number.isFinite(Number(x))))))throw new TypeError('Every matrix cell must contain two finite payoffs and every row must have equal length');
  const supportLimit=Math.max(1,Math.floor(finite(options.maxSupportPairs||20000,'support-pair limit')));
  const supportPairs=(Math.pow(2,rows)-1)*(Math.pow(2,cols)-1);
  if(supportPairs>supportLimit)throw new RangeError('Complete support enumeration would examine '+supportPairs+' support pairs; the configured limit is '+supportLimit);
  const rowPayoffs=matrix.map(row=>row.map(cell=>Number(cell[0])));
  const columnPayoffs=Array.from({length:cols},(_,j)=>Array.from({length:rows},(_,i)=>Number(matrix[i][j][1])));
  const supports=Array.from({length:Math.max(rows,cols)},(_,i)=>i);
  function allSupports(count){
    const result=[];
    for(let size=1;size<=count;size++)result.push.apply(result,combinationsOfSize(count,size));
    return result;
  }
  const rowSupports=allSupports(rows),columnSupports=allSupports(cols),equilibria=[],tol=1e-8,seen=new Set();
  let feasibleSupportPairs=0;
  rowSupports.forEach(I=>columnSupports.forEach(J=>{
    const qPolytope=solveBestResponsePolytope(rowPayoffs,I,J,tol);
    if(!qPolytope)return;
    const pPolytope=solveBestResponsePolytope(columnPayoffs,J,I,tol);
    if(!pPolytope)return;
    feasibleSupportPairs++;
    const p=Array(rows).fill(0),q=Array(cols).fill(0);
    I.forEach((action,index)=>p[action]=pPolytope.probabilities[index]);
    J.forEach((action,index)=>q[action]=qPolytope.probabilities[index]);
    const expected=[0,0];
    for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
      expected[0]+=p[i]*q[j]*rowPayoffs[i][j];
      expected[1]+=p[i]*q[j]*Number(matrix[i][j][1]);
    }
    const key=p.map(x=>Math.round(x*1e8)).join(',')+'|'+q.map(x=>Math.round(x*1e8)).join(',');
    if(seen.has(key))return;
    seen.add(key);
    equilibria.push({
      rowStrategy:p,
      columnStrategy:q,
      expectedPayoffs:expected,
      rowSupport:I.slice(),
      columnSupport:J.slice(),
      degenerate:pPolytope.continuum||qPolytope.continuum||I.length!==J.length,
      rowStrategyPolytope:pPolytope,
      columnStrategyPolytope:qPolytope
    });
  }));
  return {
    equilibria,
    supportPairsChecked:supportPairs,
    feasibleSupportPairs,
    actions:{row:rows,column:cols},
    method:'Complete non-empty support enumeration with linear best-response polytopes',
    completeForFiniteGames:true,
    completeForNondegenerateGames:true,
    warning:'Every non-empty support pair is checked. For a fixed support, each player’s best-response mixtures form a convex polytope; coordinate-wise linear programs test whether every action in that support can receive positive probability. The displayed strategy is a representative interior point. When a continuum exists, it is not the only equilibrium: inspect the returned support-polytope constraints and coordinate maxima. Results use a numerical LP feasibility tolerance.'
  };
}
function bayesUpdate(prior,likelihoodEvidenceGivenH,likelihoodEvidenceGivenNotH,independentCount=1){
  const p=clamp(finite(prior,'prior'),0,1),lh=clamp(finite(likelihoodEvidenceGivenH,'likelihood'),0,1),ln=clamp(finite(likelihoodEvidenceGivenNotH,'likelihood'),0,1),n=Math.max(1,Math.floor(finite(independentCount,'count')));
  const a=p*Math.pow(lh,n),b=(1-p)*Math.pow(ln,n),den=a+b;
  return {posterior:den?a/den:NaN,bayesFactor:ln===0?(lh===0?NaN:Infinity):lh/ln,prior:p,likelihoodH:lh,likelihoodNotH:ln,count:n};
}
function nashBargain(reservationA,reservationB,totalValue,weightA=.5){
  const a=finite(reservationA,'reservation A'),b=finite(reservationB,'reservation B'),total=finite(totalValue,'total value'),w=clamp(finite(weightA,'weight'),0,1),surplus=total-a-b;
  if(surplus<0)return {feasible:false,surplus};
  return {feasible:true,surplus,allocationA:a+w*surplus,allocationB:b+(1-w)*surplus};
}
function triangularSample(random,min,mode,max){
  const u=random(),f=(mode-min)/(max-min);
  return u<f?min+Math.sqrt(u*(max-min)*(mode-min)):max-Math.sqrt((1-u)*(max-min)*(max-mode));
}
function monteCarloTriangular({min,mode,max,runs=10000,threshold=0,seed=12345}){
  min=finite(min,'min');mode=finite(mode,'mode');max=finite(max,'max');runs=Math.floor(finite(runs,'runs'));threshold=finite(threshold,'threshold');
  if(!(min<=mode&&mode<=max)||min===max)throw new RangeError('Require min ≤ mode ≤ max and min < max');
  if(runs<100||runs>1000000)throw new RangeError('Runs must be between 100 and 1,000,000');
  let x=Number(seed)>>>0;const random=()=>{x=(1664525*x+1013904223)>>>0;return x/4294967296};
  const values=Array.from({length:runs},()=>triangularSample(random,min,mode,max)).sort((a,b)=>a-b);
  const percentile=q=>values[Math.floor((runs-1)*q)],mean=values.reduce((s,v)=>s+v,0)/runs;
  return {runs,mean,median:percentile(.5),p05:percentile(.05),p95:percentile(.95),downsideProbability:values.filter(v=>v<threshold).length/runs,values};
}
function brierScore(probability,outcome){const p=clamp(finite(probability,'probability'),0,1);if(outcome!==0&&outcome!==1&&outcome!==false&&outcome!==true)throw new RangeError('Outcome must be binary');return Math.pow(p-(outcome?1:0),2)}

function solveNPlayerPureNash(payoffRows,actionCounts){
  if(!Array.isArray(actionCounts)||actionCounts.length<2||actionCounts.length>6)throw new RangeError('Use 2 to 6 players');
  if(actionCounts.some(n=>!Number.isInteger(n)||n<2||n>5))throw new RangeError('Each player must have 2 to 5 actions');
  const total=actionCounts.reduce((a,n)=>a*n,1);
  if(total>20000||!Array.isArray(payoffRows)||payoffRows.length!==total)throw new RangeError('Provide every strategy profile exactly once; total profiles must not exceed 20,000');
  const map=new Map();
  payoffRows.forEach(row=>{
    if(!row||!Array.isArray(row.profile)||!Array.isArray(row.payoffs)||row.profile.length!==actionCounts.length||row.payoffs.length!==actionCounts.length)throw new TypeError('Each row needs one action and payoff per player');
    row.profile.forEach((a,i)=>{if(!Number.isInteger(a)||a<0||a>=actionCounts[i])throw new RangeError('Action index out of range')});
    row.payoffs.forEach(x=>finite(x,'payoff'));
    const key=row.profile.join(',');
    if(map.has(key))throw new RangeError('Duplicate strategy profile: '+key);
    map.set(key,row.payoffs.slice());
  });
  const profiles=[];
  function visit(prefix,i){if(i===actionCounts.length){profiles.push(prefix.slice());return}for(let a=0;a<actionCounts[i];a++){prefix.push(a);visit(prefix,i+1);prefix.pop()}}
  visit([],0);
  if(profiles.some(p=>!map.has(p.join(','))))throw new RangeError('The payoff table is missing one or more profiles');
  const equilibria=[];
  profiles.forEach(profile=>{
    const payoffs=map.get(profile.join(','));let stable=true;
    for(let player=0;player<actionCounts.length&&stable;player++){
      for(let action=0;action<actionCounts[player];action++){
        if(action===profile[player])continue;
        const deviation=profile.slice();deviation[player]=action;
        if(map.get(deviation.join(','))[player]>payoffs[player]+1e-9){stable=false;break}
      }
    }
    if(stable)equilibria.push({profile:profile.slice(),payoffs:payoffs.slice()});
  });
  return {equilibria,profilesChecked:profiles.length,players:actionCounts.length};
}
function solveNPlayerMixedNash(payoffRows,actionCounts,options={}){
  if(!Array.isArray(actionCounts)||actionCounts.length<2||actionCounts.length>4)throw new RangeError('Mixed-strategy search supports 2–4 players');
  if(actionCounts.some(n=>!Number.isInteger(n)||n<2||n>3))throw new RangeError('Mixed-strategy search supports 2–3 actions per player');
  const total=actionCounts.reduce((a,n)=>a*n,1);
  if(total>256||!Array.isArray(payoffRows)||payoffRows.length!==total)throw new RangeError('Provide every action profile exactly once; the mixed-search limit is 256 profiles');
  const map=new Map(),profiles=[];
  payoffRows.forEach(row=>{
    if(!row||!Array.isArray(row.profile)||!Array.isArray(row.payoffs)||row.profile.length!==actionCounts.length||row.payoffs.length!==actionCounts.length)throw new TypeError('Each row needs one action and payoff per player');
    row.profile.forEach((a,i)=>{if(!Number.isInteger(a)||a<0||a>=actionCounts[i])throw new RangeError('Action index out of range')});
    row.payoffs.forEach(x=>finite(x,'payoff'));
    const key=row.profile.join(',');
    if(map.has(key))throw new RangeError('Duplicate strategy profile: '+key);
    map.set(key,row.payoffs.map(Number));
  });
  function visit(prefix,index){
    if(index===actionCounts.length){profiles.push(prefix.slice());return}
    for(let action=0;action<actionCounts[index];action++){prefix.push(action);visit(prefix,index+1);prefix.pop()}
  }
  visit([],0);
  if(profiles.some(profile=>!map.has(profile.join(','))))throw new RangeError('The payoff table is missing one or more profiles');
  const playerSupports=actionCounts.map(count=>{
    const all=[];
    for(let size=1;size<=count;size++)all.push.apply(all,combinationsOfSize(count,size));
    return all;
  });
  const supportConfigurations=playerSupports.reduce((product,supports)=>product*supports.length,1);
  const maxSupportConfigurations=Math.max(1,Math.floor(finite(options.maxSupportConfigurations||3000,'support configuration limit')));
  if(supportConfigurations>maxSupportConfigurations)throw new RangeError('Mixed support search would examine '+supportConfigurations+' support configurations; the limit is '+maxSupportConfigurations);
  const starts=Math.max(1,Math.min(40,Math.floor(finite(options.starts||12,'starting points'))));
  const maxIterations=Math.max(10,Math.min(100,Math.floor(finite(options.maxIterations||60,'Newton iteration limit'))));
  const tolerance=Math.max(1e-12,Math.min(1e-6,finite(options.tolerance||1e-9,'solver tolerance')));
  let seed=Number(options.seed===undefined?12345:options.seed)>>>0;
  const random=()=>{seed=(1664525*seed+1013904223)>>>0;return (seed+.5)/4294967296};
  const equilibria=[],seen=new Set();
  let supportConfigurationsChecked=0,startingPointsTried=0;
  function decode(vector,supports){
    const strategies=[],offsets=[];
    let offset=0;
    supports.forEach((support,player)=>{
      const probabilities=Array(actionCounts[player]).fill(0);
      if(support.length===1)probabilities[support[0]]=1;
      else{
        let partial=0;
        for(let i=0;i<support.length-1;i++){const value=vector[offset++];probabilities[support[i]]=value;partial+=value}
        probabilities[support[support.length-1]]=1-partial;
      }
      strategies.push(probabilities);offsets.push(offset);
    });
    return strategies;
  }
  function inside(vector,supports){
    let offset=0;
    for(let player=0;player<supports.length;player++){
      const support=supports[player];
      if(support.length>1){
        let sum=0;
        for(let i=0;i<support.length-1;i++){
          const value=vector[offset++];
          if(!(value>1e-8&&value<1-1e-8))return false;
          sum+=value;
        }
        if(!(1-sum>1e-8))return false;
      }
    }
    return true;
  }
  function actionPayoffs(strategies,player){
    const values=Array(actionCounts[player]).fill(0);
    profiles.forEach(profile=>{
      const payoff=map.get(profile.join(','))[player];
      for(let action=0;action<actionCounts[player];action++)if(profile[player]===action){
        let weight=1;
        for(let other=0;other<actionCounts.length;other++)if(other!==player)weight*=strategies[other][profile[other]];
        values[action]+=weight*payoff;
      }
    });
    return values;
  }
  function equations(vector,supports){
    const strategies=decode(vector,supports),out=[];
    supports.forEach((support,player)=>{
      if(support.length>1){
        const values=actionPayoffs(strategies,player),reference=values[support[support.length-1]];
        support.slice(0,-1).forEach(action=>out.push(values[action]-reference));
      }
    });
    return out;
  }
  function recordIfEquilibrium(vector,supports){
    if(!inside(vector,supports))return;
    const strategies=decode(vector,supports),conditional=strategies.map((_,player)=>actionPayoffs(strategies,player));
    let maxRegret=0;
    for(let player=0;player<actionCounts.length;player++){
      const utility=strategies[player].reduce((sum,p,a)=>sum+p*conditional[player][a],0);
      const best=Math.max.apply(null,conditional[player]);
      maxRegret=Math.max(maxRegret,best-utility);
      if(best-utility>Math.max(1e-7,tolerance*100))return;
      for(const action of supports[player])if(strategies[player][action]<=1e-8)return;
    }
    const key=strategies.map(strategy=>strategy.map(p=>Math.round(p*1e6)).join(',')).join('|');
    if(seen.has(key))return;
    seen.add(key);
    const expected=actionCounts.map((_,player)=>{
      let utility=0;
      profiles.forEach(profile=>{
        const probability=profile.reduce((weight,action,i)=>weight*strategies[i][action],1);
        utility+=probability*map.get(profile.join(','))[player];
      });
      return utility;
    });
    equilibria.push({strategies,expectedPayoffs:expected,conditionalActionPayoffs:conditional,maxRegret,supports:supports.map(s=>s.slice())});
  }
  function searchSupportCombination(supports){
    supportConfigurationsChecked++;
    const dimension=supports.reduce((sum,s)=>sum+s.length-1,0);
    if(dimension===0){recordIfEquilibrium([],supports);return}
    for(let start=0;start<starts;start++){
      startingPointsTried++;
      const vector=[];
      supports.forEach(support=>{
        if(support.length>1){
          const weights=support.map(()=>start===0?1:(.5+random()));
          const totalWeight=weights.reduce((a,b)=>a+b,0);
          weights.slice(0,-1).forEach(weight=>vector.push(weight/totalWeight));
        }
      });
      let current=vector.slice(),values=equations(current,supports);
      for(let iteration=0;iteration<maxIterations;iteration++){
        const norm=Math.max.apply(null,values.map(Math.abs));
        if(norm<=tolerance){recordIfEquilibrium(current,supports);break}
        const jacobian=Array.from({length:dimension},()=>Array(dimension).fill(0));
        const step=1e-6;
        for(let column=0;column<dimension;column++){
          const plus=current.slice(),minus=current.slice();plus[column]+=step;minus[column]-=step;
          const fp=equations(plus,supports),fm=equations(minus,supports);
          for(let row=0;row<dimension;row++)jacobian[row][column]=(fp[row]-fm[row])/(2*step);
        }
        const delta=solveDenseLinearSystem(jacobian,values.map(value=>-value));
        if(!delta)break;
        let accepted=false;
        for(let fraction=1;fraction>=1e-6;fraction/=2){
          const candidate=current.map((value,index)=>value+fraction*delta[index]);
          if(!inside(candidate,supports))continue;
          const candidateValues=equations(candidate,supports),candidateNorm=Math.max.apply(null,candidateValues.map(Math.abs));
          if(candidateNorm<norm-1e-13){current=candidate;values=candidateValues;accepted=true;break}
        }
        if(!accepted)break;
      }
    }
  }
  function enumerateSupports(player,supports){
    if(player===actionCounts.length){searchSupportCombination(supports);return}
    playerSupports[player].forEach(support=>enumerateSupports(player+1,supports.concat([support])));
  }
  enumerateSupports(0,[]);
  return {
    equilibria,
    players:actionCounts.length,
    actions:actionCounts.slice(),
    profilesChecked:profiles.length,
    supportConfigurations,
    supportConfigurationsChecked,
    startingPointsTried,
    method:'Support enumeration with deterministic multi-start Newton search on mixed-strategy indifference equations',
    complete:false,
    warning:'This is a bounded numerical search, not a proof that every mixed equilibrium has been found. Every returned candidate is checked against all unilateral pure-action deviations and its maximum regret is reported. A zero-result search does not prove that no mixed Nash equilibrium exists; degenerate continua and difficult roots may be missed.'
  };
}
function solveBayesianMixedGame(config,options={}){
  if(!config||!Array.isArray(config.typeJointProbabilities)||!config.typeJointProbabilities.length||!Array.isArray(config.typeJointProbabilities[0])||!config.typeJointProbabilities[0].length)throw new TypeError('Provide a non-empty joint type-probability matrix');
  const joint=config.typeJointProbabilities,t1Count=joint.length,t2Count=joint[0].length;
  if(t1Count>6||t2Count>6||joint.some(row=>!Array.isArray(row)||row.length!==t2Count))throw new RangeError('Each player may have 1–6 types');
  const probabilities=joint.map(row=>row.map(x=>finite(x,'joint type probability')));
  if(probabilities.some(row=>row.some(x=>x<0))||Math.abs(probabilities.reduce((sum,row)=>sum+row.reduce((a,b)=>a+b,0),0)-1)>1e-8)throw new RangeError('Joint type probabilities must be non-negative and sum to one');
  const payoffs=config.payoffs;
  if(!Array.isArray(payoffs)||payoffs.length!==t1Count)throw new TypeError('Payoff data must match player 1 type count');
  let actions1=null,actions2=null;
  for(let t1=0;t1<t1Count;t1++){
    if(!Array.isArray(payoffs[t1])||payoffs[t1].length!==t2Count)throw new TypeError('Payoff data must match player 2 type count');
    for(let t2=0;t2<t2Count;t2++){
      const cells=payoffs[t1][t2];
      if(!Array.isArray(cells)||cells.length<2||cells.length>3)throw new RangeError('Mixed Bayesian search supports 2–3 actions per player');
      if(actions1===null)actions1=cells.length;
      if(cells.length!==actions1)throw new RangeError('Player 1 action counts must be consistent across types');
      const width=cells[0].length;
      if(width<2||width>3||cells.some(row=>!Array.isArray(row)||row.length!==width))throw new RangeError('Mixed Bayesian search supports 2–3 actions per player');
      if(actions2===null)actions2=width;
      if(width!==actions2)throw new RangeError('Player 2 action counts must be consistent across types');
      cells.forEach(row=>row.forEach(cell=>{if(!Array.isArray(cell)||cell.length!==2||cell.some(x=>!Number.isFinite(Number(x))))throw new TypeError('Each payoff cell must be [player 1, player 2]')}));
    }
  }
  const marginal1=probabilities.map(row=>row.reduce((sum,x)=>sum+x,0));
  const marginal2=Array.from({length:t2Count},(_,j)=>probabilities.reduce((sum,row)=>sum+row[j],0));
  const active1=marginal1.map((value,index)=>value>1e-12?index:-1).filter(index=>index>=0);
  const active2=marginal2.map((value,index)=>value>1e-12?index:-1).filter(index=>index>=0);
  const agentCount=active1.length+active2.length;
  if(agentCount<2||agentCount>4)throw new RangeError('Mixed Bayesian search supports 2–4 positive-probability type agents in total');
  const player1Agent=Array(t1Count).fill(null),player2Agent=Array(t2Count).fill(null),agents=[];
  active1.forEach(type=>{player1Agent[type]=agents.length;agents.push({player:0,type})});
  active2.forEach(type=>{player2Agent[type]=agents.length;agents.push({player:1,type})});
  const actionCounts=agents.map(agent=>agent.player===0?actions1:actions2);
  const profileCount=actionCounts.reduce((product,count)=>product*count,1);
  if(profileCount>256)throw new RangeError('Mixed Bayesian type-agent game exceeds the 256 pure action-profile limit');
  const profiles=[];
  function visit(prefix,index){
    if(index===actionCounts.length){profiles.push(prefix.slice());return}
    for(let action=0;action<actionCounts[index];action++){prefix.push(action);visit(prefix,index+1);prefix.pop()}
  }
  visit([],0);
  const payoffRows=profiles.map(profile=>{
    const values=agents.map((agent,agentIndex)=>{
      if(agent.player===0){
        let utility=0;
        for(let t2=0;t2<t2Count;t2++)if(player2Agent[t2]!==null){
          const conditional=probabilities[agent.type][t2]/marginal1[agent.type];
          utility+=conditional*Number(payoffs[agent.type][t2][profile[agentIndex]][profile[player2Agent[t2]]][0]);
        }
        return utility;
      }
      let utility=0;
      for(let t1=0;t1<t1Count;t1++)if(player1Agent[t1]!==null){
        const conditional=probabilities[t1][agent.type]/marginal2[agent.type];
        utility+=conditional*Number(payoffs[t1][agent.type][profile[player1Agent[t1]]][profile[agentIndex]][1]);
      }
      return utility;
    });
    return {profile,payoffs:values};
  });
  const search=solveNPlayerMixedNash(payoffRows,actionCounts,{
    starts:options.starts||config.starts||16,
    maxIterations:options.maxIterations||config.maxIterations||60,
    tolerance:options.tolerance||config.tolerance||1e-9,
    maxSupportConfigurations:options.maxSupportConfigurations||config.maxSupportConfigurations||3000,
    seed:options.seed===undefined?config.seed:options.seed
  });
  const equilibria=search.equilibria.map(candidate=>{
    const player1=Array(t1Count).fill(null),player2=Array(t2Count).fill(null);
    const conditional1=Array(t1Count).fill(null),conditional2=Array(t2Count).fill(null);
    candidate.strategies.forEach((strategy,agentIndex)=>{
      const agent=agents[agentIndex];
      if(agent.player===0){player1[agent.type]=strategy.slice();conditional1[agent.type]=candidate.expectedPayoffs[agentIndex]}
      else{player2[agent.type]=strategy.slice();conditional2[agent.type]=candidate.expectedPayoffs[agentIndex]}
    });
    const expected1=conditional1.reduce((sum,value,type)=>sum+(value===null?0:marginal1[type]*value),0);
    const expected2=conditional2.reduce((sum,value,type)=>sum+(value===null?0:marginal2[type]*value),0);
    return {
      player1,player2,
      conditionalExpectedPayoffs:[conditional1,conditional2],
      expectedPayoffs:[expected1,expected2],
      maxRegret:candidate.maxRegret,
      typeAgentSupports:candidate.supports
    };
  });
  return {
    equilibria,
    types:[t1Count,t2Count],
    activeTypeAgents:agentCount,
    actions:[actions1,actions2],
    jointTypeProbabilities:probabilities,
    marginalTypeProbabilities:[marginal1,marginal2],
    profilesChecked:search.profilesChecked,
    supportConfigurationsChecked:search.supportConfigurationsChecked,
    startingPointsTried:search.startingPointsTried,
    complete:false,
    method:'Bayesian type-agent normal form with conditional expected payoffs and mixed-strategy support search',
    warning:'This converts each positive-probability player type into a separate decision-maker (the agent normal form), so its mixed Nash candidates correspond to mixed Bayesian Nash strategies. The numerical search is bounded and not globally complete. A zero-probability type is returned as null because its strategy is unrestricted by interim optimality under the supplied prior. A zero-result search does not prove that no mixed Bayesian equilibrium exists.'
  };
}
function solveBayesian2x2Game(typeProbabilities,payoffs){
  if(!Array.isArray(typeProbabilities)||typeProbabilities.length!==2)throw new TypeError('Provide one high-type probability per player');
  const p=typeProbabilities.map((v)=>clamp(finite(v,'type probability'),0,1));
  if(!Array.isArray(payoffs)||payoffs.length!==2)throw new TypeError('Payoffs must contain both types of player 1');
  for(let t1=0;t1<2;t1++){
    if(!Array.isArray(payoffs[t1])||payoffs[t1].length!==2)throw new TypeError('Payoffs must contain both types of player 2');
    for(let t2=0;t2<2;t2++){
      if(!Array.isArray(payoffs[t1][t2])||payoffs[t1][t2].length!==2)throw new TypeError('Each type pair needs two actions for player 1');
      for(let a1=0;a1<2;a1++){
        if(!Array.isArray(payoffs[t1][t2][a1])||payoffs[t1][t2][a1].length!==2)throw new TypeError('Each action pair needs two payoffs');
        for(let a2=0;a2<2;a2++)if(!Array.isArray(payoffs[t1][t2][a1][a2])||payoffs[t1][t2][a1][a2].length!==2||payoffs[t1][t2][a1][a2].some(x=>!Number.isFinite(Number(x))))throw new TypeError('Payoff cell must be [player 1, player 2]');
      }
    }
  }
  const probs=[[1-p[0],p[0]],[1-p[1],p[1]]],strategies=[[0,0],[0,1],[1,0],[1,1]],equilibria=[];
  strategies.forEach(s1=>strategies.forEach(s2=>{
    let best=true;
    for(let t1=0;t1<2&&best;t1++){
      const chosen=[0,0],other=[0,0];
      for(let t2=0;t2<2;t2++){chosen[0]+=probs[1][t2]*payoffs[t1][t2][s1[t1]][s2[t2]][0];other[0]+=probs[1][t2]*payoffs[t1][t2][1-s1[t1]][s2[t2]][0]}
      if(chosen[0]+1e-9<other[0])best=false;
    }
    for(let t2=0;t2<2&&best;t2++){
      let chosen=0,other=0;
      for(let t1=0;t1<2;t1++){chosen+=probs[0][t1]*payoffs[t1][t2][s1[t1]][s2[t2]][1];other+=probs[0][t1]*payoffs[t1][t2][s1[t1]][1-s2[t2]][1]}
      if(chosen+1e-9<other)best=false;
    }
    if(best){
      let u1=0,u2=0;
      for(let t1=0;t1<2;t1++)for(let t2=0;t2<2;t2++){
        const cell=payoffs[t1][t2][s1[t1]][s2[t2]],w=probs[0][t1]*probs[1][t2];u1+=w*cell[0];u2+=w*cell[1];
      }
      equilibria.push({player1:s1.slice(),player2:s2.slice(),expectedPayoffs:[u1,u2]});
    }
  }));
  return {equilibria,typeProbabilities:p,note:'Types are independently distributed. Each player observes their own type, not the other player’s type.'};
}
function solveBayesianGame(config){
  if(!config||!Array.isArray(config.typeJointProbabilities)||!config.typeJointProbabilities.length||!Array.isArray(config.typeJointProbabilities[0])||!config.typeJointProbabilities[0].length)throw new TypeError('Provide a non-empty joint type-probability matrix');
  const joint=config.typeJointProbabilities,t1Count=joint.length,t2Count=joint[0].length;
  if(t1Count>6||t2Count>6||joint.some(row=>!Array.isArray(row)||row.length!==t2Count))throw new RangeError('Each player may have 1–6 types');
  const probabilities=joint.map(row=>row.map(x=>finite(x,'joint type probability')));
  if(probabilities.some(row=>row.some(x=>x<0))||Math.abs(probabilities.reduce((s,row)=>s+row.reduce((a,b)=>a+b,0),0)-1)>1e-8)throw new RangeError('Joint type probabilities must be non-negative and sum to one');
  const payoffs=config.payoffs;
  if(!Array.isArray(payoffs)||payoffs.length!==t1Count)throw new TypeError('Payoff data must match player 1 type count');
  let a1Count=null,a2Count=null;
  for(let t1=0;t1<t1Count;t1++){
    if(!Array.isArray(payoffs[t1])||payoffs[t1].length!==t2Count)throw new TypeError('Payoff data must match player 2 type count');
    for(let t2=0;t2<t2Count;t2++){
      const cells=payoffs[t1][t2];
      if(!Array.isArray(cells)||!cells.length)throw new TypeError('Each type pair needs a non-empty action matrix');
      if(a1Count===null)a1Count=cells.length;
      if(cells.length!==a1Count||cells.length>5)throw new RangeError('Each player must have 2–5 actions and consistent dimensions');
      const width=cells[0].length;
      if(!width||width>5||cells.some(row=>!Array.isArray(row)||row.length!==width))throw new RangeError('Each player must have 2–5 actions and consistent dimensions');
      if(a2Count===null)a2Count=width;
      if(width!==a2Count)throw new RangeError('Action counts must be consistent across type pairs');
      cells.forEach(row=>row.forEach(cell=>{if(!Array.isArray(cell)||cell.length!==2||cell.some(x=>!Number.isFinite(Number(x))))throw new TypeError('Each payoff cell must be [player 1, player 2]')}));
    }
  }
  if(a1Count<2||a2Count<2)throw new RangeError('Each player must have at least two actions');
  function strategies(types,actions){
    const out=[],current=[];
    function visit(){if(current.length===types){out.push(current.slice());return}for(let a=0;a<actions;a++){current.push(a);visit();current.pop()}}
    visit();return out;
  }
  const s1=strategies(t1Count,a1Count),s2=strategies(t2Count,a2Count),total=s1.length*s2.length,maxProfiles=Math.min(20000,Math.max(1,Math.floor(config.maxStrategyProfiles||20000)));
  if(total>maxProfiles)throw new RangeError('This Bayesian game has '+total+' pure strategy profiles; the current limit is '+maxProfiles);
  const marginal1=probabilities.map(row=>row.reduce((s,x)=>s+x,0)),marginal2=Array.from({length:t2Count},(_,j)=>probabilities.reduce((s,row)=>s+row[j],0)),equilibria=[],tol=1e-8;
  s1.forEach(strategy1=>s2.forEach(strategy2=>{
    let best=true;
    for(let t1=0;t1<t1Count&&best;t1++)if(marginal1[t1]>tol){
      const payoff=a=>{let totalPayoff=0;for(let t2=0;t2<t2Count;t2++)totalPayoff+=probabilities[t1][t2]*Number(payoffs[t1][t2][a][strategy2[t2]][0]);return totalPayoff};
      const chosen=payoff(strategy1[t1]);for(let a=0;a<a1Count;a++)if(payoff(a)>chosen+tol){best=false;break}
    }
    for(let t2=0;t2<t2Count&&best;t2++)if(marginal2[t2]>tol){
      const payoff=a=>{let totalPayoff=0;for(let t1=0;t1<t1Count;t1++)totalPayoff+=probabilities[t1][t2]*Number(payoffs[t1][t2][strategy1[t1]][a][1]);return totalPayoff};
      const chosen=payoff(strategy2[t2]);for(let a=0;a<a2Count;a++)if(payoff(a)>chosen+tol){best=false;break}
    }
    if(best){
      let u1=0,u2=0;
      for(let t1=0;t1<t1Count;t1++)for(let t2=0;t2<t2Count;t2++){
        const cell=payoffs[t1][t2][strategy1[t1]][strategy2[t2]],w=probabilities[t1][t2];u1+=w*Number(cell[0]);u2+=w*Number(cell[1]);
      }
      equilibria.push({player1:strategy1.slice(),player2:strategy2.slice(),expectedPayoffs:[u1,u2]});
    }
  }));
  return {equilibria,players:2,types:[t1Count,t2Count],actions:[a1Count,a2Count],strategyProfilesChecked:total,jointTypeProbabilities:probabilities,marginalTypeProbabilities:[marginal1,marginal2],method:'Enumeration of pure type-contingent strategies with conditional best-response checks',warning:'This solver returns pure Bayesian Nash equilibria only. Mixed Bayesian equilibria are not enumerated. A zero-probability type has no interim optimality restriction under the supplied prior.'};
}

function robustDecision(payoffMatrix,probabilities,alpha=.5){
  if(!Array.isArray(payoffMatrix)||!payoffMatrix.length||payoffMatrix.some(r=>!Array.isArray(r)||!r.length))throw new TypeError('Provide a non-empty action-by-state payoff matrix');
  const states=payoffMatrix[0].length;
  if(payoffMatrix.some(r=>r.length!==states||r.some(x=>!Number.isFinite(Number(x)))))throw new TypeError('Payoff rows must have equal lengths and finite values');
  if(!Array.isArray(probabilities)||probabilities.length!==states)throw new TypeError('Provide one probability per state');
  const p=probabilities.map(x=>finite(x,'probability'));
  if(p.some(x=>x<0)||Math.abs(p.reduce((a,b)=>a+b,0)-1)>1e-8)throw new RangeError('State probabilities must sum to one');
  alpha=clamp(finite(alpha,'alpha'),0,1);
  const bestByState=Array.from({length:states},(_,j)=>Math.max.apply(null,payoffMatrix.map(r=>Number(r[j]))));
  const rows=payoffMatrix.map((r,i)=>{
    const values=r.map(Number),worst=Math.min.apply(null,values),expected=values.reduce((s,x,j)=>s+x*p[j],0);
    const regret=values.reduce((s,x,j)=>s+(bestByState[j]-x),0);
    const maxRegret=Math.max.apply(null,values.map((x,j)=>bestByState[j]-x));
    return {index:i,worst,expected,regret,maxRegret,hurwicz:alpha*Math.max.apply(null,values)+(1-alpha)*worst};
  });
  return {rows,maximin:rows.reduce((a,b)=>b.worst>a.worst?b:a),minimaxRegret:rows.reduce((a,b)=>b.maxRegret<a.maxRegret?b:a),bestExpected:rows.reduce((a,b)=>b.expected>a.expected?b:a),hurwicz:rows.reduce((a,b)=>b.hurwicz>a.hurwicz?b:a),bestByState};
}
function replicatorDynamics(matrix,initialShare=.5,horizon=20,step=.05){
  if(!Array.isArray(matrix)||matrix.length!==2||matrix.some(r=>!Array.isArray(r)||r.length!==2||r.some(x=>!Number.isFinite(Number(x)))))throw new TypeError('Provide a 2×2 symmetric payoff matrix');
  let x=clamp(finite(initialShare,'initial share'),0,1);horizon=clamp(finite(horizon,'horizon'),1,100);step=clamp(finite(step,'step'),.005,.2);
  const a=Number(matrix[0][0]),b=Number(matrix[0][1]),c=Number(matrix[1][0]),d=Number(matrix[1][1]),series=[];
  let time=0;
  while(time<horizon-1e-12){
    const uA=a*x+b*(1-x),uB=c*x+d*(1-x);
    series.push({time:time,shareA:x,shareB:1-x,payoffA:uA,payoffB:uB});
    const dt=Math.min(step,horizon-time),dx=x*(1-x)*(uA-uB);
    x=clamp(x+dt*dx,0,1);
    time=Math.min(horizon,time+dt);
  }
  const finalPayoffA=a*x+b*(1-x),finalPayoffB=c*x+d*(1-x);
  series.push({time:horizon,shareA:x,shareB:1-x,payoffA:finalPayoffA,payoffB:finalPayoffB});
  let interior=null;const den=a-b-c+d;if(Math.abs(den)>1e-12){const root=(d-b)/den;if(root>0&&root<1)interior=root}
  const essA=a>c||(Math.abs(a-c)<1e-10&&b>d),essB=d>b||(Math.abs(d-b)<1e-10&&c>a);
  return {series,interiorEquilibrium:interior,essA,essB,finalShare:series[series.length-1].shareA};
}
function stratifiedATE(strata){
  if(!Array.isArray(strata)||strata.length<2)throw new TypeError('At least two strata are required');
  let nT=0,nC=0,sumT=0,sumC=0,weightTotal=0,adjusted=0;
  strata.forEach(s=>{
    const nt=finite(s.nT,'treated count'),nc=finite(s.nC,'control count'),yt=finite(s.treatY,'treated mean'),yc=finite(s.controlY,'control mean'),w=finite(s.targetWeight,'target weight');
    if(nt<0||nc<0||w<0)throw new RangeError('Counts and target weights cannot be negative');
    if(w>0&&(!nt||!nc))throw new RangeError('Every stratum with positive target weight needs treated and control observations');
    nT+=nt;nC+=nc;sumT+=nt*yt;sumC+=nc*yc;weightTotal+=w;adjusted+=w*(yt-yc);
  });
  if(!nT||!nC||!weightTotal)throw new RangeError('Each group and total target weight must be positive');
  return {crudeATE:sumT/nT-sumC/nC,adjustedATE:adjusted/weightTotal,treatedN:nT,controlN:nC,note:'The adjusted estimate assumes no unmeasured confounding within the specified strata and valid measurement.'};
}
function linearCounterfactual(baseline,treatmentEffect,confounderEffect,confounderValue){
  const b=finite(baseline,'baseline'),t=finite(treatmentEffect,'treatment effect'),g=finite(confounderEffect,'confounder effect'),u=finite(confounderValue,'confounder value');
  const y0=b+g*u,y1=y0+t;
  return {outcomeNoTreatment:y0,outcomeTreatment:y1,individualTreatmentEffect:y1-y0,assumption:'Structural model: Y = baseline + treatment effect × T + confounder effect × U. This is a model-based counterfactual, not an observed fact.'};
}
function strategySensitivity(config){
  const xMin=finite(config.xMin,'x minimum'),xMax=finite(config.xMax,'x maximum'),yMin=finite(config.yMin,'y minimum'),yMax=finite(config.yMax,'y maximum');
  const steps=Math.floor(finite(config.steps||11,'steps'));
  if(xMax<=xMin||yMax<=yMin||steps<3||steps>31)throw new RangeError('Ranges must increase and grid steps must be 3 to 31');
  const A=config.A,B=config.B;['base','sx','sy'].forEach(k=>{finite(A[k],'A '+k);finite(B[k],'B '+k)});
  const grid=[];let winsA=0,winsB=0,ties=0;
  for(let i=0;i<steps;i++)for(let j=0;j<steps;j++){
    const x=xMin+(xMax-xMin)*i/(steps-1),y=yMin+(yMax-yMin)*j/(steps-1);
    const a=A.base+A.sx*x+A.sy*y,b=B.base+B.sx*x+B.sy*y,winner=a>b+1e-9?'A':b>a+1e-9?'B':'Tie';
    if(winner==='A')winsA++;else if(winner==='B')winsB++;else ties++;
    grid.push({x,y,scoreA:a,scoreB:b,winner});
  }
  return {grid,winsA,winsB,ties,shareA:winsA/grid.length,shareB:winsB/grid.length,steps,total:grid.length};
}
function simulatePublicGoods(config){
  const agents=config.agents;
  if(!Array.isArray(agents)||agents.length<3||agents.length>8)throw new RangeError('Use 3 to 8 agents');
  const rounds=Math.floor(finite(config.rounds||30,'rounds')),cost=finite(config.cost,'contribution cost'),multiplier=finite(config.multiplier,'multiplier'),threshold=clamp(finite(config.threshold===undefined?.5:config.threshold,'threshold'),0,1),initial=clamp(finite(config.initialCooperation===undefined?.5:config.initialCooperation,'initial cooperation'),0,1);
  if(rounds<1||rounds>500||cost<0||multiplier<0)throw new RangeError('Rounds must be 1–500; cost and multiplier must be non-negative');
  let seed=Number(config.seed||1)>>>0;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
  let actions=agents.map(()=>random()<initial?1:0),totals=agents.map(()=>0),history=[],previousPayoffs=agents.map(()=>0);
  const policies=agents.map(a=>a.policy);
  for(let r=0;r<rounds;r++){
    const count=actions.reduce((a,b)=>a+b,0),benefit=multiplier*cost*count/agents.length,payoffs=actions.map(a=>benefit-(a?cost:0));
    payoffs.forEach((p,i)=>totals[i]+=p);
    history.push({round:r+1,cooperation:count/agents.length,averagePayoff:payoffs.reduce((a,b)=>a+b,0)/agents.length,contributions:count,payoffs:payoffs.slice(),actions:actions.slice()});
    const best=previousPayoffs.reduce((best,p,i)=>p>previousPayoffs[best]?i:best,0);
    const next=agents.map((agent,i)=>{
      const policy=agent.policy;
      if(policy==='contribute')return 1;
      if(policy==='free')return 0;
      if(policy==='conditional')return (count/agents.length)>=threshold?1:0;
      if(policy==='imitate')return actions[best];
      if(policy==='alternate')return 1-actions[i];
      return random()<.5?1:0;
    });
    previousPayoffs=payoffs;actions=next;
  }
  return {history,agents:agents.map((a,i)=>({name:a.name||('Agent '+(i+1)),policy:a.policy,totalPayoff:totals[i],averagePayoff:totals[i]/rounds})),meanPayoff:totals.reduce((a,b)=>a+b,0)/agents.length/rounds,finalCooperation:history[history.length-1].cooperation};
}
function SimplexSolver(A,b,c){
  const EPS=1e-9,thisObj=this;this.m=b.length;this.n=c.length;
  const m=this.m,n=this.n;
  this.B=new Array(m);this.N=new Array(n+1);this.D=Array.from({length:m+2},()=>new Array(n+2).fill(0));
  for(let i=0;i<m;i++){for(let j=0;j<n;j++)this.D[i][j]=A[i][j];this.B[i]=n+i;this.D[i][n]=-1;this.D[i][n+1]=b[i]}
  for(let j=0;j<n;j++){this.N[j]=j;this.D[m][j]=-c[j]}
  this.N[n]=-1;this.D[m+1][n]=1;
  this.pivot=function(r,s){
    const inv=1/thisObj.D[r][s];
    for(let i=0;i<m+2;i++)if(i!==r)for(let j=0;j<n+2;j++)if(j!==s)thisObj.D[i][j]-=thisObj.D[r][j]*thisObj.D[i][s]*inv;
    for(let j=0;j<n+2;j++)if(j!==s)thisObj.D[r][j]*=inv;
    for(let i=0;i<m+2;i++)if(i!==r)thisObj.D[i][s]*=-inv;
    thisObj.D[r][s]=inv;const tmp=thisObj.B[r];thisObj.B[r]=thisObj.N[s];thisObj.N[s]=tmp;
  };
  this.simplex=function(phase){
    const x=phase===1?m+1:m;
    while(true){
      let s=-1;
      for(let j=0;j<=n;j++){
        if(phase===2&&thisObj.N[j]===-1)continue;
        if(s===-1||thisObj.D[x][j]<thisObj.D[x][s]-EPS||(Math.abs(thisObj.D[x][j]-thisObj.D[x][s])<=EPS&&thisObj.N[j]<thisObj.N[s]))s=j;
      }
      if(s===-1||thisObj.D[x][s]>=-EPS)return true;
      let r=-1;
      for(let i=0;i<m;i++)if(thisObj.D[i][s]>EPS){
        if(r===-1)r=i;
        else{
          const lhs=thisObj.D[i][n+1]/thisObj.D[i][s],rhs=thisObj.D[r][n+1]/thisObj.D[r][s];
          if(lhs<rhs-EPS||(Math.abs(lhs-rhs)<=EPS&&thisObj.B[i]<thisObj.B[r]))r=i;
        }
      }
      if(r===-1)return false;
      thisObj.pivot(r,s);
    }
  };
  this.solve=function(){
    if(m===0)return {status:'unbounded'};
    let r=0;for(let i=1;i<m;i++)if(thisObj.D[i][n+1]<thisObj.D[r][n+1])r=i;
    if(thisObj.D[r][n+1]<-EPS){
      thisObj.pivot(r,n);
      if(!thisObj.simplex(1)||thisObj.D[m+1][n+1]<-EPS)return {status:'infeasible'};
      if(Math.abs(thisObj.D[m+1][n+1])>EPS)return {status:'infeasible'};
      const artificialRow=thisObj.B.indexOf(-1);
      if(artificialRow!==-1){
        let s=0;for(let j=1;j<=n;j++)if(thisObj.D[artificialRow][j]<thisObj.D[artificialRow][s]-EPS||(Math.abs(thisObj.D[artificialRow][j]-thisObj.D[artificialRow][s])<=EPS&&thisObj.N[j]<thisObj.N[s]))s=j;
        thisObj.pivot(artificialRow,s);
      }
    }
    if(!thisObj.simplex(2))return {status:'unbounded'};
    const x=new Array(n).fill(0);for(let i=0;i<m;i++)if(thisObj.B[i]<n)x[thisObj.B[i]]=thisObj.D[i][n+1];
    return {status:'optimal',x,value:thisObj.D[m][n+1]};
  };
}
function normalizeLP(c,constraints){
  if(!Array.isArray(c)||!c.length||c.some(x=>!Number.isFinite(Number(x))))throw new TypeError('Objective coefficients must be finite numbers');
  if(!Array.isArray(constraints)||!constraints.length)throw new TypeError('At least one constraint is required');
  const A=[],b=[];
  constraints.forEach(row=>{
    if(!Array.isArray(row.coefficients)||row.coefficients.length!==c.length||row.coefficients.some(x=>!Number.isFinite(Number(x))))throw new TypeError('Each constraint needs one finite coefficient per variable');
    const rhs=finite(row.rhs,'constraint right-hand side'),sense=row.sense||'<=',coeff=row.coefficients.map(Number);
    if(sense==='<='){A.push(coeff);b.push(rhs)}
    else if(sense==='>='){A.push(coeff.map(x=>-x));b.push(-rhs)}
    else if(sense==='='){A.push(coeff);b.push(rhs);A.push(coeff.map(x=>-x));b.push(-rhs)}
    else throw new TypeError('Constraint sense must be <=, >=, or =');
  });
  return {A,b,c:c.map(Number)};
}
function solveLinearProgram(config){
  const lp=normalizeLP(config.c,config.constraints),sense=config.sense==='min'?'min':'max',sign=sense==='min'?-1:1;
  const result=new SimplexSolver(lp.A,lp.b,lp.c.map(x=>x*sign)).solve();
  return result.status==='optimal'?{status:result.status,variables:result.x,objective:result.value*sign,sense:sense,method:'Two-phase simplex; non-negative continuous variables'}: {status:result.status,sense:sense,method:'Two-phase simplex; non-negative continuous variables'};
}
function solveIntegerProgram(config){
  const lp=normalizeLP(config.c,config.constraints),sense=config.sense==='min'?'min':'max',sign=sense==='min'?-1:1,maxNodes=Math.min(2000,Math.max(20,Math.floor(config.maxNodes||300)));
  const objective=lp.c.map(x=>x*sign);
  let best=null,nodes=0,stopped=false,unboundedRelaxation=false;
  function branch(A,b,depth){
    if(nodes>=maxNodes){stopped=true;return}nodes++;
    const r=new SimplexSolver(A,b,objective).solve();
    if(r.status==='unbounded'){unboundedRelaxation=true;return}
    if(r.status!=='optimal')return;
    if(best&&r.value<=best.searchValue+1e-8)return;
    let idx=-1,fraction=0;
    for(let i=0;i<r.x.length;i++){
      const frac=Math.abs(r.x[i]-Math.round(r.x[i]));
      if(frac>1e-7&&frac>fraction){fraction=frac;idx=i}
    }
    if(idx===-1){best={variables:r.x.map(Math.round),objective:r.value*sign,searchValue:r.value,depth};return}
    const value=r.x[idx],floor=Math.floor(value),ceil=Math.ceil(value);
    branch(A.concat([Array.from({length:lp.c.length},(_,j)=>j===idx?1:0)]),b.concat([floor]),depth+1);
    if(!stopped)branch(A.concat([Array.from({length:lp.c.length},(_,j)=>j===idx?-1:0)]),b.concat([-ceil]),depth+1);
  }
  branch(lp.A,lp.b,0);
  const status=stopped?'node-limit':unboundedRelaxation?'unbounded-relaxation':'optimal';
  return best?{status,variables:best.variables,objective:best.objective,sense:sense,nodes,method:'Branch-and-bound over a two-phase simplex relaxation'}:{status:stopped?'node-limit':unboundedRelaxation?'unbounded-relaxation':'no-integer-solution-found',sense:sense,nodes,method:'Branch-and-bound over a two-phase simplex relaxation'};
}

function shapleyValueThree(v){
  const names=['A','B','C','AB','AC','BC','ABC'];
  names.forEach(k=>finite(v[k], 'coalition value '+k));
  const A=Number(v.A),B=Number(v.B),C=Number(v.C),AB=Number(v.AB),AC=Number(v.AC),BC=Number(v.BC),ABC=Number(v.ABC);
  const values={
    A:(2*A+(AB-B)+(AC-C)+2*(ABC-BC))/6,
    B:(2*B+(AB-A)+(BC-C)+2*(ABC-AC))/6,
    C:(2*C+(AC-A)+(BC-B)+2*(ABC-AB))/6
  };
  values.sum=values.A+values.B+values.C;
  values.grandValue=ABC;
  return values;
}

function solveExtensiveGame(tree){
  function solve(node,path){
    if(node&&Array.isArray(node.payoffs)){
      if(node.payoffs.length!==2||node.payoffs.some(x=>!Number.isFinite(Number(x))))throw new TypeError('Terminal nodes need two finite payoffs');
      return {payoffs:node.payoffs.map(Number),action:null,player:null,path:path.slice(),children:[]};
    }
    if(!node||!(node.player===0||node.player===1)||!Array.isArray(node.children)||!node.children.length)throw new TypeError('Each decision node needs player 0 or 1 and at least one child');
    const children=node.children.map(child=>({action:String(child.action),result:solve(child.node,path.concat([String(child.action)]))}));
    const player=node.player;
    let best=children[0];
    children.slice(1).forEach(child=>{if(child.result.payoffs[player]>best.result.payoffs[player]+1e-10)best=child});
    const tied=children.filter(child=>Math.abs(child.result.payoffs[player]-best.result.payoffs[player])<=1e-10).map(child=>child.action);
    return {payoffs:best.result.payoffs.slice(),player:player,action:best.action,tiedActions:tied,path:path.slice(),children:children};
  }
  return solve(tree,[]);
}
function solveCorrelatedEquilibrium(matrix){
  if(!Array.isArray(matrix)||matrix.length!==2||matrix.some(r=>!Array.isArray(r)||r.length!==2||r.some(c=>!Array.isArray(c)||c.length!==2||c.some(x=>!Number.isFinite(Number(x))))))throw new TypeError('Expected a 2×2 bimatrix game');
  const cells=[matrix[0][0],matrix[0][1],matrix[1][0],matrix[1][1]];
  const u1=cells.map(c=>Number(c[0])),u2=cells.map(c=>Number(c[1]));
  const constraints=[
    {coefficients:[u1[0]-u1[2],u1[1]-u1[3],0,0],sense:'>=',rhs:0},
    {coefficients:[0,0,u1[2]-u1[0],u1[3]-u1[1]],sense:'>=',rhs:0},
    {coefficients:[u2[0]-u2[1],0,u2[2]-u2[3],0],sense:'>=',rhs:0},
    {coefficients:[0,u2[1]-u2[0],0,u2[3]-u2[2]],sense:'>=',rhs:0},
    {coefficients:[1,1,1,1],sense:'=',rhs:1}
  ];
  const objective=u1.map((x,i)=>x+u2[i]);
  const solution=solveLinearProgram({c:objective,constraints});
  if(solution.status!=='optimal')return {status:solution.status,distribution:null};
  const distribution=solution.variables.map(x=>Math.max(0,x));
  const expected=[0,0];
  distribution.forEach((p,i)=>{expected[0]+=p*u1[i];expected[1]+=p*u2[i]});
  return {status:'optimal',distribution:[[distribution[0],distribution[1]],[distribution[2],distribution[3]]],expectedPayoffs:expected,totalWelfare:expected[0]+expected[1],method:'Welfare-maximizing correlated equilibrium'};
}
function solveVCGTwoItems(bidders){
  if(!Array.isArray(bidders)||bidders.length<2||bidders.length>5)throw new RangeError('Use 2 to 5 bidders');
  bidders.forEach(b=>{if(!Array.isArray(b.values)||b.values.length!==4||b.values.some(x=>!Number.isFinite(Number(x))||Number(x)<0))throw new TypeError('Each bidder needs non-negative values for bundles 0, A, B and AB')});
  let best=null;
  function visit(i,used,allocation,total){
    if(i===bidders.length){
      if(!best||total>best.welfare+1e-10)best={welfare:total,allocation:allocation.slice()};
      return;
    }
    for(let mask=0;mask<4;mask++)if((mask&used)===0){
      allocation.push(mask);visit(i+1,used|mask,allocation,total+Number(bidders[i].values[mask]));allocation.pop();
    }
  }
  visit(0,0,[],0);
  const payments=bidders.map((b,i)=>{
    let without=0;
    function otherVisit(j,used,total){
      if(j===bidders.length){if(total>without)without=total;return}
      if(j===i){otherVisit(j+1,used,total);return}
      for(let mask=0;mask<4;mask++)if((mask&used)===0)otherVisit(j+1,used|mask,total+Number(bidders[j].values[mask]));
    }
    otherVisit(0,0,0);
    const others=bidders.reduce((sum,bb,j)=>sum+(j===i?0:Number(bb.values[best.allocation[j]])),0);
    const payment=without-others;
    return {bidder:b.name||('Bidder '+(i+1)),bundle:best.allocation[i],value:Number(b.values[best.allocation[i]]),payment:Math.max(0,payment),utility:Number(b.values[best.allocation[i]])-Math.max(0,payment)};
  });
  return {welfare:best.welfare,allocation:best.allocation,payments:payments};
}
function solveDoubleAuction(bids,asks){
  if(!Array.isArray(bids)||!Array.isArray(asks)||!bids.length||!asks.length)throw new TypeError('Enter at least one buyer bid and seller ask');
  const buyers=bids.map((x,i)=>({price:finite(x.price===undefined?x:x.price,'bid'),name:x.name||('Buyer '+(i+1))})).sort((a,b)=>b.price-a.price);
  const sellers=asks.map((x,i)=>({price:finite(x.price===undefined?x:x.price,'ask'),name:x.name||('Seller '+(i+1))})).sort((a,b)=>a.price-b.price);
  const trades=[];
  for(let i=0;i<Math.min(buyers.length,sellers.length);i++){
    if(buyers[i].price<sellers[i].price)break;
    const price=(buyers[i].price+sellers[i].price)/2;
    trades.push({buyer:buyers[i].name,seller:sellers[i].name,bid:buyers[i].price,ask:sellers[i].price,price,surplus:buyers[i].price-sellers[i].price});
  }
  return {trades,volume:trades.length,tradePrice:trades.length?trades[trades.length-1].price:null,totalSurplus:trades.reduce((s,t)=>s+t.surplus,0)};
}
function shortestPath(nodes,edges,start,end){
  if(!Array.isArray(nodes)||!Array.isArray(edges)||nodes.indexOf(start)<0||nodes.indexOf(end)<0)throw new TypeError('Start and end must be known graph nodes');
  const dist={},prev={};nodes.forEach(n=>dist[n]=Infinity);dist[start]=0;
  const remaining=nodes.slice();
  while(remaining.length){
    remaining.sort((a,b)=>dist[a]-dist[b]);const u=remaining.shift();if(dist[u]===Infinity||u===end)break;
    edges.forEach(e=>{if(e.from===u){const w=finite(e.weight,'edge weight');if(w<0)throw new RangeError('Dijkstra requires non-negative edge weights');const alt=dist[u]+w;if(alt<dist[e.to]){dist[e.to]=alt;prev[e.to]=u}}});
  }
  if(dist[end]===Infinity)return {reachable:false,distance:Infinity,path:[]};
  const path=[];let at=end;while(at!==undefined){path.unshift(at);if(at===start)break;at=prev[at]}
  return {reachable:true,distance:dist[end],path};
}
function maximumFlow(nodes,edges,source,sink){
  if(!Array.isArray(nodes)||!Array.isArray(edges)||nodes.indexOf(source)<0||nodes.indexOf(sink)<0||source===sink)throw new TypeError('Provide a valid source and distinct sink');
  const cap={};nodes.forEach(a=>{cap[a]={};nodes.forEach(b=>cap[a][b]=0)});
  edges.forEach(e=>{const c=finite(e.capacity,'capacity');if(c<0||nodes.indexOf(e.from)<0||nodes.indexOf(e.to)<0)throw new RangeError('Invalid flow edge');cap[e.from][e.to]+=c});
  let flow=0,paths=[];
  while(true){
    const parent={};parent[source]=null;const queue=[source];
    for(let q=0;q<queue.length&&parent[sink]===undefined;q++){
      const u=queue[q];nodes.forEach(v=>{if(parent[v]===undefined&&cap[u][v]>1e-10){parent[v]=u;queue.push(v)}});
    }
    if(parent[sink]===undefined)break;
    let amount=Infinity,v=sink;while(parent[v]!==null){const u=parent[v];amount=Math.min(amount,cap[u][v]);v=u}
    v=sink;const path=[sink];while(parent[v]!==null){const u=parent[v];cap[u][v]-=amount;cap[v][u]+=amount;v=u;path.unshift(v)}
    flow+=amount;paths.push({path,amount});
  }
  return {maxFlow:flow,augmentingPaths:paths};
}
function scheduleJobsEDD(jobs){
  if(!Array.isArray(jobs)||!jobs.length)throw new TypeError('Provide at least one job');
  const sorted=jobs.map((j,i)=>({name:j.name||('Job '+(i+1)),duration:finite(j.duration,'duration'),due:finite(j.due,'due'),weight:finite(j.weight===undefined?1:j.weight,'weight')})).sort((a,b)=>a.due-b.due);
  if(sorted.some(j=>j.duration<0||j.weight<0))throw new RangeError('Duration and weight cannot be negative');
  let time=0,totalTardiness=0,weightedTardiness=0;
  const plan=sorted.map(j=>{time+=j.duration;const tardiness=Math.max(0,time-j.due);totalTardiness+=tardiness;weightedTardiness+=tardiness*j.weight;return {name:j.name,start:time-j.duration,finish:time,due:j.due,tardiness,weightedTardiness:tardiness*j.weight}});
  return {plan,makespan:time,totalTardiness,weightedTardiness,rule:'Earliest due date (EDD)'};
}
function twoAssetPortfolio(config){
  const muA=finite(config.returnA,'return A'),muB=finite(config.returnB,'return B'),sdA=finite(config.volatilityA,'volatility A'),sdB=finite(config.volatilityB,'volatility B'),rho=clamp(finite(config.correlation,'correlation'),-1,1),rf=finite(config.riskFree||0,'risk-free rate');
  if(sdA<0||sdB<0)throw new RangeError('Volatility cannot be negative');
  const cov=rho*sdA*sdB,den=sdA*sdA+sdB*sdB-2*cov;
  const minVarWeight=den>1e-12?clamp((sdB*sdB-cov)/den,0,1):.5;
  const rows=[];
  for(let i=0;i<=20;i++){
    const w=i/20,mu=w*muA+(1-w)*muB,variance=Math.max(0,w*w*sdA*sdA+(1-w)*(1-w)*sdB*sdB+2*w*(1-w)*cov),sd=Math.sqrt(variance);
    rows.push({weightA:w,expectedReturn:mu,volatility:sd,sharpe:sd>1e-12?(mu-rf)/sd:null});
  }
  const exactReturn=minVarWeight*muA+(1-minVarWeight)*muB;
  const exactVariance=Math.max(0,minVarWeight*minVarWeight*sdA*sdA+(1-minVarWeight)*(1-minVarWeight)*sdB*sdB+2*minVarWeight*(1-minVarWeight)*cov);
  const exactVolatility=Math.sqrt(exactVariance);
  const minimumVariance={weightA:minVarWeight,expectedReturn:exactReturn,volatility:exactVolatility,sharpe:exactVolatility>1e-12?(exactReturn-rf)/exactVolatility:null};
  return {minimumVarianceWeightA:minVarWeight,minimumVariance,minimumVarianceUnique:den>1e-12,frontier:rows,correlation:rho};
}
function empiricalCVaR(losses,confidence=.95){
  if(!Array.isArray(losses)||losses.length<2||losses.some(x=>!Number.isFinite(Number(x))))throw new TypeError('Enter at least two finite loss observations');
  const alpha=clamp(finite(confidence,'confidence'),.5,.999),sorted=losses.map(Number).sort((a,b)=>b-a),count=Math.max(1,Math.ceil((1-alpha)*sorted.length)),tail=sorted.slice(0,count);
  return {confidence:alpha,VaR:tail[tail.length-1],CVaR:tail.reduce((s,x)=>s+x,0)/tail.length,tailCount:count,worstLoss:sorted[0],meanLoss:sorted.reduce((s,x)=>s+x,0)/sorted.length};
}
function differenceInDifferences(config){
  const {treatedBefore,treatAfter,controlBefore,controlAfter}=config;
  const tb=finite(treatedBefore,'treated before'),ta=finite(treatAfter,'treated after'),cb=finite(controlBefore,'control before'),ca=finite(controlAfter,'control after');
  return {treatedChange:ta-tb,controlChange:ca-cb,estimate:(ta-tb)-(ca-cb),assumption:'Parallel trends: absent treatment, the treated group would have changed like the comparison group.'};
}
function instrumentalVariableWald(config){
  const z1=finite(config.treatmentRateZ1,'treatment rate Z=1'),z0=finite(config.treatmentRateZ0,'treatment rate Z=0'),y1=finite(config.outcomeMeanZ1,'outcome mean Z=1'),y0=finite(config.outcomeMeanZ0,'outcome mean Z=0'),first=z1-z0;
  if(Math.abs(first)<1e-10)throw new RangeError('Instrument has no first-stage effect in these data');
  return {firstStage:first,reducedForm:y1-y0,localAverageTreatmentEffect:(y1-y0)/first,assumption:'Requires instrument relevance, independence, exclusion restriction and (for the usual LATE interpretation) monotonicity.'};
}
function regressionDiscontinuityLocal(points,cutoff=0,bandwidth=1){
  if(!Array.isArray(points)||points.length<4)throw new TypeError('Provide at least four [running variable, outcome] observations');
  cutoff=finite(cutoff,'cutoff');bandwidth=finite(bandwidth,'bandwidth');if(bandwidth<=0)throw new RangeError('Bandwidth must be positive');
  function fit(side){
    const rows=points.map(p=>({x:finite(p[0],'running value')-cutoff,y:finite(p[1],'outcome')})).filter(p=>Math.abs(p.x)<=bandwidth&&(side<0?p.x<0:p.x>=0));
    if(rows.length<2)throw new RangeError('Need at least two observations on each side within the bandwidth');
    const mx=rows.reduce((s,p)=>s+p.x,0)/rows.length,my=rows.reduce((s,p)=>s+p.y,0)/rows.length;
    let xx=0,xy=0;rows.forEach(p=>{xx+=(p.x-mx)*(p.x-mx);xy+=(p.x-mx)*(p.y-my)});
    if(xx<1e-12)throw new RangeError('Insufficient running-variable variation');
    const slope=xy/xx,intercept=my-slope*mx;
    return {n:rows.length,intercept,slope};
  }
  const left=fit(-1),right=fit(1);
  return {left,right,estimatedDiscontinuity:right.intercept-left.intercept,assumption:'Local continuity of potential outcomes at the cutoff; no precise manipulation of the running variable; chosen bandwidth and functional form matter.'};
}
function propensityWeightedATE(rows){
  if(!Array.isArray(rows)||rows.length<4)throw new TypeError('Provide at least four observations');
  let sumT=0,sumC=0,wT=0,wC=0;
  rows.forEach(r=>{
    const t=Number(r.treatment),y=finite(r.outcome,'outcome'),p=finite(r.propensity,'propensity');
    if(!(t===0||t===1)||p<=0||p>=1)throw new RangeError('Treatment must be 0/1 and propensity scores strictly between 0 and 1');
    if(t===1){const w=1/p;sumT+=w*y;wT+=w}else{const w=1/(1-p);sumC+=w*y;wC+=w}
  });
  if(!wT||!wC)throw new RangeError('Both treatment groups are required');
  return {ipwATE:sumT/wT-sumC/wC,treatedWeight:wT,controlWeight:wC,n:rows.length,assumption:'Requires no unmeasured confounding given measured covariates, positivity, correct propensity scores and consistency. Inspect extreme weights and overlap.'};
}
function linearMediation(config){
  const a=finite(config.pathA,'path a'),b=finite(config.pathB,'path b'),c=finite(config.directEffect,'direct effect');
  return {indirectEffect:a*b,directEffect:c,totalEffect:c+a*b,assumption:'Simple linear mediation without treatment–mediator interaction; causal interpretation requires strong no-unmeasured-confounding assumptions for each pathway.'};
}

const api={solveExtensiveGame,solveCorrelatedEquilibrium,solveVCGTwoItems,solveDoubleAuction,shortestPath,maximumFlow,scheduleJobsEDD,twoAssetPortfolio,empiricalCVaR,differenceInDifferences,instrumentalVariableWald,regressionDiscontinuityLocal,propensityWeightedATE,linearMediation,weightedRanking,expectedValue,solve2x2,solveBimatrixNash,solveDenseLinearSystem,solveBayesianGame,solveBayesianMixedGame,bayesUpdate,nashBargain,monteCarloTriangular,brierScore,solveNPlayerPureNash,solveNPlayerMixedNash,solveBayesian2x2Game,robustDecision,replicatorDynamics,stratifiedATE,linearCounterfactual,strategySensitivity,simulatePublicGoods,solveLinearProgram,solveIntegerProgram,shapleyValueThree};
root.StratosEngine=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:(typeof global!=='undefined'?global:{}));
