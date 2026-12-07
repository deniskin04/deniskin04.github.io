---
title: "Doing good vs. taking a stand"
order: 1
thumb: csr
kicker: "Dissertation · Experiments + text analytics"
summary: "Five experiments and a 25-year literature topic model show that consumers treat corporate responsibility and brand activism as different things, and misread how much other people support each."
chips: ["5 experiments", "Mediation & moderation", "Segmentation", "Topic modeling", "R"]
takeaway: "Averages hid two opposite segments, so the “no effect” topline was wrong."
dek: "Brands are told to “stand for something,” but most teams lump responsibility programs and activist statements together. My dissertation tested, with two methods at two levels, whether people actually see them the same way."
status: "<strong>Unpublished research.</strong> Manuscripts are in preparation, so this page shares the questions, design and direction of findings only. I’m happy to walk through the full results in conversation."
glance:
  - label: Role
    value: "Lead researcher, end to end (PhD dissertation)"
  - label: Timeline
    value: "2022 – 2026"
  - label: Methods
    value: "Social listening, lab observation, survey, 5 online experiments (≈2,000 participants), structural topic modeling (148 papers)"
  - label: Tools
    value: "Qualtrics, Prolific, R (lme4, emmeans, bruceR · PROCESS, stm, tidyverse)"
outcomes:
  - value: "Not the same thing"
    label: "Consumers judge responsibility programs and activist stances through different lenses"
  - value: "Hidden segments"
    label: "Opposite reactions cancelled out in the average, so segmenting changed the conclusion"
  - value: "A map of the field"
    label: "A 9-theme structure showing where the two practices converge and diverge"
---

<h2><span class="num">01</span> The problem</h2>

Consumers say they want companies to act on social issues, and firms have responded with everything from sustainability programs to public stances on divisive topics. The stakes are asymmetric: online reactions are fast and amplified, and a misjudged stance can cost far more than it earns.

Decision makers kept asking the same questions. **What do people actually mean by “activism”? Which kinds of engagement carry the risk?** Most guidance treated corporate social responsibility (CSR) and brand activism (BA) as interchangeable. My research question: *do consumers judge them differently, and do they misjudge how others see them?*

<h2><span class="num">02</span> Approach</h2>

<div class="phase">
<h3>Discovery <small>qual + secondary data</small></h3>
<p>Two parallel streams. On the brand side I used social listening and media analysis to see how firms communicate. On the consumer side I ran a 20-person observational lab session. I synthesized both into a codebook, then ran a follow-up survey (N = 260) to check whether the patterns held in a broader sample.</p>
<p><strong>Insight:</strong> brands carefully separate their programs, but consumers don’t. Consumers fixate on controversy and lump very different corporate actions together.</p>
</div>

<div class="phase">
<h3>Five controlled experiments <small>≈2,000 participants, online panel</small></h3>
<p>I used within-subject, between-subject and mixed 2 × 2 designs (target: <em>self vs. the average American</em> × initiative: <em>CSR vs. BA</em>) to isolate the misprediction, test moral legitimacy as the mechanism (mediation), check political orientation as a moderator, and see whether the gap reaches a behavioral choice.</p>
</div>

<div class="phase">
<h3>Literature-scale text analysis <small>148 papers, 2000–2025</small></h3>
<p>I built a corpus of marketing papers on both practices and compared LDA and structural topic models across a range of K. I selected a 9-topic solution on fit and interpretability and traced how the topics shifted over time. Domain experts labeled the topics.</p>
</div>

<h2><span class="num">03</span> What I found</h2>

People consistently predicted that **they** support CSR more than the average American does. Since both estimates come from the same population, that gap is a misprediction. The gap came from CSR’s higher perceived *moral legitimacy*. Brand activism showed no overall gap.

{% include figures/csr-pattern.html %}

The flat result for activism was misleading. When I split by political orientation, **liberal-leaning and conservative-leaning participants mispredicted in opposite directions, and the two cancelled out.** Reporting only the topline would have hidden the most important finding.

{% include figures/activism-segments.html %}

The gap also reached behavior. People chose the CSR option more readily when choosing *for themselves* than when choosing *for others*.

{% include figures/topics.html %}

The topic model told the same story at the level of the whole field: CSR looks like an institutionalized practice, while activism is still being argued over.

<h2><span class="num">04</span> Recommendations</h2>

- **Don’t treat stated support as demand.** People endorse CSR for themselves but discount it when deciding for others, such as group, gift or workplace purchases.
- **Close the gap with descriptive norms.** The error is underestimating *others’* support. Showing how many people actually back an initiative is a direct, testable lever.
- **Frame CSR in concrete, nonpartisan terms.** Local benefits and clear stakeholder outcomes keep it from being read as politically coded.
- **Segment before you average activism data.** Opposite reactions can net out to “neutral.” Activism has not earned the moral legitimacy CSR has, so engage cautiously and avoid looking politicized.

<div class="callout">
<p class="eyebrow">What this shows about how I work</p>
<p>I start with qualitative work to reframe a fuzzy question, then use controlled experiments to find the mechanism, and check for subgroups before reporting a topline. The transferable skill is reducing ambiguity in high-visibility, high-risk decisions.</p>
</div>
