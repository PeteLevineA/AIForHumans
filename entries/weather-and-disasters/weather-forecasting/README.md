---
title: AI weather forecasts now run daily and beat physics-based forecasts on many measures
kind: achievement
effect: indirect
field: weather-and-disasters
date: 2025-02-25
evidence: moderate
last_checked: 2026-12-24
---

# AI weather forecasts now run daily and beat physics-based forecasts on many measures

## What happened

ECMWF began running an AI forecasting system, AIFS, every day alongside its established physics-based model. Its forecasts are openly available [1].

## Who benefited

National weather services in the 35 states that work with the European Centre for Medium-Range Weather Forecasts (ECMWF) [1]. People who rely on those forecasts are expected to benefit, but no source here measures it.

## Evidence

### ECMWF's AI model beats its physics-based model on many measures

The center reports gains of up to 20%, including on the tracks of tropical cyclones, and says each forecast uses about 1,000 times less energy [1]. An updated version from August 2025 stays as accurate for 12 to 24 hours longer in medium-range forecasts of upper-air pressure patterns and temperature in the Northern Hemisphere [2].

Sources: [1], [2], both from ECMWF.

### A different AI model beat the same physics-based model on 90% of measures

![GraphCast against the physics-based model on 1,380 accuracy measures](graphcast-accuracy-measures.svg)

Google DeepMind compared its GraphCast model with ECMWF's high-resolution forecast [3].

Source: [3] only. Data: [graphcast-accuracy-measures.csv](graphcast-accuracy-measures.csv)

### In 2025, an AI model gave the best Atlantic hurricane track forecasts up to four days ahead

![Average error in hurricane position three days ahead (lower is better)](hurricane-track-error-3-days.svg)

These figures come from the US National Hurricane Center, which worked with Google DeepMind on the model [7]. DeepMind's average error was lower than the official forecast at every range from 12 to 96 hours [4].

Source: [4] only. Data: [hurricane-track-error-3-days.csv](hurricane-track-error-3-days.csv)

### Five days ahead, the official forecast was slightly better

![Average error in hurricane position five days ahead (lower is better)](hurricane-track-error-5-days.svg)

The AI and the European physics-based model were close behind [4].

Source: [4] only. Data: [hurricane-track-error-5-days.csv](hurricane-track-error-5-days.csv)

## Caveats

- **Not proven:** Lives saved or losses avoided because of it. We found no source that measures this.
- The AIFS results come from ECMWF itself. "Up to 20%" is the best case, not the average.
- The AI model works on a coarser grid (28 km, compared with 9 km) [1].
- It tends to smooth out extremes and under-predicts rainfall above 10 mm [2].
- The energy figure is for making a forecast and does not cover training.
- The hurricane result covers one season and leaves out its first two storms, when the AI was not yet available [4]. The center did as well as or better than leading models on Hurricane Melissa's track, and said that many AI systems did not arrive in time for routine use [5].
- The GraphCast result comes from the model's makers [3].
- **AI is worse at record-breaking weather.** An independent study found that ECMWF's physics-based model beat leading AI models on record heat, cold and wind, because the AI models underestimated how extreme they would be. The authors advise running both kinds side by side [6].

## Sources

1. ECMWF. "ECMWF's AI forecasts become operational." 25 February 2025. https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational?via=getnews.me (primary)
2. "An update to ECMWF's machine-learned weather forecast model AIFS." arXiv, 2025. https://arxiv.org/pdf/2509.18994 (primary). This is a preprint.
3. Lam, R., et al. "GraphCast: Learning skillful medium-range global weather forecasting." arXiv, 2023. https://pdf.arxiv.org/pdf/2212.12794 (primary). This is a preprint of the paper in *Science*.
4. National Hurricane Center. "Forecast Verification Report, 2025 Hurricane Season." March 2026. https://www.nhc.noaa.gov/verification/pdfs/Verification_2025.pdf (primary)
5. National Hurricane Center. "2025 NHC Verification Report Preview, Atlantic Basin." https://www.nhc.noaa.gov/pdf/NHC_Verification_Report_2025_Preview.pdf (primary)
6. Zhang, Z., et al. "Numerical models outperform AI weather forecasts of record-breaking extremes." *Science Advances*, 2026. https://arxiv.org/html/2508.15724v1 (independent). The preprint was read. Publication details: https://www.kit.edu/kit/english/pi_2026_040_physics-based-weather-models-more-reliable-than-ai-for-extreme-events.php
7. National Weather Service. News item on AI hurricane forecasting. https://www.weather.gov/news/261102-AI-Hurricane-Forecasting (official)
