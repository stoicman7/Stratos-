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
  const count=Math.ceil(horizon/step);
  for(let i=0;i<=count;i++){
    const uA=a*x+b*(1-x),uB=c*x+d*(1-x);
    series.push({time:Math.min(i*step,horizon),shareA:x,shareB:1-x,payoffA:uA,payoffB:uB});
    const dx=x*(1-x)*(uA-uB);
    x=clamp(x+step*dx,0,1);
  }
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
  let best=null,nodes=0,stopped=false;
  function branch(A,b,depth){
    if(nodes>=maxNodes){stopped=true;return}nodes++;
    const r=new SimplexSolver(A,b,objective).solve();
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
  return best?{status:stopped?'node-limit':'optimal',variables:best.variables,objective:best.objective,sense:sense,nodes,method:'Branch-and-bound over a two-phase simplex relaxation'}:{status:stopped?'node-limit':'no-integer-solution-found',sense:sense,nodes,method:'Branch-and-bound over a two-phase simplex relaxation'};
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
const api={weightedRanking,expectedValue,solve2x2,bayesUpdate,nashBargain,monteCarloTriangular,brierScore,solveNPlayerPureNash,solveBayesian2x2Game,robustDecision,replicatorDynamics,stratifiedATE,linearCounterfactual,strategySensitivity,simulatePublicGoods,solveLinearProgram,solveIntegerProgram,shapleyValueThree};
root.StratosEngine=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:(typeof global!=='undefined'?global:{}));
