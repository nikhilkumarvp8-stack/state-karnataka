# Election data sources

The election results on this site come from the **Election Commission of India (ECI)**. Each folder here has a `manifest.json` listing the exact files used. For each file it records:

- **where it came from**: ECI's own website, or the Internet Archive's Wayback Machine copy of an ECI page, with the date it was saved;
- **its SHA-256 fingerprint**, so anyone can prove a downloaded copy is exactly the file that was used.

## Why the files themselves are not here

ECI's terms of use say its content is ECI's property under Indian copyright law, so **copies of ECI's pages and spreadsheets are not stored on GitHub**. Only the links and fingerprints are shared. The results shown on the site are public facts (names, parties, votes and margins), credited to ECI with a link to the exact source.

## Checking the data yourself

```powershell
npm run data:fetch-sources
```

This downloads every listed file and checks its fingerprint. A file that doesn't match is not saved. If the Wayback Machine says "too many requests", wait an hour and run it again; files already downloaded are skipped.

Then make the CSV copies of the Lok Sabha spreadsheets (needs Python and `xlrd` 2.0.1):

```powershell
python scripts/convert-eci-xls.py data/sources/eci-statistical-ge2024
```

Then rebuild and check all the election data:

```powershell
npm run data:results
npm run check:data
```

The rebuilt files in `public/data/` should be identical to the ones on GitHub.

| Folder | What it holds |
|---|---|
| `eci-wayback-2023/` | 2023 Assembly results pages (results.eci.gov.in, via the Wayback Machine) |
| `eci-wayback-byelections/` | By-election results pages since 2023 (via the Wayback Machine) |
| `eci-statistical-byelections-2026/` | ECI statistical report spreadsheets for the 2026 by-elections (eci.gov.in) |
| `eci-statistical-ge2024/` | ECI Statistical Report for the 2024 Lok Sabha election (eci.gov.in); `csv/conversions.json` has the fingerprints of the CSV copies |
| `eci-wayback-ge2024/` | 2024 Lok Sabha counting-day pages, used as a cross-check (via the Wayback Machine) |
