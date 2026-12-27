// Compare the playground model with the Java it teaches, without dependencies.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');

const html = fs.readFileSync(path.join(__dirname, '../LoopLab.html'), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const calculate = vm.runInNewContext(source + '\ncalculate');
const examples = [
  [0, 1, 15], [0, -6, 6], [0, 0, 0], [1, -7, -1], [1, 0, 198],
  [2, -4, 4], [2, 1000000, 1000000], [3, -7, 12], [3, 0, 1],
  [4, 1], [4, 78], [5, 0], [5, 20]
];
for (const params of [[0, 2, 1], [0, 1, 201], [1, NaN, 3], [2, 1.2, 4],
                      [3, 1, 101], [4, 0], [4, 79], [5, -1], [5, 21]]) {
  assert.throws(() => calculate(...params));
}
const models = ['for','while','do'].flatMap(kind => examples.map(([mode,a,b]) => {
  const model = calculate(mode,a,b,kind);
  const code = model.lines.join('\n');
  assert.ok(code.includes({for:'for (',while:'while (',do:'do {'}[kind]));
  assert.equal(model.start + model.increment * model.steps.length > model.limit ||
    (model.operator === '<' && model.steps.length === model.limit), true);
  return model;
}));
const snippets = models.map(m => '{\n' + m.lines.join('\n') + '\nSystem.out.println("END");\n}');
const expected = models.flatMap(m => [...(m.zero ? ['1'] : m.steps.map(s => String(s.value))), 'END']);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'looplab-'));
try {
  const file = path.join(dir, 'Example.java');
  fs.writeFileSync(file, 'class Example { public static void main(String[] args) {\n' +
    snippets.join('\n') + '\n}}');
  const output = execFileSync('java', [file], {encoding: 'utf8', timeout: 15000});
  assert.deepEqual(output.trim().split(/\r?\n/), expected);
  console.log('39 Java comparisons and 9 validation checks passed.');
} finally {
  fs.rmSync(dir, {recursive: true, force: true});
}
