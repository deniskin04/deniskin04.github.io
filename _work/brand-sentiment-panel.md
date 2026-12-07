---
title: "Weekly brand sentiment from 1.1 million tweets"
order: 2
thumb: panel
kicker: "Research project · Python and R"
summary: "A Python pipeline that collected and scored 1.1 million tweets about eight large brands, and a brand-by-week panel for difference-in-differences models around a 2022 news event."
chips: ["Python", "Twitter API", "SQLite", "NLP", "Panel data", "Diff-in-diff"]
dek: "Some brands made public statements after the 2022 Supreme Court abortion decision and others stayed quiet. I wanted to measure whether the statements moved public sentiment toward the brands, using observational data instead of a lab study."
status: "<strong>Unfinished research.</strong> The first-pass models were exploratory, so this page covers the data pipeline and the study design and leaves out the estimates."
privacy_note: "Tweets are public posts and none are quoted here. The difference-in-differences figure is a design sketch, not data."
glance:
  - label: Role
    value: "Sole researcher: data collection, NLP, modeling"
  - label: Data
    value: "1.1M+ U.S. tweets mentioning 8 brands, 2021–2022, scored and aggregated to brand × week"
  - label: Methods
    value: "API data collection, lexicon-based sentiment, a Naive Bayes baseline, fixed-effects panel models, difference-in-differences"
  - label: Tools
    value: "Python (tweepy, pandas, NLTK, sqlite3), R (plm, tidyverse, lubridate)"
---

<h2><span class="num">01</span> Background</h2>

Brand activism is usually studied with surveys and lab experiments, which measure what people say they would do. Social media gives a running record of what people write about a brand without being asked. The decision leak in May 2022 and the ruling in June were a clear event that some large brands responded to publicly and others didn’t, which makes it a reasonable setting for a before-and-after comparison.

<h2><span class="num">02</span> What I did</h2>

<div class="phase">
<h3>Collection <small>full-archive search API</small></h3>
<p>I used the academic full-archive search endpoint through tweepy to pull every English-language, non-retweet post from U.S. accounts that mentioned one of eight brands. Twitter announced it was closing free API access partway through the project, so I rewrote the collector to get the most data out of the time left. It paginates, waits out rate limits and writes each batch to SQLite so a crash doesn’t lose progress. For four of the brands I had to shorten the window to 2022 only.</p>
</div>

```python
q = f"{brand} lang:en -is:retweet place_country:US"
pages = tweepy.Paginator(
    client.search_all_tweets, query=q,
    tweet_fields=TWEET_FIELDS, start_time=START, end_time=END,
    max_results=500, limit=2000,
)
for page in pages:
    rows = [parse_tweet(t, brand) for t in page.data or []]
    # save every page, so a crash loses one page at most
    with sqlite3.connect(DB_PATH) as con:
        pd.DataFrame(rows).to_sql("scraped_tweets", con, if_exists="append")
```
<p class="code-note">Excerpt from the collection notebook, lightly edited. The API keys are read from local files and were never committed.</p>

<div class="phase">
<h3>Sentiment scoring</h3>
<p>Before settling on a scorer, I trained a Naive Bayes classifier in NLTK on a public set of 1.6 million labeled tweets to see how far a simple bag-of-words model would go. For the full corpus I used VADER instead, a lexicon-based model built for social media text that doesn’t need labeled data from the new domain and runs quickly on a laptop.</p>
</div>

```python
from nltk.sentiment.vader import SentimentIntensityAnalyzer

sia = SentimentIntensityAnalyzer()
scores = df["text"].astype(str).map(sia.polarity_scores).apply(pd.Series)
df = df.join(scores[["neg", "neu", "pos", "compound"]])
```

{% include figures/tweet-pipeline.html %}

<div class="phase">
<h3>Panel and models</h3>
<p>I aggregated the scored tweets to a brand-by-week panel and plotted weekly sentiment for each brand around the leak and the ruling. In R I fit first-pass fixed-effects panel models with <code>plm</code>, testing for a change in level and trend after each brand’s event week. The full design compares brands that responded publicly with brands that didn’t.</p>
</div>

{% include figures/did-design.html %}

<h2><span class="num">03</span> What I learned</h2>

Most of the work went into the data. Brand names are noisy search terms (“target” and “apple” are ordinary words), so the search query had to do a lot of the filtering. Weekly averages also swing a lot with volume spikes around product launches and outages, which is the main reason a comparison-group design is needed instead of a simple before-and-after.

This project was the starting point for my dissertation. I moved from observational data to controlled experiments, where I could isolate how people judge a brand’s stance.

<h2><span class="num">04</span> Limitations and next steps</h2>

Lexicon-based sentiment misses sarcasm and context, and Twitter users aren’t a representative sample of customers. Brands also choose whether to speak up, so responding brands may differ from the comparison brands in ways a parallel-trends check won’t fully catch. The next step is an event-study specification with leads and lags to test pre-trends directly, plus a validation sample of hand-labeled tweets to check the sentiment scores.

An earlier version of the collection code is on [GitHub](https://github.com/deniskin04/Brands_Twitter_Project_v1).
