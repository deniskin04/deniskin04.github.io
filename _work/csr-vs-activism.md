---
title: "Doing good vs. taking a stand"
order: 4
thumb: csr
kicker: "PhD dissertation · 2022–2026"
summary: "How consumers judge corporate social responsibility versus brand activism: five randomized online experiments with about 2,000 participants, mixed-effects and mediation models, and a topic model of 25 years of research."
chips: ["Survey experiments", "Mixed-effects models", "Mediation", "Heterogeneous effects", "Topic modeling", "R"]
dek: "Companies increasingly take public positions on social issues, and most advice treats a sustainability program and a political statement as the same kind of move. My dissertation tested whether consumers see them the same way."
status: "<strong>Unpublished research.</strong> The papers from this project are still in preparation, so I’ve left out the estimates and only describe the direction of the results. I’m glad to go through the full results in person."
glance:
  - label: Role
    value: "Lead researcher (PhD dissertation)"
  - label: Timeline
    value: "2022 – 2026"
  - label: Methods
    value: "Five online experiments (about 2,000 participants; within, between and mixed designs), a survey, mixed-effects and mediation models, structural topic modeling (148 papers)"
  - label: Tools
    value: "Qualtrics, Prolific, R (lme4, lavaan, emmeans, PROCESS, stm, tidyverse)"
---

<h2><span class="num">01</span> Background</h2>

Corporate social responsibility (CSR) covers things like sustainability programs, charitable giving and fair labor practices. Brand activism is when a brand publicly takes a side on a contested social or political issue. Firms often treat the two as interchangeable, and so does much of the research. They carry very different risks, though, because public reactions to a political stance tend to be fast and often hostile.

I wanted to know whether consumers distinguish between the two, and whether they misjudge how other people feel about each.

<h2><span class="num">02</span> What I did</h2>

<div class="phase">
<h3>Pilot survey <small>260 people</small></h3>
<p>A pilot survey and some early qualitative work suggested that consumers mostly react to whether an initiative seems controversial, while brands draw much finer lines between their programs. That set up the experiments.</p>
</div>

<div class="phase">
<h3>Experiments <small>five studies, about 2,000 participants</small></h3>
<p>Participants predicted support for either CSR or brand activism, for themselves or for the average American. Across studies I used within-subjects, between-subjects and mixed designs, with counterbalanced question order. Within-subjects data went into mixed-effects models with random intercepts per participant. I tested perceived moral legitimacy as the mechanism with SEM and bootstrapped mediation, and political orientation as a moderator. The last study asked people to choose a product, to see whether the effect carried over into a decision.</p>
</div>

<div class="phase">
<h3>Topic model of the literature <small>148 papers, 2000–2025</small></h3>
<p>For the second essay I collected marketing papers on CSR and brand activism published over 25 years. I compared LDA and structural topic models over a range of topic counts and chose a nine-topic solution based on model fit and how interpretable the topics were. Two domain experts labeled the topics.</p>
</div>

<h2><span class="num">03</span> Results</h2>

People predicted that they personally support CSR more than the average American does. Both estimates come from the same population, so the difference is a misprediction. The mediation analysis pointed to moral legitimacy: people see CSR as more legitimate, and that perception predicted support more strongly for themselves than for others. For brand activism there was no overall difference.

{% include figures/csr-pattern.html %}

The brand activism result looked like a null effect until I split the sample by political orientation. Liberal-leaning participants predicted more support for themselves than for others, and conservative-leaning participants predicted less. In the overall average the two groups canceled out.

{% include figures/activism-segments.html %}

```r
# Within-subjects: each participant rates both "self" and "average American"
df_long <- df |>
  pivot_longer(c(dv_self, dv_other), names_to = "target", values_to = "support")

m <- lmer(support ~ political_id * target + (1 | participant), data = df_long)
summary(m)
```
<p class="code-note">The model behind the split, with variable names cleaned up from the analysis script.</p>

In the choice study, people picked the CSR product more often when choosing for themselves than when choosing for someone else.

{% include figures/topics.html %}

In the literature, CSR research spans operations, strategy, finance and stakeholder relationships. Brand activism research sits in a few topics about evaluating a firm’s stance, such as whether it seems authentic and whether the firm has any business speaking on the issue.

<h2><span class="num">04</span> Recommendations</h2>

- Be careful with stated support for CSR. People endorse it for themselves but give it less weight when buying for someone else, for example gifts or workplace purchases.
- The misprediction is about other people’s support, so messages that show how many customers back an initiative are worth testing.
- CSR described in terms of local, concrete outcomes is less likely to be read as political.
- Break brand activism results down by segment before reporting an average, since groups can react in opposite directions.

<h2><span class="num">05</span> Limitations and next steps</h2>

Most of these studies measure predicted support and stated intentions, not purchases, and the choice study used one hypothetical scenario. A field study of real purchases would be the next step, ideally in settings where people buy on behalf of others. I’d also like to test whether showing other customers’ support closes the gap.
