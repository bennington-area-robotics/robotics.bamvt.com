{% assign budget_key = page.budget_season | default: page.season %}
{% assign budget = site.data.budgets[budget_key] %}

{% assign inc_actual = 0 %}
{% for i in budget.income %}{% assign inc_actual = inc_actual | plus: i.amount %}{% endfor %}
{% assign ink_total = 0 %}
{% for k in budget.in_kind %}{% assign ink_total = ink_total | plus: k.value %}{% endfor %}

{% assign core_budget = 0 %}{% assign core_actual = 0 %}
{% assign planned_budget = 0 %}{% assign planned_actual = 0 %}
{% for e in budget.expenses %}
  {% if e.group == "planned" %}
    {% assign planned_budget = planned_budget | plus: e.budget %}
    {% assign planned_actual = planned_actual | plus: e.actual %}
  {% else %}
    {% assign core_budget = core_budget | plus: e.budget %}
    {% assign core_actual = core_actual | plus: e.actual %}
  {% endif %}
{% endfor %}

{% assign exp_budget = core_budget | plus: planned_budget %}
{% assign exp_actual = core_actual | plus: planned_actual %}
{% assign net_actual = inc_actual | minus: exp_actual %}
{% assign carryover = budget.carryover | default: 0 %}
{% assign covered = inc_actual | plus: carryover %}
{% assign still_to_raise = exp_budget | minus: covered %}
{% if still_to_raise < 0 %}{% assign still_to_raise = 0 %}{% endif %}

{% assign pct_received = 0 %}
{% assign pct_carryover = 0 %}
{% assign pct_covered = 0 %}
{% assign pct_spent = 0 %}
{% if exp_budget > 0 %}
  {% assign pct_received = inc_actual | times: 100.0 | divided_by: exp_budget %}
  {% if pct_received > 100 %}{% assign pct_received = 100 %}{% endif %}
  {% assign pct_carryover = carryover | times: 100.0 | divided_by: exp_budget %}
  {% assign pct_rem_bar = 100 | minus: pct_received %}
  {% if pct_carryover > pct_rem_bar %}{% assign pct_carryover = pct_rem_bar %}{% endif %}
  {% assign pct_covered = covered | times: 100.0 | divided_by: exp_budget | round %}
  {% if pct_covered > 100 %}{% assign pct_covered = 100 %}{% endif %}
  {% assign pct_spent = exp_actual | times: 100.0 | divided_by: exp_budget | round %}
{% endif %}

{% assign core_pct = 0 %}
{% if core_budget > 0 %}
  {% assign core_pct = core_actual | times: 100.0 | divided_by: core_budget | round %}
{% endif %}
{% assign planned_pct = 0 %}
{% if planned_budget > 0 %}
  {% assign planned_pct = planned_actual | times: 100.0 | divided_by: planned_budget | round %}
{% endif %}

{% assign _r = exp_budget | round %}{% capture exp_budget_short %}{% include money.html amount=_r %}{% endcapture %}{% assign exp_budget_short = exp_budget_short | strip | remove: '.00' %}
{% assign _r = exp_actual | round %}{% capture exp_actual_short %}{% include money.html amount=_r %}{% endcapture %}{% assign exp_actual_short = exp_actual_short | strip | remove: '.00' %}
{% assign _r = inc_actual | round %}{% capture inc_actual_short %}{% include money.html amount=_r %}{% endcapture %}{% assign inc_actual_short = inc_actual_short | strip | remove: '.00' %}
{% assign _r = ink_total | round %}{% capture ink_total_short %}{% include money.html amount=_r %}{% endcapture %}{% assign ink_total_short = ink_total_short | strip | remove: '.00' %}
{% assign _r = carryover | round %}{% capture carryover_short %}{% include money.html amount=_r %}{% endcapture %}{% assign carryover_short = carryover_short | strip | remove: '.00' %}
{% assign _r = covered | round %}{% capture covered_short %}{% include money.html amount=_r %}{% endcapture %}{% assign covered_short = covered_short | strip | remove: '.00' %}
{% assign _r = still_to_raise | round %}{% capture still_short %}{% include money.html amount=_r %}{% endcapture %}{% assign still_short = still_short | strip | remove: '.00' %}
{% assign _r = core_budget | round %}{% capture core_budget_short %}{% include money.html amount=_r %}{% endcapture %}{% assign core_budget_short = core_budget_short | strip | remove: '.00' %}
{% assign _r = planned_budget | round %}{% capture planned_budget_short %}{% include money.html amount=_r %}{% endcapture %}{% assign planned_budget_short = planned_budget_short | strip | remove: '.00' %}

<div class="budget-page">
  <div class="budget-meta">
    <a class="event-tag event-tag--season" href="/seasons/biobuzz/">2026–2027 BIOBUZZ</a>
    <span class="budget-asof">Figures current through <strong>{{ budget.as_of | date: "%B %-d, %Y" }}</strong></span>
  </div>

  <h1>2026–2027 BIOBUZZ Budget</h1>

  <p class="budget-lead">Planned spending and actuals to date for FTC teams 18650 Cookie Clickers and 32473 Bennington Bolts and Biscuits. Donations are shared by both teams unless the donor designates one. Income lists only funds received.</p>

  <div class="budget-kpis">
    <div class="budget-kpi budget-kpi--navy">
      <span class="budget-kpi-label">Planned Budget</span>
      <span class="budget-kpi-value">{{ exp_budget_short }}</span>
      <span class="budget-kpi-sub">{{ core_budget_short }} core &middot; {{ planned_budget_short }} equip. &amp; uniforms</span>
    </div>
    <div class="budget-kpi">
      <span class="budget-kpi-label">Spent to Date</span>
      <span class="budget-kpi-value">{{ exp_actual_short }}</span>
      <span class="budget-kpi-sub">{{ pct_spent }}% of plan{% if planned_actual == 0 %} &middot; core operations{% endif %}</span>
    </div>
    <div class="budget-kpi budget-kpi--teal">
      <span class="budget-kpi-label">Cash Received</span>
      <span class="budget-kpi-value">{{ inc_actual_short }}</span>
      <span class="budget-kpi-sub">{% if carryover > 0 %}~{{ carryover_short }} carryover{% endif %}{% if ink_total > 0 %}{% if carryover > 0 %} &middot; {% endif %}+{{ ink_total_short }} in-kind{% endif %}</span>
    </div>
    <div class="budget-kpi budget-kpi--amber">
      <span class="budget-kpi-label">{% if still_to_raise > 0 %}Still to Raise{% else %}Budget Covered{% endif %}</span>
      <span class="budget-kpi-value">{% if still_to_raise > 0 %}{% if carryover > 0 %}~{% endif %}{{ still_short }}{% else %}100%{% endif %}</span>
      <span class="budget-kpi-sub">{% if still_to_raise > 0 %}For shop equipment &amp; uniforms{% else %}Full planned budget funded{% endif %}</span>
    </div>
  </div>

  <div class="budget-progress">
    <div class="budget-progress-head">
      <span class="budget-progress-title">Season Funding Progress</span>
      <span class="budget-progress-pct">{% if carryover > 0 %}~{% endif %}{{ covered_short }} of {{ exp_budget_short }} covered ({{ pct_covered }}%)</span>
    </div>
    <div class="budget-progress-bar" role="img" aria-label="{{ pct_covered }}% of the {{ exp_budget_short }} planned budget covered by cash received and prior-season carryover">
      {% if pct_received > 0 %}<div class="budget-progress-seg--received" style="width: {{ pct_received | round: 1 }}%" title="Cash received this season: {% include money.html amount=inc_actual %}"></div>{% endif %}
      {% if pct_carryover > 0 %}<div class="budget-progress-seg--carryover" style="width: {{ pct_carryover | round: 1 }}%" title="Carryover from 2025–2026 DECODE: ~{{ carryover_short }}"></div>{% endif %}
    </div>
    <div class="budget-progress-legend">
      <span class="budget-legend-item">
        <span class="budget-legend-dot" style="background: var(--sidebar);"></span>
        Received this season: <strong>{% include money.html amount=inc_actual %}</strong>
      </span>
      {% if carryover > 0 %}
      <span class="budget-legend-item">
        <span class="budget-legend-dot" style="background: #2a9d8f;"></span>
        DECODE carryover: <strong>~{{ carryover_short }}</strong>
      </span>
      {% endif %}
      {% if still_to_raise > 0 %}
      <span class="budget-legend-item">
        <span class="budget-legend-dot" style="background: #d3dbe7;"></span>
        Seeking grants &amp; sponsors: <strong>{% if carryover > 0 %}~{% endif %}{{ still_short }}</strong>
      </span>
      {% endif %}
    </div>
  </div>

  <div class="budget-split">
    <section class="budget-card" aria-labelledby="income">
      <div class="budget-card-head">
        <h2 id="income">Income Received</h2>
        <span class="budget-badge">{% if budget.in_kind %}Cash &amp; In-Kind{% else %}Cash{% endif %}</span>
      </div>
      <table class="budget-table">
        <thead>
          <tr><th>Source</th><th class="budget-num">Amount</th></tr>
        </thead>
        <tbody>
          {% for i in budget.income %}
          <tr>
            <td>{{ i.source }}{% if i.note %}<span class="budget-item-note">{{ i.note }}</span>{% endif %}</td>
            <td class="budget-num">{% include money.html amount=i.amount %}</td>
          </tr>
          {% endfor %}
          <tr class="budget-total">
            <td>Total Cash Income</td>
            <td class="budget-num">{% include money.html amount=inc_actual %}</td>
          </tr>
          {% if budget.in_kind %}
          <tr class="budget-subhead"><td colspan="2">In-Kind Support</td></tr>
          {% for k in budget.in_kind %}
          <tr>
            <td>{{ k.source }}{% if k.note %}<span class="budget-item-note">{{ k.note }}</span>{% endif %}</td>
            <td class="budget-num">{% include money.html amount=k.value %}</td>
          </tr>
          {% endfor %}
          {% if budget.in_kind.size > 1 %}
          <tr class="budget-total">
            <td>Total In-Kind</td>
            <td class="budget-num">{% include money.html amount=ink_total %}</td>
          </tr>
          {% endif %}
          {% endif %}
        </tbody>
      </table>
      <div class="budget-card-foot">Pledges and pending grant applications are added once funds arrive.</div>
    </section>

    <section class="budget-support" aria-labelledby="where-things-stand">
      <h2 id="where-things-stand">Where Things Stand</h2>
      <p>Program fees, local sponsors, and <strong>~{{ carryover_short }}</strong> carried over from the <a href="/seasons/decode/budget/">2025–2026 DECODE season</a> have covered core spending to date, including a new swerve drive for Cookie Clickers and a shared stock of robot parts both teams draw from.</p>
      <p>A grant from the Vermont Academy of Science and Engineering and a gift from Mack Molding will go toward a laser cutter, and a second Academy grant supports our 3D printing and CAD work. The rest of the shop equipment and the team uniforms depend on sponsorships and grants we are still seeking.</p>
      <div class="budget-support-actions">
        <a class="btn-donate" href="/donate/">Donate or Sponsor</a>
        <a class="budget-support-link" href="/sponsors/">See 2026–27 sponsors</a>
      </div>
      <div class="budget-support-meta">
        Season cash net before carryover: <strong>{% if net_actual < 0 %}{% include money.html amount=net_actual %}{% else %}+{% include money.html amount=net_actual %}{% endif %}</strong>.<br>
        501(c)(3) nonprofit: Bennington Area Makers, Inc. &middot; EIN <span class="no-detect">84&#x2011;5124653</span>.
      </div>
    </section>
  </div>

  <div class="budget-expenses" id="expenses">
    <section class="budget-card" aria-labelledby="core-expenses">
      <div class="budget-card-head">
        <h2 id="core-expenses">Core Season Operations</h2>
        <span class="budget-badge">Active &middot; {{ core_pct }}% spent</span>
      </div>
      <table class="budget-table">
        <thead>
          <tr><th>Category</th><th class="budget-num">Budget</th><th class="budget-num">Actual</th></tr>
        </thead>
        <tbody>
          {% for e in budget.expenses %}{% unless e.group == "planned" %}
          <tr>
            <td>{{ e.category }}{% if e.note %}<span class="budget-item-note">{{ e.note }}</span>{% endif %}</td>
            <td class="budget-num">{% if e.budget > 0 %}{% include money.html amount=e.budget %}{% elsif e.actual == 0 %}$0.00{% else %}<span class="budget-dash">—</span>{% endif %}</td>
            <td class="budget-num">{% if e.actual > 0 %}{% include money.html amount=e.actual %}{% else %}<span class="budget-dash">—</span>{% endif %}</td>
          </tr>
          {% endunless %}{% endfor %}
          <tr class="budget-total">
            <td>Core Season Subtotal</td>
            <td class="budget-num">{% include money.html amount=core_budget %}</td>
            <td class="budget-num">{% include money.html amount=core_actual %}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="budget-card" aria-labelledby="planned-expenses">
      <div class="budget-card-head">
        <h2 id="planned-expenses">Planned Equipment &amp; Uniforms</h2>
        {% if planned_actual > 0 %}
        <span class="budget-badge">{{ planned_pct }}% spent</span>
        {% else %}
        <span class="budget-badge budget-badge--amber">Partly funded</span>
        {% endif %}
      </div>
      <table class="budget-table">
        <thead>
          <tr>
            <th>Planned Item</th>
            <th class="budget-num">Budget</th>
            {% if planned_actual > 0 %}<th class="budget-num">Actual</th>{% endif %}
          </tr>
        </thead>
        <tbody>
          {% for e in budget.expenses %}{% if e.group == "planned" %}
          <tr>
            <td>{{ e.category }}{% if e.note %}<span class="budget-item-note">{{ e.note }}</span>{% endif %}</td>
            <td class="budget-num">{% if e.budget > 0 %}{% include money.html amount=e.budget %}{% else %}<span class="budget-dash">—</span>{% endif %}</td>
            {% if planned_actual > 0 %}<td class="budget-num">{% if e.actual > 0 %}{% include money.html amount=e.actual %}{% else %}<span class="budget-dash">—</span>{% endif %}</td>{% endif %}
          </tr>
          {% endif %}{% endfor %}
          <tr class="budget-total">
            <td>Equipment &amp; Uniforms Subtotal</td>
            <td class="budget-num">{% include money.html amount=planned_budget %}</td>
            {% if planned_actual > 0 %}<td class="budget-num">{% include money.html amount=planned_actual %}</td>{% endif %}
          </tr>
        </tbody>
      </table>
      <div class="budget-card-foot">{% if planned_actual == 0 %}$0.00 spent to date — purchased as grants and sponsorships arrive.{% else %}Purchased as grants and sponsorships arrive.{% endif %}</div>
    </section>
  </div>

  <div class="budget-grand-total">
    <span class="budget-grand-total-label">Total Planned Season Expenses</span>
    <div class="budget-grand-total-nums">
      <span>Budget: <strong>{% include money.html amount=exp_budget %}</strong></span>
      <span>Actual to Date: <strong>{% include money.html amount=exp_actual %}</strong></span>
    </div>
  </div>

  <p class="budget-footnotes"><strong>Notes:</strong> Some robot parts were bought over the summer, before kickoff. A dash (—) means nothing has been budgeted or spent on that line yet. Vermont event registration fees are waived for teams that register with FIRST and UVM Extension early. The budget does not include family out-of-pocket costs for event travel, food, or lodging. BAMVT covers any shortfall from shared funds.</p>
</div>
