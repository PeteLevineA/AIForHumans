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

### Heart attack patients in Taiwan reached the treatment room about nine minutes sooner

![Time to reach the treatment room after a heart attack (lower is better)](time-to-heart-attack-treatment.svg)

The ARISE trial, with about 43,000 patients, paired AI with ECG testing to spot heart attacks [5]. A later review describes it as randomized [7].

Sources: [5], a conference report, and [7]. Data: [time-to-heart-attack-treatment.csv](time-to-heart-attack-treatment.csv)

### In Nigeria, AI with a stethoscope found more weak hearts, but AI with a standard ECG did not clearly do so

![Weak heart pump found in pregnant or recently pregnant women](heart-weakness-nigeria.svg)

A randomized trial in six hospitals covered 1,195 women [6]. The stethoscope result was significant. The standard ECG result was not.

Source: [6] only. Data: [heart-weakness-nigeria.csv](heart-weakness-nigeria.csv)

## Caveats

- **Not proven:** Why. Flagged patients received more intensive care [1], and an outside expert noted that closer attention may explain the benefit [3]. The result still needs repeating elsewhere.
- The confidence interval for the main result comes close to no effect.
- One country, 90 days of follow-up. Deaths outside the hospital may have been missed [2].
- The institution licensed the algorithm to a company, and several authors may benefit financially [1].
- The US trial measured diagnoses, not deaths, so it supports the usefulness of AI-read ECGs but does not confirm the mortality result. Its algorithm was also licensed to a company [4].
- No second trial has been found that confirms the fall in deaths. A 2025 review says there are very few examples of AI-read ECGs directly improving outcomes [7].

## Sources

1. Lin, C., et al. "AI-enabled electrocardiography alert intervention and all-cause mortality: a pragmatic randomized clinical trial." *Nature Medicine* 30, 1461–1470, 29 April 2024. https://link.springer.com/10.1038/s41591-024-02961-4 (primary). Only the abstract and supporting sections were read.
2. Hsieh, P.-H., et al. "Economic analysis of an AI-enabled ECG alert system: impact on mortality outcomes from a pragmatic randomized trial." *npj Digital Medicine* 8, 348, 11 June 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12152136 (primary)
3. American Heart Association. "Can EKGs read by AI save lives? It's possible, researchers say." 6 November 2023. https://heart.org/en/news/2023/11/06/can-ekgs-read-by-ai-save-lives-its-possible-researchers-say (news, before publication)
4. Yao, X., et al. "Artificial intelligence-enabled electrocardiograms for identification of patients with low ejection fraction: a pragmatic, randomized clinical trial." *Nature Medicine* 27, 815–819, 2021. https://www.nature.com/articles/s41591-021-01335-4 (primary)
5. American College of Cardiology. "New Studies Showcase Potential For AI at the Bedside." November 2023. https://www.acc.org/latest-in-cardiology/articles/2023/11/08/20/14/mon-11am-combo-ai-aha-2023 (news). The trial's own paper was not opened.
6. Adedinsewo, D. A., et al. "Artificial intelligence guided screening for cardiomyopathies in an obstetric population: a pragmatic randomized clinical trial." *Nature Medicine*, 2 September 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC11485252/ (primary). Several authors have ties to companies that sell such tools.
7. "Artificial Intelligence-Enabled Electrocardiography in Practice: A State-of-the-Art Review." *Korean Circulation Journal*. https://e-kcj.org/DOIx.php?id=10.4070%2Fkcj.2025.0486 (independent)
