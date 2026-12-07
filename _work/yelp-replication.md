---
title: "Competition and online reviews: a national replication"
order: 3
thumb: curve
kicker: "Econometrics · Replication study"
summary: "A replication of a published single-city study on 3.76 million Yelp reviews across 612 U.S. cities, with negative binomial panel models and a selection correction."
chips: ["Panel data", "Count models", "Zero-inflation", "Selection correction", "Fuzzy matching", "R", "Stata"]
dek: "A published study found that restaurants get the most online reviews at a moderate level of nearby competition. It used data from one metro area. For an applied econometrics seminar I tested whether the pattern held across the country, using the newer public Yelp dataset."
privacy_note: "Built on the public Yelp Open Dataset and Census data. Written for a graduate econometrics seminar; not published."
glance:
  - label: Role
    value: "Sole author (graduate econometrics seminar)"
  - label: Data
    value: "3.76M reviews of 38,454 restaurants in 612 cities, 205 months, joined to Census demographics by postal code"
  - label: Methods
    value: "Negative binomial models with time fixed effects, polynomial terms, zero-inflated negative binomial, probit first stage with inverse Mills ratio, likelihood-ratio tests"
  - label: Tools
    value: "Python (pandas, Feather) for the raw JSON, R (tidyverse, MASS, pscl, stringdist, ivreg), Stata"
---

<h2><span class="num">01</span> Background</h2>

Liu, Steenkamp and Zhang (2018) showed that the number of reviews a restaurant gets has an inverted-U relationship with how many competitors are nearby (density) and how many of them serve the same cuisine (product agglomeration). Their data covered one metro area. I wanted to know whether the result holds with more recent data from many cities, which matters for anyone using review volume as a demand signal.

<h2><span class="num">02</span> What I did</h2>

<div class="phase">
<h3>Building the panel</h3>
<p>The public Yelp dataset has about 7 million reviews of 150,000 businesses. I converted the raw JSON to Feather files with pandas, filtered to restaurants, and built a restaurant-by-month panel of review counts. Yelp city names are typed by users, so “St. Louis”, “Saint Louis” and “St Louis” all appear. I grouped candidate spellings with approximate string matching, kept the groups with low cosine string distance, and confirmed each match with postal codes. I then joined Census demographics by postal code, and hand-coded 835 Yelp categories into seven cuisine types to compute product agglomeration.</p>
</div>

```r
# Yelp city names are user input: "St. Louis", "Saint Louis", "St Louis"
cities <- unique(df$city)
groups <- lapply(cities, agrep, cities, value = TRUE)
groups <- unique(groups[lengths(groups) > 1])
spread <- sapply(groups, \(g) {
  mean(stringdist::stringdistmatrix(g, g, method = "cosine"))
})
matches <- groups[spread < 0.21]  # then checked against postal codes
```
<p class="code-note">City matching, condensed from the data-prep script.</p>

<div class="phase">
<h3>Models</h3>
<p>Review counts are overdispersed, so I used negative binomial instead of Poisson regression, with time fixed effects and quality lagged three months so it isn’t driven by the same shocks as review volume. I compared quadratic, cubic and quartic terms for both agglomeration measures with likelihood-ratio tests, to check whether the curve really is an inverted U or something less regular.</p>
</div>

<div class="phase">
<h3>Selection correction</h3>
<p>Restaurants with check-in data may differ from those without it. Following the original paper, I built an instrument for the probability of having check-in data from cuisine type and price tier, fit a probit first stage and added the inverse Mills ratio to the main model. The full fixed-effects model wouldn’t converge on 3.3 million restaurant-months, so I fit it on a subsample and switched to a zero-inflated negative binomial, with missing check-in data as the zero condition. That version converged and fit better than the alternatives.</p>
</div>

```r
first_stage <- glm(
  has_checkin ~ price_tier + pop + median_age + median_income +
                type + checkin_iv,
  family = binomial(link = "probit"), data = df)
xb  <- predict(first_stage)
df$imr <- dnorm(xb) / pnorm(xb)   # inverse Mills ratio

zinb <- pscl::zeroinfl(
  reviews ~ poly(density, 4, raw = TRUE) + poly(product, 4, raw = TRUE) +
            quality_lag3 * (density + product) + checkins + price_tier +
            time_elapsed + I(time_elapsed^2) + pop + median_income + median_age +
            avg_edu + type + factor(month) + imr
          | has_checkin + imr,
  dist = "negbin", data = df)
```
<p class="code-note">Selection correction and the final model, with variable names cleaned up.</p>

<h2><span class="num">03</span> Results</h2>

{% include figures/replication-scorecard.html %}

The product agglomeration result replicated: review volume peaks at a moderate share of same-cuisine competitors. The density result only partly replicated. It held in the simpler models, but in the full model review volume kept rising with the number of restaurants in a city. One likely reason is that I measured density at the city level, where the original used postal codes, so my density values are much larger and less local.

<h2><span class="num">04</span> Limitations and next steps</h2>

The national dataset is spread thinner per city and per month than the original single-city data, and compute limits meant the full model ran on a subsample. I also left out the original paper’s third measure, temporal agglomeration, which may be correlated with density. Next steps would be measuring density within postal codes or a fixed radius, and adding review length or sentiment, since more reviews aren’t necessarily good reviews.
