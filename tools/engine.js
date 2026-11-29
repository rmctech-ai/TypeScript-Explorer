// Loads the browser TypeScript engine (assets/typescript.js + assets/tslib.js + js/tsrun.js) into Node.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
if (!globalThis.ts) vm.runInThisContext(fs.readFileSync(path.join(root, 'assets/typescript.js'), 'utf8'), { filename: 'typescript.js' });
if (!globalThis.TS_LIBS) vm.runInThisContext(fs.readFileSync(path.join(root, 'assets/tslib.js'), 'utf8'), { filename: 'tslib.js' });
require(path.join(root, 'js/tsrun.js'));
module.exports = globalThis.TsRunner;
if (require.main === module) {
  const code = process.argv[2] === '-f' ? fs.readFileSync(process.argv[3], 'utf8') : process.argv[2];
  globalThis.TsRunner.run(code).then(r => { process.stdout.write(r.out + r.err); console.log('[exit ' + r.exit + ', ' + r.ms + ' ms]'); });
}
