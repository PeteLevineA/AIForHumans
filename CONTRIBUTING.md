# Adding an entry

Each achievement is one Markdown file, stored by field:

```
entries/
  TEMPLATE.md
  culture/
    nazca-geoglyphs.md
```

1. Copy the template, creating the field's folder if it doesn't exist yet:

   ```
   mkdir -p entries/health
   cp entries/TEMPLATE.md entries/health/short-name.md
   ```

2. Fill in every section and delete the comments. [The Nazca entry](entries/culture/nazca-geoglyphs.md) shows a finished one.
3. Open a pull request.

## Fields

Use the field where people benefited most, and put the entry in one field only.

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
| `culture` | History, languages, the arts |

If nothing fits, suggest a new field in your pull request.

## Details at the top of the file

| Line | What to write |
| --- | --- |
| `title` | What AI did, in one plain sentence. Put it in quotes if it contains a colon. |
| `field` | The folder name |
| `date` | When it happened or was published, as `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Say which in the text if it isn't obvious. |
| `evidence` | `strong`, `moderate` or `early` |
| `last_checked` | The day you last opened every source, as `YYYY-MM-DD` |

Evidence levels describe how well the benefit is shown, not how important it is:

- **strong**: measured in real use by a randomized trial, or confirmed by at least two independent groups
- **moderate**: measured in real use, but by one study or only by the people who built or ran it
- **early**: works in tests, or is in use without a measured benefit

## Rules

- Give a numbered source for every figure and factual claim, and open each source yourself. Include at least one primary source. If you could read only an abstract or a preprint, say so after that source.
- Leave out a claim you can't source. If you include your own inference, mark it *Unconfirmed* and say why.
- Include at least one caveat, and credit the people involved as well as the AI.
- Write in your own words. Entries are published under [CC BY 4.0](LICENSE-CONTENT), so don't paste in text from sources.
