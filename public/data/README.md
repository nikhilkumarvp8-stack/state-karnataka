# Karnataka district boundaries

`karnataka-districts.geojson` holds the outlines of Karnataka's 31 districts.

## Source and licence

- **Source:** © OpenStreetMap contributors — https://www.openstreetmap.org/copyright
- **Licence:** Open Database License (ODbL) 1.0 — https://opendatacommons.org/licenses/odbl/1-0/
- **Downloaded:** 17 December 2026, through the Overpass API (31 OSM relations with
  `boundary=administrative`, `admin_level=5` inside Karnataka).

This file is a **derived database** made from OpenStreetMap data, so it is also
shared under the **ODbL 1.0**.

## How it was made from the original data

1. Downloaded the 31 district relations from OpenStreetMap.
2. Kept only the outlines, plus these fields:
   - `name_en` – English name (current official names, e.g. *Bengaluru North*,
     formerly Bengaluru Rural; *Bengaluru South*, formerly Ramanagara)
   - `name_kn` – Kannada name, checked and corrected by hand
   - `osm_relation`, `wikidata` – IDs that link back to the original records
3. Simplified the shapes with mapshaper (about 6% of the points kept, shared borders
   preserved) and removed islands smaller than 15 km², so the file is small enough
   for a website.
4. Added `label_lon` / `label_lat` (a point inside each district for its name) and
   `area_km2` (approximate area).

Boundaries are simplified and for illustration only. They are not an
authoritative or legal map.
