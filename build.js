// Copies src/ to dist/ and writes dist/build-info.js, so preview builds can
// show which branch and commit they came from. No dependencies.
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const DIST = path.join(__dirname, 'dist');

fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(SRC, DIST, { recursive: true });

const info = {
  env: process.env.VERCEL_ENV || 'development', // production, preview or development
  branch: process.env.VERCEL_GIT_COMMIT_REF || null,
  commit: process.env.VERCEL_GIT_COMMIT_SHA || null,
};
fs.writeFileSync(path.join(DIST, 'build-info.js'), `window.BUILD_INFO = ${JSON.stringify(info)};\n`);
console.log(`Built dist/ (${info.env}${info.branch ? `, ${info.branch}` : ''})`);
