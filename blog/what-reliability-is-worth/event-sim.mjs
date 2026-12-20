#!/usr/bin/env node
// event-sim.mjs
//
// How does an unreliable robot do over a whole FTC event?
//
// This plays thousands of pretend events under the BIOBUZZ (2026-2027) tournament rules and follows one
// team, "us", through qualifiers, alliance selection, and the playoff bracket.
//
// What is real: the ranking point rules, the ranking order (except the 4th tiebreaker, average AUTO
// points, since this script does not split AUTO vs. TELEOP hive tips), how many alliances form, how
// alliance leads pick (assuming every invite is accepted), and the double elimination brackets. They
// come from the Competition Manual, sections 10.5.5 and 13 (version TU14):
// https://ftc-resources.firstinspires.org/ftc/game/cm-html
//
// What is invented: every robot. Nobody measured these scoring rates or failure rates. Change the numbers
// in ROBOTS and FIELDS below and run it again; the point is to see which way things move, not the decimals.
//
// Run:  node event-sim.mjs                 (24 teams, 6 qualifiers each, 6 alliances)
//       node event-sim.mjs --teams 16      (16 teams, 5 qualifiers each, 4 alliances)
//       node event-sim.mjs --events 30000  (more pretend events, slower, smoother)

import { parseArgs } from 'node:util';

// ---------------------------------------------------------------------------------------------- the rules
const POINTS = { tip: 20, leave: 3, autoPark: 5, park: 5 };              // Table 10-2 (the parts used here)
const RP = { win: 3, tie: 1, swarmAt: 16, pollinator1At: 4, pollinator2At: 7 }; // Tables 10-2 and 10-3
const alliancesFor = (teams) => (teams <= 10 ? 2 : teams <= 20 ? 4 : teams <= 40 ? 6 : 8); // Table 13-2

// Playoff brackets, Tables 13-4 to 13-6. Each entry is one match. A3 = alliance 3, W2 = winner of match 2,
// L2 = loser of match 2. The last entry is the final: the alliance listed first comes from the lower
// bracket and has one loss already, so it has to win the final twice. The other has to win it once.
const BRACKETS = {
  4: [
    ['A4', 'A1'], ['A3', 'A2'],
    ['L2', 'L1'], ['W2', 'W1'],
    ['W3', 'L4'],
    ['W5', 'W4'],
  ],
  6: [
    ['A5', 'A4'], ['A6', 'A3'], ['W1', 'A1'], ['W2', 'A2'],
    ['L2', 'L3'], ['L1', 'L4'], ['W4', 'W3'], ['W5', 'W6'],
    ['W8', 'L7'],
    ['W9', 'W7'],
  ],
  8: [
    ['A8', 'A1'], ['A5', 'A4'], ['A7', 'A2'], ['A6', 'A3'],
    ['L2', 'L1'], ['L4', 'L3'], ['W2', 'W1'], ['W4', 'W3'],
    ['W6', 'L7'], ['W5', 'L8'], ['W8', 'W7'], ['W9', 'W10'],
    ['W12', 'L11'],
    ['W13', 'W11'],
  ],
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
  // Two builds with the same average score (Section 3 tunes ambitious.tips to match steady's average).
  steady: { tips: 3.0, other: 24, autoPark: 0.8, park: 0.97, fail: 0.03, tipSd: 0.5 },
  ambitious: { other: 30, autoPark: 0.8, park: 0.9, fail: 0.3, tipSd: 1.3 },
};

const FIELDS = [
  ['Near the top of the field (a typical robot tips 2 hives a match)', 2.0],
  ['Strong field              (a typical robot tips 3)', 3.0],
  ['Underdog                  (a typical robot tips 4)', 4.0],
];

// ------------------------------------------------------------------------------------------------ helpers
function rng(seed) { // small repeatable random number generator (mulberry32)
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(rnd) {
  let u = 0;
  while (u === 0) u = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
}

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const wholeNumber = (x, rnd) => Math.floor(x + rnd()); // 2.3 becomes 2 most of the time and 3 some of the time
const sum = (xs, f) => xs.reduce((total, item) => total + f(item), 0);

// ---------------------------------------------------------------------------------------------- one match
function playRobot(r, rnd) {
  const failed = rnd() < r.fail;
  let tips, other, leave, autoPark, park;

  if (failed) {
    const part = 0.1 + 0.25 * rnd(); // it did a little before it stopped
    tips = wholeNumber(r.tips * part, rnd);
    other = r.other * part;
    // Half the time a failure happens in autonomous; otherwise it finishes auto and dies in teleop.
    leave = rnd() < 0.5;
    autoPark = leave && rnd() < r.autoPark;
    park = rnd() < 0.1;
  } else {
    const tipSd = r.tipSd ?? 0.2 * r.tips + 0.4;
    tips = wholeNumber(Math.max(0, r.tips + gauss(rnd) * tipSd), rnd);
    other = Math.max(0, r.other + gauss(rnd) * (0.15 * r.other + 2));
    leave = rnd() < 0.97;
    autoPark = leave && rnd() < r.autoPark;
    park = rnd() < r.park;
  }

  const leavePark = POINTS.leave * leave + POINTS.autoPark * autoPark + POINTS.park * park;
  const points = POINTS.tip * tips + Math.round(other) + leavePark;
  return { failed, tips, leavePark, points };
}

function playAlliance(teams, rnd) {
  const robots = teams.map((t) => playRobot(t.robot, rnd));
  return {
    robots,
    points: sum(robots, (r) => r.points),
    tips: sum(robots, (r) => r.tips),
    leavePark: sum(robots, (r) => r.leavePark),
  };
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
    const skill = gauss(rnd);
    const tips = Math.max(0.2, typicalTips * (1 + 0.45 * skill));
    teams.push({
      robot: {
        tips,
        other: Math.max(0, 6 + 6 * tips + 5 * gauss(rnd)),
        autoPark: clamp(0.45 + 0.2 * skill, 0.05, 0.95),
        park: 0.7 + 0.25 * rnd(),
        fail: 0.05 + 0.25 * rnd(),
      },
    });
  }
  const us = { robot: ourRobot, us: true };
  teams.push(us);
  for (const t of teams) {
    Object.assign(t, {
      played: 0,
      rp: 0,
      wins: 0,
      alliancePoints: 0,
      allianceTips: 0,
      ownPoints: 0,
      tiebreak: rnd(),
    });
  }
  return { teams, us };
}

function runEvent({ nTeams, nQual, typicalTips, ourRobot }, rnd, tally) {
  const { teams, us } = makeField(nTeams, typicalTips, ourRobot, rnd);

  // Qualifiers: every round, everyone plays once with a random partner against two random opponents.
  for (let round = 0; round < nQual; round++) {
    const order = teams
      .map((t) => [rnd(), t])
      .sort((x, y) => x[0] - y[0])
      .map((x) => x[1]);

    for (let m = 0; m < nTeams; m += 4) {
      const sides = [order.slice(m, m + 2), order.slice(m + 2, m + 4)];
      const res = sides.map((s) => playAlliance(s, rnd));

      for (const k of [0, 1]) {
        const got = rankingPoints(res[k], res[1 - k]);
        const totalRp = got.win + got.swarm + got.pollinator1 + got.pollinator2;

        sides[k].forEach((t, i) => {
          t.played++;
          t.rp += totalRp;
          t.wins += got.win === RP.win;
          t.alliancePoints += res[k].points;
          t.allianceTips += res[k].tips;
          t.ownPoints += res[k].robots[i].points;

          if (!t.us) return;
          const state =
            (res[k].robots[i].failed ? 'weFailed' : 'weWorked') +
            (res[k].robots[1 - i].failed ? 'PartnerFailed' : 'PartnerWorked');
          const q = (tally.qual[state] ??= { n: 0, won: 0, winRp: 0, swarm: 0, p1: 0, p2: 0 });
          q.n++;
          q.won += got.win === RP.win;
          q.winRp += got.win;
          q.swarm += got.swarm;
          q.p1 += got.pollinator1;
          q.p2 += got.pollinator2;
        });
      }
    }
  }

  // Ranking, Table 13-1: ranking score, then average alliance points, then average tips, then random.
  // (Skips Table 13-1's 4th tiebreaker, average AUTO points, because tips are not split by period.)
  // Everyone plays the same number of qualifiers here, so totals sort identically to averages.
  const byRules = teams
    .slice()
    .sort((a, b) =>
      b.rp - a.rp ||
      b.alliancePoints - a.alliancePoints ||
      b.allianceTips - a.allianceTips ||
      a.tiebreak - b.tiebreak
    );
  const byWinsOnly = teams
    .slice()
    .sort((a, b) => b.wins - a.wins || b.alliancePoints - a.alliancePoints || a.tiebreak - b.tiebreak);

  const nAll = alliancesFor(nTeams);
  tally.events++;
  tally.rs += us.rp / us.played;
  tally.wins += us.wins;
  tally.winless += us.wins === 0;
  tally.rank += byRules.indexOf(us) + 1;
  tally.topSeeds += byRules.indexOf(us) < nAll;
  tally.topSeedsWinsOnly += byWinsOnly.indexOf(us) < nAll;

  // Alliance selection, 13.7.1: the highest-ranked team not yet on an alliance leads the next one and picks
  // one partner. Leads pick the robot that scored the most on its own in qualifiers (what a scout sees).
  // A lead may pick another lead (everyone below then moves up); this assumes every invite is accepted.
  const free = new Set(byRules);
  const alliances = [];
  while (alliances.length < nAll) {
    const lead = byRules.find((t) => free.has(t));
    free.delete(lead);
    const pick = [...free].sort((a, b) => b.ownPoints - a.ownPoints)[0];
    free.delete(pick);
    alliances.push([lead, pick]);
  }

  const ours = alliances.findIndex((a) => a.includes(us));
  if (ours < 0) return;
  tally.inPlayoffs++;
  tally.lead += alliances[ours][0] === us;

  // Playoffs, 13.7.2: double elimination, no ranking points, ties are replayed.
  const MAX_TIE_REPLAYS = 100;
  const playoff = (x, y) => {
    for (let attempt = 0; attempt < MAX_TIE_REPLAYS; attempt++) {
      const rx = playAlliance(alliances[x], rnd);
      const ry = playAlliance(alliances[y], rnd);
      if (rx.points === ry.points) continue;
      const winner = rx.points > ry.points ? x : y;
      if (x === ours || y === ours) {
        const mine = x === ours ? rx : ry;
        const ourFailed = mine.robots[alliances[ours].indexOf(us)].failed;
        const p = tally.playoff[ourFailed ? 'weFailed' : 'weWorked'];
        p.n++;
        p.won += winner === ours;
      }
      return winner;
    }
    // Fallback if edited robot settings produce identical scores on every replay.
    return rnd() < 0.5 ? x : y;
  };

  let champion;
  if (nAll === 2) {
    // Best of three (Table 13-3).
    const wins = [0, 0];
    while (wins[0] < 2 && wins[1] < 2) {
      wins[playoff(1, 0)]++;
    }
    champion = wins[0] === 2 ? 0 : 1;
  } else {
    const bracket = BRACKETS[nAll];
    const W = {};
    const L = {};
    const who = (code) => {
      if (code[0] === 'A') return +code.slice(1) - 1;
      return code[0] === 'W' ? W[code.slice(1)] : L[code.slice(1)];
    };

    bracket.slice(0, -1).forEach(([blue, red], i) => {
      const x = who(blue);
      const y = who(red);
      const w = playoff(x, y);
      W[i + 1] = w;
      L[i + 1] = w === x ? y : x;
    });

    const [lower, upper] = bracket[bracket.length - 1].map(who);
    champion = playoff(lower, upper) === upper ? upper : playoff(lower, upper);
  }

  tally.champion += champion === ours;
}

function simulate(setup, nEvents, seed = 2026) {
  const rnd = rng(seed);
  const tally = {
    events: 0,
    rs: 0,
    wins: 0,
    winless: 0,
    rank: 0,
    topSeeds: 0,
    topSeedsWinsOnly: 0,
    inPlayoffs: 0,
    lead: 0,
    champion: 0,
    qual: {},
    playoff: {
      weWorked: { n: 0, won: 0 },
      weFailed: { n: 0, won: 0 },
    },
  };
  for (let e = 0; e < nEvents; e++) runEvent(setup, rnd, tally);
  return tally;
}

// A robot's average score per match, found by playing it a lot. Used to give two builds the same average.
function averagePoints(robot, n = 200000) {
  const rnd = rng(7);
  let total = 0;
  for (let i = 0; i < n; i++) total += playRobot(robot, rnd).points;
  return total / n;
}

function tuneTipsForAverage(baseRobot, target) {
  let lo = 0;
  let hi = 8;
  while (averagePoints({ ...baseRobot, tips: hi }, 60000) < target && hi < 1024) {
    lo = hi;
    hi *= 2;
  }
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2;
    if (averagePoints({ ...baseRobot, tips: mid }, 60000) < target) lo = mid;
    else hi = mid;
  }
  return +((lo + hi) / 2).toFixed(2);
}

// ---------------------------------------------------------------------------------------------------- cli
function parsePositiveInt(raw, name) {
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) {
    throw new Error(`--${name} must be a positive whole number (got "${raw}").`);
  }
  return value;
}

function readOptions() {
  const { values } = parseArgs({
    options: {
      teams: { type: 'string' },
      events: { type: 'string' },
      quals: { type: 'string' },
      help: { type: 'boolean', short: 'h', default: false },
    },
  });

  if (values.help) {
    console.log(
      'Usage: node event-sim.mjs [--teams N] [--quals N] [--events N]\n' +
      '  --teams N   Number of teams, 4 to 64 and divisible by 4 (default: 24)\n' +
      '  --quals N   Qualifiers per team (default: 5 for <=20 teams, 6 otherwise)\n' +
      '  --events N  Pretend events per row (default: 10000)'
    );
    process.exit(0);
  }

  const nTeams = values.teams === undefined ? 24 : parsePositiveInt(values.teams, 'teams');
  if (nTeams < 4 || nTeams > 64 || nTeams % 4 !== 0) {
    throw new Error('Use a number of teams from 4 to 64 that divides by 4, so nobody needs a surrogate match.');
  }
  const nEvents = values.events === undefined ? 10000 : parsePositiveInt(values.events, 'events');
  const nQual = values.quals === undefined ? (nTeams <= 20 ? 5 : 6) : parsePositiveInt(values.quals, 'quals');
  return { nTeams, nEvents, nQual, nAll: alliancesFor(nTeams) };
}

// ------------------------------------------------------------------------------------------------- report
const { nTeams, nEvents, nQual, nAll } = readOptions();
const pc = (x, d = 0) => (100 * x).toFixed(d).padStart(3) + '%';
const f2 = (x) => x.toFixed(2);

function mergeQual(t, pick) {
  const out = { n: 0, won: 0, winRp: 0, swarm: 0, p1: 0, p2: 0 };
  for (const [k, v] of Object.entries(t.qual)) {
    if (!pick(k)) continue;
    for (const f in out) out[f] += v[f];
  }
  return out;
}

const rpLine = (q) =>
  `wins ${pc(q.won / q.n)}  win RP ${f2(q.winRp / q.n)}  SWARM ${pc(q.swarm / q.n)}  ` +
  `POLLINATOR 1 ${pc(q.p1 / q.n)}  POLLINATOR 2 ${pc(q.p2 / q.n)}  ` +
  `total RP ${f2((q.winRp + q.swarm + q.p1 + q.p2) / q.n)}`;

console.log(`${nTeams} teams, ${nQual} qualifiers each, ${nAll} alliances, ${nEvents} pretend events per row.`);

console.log('\n1. THE SAME ROBOT AT DIFFERENT FAILURE RATES');
for (const [label, typicalTips] of FIELDS) {
  console.log('\n' + label);
  console.log(
    `  fails | ranking score | qual wins | winless | avg rank | top ${nAll} by RP | ` +
    `top ${nAll} by wins only | alliance lead | in playoffs | wins event | playoff win% working / failed`
  );
  for (const fail of [0.05, 0.15, 0.3, 0.45]) {
    const t = simulate({ nTeams, nQual, typicalTips, ourRobot: { ...ROBOTS.us, fail } }, nEvents);
    const E = t.events;
    const p = t.playoff;
    console.log(
      `  ${pc(fail)}  |     ${f2(t.rs / E)}      |   ${f2(t.wins / E)}    |  ${pc(t.winless / E, 1)}  |` +
      `   ${(t.rank / E).toFixed(1).padStart(4)}   |    ${pc(t.topSeeds / E)}     |` +
      `       ${pc(t.topSeedsWinsOnly / E)}        |     ${pc(t.lead / E)}      |` +
      `    ${pc(t.inPlayoffs / E)}     |    ${pc(t.champion / E)}    |` +
      `   ${pc(p.weWorked.won / Math.max(1, p.weWorked.n))} / ${pc(p.weFailed.won / Math.max(1, p.weFailed.n))}`
    );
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
const steadyAvg = averagePoints(ROBOTS.steady);
const ambitious = { ...ROBOTS.ambitious, tips: tuneTipsForAverage(ROBOTS.ambitious, steadyAvg) };
console.log(
  `  steady: ${ROBOTS.steady.tips} tips on a normal day, fails ${pc(ROBOTS.steady.fail)}, ` +
  `averages ${steadyAvg.toFixed(0)} points.  ` +
  `ambitious: ${ambitious.tips} tips on a normal day, fails ${pc(ambitious.fail)}, ` +
  `averages ${averagePoints(ambitious).toFixed(0)} points.`
);
const builds = [
  ['steady', ROBOTS.steady],
  ['ambitious', ambitious],
];
for (const [label, typicalTips] of FIELDS) {
  console.log('\n' + label);
  for (const [name, robot] of builds) {
    const t = simulate({ nTeams, nQual, typicalTips, ourRobot: robot }, nEvents);
    const E = t.events;
    console.log(
      `  ${name.padEnd(9)} | ranking score ${f2(t.rs / E)} | qual wins ${f2(t.wins / E)} | ` +
      `avg rank ${(t.rank / E).toFixed(1).padStart(4)} | top ${nAll} by RP ${pc(t.topSeeds / E)} | ` +
      `by wins only ${pc(t.topSeedsWinsOnly / E)} | in playoffs ${pc(t.inPlayoffs / E)} | wins event ${pc(t.champion / E)}`
    );
  }
}

console.log('\n4. A DEEP UNDERDOG OVER TEN QUALIFIERS (always 40 teams; a typical robot tips 6 hives a match, ours tips 3.5)');
console.log('  fails | qual wins of 10 | goes winless');
for (const fail of [0.05, 0.15, 0.3, 0.45]) {
  const t = simulate({ nTeams: 40, nQual: 10, typicalTips: 6, ourRobot: { ...ROBOTS.us, fail } }, nEvents);
  const E = t.events;
  console.log(`  ${pc(fail)}  |      ${f2(t.wins / E)}       |    ${pc(t.winless / E, 1)}`);
}
