// Sanity check for data.js after a refresh: node tools/check-data.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..'), read = file => fs.readFileSync(path.join(root, file), 'utf8');
const { SET, TRAITS, CHAMPIONS, COMPS } = new Function(read('data.js') + '; return { SET, TRAITS, CHAMPIONS, COMPS };')();
const traitNames = new Set(TRAITS.map(t => t[1])), champIds = new Set(CHAMPIONS.map(c => c[0]));
const unique = (list, what) => assert.equal(new Set(list).size, list.length, `duplicate ${what}`);

assert.match(SET.patch, /^\d+\.\d/); assert.match(SET.captured, /^\d{4}-\d\d-\d\d$/);
unique(TRAITS.map(t => t[0]), 'trait id'); unique(CHAMPIONS.map(c => c[0]), 'champion id'); unique(COMPS.map(c => c[0]), 'comp id');
for (const [id, name, type, desc, bps] of TRAITS) {
  assert(['origin', 'class'].includes(type) && desc && bps.length, `trait ${name} is incomplete`);
  assert(bps.every(([n, effect], i) => effect && (!i || n > bps[i - 1][0])), `trait ${name} has unordered or empty breakpoints`);
  assert(fs.existsSync(path.join(root, `icons/24-${id}.svg`)), `missing icon for trait ${name}`);
}
for (const [id, name, cost, traits] of CHAMPIONS) {
  assert([1, 2, 3, 4, 5, 7].includes(cost), `champion ${name} has cost ${cost}`);
  assert(traits.length && traits.every(t => traitNames.has(t)), `champion ${name} has an unknown trait`);
  assert(fs.existsSync(path.join(root, `icons/champions/${id}.png`)), `missing portrait for ${name}`);
}
for (const [id, name, tier, style, core, around, units] of COMPS) {
  const ids = units.map(u => u[0]);
  assert('SABC'.includes(tier) && /^(Fast|Level) \d/.test(style), `comp ${name} has tier ${tier}, style ${style}`);
  unique(ids, `unit in comp ${name}`);
  assert(ids.every(u => champIds.has(u)), `comp ${name} has an unknown champion`);
  assert(core.length && core.every(c => ids.includes(c)), `comp ${name} has a core unit outside its team`);
  assert(around.every(t => traitNames.has(t)), `comp ${name} plays around an unknown trait`);
  assert(units.every(u => u[2].every(Boolean)), `comp ${name} has an unnamed item`);
}
assert(COMPS.length >= 30, `only ${COMPS.length} comps: scroll Mobalytics to the bottom and run it again`);
for (const [, name, , desc, bps] of TRAITS) assert(![desc, ...bps.map(b => b[1])].some(s => /[<>{}@]|%i:|undefined/.test(s)), `trait ${name} has leftover markup`);
// Browsers keep data.js for 4 hours but never index.html, so the page asks for this exact version of it.
const src = `data.js?v=${require('crypto').createHash('sha256').update(read('data.js')).digest('hex').slice(0, 8)}`;
assert(read('index.html').includes(`"${src}"`), `index.html must load ${src}`);
console.log(`data.js ok: patch ${SET.patch}, ${TRAITS.length} traits, ${CHAMPIONS.length} champions, ${COMPS.length} comps`);
