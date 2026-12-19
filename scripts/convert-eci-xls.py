"""Turn ECI's statistical report spreadsheets into plain CSV text files.

Why: ECI publishes some reports as old-style .xls files, which Node cannot read
without an add-on. This makes a CSV copy of each sheet, cell for cell, next to
the untouched original. The build script then reads the CSV copies.

Run with (needs Python and the xlrd package, version 2.0.1):
    python scripts/convert-eci-xls.py data/sources/eci-statistical-ge2024

For each   <name>.xls  or  <name>.xlsx   it writes   csv/<name>.csv
and records both fingerprints (SHA-256) in csv/conversions.json, so anyone can
check that a CSV came from a particular original file.

Nothing is changed: numbers keep their value (whole numbers are written without
".0"), text keeps its spelling, empty cells stay empty.
"""

import csv
import hashlib
import io
import json
import os
import re
import sys
import zipfile
from html import unescape

import xlrd


def sha256(path):
    with open(path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


def cell_text(value):
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value)


def read_xls(path):
    # ECI's .xls files trip a strict check in xlrd about how the file is packed
    # inside; the cell data itself reads correctly, so that check is relaxed.
    book = xlrd.open_workbook(path, ignore_workbook_corruption=True)
    sheet = book.sheet_by_index(0)
    return [[cell_text(c.value) for c in sheet.row(r)] for r in range(sheet.nrows)]


def column_number(letters):
    n = 0
    for ch in letters:
        n = n * 26 + (ord(ch) - 64)
    return n - 1


def read_xlsx(path):
    z = zipfile.ZipFile(path)
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        xml = z.read("xl/sharedStrings.xml").decode("utf-8")
        for si in re.findall(r"<si>(.*?)</si>", xml, re.S):
            shared.append(unescape("".join(re.findall(r"<t[^>]*>(.*?)</t>", si, re.S))))
    sheet = z.read("xl/worksheets/sheet1.xml").decode("utf-8")
    rows = []
    for row in re.findall(r"<row[^>]*>(.*?)</row>", sheet, re.S):
        cells = {}
        for c in re.finditer(r'<c r="([A-Z]+)\d+"([^>]*?)(?:/>|>(.*?)</c>)', row, re.S):
            inner = c.group(3) or ""
            v = re.search(r"<v>(.*?)</v>", inner, re.S)
            t = re.search(r"<t[^>]*>(.*?)</t>", inner, re.S)
            if 't="s"' in c.group(2) and v:
                val = shared[int(v.group(1))]
            elif v:
                val = v.group(1)
                try:
                    f = float(val)
                    val = cell_text(f)
                except ValueError:
                    pass
            elif t:
                val = unescape(t.group(1))
            else:
                val = ""
            cells[column_number(c.group(1))] = val
        width = max(cells) + 1 if cells else 0
        rows.append([cells.get(i, "") for i in range(width)])
    return rows


def main(folder):
    out_dir = os.path.join(folder, "csv")
    os.makedirs(out_dir, exist_ok=True)
    conversions = []
    for name in sorted(os.listdir(folder)):
        src = os.path.join(folder, name)
        stem, ext = os.path.splitext(name)
        if ext.lower() not in (".xls", ".xlsx"):
            continue
        rows = read_xls(src) if ext.lower() == ".xls" else read_xlsx(src)
        buf = io.StringIO()
        csv.writer(buf, lineterminator="\n").writerows(rows)
        dest = os.path.join(out_dir, stem + ".csv")
        with open(dest, "w", encoding="utf-8", newline="") as f:
            f.write(buf.getvalue())
        conversions.append({
            "original": name,
            "original_sha256": sha256(src),
            "csv": "csv/" + stem + ".csv",
            "csv_sha256": sha256(dest),
            "rows": len(rows),
        })
        print(f"{name} -> csv/{stem}.csv ({len(rows)} rows)")
    with open(os.path.join(out_dir, "conversions.json"), "w", encoding="utf-8") as f:
        json.dump({
            "made_by": "scripts/convert-eci-xls.py (xlrd " + xlrd.__VERSION__ + ")",
            "conversions": conversions,
        }, f, indent=2)
        f.write("\n")


if __name__ == "__main__":
    main(sys.argv[1])
