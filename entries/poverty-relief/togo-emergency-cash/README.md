---
title: AI and phone records helped Togo decide who should get emergency cash
kind: achievement
effect: indirect
field: poverty-relief
date: 2020-11
evidence: moderate
last_checked: 2026-12-24
---

# AI and phone records helped Togo decide who should get emergency cash

## What happened

Togo had no full register of who was poor when COVID-19 hit. The government and the charity GiveDirectly used machine learning on mobile phone records, trained on phone surveys, to decide who should receive cash [1].

## Who benefited

More than 138,500 recipients in Togo's poorest cantons [2]. The date on this entry is when the rural program began.

## Evidence

### Phone data missed fewer of the poorest people than the practical alternatives

![Poorest people missed by each method (lower is better)](poorest-people-missed.svg)

The authors compared the methods by simulating them on a survey of 8,915 phone users in the 100 poorest cantons [1].

Source: [1] only. Data: [poorest-people-missed.csv](poorest-people-missed.csv)

### In Afghanistan, phone data worked about as well as a spending survey

![Households correctly classified as very poor or not](accuracy-afghanistan.svg)

An overlapping team tested the idea on 535 phone-owning households. Combining phone and survey data did best [4].

Source: [4] only. Data: [accuracy-afghanistan.csv](accuracy-afghanistan.csv)

### The cash itself helped the people who received it

A randomized trial found that payments improved food security, mental health and how people rated their economic status [3].

Sources: [2], [3], both from the same research group.

### In Bangladesh, a household survey found the poorest people much better than phone data did

![Poor households correctly identified in Bangladesh](poor-households-found-bangladesh.svg)

This later study by an overlapping team tested the methods on 4,820 households with phone records. It concluded that phone data is less accurate but can be the better value in large programs, because it costs almost nothing extra per household [5].

Source: [5] only. Data: [poor-households-found-bangladesh.csv](poor-households-found-bangladesh.csv)

## Caveats

- **Not proven:** That AI caused the gains in wellbeing. Those came from the cash. The targeting study did not measure recipients' lives [1].
- It still missed about half of the poorest people. The authors call the approach "far from perfect" [1].
- A complete social register would have done better, but Togo did not have one [1].
- "Poorest" was itself estimated from survey answers, not from measured spending [1].
- People without a phone risk being left out, and use of phone records raises privacy concerns [1].
- Accuracy falls as the model ages [1].
- In Afghanistan, the method did no better than chance once households without phone data were counted [4].
- **A survey is more accurate where there is time and money for one.** Togo turned to phone data because it had no usable register and needed to act quickly [1][5].
- No evaluation by a fully separate team was found. The studies of this method share authors [1][4][5].

## Sources

1. Aiken, E., et al. "Machine learning and phone data can improve targeting of humanitarian aid." *Nature* 603, 864–870, 16 March 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC8967719 (primary)
2. J-PAL. "Using machine learning and mobile phone data to improve the speed and cost-effectiveness of social protection." https://www.povertyactionlab.org/case-study/using-machine-learning-and-mobile-phone-data-improve-speed-and-cost-effectiveness-social?lang=en (case study)
3. Aiken, E., et al. "Estimating Impact with Surveys versus Digital Traces: Evidence from Randomized Cash Transfers in Togo." NBER working paper 31751. https://nber.org/papers/w31751 (primary). Only the abstract was read.
4. Aiken, E., et al. "Program Targeting with Machine Learning and Mobile Phone Data: Evidence from an Anti-Poverty Intervention in Afghanistan." arXiv, June 2022. https://arxiv.org/pdf/2206.11400 (primary). This is a preprint.
5. Aiken, E., Ashraf, A., Blumenstock, J. E., Guiteras, R. P., and Mobarak, A. M. "Scalable Targeting of Social Protection: When Do Algorithms Out-Perform Surveys and Community Knowledge?" Working paper, June 2025. https://www.jblumenstock.com/files/papers/jblumenstock_targeting_BD.pdf (primary, overlapping team)
