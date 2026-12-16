---
last_modified_at: 2026-12-16T03:06:02Z
layout: default
title: Donate
description: Support Bennington Area Robotics in the 2026–27 season, with plans for a new swerve drive and a new season budget in development.
og_image: https://assets.bamvt.com/robotics.bamvt.com/events/state-championship-2026/images/2026_FTC-228.jpg
---

# Support the 2026–27 Season

The 2026–27 season is underway. Plans include a new swerve drive, and we're developing the budget for parts, registration, and travel. We'll publish the budget and fundraising goal on our [2026–2027 BIOBUZZ budget page](/budget/) when they're ready. Donations now support the new season.

<div class="card-grid card-grid--2">
  <section class="info-card" id="donate-online" aria-labelledby="donate-online-heading">
    <h2 id="donate-online-heading">Donate Online</h2>
    <p>Give by card, PayPal, or Venmo through our parent nonprofit.</p>
    <a class="btn-donate" href="https://www.paypal.com/donate/?hosted_button_id=HPQY5NA3Z59C2" target="_blank">Donate via PayPal or Venmo</a>
    <p class="card-meta">501(c)(3): The Bennington Area Makers, Inc., EIN <span class="no-detect">84&#x2011;5124653</span></p>
  </section>

  <section class="info-card" id="donate-by-check" aria-labelledby="donate-check-heading">
    <h2 id="donate-check-heading">Donate by Check</h2>
    <p>Make checks payable to <em>The Bennington Area Makers, Inc.</em> and mail to:</p>
    <p>The Bennington Area Makers, Inc.<br>PO Box 4332<br>Bennington, VT 05201</p>
    <p class="card-meta">EIN <span class="no-detect">84&#x2011;5124653</span></p>
  </section>
</div>

Interested in sponsoring the teams? [Contact us about sponsorship](mailto:info@bamvt.com?subject=2026-27%20Season%20Support) or see our [sponsors page](/sponsors/).

## Thank You for Our 2025–26 Season

Thanks to your support, both teams competed in their post-season events: Cookie Clickers at the FIRST Championship in Houston, and Bolts and Biscuits at the New England Premier Event at the Big E. Your donations covered registration, travel, lodging, and meals. See our [2025–26 budget](/seasons/decode/budget/) for the breakdown.

<div class="carousel" id="donate-carousel" data-start="10">
  <button class="carousel-btn prev">&lsaquo;</button>
  <div class="carousel-track" id="donate-track">
    {% include carousel-slides.html %}
  </div>
  <button class="carousel-btn next">&rsaquo;</button>
  <button class="carousel-btn pause" title="Pause slideshow">⏸</button>
</div>

**Team 18650 Cookie Clickers** won the Inspire Award at the [FTC Vermont Championship](/events/state-championship-2026) and represented Vermont at the [FIRST Championship](/events/first-championship-2026) in Houston, TX, becoming the first team from southwestern Vermont to reach Worlds. [Read about the trip](/blog/houston-2026/) and their [Engineering Portfolio](/seasons/decode/portfolio/). Sending 6 students and 5 mentors and chaperones to Houston cost nearly **$24,000** ($18,515 in cash against a $20,000 budget, plus $5,432 of donated airfare), covering registration, flights, lodging, and meals.

**Team 32473 Bennington Bolts and Biscuits** qualified for the [New England Premier Event](https://www.nefirst.org/premier){:target="_blank"} at the Big E in West Springfield, MA. Sending 5 students and 2 mentors cost **$2,460** against a $3,500 budget, covering registration, lodging, and robot parts.

Cookie Clickers was formed in 2019 as a middle school team. Some of its founding members are now seniors, and this was their first trip to the World Championship. Bolts and Biscuits was formed in 2025 and qualified for the New England Premier Event in its first season. Your support made these trips possible.

[2025–26 fundraising flyer (PDF)](https://drive.google.com/file/d/1XhRbnHisUfao6Agjsfpq1ygs2BoNN96o/view?usp=sharing){:target="_blank"}

## 2025–26 Post-Season Advancement Fund: Final Tally

{% assign donations = site.data.donations.donations %}
{% assign goal = site.data.donations.goal %}
{% assign count = donations | size %}
{% assign total = 0 %}
{% assign inkind_total = 0 %}
{% for d in donations %}
  {% if d.method == "in-kind" %}{% assign inkind_total = inkind_total | plus: d.amount %}{% else %}{% assign total = total | plus: d.amount %}{% endif %}
{% endfor %}
{% assign pct = total | times: 100 | divided_by: goal %}
{% capture total_fmt %}{% include money.html amount=total %}{% endcapture %}
{% capture goal_fmt %}{% include money.html amount=goal %}{% endcapture %}
{% capture inkind_fmt %}{% include money.html amount=inkind_total %}{% endcapture %}
<div class="donation-progress">
  <span class="raised">{{ total_fmt | strip | remove: '.00' }} raised</span>
  <span class="goal"> of {{ goal_fmt | strip | remove: '.00' }} goal &middot; {{ count }} donation{% if count != 1 %}s{% endif %}</span>
  <div class="donation-progress-bar">
    <div class="fill" style="width: {{ pct }}%"></div>
  </div>
  {% if inkind_total > 0 %}<span class="inkind">plus {{ inkind_fmt | strip | remove: '.00' }} of in-kind support</span>{% endif %}
</div>

<ul class="donation-feed">
{% for d in donations %}  <li>
    <div class="donation-avatar">{{ d.donor | slice: 0 }}</div>
    <div class="donation-detail">
      <span class="donor-name">{{ d.donor }}</span> donated <span class="donation-amount">{% include money.html amount=d.amount %}</span> to {% if d.designation == "Shared" %}Robotics General Fund{% else %}{{ d.designation }}{% endif %}
      <div class="donation-meta">{{ d.date | date: "%b %-d" }}{% if d.memo %} &middot; {{ d.memo }}{% endif %}</div>
    </div>
  </li>
{% endfor %}</ul>

<script>
(function() {
  var items = document.querySelectorAll('.donation-feed li');
  var limit = 5;
  if (items.length > limit) {
    for (var i = limit; i < items.length; i++) items[i].style.display = 'none';
    var btn = document.createElement('button');
    btn.textContent = 'Show all ' + items.length + ' donations';
    btn.style.cssText = 'background:none;border:none;color:var(--sidebar);cursor:pointer;padding:0.5rem 0;font-size:0.95rem;font-weight:600;';
    btn.addEventListener('click', function() {
      for (var i = limit; i < items.length; i++) items[i].style.display = '';
      btn.remove();
    });
    document.querySelector('.donation-feed').after(btn);
  }
})();
</script>

## About Us

Your donation funds robot parts, competition fees, travel, and educational materials for middle and high school students in southwestern Vermont and neighboring New York. All donations are tax-deductible to the extent permitted by law.

Bennington Area Robotics is organized under **The Bennington Area Makers, Inc.** (BAMVT), a 501(c)(3) nonprofit with EIN <span class="no-detect">84&#x2011;5124653</span>.

## In the News

{% include news-coverage.html %}

## Questions?

Email us at [info@bamvt.com](mailto:info@bamvt.com?subject=Donation%20Inquiry).

---

*We're grateful to our [2025–26 sponsors](/seasons/decode/sponsors/), whose support helped us get this far. See our [2025–26 budget](/seasons/decode/budget/).*
