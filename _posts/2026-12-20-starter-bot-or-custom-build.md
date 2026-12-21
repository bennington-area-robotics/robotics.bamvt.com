---
last_modified_at: 2026-12-21T00:20:05Z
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
team can put together from common parts at the start of the season. It's
driving and scoring within weeks, which gives drivers and programmers something
real to work with right away, and then it plateaus as each upgrade to the
starter frame adds less than the last. A custom build spends those same early
weeks in CAD, prototypes, and rebuilds with little to show on the practice
field, but if it actually comes together, it passes the starter bot around
mid-season and ends with a much higher **design ceiling** (the peak theoretical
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
bots. From people who attended the Sleigh the Field Scrimmage at Champlain
Valley Union High School near Burlington on December 12, that field sat in
between: more competitive and shifted further left than Equinox Valley, though
not as far left as Massachusetts.

It's a spectrum, not a binary. In a deeper, more competitive FTC region like
Massachusetts, the custom build curve sits further to the left: experienced
teams move through CAD, fabrication, and integration early enough that custom
robots have pulled ahead by mid-December. In a smaller area like southern
Vermont, the custom build curve sits further to the right, so starter bots
still hold the edge at the same point in the calendar.

### Shifting the build curve left

A lot of my work as head coach is trying to shift our own build curve to the
left, so our custom robots cross over early enough to leave real room for
reliability work before competition. That effort is multi-dimensional, and
most of it happens outside any single robot design:

- **Skills, onboarding, and time:** more hands-on building practice, stronger
  CAD skills, more meeting time, and a multi-team structure under one roof
  that identifies new students early, pairs them with experienced members, and
  ramps them up within their first year.
- **Shop and parts:** organizing the tool room so we can find what we have and
  students can discover what's available to build with, and collecting
  [program fees](/program-fee/) early so we can fund early-season purchases
  and have parts on hand.
- **Procedures and culture:** clear procedures and policies that remove
  friction and increase accountability, backed by a healthy team culture and
  our [code of conduct](/code-of-conduct/).
- **Events and scrimmages:** visiting other events and attending scrimmages
  early in the season gives teams real deadlines, match experience, and a
  direct look at what faster-moving teams are building.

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
tuned yet. Two kinds of late change open that gap in different ways. A small
add-on raises the ceiling a little and makes the robot slightly worse the same
day: the new part barely works yet, installing it disturbs things that already
worked, the best match hardly moves, and the worst match drops. A big redesign
raises the ceiling a lot and drops the robot to near zero. For a few days it's
consistently broken, and everyone in the shop knows it. The deceptive stretch
comes a week or so later, halfway through the recovery, when each mechanism
works about half the time: one clean run in the shop looks like proof that the
robot is ready, and on the very next run it does almost nothing.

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

If you want to see how reliability plays out across a full BIOBUZZ tournament
(qualifiers, alliance ranking points, and double-elimination playoffs) and run
the numbers yourself, see the supporting simulation post:
[What reliability is worth at an FTC event](/blog/what-reliability-is-worth/).
