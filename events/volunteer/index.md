---
last_modified_at: 2026-12-16T02:05:08Z
layout: default
nav_section: /events/
title: How to Register to Volunteer at an FTC Event
description: How to sign up to volunteer at a FIRST Tech Challenge event, such as a qualifier or scrimmage, through the FIRST Dashboard, including role preferences, Youth Protection Training, and role training.
---

<style>
  .vol-paths,
  main > ol.vol-steps,
  .vol-help,
  .vol-faq {
    max-width: 52rem;
  }
  .vol-paths {
    display: grid;
    gap: 0.75rem;
    margin: 1.25rem 0 1.75rem;
  }
  @media (min-width: 44rem) {
    .vol-paths { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  .vol-path {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    padding: 0.9rem 1rem;
    background: white;
    border: 1px solid var(--border);
    border-top: 3px solid var(--primary);
    border-radius: 6px;
    text-decoration: none;
    color: var(--text);
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .vol-path:hover {
    border-color: var(--sidebar);
    box-shadow: 0 2px 8px rgba(64, 92, 133, 0.12);
    color: var(--text);
  }
  .vol-path-title {
    font-weight: 700;
    color: var(--heading);
    line-height: 1.25;
  }
  .vol-path-meta {
    font-size: 0.88rem;
    color: var(--muted);
    line-height: 1.4;
  }

  .vol-phase {
    margin: 1.5rem 0 0.65rem;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .vol-steps {
    list-style: none;
    margin: 0 0 1.25rem;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .vol-step {
    display: grid;
    grid-template-columns: 2.1rem minmax(0, 1fr);
    gap: 0.85rem;
    align-items: start;
    padding: 0.95rem 1.1rem;
    background: white;
    border: 1px solid var(--border);
    border-radius: 6px;
    margin: 0;
  }
  .vol-step-num {
    width: 2.1rem;
    height: 2.1rem;
    border-radius: 50%;
    background: #e9eff7;
    color: var(--heading);
    font-weight: 700;
    font-size: 0.95rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 0.05rem;
  }
  .vol-step-body { min-width: 0; }
  .vol-step-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.35rem 0.6rem;
    margin: 0 0 0.3rem;
  }
  .vol-step-title {
    font-weight: 700;
    color: var(--heading);
    font-size: 1.02rem;
    line-height: 1.3;
  }
  .vol-tag {
    display: inline-block;
    padding: 0.1rem 0.5rem;
    border-radius: 999px;
    background: #eef3f9;
    color: var(--sidebar);
    font-size: 0.76rem;
    font-weight: 600;
    line-height: 1.4;
  }
  .vol-step-body p {
    margin: 0;
    line-height: 1.5;
  }
  .vol-step-body p + p,
  .vol-step-body ul {
    margin-top: 0.45rem;
  }
  .vol-step-body ul {
    margin-bottom: 0;
    padding-left: 1.2rem;
  }
  .vol-step-body li {
    margin: 0.25rem 0;
    line-height: 1.5;
  }
  .vol-note {
    font-size: 0.9rem;
    color: var(--muted);
  }
  .vol-trail {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.3rem 0.4rem;
    margin: 0.35rem 0 0.4rem;
    font-size: 0.92rem;
  }
  .vol-ui {
    display: inline-block;
    padding: 0.05rem 0.4rem;
    background: #f2f5f9;
    border: 1px solid #d7e0ec;
    border-radius: 4px;
    font-weight: 600;
    color: var(--text);
    white-space: nowrap;
  }
  .vol-arrow {
    color: var(--muted);
    font-weight: 600;
  }

  .vol-help {
    margin: 1.25rem 0 1.75rem;
    padding: 0.9rem 1.15rem;
    background: #eef3f9;
    border-left: 4px solid var(--primary);
    border-radius: 0 6px 6px 0;
  }
  .vol-help p { margin: 0; max-width: none; }

  .vol-faq {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0.75rem 0 1.5rem;
  }
  .vol-faq details {
    background: white;
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.75rem 1rem;
  }
  .vol-faq summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--heading);
    list-style: none;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    border-radius: 3px;
    outline-offset: 4px;
  }
  .vol-faq summary::-webkit-details-marker { display: none; }
  .vol-faq summary::after {
    content: "+";
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--primary);
    flex-shrink: 0;
    line-height: 1;
  }
  .vol-faq details[open] summary::after { content: "−"; }
  .vol-faq details p {
    margin: 0.6rem 0 0;
    line-height: 1.55;
  }
</style>

# How to Register to Volunteer at an FTC Event

FIRST Tech Challenge events run on volunteers: referees, judges, robot inspectors, field crew, queuers, and more. No robotics experience is needed for most roles, and FIRST provides training for the roles that require it.

Every FTC event, from a scrimmage to a qualifier, uses the same registration process through FIRST's online Dashboard. Pick the path that fits you:

<nav class="vol-paths" aria-label="Volunteer registration paths">
  <a class="vol-path" href="#steps">
    <span class="vol-path-title">First-time adult (18+)</span>
    <span class="vol-path-meta">5 steps. Allow a few days ahead for Youth Protection and background screening.</span>
  </a>
  <a class="vol-path" href="#step-apply">
    <span class="vol-path-title">Returning adult</span>
    <span class="vol-path-meta">Already have an account and clearance? Start at Step 2 (~2 minutes).</span>
  </a>
  <a class="vol-path" href="#students">
    <span class="vol-path-title">Student (ages 13–17)</span>
    <span class="vol-path-meta">A parent or guardian sets up the youth account first, then the student applies.</span>
  </a>
</nav>

## Steps for Adults {#steps}

<p class="vol-phase">Do now (about 10 minutes)</p>

<ol class="vol-steps">
  <li class="vol-step" id="step-account">
    <span class="vol-step-num" aria-hidden="true">1</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Sign in or create a FIRST account</span>
      </div>
      <p>Sign in to the <a href="https://my.firstinspires.org/Dashboard/" target="_blank">FIRST Dashboard</a>, or <a href="https://my.firstinspires.org/AccountManager/Account/Register" target="_blank">register for a new FIRST account</a>.</p>
      <p class="vol-note">If you have volunteered or coached before, use your existing account.</p>
    </div>
  </li>

  <li class="vol-step" id="step-apply">
    <span class="vol-step-num" aria-hidden="true">2</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Find the event and apply</span>
      </div>
      <div class="vol-trail">
        <span class="vol-ui">Dashboard</span>
        <span class="vol-arrow" aria-hidden="true">›</span>
        <span class="vol-ui">Register to Volunteer</span>
        <span class="vol-arrow" aria-hidden="true">›</span>
        <span>filter by <span class="vol-ui">FIRST Tech Challenge</span> and location</span>
        <span class="vol-arrow" aria-hidden="true">›</span>
        <span class="vol-ui">Volunteer</span>
      </div>
      <p class="vol-note">Our upcoming events and dates are on the <a href="/events/">Events</a> page.</p>
    </div>
  </li>

  <li class="vol-step" id="step-roles">
    <span class="vol-step-num" aria-hidden="true">3</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Pick up to five roles and submit</span>
      </div>
      <p>Accept the season's consent and release if prompted, choose up to five preferred roles, add a team affiliation if you have one, and submit.</p>
      <p class="vol-note">Not sure which roles fit? Browse <a href="https://www.firstinspires.org/community/volunteers/roles" target="_blank">FIRST volunteer role descriptions</a>.</p>
    </div>
  </li>

  <li class="vol-step" id="step-ypp">
    <span class="vol-step-num" aria-hidden="true">4</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Start Youth Protection and background screening</span>
        <span class="vol-tag">Required for 18+</span>
      </div>
      <p>On the Dashboard, accept the Youth Protection Policy, complete Youth Protection Training, and (in the U.S. and Canada) submit a background screening.</p>
      <p class="vol-note">The volunteer coordinator can't finalize your role until this clears, so start right after you apply.</p>
    </div>
  </li>
</ol>

<p class="vol-phase">After you're assigned a role</p>

<ol class="vol-steps">
  <li class="vol-step" id="step-training">
    <span class="vol-step-num" aria-hidden="true">5</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Complete role training, if required</span>
      </div>
      <p>The event's volunteer coordinator assigns roles based on your preferences and event needs, then emails you. Any required online training appears in <strong>FIRST Training</strong> on your Dashboard.</p>
      <p class="vol-note">Finish it before the event (a week ahead if you can).</p>
    </div>
  </li>
</ol>

<div class="vol-help">
  <p><strong>Stuck or don't see the event listed?</strong> <a href="mailto:events@bamvt.com?subject=Volunteer%20registration">Email events@bamvt.com</a> with the event name and we'll check on it or help with any step.</p>
</div>

## Students Ages 13–17 {#students}

Event volunteers must be at least 13. A parent or guardian sets up the youth account first:

<ol class="vol-steps">
  <li class="vol-step">
    <span class="vol-step-num" aria-hidden="true">1</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Set up the youth account</span>
        <span class="vol-tag">Parent or guardian</span>
      </div>
      <ul>
        <li><strong>Already on a team:</strong> skip this step. The student already has a youth account under a parent or guardian's account and can sign in with the student's own email address used for team registration.</li>
        <li><strong>Not on a team:</strong> sign in to your parent FIRST account and go to <span class="vol-ui">My Roles</span> <span class="vol-arrow" aria-hidden="true">›</span> <span class="vol-ui">Parent/Guardian</span> <span class="vol-arrow" aria-hidden="true">›</span> <span class="vol-ui">Add Youth</span>. Enter the student's details (each student needs a unique email address) and complete the season's consent and release. At <span class="vol-ui">Apply to Team</span>, choose <span class="vol-ui">I'll do this later</span>.</li>
      </ul>
    </div>
  </li>

  <li class="vol-step">
    <span class="vol-step-num" aria-hidden="true">2</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Set a password on first sign-in</span>
        <span class="vol-tag">Student</span>
      </div>
      <p>Go to the <a href="https://my.firstinspires.org/Dashboard/" target="_blank">FIRST Dashboard</a> and select <span class="vol-ui">Forgot Password</span> using the student's email address to create a password for the youth account.</p>
    </div>
  </li>

  <li class="vol-step">
    <span class="vol-step-num" aria-hidden="true">3</span>
    <div class="vol-step-body">
      <div class="vol-step-head">
        <span class="vol-step-title">Apply for the event and pick roles</span>
        <span class="vol-tag">Student</span>
      </div>
      <div class="vol-trail">
        <span class="vol-ui">Register to Volunteer</span>
        <span class="vol-arrow" aria-hidden="true">›</span>
        <span>filter by <span class="vol-ui">FIRST Tech Challenge</span> and location</span>
        <span class="vol-arrow" aria-hidden="true">›</span>
        <span class="vol-ui">Volunteer</span>
      </div>
      <p class="vol-note">Choose up to five roles and submit. FIRST recommends minimum ages for each role, so ask the volunteer coordinator which roles fit.</p>
    </div>
  </li>
</ol>

## Common Questions

<div class="vol-faq">
  <details>
    <summary>Already cleared from an earlier event?</summary>
    <p>Youth Protection clearance and background screening stay with your FIRST account across events (the Dashboard shows when either needs renewing). Registering for another event usually takes only Steps 2, 3, and 5.</p>
  </details>

  <details>
    <summary>Why isn't the event listed under Register to Volunteer?</summary>
    <p>An event appears only after its volunteer coordinator sets it up, which for a small event such as a scrimmage can be close to the event date. <a href="mailto:events@bamvt.com?subject=Volunteer%20registration">Email events@bamvt.com</a> with the event name and we'll check on it.</p>
  </details>

  <details>
    <summary>Registering a team, or volunteering as a coach or mentor?</summary>
    <p>Volunteer registration is separate from team registration. Teams enter events through FIRST's regional partner, which in Vermont is <a href="https://www.firstinvermont.org/" target="_blank">FIRST in Vermont</a>; follow the partner's or the event's registration instructions rather than the volunteer steps above. Coaches and mentors who want to volunteer at an event their team attends apply through <strong>Register to Volunteer</strong> like anyone else, listing their team as their affiliation.</p>
  </details>
</div>

## More Information

- [FIRST event volunteer checklist](https://www.firstinspires.org/resources/library/event-volunteer-checklist){:target="_blank"}
- [FIRST volunteer role descriptions](https://www.firstinspires.org/community/volunteers/roles){:target="_blank"}
- [FTC volunteer resources](https://ftc-resources.firstinspires.org/ftc/volunteer){:target="_blank"}
- [All events](/events/)
