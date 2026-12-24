---
title: AI alerts from hospital heart tracings were followed by fewer deaths in a randomized trial
kind: achievement
effect: direct
field: health
date: 2024-04-29
evidence: strong
last_checked: 2026-12-24
---

# AI alerts from hospital heart tracings were followed by fewer deaths in a randomized trial

## What happened

AI read patients' electrocardiograms (ECGs) and messaged the doctor when it saw a high risk of death. Patients in the comparison group received usual care [1][3].

## Who benefited

Hospital patients in Taiwan, mainly those the AI flagged as high risk. The trial covered 15,965 patients and 39 physicians, from December 2021 to April 2022 [1][2].

## Evidence

### Fewer patients died within 90 days when doctors received AI alerts

![Deaths within 90 days (lower is better)](deaths-within-90-days.svg)

The difference was statistically significant (hazard ratio 0.83, 95% CI 0.70–0.99). Among patients with a high-risk ECG, the hazard ratio was 0.69 (95% CI 0.53–0.90) [1].

Sources: [1], [2], both on the same trial. Data: [deaths-within-90-days.csv](deaths-within-90-days.csv)

### In the US, a different AI tool helped doctors find more weak hearts

![New diagnoses of a weak heart pump within 90 days](new-diagnoses-us.svg)

A separate team ran a randomized trial with 22,641 primary care patients. New diagnoses rose from 1.6% to 2.1% overall (odds ratio 1.32, 95% CI 1.01–1.61) [4].

Source: [4] only. Data: [new-diagnoses-us.csv](new-diagnoses-us.csv)

## Caveats

- **Not proven:** Why. Flagged patients received more intensive care [1], and an outside expert noted that closer attention may explain the benefit [3]. The result still needs repeating elsewhere.
- The confidence interval for the main result comes close to no effect.
- One country, 90 days of follow-up. Deaths outside the hospital may have been missed [2].
- The institution licensed the algorithm to a company, and several authors may benefit financially [1].
- The US trial measured diagnoses, not deaths, so it supports the usefulness of AI-read ECGs but does not confirm the mortality result. Its algorithm was also licensed to a company [4].

## Sources

1. Lin, C., et al. "AI-enabled electrocardiography alert intervention and all-cause mortality: a pragmatic randomized clinical trial." *Nature Medicine* 30, 1461–1470, 29 April 2024. https://link.springer.com/10.1038/s41591-024-02961-4 (primary). Only the abstract and supporting sections were read.
2. Hsieh, P.-H., et al. "Economic analysis of an AI-enabled ECG alert system: impact on mortality outcomes from a pragmatic randomized trial." *npj Digital Medicine* 8, 348, 11 June 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12152136 (primary)
3. American Heart Association. "Can EKGs read by AI save lives? It's possible, researchers say." 6 November 2023. https://heart.org/en/news/2023/11/06/can-ekgs-read-by-ai-save-lives-its-possible-researchers-say (news, before publication)
4. Yao, X., et al. "Artificial intelligence-enabled electrocardiograms for identification of patients with low ejection fraction: a pragmatic, randomized clinical trial." *Nature Medicine* 27, 815–819, 2021. https://www.nature.com/articles/s41591-021-01335-4 (primary)
