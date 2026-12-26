'use strict';
const byId = id => document.getElementById(id);
const form = byId('settings');
const numbers = byId('numbers');
const step = byId('step');
const copy = byId('copy');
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
  step.disabled = !!error || !total;
  sequence = error ? null : {first, stride, total, end: +end};
  byId('code').textContent = error ? '// Check the range' :
    `for (long y = ${first}L; y ${dir > 0 ? '<=' : '>='} ${+end}L; y ${dir > 0 ? '+' : '-'}= ${Math.abs(stride)}) {
    System.out.println(y);
}`;
  render(true);
}

function render(full) {
  if (full || shown === sequence.total) {
    numbers.replaceChildren();
    shown = 0;
  }
  step.textContent = 'Step through →';
  if (!sequence) {
    byId('count').textContent = byId('status').textContent = '';
    return;
  }
  const {first, stride, total, end} = sequence;
  const target = full ? total : shown + 1;
  numbers.lastElementChild?.classList.remove('current');
  const fragment = document.createDocumentFragment();
  while (shown < target) {
    const tile = document.createElement('span');
    tile.className = 'tile';
    tile.textContent = first + stride * shown++;
    fragment.append(tile);
  }
  numbers.append(fragment);
  if (!full) {
    numbers.lastElementChild.classList.add('current');
    numbers.scrollTop = numbers.scrollHeight;
    step.textContent = shown === total ? 'Step again ↻' : 'Next step →';
  } else numbers.scrollTop = 0;
  byId('count').textContent = `${shown} of ${total} printed`;
  const next = first + stride * shown;
  byId('status').textContent = !total ? 'No numbers match this selection.'
    : shown === total ? `Loop complete. The next value, ${next}, passes the end of ${end}.`
    : `Printed ${next - stride}. ${stride > 0 ? 'Add' : 'Subtract'} ${Math.abs(stride)} to get ${next}.`;
}

form.oninput = configure;
form.onreset = () => setTimeout(configure, 0);
form.onsubmit = event => { event.preventDefault(); render(true); };
step.onclick = () => render(false);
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
