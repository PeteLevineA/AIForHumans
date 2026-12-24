# AIForHumans

A public record of what AI has done for people, for better or worse. Its value depends on readers being able to check every claim, so evidence comes before everything else.

Follow the steps and rules in the contributing guide, which is part of these instructions:

@CONTRIBUTING.md

The README says what belongs in the record. Read it before you decide whether something qualifies:

@README.md

## Before you write an entry

- Check `entries/` for one that already covers it, and update that one instead.
- Check the case against the five questions in the README. If any answer is no, don't write the entry. Tell the user which one failed.
- Find the primary source first. If you can't find one, don't write the entry. Tell the user what is missing.
- Record who took each measurement, who paid for it, and what the result was compared with.
- Then look for independent sources: replications, reviews, official statistics, and critics as well as supporters. If you find none, say so in the entry's caveats.

## Achievements and detriments

Hold both to the same standard. Don't soften a detriment or inflate an achievement, and don't accept weaker evidence for either. Search for evidence against the claim as well as for it, and report what you find. A harm that has really happened gets its own entry with `kind: detriment`. A side effect of an achievement goes in that entry's caveats.

## Numbers

- Give every main claim that has numbers its own CSV and chart. Several per entry is normal.
- Copy each number from a source you opened. Never estimate, fill in or recall one from memory. If you calculated it, say how in the `note` column.
- Never edit an SVG chart by hand. Change the CSV and run `python3 tools/make_charts.py`.

## Before you open a pull request

1. Reopen every source and compare each number in the text and the CSV files with it.
2. Run `python3 tools/make_charts.py` and fix anything it reports.
3. Look at each chart and check that it supports the claim above it.
4. Check that `kind`, `effect` and `evidence` match the definitions, and that the entry is in `entries/README.md`.
5. In the pull request, list any claim that rests on one source and anything you couldn't confirm.
