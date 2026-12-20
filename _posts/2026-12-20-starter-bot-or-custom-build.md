---
last_modified_at: 2026-12-20T23:31:40Z
layout: default
season: "2026-2027"
nav_section: /blog/
title: "Starter bot or custom build? Reliability and the design ceiling"
date: 2026-12-20
slug: starter-bot-or-custom-build
author: Peter Radocchia, Head Coach
description: Why a custom robot only beats a starter bot if you stop changing it early enough to become reliable, with build-curve illustrations and a BIOBUZZ event simulation.
og_image: https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/2-design-freeze.png
og_image_alt: "Freeze the design two weeks out so the robot can catch up to it: comparison of a robot with late redesigns versus a two-week design freeze."
---

# Starter bot or custom build?

Reliability and the design ceiling
{: .post-subtitle}

*By {{ page.author }}* · [Slide deck](/blog/starter-bot-or-custom-build/slides.html)

Every season our teams argue about the same two questions: should we build the
starter bot or design our own robot, and when do we stop changing it? My short
answer is that a custom build does end higher, provided we stop adding to it
early enough for the robot to become reliable. That's why we freeze the design
two weeks before an event that matters. The illustrations and the event
simulation below lay out how I think about both trade-offs (the illustrations
show the shape of the argument, not measurements of our robots or anyone
else's).

## Two build curves

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/1-starter-vs-custom.png" alt="Line chart of robot functionality over a 24-week season. The starter bot line rises quickly in the first weeks and then flattens. The custom build line rises slowly, crosses the starter bot line around week 14, and ends higher." caption="Illustrative shapes, not measured data." %}

The chart above plots robot capability against time over a season; I've been
calling that curve the **build curve**. A starter bot is a published design a
team can put together from common parts at the start of the season. It's
driving and scoring within weeks, which gives drivers and programmers something
real to work with right away, and then it plateaus as each upgrade to the
starter frame adds less than the last. A custom build spends those same early
weeks in CAD, prototypes, and rebuilds with little to show on the practice
field, but if it actually comes together, it passes the starter bot around
mid-season and ends with a much higher design ceiling (the peak theoretical
performance of a given design, assuming every mechanism works as intended).

That "if" does all the work. A custom build ends higher only when it's
finished, integrated, and tuned in time for competition.

### Left-shifted and right-shifted build curves

<figure class="post-figure post-figure--center">
{% include build-curve-shift.html %}
<figcaption>Left-shifted versus right-shifted custom build curves at mid-December. Illustrative shapes, not measured data.</figcaption>
</figure>

The crossover isn't fixed at week 14. Where a custom build curve sits depends
heavily on the region and the program, and we saw the difference firsthand over
one week this December. On December 13 we went to WNEU Qualifier 1 in
Springfield, Massachusetts (week 13 after kickoff), where starter bots already
couldn't keep up with custom builds. Six days later, on December 19, we went to
the [Equinox Valley Scrimmage](/events/equinox-valley-scrimmage-2026/) in
Manchester Center, Vermont, where custom builds couldn't keep up with starter
bots.

In a deeper, more competitive FTC region like Massachusetts, the custom build
curve is shifted to the left: experienced teams move through CAD, fabrication,
and integration early enough that custom robots have pulled ahead by
mid-December. In a smaller region like Vermont, the custom build curve is
shifted to the right, so starter bots still hold the edge at the same point in
the calendar.

A lot of my work as head coach is trying to shift our own build curve to the
left, so our custom robots cross over early enough to leave real room for
reliability work before competition. That effort is multi-dimensional: more
hands-on building practice, stronger CAD skills, more meeting time, better
collaboration between senior and junior members, an organized tool room so
students can find what we have and discover what's available to build with,
collecting [program fees](/program-fee/) early so we can fund early-season
parts, clear procedures and policies that remove friction and raise
accountability, and a healthy team culture backed by our
[code of conduct](/code-of-conduct/). How all of those pieces fit together is
a topic for a follow-up post; the rest of this one is about what happens as
competition day approaches, wherever your build curve sits.

## The design is a ceiling, and the robot has to catch up to it

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/2-design-freeze.png" alt="Two panels showing the six weeks before a meet. Each has a stepped line for the design ceiling, an orange line for the typical match, and a shaded band from worst match to best match. In the left panel the team makes a big redesign ten days before the meet, and on meet day the typical match is far below the ceiling with a very wide band. In the right panel the team freezes the design two weeks out, and on meet day the typical match is close to the ceiling with a narrower band." caption="The same robot in the six weeks before a meet, with and without a design freeze. Illustrative shapes, not measured data." %}

That design ceiling sets what the robot could do in theory if every mechanism
worked every time, which is rarely what happens on the field. New hardware works only part of the
time, and the code tying subsystems together hasn't been tuned yet. Two kinds
of late change open that gap in different ways. A small add-on raises the
ceiling a little and makes the robot slightly worse the same day: the new part
barely works yet, installing it disturbs things that already worked, the best
match hardly moves, and the worst match drops. A big redesign raises the
ceiling a lot and drops the robot to near zero. For a few days it's
consistently broken, and everyone in the shop knows it. The deceptive stretch
comes a week or so later, halfway through the recovery, when each mechanism
works about half the time: one clean run in the shop looks like proof that
the robot is ready, and on the very next run it does almost nothing.

In the left panel the team keeps building, taking on a big redesign ten days
before the meet, so on meet day the design is better on paper than it's ever
been while the robot is only half recovered. In the right panel the team stops
adding two weeks out and spends those two weeks tuning, fixing, and practicing.
By meet day both robots have roughly the same best match, because freezing
early doesn't raise your peak; what it raises is your typical match, and your
worst match most of all.

We learned this the expensive way last spring. Leading up to the FIRST
Championship, our students redesigned several subsystems to raise the robot's
ceiling, and as head coach I didn't put up strong enough guardrails to stop the
scope from growing. We barely had the robot working in time to leave for
Houston. I wrote about it in the
[Houston retrospective](/blog/houston-2026/), where the first note for this
year's teams was a hard deadline two weeks before competition.

## Same average, different robot

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/3-steady-vs-ambitious.png" alt="Two panels of twelve simulated match scores each. The steady build has a ceiling of 70 and scores between 58 and 70 in eleven matches, with one match at 40. The ambitious build has a ceiling of 100 and scores range from 10 to 91. Both average 63. A dashed line marks 52, the score needed to win. The steady build clears it in 11 of 12 matches and the ambitious build in 9 of 12." caption="Twelve simulated matches for each build. Illustrative, not measured data." %}

Here are two builds with the exact same average score (63 points). The steady
build has a lower ceiling and delivers nearly all of it in every match, while
the ambitious build has a higher ceiling, hits big numbers in some matches, and
falls apart in others. The dashed line marks 52, the score it takes to win a
typical match.

In the twelve matches shown above, the gap looks modest: the steady build
clears the line in 11 of 12 matches and the ambitious build in 9 of 12. It
widens quickly once a team needs several good matches in a row. Across many
five-match stretches (using each build's underlying hit rate, not just this
twelve-match draw), the steady build clears the bar five matches running at
about three meets in four, while the ambitious build manages it at about one
meet in five.

That picture has real limits, and it's worth being clear about them. Against a
much stronger opponent the advantage reverses: if the score needed to win sits
above anything the steady build can reach, only the ambitious build has a shot.
Even head to head at the same average, the ambitious build wins slightly more
often in a single match, because its normal match is higher and its average is
pulled down by a handful of disasters. On the other hand, giving both builds the
same average is already generous to the ambitious robot; as the freeze
illustration shows, an unfinished late redesign usually averages lower too.

## How it plays out over a whole event

FTC matches are two robots against two. In qualifiers the event software pairs
you with a different partner each match, and in playoffs you stay with one
partner you chose (or who chose you) through a double elimination bracket.

To see how reliability moves through that format, the simulation linked at the
end of this post plays thousands of pretend events under this season's BIOBUZZ
rules and tracks one team through them. The ranking and playoff rules are real,
taken from the
[Competition Manual](https://ftc-resources.firstinspires.org/ftc/game/cm-html){:target="_blank"}
(sections 10.5.5 and 13), while every robot in it is invented. The tables below
are for a 16-team event, about the size of our
[Southern Vermont Qualifier](/events/southern-vermont-qualifier-2027/), with
our team near the top of the field.

### In qualifiers, luck can give back a win, not a ranking point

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
park), so both robots have to contribute (neither can earn it alone). The
third row is the piece nobody controls: a partner's failure costs ranking
points too, and five or six matches aren't many to average that out.

### In playoffs, failures compound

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
the time). Near the top of a 16-team field, the steady build still comes out ahead: higher
ranking score (3.88 vs 3.65), more playoff appearances (99% vs 91%), and more
event wins (50% vs 41%). In stronger fields, event wins even out (12% each in a
strong field, 3% each as an underdog), while the steady build still finishes
higher in the qualification rankings.

At larger events the bracket adds one more twist. With six alliances, the top
two seeds skip the first round; if every playoff match were a coin flip, those
two would each win the event 23% of the time and the other four 13% each. With
four alliances every seed starts even.

### When the field is stronger than you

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
from match to match, which is kinder than real life. Most of all, a simulation
can show why a reliable robot does better, but it can't tell you how to build
one.

## What this means for our teams

None of this is an argument against ambitious designs (a good custom build
really does end higher). It's an argument about when the ambition has to stop so
the robot can catch up to the drawing. Here is how we're running it this
season:

- **The design freezes two weeks before an event that matters:** January 9 for
  the Southern Vermont Qualifier and February 20 for the Vermont Championship.
  After the freeze we tune, fix what breaks, and practice driving.
- **Big redesigns go early,** while there's still time to recover from them,
  and coaches will work with each team to cut scope before a late rebuild puts
  the event at risk.
- **Coaches hold the freeze line** and protect those final two weeks for
  reliability work and driver practice, rather than letting last-minute
  features crowd them out.
- **In practice, we watch the worst run, not the best one.** One clean run in
  the shop only shows the ceiling; five straight clean runs show the floor.

## Run it yourself

The simulation is a single file with no dependencies:
[event-sim.mjs](/blog/starter-bot-or-custom-build/event-sim.mjs)
([view on GitHub](https://github.com/bennington-area-robotics/robotics.bamvt.com/blob/main/blog/starter-bot-or-custom-build/event-sim.mjs){:target="_blank"}).
Install [Node.js](https://nodejs.org/){:target="_blank"}, then run:

```
node event-sim.mjs --teams 16
```

Leave off `--teams 16` for a 24-team event with six alliances (it takes about
20 to 30 seconds at the default 10,000 events per row; pass `--events 3000` for
a faster rough run, or `--help` for options). The robots are defined near the
top of the file. Change how many hives a robot tips or how often it fails, run
it again, and see which way the results move. If you think an assumption is
wrong, change it and find out what follows.
