// Rebuilds data.js after a TFT patch. Mobalytics blocks scripted requests, so this runs in the browser.
//   1. Open https://mobalytics.gg/tft/team-comps and scroll to the bottom, so every comp is loaded.
//   2. Paste this whole file into the browser console. The new data.js is copied to the clipboard,
//      and a warning names any comp to check by hand.
//   3. Paste it over data.js. New champions also need icons/champions/<id>.png, and new traits icons/24-<id>.svg.
//   4. Read the git diff. Mobalytics cuts Pentakill 7 short (no enemy count), so keep the old line unless its numbers changed.
//   5. Run: node tools/check-data.js
function buildDataJs() {
  // The page keeps everything it loaded in two Apollo clients: static game data and comps.
  const clients = [];
  const root = [...document.querySelectorAll('*')].find(el => Object.keys(el).some(k => k.startsWith('__reactContainer$')));
  const seen = new Set();
  const search = (o, depth) => {
    if (!o || typeof o !== 'object' || depth > 9 || clients.length === 2 || seen.has(o)) return;
    seen.add(o);
    try {
      if (o.window === o || o instanceof Node) return;
      if (typeof o.extract === 'function') { const cache = o.extract(); if (Object.keys(cache).length > 1) clients.push(cache); return; }
      for (const k of Object.keys(o)) if (!/^(return|child|sibling|alternate|stateNode|_owner)$/.test(k)) search(o[k], depth + 1);
    } catch {} // cross-origin ad frames throw on access
  };
  let fiber = root[Object.keys(root).find(k => k.startsWith('__reactContainer$'))];
  for (const queue = [fiber]; queue.length && clients.length < 2;) {
    fiber = queue.shift();
    search(fiber.memoizedProps, 0);
    if (fiber.child) queue.push(fiber.child);
    if (fiber.sibling) queue.push(fiber.sibling);
  }
  const cache = Object.assign({}, ...clients);
  const rows = type => Object.keys(cache).filter(k => k.startsWith(type + ':')).map(k => {
    const flat = cache[k].flatData;
    return flat && flat.__ref ? cache[flat.__ref] : flat || cache[k];
  });

  const clean = s => s.replace(/\n+\* /g, (m, at) => s.slice(0, at).includes('\n* ') ? ' · ' : '\n') // bullet list to one line
    .replace(/\*+/g, '').replace(/richochet/g, 'ricochet').replace(/^(\d+) Mana(?=$|;)/, '$1 Mana Regen').replace(/’/g, "'").replace(/\n\s*\n/g, '\n').trim();
  const lit = v => Array.isArray(v) ? `[${v.map(lit).join(', ')}]`
    : typeof v === 'number' ? v
    : v.includes("'") ? JSON.stringify(v) : `'${JSON.stringify(v).slice(1, -1).replace(/\\"/g, '"')}'`;
  const byId = (a, b) => a.slug.localeCompare(b.slug);

  const synergies = rows('SynergiesV1').filter(t => !['rising-star', 'superstar'].includes(t.slug)); // Seraphine's upgrades, not traits you can scout
  const traitName = ref => { const s = cache[ref.__ref]; return (s.flatData.__ref ? cache[s.flatData.__ref] : s.flatData).name; };
  const trait = t => {
    const tiers = new Map(); // the source lists some tiers twice, once per side effect
    for (const b of t.bonuses) tiers.set(b.needed, [...(tiers.get(b.needed) || []), clean(b.effect)]);
    return `  ${lit([t.slug, t.name, t.type, clean(t.description), [...tiers].map(([n, effects]) => [n, effects.join('\n')])])},`;
  };
  const champions = rows('ChampionsV1').sort(byId);

  const itemName = Object.fromEntries(rows('GameItemsV1').map(i => [i.slug, i.name]));
  const shortName = Object.fromEntries(champions.map(c => [c.slug, c.name.split(/ [(&]/)[0]])); // as guides write it: Akali, Nunu
  const augments = rows('HextechAugments').map(a => clean(a.name));
  const comp = c => {
    const units = new Map();
    let doubles = '';
    for (const { champion } of c.formation.positions) {
      if (!champion) continue; // summons
      const id = champion.champion.slug, unit = units.get(id) || { stars: 1, items: [] };
      if (!shortName[id]) throw new Error(`${c.name}: unknown champion ${id}`);
      if (units.has(id)) doubles = ', with doubles';
      units.set(id, { stars: Math.max(unit.stars, champion.level), items: unit.items.length ? unit.items : champion.items.map(i => itemName[i.slug]) });
    }
    const team = [...units].sort(([a], [b]) => a.localeCompare(b)); // the source shuffles them on every load
    // coreChampions is only the cover star. The guide's own words name the other core units, the traits it plays around, and the augment if the comp needs one.
    const says = clean(c.description), named = name => new RegExp(`\\b${name}\\b`).test(says);
    const core = [...new Set([...c.formation.coreChampions.map(p => p.champion.champion.slug), ...team.map(([id]) => id).filter(id => named(shortName[id]))])];
    const around = synergies.map(t => t.name).filter(name => named(name + 's?')).sort();
    const augment = /augment/i.test(says) ? [augments.find(a => says.includes(a)) || clean(c.name)] : [];
    if (augment.length && !augments.includes(augment[0])) console.warn(`${c.name}: its guide says "augment", but names none that Mobalytics lists. If the comp needs none, delete the last field of its row.`);
    const style = (c.playstyle.startsWith('fast') ? `Fast ${c.playstyle.slice(5)}` : `Level ${c.playstyle[0]} slow roll`) + doubles;
    return `  ${lit([c.slug, clean(c.name), c.tier.toUpperCase(), style, core, around, team.map(([id, u]) => [id, u.stars, u.items]), ...augment])},`;
  };
  const comps = rows('TftComposition').filter(c => c.state.endsWith('_META'));
  const patch = comps.map(c => c.patch).sort((a, b) => b - a)[0];
  const today = new Date().toISOString().slice(0, 10);

  return `// TFT Set 19 – Prismatic Tour. Source: mobalytics.gg/tft (synergies, champions, team comps), captured ${today}.
// After a patch, rebuild this file with tools/update-data.js.
// Trait: [id (icon slug), name, type, description, [[count, effect], ...]]
// Champion: [id (icon slug), name, cost, [trait names]]
// Comp: [id (guide slug), name, tier, style, [core unit ids, cover star first], [traits its guide plays around], [[champion id, target stars, [items]], ...], augment it needs (if any)], best tier first
const SET = { number: 19, name: 'Prismatic Tour', patch: '${patch}', captured: '${today}' };

const TRAITS = [
  // ---- Origins ----
${synergies.filter(t => t.type === 'origin').sort((a, b) => a.name.localeCompare(b.name)).map(trait).join('\n')}
  // ---- Classes ----
${synergies.filter(t => t.type === 'class').sort((a, b) => a.name.localeCompare(b.name)).map(trait).join('\n')}
];

const CHAMPIONS = [
${champions.map(c => `  ${lit([c.slug, c.name, c.cost, c.synergies.map(traitName)])},`).join('\n')}
  ['sona-ionic-spark', 'Sona (Ionic Spark)', 7, ['Producer', 'Collab', 'Ionic Spark']], // Mobalytics leaves her out
];

const COMPS = [
${comps.map(comp).join('\n')}
];
`;
}
copy(buildDataJs());
