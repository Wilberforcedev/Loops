'use strict';
const byId = id => document.getElementById(id);
const form = byId('settings');
const numbers = byId('numbers');
const step = byId('step');
const copy = byId('copy');
const position = byId('position');
const play = byId('play');
const back = byId('back');
const speed = byId('speed');
const syntax = byId('syntax');
let timer;
let sequence;
let shown = 0;

function configure() {
  const {start, end, mode} = Object.fromEntries(new FormData(form));
  const valid = [start, end].every(value =>
    /^[+-]?\d+$/.test(value.trim()) && +value >= -2147483648 && +value <= 2147483647);
  const dir = +start <= +end ? 1 : -1;
  const stride = mode === 'all' ? dir : 2 * dir;
  let first = +start;
  if (mode !== 'all' && (first % 2 !== 0) !== (mode === 'odd')) first += dir;
  const total = Math.max(0, Math.floor((+end - first) / stride) + 1);
  const error = !valid ? 'Enter whole numbers from −2147483648 to 2147483647.'
    : total > 500 ? 'Narrow the range to 500 results or fewer.' : '';
  byId('error').textContent = error;
  byId('run').disabled = copy.disabled = !!error;
  sequence = error ? null : {first, stride, total, end: +end};
  numbers.replaceChildren();
  shown = 0;
  updateCode();
  seek(sequence?.total ?? 0, true);
}

function updateCode() {
  const code = byId('code');
  if (!sequence) {
    code.textContent = '// Check the range';
    return;
  }
  const {first, stride, end} = sequence;
  const init = `long y = ${first}L;`;
  const test = `y ${stride > 0 ? '<=' : '>='} ${end}L`;
  const change = `y ${stride > 0 ? '+' : '-'}= ${Math.abs(stride)}`;
  code.textContent = syntax.value === 'for' ?
    `for (${init} ${test}; ${change}) {
    System.out.println(y);
}` :
    `${init}
while (${test}) {
    System.out.println(y);
    ${change};
}`;
}

function pause() {
  clearTimeout(timer);
  timer = undefined;
  play.textContent = 'Play';
}

function seek(target, overview = false) {
  pause();
  render(target, overview);
}

function render(target, overview = false) {
  const total = sequence?.total ?? 0;
  position.max = total;
  position.value = target;
  position.disabled = play.disabled = step.disabled = !total;
  back.disabled = !target;
  step.textContent = total && target === total ? 'Restart' : 'Next →';
  if (!sequence) {
    byId('last').textContent = byId('sum').textContent = '—';
    byId('count').textContent = byId('status').textContent = '';
    return;
  }
  const {first, stride, end} = sequence;
  // Only change the part of the output crossed by the slider.
  numbers.lastElementChild?.classList.remove('current');
  while (shown > target) {
    numbers.lastElementChild.remove();
    shown--;
  }
  const fragment = document.createDocumentFragment();
  while (shown < target) {
    const tile = document.createElement('span');
    tile.className = 'tile';
    tile.textContent = first + stride * shown++;
    fragment.append(tile);
  }
  numbers.append(fragment);
  if (!overview) numbers.lastElementChild?.classList.add('current');
  numbers.scrollTop = overview ? 0 : numbers.scrollHeight;
  const next = first + stride * shown;
  const last = next - stride;
  byId('last').textContent = shown ? last : '—';
  byId('sum').textContent = shown * (first + last) / 2;
  byId('count').textContent = `${shown} of ${total} printed`;
  const test = `${next} ${stride > 0 ? '<=' : '>='} ${end}`;
  byId('status').textContent = !total ? 'No numbers match this selection.'
    : shown === total ? `Stop. The condition ${test} is false.`
    : !shown ? `Start with y = ${first}. The condition ${test} is true.`
    : `Printed ${last}. ${stride > 0 ? 'Add' : 'Subtract'} ${Math.abs(stride)} to get ${next}. The condition ${test} is true.`;
}

function advance() {
  render(shown === sequence.total ? 1 : shown + 1);
  if (shown === sequence.total) return pause();
  play.textContent = 'Pause';
  timer = setTimeout(advance, +speed.value);
}

form.oninput = configure;
form.onreset = () => {
  pause();
  speed.selectedIndex = 1;
  syntax.selectedIndex = 0;
  setTimeout(configure, 0);
};
form.onsubmit = event => {
  event.preventDefault();
  if (sequence) seek(sequence.total, true);
};
syntax.onchange = updateCode;
step.onclick = () => seek(shown === sequence.total ? 1 : shown + 1);
back.onclick = () => seek(shown - 1);
position.oninput = () => seek(+position.value);
play.onclick = () => timer === undefined ? advance() : pause();
speed.onchange = () => {
  if (timer === undefined) return;
  clearTimeout(timer);
  timer = setTimeout(advance, +speed.value);
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(byId('code').textContent);
    copy.textContent = 'Copied!';
  } catch {
    window.getSelection().selectAllChildren(byId('code'));
    copy.textContent = 'Copy selection';
  }
  setTimeout(() => copy.textContent = 'Copy code', 1800);
};
configure();
