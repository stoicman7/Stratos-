const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('browser loads the platform layer after the core and advanced layers', () => {
  const html = read('index.html');
  const order = ['engine.js', 'app.js', 'advanced.js', 'platform.js'].map(file => html.indexOf('src="' + file + '"'));
  assert.ok(order.every(index => index >= 0));
  assert.deepEqual(order, order.slice().sort((a, b) => a - b));
});

test('sidebar provides the platform navigation mount', () => {
  const html = read('index.html');
  assert.match(html, /id="platformNav"/);
  assert.match(html, /data-view="academy"/);
});

test('offline and Capacitor bundles include platform.js', () => {
  assert.match(read('scripts/prepare-web.js'), /'platform\.js'/);
  assert.match(read('sw.js'), /\.\/platform\.js/);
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
