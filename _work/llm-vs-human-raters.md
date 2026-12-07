---
title: "Can an LLM stand in for a crowd of human raters?"
order: 4
thumb: llm
kicker: "AI evaluation · Measurement study"
summary: "A 637-person validation study benchmarked LLM ratings of social media posts against human judgment and against humans’ agreement with each other."
chips: ["Study design", "Inter-rater reliability", "ICC & Krippendorff’s α", "LLM evaluation"]
result_value: "r = .78"
result_label: "LLM vs. crowd consensus (human ceiling: .90)"
dek: "Teams increasingly use LLMs to label text at scale, such as sentiment, intent and brand perception. Before we trusted model ratings in our research, I designed a study to test them against the thing they replace: human judgment."
glance:
  - label: Role
    value: "Study design, data collection, analysis & write-up"
  - label: Timeline
    value: "2026"
  - label: Sample
    value: "637 U.S. adults rated 200 posts (~31 raters per post)"
  - label: Tools
    value: "Qualtrics (custom JS randomization), R (irr, psych)"
outcomes:
  - value: ".78 / .75"
    label: "LLM–crowd correlation for brand intent / ability"
  - value: ".90 / .89"
    label: "Human split-half ceiling: two independent crowds agreeing with each other"
  - value: ".34"
    label: "Agreement between any two individual people (ICC). Single humans are noisy."
privacy_note: "The post set and its sources are not shown. Statistics come from my study write-up; no participant-level data is published."
---

<h2><span class="num">01</span> The question</h2>

We had 200 brand-related social media posts already scored by an LLM on two perception dimensions: how **well-intentioned** the brand seems and how **capable** it seems. The model’s ratings were cheap and fast. The open question: *are they valid, and compared with what?*

“Does the model agree with a human?” is the wrong benchmark, because humans don’t agree much with each other on short, ambiguous posts. The right comparison is **how well the model matches the human consensus, relative to how well two independent human crowds match each other.**

<h2><span class="num">02</span> Study design</h2>

<div class="phase">
<h3>Rating task <small>Qualtrics, custom JavaScript</small></h3>
<p>Each participant rated 10 posts drawn at random, without replacement, from the pool of 200, using the same definitions and −50 to +50 slider scales the model used for intent and ability, plus general sentiment. The instructions acknowledged that short posts are ambiguous and that there were no right answers.</p>
</div>

<div class="phase">
<h3>Coverage <small>N = 637 after exclusions</small></h3>
<p>The result is an unbalanced rating matrix with 14 to 46 raters per post (mean 30.9; most posts had 26–36). That is enough to estimate a stable crowd mean for every item.</p>
</div>

<div class="phase">
<h3>Analysis plan <small>three layers of agreement</small></h3>
<p>(1) Post-level Pearson and Spearman correlations between the LLM and the crowd mean. (2) A human ceiling, from randomly splitting each post’s raters into two halves and correlating the halves. (3) Reliability of individuals and of the crowd, using ICC(2,1), ICC(2,k) and Krippendorff’s α.</p>
</div>

<h2><span class="num">03</span> What I found</h2>

{% include figures/llm-agreement.html %}

- **Individuals are noisy.** Single-rater agreement was low (ICC ≈ .32–.46; α ≈ .32–.45), well below the usual .80 bar. That is normal for subjective judgments of short text.
- **Crowds are very stable.** Averaged across ~31 raters, reliability was excellent (ICC(2,k) > .99 for all three measures).
- **The LLM approximates the crowd.** LLM–crowd correlations (.78 intent, .75 ability; Spearman ρ similar) capture most of the human signal and sit just below the human split-half ceiling (.90, .89).

<h2><span class="num">04</span> Recommendations</h2>

- **Use LLM ratings for scale, not as ground truth.** They are a strong proxy for crowd consensus and far better than a single annotator.
- **Keep a human calibration set.** The gap to the human ceiling is real. A rated sample of ~30 raters per item tells you how far to trust the model on your own content.
- **Benchmark against human–human agreement, not a single human.** That is the comparison that tells you whether a model is “human-level” on a subjective task.

<div class="callout">
<p class="eyebrow">Why I like this project</p>
<p>It is a measurement problem dressed up as an AI problem. Choosing the right benchmark (the crowd’s own reliability) turned “is the model good?” into a question with a defensible, decision-ready answer.</p>
</div>
