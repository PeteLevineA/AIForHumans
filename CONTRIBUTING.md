# Adding an entry

Each achievement or detriment has its own folder, stored by field. It holds the entry, plus a CSV and a chart for each main claim that has numbers:

```
entries/
  TEMPLATE/
  culture/
    nazca-geoglyphs/
      README.md
      known-geoglyphs.csv
      known-geoglyphs.svg
      discovery-rate.csv
      discovery-rate.svg
      ...
```

Before you start, check that the case passes [the five questions in the README](README.md#does-it-belong-here). If it doesn't, don't write the entry. If it came close, add it to [Considered and left out](entries/README.md#considered-and-left-out) with the reason.

1. Copy the template folder, creating the field's folder if it doesn't exist yet:

   ```
   mkdir -p entries/health
   cp -r entries/TEMPLATE entries/health/short-name
   ```

2. Replace the sample CSV with one CSV for each claim, named after what it shows. Then draw the charts. This needs Python 3.9 or later and nothing else:

   ```
   python3 tools/make_charts.py
   ```

3. Fill in every section of the entry's `README.md` and delete the comments. [The Nazca entry](entries/culture/nazca-geoglyphs/README.md) shows a finished one.
4. Add the entry to [the index](entries/README.md).
5. Open a pull request.

## Fields

Use the field where people were affected most, and put the entry in one field only.

| Folder | Covers |
| --- | --- |
| `health` | Medicine, diagnosis, drug discovery, public health |
| `science` | Research tools and discoveries |
| `environment` | Climate, energy, wildlife, farming |
| `weather-and-disasters` | Forecasts, warnings, emergency response |
| `poverty-relief` | Aid and access to money or basic services |
| `safety` | Transport, fraud and crime prevention |
| `accessibility` | Tools for disabled people, translation |
| `education` | Teaching and learning |
| `work` | Jobs, pay and working conditions |
| `culture` | History, languages, the arts |

If nothing fits, suggest a new field in your pull request.

## Details at the top of the file

| Line | What to write |
| --- | --- |
| `title` | What AI did, in one plain sentence. Put it in quotes if it contains a colon. |
| `kind` | `achievement` or `detriment` |
| `effect` | `direct` if people's lives changed, such as fewer deaths. `indirect` if people got a better tool, service or discovery, or a worse one. Don't claim later effects on lives unless a source measured them. |
| `field` | The folder name |
| `date` | When it happened or was published, as `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Say which in the text if it isn't obvious. |
| `evidence` | `strong`, `moderate` or `early` |
| `last_checked` | The day you last opened every source, as `YYYY-MM-DD` |
| `lead_chart` | Optional. The CSV whose chart stands for the entry in the website's list and link previews, such as `discovery-rate.csv`. Without it, the first chart is used. Pick one that matches the title. |

Evidence levels describe how well the benefit or harm is shown, not how important it is:

- **strong**: measured in real use by a randomized trial, or confirmed by at least two independent groups
- **moderate**: measured in real use, but by one study or only by the people who built or ran it
- **early**: in real use, but the effect has been measured only in tests or not directly

## Sources

- Give a numbered source for every figure and factual claim, and open each source yourself.
- Include at least one primary source, such as a paper, trial, official report or dataset.
- Back each main claim with two or more sources wherever they exist, ideally including one from people who didn't build, sell or fund the system. News that repeats a study's numbers does not confirm them.
- If a claim rests on one source, say so beside it.
- If a result was measured only by the people who built or sell the system, say so.
- If you could read only an abstract or a preprint, say so after that source.

## Numbers and charts

Each CSV holds the numbers for one claim, one row per value. The chart gets the same name, so `discovery-rate.csv` becomes `discovery-rate.svg`.

| Column | What to write |
| --- | --- |
| `measure` | What was measured, the same on every row. It becomes the chart's title, so add "(lower is better)" where a smaller number is the good result. |
| `group` | What the value belongs to, such as `With AI` or `Without AI`. For change over time, use a four-digit year. |
| `value` | A plain number, zero or more, with no commas or symbols |
| `unit` | Such as `percent` or `hours`, the same on every row |
| `source` | The link where the number appears. If several sources give it, list them all with spaces between. |
| `note` | Anything a reader should know about the number. It can be empty. |

Put quotes around any text that contains a comma.

If every group is a year, the chart is a line. Otherwise it is a bar chart. Run the script again whenever a CSV changes. A single number with nothing to compare it with belongs in the text, not in a CSV.

Use only numbers from your sources. Don't estimate missing years to fill in a line.

## Other rules

- Leave out a claim you can't source. If you include your own inference, mark it *Unconfirmed* and say why.
- Include at least one caveat, and say what people did as well as what the AI did.
- If experts disagree or a claim falls apart, follow [Caveats and disputed claims](README.md#caveats-and-disputed-claims).
- Write in your own words. Entries are published under [CC BY 4.0](LICENSE-CONTENT), so don't paste in text from sources.
