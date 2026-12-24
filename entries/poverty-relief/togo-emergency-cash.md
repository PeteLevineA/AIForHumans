# Finding people who needed emergency cash in Togo

- **Date:** Rural payments began November 2020; targeting study published March 2022
- **Who benefited:** More than 138,500 recipients in Togo's poorest cantons
- **Evidence:** A real aid program. Targeting accuracy was simulated on survey data; a separate randomized trial measured the effect of the cash

## What happened

Togo had no full register of who was poor when COVID-19 hit. The government and the charity GiveDirectly used machine learning on mobile phone records, trained on phone surveys, to decide who should receive cash.

## Measured result

Share of the poorest people who would be missed by each method in the rural program:

| Method | Missed |
| --- | --- |
| Phone data with machine learning | 53% |
| Best possible choice of occupations | 59% |
| Choosing by prefecture | 61% |
| Choosing by canton | 67% |
| Occupation, as first used by the program | 78% |

A separate randomized trial found that the cash improved food security, mental health and how people rated their economic status.

## Proven and not proven

- **Proven:** The method was used to pay people at scale, and it missed fewer poor people than the practical alternatives in the simulation.
- **Not proven:** That AI caused the gains in wellbeing. Those came from the cash. The targeting study did not measure recipients' lives.

## Caveats

- It still missed about half of the poorest people. The authors call the approach "far from perfect".
- A complete social register would have done better, but Togo did not have one.
- "Poorest" was itself estimated from survey answers, not from measured spending.
- People without a phone risk being left out, and use of phone records raises privacy concerns.
- Accuracy falls as the model ages.

## Sources

- Aiken et al., *Nature* 603:864–870 (2022), [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8967719).
- [J-PAL case study](https://www.povertyactionlab.org/case-study/using-machine-learning-and-mobile-phone-data-improve-speed-and-cost-effectiveness-social?lang=en): number of recipients.
- Aiken et al., "Estimating Impact with Surveys versus Digital Traces", [NBER working paper 31751](https://nber.org/papers/w31751): effect of the cash. Later published in the *Journal of Development Economics*, which was not opened.
