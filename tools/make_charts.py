#!/usr/bin/env python3
"""Draw a chart from each CSV file in entries/.

Run from anywhere, with no packages to install:

    python3 tools/make_charts.py                   # every entry
    python3 tools/make_charts.py path/to/some.csv  # one file

Each CSV becomes an SVG with the same name beside it. When every group is a
year the chart is a line, otherwise it is a bar chart.
"""

import csv
import math
import re
import sys
import textwrap
from pathlib import Path
from urllib.parse import urlparse
from xml.sax.saxutils import escape

COLUMNS = ["measure", "group", "value", "unit", "source", "note"]
ENTRIES = Path(__file__).resolve().parent.parent / "entries"

WIDTH, LEFT, RIGHT = 640, 24, 24
INK, MUTED, GRID, AXIS = "#191919", "#666666", "#e7e7e7", "#c2c2c2"
BLUE, SURFACE = "#257de0", "#ffffff"


def read_rows(path):
    """Return the rows of a CSV file, or raise ValueError saying what to fix."""
    with open(path, newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != COLUMNS:
            raise ValueError(f"the first line must be {','.join(COLUMNS)}")
        rows = []
        for row in reader:
            line = reader.line_num
            if None in row or None in row.values():
                raise ValueError(f"line {line}: expected {len(COLUMNS)} columns; "
                                 "put quotes around text that contains a comma")
            for column in COLUMNS[:5]:
                if not row[column].strip():
                    raise ValueError(f"line {line}: {column} is empty")
            try:
                row["value"] = float(row["value"])
            except ValueError:
                raise ValueError(f"line {line}: value must be a plain number, "
                                 "such as 1200 or 3.5") from None
            if not math.isfinite(row["value"]) or row["value"] < 0:
                raise ValueError(f"line {line}: value must be zero or more; "
                                 "for a drop, give the before and after values")
            rows.append(row)
    if len(rows) < 2:
        raise ValueError("a chart needs at least two values to compare")
    for column in ("measure", "unit"):
        if len({r[column] for r in rows}) > 1:
            raise ValueError(f"{column} must be the same on every row; "
                             "use a separate CSV for each")
    groups = [r["group"] for r in rows]
    if len(set(groups)) < len(groups):
        raise ValueError("two rows have the same group")
    return rows


def number(value):
    return f"{value:,.10g}" if value < 1e6 else f"{value / 1e6:,.4g} million"


def text(x, y, content, size=14, color=INK, anchor="start", weight=400):
    return (f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{color}" '
            f'text-anchor="{anchor}" font-weight="{weight}">{escape(content)}</text>')


def bars(rows, top):
    """Horizontal bars, each with its name above it and its value at the end."""
    room = WIDTH - LEFT - RIGHT - 110  # space for the value label
    biggest = max(r["value"] for r in rows) or 1
    parts, y = [], top
    for row in rows:
        for line in textwrap.wrap(row["group"], 80):
            parts.append(text(LEFT, y + 14, line))
            y += 18
        w = room * row["value"] / biggest
        y += 4
        if w > 0:
            r = min(4, w)
            parts.append(f'<path d="M{LEFT} {y}h{w - r:.1f}q{r:.1f} 0 {r:.1f} {r:.1f}'
                         f'v{20 - 2 * r:.1f}q0 {r:.1f} -{r:.1f} {r:.1f}H{LEFT}z" fill="{BLUE}"/>')
        parts.append(text(LEFT + w + 8, y + 15, number(row["value"]), weight=600))
        y += 34
    return parts, y


def nice_step(biggest):
    rough = biggest / 4
    power = 10 ** math.floor(math.log10(rough))
    return next(m * power for m in (1, 2, 2.5, 5, 10) if m * power >= rough * 0.999)


def line(rows, top):
    """A line over years, starting from zero and spaced by actual time."""
    rows = sorted(rows, key=lambda r: int(r["group"]))
    years = [int(r["group"]) for r in rows]
    biggest = max(r["value"] for r in rows) or 1
    step = nice_step(biggest)
    ticks = math.ceil(biggest / step - 1e-9)
    x0, x1, y0, y1 = LEFT + 72, WIDTH - RIGHT - 40, top + 220, top + 24

    def px(year):
        return x0 + 16 + (x1 - x0 - 16) * (year - years[0]) / (years[-1] - years[0])

    def py(value):
        return y0 - (y0 - y1) * value / (step * ticks)

    parts = []
    for i in range(ticks + 1):
        y = py(i * step)
        parts.append(f'<path d="M{x0} {y:.1f}H{WIDTH - RIGHT}" stroke="{AXIS if i == 0 else GRID}"/>')
        parts.append(text(x0 - 10, y + 4, number(i * step), 12, MUTED, "end"))
    points = [(px(year), py(r["value"])) for year, r in zip(years, rows)]
    parts.append('<polyline points="' + " ".join(f"{x:.1f},{y:.1f}" for x, y in points)
                 + f'" fill="none" stroke="{BLUE}" stroke-width="2" stroke-linejoin="round"/>')
    # Label the ends, plus any point between them with room around it.
    last_x = points[-1][0]
    labelled_x = -math.inf
    room = 12 + 8 * max(4, *(len(number(r["value"])) for r in rows))
    for i, ((x, y), year, row) in enumerate(zip(points, years, rows)):
        parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="{BLUE}" '
                     f'stroke="{SURFACE}" stroke-width="2"/>')
        if i in (0, len(rows) - 1) or (x - labelled_x >= room and last_x - x >= room):
            # Between the ends, sit left of a rising line so it doesn't cross the label.
            rising = 0 < i < len(rows) - 1 and points[i + 1][1] < y
            parts.append(text(x + 4 if rising else x, y - 12, number(row["value"]),
                              anchor="end" if rising else "middle", weight=600))
            parts.append(text(x, y0 + 20, str(year), 12, MUTED, "middle"))
            labelled_x = x
    return parts, y0 + 36


def chart(rows):
    measure = rows[0]["measure"]
    over_time = all(re.fullmatch(r"\d{4}", r["group"]) for r in rows)
    parts, y = [], 32
    for title_line in textwrap.wrap(measure, 62):
        parts.append(text(LEFT, y, title_line, 18, weight=600))
        y += 24
    unit = rows[0]["unit"]
    parts.append(text(LEFT, y - 2, unit[0].upper() + unit[1:], 13, MUTED))
    body, y = (line if over_time else bars)(rows, y + 12)
    parts += body
    hosts = dict.fromkeys(urlparse(link).netloc.removeprefix("www.") or link
                          for r in rows for link in r["source"].split())
    for source_line in textwrap.wrap(("Sources: " if len(hosts) > 1 else "Source: ") + ", ".join(hosts), 90):
        parts.append(text(LEFT, y + 12, source_line, 12, MUTED))
        y += 16
    height = y + 14
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {height}" '
            f'width="{WIDTH}" height="{height}" role="img" '
            f'font-family="system-ui, -apple-system, \'Segoe UI\', Helvetica, Arial, sans-serif">\n'
            f"<title>{escape(measure)}</title>\n"
            f'<rect width="{WIDTH}" height="{height}" fill="{SURFACE}"/>\n'
            + "\n".join(parts) + "\n</svg>\n")


def main(arguments):
    problems = 0
    for path in [Path(a) for a in arguments] or sorted(ENTRIES.rglob("*.csv")):
        try:
            rows = read_rows(path)
        except (OSError, ValueError) as error:
            print(f"{path}: {error}", file=sys.stderr)
            problems += 1
            continue
        out = path.with_suffix(".svg")
        out.write_text(chart(rows), encoding="utf-8")
        print(f"wrote {out}")
        entry = path.with_name("README.md")
        entry_text = entry.read_text(encoding="utf-8") if entry.exists() else ""
        for name in (out.name, path.name):
            if f"({name})" not in entry_text:
                print(f"{entry}: no link to {name}", file=sys.stderr)
                problems += 1
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
