---
title: AI predicts the shapes of proteins accurately enough for researchers to rely on
field: science
date: 2021-07-15
benefit: indirect
evidence: moderate
last_checked: 2026-12-24
---

## What happened

A protein's shape helps explain what it does and how a medicine might act on it. Working one out in the lab is slow: about 100,000 unique proteins had known structures when the paper was published, compared with billions of known sequences [1]. AlphaFold predicts the shape from the sequence.

## Who benefited

Researchers directly: the free database had over a million users by October 2024 [2]. Benefits to patients are still expected and not shown. The date on this entry is when the method was published.

## Evidence

- In CASP14, its typical (median) backbone error was 0.96 Å, compared with 2.8 Å for the next best method [1].
- The free AlphaFold database grew from about 360,000 predictions in 2021 to 200 million, with over a million users by October 2024 [2].
- In a 2022 study of Pfs48/45, a malaria vaccine candidate, researchers used an AlphaFold prediction to complete part of a structure that their X-ray data alone could not resolve [3].
- Demis Hassabis and John Jumper shared half of the 2024 Nobel Prize in Chemistry for protein structure prediction [2].

Later checks support the accuracy result. In one test on 215 recently solved structures, AlphaFold predictions were good enough to help solve 208 of them (97%) from X-ray data [4]. The database held over 214 million predictions by September 2023 [5].

**What this shows:** A major gain in accuracy, and a tool researchers use widely.

## Caveats

- **Not proven:** Better health for patients. The malaria study was laboratory work and did not test a vaccine in people [3].
- Predictions are less accurate for proteins with few known relatives, and for those whose shape depends on contact with other proteins [1].
- Predictions guide experiments and do not replace them.
- User counts show reach, not benefit. They come from EMBL, which hosts the database.
- The review that reports the 215-structure test was written by AlphaFold's makers, although another group ran the test. It also shows that predictions match lab data less closely than structures solved in the lab [4].

## Sources

1. Jumper, J., et al. "Highly accurate protein structure prediction with AlphaFold." *Nature* 596, 583–589, 15 July 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/ (primary)
2. EMBL. "AlphaFold wins Nobel Prize in Chemistry 2024." 9 October 2024. https://www.embl.org/news/science/alphafold-wins-nobel-prize-chemistry-2024/ (news, from the database host)
3. "Structure of the malaria vaccine candidate Pfs48/45 and its recognition by transmission blocking antibodies." *Nature Communications*, 24 September 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9509318 (primary)
4. Kovalevskiy, O., Mateos-Garcia, J., and Tunyasuvunakool, K. "AlphaFold two years on: validation and impact." arXiv, March 2024. https://arxiv.org/pdf/2403.02124 (review by the developer). This is a preprint.
5. Varadi, M., et al. "AlphaFold Protein Structure Database in 2024." *Nucleic Acids Research* 52(D1), 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC10767828/ (primary)
