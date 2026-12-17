const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
for (const file of ['index.html','styles.css','app.js','advanced.js','platform.js','beginner.js','stratos-course-content.js','learning.js','engine.js','manifest.webmanifest','sw.js']) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
fs.copyFileSync(path.join(root, 'assets', 'icon.svg'), path.join(out, 'assets', 'icon.svg'));
console.log('Prepared Capacitor web assets in www/.');
