---
title: "Creator analytics: from raw stats to decisions"
order: 3
thumb: dashboard
kicker: "Freelance · UX research + data product"
summary: "Interviews with self-published authors redefined what “success” means for them, and shaped the data pipeline and dashboard I built so they could act on it."
chips: ["User interviews", "Metric definition", "ETL pipeline", "Dashboard", "NLP"]
takeaway: "The problem wasn’t missing charts. Authors had no shared definition of success."
dek: "A group of successful self-published authors had plenty of data and no way to use it. Stats were fragmented, exports were manual, and nobody agreed on what a good week looked like. I started with interviews, not charts."
glance:
  - label: Role
    value: "Independent researcher & data product designer"
  - label: Client
    value: "Established authors on a large web-fiction platform (anonymized)"
  - label: Timeline
    value: "2025 – present · weekly iterations"
  - label: Tools
    value: "Python (pandas, Dash, Plotly), SQLite, R (stm), browser extension"
status: "<strong>Confidential client work.</strong> Performance figures stay with the client, so this page focuses on process and outcomes."
outcomes:
  - value: "New success metrics"
    label: "Comment volume and comment sentiment, which nobody had tracked before"
  - value: "One-click data"
    label: "A browser extension replaced a manual, page-by-page export"
  - value: "Better ad spend"
    label: "Interview-led recommendations improved ad conversion"
privacy_note: "Client, platform, titles and all performance figures are withheld. The dashboard is shown as a wireframe; no client data appears on this page."
---

<h2><span class="num">01</span> The problem</h2>

The authors I worked with have a large readership spread across many serialized titles. Their platform exposes reads, ratings, comments and engagement, but piecemeal, with no way to see trends across titles or over time.

The brief was “build us a dashboard.” The interviews showed that the real gap was further upstream: **the authors had no shared definition of success.** Without one, more charts would only add noise.

<h2><span class="num">02</span> Approach</h2>

<div class="phase">
<h3>In-depth interviews <small>current workflow and decisions</small></h3>
<p>I asked how authors currently use their numbers, which decisions they are actually trying to make, and where they get stuck. Four needs came up repeatedly:</p>
<ul>
<li>No way to judge how many titles to keep live at once.</li>
<li>Comment tone felt like the truest signal, but nobody tracked it.</li>
<li>Feedback came too late. Authors wanted near-real-time numbers, not occasional exports.</li>
<li>No clear way to tell which titles deserved ad spend.</li>
</ul>
</div>

<div class="phase">
<h3>Metric definition <small>from needs to KPIs</small></h3>
<p>I turned the interview themes into a small set of decision metrics. Comment volume and comment sentiment became primary success metrics, alongside reads and the number of active titles.</p>
</div>

<div class="phase">
<h3>Pipeline + dashboard <small>built and iterated weekly</small></h3>
<p>I built a pipeline that cleans and aggregates messy engagement and comment text, scores sentiment and fits topic models to the comments, and feeds a dashboard organized around those decisions. Weekly feedback sessions with the authors drove each iteration.</p>
</div>

<div class="phase">
<h3>Removing the bottleneck <small>browser extension</small></h3>
<p>The biggest friction in every interview was getting data out at all. I built a small browser extension that exports an author’s full statistics in one click, ready to upload to the dashboard.</p>
</div>

{% include figures/pipeline.html %}

{% include figures/dashboard-wire.html %}

<h2><span class="num">03</span> Impact</h2>

- **Defined success.** Comment volume and sentiment are now the metrics authors check first.
- **Better capacity planning.** Authors used the timeline view to settle on how many titles to keep live at once, which improved both output and work–life balance.
- **Smarter ad spend.** A clear signal for which titles to promote, plus interview-led recommendations, **improved ad conversion**.

<div class="callout">
<p class="eyebrow">The real shift</p>
<p>Once comments, timelines and engagement were in one place, a better question came up: <em>should I write something new, or grow the reach of what already works?</em> Authors moved effort from producing new content toward promoting titles that were already performing. That reallocation, not the dashboard itself, is where the impact came from.</p>
</div>
