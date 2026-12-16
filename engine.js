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
const api={weightedRanking,expectedValue,solve2x2,bayesUpdate,nashBargain,monteCarloTriangular,brierScore};
root.StratosEngine=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:(typeof global!=='undefined'?global:{}));
