const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function editor() {
  const elements = new Map();
  const get = key => {
    if (!elements.has(key)) elements.set(key, {value:'',textContent:'',disabled:false,checked:false});
    return elements.get(key);
  };
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const context = vm.createContext({
    document: {getElementById:get,querySelector:get,addEventListener(){}},
    window: {addEventListener(){},removeEventListener(){}},
  });
  vm.runInContext(script, context);
  return {get,render:()=>vm.runInContext('render()', context)};
}

test('marker-only reproduction steps do not enable export', () => {
  const {get,render} = editor();
  for (const id of ['title','env','expected','actual']) get(id).value=id;
  get('steps').value='1.\n2)\n-\n*';
  render();
  assert.equal(get('score').textContent,'4/5 required fields');
  assert.equal(get('save').disabled,true);
  get('steps').value='1. Open app\n2. Refresh';
  render();
  assert.equal(get('save').disabled,false);
  assert.match(get('pre').textContent,/1\. Open app\n2\. Refresh/);
});

test('raw log messages are excluded and email masking is applied', () => {
  const {get,render} = editor();
  get('title').value='Report user@example.com';
  get('logs').value='ERROR private-message';
  get('mask').checked=true;
  render();
  assert.match(get('pre').textContent,/\[email hidden\]/);
  assert.match(get('pre').textContent,/ERROR × 1/);
  assert.doesNotMatch(get('pre').textContent,/private-message|user@example.com/);
});
