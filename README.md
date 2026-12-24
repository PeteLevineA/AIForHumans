# What AI Has Done for Us

A record of what AI has done for humanity so far. Browse it at [whataihasdoneforus.netlify.app](https://whataihasdoneforus.netlify.app/).

It collects specific cases where AI has already helped people, with the evidence for each. It also records detriments, cases where AI has harmed people, and holds them to the same standard. It covers what has happened, not what AI might do one day. It is not a verdict on whether AI is good or bad overall.

## Entries

The [index](entries/README.md) lists every entry. Each has its own folder, grouped by field, with its sources and caveats. Where there are numbers, each main claim has a CSV and a simple chart, so you can check it yourself. See [the Nazca geoglyphs](entries/culture/nazca-geoglyphs/README.md) for an example.

To add one, copy [the template](entries/TEMPLATE) and follow [CONTRIBUTING.md](CONTRIBUTING.md).

## Does it belong here?

An achievement or detriment qualifies if the answer to all five questions is yes:

1. **Is it AI?** A system that learned from data, or that reasons or plans, did a meaningful part of the work.
2. **Has it happened?** It has been used on a real problem, beyond a demonstration or benchmark.
3. **Did it help or harm people?** You can name who was affected and what got better or worse for them.
4. **Can you show it?** At least one primary source reports the result.
5. **Did the AI make a difference?** The source compares the result with what happened without the AI, or explains what the AI contributed.

### What counts as AI

- **Counts:** machine learning of any kind, including image recognition, forecasting models and chatbots, and older rule-based systems built to make expert judgments or plans.
- **Doesn't count:** ordinary software, fixed formulas, simple statistics and automation that only repeats set steps, even if it is sold as AI.

People can have done most of the work. The entry must say what the AI did and what people did.

### What counts as a benefit

A benefit is a real improvement for people, such as better health, safety, income, learning, access or knowledge. Each entry must say which kind it shows:

- **Direct:** people's lives changed, such as fewer deaths or a restored ability to communicate.
- **Indirect:** people got a better tool or service, such as a more accurate forecast or a discovery that other researchers use. The entry must not claim the later benefits, such as lives saved, unless a source measured them.

Helping one person counts, and so does helping a small group. These don't count on their own:

- the number of users or downloads
- money raised, company profits or lower costs that reach nobody else
- a high score by an AI system on a test or benchmark
- a prize or a product launch

If the harm found could cancel out the benefit, don't list the case as an achievement until better evidence settles it.

### What counts as a detriment

A detriment is a real harm to people that AI caused or made worse, such as injury, a wrongful arrest, lost income, unfair treatment or a loss of privacy. A feared or predicted harm doesn't count, and neither does an error that was caught before it affected anyone.

Record a harm as its own entry when it meets the five questions by itself. If it is a side effect of an achievement, put it in that entry's caveats. Label harms direct or indirect in the same way as benefits.

### What evidence an entry needs

- **At least one primary source** that reports the result: a study, trial, official report or dataset. News articles and press releases can add context but are not enough alone.
- **More than one source wherever possible**, ideally including one from people who didn't build, sell or fund the system. If a claim rests on one source, say so beside it.
- **A source for every figure and factual claim**, opened and read by the person who wrote the entry. If you could read only an abstract or a preprint, say so.
- **Who did the measuring.** A result reported only by the people who built or sell the system can be included, but the entry must say so.
- **The strength of the evidence.** Label every entry `strong`, `moderate` or `early`. Weaker evidence is allowed if it is labeled. [CONTRIBUTING.md](CONTRIBUTING.md#details-at-the-top-of-the-file) defines the three levels.
- **The data behind the claims.** Each main claim with numbers to compare gets its own CSV file and a simple chart that shows the benefit or harm over time, or its impact. Name the source of each number, so a reader can check the claim.

### Examples

These are made up to show how the rules work.

| Case | Belongs? | Why |
| --- | --- | --- |
| In a trial, a clinic using AI to read scans found more cancers than one without it, with no more false alarms | Yes | Real use, a measured improvement and a comparison |
| Biologists used an AI model's predictions to complete a published discovery | Yes | An indirect benefit. The entry can't claim that patients were helped |
| An AI system beats doctors on a set of exam questions | No | A test score, with nobody helped yet |
| A company says its chatbot has helped millions of people learn | No | A user count, with no primary source showing that they learned |
| An official inquiry found that people lost benefits they were owed because an AI system wrongly flagged them | Yes, as a detriment | Real use, a documented harm and a primary source |
| An AI-designed medicine is about to be tested in people | Not yet | The benefit to patients is still a hope |

## Caveats and disputed claims

**Every entry needs at least one caveat.** Cover what the evidence does not show, any harm or cost, who paid for the work, and whether anyone independent has confirmed it.

**If experts disagree**, describe both sides, cite each one and don't pick a winner. Claim only the part of the benefit or harm that the evidence still supports. If the main claim is in doubt, say so at the top of the entry.

**If a claim falls apart**, because its source was retracted or stronger evidence contradicts it, remove the entry and record what was removed and why in [the index](entries/README.md#considered-and-left-out).

**To challenge an entry**, open an issue or a pull request with a source.

## The website

[The website](https://whataihasdoneforus.netlify.app/) is built from the files in `entries/`, so a new or changed entry appears there once it is merged into `main`. Its code is in [`site`](site), and Netlify's settings are in [`netlify.toml`](netlify.toml). To run it yourself, with Node 22.23.4 or later in the 22 series:

```
cd site
npm ci
npm run dev
```

If an entry is missing a section or cites a source that isn't in its list, the build stops and names the file, and the live site stays as it was.

## License

Copyright (c) 2026 Peter Levine

- **Written content and data** in this repository are licensed under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/) (CC BY 4.0). You may share and adapt them, including commercially, as long as you give credit, link to the license, and say if you made changes. The full text is in [LICENSE-CONTENT](LICENSE-CONTENT).
- **Code** in this repository is licensed under the [MIT License](LICENSE).

Quotations, images, and other material from third parties remain under their own terms.

To give credit, you can use:

> "What AI Has Done for Us" by Peter Levine, https://github.com/PeteLevineA/AIForHumans, licensed under CC BY 4.0.
