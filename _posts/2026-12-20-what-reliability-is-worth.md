---
last_modified_at: 2026-12-21T00:40:50Z
layout: default
season: "2026-2027"
nav_section: /blog/
title: "What reliability is worth at an FTC event"
date: 2026-12-20 11:00:00 -0500
slug: what-reliability-is-worth
author: Peter Radocchia, Head Coach
description: A runnable BIOBUZZ event simulation testing how robot failure rates play out through FTC qualification ranking points, alliance selection, and double-elimination playoffs.
og_image: https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/3-steady-vs-ambitious.png
og_image_alt: "Same average score: twelve simulated matches comparing a steady build and an ambitious build."
---

# What reliability is worth at an FTC event

A BIOBUZZ event simulation
{: .post-subtitle}

*By {{ page.author }}*

This is the supporting simulation for
[Starter bot or custom build?](/blog/starter-bot-or-custom-build/), which lays
out the build curve, the design ceiling, and why we freeze robot designs two
weeks before a major event. Here I test how reliability actually moves through
an FTC tournament format. In a 16-team event, going from a robot that fails
once in 20 matches to one that fails six times in 20 costs a bit over half a
qualifier win and roughly cuts your odds of winning the event in half, with
missed alliance ranking points doing nearly as much damage as lost matches.

FTC matches are two robots against two. In qualifiers the event software pairs
you with a different partner each match, and in playoffs you stay with one
partner you chose (or who chose you) through a double-elimination bracket. The
script linked at the end of this post plays thousands of pretend events under
this season's BIOBUZZ rules and tracks one team through them. The ranking and
playoff rules are real, taken from the
[Competition Manual](https://ftc-resources.firstinspires.org/ftc/game/cm-html){:target="_blank"}
(sections 10.5.5 and 13), while every robot in it is invented. The tables below
are for a 16-team event, about the size of our
[Southern Vermont Qualifier](/events/southern-vermont-qualifier-2027/), with
our team near the top of the field.

## In qualifiers, luck can give back a win, not a ranking point

Teams are ranked by ranking points, averaged over their five or six
qualification matches. Each match is worth up to six: three for the win, plus
one each for three alliance targets (16 combined LEAVE and PARK points for the
SWARM RP, four hive tips, and seven hive tips, the thresholds for this season's
qualifiers and regional championships).

| In one qualifier | Alliance wins | SWARM RP | 4 tips | 7 tips | Ranking points |
|---|---|---|---|---|---|
| Our robot worked | 77% | 83% | 84% | 23% | 4.2 |
| Our robot failed | 29% | 34% | 23% | 1% | 1.5 |
| Our robot worked, our partner's failed | 54% | 42% | 64% | 2% | 2.7 |

When our robot fails, the alliance still wins about three matches in ten:
sometimes our partner carries the match, and sometimes the other alliance has
an even worse two and a half minutes than we do. That matches what I've seen.
In our INTO THE DEEP season there were qualifiers where our robot
underperformed and the other alliance underperformed more, and we came away
with the win anyway.

The alliance targets don't work that way. An opponent's bad match does nothing
to help you hit four tips or 16 parking points, and nearly half of the ranking
points lost to a failure come from missed targets rather than lost matches.
The SWARM RP is practically a reliability check on its own: one robot can earn
at most 13 of the 16 points (3 for leaving, 5 for auto park, and 5 for teleop
park), so both robots have to contribute. The third row is the piece nobody
controls: a partner's failure costs ranking points too, and five or six matches
aren't many to average that out.

## In playoffs, failures compound

Events with 11 to 20 teams form four alliances, and events with 21 to 40 teams
form six. Each alliance lead picks one partner, both robots play every match,
and there are no backup teams. The manual states it plainly: "Teams are
encouraged to consider reliability when selecting partners because all teams on
an ALLIANCE must play in each round of the playoff tournament." Two losses and
you're out.

Here is the same robot at four failure rates.

| Robot fails in | Qualifier wins, of 5 | Reaches the playoffs | Wins the event |
|---|---|---|---|
| 1 match in 20 | 3.7 | 99% | 58% |
| 3 matches in 20 | 3.5 | 96% | 46% |
| 6 matches in 20 | 3.1 | 85% | 28% |
| 9 matches in 20 | 2.8 | 67% | 14% |

Going from the first row to the third costs a bit over half a qualifier win and
roughly halves our chance of winning the event. At the 3-in-20 failure rate,
the alliance won about 72% of its playoff matches when our robot worked and
about 26% when it failed. I've been on the lucky side of that 26%: at the INTO
THE DEEP Vermont Championship we were picked for the playoffs by another team,
we carried a match when their robot failed, and they carried one when ours
crashed and rebooted. The failures landed in different matches, and the timing
worked out.

A fair objection to the table above is that holding normal-day scoring constant
penalizes the less reliable robot twice, since its average score drops too. The
simulation also tests the steady-vs-ambitious matchup at the exact same average
score (93 points per match: a steady build failing 3% of the time against an
ambitious build tipping roughly one extra hive on a good day and failing 30% of
the time). Near the top of a 16-team field, the steady build still comes out
ahead: higher ranking score (3.88 vs 3.65), more playoff appearances (99% vs
91%), and more event wins (50% vs 41%). In stronger fields, event wins even
out (12% each in a strong field, 3% each as an underdog), while the steady
build still finishes higher in the qualification rankings.

At larger events (21 to 40 teams), seeding matters more. With six alliances,
the top two seeds skip the first round; if every playoff match were a coin
flip, those two would each win the event 23% of the time and the other four 13%
each. With four alliances every seed starts even.

## When the field is stronger than you

At the FIRST Championship we lost all ten qualification matches. In the matches
we had a realistic shot at winning, the robot failed; in the matches we
couldn't win anyway, it ran fine.

In the simulation, a deep underdog over ten qualifiers wins about 3.9 matches
with a robot that fails once in 20 matches and about 3.1 with one that fails
nine times in 20, so a stable floor is worth a bit under one win in ten. The
simulation almost never produces a winless event (under 3% even at a 45%
failure rate), which points straight at something the model leaves out: it
treats each failure as an independent roll of the dice. Real failures cluster.
A vision system thrown off by venue lighting doesn't fail one match in three;
it fails every match until someone diagnoses and fixes it, and in Houston that
cost us a full day.

## What the simulation leaves out

Every robot in the script is invented: the scoring rates and failure rates are
guesses, and the numbers move with them (if alliances rarely reach four hive
tips, the target RPs matter less and winning matches matters more). The model
also leaves out defense, fouls, match strategy, alliance declines, and drivers
who get sharper over the course of a day, and it treats failures as independent
from match to match, which is kinder than real life.

## Run it yourself

The simulation is a single file with no dependencies:
[event-sim.mjs](/blog/what-reliability-is-worth/event-sim.mjs)
([view on GitHub](https://github.com/bennington-area-robotics/robotics.bamvt.com/blob/main/blog/what-reliability-is-worth/event-sim.mjs){:target="_blank"}).
Install [Node.js](https://nodejs.org/){:target="_blank"}, then run:

```
node event-sim.mjs --teams 16
```

Leave off `--teams 16` for a 24-team event with six alliances (it takes about
20 to 30 seconds at the default 10,000 events per row; pass `--events 3000` for
a faster rough run, or `--help` for options). The robots are defined near the
top of the file. Change how many hives a robot tips or how often it fails, run
it again, and see which way the results move.
