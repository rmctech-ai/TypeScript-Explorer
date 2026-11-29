/* TypeScript Explorer — the in-browser TypeScript engine.
   1. Type-checks your code with the REAL TypeScript 6 compiler (assets/typescript.js), same options as the lessons' tsconfig.json.
   2. If there are no type errors, runs the emitted JavaScript and prints console output the way Node.js does.
   Works in the browser and in Node (tools/verify.js compares it with real `tsc` + `node`). */
(function (root) {
  'use strict';
  const G = typeof window !== 'undefined' ? window : globalThis;

  /* ---------------- console.log formatting: a port of Node's util.inspect (default options) ---------------- */
  const BREAK = 80, COMPACT = 3, DEPTH = 2, MAXARR = 100, MINLINE = 16;
  const kObject = 0, kArrayExtras = 1;
  const strEscapeRe = /[\x00-\x1f\x27\x5c\x7f-\x9f]/;
  const meta = ['\\x00', '\\x01', '\\x02', '\\x03', '\\x04', '\\x05', '\\x06', '\\x07', '\\b', '\\t', '\\n', '\\x0B', '\\f', '\\r', '\\x0E', '\\x0F', '\\x10', '\\x11', '\\x12', '\\x13', '\\x14', '\\x15', '\\x16', '\\x17', '\\x18', '\\x19', '\\x1A', '\\x1B', '\\x1C', '\\x1D', '\\x1E', '\\x1F'];
  function strEscape(str) {
    let q = "'", re = /[\x00-\x1f\x27\x5c\x7f-\x9f]/g;
    if (str.includes("'")) {
      if (!str.includes('"')) { q = '"'; re = /[\x00-\x1f\x5c\x7f-\x9f]/g; }
      else if (!str.includes('`') && !str.includes('${')) { q = '`'; re = /[\x00-\x1f\x5c\x7f-\x9f]/g; }
    }
    if (str.length < 5000 && !(q === "'" ? strEscapeRe : /[\x00-\x1f\x5c\x7f-\x9f]/).test(str)) return q + str + q;
    return q + str.replace(re, c => { const n = c.charCodeAt(0); if (c === "'") return "\\'"; if (c === '\\') return '\\\\'; if (n < 32) return meta[n]; return '\\x' + n.toString(16).toUpperCase().padStart(2, '0'); }) + q;
  }
  const keyRe = /^[a-zA-Z_][a-zA-Z_0-9]*$/;
  function fmtNumber(n) { return Object.is(n, -0) ? '-0' : String(n); }
  function fmtPrimitive(v, ctx) {
    if (typeof v === 'string') {
      if (v.length > MINLINE && v.length > BREAK - ctx.indentationLvl - 4) {
        const lines = v.split(/(?<=\n)/);
        return lines.map(l => strEscape(l)).join(' +\n' + ' '.repeat(ctx.indentationLvl + 2));
      }
      return strEscape(v);
    }
    if (typeof v === 'number') return fmtNumber(v);
    if (typeof v === 'bigint') return v + 'n';
    if (typeof v === 'boolean') return String(v);
    if (typeof v === 'undefined') return 'undefined';
    return v.toString(); // symbol
  }
  function ctorName(obj) {
    let o = obj;
    while (o !== null && o !== undefined) {
      const d = Object.getOwnPropertyDescriptor(o, 'constructor');
      if (d && typeof d.value === 'function' && d.value.name !== '') return d.value.name;
      o = Object.getPrototypeOf(o);
    }
    return null;
  }
  function getPrefix(constructor, tag, fallback, size) {
    size = size || '';
    if (constructor === null) return tag !== '' && fallback !== tag ? `[${fallback}${size}: null prototype] [${tag}] ` : `[${fallback}${size}: null prototype] `;
    if (tag !== '' && constructor !== tag) return `${constructor}${size} [${tag}] `;
    return `${constructor}${size} `;
  }
  function ownKeys(v) { const ks = Object.keys(v); const sy = Object.getOwnPropertySymbols(v).filter(s => Object.getOwnPropertyDescriptor(v, s).enumerable); return ks.concat(sy); }
  function fnBase(v, constructor) {
    const src = Function.prototype.toString.call(v);
    if (src.startsWith('class') && /^class\s*[\w$]*\s*(extends|\{)/.test(src.replace(/\s+/g, ' '))) {
      let b = `[class ${v.name || '(anonymous)'}`;
      const sup = Object.getPrototypeOf(v); if (sup && sup.name) b += ` extends ${sup.name}`;
      return b + ']';
    }
    let type = 'Function';
    if (constructor === 'AsyncFunction') type = 'AsyncFunction'; else if (constructor === 'GeneratorFunction') type = 'GeneratorFunction'; else if (constructor === 'AsyncGeneratorFunction') type = 'AsyncGeneratorFunction';
    let b = `[${type}`; if (constructor === null) b += ' (null prototype)';
    b += v.name === '' ? ' (anonymous)' : `: ${v.name}`; b += ']';
    if (constructor !== type && constructor !== null) b += ` ${constructor}`;
    return b;
  }
  function formatValue(ctx, v, recurseTimes) {
    if (typeof v !== 'object' && typeof v !== 'function') return fmtPrimitive(v, ctx);
    if (v === null) return 'null';
    if (ctx.seen.includes(v)) {
      let index = 1;
      if (ctx.circular === undefined) { ctx.circular = new Map(); ctx.circular.set(v, index); }
      else { index = ctx.circular.get(v); if (index === undefined) { index = ctx.circular.size + 1; ctx.circular.set(v, index); } }
      return `[Circular *${index}]`;
    }
    return formatRaw(ctx, v, recurseTimes);
  }
  function formatRaw(ctx, value, recurseTimes) {
    let keys; const constructor = ctorName(value);
    let tag = value[Symbol.toStringTag]; if (typeof tag !== 'string' || (tag !== '' && (constructor === tag))) tag = '';
    let base = '', formatter = () => [], braces, noIterator = true, extrasType = kObject;
    if (Symbol.iterator in value || constructor === null) {
      noIterator = false;
      if (Array.isArray(value)) {
        const prefix = (constructor !== 'Array' || tag !== '') ? getPrefix(constructor, tag, 'Array', `(${value.length})`) : '';
        keys = Object.keys(value).filter(k => !/^(0|[1-9]\d*)$/.test(k) || +k >= value.length);
        braces = [`${prefix}[`, ']'];
        if (value.length === 0 && keys.length === 0) return `${braces[0]}]`;
        extrasType = kArrayExtras; formatter = formatArray;
      } else if (value instanceof Set) {
        const prefix = getPrefix(constructor, tag, 'Set', `(${value.size})`); keys = ownKeys(value);
        formatter = formatSet; if (value.size === 0 && keys.length === 0) return `${prefix}{}`; braces = [`${prefix}{`, '}'];
      } else if (value instanceof Map) {
        const prefix = getPrefix(constructor, tag, 'Map', `(${value.size})`); keys = ownKeys(value);
        formatter = formatMap; if (value.size === 0 && keys.length === 0) return `${prefix}{}`; braces = [`${prefix}{`, '}'];
      } else noIterator = true;
    }
    if (noIterator) {
      keys = ownKeys(value); braces = ['{', '}'];
      if (typeof value === 'function') { base = fnBase(value, constructor); if (keys.length === 0) return base; }
      else if (constructor === 'Object') { if (tag !== '') braces[0] = `${getPrefix(constructor, tag, 'Object')}{`; if (keys.length === 0) return `${braces[0]}}`; }
      else if (value instanceof RegExp) { base = RegExp.prototype.toString.call(value); const p = getPrefix(constructor, tag, 'RegExp'); if (p !== 'RegExp ') base = `${p}${base}`; if (keys.length === 0) return base; }
      else if (value instanceof Date) { base = Number.isNaN(value.getTime()) ? Date.prototype.toString.call(value) : Date.prototype.toISOString.call(value); const p = getPrefix(constructor, tag, 'Date'); if (p !== 'Date ') base = `${p}${base}`; if (keys.length === 0) return base; }
      else if (value instanceof Error) { base = formatError(value); keys = keys.filter(k => k !== 'stack' && k !== 'message'); if (keys.length === 0) return base; }
      else if (typeof Promise !== 'undefined' && value instanceof Promise) { braces[0] = `${getPrefix(constructor, tag, 'Promise')}{`; formatter = () => ['<pending>']; }
      else { if (keys.length === 0) return `${getPrefix(constructor, tag, 'Object')}{}`; braces[0] = `${getPrefix(constructor, tag, 'Object')}{`; }
    }
    if (recurseTimes > ctx.depth) { let n = getPrefix(constructor, tag, 'Object').slice(0, -1); if (constructor !== null) n = `[${n}]`; return n; }
    recurseTimes += 1;
    ctx.seen.push(value); ctx.currentDepth = recurseTimes;
    const output = formatter(ctx, value, recurseTimes);
    for (let i = 0; i < keys.length; i++) output.push(formatProperty(ctx, value, recurseTimes, keys[i], extrasType));
    if (ctx.circular !== undefined) { const index = ctx.circular.get(value); if (index !== undefined) { const ref = `<ref *${index}>`; base = base === '' ? ref : `${ref} ${base}`; } }
    ctx.seen.pop();
    return reduceToSingleString(ctx, output, base, braces, extrasType, recurseTimes, value);
  }
  function formatError(err) { const name = err.name || 'Error'; return `${name}${err.message ? ': ' + err.message : ''}\n    at <anonymous>`; }
  function formatArray(ctx, value, recurseTimes) {
    const len = Math.min(MAXARR, value.length), remaining = value.length - len, out = [];
    for (let i = 0; i < len; i++) {
      if (!Object.prototype.hasOwnProperty.call(value, i)) { let j = i; while (j < len && !Object.prototype.hasOwnProperty.call(value, j)) j++; const n = j - i; out.push(`<${n} empty item${n > 1 ? 's' : ''}>`); i = j - 1; continue; }
      out.push(formatProperty(ctx, value, recurseTimes, i, kArrayExtras));
    }
    if (remaining > 0) out.push(`... ${remaining} more item${remaining > 1 ? 's' : ''}`);
    return out;
  }
  function formatSet(ctx, value, recurseTimes) { const out = []; ctx.indentationLvl += 2; for (const v of value) out.push(formatValue(ctx, v, recurseTimes)); ctx.indentationLvl -= 2; return out; }
  function formatMap(ctx, value, recurseTimes) { const out = []; ctx.indentationLvl += 2; for (const [k, v] of value) out.push(`${formatValue(ctx, k, recurseTimes)} => ${formatValue(ctx, v, recurseTimes)}`); ctx.indentationLvl -= 2; return out; }
  function formatProperty(ctx, value, recurseTimes, key, type) {
    let name, str;
    const desc = Object.getOwnPropertyDescriptor(value, key) || { value: value[key], enumerable: true };
    if (desc.value !== undefined) { ctx.indentationLvl += 2; str = formatValue(ctx, desc.value, recurseTimes); ctx.indentationLvl -= 2; }
    else if (desc.get !== undefined) str = desc.set !== undefined ? '[Getter/Setter]' : '[Getter]';
    else if (desc.set !== undefined) str = '[Setter]';
    else str = 'undefined';
    if (type === kArrayExtras) return str;
    if (typeof key === 'symbol') name = `[${key.toString()}]`;
    else if (key === '__proto__') name = "['__proto__']";
    else if (desc.enumerable === false) name = `[${key}]`;
    else if (keyRe.test(key)) name = key;
    else name = strEscape(key);
    return `${name}: ${str}`;
  }
  function groupArrayElements(ctx, output, value) {
    let totalLength = 0, maxLength = 0, i = 0, outputLength = output.length;
    if (MAXARR < output.length) outputLength--;
    const sep = 2, dataLen = new Array(outputLength);
    for (; i < outputLength; i++) { const len = output[i].length; dataLen[i] = len; totalLength += len + sep; if (maxLength < len) maxLength = len; }
    const actualMax = maxLength + sep;
    if (actualMax * 3 + ctx.indentationLvl < BREAK && (totalLength / actualMax > 5 || maxLength <= 6)) {
      const averageBias = Math.sqrt(actualMax - totalLength / output.length), biasedMax = Math.max(actualMax - 3 - averageBias, 1);
      const columns = Math.min(Math.round(Math.sqrt(2.5 * biasedMax * outputLength) / biasedMax), Math.floor((BREAK - ctx.indentationLvl) / actualMax), COMPACT * 4, 15);
      if (columns <= 1) return output;
      const tmp = [], maxLineLength = [];
      for (let c = 0; c < columns; c++) { let lineLength = 0; for (let j = c; j < output.length; j += columns) if (dataLen[j] > lineLength) lineLength = dataLen[j]; maxLineLength.push(lineLength + sep); }
      let padStart = true;
      if (value !== undefined) for (let k = 0; k < output.length; k++) if (typeof value[k] !== 'number' && typeof value[k] !== 'bigint') { padStart = false; break; }
      for (let k = 0; k < outputLength; k += columns) {
        const max = Math.min(k + columns, outputLength); let str = '', j = k;
        for (; j < max - 1; j++) { const padding = maxLineLength[j - k] + output[j].length - dataLen[j]; str += padStart ? `${output[j]}, `.padStart(padding, ' ') : `${output[j]}, `.padEnd(padding, ' '); }
        if (padStart) { const padding = maxLineLength[j - k] + output[j].length - dataLen[j] - sep; str += output[j].padStart(padding, ' '); } else str += output[j];
        tmp.push(str);
      }
      if (MAXARR < output.length) tmp.push(output[outputLength]);
      output = tmp;
    }
    return output;
  }
  function isBelowBreakLength(output, start, base) {
    let total = output.length + start; if (total + output.length > BREAK) return false;
    for (let i = 0; i < output.length; i++) { total += output[i].length; if (total > BREAK) return false; }
    return base === '' || !base.includes('\n');
  }
  function reduceToSingleString(ctx, output, base, braces, extrasType, recurseTimes, value) {
    const entries = output.length;
    if (extrasType === kArrayExtras && entries > 6) output = groupArrayElements(ctx, output, value);
    if (ctx.currentDepth - recurseTimes < COMPACT && entries === output.length) {
      const start = output.length + ctx.indentationLvl + braces[0].length + base.length + 10;
      if (isBelowBreakLength(output, start, base)) { const joined = output.join(', '); if (!joined.includes('\n')) return `${base ? `${base} ` : ''}${braces[0]} ${joined} ${braces[1]}`; }
    }
    const ind = '\n' + ' '.repeat(ctx.indentationLvl);
    return `${base ? `${base} ` : ''}${braces[0]}${ind}  ${output.join(`,${ind}  `)}${ind}${braces[1]}`;
  }
  function inspect(v, depth) { return formatValue({ seen: [], indentationLvl: 0, currentDepth: 0, circular: undefined, depth: depth == null ? DEPTH : depth }, v, 0); }
  function formatArgs(args) {
    if (args.length === 0) return '';
    let first = args[0], a = 0, str = '';
    if (typeof first === 'string' && args.length > 1 && /%[sdifjoOc%]/.test(first)) {
      a = 1; let last = 0;
      for (let i = 0; i < first.length - 1; i++) {
        if (first.charCodeAt(i) !== 37) continue; const c = first[i + 1]; let rep = null;
        if (c === '%') { str += first.slice(last, i) + '%'; last = i + 2; i++; continue; }
        if (a >= args.length) continue;
        const x = args[a];
        if (c === 's') rep = typeof x === 'string' ? x : (typeof x === 'object' && x !== null ? inspect(x, 0) : typeof x === 'bigint' ? x + 'n' : fmtPrimitiveLoose(x));
        else if (c === 'd' || c === 'i') rep = typeof x === 'bigint' ? x + 'n' : typeof x === 'symbol' ? 'NaN' : fmtNumber(c === 'i' ? parseInt(x) : Number(x));
        else if (c === 'f') rep = typeof x === 'symbol' ? 'NaN' : fmtNumber(parseFloat(x));
        else if (c === 'j') { try { rep = JSON.stringify(x); } catch (e) { rep = '[Circular]'; } }
        else if (c === 'o' || c === 'O') rep = inspect(x);
        else if (c === 'c') rep = '';
        if (rep !== null) { str += first.slice(last, i) + rep; last = i + 2; i++; a++; }
      }
      str += first.slice(last);
    }
    for (; a < args.length; a++) { const v = args[a]; str += (str || a > 0 ? ' ' : '') + (typeof v === 'string' ? v : inspect(v)); }
    return str;
  }
  function fmtPrimitiveLoose(x) { return typeof x === 'number' ? fmtNumber(x) : String(x); }

  /* ---------------- compiler ---------------- */
  const OPTIONS = { target: 'ES2022', module: 'ES2022', lib: ['lib.es2023.d.ts'], types: [], strict: true, noEmitOnError: true, skipLibCheck: true, moduleDetection: 'force' };
  let ts = null, libCache = null;
  function opts() {
    return { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022, lib: OPTIONS.lib, types: [], strict: true, noEmitOnError: true, skipLibCheck: true, moduleDetection: ts.ModuleDetectionKind.Force };
  }
  function compile(code) {
    ts = ts || G.ts; const LIBS = G.TS_LIBS;
    const o = opts();
    if (!libCache) { libCache = {}; for (const f of Object.keys(LIBS)) libCache['/' + f] = ts.createSourceFile('/' + f, LIBS[f], ts.ScriptTarget.ES2022, false); }
    const files = { '/main.ts': code };
    const outputs = {};
    const host = {
      getSourceFile: (fn, lv) => libCache[fn] || (files[fn] != null ? ts.createSourceFile(fn, files[fn], lv || ts.ScriptTarget.ES2022, false) : undefined),
      getDefaultLibFileName: () => '/lib.es2023.d.ts', getDefaultLibLocation: () => '/',
      writeFile: (fn, data) => { outputs[fn] = data; },
      getCurrentDirectory: () => '/', getDirectories: () => [], fileExists: fn => !!(libCache[fn] || files[fn] != null), readFile: fn => files[fn] != null ? files[fn] : (LIBS[fn.slice(1)]),
      getCanonicalFileName: f => f, useCaseSensitiveFileNames: () => true, getNewLine: () => '\n', realpath: f => f, directoryExists: () => true
    };
    const program = ts.createProgram(['/main.ts', '/globals.d.ts'], o, host);
    const diags = ts.getPreEmitDiagnostics(program);
    let text = '';
    if (diags.length) {
      text = ts.formatDiagnostics(diags, { getCurrentDirectory: () => '/', getCanonicalFileName: f => f, getNewLine: () => '\n' });
    }
    const emit = program.emit();
    return { errors: diags.length, diagText: text, js: outputs['/main.js'] || null };
  }

  /* ---------------- runner ---------------- */
  async function execute(js, opts2) {
    opts2 = opts2 || {};
    let out = '', err = '', failed = null;
    const MAX = 200000; let size = 0;
    const w = (s, isErr) => { size += s.length; if (size > MAX) { if (size - s.length <= MAX) err += '\n… output cut at 200 KB\n'; return; } if (isErr) err += s; else out += s; };
    const log = (...a) => w(formatArgs(a) + '\n', false), elog = (...a) => w(formatArgs(a) + '\n', true);
    const con = { log, info: log, debug: log, error: elog, warn: elog, table: log };
    const pending = new Set();
    const realST = G.setTimeout.bind(G), realCT = G.clearTimeout.bind(G);
    let order = 0;
    const st = (fn, ms, ...args) => { const id = realST(() => { pending.delete(id); try { fn(...args); } catch (e) { if (!failed) failed = e; } }, Math.min(Math.max(+ms || 0, 0), 3000)); pending.add(id); order++; return id; };
    const ct = id => { pending.delete(id); realCT(id); };
    const body = js.replace(/^export \{\};\s*$/m, '');
    let fn;
    try { fn = new Function('console', 'setTimeout', 'clearTimeout', 'globalThis', '"use strict";\nreturn (async () => {\n' + body + '\n})();'); }
    catch (e) { return { out, err: 'SyntaxError: ' + e.message + '\n', exit: 1 }; }
    const t0 = Date.now();
    try { await fn(con, st, ct, G); } catch (e) { failed = failed || e; }
    while (pending.size && !failed && Date.now() - t0 < (opts2.timeout || 8000)) await new Promise(r => realST(r, 5));
    await new Promise(r => realST(r, 0));
    if (failed) { const e = failed; const msg = (e && e.name ? e.name : 'Error') + (e && e.message ? ': ' + e.message : ''); w(`Uncaught ${e instanceof Error ? msg : 'exception: ' + inspect(e)}\n`, true); return { out, err, exit: 1, uncaught: true }; }
    return { out, err, exit: 0 };
  }
  async function run(code, o) {
    const t0 = Date.now();
    let c; try { c = compile(code); } catch (e) { return { out: '', err: 'TypeScript engine error: ' + (e.message || e) + '\n', exit: 70, ms: Date.now() - t0 }; }
    if (c.errors) return { out: '', err: c.diagText, exit: 1, compile: true, ms: Date.now() - t0 };
    const r = await execute(c.js, o);
    r.ms = Date.now() - t0; r.js = c.js; return r;
  }

  /* ---------------- lazy loading in the browser ---------------- */
  let loading = null;
  function load() {
    if (G.ts && G.TS_LIBS) { ts = G.ts; return Promise.resolve(); }
    if (loading) return loading;
    const add = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src + '. Check your connection and try again.')); document.head.appendChild(s); });
    loading = Promise.all([add('assets/typescript.js'), add('assets/tslib.js')]).then(() => { ts = G.ts; });
    loading.catch(() => { loading = null; });
    return loading;
  }
  const ready = () => !!(G.ts && G.TS_LIBS);
  async function runCode(code, o) { await load(); return run(code, o); }

  root.TsRunner = { load, ready, run: runCode, compile: c => compile(c), inspect, formatArgs, OPTIONS };
})(typeof window !== 'undefined' ? window : globalThis);
