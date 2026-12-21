---
last_modified_at: 2026-12-21T00:49:04Z
layout: default
season: "2026-2027"
nav_section: /blog/
title: "Starter bot or custom build? Reliability and the design ceiling"
date: 2026-12-20 12:00:00 -0500
slug: starter-bot-or-custom-build
author: Peter Radocchia, Head Coach
description: Introducing the build curve, the design ceiling, and why a custom robot only beats a starter bot if you stop changing it early enough to become reliable.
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
two weeks before an event that matters. The illustrations below lay out the
vocabulary I use to think about both trade-offs: the build curve, shifting the
curve left, the design ceiling, and raising the floor (the charts show the
shape of the argument, not measurements of our robots or anyone else's).

## Two build curves

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/1-starter-vs-custom.png" alt="Line chart of robot functionality over a 24-week season. The starter bot line rises quickly in the first weeks and then flattens. The custom build line rises slowly, crosses the starter bot line around week 14, and ends higher." caption="Illustrative shapes, not measured data." %}

The chart above plots robot capability against time over a season; I've been
calling that curve the **build curve**. A starter bot is a published design a
team can put together from common parts at the start of the season. Building
one is fast because the design trade-offs are already baked in: I support
starter bots as a way to speedrun the basic build, give students early hands-on
practice with the build system and control system, and put something real on
the field for drivers and programmers within weeks. It plateaus after that for
two reasons. Once the instructions end, any improvement means thinking for
yourself, revisiting trade-offs already built into the design, and trying ideas
that do not work, while the underlying architecture (drivetrain, cycle path,
sensors) limits what bolt-on upgrades can add. A custom build spends those same
early weeks in CAD, prototypes, and rebuilds with little to show on the
practice field, but if it actually comes together, it passes the starter bot
around mid-season and ends with a much higher **design ceiling** (the peak
theoretical performance of a given design, assuming every mechanism works as
intended).

In practice, a custom build ends higher only when it's finished, integrated,
and tuned in time for competition. Strong FTC programs often bridge the two
curves instead of choosing a single track: they put a starter bot, a simple
v1, or last season's drivetrain on the field early so programmers and drivers
aren't sitting idle while mechanical designs the custom mechanisms. There is
also a judging side to this. Roughly half of FTC advancement runs through
judged awards (how Cookie Clickers advanced to Houston last spring), and a
stock starter bot rarely competes for Design, Innovate, or Inspire against a
custom, iterated build.

### Left-shifted and right-shifted build curves

<figure class="post-figure post-figure--center">
{% include build-curve-shift.html %}
<figcaption>Left-shifted versus right-shifted custom build curves at mid-December. Illustrative shapes, not measured data.</figcaption>
</figure>

The crossover isn't fixed at week 14. Where a custom build curve sits depends
heavily on the region, the event calendar, and the program, and we saw the
difference firsthand over one week this December. On December 13 we went to
WNEU Qualifier 1 in Springfield, Massachusetts (week 13 after kickoff), where
starter bots already couldn't keep up with custom builds. Six days later, on
December 19, we went to the
[Equinox Valley Scrimmage](/events/equinox-valley-scrimmage-2026/) in
Manchester Center, Vermont, where custom builds couldn't keep up with starter
bots. From people who attended the Sleigh the Field Scrimmage at Champlain
Valley Union High School near Burlington on December 12, that field sat in
between: more competitive and shifted further left than Equinox Valley, though
not as far left as Massachusetts.

That comparison isn't strictly apples to apples: WNEU was an official qualifier
(teams enter a December qualifier only when they plan to be match-ready), while
both Vermont events were scrimmages five to six weeks before Vermont's first
qualifier on January 23, where custom-build teams deliberately bring
half-finished prototypes to test. Still, the two effects reinforce each other.
In a deeper FTC region like Massachusetts, experienced programs and an earlier
qualifier calendar both pull the custom build curve left, so custom robots have
pulled ahead by mid-December. In a smaller region like Vermont with qualifiers
starting in late January, the custom build curve sits further to the right, so
starter bots still hold the edge at the same point in the calendar.

### Shifting the build curve left

A lot of my work as head coach is trying to shift our own build curve to the
left, so our custom robots cross over early enough to leave real room for
reliability work before competition. Most of that work happens outside any
single robot design. On the technical side, it means walking into kickoff with
a proven drivetrain, odometry layout, and tested software stack (pathing,
vision, state machines) instead of reinventing them every September, and
locking in a realistic architecture in the first two weeks instead of
disappearing down exotic rabbit holes. On the people side, it means more
hands-on building practice, stronger CAD skills, more meeting time, and a
multi-team structure under one roof that pairs new students with experienced
members early so they get up to speed in their first year. In the shop, it
means keeping the tool room organized so students can see what parts we
actually have, and collecting [program fees](/program-fee/) early enough to
buy parts at the start of the season. Outside the shop, visiting other events
and attending scrimmages early gives teams real deadlines, match experience,
and a direct look at what faster-moving teams are building. Under all of it
sit clear procedures, accountability, and our [code of conduct](/code-of-conduct/).

Adding hours by itself isn't enough, either. Early this season we tried a build
sprint, jumping from two days a week to four (our local version of the "robot
in 30 hours" sprint). It turned into a permanent four-day-a-week schedule
without getting us to a competitive robot. How all of those pieces fit together
is a topic for a follow-up post. Wherever your build curve sits, though, the
same problem shows up as competition day approaches.

## The design is a ceiling, and the robot has to catch up to it

{% include figure.html src="https://assets.bamvt.com/robotics.bamvt.com/blog/raise-the-floor/images/2-design-freeze.png" alt="Two panels showing the six weeks before a meet. Each has a stepped line for the design ceiling, an orange line for the typical match, and a shaded band from worst match to best match. In the left panel the team makes a big redesign ten days before the meet, and on meet day the typical match is far below the ceiling with a very wide band. In the right panel the team freezes the design two weeks out, and on meet day the typical match is close to the ceiling with a narrower band." caption="The same robot in the six weeks before a meet, with and without a design freeze. Illustrative shapes, not measured data." %}

That design ceiling sets what the robot could do in theory if every mechanism
worked every time, which is rarely what happens on the field. New hardware
works only part of the time, and the code tying subsystems together hasn't been
tuned yet. Reliability also compounds across mechanisms: if four subsystems in
a scoring cycle each work 90% of the time, the full cycle works only about
two-thirds of the time. Two kinds of late change open that gap in different
ways. A small add-on raises the ceiling a little and makes the robot slightly
worse the same day: the new part barely works yet, installing it disturbs
things that already worked, the best match hardly moves, and the worst match
drops. A big redesign raises the ceiling a lot and drops the robot to near
zero. For a few days it's consistently broken, and everyone in the shop knows
it. The deceptive stretch comes a week or so later, halfway through the
recovery, when each mechanism works about half the time: one clean run in the
shop looks like proof that the robot is ready, and on the very next run it does
almost nothing.

In the left panel the team keeps building, taking on a big redesign ten days
before the meet, so on meet day the design is better on paper than it's ever
been while the robot is only half recovered. In the right panel the team stops
adding two weeks out and gives programmers and drivers uninterrupted access to
the robot to tune autonomous, automate scoring sequences, harden weak points,
and practice driving. Freezing early doesn't raise the theoretical ceiling on
paper, and in the illustration both robots finish with roughly the same single
best match; in real FTC matches, two weeks of autonomous tuning and driver
stick time often lift your actual best match too. Even more reliably, they lift
your typical match and your worst match most of all, and they leave time to
gather testing data, photograph the finished robot for the Engineering
Portfolio, and rehearse judging instead of walking into the judging room with a
half-wired rebuild.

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
meet in five. Real FTC adds a partner, alliance ranking points, and
double-elimination playoffs (where it takes two losses to go out, not one), and
it also adds alliance selection, where captains look hard for a partner they
can count on not to break in an elimination match.

That picture has real limits. Against a much stronger opponent the advantage
reverses: if the score needed to win sits above anything the steady build can
reach, only the ambitious build has a shot. Even head to head at the same
average, the ambitious build wins slightly more often in a single match,
because its normal match is higher and its average is pulled down by a handful
of disasters. On the other hand, giving both builds the same average is already
generous to the ambitious robot; as the freeze illustration shows, an
unfinished late redesign usually averages lower too.

## What this means for our teams

Ambitious designs are worth pursuing (a good custom build really does end
higher), but the ambition has to stop early enough for the robot to catch up to
the drawing. Here is how we're running it this season:

- **Freeze features and architecture two weeks before an event that matters:**
  **January 9** for the Southern Vermont Qualifier and **February 20** for the
  Vermont Championship (with the Norwich Qualifier on February 13 as a fallback
  if either team still needs to qualify). After the freeze, no new capabilities
  or subsystem swaps; the robot belongs to reliability fixes (stiffer brackets,
  funnels and guides, fasteners, wire strain relief), autonomous and software
  tuning, driver practice, and portfolio and judging prep. For Southern Vermont
  specifically, winter break cuts into the weeks ahead, and the main goal at
  our first qualifier is passing inspection and advancing cleanly (not getting
  disqualified or knocked out by an unfinished robot). A team may reasonably
  decide to trade one week of freeze time for one more week of build time
  (freezing **January 16** instead of January 9), as long as that trade is made
  deliberately up front rather than slipping into last-minute scope creep;
  Vermont Championship still holds the full two-week freeze on February 20.
- Big redesigns go early, while there's still time to recover from them, and
  coaches will work with each team to cut scope before a late rebuild puts the
  event at risk. With winter break sitting between now and January 9, the
  window for big redesigns before Southern Vermont is already closed; major
  changes wait for the four-week window between Southern Vermont and the
  Championship freeze.
- Coaches hold the freeze line and protect those final two weeks for
  reliability fixes, programming, driver practice, and judging prep, rather
  than letting last-minute features crowd them out.
- In practice, we watch the worst run, not the best one. One clean bench cycle
  only shows what the design can do on a good day; five straight clean
  full-match or full-autonomous runs, including on a partially drained battery
  rather than fresh off the charger, show whether it is actually ready.

If you want to see how reliability plays out across a full BIOBUZZ tournament
(qualifiers, alliance ranking points, and double-elimination playoffs) and run
the numbers yourself, see the supporting simulation post:
[What reliability is worth at an FTC event](/blog/what-reliability-is-worth/).
