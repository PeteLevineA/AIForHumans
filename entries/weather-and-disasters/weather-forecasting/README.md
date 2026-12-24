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

### AI gave the best hurricane track forecasts of 2025 at 12 to 72 hours

The average of Google DeepMind's forecasts beat the US National Hurricane Center's official track forecast at those ranges in the Atlantic, according to a news report on the center's own review [4]. The center called the model "very useful" [5].

Sources: [4], [5].

## Caveats

- **Not proven:** Lives saved or losses avoided because of it. We found no source that measures this.
- The AIFS results come from ECMWF itself. "Up to 20%" is the best case, not the average.
- The AI model works on a coarser grid (28 km, compared with 9 km) [1].
- It tends to smooth out extremes and under-predicts rainfall above 10 mm [2].
- The energy figure is for making a forecast and does not cover training.
- The hurricane result covers one season. The center did as well as or better than leading models on Hurricane Melissa's track, and said that many AI systems did not arrive in time for routine use [5].
- The GraphCast result comes from the model's makers [3].

## Sources

1. ECMWF. "ECMWF's AI forecasts become operational." 25 February 2025. https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational?via=getnews.me (primary)
2. "An update to ECMWF's machine-learned weather forecast model AIFS." arXiv, 2025. https://arxiv.org/pdf/2509.18994 (primary). This is a preprint.
3. Lam, R., et al. "GraphCast: Learning skillful medium-range global weather forecasting." arXiv, 2023. https://pdf.arxiv.org/pdf/2212.12794 (primary). This is a preprint of the paper in *Science*.
4. The Weather Channel. "2025 Hurricane Forecasts Continued To Improve, NHC Report Finds." 31 March 2026. https://weather.com/storms/hurricane/news/2026-03-31-national-hurricane-season-performance-report (news)
5. National Hurricane Center. "2025 NHC Verification Report Preview, Atlantic Basin." https://www.nhc.noaa.gov/pdf/NHC_Verification_Report_2025_Preview.pdf (primary)
