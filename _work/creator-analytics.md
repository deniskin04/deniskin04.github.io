---
title: "Analytics dashboard for self-published authors"
order: 3
thumb: dashboard
kicker: "Freelance · 2025–present"
summary: "Interviews with a group of self-published authors, followed by a data pipeline and dashboard built around the decisions they make every week."
chips: ["Interviews", "Metric definition", "Data pipeline", "Dashboard", "Text analysis"]
dek: "A group of self-published authors could see their reads, comments and ratings on the platform, but only one title at a time, and exporting the data was slow and manual. They asked me for a dashboard. I started by interviewing them about how they use the numbers day to day."
status: "<strong>Confidential client work.</strong> None of the client’s performance figures are shown here."
glance:
  - label: Role
    value: "Independent researcher and developer"
  - label: Client
    value: "A group of authors on a large web-fiction platform (anonymized)"
  - label: Timeline
    value: "2025 – present, with weekly check-ins"
  - label: Tools
    value: "Python (pandas, Dash, Plotly), SQLite, R (stm), a browser extension"
privacy_note: "The client, platform, book titles and performance figures are not shown. The dashboard appears as a wireframe."
---

<h2><span class="num">01</span> Background</h2>

The authors publish serialized fiction on a large web-fiction platform and have a big readership across many titles. The platform shows statistics for each title separately, so there was no easy way to compare titles or see trends over time. Early conversations also showed that the authors didn’t agree on which numbers mattered.

<h2><span class="num">02</span> What I did</h2>

<div class="phase">
<h3>Interviews <small>how authors use their numbers</small></h3>
<p>I interviewed the authors about the decisions they make with their data and where they get stuck. Four needs came up repeatedly:</p>
<ul>
<li>knowing how many titles to keep running at once</li>
<li>tracking the tone of reader comments, which they saw as the best signal but didn’t measure</li>
<li>getting feedback quickly instead of from occasional exports</li>
<li>deciding which titles were worth paying to promote</li>
</ul>
</div>

<div class="phase">
<h3>Metrics</h3>
<p>Based on the interviews I proposed a short list of metrics. Comment volume and comment sentiment became the main ones, with reads and the number of active titles as context.</p>
</div>

<div class="phase">
<h3>Pipeline and dashboard</h3>
<p>I wrote a Python pipeline that cleans the engagement data and comment text, scores comment sentiment and fits topic models to the comments. The output feeds a Plotly Dash dashboard. I met with the authors weekly and revised the dashboard based on their feedback.</p>
</div>

<div class="phase">
<h3>Browser extension</h3>
<p>Getting data out of the platform was the most common complaint in the interviews, so I wrote a small browser extension that downloads an author’s full statistics in one click.</p>
</div>

{% include figures/pipeline.html %}

{% include figures/dashboard-wire.html %}

<h2><span class="num">03</span> Results</h2>

- The authors now track comment volume and sentiment, which they hadn’t measured before.
- The publication timeline helped them decide how many titles to keep running at once. The authors said this also made their workload easier to manage.
- The dashboard made it easier to pick which titles to promote, and the changes I recommended after the interviews improved their ad conversion.

Having everything in one place also changed how the authors split their time. They started writing fewer new titles and putting more effort into promoting the ones that were already doing well.

<h2><span class="num">04</span> Next steps</h2>

The project is ongoing. With the extension in place, the next step is to bring the full read statistics into the dashboard next to the comment data.
