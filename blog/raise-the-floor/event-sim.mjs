#!/usr/bin/env node
// event-sim.mjs
//
// How does an unreliable robot do over a whole FTC event?
//
// This plays thousands of pretend events under the BIOBUZZ (2026-2027) tournament rules and follows one
// team, "us", through qualifiers, alliance selection and the playoff bracket.
//
// What is real: the ranking point rules, the ranking order, how many alliances form, how alliance leads
// pick, and the double elimination brackets. They come from the Competition Manual, sections 10.5.5 and 13
// (version TU14): https://ftc-resources.firstinspires.org/ftc/game/cm-html
//
// What is invented: every robot. Nobody measured these scoring rates or failure rates. Change the numbers
// in ROBOTS and FIELDS below and run it again; the point is to see which way things move, not the decimals.
//
// Run:  node event-sim.mjs                 (24 teams, 6 qualifiers each, 6 alliances)
//       node event-sim.mjs --teams 16      (16 teams, 5 qualifiers each, 4 alliances)
//       node event-sim.mjs --events 5000   (fewer pretend events, faster, noisier)

// ---------------------------------------------------------------------------------------------- the rules
const POINTS = { tip: 20, leave: 3, autoPark: 5, park: 5 };              // Table 10-2 (the parts used here)
const RP = { win: 3, tie: 1, swarmAt: 16, pollinator1At: 4, pollinator2At: 7 }; // Tables 10-2 and 10-3
const alliancesFor = (teams) => (teams <= 10 ? 2 : teams <= 20 ? 4 : teams <= 40 ? 6 : 8); // Table 13-2

// Playoff brackets, Tables 13-4 to 13-6. Each entry is one match. A3 = alliance 3, W2 = winner of match 2,
// L2 = loser of match 2. The last entry is the final: the alliance listed first comes from the lower
// bracket and has one loss already, so it has to win the final twice. The other has to win it once.
const BRACKETS = {
  4: [['A4', 'A1'], ['A3', 'A2'], ['L2', 'L1'], ['W2', 'W1'], ['W3', 'L4'], ['W5', 'W4']],
  6: [['A5', 'A4'], ['A6', 'A3'], ['W1', 'A1'], ['W2', 'A2'], ['L2', 'L3'], ['L1', 'L4'], ['W4', 'W3'], ['W5', 'W6'], ['W8', 'L7'], ['W9', 'W7']],
  8: [['A8', 'A1'], ['A5', 'A4'], ['A7', 'A2'], ['A6', 'A3'], ['L2', 'L1'], ['L4', 'L3'], ['W2', 'W1'], ['W4', 'W3'], ['W6', 'L7'], ['W5', 'L8'],
    ['W8', 'W7'], ['W9', 'W10'], ['W12', 'L11'], ['W13', 'W11']],
};

// --------------------------------------------------------------------------------------------- the robots
// tips      HIVE TIPS per match on a normal day
// other     points per match from everything else it scores (flowers, garden, cell)
// autoPark  chance it also parks at the end of autonomous
// park      chance it parks at the end of the match
// fail      chance that in a given match it is dead or crippled for most of the match
// tipSd     how much its tips wander from match to match on a normal day (optional)
const ROBOTS = {
  us: { tips: 3.5, other: 25, autoPark: 0.7, park: 0.92, fail: 0.15 },
  // Two builds with the same average score. One has a lower ceiling and almost never breaks.
  steady: { tips: 3.0, other: 24, autoPark: 0.8, park: 0.97, fail: 0.03, tipSd: 0.5 },
  ambitious: { tips: 4.6, other: 30, autoPark: 0.8, park: 0.9, fail: 0.3, tipSd: 1.3 }, // tips is re-tuned below
};
const FIELDS = [
  ['We are the top team  (a typical robot tips 2 hives a match)', 2.0],
  ['Strong field         (a typical robot tips 3)', 3.0],
  ['We are the underdog  (a typical robot tips 4)', 4.0],
];

// ------------------------------------------------------------------------------------------------ helpers
function rng(seed) { // small repeatable random number generator (mulberry32)
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function gauss(rnd) { let u = 0; while (u === 0) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); }
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const wholeNumber = (x, rnd) => Math.floor(x + rnd()); // 2.3 becomes 2 most of the time and 3 some of the time
const sum = (xs, f) => xs.reduce((p, c) => p + f(c), 0);

// ---------------------------------------------------------------------------------------------- one match
function playRobot(r, rnd) {
  const failed = rnd() < r.fail;
  let tips, other, leave, autoPark, park;
  if (failed) {
    const part = 0.1 + 0.25 * rnd(); // it did a little before it stopped
    tips = wholeNumber(r.tips * part, rnd);
    other = r.other * part;
    leave = rnd() < 0.5; autoPark = leave && rnd() < r.autoPark; park = rnd() < 0.1;
  } else {
    tips = wholeNumber(Math.max(0, r.tips + gauss(rnd) * (r.tipSd ?? 0.2 * r.tips + 0.4)), rnd);
    other = Math.max(0, r.other + gauss(rnd) * (0.15 * r.other + 2));
    leave = rnd() < 0.97; autoPark = leave && rnd() < r.autoPark; park = rnd() < r.park;
  }
  const leavePark = POINTS.leave * leave + POINTS.autoPark * autoPark + POINTS.park * park;
  return { failed, tips, leavePark, points: POINTS.tip * tips + Math.round(other) + leavePark };
}
function playAlliance(teams, rnd) {
  const robots = teams.map((t) => playRobot(t.robot, rnd));
  return { robots, points: sum(robots, (r) => r.points), tips: sum(robots, (r) => r.tips), leavePark: sum(robots, (r) => r.leavePark) };
}
function rankingPoints(mine, theirs) {
  return {
    win: mine.points > theirs.points ? RP.win : mine.points === theirs.points ? RP.tie : 0,
    swarm: mine.leavePark >= RP.swarmAt ? 1 : 0,
    pollinator1: mine.tips >= RP.pollinator1At ? 1 : 0,
    pollinator2: mine.tips >= RP.pollinator2At ? 1 : 0,
  };
}

// ---------------------------------------------------------------------------------------------- one event
function makeField(nTeams, typicalTips, ourRobot, rnd) {
  const teams = [];
  for (let i = 0; i < nTeams - 1; i++) {
    const skill = gauss(rnd), tips = Math.max(0.2, typicalTips * (1 + 0.45 * skill));
    teams.push({ robot: { tips, other: Math.max(0, 6 + 6 * tips + 5 * gauss(rnd)), autoPark: clamp(0.45 + 0.2 * skill, 0.05, 0.95), park: 0.7 + 0.25 * rnd(), fail: 0.05 + 0.25 * rnd() } });
  }
  teams.push({ robot: ourRobot, us: true });
  for (const t of teams) Object.assign(t, { played: 0, rp: 0, wins: 0, alliancePoints: 0, allianceTips: 0, ownPoints: 0, tiebreak: rnd() });
  return teams;
}

function runEvent({ nTeams, nQual, typicalTips, ourRobot }, rnd, tally) {
  const teams = makeField(nTeams, typicalTips, ourRobot, rnd), us = teams[nTeams - 1];

  // Qualifiers: every round, everyone plays once with a random partner against two random opponents.
  for (let round = 0; round < nQual; round++) {
    const order = teams.map((t) => [rnd(), t]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    for (let m = 0; m < nTeams; m += 4) {
      const sides = [order.slice(m, m + 2), order.slice(m + 2, m + 4)], res = sides.map((s) => playAlliance(s, rnd));
      for (const k of [0, 1]) {
        const got = rankingPoints(res[k], res[1 - k]), total = got.win + got.swarm + got.pollinator1 + got.pollinator2;
        sides[k].forEach((t, i) => {
          t.played++; t.rp += total; t.wins += got.win === RP.win; t.alliancePoints += res[k].points; t.allianceTips += res[k].tips; t.ownPoints += res[k].robots[i].points;
          if (!t.us) return;
          const state = (res[k].robots[i].failed ? 'weFailed' : 'weWorked') + (res[k].robots[1 - i].failed ? 'PartnerFailed' : 'PartnerWorked');
          const q = (tally.qual[state] ??= { n: 0, won: 0, winRp: 0, swarm: 0, p1: 0, p2: 0 });
          q.n++; q.won += got.win === RP.win; q.winRp += got.win; q.swarm += got.swarm; q.p1 += got.pollinator1; q.p2 += got.pollinator2;
        });
      }
    }
  }

  // Ranking, Table 13-1: ranking score, then average alliance points, then average tips, then random.
  const byRules = teams.slice().sort((a, b) => b.rp - a.rp || b.alliancePoints - a.alliancePoints || b.allianceTips - a.allianceTips || a.tiebreak - b.tiebreak);
  const byWinsOnly = teams.slice().sort((a, b) => b.wins - a.wins || b.alliancePoints - a.alliancePoints || a.tiebreak - b.tiebreak);
  const nAll = alliancesFor(nTeams);
  tally.events++; tally.rs += us.rp / us.played; tally.wins += us.wins; tally.winless += us.wins === 0;
  tally.rank += byRules.indexOf(us) + 1; tally.topSeeds += byRules.indexOf(us) < nAll; tally.topSeedsWinsOnly += byWinsOnly.indexOf(us) < nAll;

  // Alliance selection, 13.7.1: the highest ranked team not yet on an alliance leads the next one and picks
  // one partner. Leads pick the robot that scored the most on its own in qualifiers (what a scout sees).
  // A lead may pick another lead; everyone below then moves up.
  const free = new Set(byRules), alliances = [];
  while (alliances.length < nAll) {
    const lead = byRules.find((t) => free.has(t)); free.delete(lead);
    const pick = [...free].sort((a, b) => b.ownPoints - a.ownPoints)[0]; free.delete(pick);
    alliances.push([lead, pick]);
  }
  const ours = alliances.findIndex((a) => a.includes(us));
  if (ours < 0) return;
  tally.inPlayoffs++; tally.lead += alliances[ours][0] === us;

  // Playoffs, 13.7.2: double elimination, no ranking points, ties are replayed.
  const playoff = (x, y) => {
    for (;;) {
      const rx = playAlliance(alliances[x], rnd), ry = playAlliance(alliances[y], rnd);
      if (rx.points === ry.points) continue;
      const winner = rx.points > ry.points ? x : y;
      if (x === ours || y === ours) {
        const mine = x === ours ? rx : ry, p = tally.playoff[mine.robots[alliances[ours].indexOf(us)].failed ? 'weFailed' : 'weWorked'];
        p.n++; p.won += winner === ours;
      }
      return winner;
    }
  };
  let champion;
  if (nAll === 2) { const w = [0, 0]; while (w[0] < 2 && w[1] < 2) w[playoff(1, 0)]++; champion = w[0] === 2 ? 0 : 1; } // best of three
  else {
    const bracket = BRACKETS[nAll], W = {}, L = {};
    const who = (code) => (code[0] === 'A' ? +code.slice(1) - 1 : code[0] === 'W' ? W[code.slice(1)] : L[code.slice(1)]);
    bracket.slice(0, -1).forEach(([b, r], i) => { const x = who(b), y = who(r), w = playoff(x, y); W[i + 1] = w; L[i + 1] = w === x ? y : x; });
    const [lower, upper] = bracket[bracket.length - 1].map(who);
    champion = playoff(lower, upper) === upper ? upper : playoff(lower, upper);
  }
  tally.champion += champion === ours;
}

function simulate(setup, nEvents, seed = 2026) {
  const rnd = rng(seed), tally = { events: 0, rs: 0, wins: 0, winless: 0, rank: 0, topSeeds: 0, topSeedsWinsOnly: 0, inPlayoffs: 0, lead: 0, champion: 0, qual: {}, playoff: { weWorked: { n: 0, won: 0 }, weFailed: { n: 0, won: 0 } } };
  for (let e = 0; e < nEvents; e++) runEvent(setup, rnd, tally);
  return tally;
}

// A robot's average score per match, found by playing it a lot. Used to give two builds the same average.
function averagePoints(robot, n = 200000) { const rnd = rng(7); let s = 0; for (let i = 0; i < n; i++) s += playRobot(robot, rnd).points; return s / n; }

// ------------------------------------------------------------------------------------------------- report
const arg = (name, dflt) => { const i = process.argv.indexOf('--' + name); return i > 0 ? +process.argv[i + 1] : dflt; };
const nTeams = arg('teams', 24), nEvents = arg('events', 30000), nQual = arg('quals', nTeams <= 20 ? 5 : 6), nAll = alliancesFor(nTeams);
if (nTeams % 4) throw new Error('Use a number of teams that divides by 4, so nobody needs a surrogate match.');
const pc = (x, d = 0) => (100 * x).toFixed(d).padStart(3) + '%', f2 = (x) => x.toFixed(2);
const mergeQual = (t, pick) => { const o = { n: 0, won: 0, winRp: 0, swarm: 0, p1: 0, p2: 0 }; for (const [k, v] of Object.entries(t.qual)) if (pick(k)) for (const f in o) o[f] += v[f]; return o; };
const rpLine = (q) => `wins ${pc(q.won / q.n)}  win RP ${f2(q.winRp / q.n)}  SWARM ${pc(q.swarm / q.n)}  POLLINATOR 1 ${pc(q.p1 / q.n)}  POLLINATOR 2 ${pc(q.p2 / q.n)}  total RP ${f2((q.winRp + q.swarm + q.p1 + q.p2) / q.n)}`;

console.log(`${nTeams} teams, ${nQual} qualifiers each, ${nAll} alliances, ${nEvents} pretend events per row.`);

console.log('\n1. THE SAME ROBOT AT DIFFERENT FAILURE RATES');
for (const [label, typicalTips] of FIELDS) {
  console.log('\n' + label);
  console.log('  fails | ranking score | qual wins | winless | avg rank | top ' + nAll + ' by RP | top ' + nAll + ' by wins only | alliance lead | in playoffs | wins event | playoff win% working / failed');
  for (const fail of [0.05, 0.15, 0.3, 0.45]) {
    const t = simulate({ nTeams, nQual, typicalTips, ourRobot: { ...ROBOTS.us, fail } }, nEvents), E = t.events, p = t.playoff;
    console.log(`  ${pc(fail)}  |     ${f2(t.rs / E)}      |   ${f2(t.wins / E)}    |  ${pc(t.winless / E, 1)}  |   ${(t.rank / E).toFixed(1).padStart(4)}   |    ${pc(t.topSeeds / E)}     |       ${pc(t.topSeedsWinsOnly / E)}        |     ${pc(t.lead / E)}      |    ${pc(t.inPlayoffs / E)}     |    ${pc(t.champion / E)}    |   ${pc(p.weWorked.won / Math.max(1, p.weWorked.n))} / ${pc(p.weFailed.won / Math.max(1, p.weFailed.n))}`);
  }
}

console.log('\n2. WHERE THE RANKING POINTS GO IN ONE QUALIFIER (our robot fails 15% of the time)');
for (const [label, typicalTips] of FIELDS) {
  const t = simulate({ nTeams, nQual, typicalTips, ourRobot: ROBOTS.us }, nEvents);
  console.log('\n' + label);
  console.log('  our robot worked:              ' + rpLine(mergeQual(t, (k) => k.startsWith('weWorked'))));
  console.log('  our robot failed:              ' + rpLine(mergeQual(t, (k) => k.startsWith('weFailed'))));
  console.log('  we worked, our partner failed: ' + rpLine(mergeQual(t, (k) => k === 'weWorkedPartnerFailed')));
}

console.log('\n3. STEADY BUILD VS AMBITIOUS BUILD WITH THE SAME AVERAGE SCORE');
{ // tune the ambitious build's tips until its average matches the steady build's
  const target = averagePoints(ROBOTS.steady); let lo = 3, hi = 8;
  for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; averagePoints({ ...ROBOTS.ambitious, tips: mid }, 60000) < target ? (lo = mid) : (hi = mid); }
  ROBOTS.ambitious.tips = +((lo + hi) / 2).toFixed(2);
  console.log(`  steady: ${ROBOTS.steady.tips} tips on a normal day, fails ${pc(ROBOTS.steady.fail)}, averages ${averagePoints(ROBOTS.steady).toFixed(0)} points.  ambitious: ${ROBOTS.ambitious.tips} tips on a normal day, fails ${pc(ROBOTS.ambitious.fail)}, averages ${averagePoints(ROBOTS.ambitious).toFixed(0)} points.`);
}
for (const [label, typicalTips] of FIELDS) {
  console.log('\n' + label);
  for (const build of ['steady', 'ambitious']) {
    const t = simulate({ nTeams, nQual, typicalTips, ourRobot: ROBOTS[build] }, nEvents), E = t.events;
    console.log(`  ${build.padEnd(9)} | ranking score ${f2(t.rs / E)} | qual wins ${f2(t.wins / E)} | avg rank ${(t.rank / E).toFixed(1).padStart(4)} | top ${nAll} by RP ${pc(t.topSeeds / E)} | by wins only ${pc(t.topSeedsWinsOnly / E)} | in playoffs ${pc(t.inPlayoffs / E)} | wins event ${pc(t.champion / E)}`);
  }
}

console.log('\n4. A DEEP UNDERDOG OVER TEN QUALIFIERS (always 40 teams; a typical robot tips 6 hives a match, ours tips 3.5)');
console.log('  fails | qual wins of 10 | goes winless');
for (const fail of [0.05, 0.15, 0.3, 0.45]) {
  const t = simulate({ nTeams: 40, nQual: 10, typicalTips: 6, ourRobot: { ...ROBOTS.us, fail } }, nEvents), E = t.events;
  console.log(`  ${pc(fail)}  |      ${f2(t.wins / E)}       |    ${pc(t.winless / E, 1)}`);
}
