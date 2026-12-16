# 2026–2027 BIOBUZZ Budget

Part of our [2026–2027 BIOBUZZ season](/seasons/biobuzz/).

{% assign budget_key = page.budget_season | default: page.season %}
{% assign budget = site.data.budgets[budget_key] %}

{% assign inc_budget = 0 %}{% assign inc_actual = 0 %}
{% for i in budget.income %}{% assign inc_budget = inc_budget | plus: i.budget %}{% assign inc_actual = inc_actual | plus: i.actual %}{% endfor %}
{% assign exp_budget = 0 %}{% assign exp_actual = 0 %}
{% for e in budget.expenses %}{% assign exp_budget = exp_budget | plus: e.budget %}{% assign exp_actual = exp_actual | plus: e.actual %}{% endfor %}
{% assign ink_total = 0 %}
{% for k in budget.in_kind %}{% assign ink_total = ink_total | plus: k.value %}{% endfor %}
{% assign net_budget = inc_budget | minus: exp_budget %}
{% assign net_actual = inc_actual | minus: exp_actual %}

Bennington Area Robotics is running two FTC teams in the BIOBUZZ season, 18650 Cookie Clickers and 32473 Bennington Bolts and Biscuits. This page shows the season's planned budget alongside what we have received and spent so far. Figures are current through **{{ budget.as_of | date: "%B %-d, %Y" }}** and will change as the season goes on.

The season began with about $3,140 carried over from the [2025–2026 DECODE season](/seasons/decode/budget/). Program fees and early gifts from local businesses and families have covered part of the spending to date; the carryover has covered the rest, including a new swerve drive for Cookie Clickers and a shared stock of robot parts both teams draw from.

The planned budget adds equipment for the shop, including a laser cutter, a 3D printer, two computers, and vision cameras, plus team uniforms. Those purchases depend on sponsorships and grants we are still seeking. [How to donate](/donate).

<table class="summary-table">
<thead><tr><th></th><th style="text-align:right">Budget</th><th style="text-align:right">Actual to Date</th></tr></thead>
<tbody>
<tr><td>Cash Income</td><td style="text-align:right">{% include money.html amount=inc_budget %}</td><td style="text-align:right">{% include money.html amount=inc_actual %}</td></tr>
<tr><td>Expenses</td><td style="text-align:right">{% include money.html amount=exp_budget %}</td><td style="text-align:right">{% include money.html amount=exp_actual %}</td></tr>
<tr><td>In-Kind Support</td><td></td><td style="text-align:right">{% include money.html amount=ink_total %}</td></tr>
<tr><td><strong>Net (cash)</strong></td><td style="text-align:right"><strong>{% if net_budget < 0 %}<span style="color:var(--accent)">{% include money.html amount=net_budget %}</span>{% else %}+{% include money.html amount=net_budget %}{% endif %}</strong></td><td style="text-align:right"><strong>{% if net_actual < 0 %}<span style="color:var(--accent)">{% include money.html amount=net_actual %}</span>{% else %}<span style="color:#2a9d8f">+{% include money.html amount=net_actual %}</span>{% endif %}</strong></td></tr>
</tbody>
</table>

Budgets are pooled at the organization level: most costs are shared between the two teams, and BAMVT covers any shortfall from shared funds.

## Income

*Budget shows what we planned to raise; Actual shows funds received. Gifts are listed by source only after they arrive.*

<table>
<thead><tr><th></th><th style="text-align:right">Budget</th><th style="text-align:right">Actual</th></tr></thead>
<tbody>
<tr><td colspan="3"><strong>Cash Income</strong></td></tr>
{% for i in budget.income %}
<tr><td>{{ i.source }}</td><td style="text-align:right">{% if i.budget > 0 %}{% include money.html amount=i.budget %}{% endif %}</td><td style="text-align:right">{% if i.actual > 0 %}{% include money.html amount=i.actual %}{% endif %}</td></tr>
{% endfor %}
<tr><td><strong>Total Cash Income</strong></td><td style="text-align:right"><strong>{% include money.html amount=inc_budget %}</strong></td><td style="text-align:right"><strong>{% include money.html amount=inc_actual %}</strong></td></tr>
{% if budget.in_kind %}
<tr><td colspan="3"><strong>In-Kind Support</strong></td></tr>
{% for k in budget.in_kind %}
<tr><td>{{ k.source }}</td><td></td><td style="text-align:right">{% include money.html amount=k.value %}</td></tr>
{% endfor %}
<tr><td><strong>Total In-Kind</strong></td><td></td><td style="text-align:right"><strong>{% include money.html amount=ink_total %}</strong></td></tr>
{% endif %}
</tbody>
</table>

## Expenses

*A blank Actual means nothing has been spent on that line yet. Some robot parts were bought over the summer, before the season's kickoff.*

<table>
<thead><tr><th></th><th style="text-align:right">Budget</th><th style="text-align:right">Actual</th></tr></thead>
<tbody>
{% for e in budget.expenses %}
<tr><td>{{ e.category }}</td><td style="text-align:right">{% if e.budget > 0 %}{% include money.html amount=e.budget %}{% elsif e.actual == 0 %}$0.00{% endif %}</td><td style="text-align:right">{% if e.actual > 0 %}{% include money.html amount=e.actual %}{% endif %}</td></tr>
{% endfor %}
<tr><td><strong>Total Expenses</strong></td><td style="text-align:right"><strong>{% include money.html amount=exp_budget %}</strong></td><td style="text-align:right"><strong>{% include money.html amount=exp_actual %}</strong></td></tr>
</tbody>
</table>

*Note: Vermont event registration fees are waived for teams that register with FIRST and UVM Extension early. The budget does not include family out-of-pocket costs for event travel, food, or lodging.*

## About Us

Bennington Area Robotics is a program of **The Bennington Area Makers, Inc.** (BAMVT), a 501(c)(3) nonprofit organization with EIN 84-5124653. All donations are tax-deductible to the extent permitted by law. [How to donate](/donate).
