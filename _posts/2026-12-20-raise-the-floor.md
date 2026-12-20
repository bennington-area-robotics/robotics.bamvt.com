---
last_modified_at: 2026-12-20T18:26:18Z
layout: default
season: "2026-2027"
nav_section: /blog/
title: "Raise the floor: why we freeze the design two weeks out"
date: 2026-12-20
slug: raise-the-floor
author: Peter Radocchia, Head Coach
description: Three illustrations and a small simulation on starter bots, custom builds, the two-week design freeze, and why a robot that works in every match does better over a whole FTC event.
og_image: https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/2-design-freeze.png
---

# Raise the floor: why we freeze the design two weeks out

*By {{ page.author }}*

Every season our teams argue about the same two questions. Should we build the
starter bot or design our own robot? And when do we stop changing it? This post
lays out how I think about both, with three illustrations and a small simulation
of an FTC event.

The illustrations show the shape of an argument. They are not measurements of
our robots or anyone else's.

## Starter bot or custom build

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/1-starter-vs-custom.png" alt="Line chart of robot functionality over a 24-week season. The starter bot line rises quickly in the first weeks and then flattens. The custom build line rises slowly, crosses the starter bot line around week 14, and ends higher." caption="Illustrative shapes, not measured data." %}

A starter bot is a published design that a team can build from common parts in
the first weeks of the season. It is driving and scoring within weeks. Then it
plateaus, because each upgrade to the starter design adds less than the last.

A custom build spends those same weeks in design, prototypes, and rebuilds, with
little to show on the field. If it comes together, it passes the starter bot
around the middle of the season and ends higher.

The condition matters. The custom build ends higher only if it is finished,
integrated, and tuned in time. The rest of this post is about that condition.

## The design is a ceiling, and the robot has to catch up to it

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/2-design-freeze.png" alt="Two panels showing the six weeks before a meet. Each has a stepped line for the design ceiling, an orange line for the typical match, and a shaded band from worst match to best match. In the left panel the team makes a big redesign ten days before the meet, and on meet day the typical match is far below the ceiling with a very wide band. In the right panel the team freezes the design two weeks out, and on meet day the typical match is close to the ceiling with a narrower band." caption="The same robot in the six weeks before a meet, with and without a design freeze. Illustrative shapes, not measured data." %}

A design sets what the robot could do if every mechanism worked every time. The
robot on the field does less. New mechanisms work only some of the time, and the
code that ties them together has not been tuned. The second illustration shows
that gap, and what two kinds of change do to it.

- **An add-on** raises the ceiling a little and makes the robot slightly worse
  the same day. The new part barely works yet, and installing it disturbs things
  that did work. The best match hardly changes. The worst match gets worse.
- **A big redesign** raises the ceiling a lot and drops the robot to near zero.
  For a few days it is consistently not working, and everyone knows it. The
  deceptive stretch comes a week or so later, in the middle of the recovery,
  when each mechanism works about half the time. One great run in the shop looks
  like proof that the robot is ready. The next run, it does very little.

In the left panel the team keeps building, with a big redesign ten days before
the meet. On meet day the design is better than it has ever been, and the robot
is only half recovered. In the right panel the team stops adding two weeks out
and spends that time tuning, fixing, and practicing.

On meet day both robots have about the same best match. The freeze does not
raise the best match. It raises the typical match, and it raises the worst match
most of all.

We learned this the expensive way. Before the FIRST Championship last spring,
our students redesigned several subsystems to raise the ceiling, and we barely
had the robot ready in time to leave. I wrote about it in the
[Houston retrospective](/blog/houston-2026/), where the first note for next
year's team was a hard deadline two weeks before the competition.

## Same average, different robot

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/3-steady-vs-ambitious.png" alt="Two panels of twelve simulated match scores each. The steady build has a ceiling of 70 and scores between 58 and 70 in eleven matches, with one match at 40. The ambitious build has a ceiling of 100 and scores range from 10 to 91. Both average 63. A dashed line marks 52, the score needed to win. The steady build clears it in 11 of 12 matches and the ambitious build in 9 of 12." caption="Twelve simulated matches for each build. Illustrative, not measured data." %}

Here are two builds with the same average score. The steady build has a lower
ceiling and does nearly all of it in every match. The ambitious build has a
higher ceiling, does all of it in some matches, and does little in others. The
dashed line is the score it takes to win a typical match.

Match by match, the difference is modest. The steady build clears the line in 11
of 12 matches, and the ambitious build in 9 of 12. The difference grows when a
team needs several good matches in a row. The steady build clears the line five
matches running at about three meets in four. The ambitious build does it at
about one meet in five.

This picture has limits, and they are worth stating.

- Against a much stronger opponent it reverses. If the score needed to win is
  above anything the steady build can reach, only the ambitious build has a
  chance.
- Head to head at the same average, the ambitious build wins slightly more
  often. Its normal match is higher, and its average is pulled down by a few
  disasters.
- The same average is the generous case for the ambitious build. As the freeze
  illustration shows, the unreliable robot usually averages lower as well.

## How it plays out over a whole event

FTC matches are two robots against two. In qualification matches the event
software assigns each team's partner, match by match. In the playoffs, a team
plays every match with one partner it chose, or that chose it, in a double
elimination bracket.

To see how reliability moves through that format, the simulation linked at the
end of this post plays thousands of pretend events under this season's BIOBUZZ
rules and follows one team through them. The ranking and playoff rules are real,
taken from the
[Competition Manual](https://ftc-resources.firstinspires.org/ftc/game/cm-html){:target="_blank"}
(sections 10.5.5 and 13). The robots are invented. The numbers below are for a
16-team event, about the size of our
[Southern Vermont Qualifier](/events/southern-vermont-qualifier-2027/), with our
team as the strongest scorer in the field.

### Qualifiers: luck can give back a win, but not a ranking point

Teams are ranked by ranking points, averaged over their five or six
qualification matches. A match is worth up to six. Three are for the win. The
other three are for alliance targets: 16 combined LEAVE and PARK points (the
SWARM RP), four hive tips, and seven hive tips. Those are the thresholds for
this season's qualifiers and regional championships.

| In one qualifier | Alliance wins | SWARM RP | 4 tips | 7 tips | Ranking points |
|---|---|---|---|---|---|
| Our robot worked | 77% | 84% | 84% | 23% | 4.2 |
| Our robot failed | 29% | 34% | 23% | 0% | 1.5 |
| Our robot worked, our partner's failed | 54% | 42% | 64% | 2% | 2.7 |

When our robot fails, the alliance still wins about three matches in ten.
Sometimes the partner carries the match, and sometimes the other alliance has a
worse match than we do. That fits what I have seen. In our INTO THE DEEP season
there were qualifiers where our robot underperformed and the other alliance
underperformed more. The wind was at our backs.

The targets do not work that way. An opponent's bad match does nothing for them,
and nearly half of the ranking points lost to a failure are missed targets. The
SWARM RP is a reliability point outright: one robot can earn at most 13 of the
16 points, so both robots have to move in autonomous and park.

The third row is the part no team controls. A partner's failure costs ranking
points too, and five or six matches are not many to average that out.

### Playoffs: failures compound

Events with 11 to 20 teams form four alliances, and events with 21 to 40 teams
form six. Each alliance lead picks one partner, and both robots play every
match. There are no backup teams. The manual says it plainly: "Teams are
encouraged to consider reliability when selecting partners because all teams on
an ALLIANCE must play in each round of the playoff tournament." Two losses and
an alliance is out.

Here is the same robot at four failure rates.

| Robot fails in | Qualifier wins, of 5 | Reaches the playoffs | Wins the event |
|---|---|---|---|
| 1 match in 20 | 3.7 | 99% | 59% |
| 3 matches in 20 | 3.5 | 96% | 46% |
| 6 matches in 20 | 3.1 | 85% | 28% |
| 9 matches in 20 | 2.8 | 67% | 15% |

Going from the first row to the third costs about half a qualifier win and
halves the chance of winning the event. In a single playoff match, the alliance
won about 72% of the time when our robot worked and about 27% when it failed.

I have been on the lucky side of that 27%. At the INTO THE DEEP Vermont
Championship we were picked for the playoffs by another team. We carried one
match when their robot failed, and they carried one when ours crashed and
rebooted. The failures landed in different matches, and the timing worked out.

At larger events the bracket adds one more effect. With six alliances, the top
two seeds skip the first round. If every playoff match were a coin flip, those
two would each win the event 23% of the time, and the other four 13% each. With
four alliances every seed starts even.

### When the field is stronger than you

At the FIRST Championship we lost all ten qualification matches. In the matches
we could have won, the robot failed. In the matches we could not have won, it
performed.

In the simulation, a deep underdog over ten qualifiers wins about 3.9 matches
with a robot that fails once in 20 matches, and about 3.1 with one that fails
nine times in 20. A stable floor is worth a bit under one win in ten.

The simulation almost never produces a winless event, and that points at
something it leaves out. It treats each failure as a separate roll of the dice.
Real failures cluster. A vision system thrown off by the lighting does not fail
one match in three. It fails every match until someone fixes it, and in Houston
that cost us a full day.

## What the simulation cannot tell you

- Every robot in it is invented. The scoring rates and failure rates are
  guesses, and the results depend on them. If alliances rarely reach four tips,
  the targets matter less and winning matters more.
- It has no defense, no fouls, no strategy, and no drivers who improve through
  the day.
- Failures are independent from match to match, which is kinder than real life.
- It says a reliable robot does better. It does not say how to build one.

## What this means for our teams

None of this is an argument against ambitious designs. The custom build does end
higher. It is an argument about when the ambition has to stop.

- **The design freezes two weeks before an event that matters.** This season
  that is January 9 for the Southern Vermont Qualifier and February 20 for the
  Vermont Championship. After the freeze we tune, fix, and practice.
- **Big redesigns go early,** when there is time to recover from them.
- **The number to watch in practice is the worst run, not the best one.**

## Run it yourself

The simulation is one file with no dependencies:
[event-sim.mjs](/blog/raise-the-floor/event-sim.mjs)
([view on GitHub](https://github.com/bennington-area-robotics/robotics.bamvt.com/blob/main/blog/raise-the-floor/event-sim.mjs){:target="_blank"}).
Install [Node.js](https://nodejs.org/){:target="_blank"}, then run:

```
node event-sim.mjs --teams 16
```

Leave off `--teams 16` for a 24-team event with six alliances. The robots are
defined near the top of the file. Change how many hives a robot tips or how
often it fails, run it again, and see which way the results move. If you think
an assumption is wrong, change it and find out what follows.
