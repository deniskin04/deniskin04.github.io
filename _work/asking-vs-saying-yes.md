---
title: "Survey experiments and a live A/B test for a nonprofit"
order: 1
thumb: ab
kicker: "Nonprofit partnership · Experimentation"
summary: "Four randomized experiments and a survey on why supporters rarely recruit friends, followed by staged A/B tests of ad copy in a live paid social campaign."
chips: ["Randomized experiments", "Power analysis", "A/B testing", "Mediation", "Survey", "R"]
dek: "A nonprofit’s peer-to-peer campaigns weren’t bringing in new volunteers. I ran the research from the first survey through the live ad tests, including the call to stop the first test and hold back most of the budget."
status: "<strong>Unpublished research.</strong> A paper from this project is in preparation, so I’ve left out the estimates and only describe the direction of the results. I’m glad to go through the full results in person."
glance:
  - label: Role
    value: "Lead researcher on a small academic team, working with the nonprofit’s leadership"
  - label: Partner
    value: "Local chapter of a national nonprofit (anonymized)"
  - label: Methods
    value: "Survey (N = 151), four experiments, bootstrapped parallel mediation, power analysis, two live A/B tests"
  - label: Tools
    value: "Qualtrics, R (tidyverse, PROCESS), Meta Ads Manager"
---

<h2><span class="num">01</span> Background</h2>

The nonprofit wanted more volunteers to come in through its supporters’ social networks. Supporters said they cared about the cause, yet few of them invited friends. Leadership had a fixed ad budget and wanted to know which message to spend it on.

I set it up as two questions. Why do supporters hesitate to ask, and which ad copy gets more people to respond? The first is a question for controlled experiments, the second for a live test.

<h2><span class="num">02</span> What I did</h2>

<div class="phase">
<h3>Survey <small>151 local adults</small></h3>
<p>After a few scoping conversations with leadership, I ran a survey with a measure of willingness to invite others and open-ended questions about why people volunteer. I coded the open-ended answers. Current volunteers mostly wrote about community and the people they volunteer with, and non-volunteers mostly wrote about the mission.</p>
</div>

<div class="phase">
<h3>Randomized experiments <small>student and online panels</small></h3>
<p>In three experiments I randomly assigned people to the role of the person asking or the person being asked, and varied whether the request was for time or money and what kind of event it was. The main studies were preregistered on AsPredicted. I tested two competing mechanisms, focus on the cause and focus on the relationship, with a bootstrapped parallel mediation model.</p>
</div>

<div class="phase">
<h3>Ad copy pretest</h3>
<p>A fourth experiment compared ad copy about the relationship (“volunteer with your friends”) with copy about the cause (“support families in need”) on rated shareability. This gave us the arms for the live test, and I used its effect size in a power analysis to plan the live budget.</p>
</div>

<div class="phase">
<h3>Live A/B tests <small>paid social</small></h3>
<p>Instead of putting the whole budget into one campaign, we ran a small two-arm test first. It didn’t separate the arms, so we stopped there and kept most of the budget. I redesigned the test with five variants, and that version produced a clear winner at a lower total cost than the original plan.</p>
</div>

{% include figures/ab-sequence.html %}

<h2><span class="num">03</span> Results</h2>

People underestimated how willing their friends would be to volunteer. The same gap showed up for joining a friend at an event, and it didn’t show up for donating money.

{% include figures/asking-pattern.html %}

The mediation model explained the gap. People thinking about asking focus on the cause and on how much they’re asking for. People being asked focus on their relationship with the asker, and that focus predicted whether they’d say yes.

{% include figures/mediation.html %}

In the pretest, relationship-framed copy was rated as more shareable than cause-framed copy.

<h2><span class="num">04</span> Recommendations</h2>

- Present the invitation as a plan to do something with a friend instead of a pitch for the mission.
- Mention friends and community in ad copy alongside the cause.
- Run a small test before committing the full budget, and size it for the smallest effect worth acting on.

<h2><span class="num">05</span> Limitations and next steps</h2>

The lab experiments used hypothetical requests, and the field tests covered one organization and measured clicks, not sign-ups. I’d like to repeat the ad test with other nonprofits and track sign-ups through to attendance.
