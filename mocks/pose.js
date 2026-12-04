// Pose a mid-battle state in the real game and export it for the view mocks.
// Needs Playwright: node mocks/pose.js  (writes mocks/state.js and the top-down reference shot)
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('PAGEERR ' + e.message));
  await p.goto('file://' + require('path').resolve(__dirname, '../index.html'));
  await p.waitForTimeout(900);
  await p.tap('#start');
  await p.waitForTimeout(400);
  const st = await p.evaluate(() => {
    let s = 4242; Math.random = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    const G = __siege; G.newGame(false);
    const S = G.S; S.silent = true; S.speed = 0; S.auto = false;
    const A = 1.05, hold = () => { S.rot = S.rotTarget = A; }, run = secs => { for (let i = 0; i < secs * 60; i++) { hold(); S.queue.length = 0; S.cleared = true; S.calm = -99; G.step(1 / 60); } };
    S.wave = 7; S.rage = 1.5; S.kills = 2923; S.gateT = 99; S.waveT = 12; S.frontT = 0; S.banner = null;
    for (let k = 0; k < 4; k++) G.grant('tower', 0, 0); S.stats.multi = 4; S.stats.rate = 1.5; S.oil.max = 4; S.oil.n = 3; S.texts.length = 0;
    hold(); G.clear();
    // front 2: the breach, with a squad pouring through it
    const n = S.rings[0].segs.length, w = 6.283185307 / n, seg = Math.floor(((A + 2.25 - S.rot) % 6.283185307) / w), ga = S.rot + (seg + .5) * w;
    G.openBreach(seg); S.banner = null;
    for (const [k, hp] of [[seg + 1, 38], [seg - 1, 71], [seg + 5, 55]]) S.rings[0].segs[(k + n) % n].hp = hp;
    G.spawnSquad(0, 30, ga, 128); G.spawnSquad(0, 70, ga - .12, 196); G.spawnSquad(0, 45, ga + w * .9, 150);
    S.mounts.forEach(m => { if (m.type !== 'bow') m.cd = 9; });                 // let them through for the picture
    for (let i = 0; i < 60 * 12 && S.inside < 13; i++) { hold(); S.queue.length = 0; S.cleared = true; S.calm = -99; G.step(1 / 60); }
    const dbg = ['after breach: mode ' + S.mode + ' lvl ' + S.level + ' inside ' + S.inside];
    // front 1: down the ballista's line
    G.spawnSquad(0, 130, A + .14, 262); G.spawnSquad(0, 85, A - .2, 212); G.spawnSquad(1, 26, A - .02, 178); G.spawnSquad(0, 70, A + .42, 236);
    G.spawnHeavy('giant', A - .3, 588, 268); G.addRedGate(A + .16); S.rgates[0].hp = 96; S.rgates[0].age = 5;
    // front 3: a ram at the wall and its escort; a catapult standing off; a crate; a gold gate
    G.spawnHeavy('ram', A - 1.9, 172, 126); G.spawnSquad(0, 64, A - 1.95, 152); G.spawnSquad(0, 40, A - 1.7, 205);
    G.spawnHeavy('cat', A + 3.7, 120, 208); G.spawnSquad(0, 48, A + 3.3, 250);
    S.crates = 3; G.spawnCrate(A - .95); const cr = S.heavies[S.heavies.length - 1]; cr.reward = 'riders'; cr.hp = 54; cr.x = Math.cos(A - .95) * 150; cr.y = Math.sin(A - .95) * 150; cr.age = 3;
    G.addGate(); Object.assign(S.gates[0], { a: A + .95, r: 158, mult: 3, age: 3, orbit: 0 });
    G.spawnSquad(0, 90, A - .05, 322); G.spawnSquad(0, 60, A + .27, 304); G.spawnSquad(1, 14, A + .08, 345);   // the next push, still coming out of the murk
    S.mounts.forEach(m => { m.cd = 0; });
    run(1.6); dbg.push('after run: mode ' + S.mode + ' lvl ' + S.level + ' inside ' + S.inside);
    const o = G.pourOil(ga + w * .9); S.sortie.n = 2; const so = G.sortie(); S.texts.length = 0;
    dbg.push('oil ' + o + ' sortie ' + so + ' riders ' + S.riders.length);
    run(.42); dbg.push('end: mode ' + S.mode + ' lvl ' + S.level + ' inside ' + S.inside + ' riders ' + S.riders.length + ' slicks ' + S.slicks.length);
    const d = G.dump(); d.dbg = dbg; return d;
  });
  fs.writeFileSync(__dirname + '/state.js', 'window.STATE = ' + JSON.stringify(st) + ';');
  await p.evaluate(() => { document.getElementById('hint').classList.remove('on'); });
  await p.waitForTimeout(600);
  await p.screenshot({ path: __dirname + '/view-now-top-down.jpg', type: 'jpeg', quality: 88 });
  console.log(st.dbg.join('\n'));
  console.log('exported', { units: st.units.length / 5, heavies: st.heavies.map(h => h.kind + ':' + Math.ceil(h.hp)), gates: st.gates.length, rgates: st.rgates.length, bolts: st.bolts.length / 4, riders: st.riders.map(r => Math.round(r.d)), slicks: st.slicks.length, gaps: st.rings[0].filter(s => s.gap).length, inside: st.inside, wave: st.wave, mounts: st.mounts.length, rot: +st.rot.toFixed(2) });
  await b.close();
})();
