const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('browser loads the platform layer after the core and advanced layers', () => {
  const html = read('index.html');
  const order = ['engine.js', 'app.js', 'advanced.js', 'platform.js', 'learning.js'].map(file => html.indexOf('src="' + file + '"'));
  assert.ok(order.every(index => index >= 0));
  assert.deepEqual(order, order.slice().sort((a, b) => a - b));
});

test('sidebar provides the platform navigation mount', () => {
  const html = read('index.html');
  assert.match(html, /id="platformNav"/);
  assert.match(html, /data-view="academy"/);
});

test('offline and Capacitor bundles include platform.js and the replacement course catalog', () => {
  assert.ok(read('scripts/prepare-web.js').includes("'platform.js'"));
  assert.ok(read('sw.js').includes("'./platform.js'"));
  assert.ok(read('scripts/prepare-web.js').includes("'stratos-course-content.js'"));
  assert.ok(read('sw.js').includes("'./stratos-course-content.js'"));
  const html=read('index.html');
  assert.ok(html.indexOf('src="stratos-course-content.js"')<html.indexOf('src="learning.js"'));
});

test('platform Academy connects courses to lesson progress controls', () => {
  const platform = read('platform.js');
  const advanced = read('advanced.js');
  assert.match(platform, /data-academy-open/);
  assert.match(platform, /data-course-lesson/);
  assert.match(platform, /stratos\.academy\.progress\.v1/);
  assert.match(advanced, /app\.academyCourses=definitions\.map/);
});

test('validation workflow syntax-checks and packages the platform layer', () => {
  const workflow = read('.github/workflows/web-and-tests.yml');
  assert.match(workflow, /node --check platform\.js/);
  assert.match(workflow, /www\/platform\.js/);
});

test('Android APK workflow is manual-only for browser-first development', () => {
  const workflow = read('.github/workflows/android-apk.yml');
  assert.match(workflow, /workflow_dispatch:/);
  assert.doesNotMatch(workflow, /^\s*push:/m);
});

test('deep curriculum contains formal derivations and graded practice', () => {
  const learning = read('learning.js');
  assert.match(learning, /deep-decision/);
  assert.match(learning, /deep-mixed/);
  assert.match(learning, /deep-bayesian-games/);
  assert.match(learning, /Derivation and reasoning/);
  assert.match(learning, /WORKED EXAMPLE/);
  assert.match(learning, /KNOWLEDGE CHECK/);
  assert.match(learning, /stratos\.deepSchool\.progress\.v1/);
  assert.match(learning, /stratos\.deepSchool\.notes\.v1/);
});

test('deep curriculum loads after the platform exposes the reference courses', () => {
  const html = read('index.html');
  const platform = html.indexOf('src="platform.js"');
  const learning = html.indexOf('src="learning.js"');
  assert.ok(platform >= 0 && learning > platform);
  assert.match(read('platform.js'), /app\.getAcademyCourses=courseList/);
});

test('package and workflow syntax-check and package the replacement curriculum', () => {
  const packageJson=read('package.json');
  const workflow=read('.github/workflows/web-and-tests.yml');
  assert.ok(packageJson.includes('node --check learning.js'));
  assert.ok(packageJson.includes('node --check stratos-course-content.js'));
  assert.ok(workflow.includes('node --check learning.js'));
  assert.ok(workflow.includes('node --check stratos-course-content.js'));
  assert.ok(workflow.includes('www/stratos-course-content.js'));
});


test('Pages uploads in a build job and deploys the exact per-attempt artifact from a dependent job',()=>{
  const workflow=read('.github/workflows/pages.yml');
  const build=workflow.indexOf('  build:');
  const deploy=workflow.indexOf('  deploy:');
  assert.ok(build>=0&&deploy>build);
  const buildJob=workflow.slice(build,deploy);
  const deployJob=workflow.slice(deploy);
  assert.ok(buildJob.includes('actions/upload-pages-artifact@v3'));
  assert.ok(buildJob.includes('name: github-pages-${{ github.run_attempt }}'));
  assert.ok(deployJob.includes('needs: build'));
  assert.ok(deployJob.includes('actions/deploy-pages@v4'));
  assert.ok(deployJob.includes('artifact_name: github-pages-${{ github.run_attempt }}'));
});
test('game labs expose mixed N-player and Bayesian candidate searches',()=>{
  const advanced=read('advanced.js');
  const engine=read('engine.js');
  const platform=read('platform.js');
  assert.match(advanced,/multiMixedCalc/);
  assert.match(advanced,/bayesMixedCalc/);
  assert.match(advanced,/solveNPlayerMixedNash/);
  assert.match(advanced,/solveBayesianMixedGame/);
  assert.match(platform,/SUPPORT-POLYTOPE RESULTS/);
  assert.match(engine,/solveBestResponsePolytope/);
});

test('learning catalogue search and progress filters are bundled offline',()=>{
  assert.ok(read('learning.js').includes('deep-course-search'));
  assert.ok(read('learning.js').includes('deep-course-status'));
  assert.ok(read('styles.css').includes('deep-course-filters'));
  assert.ok(read('sw.js').includes('stratos-static-v7'));
  assert.ok(read('sw.js').includes("'./stratos-course-content.js'"));
  const html=read('index.html');
  assert.ok(html.indexOf('src="stratos-course-content.js"')<html.indexOf('src="learning.js"'));
  assert.ok(read('learning.js').includes('courseContent.deepCourses'));
  assert.ok(read('learning.js').includes('data-deep-next'));
  assert.ok(read('learning.js').includes('data-deep-previous'));
});
