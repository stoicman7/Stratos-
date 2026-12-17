const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'learning.js'), 'utf8');
const courseContentSource = fs.readFileSync(path.join(root, 'stratos-course-content.js'), 'utf8');

function bootSchool() {
  const listeners = {};
  const saved = {};
  const dom = {elements:{}, addEventListener(name,fn,capture){(listeners[name]||(listeners[name]=[])).push({fn,capture:!!capture})}, getElementById(id){return this.elements[id]||null}, querySelector(){return null}};
  const storage = {getItem(key){return Object.prototype.hasOwnProperty.call(saved,key)?saved[key]:null},setItem(key,value){saved[key]=String(value)}};
  const app = {
    views:{}, state:{view:'overview'}, modules:[],
    esc(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))},
    heading(kicker,title,intro){return '<h1>'+this.esc(title)+'</h1><p>'+this.esc(intro)+'</p>'},
    getAcademyCourses(){return [{id:'games',title:'Reference game theory',intro:'Brief reference'}]},
    renderLegacyAcademyCourse(){return '<p>Legacy course</p>'},
    render(){this.html=this.views[this.state.view] ? this.views[this.state.view]() : ''}
  };
  const window = {StratosApp:app};
  vm.runInNewContext(courseContentSource,{window});
  vm.runInNewContext(source,{window,document:dom,localStorage:storage});
  return {app,listeners,saved,dom};
}
function click(target,listeners){
  const event={target};
  (listeners.click||[]).filter(x=>x.capture).forEach(x=>x.fn(event));
  (listeners.click||[]).filter(x=>!x.capture).forEach(x=>x.fn(event));
}

test('deep school exposes seven beginner courses plus nineteen formal courses',()=>{
  const {app}=bootSchool();
  assert.equal(app.deepSchool.courses.length,26);
  assert.equal(app.deepSchool.courses.filter(c=>c.path==='beginner').length,7);
  assert.equal(app.deepSchool.courses.reduce((n,c)=>n+c.units.length,0),134);
  assert.equal(app.deepSchool.courses[0].id,'starter-thinking');
  assert.ok(app.views.academy().includes('YOUR FOUNDATION PATH'));
  assert.ok(app.views.academy().includes('Decision theory: from choices to rational action'));
  assert.ok(app.views.academy().includes('Causal inference: identification before estimation'));
});

test('beginner lessons include plain-language scaffolding and formal courses link to preparation',()=>{
  const {app,listeners}=bootSchool();
  const beginner=app.deepSchool.courses.find(c=>c.id==='starter-math');
  assert.ok(beginner.units.every(u=>u.intuition&&u.analogy));
  assert.ok(app.deepSchool.courses.filter(c=>c.path!=='beginner').every(c=>c.prepCourses&&c.prepCourses.length));
  click({closest(selector){return selector==='[data-deep-open]'?{getAttribute:()=> 'deep-games'}:null}},listeners);
  app.state.view='academy';app.render();
  assert.ok(app.html.includes('Prepare for this course first'));
  assert.ok(app.html.includes('Strategic thinking before game theory'));
});

test('deep lesson renders formal derivations, worked examples and knowledge checks',()=>{
  const {app,listeners}=bootSchool();
  click({closest(selector){return selector==='[data-deep-open]'?{getAttribute:()=> 'deep-mixed'}:null}},listeners);
  app.state.view='academy';app.render();
  assert.ok(app.html.includes('Why equilibrium randomization requires indifference'));
  assert.ok(app.html.includes('FORMAL STATEMENT'));
  assert.ok(app.html.includes('WORKED EXAMPLE'));
  assert.ok(app.html.includes('KNOWLEDGE CHECK'));
  assert.ok(app.html.includes('Check answer'));
});

test('correct numerical answers are graded and saved locally',()=>{
  const {app,listeners,dom,saved}=bootSchool();
  click({closest(selector){return selector==='[data-deep-open]'?{getAttribute:()=> 'deep-decision'}:null}},listeners);
  const feedback={innerHTML:''},badge={textContent:''};
  const expected=app.deepSchool.courses.find(c=>c.id==='deep-decision').units[0].exercise.answer;
  dom.elements['deep-answer-deep-decision-0']={value:String(expected)};
  dom.elements['deep-feedback-deep-decision-0']=feedback;
  const button={getAttribute(name){return name==='data-deep-check'?'deep-decision':name==='data-deep-index'?'0':null},parentElement:{querySelector(){return badge}}};
  click({closest(selector){return selector==='[data-deep-check]'?button:null}},listeners);
  const record=app.deepSchool.progress().answers['deep-decision|0'];
  assert.equal(record.correct,true);
  assert.equal(record.attempts,1);
  assert.ok(feedback.innerHTML.includes('Correct'));
  assert.ok(Object.keys(saved).some(key=>key==='stratos.deepSchool.progress.v1'));
});

test('lesson completion and personal notes persist',()=>{
  const {app,listeners,saved}=bootSchool();
  click({closest(selector){return selector==='[data-deep-open]'?{getAttribute:()=> 'deep-games'}:null}},listeners);
  const status={textContent:''},parent={querySelector(){return status}};
  const checkbox={checked:true,getAttribute(name){return name==='data-deep-complete'?'deep-games':'0'},closest(){return parent}};
  (listeners.change||[]).forEach(x=>x.fn({target:{closest(selector){return selector==='[data-deep-complete]'?checkbox:null}}}));
  assert.equal(app.deepSchool.progress()['deep-games'][0],true);
  const note={value:'A Nash equilibrium is a mutual best response.',getAttribute(name){return name==='data-deep-note'?'deep-games':'0'}};
  (listeners.input||[]).forEach(x=>x.fn({target:{closest(selector){return selector==='[data-deep-note]'?note:null}}}));
  const notes=JSON.parse(saved['stratos.deepSchool.notes.v1']);
  assert.equal(notes['deep-games|0'],note.value);
});


test('course catalogue search and progress filter narrow the curriculum',()=>{
  const {app,listeners,saved,dom}=bootSchool();
  saved['stratos.deepSchool.progress.v1']=JSON.stringify({'deep-decision':[true]});
  const cards={};
  app.deepSchool.courses.forEach(course=>{
    cards['[data-deep-open="'+course.id+'"]']={style:{display:''}};
  });
  dom.querySelector=selector=>cards[selector]||null;
  const count={textContent:''},empty={hidden:true};
  dom.elements['deep-course-count']=count;
  dom.elements['deep-no-courses']=empty;
  dom.elements['deep-course-search']={value:'Bayesian'};
  dom.elements['deep-course-status']={value:'all'};
  const searchTarget={closest(selector){return selector==='#deep-course-search'?{}:null}};
  (listeners.input||[]).forEach(entry=>entry.fn({target:searchTarget}));
  const visible=Object.values(cards).filter(card=>card.style.display!=='none').length;
  assert.ok(visible>0&&visible<app.deepSchool.courses.length);
  assert.equal(count.textContent,visible+' of '+app.deepSchool.courses.length+' courses');

  dom.elements['deep-course-search'].value='';
  dom.elements['deep-course-status'].value='in-progress';
  const statusTarget={closest(selector){return selector==='#deep-course-status'?{}:null}};
  (listeners.change||[]).forEach(entry=>entry.fn({target:statusTarget}));
  assert.equal(Object.values(cards).filter(card=>card.style.display!=='none').length,1);
  assert.equal(cards['[data-deep-open="deep-decision"]'].style.display,'');
  assert.equal(count.textContent,'1 of '+app.deepSchool.courses.length+' courses');
});

test('deep course catalogue exposes accessible search and progress controls',()=>{
  const {app}=bootSchool();
  const html=app.views.academy();
  assert.ok(html.includes('id="deep-course-search"'));
  assert.ok(html.includes('id="deep-course-status"'));
  assert.ok(html.includes('aria-live="polite"'));
  assert.ok(html.includes('No courses match these filters'));
});

test('deep lessons expose sequential previous and next controls',()=>{
  const {app,listeners}=bootSchool();
  click({closest(selector){return selector==='[data-deep-open]'?{getAttribute:()=> 'deep-decision'}:null}},listeners);
  app.state.view='academy';app.render();
  assert.ok(app.html.includes('id="deep-lesson-deep-decision-0"'));
  assert.ok(app.html.includes('data-deep-next="deep-decision" data-deep-index="0"'));
  assert.ok(app.html.includes('data-deep-previous="deep-decision" data-deep-index="1"'));
  assert.ok(app.html.includes('Back to courses'));
});

test('next and previous lesson controls open the target lesson and close the current one',()=>{
  const {listeners,dom}=bootSchool();
  const scrolls={first:0,second:0};
  const makeLesson=name=>({
    open:false,
    querySelector(){return {focus(){}}},
    scrollIntoView(){scrolls[name]++}
  });
  const first=makeLesson('first'),second=makeLesson('second');
  first.open=true;
  dom.elements['deep-lesson-deep-decision-0']=first;
  dom.elements['deep-lesson-deep-decision-1']=second;
  const nextButton={getAttribute(name){return name==='data-deep-next'?'deep-decision':name==='data-deep-index'?'0':null}};
  click({closest(selector){return selector==='[data-deep-next],[data-deep-previous]'?nextButton:null}},listeners);
  assert.equal(first.open,false);
  assert.equal(second.open,true);
  assert.equal(scrolls.second,1);

  const previousButton={getAttribute(name){return name==='data-deep-previous'?'deep-decision':name==='data-deep-index'?'1':null}};
  click({closest(selector){return selector==='[data-deep-next],[data-deep-previous]'?previousButton:null}},listeners);
  assert.equal(second.open,false);
  assert.equal(first.open,true);
  assert.equal(scrolls.first,1);
});
