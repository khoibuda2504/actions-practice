const fs = require('node:fs');
const { add, multiply } = require('./math');

const appName = process.env.APP_NAME || 'My App';
const commit = (process.env.GITHUB_SHA || 'local').slice(0, 7);

const html = `<!DOCTYPE html>
<html>
  <head><meta charset="utf-8"><title>${appName}</title></head>
  <body>
    <h1>${appName}</h1>
    <p>2 + 3 = ${add(2, 3)}</p>
    <p>3 × 4 = ${multiply(3, 4)}</p>
    <p><small>Built from commit ${commit} at ${new Date().toISOString()}</small></p>
  </body>
</html>`;

fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
console.log('✅ Built dist/index.html');