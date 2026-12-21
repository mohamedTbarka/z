'use strict';
// The prompt of Z, imitated. The real one compiles each line to x86-64;
// this one walks the same little language in the browser.
(() => {
const FONT = Uint8Array.from(atob('AAAAAAAAAAB+gaWBvZmBfn7/2//D5/9+bP7+/nw4EAAQOHz+fDgQADh8OP7+fDh8EBA4fP58OHwAABg8PBgAAP//58PD5///ADxmQkJmPAD/w5m9vZnD/w8HD33MzMx4PGZmZjwYfhg/Mz8wMHDw4H9jf2NjZ+bAmVo85+c8WpmA4Pj++OCAAAIOPv4+DgIAGDx+GBh+PBhmZmZmZgBmAH/b23sbGxsAPmM4bGw4zHgAAAAAfn5+ABg8fhh+PBj/GDx+GBgYGAAYGBgYfjwYAAAYDP4MGAAAADBg/mAwAAAAAMDAwP4AAAAkZv9mJAAAABg8fv//AAAA//9+PBgAAAAAAAAAAAAAMHh4MDAAMABsbGwAAAAAAGxs/mz+bGwAMHzAeAz4MAAAxswYMGbGADhsOHbczHYAYGDAAAAAAAAYMGBgYDAYAGAwGBgYMGAAAGY8/zxmAAAAMDD8MDAAAAAAAAAAMDBgAAAA/AAAAAAAAAAAADAwAAYMGDBgwIAAfMbO3vbmfAAwcDAwMDD8AHjMDDhgzPwAeMwMOAzMeAAcPGzM/gweAPzA+AwMzHgAOGDA+MzMeAD8zAwYMDAwAHjMzHjMzHgAeMzMfAwYcAAAMDAAADAwAAAwMAAAMDBgGDBgwGAwGAAAAPwAAPwAAGAwGAwYMGAAeMwMGDAAMAB8xt7e3sB4ADB4zMz8zMwA/GZmfGZm/AA8ZsDAwGY8APhsZmZmbPgA/mJoeGhi/gD+Ymh4aGDwADxmwMDOZj4AzMzM/MzMzAB4MDAwMDB4AB4MDAzMzHgA5mZseGxm5gDwYGBgYmb+AMbu/v7WxsYAxub23s7GxgA4bMbGxmw4APxmZnxgYPAAeMzMzNx4HAD8ZmZ8bGbmAHjM4HAczHgA/LQwMDAweADMzMzMzMz8AMzMzMzMeDAAxsbG1v7uxgDGxmw4OGzGAMzMzHgwMHgA/saMGDJm/gB4YGBgYGB4AMBgMBgMBgIAeBgYGBgYeAAQOGzGAAAAAAAAAAAAAAD/MDAYAAAAAAAAAHgMfMx2AOBgYHxmZtwAAAB4zMDMeAAcDAx8zMx2AAAAeMz8wHgAOGxg8GBg8AAAAHbMzHwM+OBgbHZmZuYAMABwMDAweAAMAAwMDMzMeOBgZmx4bOYAcDAwMDAweAAAAMz+/tbGAAAA+MzMzMwAAAB4zMzMeAAAANxmZnxg8AAAdszMfAweAADcdmZg8AAAAHzAeAz4ABAwfDAwNBgAAADMzMzMdgAAAMzMzHgwAAAAxtb+/mwAAADGbDhsxgAAAMzMzHwM+AAA/JgwZPwAHDAw4DAwHAAYGBgAGBgYAOAwMBwwMOAAdtwAAAAAAAAAEDhsxsb+AA=='), c => c.charCodeAt(0));
// Z's sixteen colours (kernel/gfx.c).
const PAL = ['#14171D', '#3B6FD4', '#3F9E5A', '#2F9AA8', '#C44B4B', '#A25FC0', '#C08A3E', '#C5CAD3',
  '#5B6370', '#6EA3FF', '#7FD48F', '#6FD3DF', '#F07A7A', '#D08DF0', '#F0D070', '#F4F6FA'];
const RGB = (r, g, b) => `rgb(${r * 51},${g * 51},${b * 51})`;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);

// ---------------------------------------------------------------- the mlouk
const MLOUK = [
  ['Chamharouch', 6, 'king and judge of the djinn', 'supervisor: brings back a daemon that falls after 1, 4, then 9 s, and banishes it at the fourth fall in a minute', 'king and judge: raises the fallen', 'D3 D3 A3*'],
  ['Jilali', 15, 'white, opens the lila', 'opens things at their hour: At("23:00", "Lila;"); In(60, "Sky;");', 'opens each thing at its hour', 'D4 F4 G4 A4'],
  ['Bouderbala', -1, 'the patched cloak', 'buries each file saved with Edit in the khzana, on disk, and digs them all up at boot', 'buries files in the khzana', 'G4 F4 G4 D4'],
  ['Moussa', 9, 'blue, the sea', 'walks the heap every 2 s: a program that writes past its MAlloc breaks the next header, and he says where', 'keeps the sea of memory', 'A4 C5 A4 G4'],
  ['Hammou', 12, 'red, the knife', 'names a window that eats over 90% of the processor for 20 s, and with Knife(1); cuts it after a minute', 'the knife: watches the hungry', 'D4 D4 F4 D4'],
  ['Mimoun', 8, 'black', 'a night veil when nobody has typed for a while; a key lifts it and does nothing else', 'keeps the night: the veil', 'D3 F3 D3 C3'],
  ['Chorfa', 10, 'green, the lineage', 'a fingerprint of every page of the kernel\'s code, read again every 10 s, and of every file in the khzana, every minute', 'keep the lineage: kernel, files', 'F4 G4 A4 C5'],
  ['Mira', 14, 'yellow, joy', 'plays music for everyone: Sing("D4 F4 G4 A4*");', 'sings for everyone', 'A4 C5 D5 C5'],
  ['Malika', 13, 'violet, perfume', 'an incense burner on the desktop; the smoke takes the colour of whoever spoke last', 'incense on the desktop', 'C5 A4 G4 A4'],
  ['Aicha', 3, 'the river', 'stirs Rand with the clock cycle counter at each key and mouse move', 'stirs Rand with your hands', 'D5 C5 A4 F4*'],
];
const mlkColour = i => MLOUK[i][1] < 0 ? '#F07A7A' : PAL[MLOUK[i][1]];

// ---------------------------------------------------------------- sound
let audio = null;
// Sing("D4 F4 G4 A4*"): a letter, # for sharp, the octave, * doubles, / halves, - rests.
function sing(s) {
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const semi = { A: 9, B: 11, C: 0, D: 2, E: 4, F: 5, G: 7 };
  let t = audio.currentTime + 0.02, i = 0;
  while (i < s.length) {
    const c = s[i];
    let f = -1, d = 0.12;
    if (c === '-') { f = 0; i++; }
    else if (semi[c] !== undefined) {
      let n = semi[c], o = 4; i++;
      if (s[i] === '#') { n++; i++; }
      if (/[0-9]/.test(s[i] || '')) { o = +s[i]; i++; }
      f = 261.63 * Math.pow(2, n / 12 + (o - 4));
    } else i++;
    while (s[i] === '*') { d *= 2; i++; }
    while (s[i] === '/') { d /= 2; i++; }
    if (f > 0) {
      const osc = audio.createOscillator(), g = audio.createGain();
      osc.type = 'square'; osc.frequency.value = f;
      g.gain.setValueAtTime(0.035, t); g.gain.setValueAtTime(0, t + d * 0.9);
      osc.connect(g).connect(audio.destination); osc.start(t); osc.stop(t + d);
    }
    if (f >= 0) t += d;
  }
}

// ---------------------------------------------------------------- the top bar
const said = $('said');
let smokeColour = PAL[13], saidTimer = 0;
function speak(i, words) {
  said.textContent = `${MLOUK[i][0]}: ${words}`;
  said.style.color = mlkColour(i);
  said.classList.add('on');
  smokeColour = mlkColour(i);
  document.querySelectorAll('.loz').forEach(b => b.classList.toggle('speaking', +b.dataset.mlk === i));
  clearTimeout(saidTimer);
  saidTimer = setTimeout(() => {
    said.classList.remove('on');
    document.querySelectorAll('.loz.speaking').forEach(b => b.classList.remove('speaking'));
  }, 5000);
}
function lozenge(i) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'loz' + (MLOUK[i][1] < 0 ? ' patched' : '');
  b.style.setProperty('--c', mlkColour(i));
  b.dataset.mlk = i;
  b.setAttribute('aria-label', `${MLOUK[i][0]}: play the tune`);
  b.addEventListener('click', () => { speak(i, MLOUK[i][4]); sing(MLOUK[i][5]); });
  return b;
}
MLOUK.forEach((m, i) => $('lozenges').appendChild(lozenge(i)));
const court = $('court');
MLOUK.forEach((m, i) => {
  const tr = document.createElement('tr');
  const td = document.createElement('td'), who = document.createElement('span');
  who.className = 'who'; who.append(lozenge(i), m[0]); td.append(who);
  const a = document.createElement('td'); a.textContent = m[2];
  const b = document.createElement('td'); b.textContent = m[3];
  tr.append(td, a, b); court.append(tr);
});

// ---------------------------------------------------------------- the terminal
const out = $('out'), inp = $('in'), tbody = $('tbody'), scr = $('scr'), closeBtn = $('close');
let colour = 7;
function put(s, c = colour) {
  if (!s) return;
  const last = out.lastChild;
  if (last && last.nodeType === 1 && last.tagName === 'SPAN' && last.dataset.c == c) last.textContent += s;
  else {
    const sp = document.createElement('span');
    sp.style.color = PAL[c]; sp.dataset.c = c; sp.textContent = s;
    out.appendChild(sp);
  }
  while (out.childNodes.length > 1500) out.removeChild(out.firstChild);
}
function putLink(s, href) {
  const a = document.createElement('a'); a.href = href; a.textContent = s; out.appendChild(a);
}
const pad = (s, n) => String(s).padEnd(n);
// How many characters fit on a line of the terminal.
function columns() {
  const probe = document.createElement('span'); probe.textContent = 'MMMMMMMMMM'; out.appendChild(probe);
  const w = probe.getBoundingClientRect().width / 10; probe.remove();
  return w ? Math.floor(out.clientWidth / w) : 80;
}
const toEnd = () => { tbody.scrollTop = tbody.scrollHeight; };

function banner() {
  put('Z', 14); put('  64-bit, ring 0, one address space.\n', 7);
  put('The prompt is a compiler: each line becomes machine code and runs.\n');
  put('This one is a web page that imitates it. Try  ');
  put('Help;', 15); put('  or  '); put('Raml;', 15); put('\nor  '); put('Mlouk;', 15); put('  or  ');
  put('Mandel;', 15); put('  or  '); put('Nim("m7md", "3li");', 15); put('  or  '); put('Programs;', 15); put('\n\n');
}

// ---------------------------------------------------------------- ZC, small
class ZErr extends Error {}
const fail = (msg, arg) => { throw new ZErr(arg === undefined ? msg : `${msg} '${arg}'`); };
const TYPES = new Set(['I64', 'U8', 'U0', 'U64', 'I32', 'U32', 'Bool', 'U16', 'I16', 'I8']);
const ASG = new Set(['=', '+=', '-=', '*=', '/=', '%=']);

function lex(src) {
  const t = [];
  const two = ['<<', '>>', '<=', '>=', '==', '!=', '&&', '||', '+=', '-=', '*=', '/=', '%=', '++', '--'];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/' && src[i + 1] === '/') break;
    let m;
    if ((m = /^(0x[0-9a-fA-F]+|[0-9]+)/.exec(src.slice(i)))) { t.push({ k: 'num', v: BigInt(m[0]) }); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_]\w*/.exec(src.slice(i)))) { t.push({ k: 'id', v: m[0] }); i += m[0].length; continue; }
    if (c === '"' || c === "'") {
      let s = '', j = i + 1;
      while (j < src.length && src[j] !== c) {
        if (src[j] === '\\') { j++; const e = src[j]; s += e === 'n' ? '\n' : e === 't' ? '\t' : e === '0' ? '\0' : e; }
        else s += src[j];
        j++;
      }
      if (j >= src.length) fail('the string has no end');
      if (c === '"') t.push({ k: 'str', v: s });
      else t.push({ k: 'num', v: BigInt(s.charCodeAt(0) || 0) });
      i = j + 1; continue;
    }
    const p = src.substr(i, 2);
    if (two.includes(p)) { t.push({ k: 'op', v: p }); i += 2; continue; }
    if ('+-*/%()<>=!&|^~,;{}[]?:'.includes(c)) { t.push({ k: 'op', v: c }); i++; continue; }
    fail('unexpected character', c);
  }
  t.push({ k: 'eof', v: 'end of line' });
  return t;
}

function parse(src) {
  const t = lex(src);
  let p = 0;
  const peek = (o = 0) => t[p + o];
  const is = v => t[p].k !== 'str' && t[p].v === v;
  const next = () => t[p++];
  const want = v => { if (!is(v)) fail(`expected ${v} before`, String(t[p].v)); return next(); };
  const semi = () => { if (is(';')) next(); else if (t[p].k !== 'eof' && !is('}')) fail('expected ; before', String(t[p].v)); };

  function stmt() {
    const k = peek();
    if (is('{')) { next(); const b = []; while (!is('}')) { if (peek().k === 'eof') fail('expected }'); b.push(stmt()); } next(); return { t: 'block', b }; }
    if (is(';')) { next(); return { t: 'block', b: [] }; }
    if (k.k === 'id') {
      if (k.v === 'if') { next(); want('('); const c = expr(); want(')'); const a = stmt(); let e = null; if (is('else')) { next(); e = stmt(); } return { t: 'if', c, a, e }; }
      if (k.v === 'while') { next(); want('('); const c = expr(); want(')'); return { t: 'while', c, s: stmt() }; }
      if (k.v === 'for') {
        next(); want('(');
        const i = is(';') ? null : (TYPES.has(peek().v) ? decl() : expr()); want(';');
        const c = is(';') ? null : expr(); want(';');
        const s = is(')') ? null : expr(); want(')');
        return { t: 'for', i, c, s2: s, s: stmt() };
      }
      if (k.v === 'return') { next(); const e = (is(';') || peek().k === 'eof') ? null : expr(); semi(); return { t: 'ret', e }; }
      if (k.v === 'break' || k.v === 'continue') { next(); semi(); return { t: k.v }; }
      if (TYPES.has(k.v)) {
        let o = 1; while (peek(o).v === '*') o++;
        if (peek(o).k === 'id' && peek(o + 1).v === '(') {
          next(); while (is('*')) next();
          const name = next().v; want('(');
          const params = [];
          while (!is(')')) {
            if (!TYPES.has(peek().v)) fail('expected a type before', String(peek().v));
            next(); while (is('*')) next();
            if (peek().k !== 'id') fail('expected a name before', String(peek().v));
            params.push(next().v);
            if (is(',')) next(); else if (!is(')')) fail('expected , or ) before', String(peek().v));
          }
          next();
          if (!is('{')) fail('expected { before', String(peek().v));
          return { t: 'fn', name, params, body: stmt() };
        }
        const d = decl(); semi(); return d;
      }
    }
    if (k.k === 'str') {
      next(); const args = [];
      while (is(',')) { next(); args.push(assign()); }
      semi(); return { t: 'print', f: k.v, args };
    }
    const e = expr(); semi(); return { t: 'expr', e };
  }
  function decl() {
    next(); const vars = [];
    do {
      if (vars.length) next();
      while (is('*')) next();
      if (peek().k !== 'id') fail('expected a name before', String(peek().v));
      const name = next().v; let size = null, init = null;
      if (is('[')) { next(); size = expr(); want(']'); }
      if (is('=')) { next(); init = assign(); }
      vars.push({ name, size, init });
    } while (is(','));
    return { t: 'decl', vars };
  }
  const expr = () => assign();
  function assign() {
    const l = cond();
    if (t[p].k === 'op' && ASG.has(t[p].v)) {
      const op = next().v;
      if (l.t !== 'var' && l.t !== 'idx') fail('cannot assign to this');
      return { t: 'asg', op, l, r: assign() };
    }
    return l;
  }
  function cond() {
    const c = bin(0);
    if (is('?')) { next(); const a = assign(); want(':'); return { t: 'cond', c, a, b: cond() }; }
    return c;
  }
  const LEVELS = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
  function bin(n) {
    if (n === LEVELS.length) return unary();
    let l = bin(n + 1);
    while (t[p].k === 'op' && LEVELS[n].includes(t[p].v)) { const op = next().v; l = { t: 'bin', op, l, r: bin(n + 1) }; }
    return l;
  }
  function unary() {
    if (t[p].k === 'op' && ['-', '!', '~', '+'].includes(t[p].v)) { const op = next().v; return { t: 'un', op, e: unary() }; }
    if (t[p].k === 'op' && (t[p].v === '++' || t[p].v === '--')) { const op = next().v; return { t: 'pre', op, e: unary() }; }
    if (is('&')) { next(); if (peek().k !== 'id') fail('expected a name after &'); return { t: 'addr', name: next().v }; }
    return postfix();
  }
  function postfix() {
    let e = primary();
    for (;;) {
      if (is('[')) { next(); const i = expr(); want(']'); e = { t: 'idx', a: e, i }; }
      else if (is('++') || is('--')) { e = { t: 'post', op: next().v, e }; }
      else return e;
    }
  }
  function primary() {
    const k = next();
    if (k.k === 'num') return { t: 'num', v: k.v };
    if (k.k === 'str') return { t: 'str', v: k.v };
    if (k.k === 'id') {
      if (is('(')) {
        next(); const args = [];
        while (!is(')')) { args.push(assign()); if (is(',')) next(); else if (!is(')')) fail('expected , or ) before', String(peek().v)); }
        next(); return { t: 'call', name: k.v, args, paren: true };
      }
      return { t: 'var', name: k.v };
    }
    if (k.v === '(') { const e = expr(); want(')'); return e; }
    fail('expected an expression before', String(k.v));
  }

  const prog = [];
  while (peek().k !== 'eof') prog.push(stmt());
  return prog;
}

// Values are BigInt for I64, strings for U8 *, arrays for I64 a[n].
const globals = new Map(), userFns = new Map();
let steps = 0, depth = 0;
const I = v => typeof v === 'bigint' ? v : typeof v === 'string' ? BigInt(v.length ? 1 : 0) : 0n;
const wrap = v => BigInt.asIntN(64, v);
class Ret { constructor(v) { this.v = v; } }
const BRK = {}, CNT = {};

function scopeOf(name, env) {
  for (let e = env; e; e = e.up) if (e.vars.has(name)) return e.vars;
  return globals.has(name) ? globals : null;
}
function call(name, args, env) {
  if (userFns.has(name)) {
    const f = userFns.get(name);
    if (args.length !== f.params.length) fail(`${name} takes ${f.params.length} arguments, not`, String(args.length));
    if (++depth > 400) { depth = 0; fail('Stack overflow'); }
    const local = { vars: new Map(), up: null };
    f.params.forEach((n, i) => local.vars.set(n, args[i]));
    try { exec(f.body, local); } catch (r) { if (r instanceof Ret) { depth--; return r.v; } depth--; throw r; }
    depth--;
    return 0n;
  }
  if (BUILTIN[name]) {
    const b = BUILTIN[name];
    if (b.n >= 0 && args.length !== b.n) fail(`${name} takes ${b.n} arguments, not`, String(args.length));
    const r = b.f(...args);
    return r === undefined ? undefined : r;
  }
  if (IN_Z[name] !== undefined) { onlyInZ(name); return undefined; }
  fail('undefined name', name);
}
function ev(n, env) {
  if (++steps > 3e6) fail('stopped: this page gives up where Z would wait for Ctrl+C');
  switch (n.t) {
    case 'num': return n.v;
    case 'str': return n.v;
    case 'var': {
      const s = scopeOf(n.name, env);
      if (s) return s.get(n.name);
      return call(n.name, [], env);
    }
    case 'call': return call(n.name, n.args.map(a => ev(a, env)), env);
    case 'addr': if (!userFns.has(n.name) && !BUILTIN[n.name]) fail('undefined name', n.name); return n.name;
    case 'idx': {
      const a = ev(n.a, env), i = Number(I(ev(n.i, env)));
      if (typeof a === 'string') return BigInt(i >= 0 && i < a.length ? a.charCodeAt(i) : 0);
      if (Array.isArray(a)) { if (i < 0 || i >= a.length) fail('outside the array:', String(i)); return a[i]; }
      fail('not an array');
    }
    case 'un': {
      const v = I(ev(n.e, env));
      return n.op === '-' ? wrap(-v) : n.op === '!' ? (v ? 0n : 1n) : n.op === '~' ? wrap(~v) : v;
    }
    case 'pre': case 'post': {
      const old = I(ev(n.e, env)), nv = wrap(n.op === '++' ? old + 1n : old - 1n);
      store(n.e, nv, env); return n.t === 'pre' ? nv : old;
    }
    case 'cond': return I(ev(n.c, env)) ? ev(n.a, env) : ev(n.b, env);
    case 'asg': {
      let v = ev(n.r, env);
      if (n.op !== '=') v = arith(n.op[0], I(ev(n.l, env)), I(v));
      store(n.l, v, env); return v;
    }
    case 'bin': {
      if (n.op === '&&') return I(ev(n.l, env)) && I(ev(n.r, env)) ? 1n : 0n;
      if (n.op === '||') return I(ev(n.l, env)) || I(ev(n.r, env)) ? 1n : 0n;
      return arith(n.op, I(ev(n.l, env)), I(ev(n.r, env)));
    }
  }
  fail('cannot do that here');
}
function arith(op, a, b) {
  switch (op) {
    case '+': return wrap(a + b); case '-': return wrap(a - b); case '*': return wrap(a * b);
    case '/': if (!b) fail('divide by zero'); return wrap(a / b);
    case '%': if (!b) fail('divide by zero'); return wrap(a % b);
    case '<<': return wrap(a << (b & 63n)); case '>>': return a >> (b & 63n);
    case '&': return a & b; case '|': return a | b; case '^': return a ^ b;
    case '==': return a === b ? 1n : 0n; case '!=': return a !== b ? 1n : 0n;
    case '<': return a < b ? 1n : 0n; case '>': return a > b ? 1n : 0n;
    case '<=': return a <= b ? 1n : 0n; case '>=': return a >= b ? 1n : 0n;
  }
}
function store(l, v, env) {
  if (l.t === 'var') {
    const s = scopeOf(l.name, env);
    if (!s) fail('undefined name', l.name);
    s.set(l.name, v); return;
  }
  if (l.t === 'idx') {
    const a = ev(l.a, env), i = Number(I(ev(l.i, env)));
    if (!Array.isArray(a)) fail('not an array');
    if (i < 0 || i >= a.length) fail('outside the array:', String(i));
    a[i] = I(v); return;
  }
  fail('cannot assign to this');
}
function exec(s, env, top) {
  switch (s.t) {
    case 'block': { const inner = env ? { vars: new Map(), up: env } : null; for (const x of s.b) exec(x, inner || env); return; }
    case 'decl': {
      const vars = env ? env.vars : globals;
      for (const d of s.vars) {
        if (d.size) {
          const n = Number(I(ev(d.size, env)));
          if (n < 1 || n > 100000) fail('array size', String(n));
          vars.set(d.name, new Array(n).fill(0n));
        } else vars.set(d.name, d.init ? ev(d.init, env) : 0n);
      }
      return;
    }
    case 'fn': userFns.set(s.name, s); return;
    case 'print': put(zfmt(s.f, s.args.map(a => ev(a, env)))); return;
    case 'expr': {
      const v = ev(s.e, env);
      if (top && typeof v === 'bigint' && s.e.t !== 'asg' && s.e.t !== 'post' && s.e.t !== 'pre') put(`${v}\n`, 8);
      return;
    }
    case 'if': if (I(ev(s.c, env))) exec(s.a, env); else if (s.e) exec(s.e, env); return;
    case 'while':
      while (I(ev(s.c, env))) { try { exec(s.s, env); } catch (e) { if (e === BRK) break; if (e !== CNT) throw e; } }
      return;
    case 'for': {
      const local = { vars: new Map(), up: env };
      if (s.i) { if (s.i.t === 'decl') exec(s.i, local); else ev(s.i, local); }
      while (!s.c || I(ev(s.c, local))) {
        try { exec(s.s, local); } catch (e) { if (e === BRK) break; if (e !== CNT) throw e; }
        if (s.s2) ev(s.s2, local);
      }
      return;
    }
    case 'ret': throw new Ret(s.e ? ev(s.e, env) : 0n);
    case 'break': throw BRK;
    case 'continue': throw CNT;
  }
}
// Z's Print: %d %u %x %c %s %%, a width, - to the left.
function zfmt(f, args) {
  let r = '', a = 0;
  for (let i = 0; i < f.length; i++) {
    if (f[i] !== '%') { r += f[i]; continue; }
    const m = /^%(-?)(\d*)([dusxXc%])/.exec(f.slice(i));
    if (!m) { r += '%'; continue; }
    i += m[0].length - 1;
    if (m[3] === '%') { r += '%'; continue; }
    const v = args[a++];
    let s;
    if (m[3] === 's') s = typeof v === 'string' ? v : '(not a string)';
    else if (m[3] === 'c') s = String.fromCharCode(Number(I(v)) & 255);
    else if (m[3] === 'x' || m[3] === 'X') { s = BigInt.asUintN(64, I(v)).toString(16); if (m[3] === 'X') s = s.toUpperCase(); }
    else s = String(m[3] === 'u' ? BigInt.asUintN(64, I(v)) : I(v));
    const w = +m[2] || 0;
    if (s.length < w) s = m[1] ? s.padEnd(w) : s.padStart(w);
    r += s;
  }
  return r;
}

// ---------------------------------------------------------------- what Z knows
const STR = v => typeof v === 'string' ? v : fail('expected a string');
const BUILTIN = {
  Help: { n: 0, f: help }, Programs: { n: 0, f: programs }, Mlouk: { n: 0, f: mlouk },
  Kings: { n: 0, f: kings }, Buduh: { n: 0, f: buduh }, Raml: { n: 0, f: () => openScreen('Raml') },
  Mandel: { n: 0, f: () => openScreen('Mandel') }, Nim: { n: 2, f: (a, b) => nim(STR(a), STR(b)) },
  About: { n: 1, f: s => about(STR(s)) }, Khzana: { n: 0, f: khzana }, Files: { n: 0, f: files },
  Cls: { n: 0, f: () => { out.textContent = ''; } },
  Color: { n: 2, f: (fg) => { colour = Number(I(fg)) & 15; } },
  PutChar: { n: 1, f: c => { put(String.fromCharCode(Number(I(c)) & 255)); } },
  Print: { n: -1, f: (f, ...a) => { put(zfmt(STR(f), a)); } },
  StrLen: { n: 1, f: s => BigInt(STR(s).length) },
  Fib: { n: 1, f: n => { let a = 0n, b = 1n; for (let i = 0n; i < I(n); i++) [a, b] = [b, wrap(a + b)]; return a; } },
  Rand: { n: 0, f: () => BigInt.asIntN(64, BigInt(Math.floor(Math.random() * 2 ** 31)) << 31n ^ BigInt(Math.floor(Math.random() * 2 ** 31))) },
  WeekDay: { n: 0, f: () => BigInt(new Date().getDay()) },
  Sing: { n: 1, f: s => { sing(STR(s)); speak(7, 'sings for everyone'); } },
  Shutdown: { n: 0, f: () => { put('Shutdown; turns Z off. This page stays on.\n', 8); } },
  Reboot: { n: 0, f: () => { out.textContent = ''; banner(); } },
};
// Programs that run only in Z: where their picture is on this page.
const IN_Z = {
  Lila: '#fig-lila', Knots: '#fig-knots', Salt: '#fig-salt', Talisman: '#fig-talisman', Jadwal: '#fig-jadwal',
  Hjab: '#fig-hjab', Ldoun: '#fig-ldoun', Manazil: '#fig-manazil', Zairja: '#shams', Riad: '#fig-riad', Mosque: '#fig-mosque',
  Zellige: '#fig-zellige', Sky: '#fig-sky', Hira: '#fig-hira', Ask: '', Ramadan: '', Top: '', Edit: '#language',
  Jelbana: '', Lines: '', Bounce: '', Paint: '', Tune: '', Spawn: '', DrawIt: '', Disks: '#khzana', Format: '#khzana',
  Forget: '#khzana', Run: '', Type: '', At: '', In: '', Jobs: '', Diwan: '#mlouk', Release: '#mlouk',
  Summon: '#mlouk', Mlk: '#mlouk', Night: '', Knife: '', Quiet: '', SkyPrint: '#fig-sky', Plot: '', Line: '',
  Rect: '', Circle: '', Text: '', GetChar: '', KeyHit: '',
};
function onlyInZ(name) {
  put(`${name} runs in Z itself; this page cannot do it.`, 8);
  if (IN_Z[name]) { put(' '); putLink('See it below.', IN_Z[name]); }
  put('\n');
}

function help() {
  put('Everything you type is compiled to machine code and run.\n', 7);
  put('Here it is only read and walked, but the language is the same:\n\n', 8);
  put('  "Hello %d\\n", 6 * 7;       a string statement prints\n', 7);
  put('  I64 x = 5;  U8 *s = "hi";   variables: I64, U8, pointers\n');
  put('  I64 a[10];                  and arrays\n');
  put('  I64 Sq(I64 n) { return n * n; }\n');
  put('  Mandel;                     no arguments: no parentheses\n');
  put('  if else while for break continue return, C operators\n\n');
  put('Up/Down recall lines. Esc leaves a program. Programs; lists\n');
  put('what there is; on this page, these run:\n\n');
  put('  Raml;  Mandel;  Buduh;  Kings;  Mlouk;  Nim("a", "b");\n', 15);
  put('  Fib(n)  Sing("D4 F4 G4 A4*");  About("Raml");  Cls;\n\n', 15);
}
const PROGRAMS = [
  ['The Moroccan night', [['Lila;', 'the night of the seven colours, decided by Bellman'], ['Knots;', 'eleven knots, undone by the Jones polynomial'], ['Salt;', 'a ring of salt against the jinn, by homology'], ['Talisman;', 'the magic square of a word, over finite fields'], ['Jadwal;', 'the table of a word, woven of knotted cord'], ['Hjab;', 'the paper of a word, folded into a surface'], ['Ldoun;', 'lead poured in water, melted by Ricci\'s flow']]],
  ['The sun of knowledge, as Doutte read it (1909)', [['Raml;', 'the sand of the geomancers: binary arithmetic'], ['Zairja;', 'a wheel of letters, after Sidi Bel Abbes'], ['Buduh;', 'the square of nine, and the 880 of sixteen'], ['Manazil;', 'the 28 letters on the mansions of the moon'], ['Kings;', 'the seven kings of the djinn, one a day'], ['Nim("m7md", "3li");', 'two names weighed by the nim']]],
  ['Places', [['Riad;', 'walk in a riad of Fes'], ['Mosque;', 'walk under the arcades'], ['Zellige;', "star patterns, by Hankin's method"], ['Sky;', 'prayer times, qibla, moon and Hijri date']]],
  ['Stories and games', [['Hira;', 'the climb to the cave'], ['Ask;', 'write, and read a verse'], ['Ramadan;', 'catch dates and crescents']]],
  ['The machine', [['Edit("hello");', 'write ZC, F5 runs it. Files; lists files'], ['Mlouk;', 'the daemons, after the spirits of the lila'], ['Khzana;', 'your files on the hard disk. Disks; Format(1);'], ['Top;', 'what is running, and how much'], ['Jelbana;', 'POKER JELBANA flies past, with the Doppler effect']]],
];
const HERE = new Set(['Raml;', 'Buduh;', 'Kings;', 'Nim("m7md", "3li");', 'Mlouk;']);
function programs() {
  put('Programs\n\n', 14);
  for (const [head, list] of PROGRAMS) {
    put(`  ${head}\n`, 15);
    for (const [cmd, what] of list) {
      if (cmd.length > 10) { put(`  ${cmd}  `, HERE.has(cmd) ? 10 : 7); put(`${what}\n`, 7); }
      else { put(`  ${pad(cmd, 10)}  `, HERE.has(cmd) ? 10 : 7); put(`${what}\n`, 7); }
    }
  }
  put('\nThe ones in green run on this page too. About("Lila"); tells\nmore about one.\n', 8);
}
function about(name) {
  for (const fig of document.querySelectorAll('figure, .more li')) {
    const cmd = fig.querySelector('.cmd, .run');
    if (!cmd || cmd.textContent.replace(/[;(].*$/, '') !== name) continue;
    const cap = fig.querySelector('figcaption') || fig;
    const words = [...cap.childNodes].filter(n => n.nodeType === 3 || n.tagName === 'SUB' || n.tagName === 'SUP' || n.tagName === 'I').map(n => n.textContent).join('').trim();
    put(`${name}`, 14); put(`\n${wrapText(words, 64)}\n`, 7);
    return;
  }
  if (name === 'Mlouk') { put('Mlouk', 14); put('\nThe daemons of Z, after the spirits of the Gnawa lila.\n'); return; }
  put(`No page about ${name}. Programs; lists them all.\n`, 8);
}
function wrapText(s, w) {
  const words = s.replace(/\s+/g, ' ').split(' '); let line = '', r = '';
  for (const x of words) { if ((line + ' ' + x).trim().length > w) { r += line + '\n'; line = x; } else line = (line + ' ' + x).trim(); }
  return r + line;
}
function mlouk() {
  const today = new Date().getDay(), king = KINGS[today];
  const narrow = columns() < 64;
  put('The court of the mlouk\n', 14);
  put(`${king[0]}: the king of the day is ${king[1]}`, 8);
  put(king[4] ? `; ${king[4]} presides\n\n` : ', who has no seat here (Kings;)\n\n', 8);
  MLOUK.forEach((m, i) => {
    if (m[1] < 0) { put('<', 12); put('>', 14); } else put('<>', m[1]);
    put(` ${pad(m[0], 12)}`, 15);
    if (narrow) put('\n   ');
    put(`${pad(m[4], 34)}`, 7);
    if (king[4] === m[0]) put(narrow ? '\n   king of the day  ' : 'king of the day  ', 14);
    put(narrow ? (king[4] === m[0] ? 'present\n' : '\n') : 'present\n', 10);
  });
  put('\nRelease("Mira"); Summon("Mira"); Sing("D4 F4 G4");  Kings;\n', 8);
  speak(0, `${MLOUK.length} present, 0 falls judged, 0 banished`);
}
function khzana() {
  put('Khzana', 14); put(': no khzana: there is no hard disk in a web page.\n', 7);
  put('In Z, Disks; lists the disks and Format(1); prepares one, once.\n', 8);
  speak(2, 'no khzana here; your files live in memory only');
}
function files() { put('No files: this page keeps nothing.\n', 8); }

// The seven kings (Doutte, p. 160-161).
const KINGS = [
  ['Sunday', 'al-Mudhhib', 'the gilder', 'the Sun (ash-Shams)', ''],
  ['Monday', 'Murra', '', 'the Moon (al-Qamar)', ''],
  ['Tuesday', 'al-Ahmar', 'the red', 'Mars (al-Mirrikh)', ''],
  ['Wednesday', 'Burqan', 'the lightning', 'Mercury (Utarid)', ''],
  ['Thursday', 'Shamhurish', '', 'Jupiter (al-Mushtari)', 'Chamharouch'],
  ['Friday', 'al-Abyad', 'the white', 'Venus (az-Zuhra)', ''],
  ['Saturday', 'Maymun', '', 'Saturn (Zuhal)', 'Mimoun'],
];
function kings() {
  const today = new Date().getDay();
  put('The seven kings of the djinn\n', 14);
  put('One for each day and each planet, after a talisman and al-Buni\n(Doutte, Magie et religion, 1909, p. 160-161).\n\n', 8);
  KINGS.forEach((k, i) => {
    const c = i === today ? 14 : 7;
    put(`  ${pad(k[0], 10)} ${pad(k[1], 12)}`, c); put(pad(k[2], 15), 8); put(pad(k[3], 22), c);
    if (k[4]) put(`in the court: ${k[4]}`, 10);
    if (i === today) put('  < today', 14);
    put('\n');
  });
  put('\nDoutte notes that Shamhurish and Maymun are the best known in North\nAfrica; both sit among the mlouk of Z. Mlouk; shows the court.\n', 8);
}

// The abjad: a letter as typed in Moroccan chat, its value (talisman.zc, shams.zc).
const AB = [[1, 'a'], [2, 'b'], [3, 'j'], [4, 'd'], [5, 'h'], [6, 'w'], [7, 'z'], [8, '7'], [9, 'T'], [10, 'y'],
  [20, 'k'], [30, 'l'], [40, 'm'], [50, 'n'], [60, 's'], [70, '3'], [80, 'f'], [90, 'S'], [100, 'q'], [200, 'r'],
  [300, 'sh'], [400, 't'], [500, 'th'], [600, 'kh'], [700, 'dh'], [800, 'D'], [900, 'Z'], [1000, 'gh']];
function abjadAt(c, d) {
  if (d === 'h' && (c === 's' || c === 'c')) return [300, 2];
  if (d === 'h' && c === 't') return [500, 2];
  if (d === 'h' && c === 'k') return [600, 2];
  if (d === 'h' && c === 'd') return [700, 2];
  if (d === 'h' && c === 'g') return [1000, 2];
  if (d === 'u' && c === 'o') return [6, 2];
  const one = { a: 1, 2: 1, b: 2, p: 2, j: 3, d: 4, h: 5, w: 6, o: 6, u: 6, z: 7, 7: 8, H: 8, T: 9, y: 10, i: 10,
    k: 20, c: 20, g: 20, l: 30, m: 40, n: 50, s: 60, 3: 70, f: 80, v: 80, S: 90, q: 100, 9: 100, r: 200, t: 400,
    5: 600, D: 800, Z: 900 };
  return [one[c] || 0, 1];
}
function abWord(w) {
  const l = [];
  for (let i = 0; i < w.length;) { const [v, n] = abjadAt(w[i], w[i + 1]); if (v) l.push(v); i += n; }
  return l;
}
const nimWins = (a, b) => a === b ? (a & 1) === 1 : (a & 1) === (b & 1) ? a < b : a > b;
function nimShow(w) {
  const l = abWord(w); let sum = 0;
  put(`  ${pad(w, 12)}`, 15);
  put(l.map(v => `${AB.find(x => x[0] === v)[1]} ${v} `).join('+ '), 8);
  l.forEach(v => { sum += v; });
  put(`= ${sum}`, 7); put(`   remainder by nine: ${sum % 9}\n`, 14);
  return sum % 9;
}
function nim(a, b) {
  put('The calculation of the nim\n', 14);
  put('Sum the letters of each name, keep the remainder by nine.\n\n', 8);
  const ra = nimShow(a), rb = nimShow(b);
  put('\n  ', 8);
  if (ra === rb && ra % 2 === 0) put('Equal and even: the one attacked wins.', 8);
  else if (ra === rb) put('Equal and odd: the attacker wins.', 8);
  else if (ra % 2 === rb % 2) put('Both even or both odd: the smaller remainder wins.', 8);
  else put('One even, one odd: the larger remainder wins.', 8);
  put(`  ${nimWins(ra, rb) ? a : b}.\n`, 15);
  let n = 0; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) n += nimWins(i, j);
  put(`\nOver the 81 pairs of remainders the attacker (the first) wins ${n} and\nthe attacked ${81 - n}: the rule only looks like a reason. Ibn Khaldun gives\nit for two kings at war; Doutte, p. 381.\n`, 8);
}
function buduh() {
  const sq = [4, 9, 2, 3, 5, 7, 8, 1, 6], let_ = { 2: 'b', 4: 'd', 6: 'w', 8: 'h' };
  put('Buduh: the square of 15\n\n', 14);
  for (let r = 0; r < 3; r++) {
    put('    ');
    for (let c = 0; c < 3; c++) { const v = sq[r * 3 + c]; put(` ${v}${let_[v] || ' '} `, let_[v] ? 14 : 15); }
    put(`    = ${sq[r * 3] + sq[r * 3 + 1] + sq[r * 3 + 2]}\n`, 8);
  }
  put('\nEvery row, column and diagonal adds up to 15. The even numbers sit\nin the corners: 2 4 6 8 are b d w h, buduh, the word of a thousand\namulets (Doutte, p. 192).\n\n', 7);
  put('There is no other square of nine: the four lines through the centre\nhold every number once and the centre four times, 4 x 15 = 45 + 3c,\nso c = 5. Its 8 turns and mirrors are all there is.\n\n', 8);
  put('Of sixteen there are 7040, or 880 up to turns and mirrors, as\nFrenicle de Bessy counted by hand in 1693. Z counts them one by one\nin under a minute; this page leaves that to Z.\n', 8);
}

// ---------------------------------------------------------------- the screen
// Programs that draw take the window, as in Z: 800 x 400 of Z's pixels.
const ctx = scr.getContext('2d');
const W = 800, H = 400;
const glyphCache = new Map();
function glyphs(col) {
  if (glyphCache.has(col)) return glyphCache.get(col);
  const c = document.createElement('canvas'); c.width = 128 * 8; c.height = 8;
  const g = c.getContext('2d'); g.fillStyle = col;
  for (let ch = 0; ch < 128; ch++) for (let r = 0; r < 8; r++) { const b = FONT[ch * 8 + r]; for (let k = 0; k < 8; k++) if (b & (128 >> k)) g.fillRect(ch * 8 + k, r, 1, 1); }
  glyphCache.set(col, c); return c;
}
function text(x, y, s, col) {
  const g = glyphs(col);
  for (let i = 0; i < s.length; i++) ctx.drawImage(g, (s.charCodeAt(i) & 127) * 8, 0, 8, 8, x + i * 8, y, 8, 8);
  return x + s.length * 8;
}
const mid = (x, y, s, col) => text(Math.round(x - s.length * 4), y, s, col);
function box(x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + h, w + 1, 1); ctx.fillRect(x, y, 1, h); ctx.fillRect(x + w, y, 1, h); }

let screen = null, raf = 0;
function openScreen(name) {
  screen = name === 'Raml' ? raml() : mandel();
  scr.hidden = false; closeBtn.hidden = false;
  $('line').style.visibility = 'hidden';
  cancelAnimationFrame(raf);
  const loop = () => { if (!screen) return; screen.draw(); raf = requestAnimationFrame(loop); };
  loop();
  if (name === 'Raml') speak(9, 'Rand stirred by your hands');
}
function closeScreen() {
  if (!screen) return;
  screen = null; cancelAnimationFrame(raf);
  scr.hidden = true; closeBtn.hidden = true;
  $('line').style.visibility = '';
  inp.focus({ preventScroll: true }); toEnd();
}
closeBtn.addEventListener('click', closeScreen);
scr.addEventListener('click', () => screen && screen.key(' '));

// Raml: the geomancy of the sand (shams.zc, Doutte p. 377-379).
function raml() {
  const NAMES = {}, SHORT = {}, GLOSS = {};
  [['1111', 'Via', 'the way'], ['2222', 'Populus', 'the people'], ['2112', 'Conjunctio', 'the meeting'], ['1221', 'Carcer', 'the prison'],
    ['2211', 'Fortuna Major', 'great fortune'], ['1122', 'Fortuna Minor', 'small fortune'], ['2121', 'Acquisitio', 'gain'], ['1212', 'Amissio', 'loss'],
    ['1222', 'Laetitia', 'joy'], ['2221', 'Tristitia', 'sorrow'], ['1211', 'Puella', 'the girl'], ['1121', 'Puer', 'the boy'],
    ['2212', 'Albus', 'white'], ['2122', 'Rubeus', 'red'], ['2111', 'Caput Draconis', 'the head'], ['1112', 'Cauda Draconis', 'the tail']]
    .forEach(([p, n, g]) => { let f = 0; for (let r = 0; r < 4; r++) if (p[r] === '1') f |= 1 << r; NAMES[f] = n; SHORT[f] = n; GLOSS[f] = g; });
  Object.assign(SHORT, { 3: 'Fortuna-', 12: 'Fortuna+', 10: 'Acquisit', 6: 'Conjunct', 8: 'Tristit.', 14: 'Caput', 7: 'Cauda' });
  const POS = ['Mother 1', 'Mother 2', 'Mother 3', 'Mother 4', 'Daughter 1', 'Daughter 2', 'Daughter 3', 'Daughter 4',
    'Niece 1', 'Niece 2', 'Niece 3', 'Niece 4', 'Right witness', 'Left witness', 'Judge', 'Reconciler'];
  const HOW = ['lines 1 to 4 of the sand, odd or even', 'lines 5 to 8 of the sand, odd or even', 'lines 9 to 12 of the sand, odd or even',
    'lines 13 to 16 of the sand, odd or even', 'the first line of each mother: the mothers turned on their side',
    'the second line of each mother', 'the third line of each mother', 'the fourth line of each mother',
    'Mother 1 + Mother 2', 'Mother 3 + Mother 4', 'Daughter 1 + Daughter 2', 'Daughter 3 + Daughter 4',
    'Niece 1 + Niece 2', 'Niece 3 + Niece 4', 'right witness + left witness', 'Judge + Mother 1'];
  const fig = [], dots = [];
  let sel = 14, t0 = 0;
  const points = f => { let n = 0; for (let r = 0; r < 4; r++) n += 2 - (f >> r & 1); return n; };
  function cast() {
    const rnd = new Uint32Array(16); crypto.getRandomValues(rnd);
    for (let i = 0; i < 16; i++) dots[i] = 4 + rnd[i] % 13;
    for (let i = 0; i < 4; i++) { let f = 0; for (let r = 0; r < 4; r++) if (dots[i * 4 + r] & 1) f |= 1 << r; fig[i] = f; }
    for (let i = 0; i < 4; i++) { let f = 0; for (let r = 0; r < 4; r++) if (fig[r] >> i & 1) f |= 1 << r; fig[4 + i] = f; }
    for (let i = 0; i < 4; i++) fig[8 + i] = fig[2 * i] ^ fig[2 * i + 1];
    fig[12] = fig[8] ^ fig[9]; fig[13] = fig[10] ^ fig[11]; fig[14] = fig[12] ^ fig[13]; fig[15] = fig[14] ^ fig[0];
    t0 = performance.now() - (still ? 1e5 : 0);
  }
  function figure(x, y, s, f, col) {
    ctx.fillStyle = col;
    for (let r = 0; r < 4; r++) {
      const yy = y + r * s * 2;
      if (f >> r & 1) ctx.fillRect(x - (s >> 1), yy, s, s);
      else { ctx.fillRect(x - Math.floor(s * 3 / 2), yy, s, s); ctx.fillRect(x + (s >> 1), yy, s, s); }
    }
  }
  cast();
  const gold = RGB(5, 4, 1), sand = RGB(4, 3, 1), cream = RGB(5, 5, 4), dim = RGB(2, 2, 3), ink = RGB(0, 0, 1), line = RGB(2, 1, 1);
  return {
    key(k) {
      if (k === ' ' || k === 'Enter') cast();
      else if (k === 'ArrowLeft') sel = (sel + 1) % 16;
      else if (k === 'ArrowRight') sel = (sel + 15) % 16;
    },
    draw() {
      const t = performance.now() - t0, w = W, h = H;
      ctx.fillStyle = ink; ctx.fillRect(0, 0, w, h);
      const sw = 176, rh = Math.min(22, Math.floor((h - 130) / 16));
      text(12, 10, 'The sand', gold);
      const shown = Math.floor(t / 80);
      for (let i = 0; i < 16; i++) {
        const y = 34 + i * rh + Math.floor(i / 4) * 6;
        if (i % 4 === 0) text(12, y, POS[i / 4], dim);
        if (i >= shown) continue;
        ctx.fillStyle = sand;
        for (let j = 0; j < dots[i]; j++) ctx.fillRect(84 + j * 5, y + 2, 3, 3);
        ctx.fillStyle = cream;
        if (dots[i] & 1) ctx.fillRect(sw, y + 2, 4, 4);
        else { ctx.fillRect(sw - 4, y + 2, 4, 4); ctx.fillRect(sw + 4, y + 2, 4, 4); }
      }
      const x0 = sw + 24, cw = Math.floor((w - x0 - 12) / 8), fh = Math.floor((h - 30 - 74) / 4) - 10;
      let s = Math.floor((fh - 24) / 7);
      s = Math.max(2, Math.min(s, Math.floor(cw / 9), 9));
      const X = [], Y = [];
      for (let k = 0; k < 8; k++) { X[k] = x0 + Math.floor((15 - 2 * k) * cw / 2); Y[k] = 18; }
      for (let k = 0; k < 4; k++) { X[8 + k] = x0 + (7 - 2 * k) * cw; Y[8 + k] = 18 + fh + 10; }
      X[12] = x0 + cw * 6; Y[12] = 18 + 2 * (fh + 10);
      X[13] = x0 + cw * 2; Y[13] = Y[12];
      X[14] = x0 + cw * 4; Y[14] = 18 + 3 * (fh + 10);
      X[15] = x0 + cw * 6 + (cw >> 1); Y[15] = Y[14];
      for (let k = 0; k < 16; k++) {
        let j = k >= 12 ? cw * 4 : k >= 8 ? cw * 2 : cw;
        if (k === 15) j = cw * 2;
        let x = X[k] - (j >> 1) + 3;
        if (k === 14) { x = X[k] - cw; j = cw * 2; }
        box(x, Y[k] - 8, j - 6, fh, k === sel ? gold : line);
        if (t < 1500 + k * 80) continue;
        const c = k === 14 ? gold : k === 15 ? dim : cream;
        figure(X[k], Y[k], s, fig[k], c);
        mid(X[k], Y[k] + 7 * s + 4, k < 8 ? SHORT[fig[k]] : NAMES[fig[k]], c);
      }
      let y = Math.min(Y[14] + fh + 6, h - 62);
      const f = fig[sel];
      const x = text(12, y, `${POS[sel]}: ${NAMES[f]}, ${GLOSS[f]}.`, cream);
      text(x, y, `  ${points(f)} points. It is ${HOW[sel]}.`, dim);
      y += 14;
      if (sel === 14) text(12, y, 'Always an even number of points: each grain line counts twice, in a mother and a daughter.', RGB(3, 5, 3));
      else text(12, y, 'One point is 1, two are 0: a figure is four bits, and adding figures is the exclusive or.', dim);
      y += 14;
      text(12, y, 'Khatt ar-raml, writing on the sand: Doutte saw it done in Marrakech (1909, p. 378).', dim);
      text(12, h - 12, 'Space: cast again   Left, Right: another figure   Esc', dim);
    },
  };
}

// Mandel: the Mandelbrot set in fixed point, 1.0 is 4096 (boot.zc).
function mandel() {
  const img = ctx.createImageData(W, H), rgb = PAL.map(c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)));
  let scale = Math.floor(3 * 4096 / W);
  if (Math.floor(2 * 4096 / H) > scale) scale = Math.floor(2 * 4096 / H) + 1;
  let py = 0;
  const row = () => {
    const y0 = (py - H / 2) * scale;
    for (let px = 0; px < W; px++) {
      const x0 = (px - Math.floor(W * 2 / 3)) * scale;
      let x = 0, y = 0, n = 0;
      while (n < 48 && x * x + y * y < 4 * 4096 * 4096) {
        const t = Math.trunc((x * x - y * y) / 4096) + x0;
        y = Math.trunc(2 * x * y / 4096) + y0; x = t; n++;
      }
      const c = rgb[n < 48 ? 1 + n % 15 : 0], o = (py * W + px) * 4;
      img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
    }
    py++;
  };
  return {
    key() {},
    draw() {
      const n = still ? H : 8;
      for (let i = 0; i < n && py < H; i++) row();
      ctx.putImageData(img, 0, 0);
    },
  };
}

// ---------------------------------------------------------------- the line
const history = [];
let hpos = 0, busy = false;
function run(line) {
  if (out.textContent && !out.textContent.endsWith('\n')) put('\n');
  put('Z> ', 10); put(`${line}\n`, 15);
  colour = 7; steps = 0; depth = 0;
  try {
    const prog = parse(line);
    for (const s of prog) exec(s, null, true);
  } catch (e) {
    if (e instanceof ZErr) put(`line 1: ${e.message}\n`, 12);
    else if (e instanceof Ret || e === BRK || e === CNT) put('line 1: return, break or continue outside a function\n', 12);
    else if (e instanceof RangeError) put('line 1: Stack overflow\n', 12);
    else { put(`line 1: ${e.message}\n`, 12); }
  }
  colour = 7;
  toEnd();
}
inp.addEventListener('keydown', e => {
  if (busy) { e.preventDefault(); return; }
  if (e.key === 'Enter') {
    const line = inp.value; inp.value = '';
    if (line.trim()) { history.push(line); hpos = history.length; run(line); }
    else { put('Z> \n', 10); toEnd(); }
  } else if (e.key === 'ArrowUp') {
    if (hpos > 0) { hpos--; inp.value = history[hpos]; } e.preventDefault();
  } else if (e.key === 'ArrowDown') {
    if (hpos < history.length) { hpos++; inp.value = history[hpos] || ''; } e.preventDefault();
  }
});
document.addEventListener('keydown', e => {
  if (!screen) return;
  if (e.key === 'Escape' || (e.ctrlKey && e.key === 'c')) { closeScreen(); e.preventDefault(); return; }
  if ([' ', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(e.key) && (document.activeElement === inp || document.activeElement === document.body || document.activeElement === scr)) {
    screen.key(e.key); e.preventDefault();
  }
});
tbody.addEventListener('mouseup', () => { if (!window.getSelection().toString()) inp.focus({ preventScroll: true }); });

// Type a line as if at the keyboard, then run it.
function type(line, then) {
  if (busy) return;
  closeScreen();
  busy = true; inp.value = '';
  let i = 0;
  const step = () => {
    if (i < line.length) { inp.value += line[i++]; setTimeout(step, still ? 0 : 45); return; }
    setTimeout(() => {
      inp.value = ''; busy = false;
      history.push(line); hpos = history.length; run(line);
      if (then) then();
    }, still ? 0 : 160);
  };
  step();
}
document.querySelectorAll('[data-run]').forEach(b => b.addEventListener('click', () => {
  $('term').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
  inp.focus({ preventScroll: true });
  type(b.dataset.run);
}));

banner();
let typedByHand = false;
inp.addEventListener('input', () => { typedByHand = true; }, { once: true });
setTimeout(() => { if (!typedByHand && !inp.value) type('"%d\\n", Fib(20);'); }, still ? 0 : 900);

// ---------------------------------------------------------------- the mlouk speak as you read
const keepers = {
  language: [3, 'calm: 247 MiB free (97%), 70 blocks'],
  mlouk: [0, '10 present, 0 falls judged, 0 banished'],
  khzana: [2, 'hello buried in the khzana'],
  night: [6, '75 pages read 1 times: the baraka is whole'],
  shams: (() => { const k = KINGS[new Date().getDay()]; return k[4] ? [k[4] === 'Mimoun' ? 5 : 0, `${k[0]}: the king of the day is ${k[1]}; ${k[4]} presides`] : [1, `${k[0]}: the king of the day is ${k[1]}`]; })(),
  contact: [1, 'the door is open: write in the discussions'],
  places: [8, (() => { const h = new Date().getHours(); return `incense burns; the hour is ${h >= 19 || h < 6 ? 'night' : 'day'}`; })()],
};
const heard = new Set();
const io = new IntersectionObserver(entries => {
  for (const en of entries) {
    if (!en.isIntersecting || heard.has(en.target.id)) continue;
    heard.add(en.target.id);
    const [i, words] = keepers[en.target.id];
    speak(i, words);
  }
}, { rootMargin: '-40% 0px -50% 0px' });
Object.keys(keepers).forEach(id => $(id) && io.observe($(id)));

// ---------------------------------------------------------------- Malika's incense
const inc = $('incense'), ic = inc.getContext('2d');
const smoke = [];
let frame = 0;
function burner() {
  ic.fillStyle = PAL[6];
  ic.fillRect(10, 98, 28, 2); ic.fillRect(12, 100, 24, 2); ic.fillRect(15, 102, 18, 2);
  ic.fillRect(22, 104, 4, 3); ic.fillRect(17, 107, 14, 2);
  ic.fillStyle = PAL[14]; ic.fillRect(12, 98, 24, 1);
}
function incense() {
  if (getComputedStyle(inc).display === 'none') { setTimeout(incense, 1000); return; }
  if (++frame % 2 === 0) {
    ic.clearRect(0, 0, 48, 112);
    if (frame % 6 === 0) smoke.push({ y: 96, x: 24, p: Math.random() * 6.28, c: smokeColour });
    for (let i = smoke.length - 1; i >= 0; i--) {
      const s = smoke[i];
      s.y -= 0.5;
      if (s.y < 2) { smoke.splice(i, 1); continue; }
      const sway = Math.sin(s.p + s.y / 9) * (96 - s.y) / 10;
      ic.fillStyle = s.c;
      ic.fillRect(Math.round(s.x + sway), Math.round(s.y), 1, 2);
    }
    burner();
  }
  requestAnimationFrame(incense);
}
if (still) burner(); else incense();
})();
