# Entries

Each entry records one case where AI has already helped or harmed people. Achievements and detriments are listed separately. Among the achievements, three are direct benefits (hospital ECG alerts, tutoring support and the speech implant). The rest are indirect: people got a better tool or service, and later effects on their lives were not shown. Files follow the [entry template](TEMPLATE/README.md). Each entry has its own folder, with a CSV and a chart for each main claim that has numbers to compare.

## Achievements

| Entry | Date | Who benefited | Strength of evidence |
| --- | --- | --- | --- |
| [Breast cancer screening](health/breast-cancer-screening/README.md) | 2021–2026 | Women screened in Sweden | Randomized trial, patient outcome |
| [Hospital ECG alerts](health/ecg-mortality-alerts/README.md) | 2021–2024 | Hospital patients in Taiwan | Randomized trial, patient outcome |
| [Diabetic eye exams for young people](health/diabetic-eye-exams/README.md) | 2024 | Young people with diabetes in Baltimore | Small randomized trial, access to care |
| [Tutoring support](education/tutoring-support/README.md) | 2024 | US school students | Randomized trial, short-term learning (preprint) |
| [Emergency cash in Togo](poverty-relief/togo-emergency-cash/README.md) | 2020–2022 | People in Togo's poorest cantons | Real program; targeting measured by simulation |
| [Speech restored by a brain implant](accessibility/speech-neuroprosthesis/README.md) | 2023–2026 | One man with ALS | Two studies of the same man |
| [Tuberculosis screening](health/tuberculosis-screening/README.md) | 2021–2025 | People screened for tuberculosis | Accuracy studies, a WHO recommendation, and field studies in India and Malawi |
| [Flood warnings](weather-and-disasters/flood-warnings/README.md) | 2022–2024 | People in flood-prone areas | Forecast accuracy, which is disputed; early field trial of outreach |
| [Weather forecasting](weather-and-disasters/weather-forecasting/README.md) | 2025 | National weather services and their users | Measured forecast accuracy, weaker for record extremes |
| [Protein structure prediction](science/protein-structure-prediction/README.md) | 2020–2024 | Researchers | Blind accuracy test, independent checks and wide use |
| [Nazca geoglyphs](culture/nazca-geoglyphs/README.md) | 2022–2025 | Archaeologists | Field survey, reported by the team that did it |

## Detriments

| Entry | Date | Who was harmed | Strength of evidence |
| --- | --- | --- | --- |
| [Job losses](work/ai-job-losses/README.md) | 2022–2026 | US workers, especially those in their early twenties | Employers' stated reasons and payroll data; AI's role is disputed |
| [AI-assisted cyberattacks](safety/ai-assisted-cyberattacks/README.md) | 2025–2026 | People claiming benefits in Kansas, and others whose data or money was taken | Official and company reports; AI's role is unproven in some cases |
| [Data center pollution](environment/data-center-pollution/README.md) | 2018–2026 | People near an AI data center's gas turbines, and the climate | One satellite study and national estimates; health effects not measured |

## How the sources were read

Sources were opened in December 2026 through a tool that extracts text from web pages, sometimes from a stored copy. Each entry says where only an abstract, a summary or a preprint could be read. Check figures against the original before quoting them elsewhere.

## Considered and left out

Cases that came close but don't meet [the scope rules](../README.md#does-it-belong-here), and any entries removed later, are listed here with the reason.

- **AI-assisted colonoscopy.** Trials show more adenomas found, but [a meta-analysis of 21 trials](https://www.pubmed.gov/37639719/) found no increase in advanced adenomas and more unnecessary polyp removal. The effect on cancer is unknown.
- **Sepsis alerts (TREWS).** Lower mortality was reported, but the study was not randomized, and [a published commentary](https://pmc.ncbi.nlm.nih.gov/articles/PMC9512693) notes that quick responses may reflect better-resourced care teams.
- **Microsoft 365 outage and US flight stoppage, November 2026.** Both were widely blamed on AI. Microsoft said its outage was unrelated to AI agents, and the head of the US aviation regulator said there was "zero evidence" of an AI link, [according to the International Business Times](https://www.ibtimes.co.uk/microsoft-outage-faa-ground-stop-not-caused-ai-1832941). Investigations were not final at the time.
