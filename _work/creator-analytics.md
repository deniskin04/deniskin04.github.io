---
title: "Comment analytics pipeline for a group of authors"
order: 5
thumb: dashboard
kicker: "Freelance data science · 2025–present"
summary: "A Python ETL pipeline, transformer sentiment scoring and topic models over about 90,000 reader comments, feeding a Dash dashboard the authors use every week."
chips: ["Python", "ETL", "SQLite", "Transformers", "BERTopic", "Dash / Plotly"]
dek: "A group of self-published authors could only see their statistics one title at a time, and exporting the data was slow and manual. I built them a pipeline and dashboard, starting with a few interviews to pin down which metrics they would act on."
status: "<strong>Confidential client work.</strong> None of the client’s performance figures are shown here."
glance:
  - label: Role
    value: "Independent consultant: data engineering, modeling, dashboard"
  - label: Client
    value: "A group of authors on a large web-fiction platform (anonymized)"
  - label: Data
    value: "About 90,000 reader comments plus daily reads and ratings per title"
  - label: Tools
    value: "Python (pandas, sqlite3, Hugging Face transformers, BERTopic, scikit-learn, Dash, Plotly), R (stm)"
privacy_note: "The client, platform, book titles and performance figures are not shown. The dashboard appears as a wireframe."
---

<h2><span class="num">01</span> Background</h2>

The authors publish serialized fiction on a large web-fiction platform and have a big readership across many titles. The platform shows statistics for each title separately, so there was no easy way to compare titles or see trends over time. Early conversations also showed that the authors didn’t agree on which numbers mattered.

<h2><span class="num">02</span> What I did</h2>

<div class="phase">
<h3>Metric definition</h3>
<p>Short interviews with the authors showed what they needed to decide each week: how many titles to keep running, which ones to promote, and how readers were reacting. Comment volume and comment sentiment became the main metrics, with reads and the number of active titles as context.</p>
</div>

<div class="phase">
<h3>ETL</h3>
<p>The platform’s statistics come out as nested JSON with mixed date formats. The ETL script parses them into typed records, normalizes them into monthly and daily tables per author, title and chapter, and logs each import so the same file is never loaded twice. Everything lives in one SQLite database.</p>
</div>

<div class="phase">
<h3>NLP</h3>
<p>A pretrained transformer from Hugging Face scores comment sentiment. The scorer only picks up comments that don’t have a score yet and saves in batches, so it can run after every import and be stopped at any time. For topics I used BERTopic in Python and structural topic models in R.</p>
</div>

```python
def load_unscored(db: str) -> pd.DataFrame:
    with sqlite3.connect(db) as con:
        return pd.read_sql_query("""
            SELECT c.comment_key, c.book_id, c.text
            FROM comments c
            LEFT JOIN comment_sentiment s USING (comment_key)
            WHERE s.comment_key IS NULL AND length(c.text) > 0
        """, con)

df = load_unscored(DB)
clf = pipeline("text-classification", model=MODEL, truncation=True, max_length=512)
buffer = []
for i in tqdm(range(0, len(df), 32)):
    batch = df.iloc[i:i + 32]
    preds = clf(batch["text"].tolist())
    keys = batch["comment_key"]
    buffer += [(k, p["label"], p["score"]) for k, p in zip(keys, preds)]
    if len(buffer) >= 1000:                 # flush often so an interrupt loses little
        save_batch(DB, buffer); buffer.clear()
save_batch(DB, buffer)
```
<p class="code-note">Incremental sentiment scoring, simplified from the production script.</p>

<div class="phase">
<h3>Dashboard</h3>
<p>The dashboard is a Dash app with Plotly charts: activity by day with a rolling average, per-title metrics, comment sentiment over time, and day-of-week patterns, filtered by title, genre and period. I met with the authors weekly and revised it based on what they used. Getting data out of the platform was their most common complaint, so I also wrote a small browser extension that exports an author’s full statistics in one click.</p>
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
