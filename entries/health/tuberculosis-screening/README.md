---
title: AI can read chest X-rays for tuberculosis as well as or better than human readers
kind: achievement
effect: indirect
field: health
date: 2021
evidence: moderate
last_checked: 2026-12-24
---

# AI can read chest X-rays for tuberculosis as well as or better than human readers

## What happened

AI software scores a chest X-ray for signs of tuberculosis, so that people with high scores can be sent for a confirming test. In 2021 WHO said such software may be used in place of a human reader [1].

## Who benefited

People aged 15 and over being screened for tuberculosis, particularly where radiologists are scarce. In Tamil Nadu, India, 54,410 X-rays were taken in districts using AI, and 341 people were diagnosed [4]. The date on this entry is the year WHO first recommended the software [1].

## Evidence

### Screening with AI found tuberculosis in more people in Tamil Nadu, India

![People screened who were diagnosed with tuberculosis](cases-found-tamil-nadu.svg)

Mobile X-ray screening was compared between districts using AI and districts using conventional screening, from March 2023 to February 2024 [4].

Source: [4] only. Data: [cases-found-tamil-nadu.csv](cases-found-tamil-nadu.csv)

### AI could halve the number of confirming laboratory tests

![Confirming tests needed (lower is better)](tests-needed.svg)

Five commercial products were tried on X-rays from 23,954 people at three screening centers in Dhaka, Bangladesh. All of them kept over 90% of cases while halving the tests, and all significantly outperformed a group of three registered radiologists [3].

Source: [3] only. Data: [tests-needed.csv](tests-needed.csv)

### Six products met WHO's performance standards by 2025

WHO first recommended this kind of software in 2021 on the basis of three products, then arranged an independent evaluation of more [2].

Source: [2] only.

### In Malawi, patients started treatment sooner when AI read their X-rays

![Typical wait before tuberculosis treatment (lower is better)](days-to-treatment-malawi.svg)

This randomized trial at one clinic had 1,462 adults, but the waiting times rest on only 28 people who started treatment: 5 with usual care, 8 with HIV screening and 15 with HIV screening plus AI-read X-rays [5].

Source: [5] only. Data: [days-to-treatment-malawi.csv](days-to-treatment-malawi.csv)

### An independent review found the software similar to human readers, with many false alarms

![People without tuberculosis correctly cleared (specificity)](correctly-cleared.svg)

Researchers pooled data on 3,727 people with symptoms in four countries. When set to catch 90% of cases, each product correctly cleared only about 54–61% of people without the disease [6].

Source: [6] only. Data: [correctly-cleared.csv](correctly-cleared.csv)

## Caveats

- **Not proven:** That it saves lives. The Malawi trial found no difference in deaths [5].
- WHO's 2021 recommendation is conditional, with low certainty of evidence [1]. WHO does not yet recommend the software for children under 15 [2].
- The Dhaka study applied AI to X-rays taken in 2014–2016, so the saving in tests is calculated and was not observed in practice [3].
- Accuracy varies by setting and was lower in older people and people who had tuberculosis before [1][3].
- The software companies supplied their products free but had no role in the study [3].
- The Tamil Nadu study was not randomized, so the districts may have differed in other ways. Five of its authors are listed with the company that makes the software [4].
- The Malawi group also received HIV screening, so the faster treatment is not due to AI alone. Untreated tuberculosis after 56 days was no lower than with usual care (0.5% in both) [5].
- Use is still limited. In a survey from December 2021 to March 2022, 14 of the 42 countries that screened with chest X-rays used this software [7].

## Sources

1. World Health Organization. "WHO consolidated guidelines on tuberculosis, Module 2: Screening." 2021. Recommendation: https://tbksp.who.int/en/node/1317, evidence: https://tbksp.who.int/en/node/1318, summary: https://tbksp.who.int/en/node/1281 (primary)
2. World Health Organization. "Use of computer-aided detection software for tuberculosis screening: WHO policy statement." 10 June 2025. https://www.who.int/publications/i/item/9789240110373 (primary). Only the publication page was read.
3. Qin, Z. Z., et al. "Can artificial intelligence (AI) be used to accurately detect tuberculosis (TB) from chest X-rays?" arXiv, 2021. https://arxiv.org/abs/2006.05509v3 (primary). This is the preprint of the study published in *The Lancet Digital Health*.
4. Frederick, A., et al. "AI-CAD enhances pulmonary TB detection and yield in active case finding." *IJTLD Open* 2(10), 577–582, 10 October 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12517255 (primary)
5. MacPherson, P., et al. "Computer-aided X-ray screening for tuberculosis and HIV testing among adults with cough in Malawi (the PROSPECT study): A randomised trial and cost-effectiveness analysis." *PLOS Medicine*, September 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8459969 (independent, primary)
6. Tavaziva, G., et al. "Chest X-ray Analysis With Deep Learning-Based Software as a Triage Test for Pulmonary Tuberculosis: An Individual Patient Data Meta-Analysis of Diagnostic Accuracy." *Clinical Infectious Diseases*, 21 July 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC9049274 (independent). One author has financial ties to a client of a software maker.
7. "Policies, practices, opportunities and challenges for tuberculosis screening: a global survey of national tuberculosis programmes." 22 July 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12281326/ (independent)
