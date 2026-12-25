// Add Computer in the phone app (mobile/src/native.js): a typed pairing code works without an address when the
// computer was found on the network.
//   node --test mobile/test/add-computer.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SOURCE = fs.readFileSync(path.join(__dirname, '..', 'src', 'native.js'), 'utf8');
const tick = () => new Promise((resolve) => setTimeout(resolve, 30));

// Opens the dialog on just enough of a page, with these computers announcing themselves, and a code typed in.
async function open(t, names) {
  const element = () => ({
    value: '', children: [],
    get firstChild() { return this.children[0]; },
    get lastChild() { return this.children[this.children.length - 1]; },
    append(...nodes) { this.children.push(...nodes); },
    replaceChildren() { this.children.length = 0; },
    click() { this.onclick(); },
    showModal() { this.open = true; },
    close() { this.open = false; },
  });
  const byId = new Map();
  const $ = (id) => byId.get(id) || byId.set(id, element()).get(id);
  let dialog;
  const messages = names.map((name, i) => ({
    address: `10.0.0.${i + 2}`,
    text: JSON.stringify({ app: 'jconnect', id: `id-${name}`, publicKey: name, name, port: 47801 }),
  }));
  const window = {
    JCSecure: { deviceIdFromKey: (key) => `id-${key}` },
    Capacitor: { Plugins: { JConnectDevice: { listen: () => tick().then(() => ({ messages })) } } },
  };
  const document = {
    createElement: (tag) => { const el = element(); if (tag === 'dialog') dialog = el; return el; },
    getElementById: $,
    addEventListener() {},
    body: element(),
  };
  vm.runInNewContext(SOURCE, { window, document, navigator: { userAgent: '' } });
  const paired = [];
  window.JCNative.addComputer((target) => paired.push({ ...target }));
  t.after(() => dialog.close());
  await tick();
  await tick();
  $('add-code').value = '875-737';
  return { $, paired };
}

test('a code alone pairs with the one computer found', async (t) => {
  const { $, paired } = await open(t, ['pc']);
  $('add-by-address').click();
  assert.deepStrictEqual(paired, [{ host: '10.0.0.2', port: 47801, id: 'id-pc', publicKey: 'pc', code: '875737' }]);
});

test('with several computers the person chooses, and the typed code goes with the choice', async (t) => {
  const { $, paired } = await open(t, ['pc', 'laptop']);
  $('add-by-address').click();
  assert.strictEqual(paired.length, 0);
  assert.strictEqual($('add-error').textContent, 'Choose your computer in the list above.');
  $('add-nearby-list').children[1].click();
  assert.deepStrictEqual([paired[0].host, paired[0].code], ['10.0.0.3', '875737']);
});

test('with no computer found, the address is still asked for', async (t) => {
  const { $, paired } = await open(t, []);
  $('add-by-address').click();
  assert.strictEqual(paired.length, 0);
  assert.match($('add-error').textContent, /address/);
});
