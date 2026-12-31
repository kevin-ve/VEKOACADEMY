// VEKO Academy lesson engine: the same for every lesson.
// It needs a list called S (the lesson content) to be defined BEFORE this file loads.
// ---------- 2. ENGINE (the same for every lesson) ----------
let i = 0, miss = 0, ok = false;
const $ = id => document.getElementById(id);
const testStart = S.findIndex(x => x.test);
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};
const unlock = () => { ok = true; $('next').disabled = false; };

function draw() {
  const s = S[i], b = $('box');
  b.innerHTML = '';
  ok = false;
  $('bar').style.width = (i / (S.length - 1) * 100) + '%';
  if (s.k) b.append(el('div', 'tag', s.k));
  if (s.e) b.append(el('div', 'emo', s.e));
  if (s.h) b.append(el('h2', '', s.h));
  if (s.p) b.append(el('p', '', s.p));
  ({info: info, order: order, choice: choice, code: code, end: end, lab: lab, fin: fin})[s.t](s, b);
  $('next').hidden = s.t === 'end' || s.t === 'fin';
  $('next').disabled = !ok;
}

function info() { unlock(); }

function choice(s, b) {
  b.append(el('p', 'q', s.q));
  const fb = el('div', 'fb');
  s.o.forEach((text, k) => {
    const o = el('button', 'opt');
    o.textContent = text;
    o.onclick = () => {
      if (ok) return;
      if (k === s.a) { o.classList.add('good'); fb.className = 'fb good'; fb.textContent = '✅ ' + s.why; unlock(); }
      else { o.classList.add('bad'); o.disabled = true; if (s.test) miss++; fb.className = 'fb bad'; fb.textContent = '❌ Not quite. ' + s.no; }
    };
    b.append(o);
  });
  b.append(fb);
}

function order(s, b) {
  const done = el('ol', 'done'), pool = el('div'), fb = el('div', 'fb');
  let n = 0;
  [...s.items].sort(() => Math.random() - .5).forEach(text => {
    const o = el('button', 'opt');
    o.textContent = text;
    o.onclick = () => {
      if (text === s.items[n]) {
        n++; done.append(el('li', '', text)); o.remove(); fb.className = 'fb good';
        if (n === s.items.length) { fb.textContent = '🎉 Perfect! You just wrote a program in plain English.'; unlock(); }
        else fb.textContent = '✅ Good! What comes next?';
      } else { fb.className = 'fb bad'; fb.textContent = '❌ Not yet. What must happen before that step?'; }
    };
    pool.append(o);
  });
  b.append(done, pool, fb);
}

function code(s, b) {
  const box = el('div', 'code'), fb = el('div', 'fb'), seen = new Set();
  fb.textContent = '👆 Tap each line to see what it does.';
  s.lines.forEach(([text, meaning], k) => {
    const l = el('button', 'line');
    l.textContent = text;
    l.onclick = () => {
      document.querySelectorAll('.line').forEach(x => x.classList.remove('on'));
      l.classList.add('on'); fb.textContent = meaning; seen.add(k);
      if (seen.size === s.lines.length) unlock();
    };
    box.append(l);
  });
  b.append(box, fb);
}

function end(s, b) {
  const pass = miss === 0;
  b.append(el('div', 'emo', pass ? '🏆' : '🔁'));
  b.append(el('h2', '', pass ? 'Lesson complete!' : 'Almost there'));
  b.append(el('p', '', pass
    ? 'You scored <b>100%</b>. The practice lab is now <b>unlocked</b>!'
    : 'You made <b>' + miss + '</b> mistake(s). The lab needs <b>100%</b>. Review and try the test again.'));
  if (pass) {
    const go = el('button', 'btn', 'Start the practice lab');
    go.onclick = () => { i++; draw(); };
    b.append(go);
  }
  const r = el('button', 'btn', pass ? 'Review the lesson' : 'Retry the test');
  r.onclick = () => { miss = 0; i = pass ? 0 : testStart; draw(); };
  b.append(r);
}

// Language-aware mini runners for practice labs.
function runPython(src) {
  const lines = src.split('\n');
  const out = [];
  for (let n = 0; n < lines.length; n++) {
    const t = lines[n].trim();
    if (!t) continue;
    const m = t.match(/^print\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)\s*$/);
    if (!m) return {err: 'Line ' + (n + 1) + ': this practice runner understands print("text") only.'};
    out.push(m[2].replace(/\\n/g, '\n'));
  }
  return {out: out.join('\n')};
}

function runCpp(src) {
  if (!/#include\s*<iostream>/.test(src)) return {err: 'Add #include <iostream> at the top.'};
  if (!/int\s+main\s*\(\s*\)\s*\{/.test(src) || !/\}\s*$/.test(src.trim())) return {err: 'Your program needs int main() { ... } with a closing }.'};
  let out = '';
  const lines = src.split('\n');
  for (let n = 0; n < lines.length; n++) {
    const t = lines[n].trim();
    if (!t.startsWith('std::cout')) continue;
    const m = t.match(/^std::cout\s*<<\s*"((?:[^"\\]|\\.)*)"(?:\s*<<\s*std::endl)?\s*;$/);
    if (!m) return {err: 'Line ' + (n + 1) + ': use std::cout << "text" << std::endl;'};
    out += m[1].replace(/\\n/g, '\n') + '\n';
  }
  return {out: out.trimEnd()};
}

function lab(s, b) {
  const ta = document.createElement('textarea');
  ta.value = s.start;
  ta.spellcheck = false;
  ta.setAttribute('autocapitalize', 'off');
  const run = el('button', 'btn run', 'Run'), out = el('pre', 'out'), fb = el('div', 'fb');
  out.textContent = 'Your output will appear here.';
  run.onclick = () => {
    const r = s.start.trimStart().startsWith('print(')
      ? runPython(ta.value)
      : s.start.includes('#include <iostream>')
        ? runCpp(ta.value)
        : s.start.trimStart().startsWith('<') || s.start.trimStart().startsWith('.') || /^(h1|h2|h3|body|p|\.\w|#\w)/i.test(s.start.trimStart())
          ? {out: ta.value}
          : runC(ta.value);
    if (r.err) { out.textContent = ''; fb.className = 'fb bad'; fb.textContent = '❌ ' + r.err; return; }
    out.textContent = r.out;
    if (s.expect(r.out)) { fb.className = 'fb good'; fb.textContent = '✅ Correct! Press Next.'; unlock(); }
    else { fb.className = 'fb bad'; fb.textContent = '❌ It runs, but the output is not what the task asks. ' + s.hint; }
  };
  b.append(ta, run, out, fb);
}

function fin(s, b) {
  b.append(
    el('div', 'emo', '🎓'),
    el('h2', '', s.h || 'Lesson complete!'),
    el('p', '', s.p || 'Great work finishing this lesson.')
  );
  if (s.nextUrl) {
    const target = /^(https?:\/\/|\/|\.\.\/|lessonhtml\/)/.test(s.nextUrl)
      ? s.nextUrl
      : location.pathname.includes('/lessonhtml/')
        ? s.nextUrl
        : 'lessonhtml/' + s.nextUrl;
    setTimeout(() => {
      const nextBtn = $('next');
      nextBtn.hidden = false;
      nextBtn.disabled = false;
      nextBtn.textContent = 'Next lesson →';
      nextBtn.onclick = () => { location.href = target; };
    }, 0);
  }
}

// The footer Next button advances normal slides. Each exercise or test unlocks
// it by calling unlock(); result screens and final screens replace this handler.
$('next').onclick = () => {
  if (!ok || i >= S.length - 1) return;
  i++;
  draw();
};

draw();
