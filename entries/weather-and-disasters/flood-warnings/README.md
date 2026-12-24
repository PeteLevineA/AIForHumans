---
title: AI flood forecasts give people earlier warnings, but how accurate they are is disputed
kind: achievement
effect: indirect
field: weather-and-disasters
date: 2024-03-20
evidence: early
last_checked: 2026-12-24
lead_chart: accuracy-dispute.csv
---

# AI flood forecasts give people earlier warnings, but how accurate they are is disputed

## What happened

Google built an AI system that forecasts river floods, including on rivers without gauges. At publication, it gave free forecasts in more than 80 countries [1]. In Bihar, India, researchers tested whether trained local volunteers could help the warnings reach more people [2].

**The main claim is disputed.** Other scientists say the forecasts look much less accurate when tested more strictly [5]. Both views are set out below.

## Who benefited

People in flood-prone areas, especially where rivers have few gauges. The field trial covered 319 local council areas in Bihar, India, in the 2022 and 2023 flood seasons [2]. The date on this entry is when the forecast study was published.

## Evidence

### Forecasts of common floods became reliable up to five days ahead

For floods of a size expected once a year, AI forecasts up to five days ahead were more reliable than same-day estimates from the leading global system, GloFAS. For rarer floods (every two or five years) the difference was not statistically significant [1].

Source: [1] only.

### Local volunteers helped the warnings reach more households

![Extra households receiving any alert where volunteers helped](households-reached.svg)

The 2023 result was significant (p < 0.001). The 2022 result was not at the usual 5% level (p = 0.092) [2].

Source: [2] only. Data: [households-reached.csv](households-reached.csv)

### Fewer households were flooded without a warning

![Households flooded without getting an alert (lower is better)](missed-floods.svg)

Among households that received the most alerts, those in volunteer areas also reported spending about 33% less on treating illness than comparison households [2].

Source: [2] only. Data: [missed-floods.csv](missed-floods.csv)

### More households got a false alarm

![Households that got an alert but no flood (lower is better)](false-alarms.svg)

The authors flag this as a risk to people's trust in the warnings [2].

Source: [2] only. Data: [false-alarms.csv](false-alarms.csv)

### In Nigeria, forecasts helped trigger cash before a flood

The charity GiveDirectly used Google's forecasts in Kogi State in 2024. It paid over 4,600 people, and reports that 93% felt better prepared for future floods [3].

Sources: [3], and [4] for criticism of the program.

### Independent scientists found lower accuracy for larger floods

![Accuracy score for five-year floods, 0 to 1 (F1, higher is better)](accuracy-dispute.svg)

Google's team counted a flood as correctly forecast if the timing was within two days. A separate group required the same day, and the score for estimates of current floods fell by more than half. They also judged floods against measured river flows instead of modeled ones, and found that the system caught only about 5–6% of floods expected once in 10 years or more. The AI still did better than GloFAS, but the critics say GloFAS is too weak a comparison to show that a system is ready for use [5].

Sources: [1], [5], which disagree. Data: [accuracy-dispute.csv](accuracy-dispute.csv)

### In a trial with four national weather agencies, AI helped most where data is scarce

The World Meteorological Organization tested Google's model in Czechia, Nigeria, Uruguay and Viet Nam. It found the AI useful in poorly measured rivers, but Czechia's own system was better at short range [6].

Source: [6] only.

### Forecasts now cover areas home to about 700 million people

![People living in areas covered by the forecasts](people-covered.svg)

Coverage reached 100 countries in November 2024 [7]. This counts people who live in covered areas, and not people who were warned or helped.

Sources: [7], [8], [9], all from Google. Data: [people-covered.csv](people-covered.csv)

## Caveats

- **Not proven:** Lives saved or damage avoided. The forecast study did not measure either [1], and the Bihar trial found no economic improvement [2].
- The Bihar trial tested volunteers, not the AI. Both groups had access to the AI forecasts [2].
- Its results are early, from a working paper, and based on what households reported. The health savings apply to a subgroup, although the paper's abstract states them more generally as 30% [2].
- False alarms were more common in the volunteer areas, reaching 8.1% of households against 3.6% [2].
- Many authors of the forecast study work at Google, which runs the system [1].
- The Nigerian results come from the charity's own before-and-after surveys, and they reflect the cash as well as the forecast [3]. A news investigation found that some vulnerable people were left out, and that nearly a third of recipients were paid only after the flood had peaked [4].
- No published reply from Google's team to the 2026 criticism was found.

## Sources

1. Nearing, G., et al. "Global prediction of extreme floods in ungauged watersheds." *Nature* 627, 559–563, 20 March 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC10954541/ (primary)
2. Jagnani, M., and Pande, R. "Forecasting Fate: Experimental Evaluation of a Flood Early Warning System." Working paper, 3 April 2024. https://bpb-us-w2.wpmucdn.com/campuspress.yale.edu/dist/7/2986/files/2024/04/Google_Floods-bcdf49042e23059a.pdf (primary)
3. GiveDirectly. "Flood forecast AI." https://www.givedirectly.org/flood-forecast-ai (primary, self-reported)
4. "GiveDirectly's AI experiment left vulnerable flood victims behind in Nigeria." *The New Humanitarian*, 31 August 2026. https://www.thenewhumanitarian.org/investigations/2026/08/31/givedirectlys-ai-experiment-left-vulnerable-flood-victims-behind-nigeria (news)
5. Li, K., et al. "When are AI models ready for deployment? Reassessing Google's global AI flood forecasting system through the lens of responsible modelling." *Journal of Hydrology X* 30, 100215, 23 February 2026. https://harvest.usask.ca/server/api/core/bitstreams/04dddf91-66a4-44aa-89ea-fe58bbb7beee/content (independent)
6. World Meteorological Organization. "WMO/Google flood forecasting pilot shows AI potential and limitation." 16 December 2026. https://wmo.int/ar/node/39381 (official report summary; Google was a partner)
7. Google. "How we're helping partners with improved and expanded AI-based flood forecasting." 11 November 2024. https://blog.google/technology/ai/expanding-flood-forecasting-coverage-helping-partners/ (from the makers)
8. Google. "How we are using AI for reliable flood forecasting at a global scale." 20 March 2024. https://blog.google/technology/ai/google-ai-global-flood-forecasting/ (from the makers)
9. Google. "Expanding our ML-based flood forecasting." 9 November 2021. https://blog.google/technology/ai/expanding-our-ml-based-flood-forecasting/ (from the makers)
