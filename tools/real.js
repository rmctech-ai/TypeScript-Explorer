// Runs TypeScript the real way: tsc (TypeScript 6, same tsconfig as the browser engine) then node.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const W = '/tmp/tsreal';
const TSC = process.env.TSC || '/home/claude/.npm-global/lib/node_modules/typescript/lib/tsc.js';
const GLOBALS = () => { require('./engine.js'); return globalThis.TS_LIBS['globals.d.ts']; };
function setup() {
  fs.mkdirSync(W, { recursive: true });
  fs.writeFileSync(W + '/tsconfig.json', JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ES2022', lib: ['ES2023'], types: [], strict: true, noEmitOnError: true, pretty: false, skipLibCheck: true, moduleDetection: 'force' }, files: ['main.ts', 'globals.d.ts'] }, null, 2));
  fs.writeFileSync(W + '/globals.d.ts', GLOBALS());
  fs.writeFileSync(W + '/package.json', '{"type":"module"}\n');
}
function realRun(code) {
  setup();
  try { fs.unlinkSync(W + '/main.js'); } catch (e) {}
  fs.writeFileSync(W + '/main.ts', code);
  const c = cp.spawnSync('node', [TSC, '-p', '.'], { cwd: W, encoding: 'utf8' });
  if (c.status !== 0) return { out: c.stdout + c.stderr, exit: c.status, compile: true };
  const r = cp.spawnSync('node', ['main.js'], { cwd: W, encoding: 'utf8', timeout: 20000 });
  return { out: r.stdout + r.stderr, stdout: r.stdout, stderr: r.stderr, exit: r.status };
}
module.exports = { realRun };
if (require.main === module) { const r = realRun(process.argv[2]); process.stdout.write(r.out); console.log('[exit ' + r.exit + ']'); }
