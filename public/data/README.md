# Map data

| File | What it is | Source | Licence |
|---|---|---|---|
| `karnataka-districts.geojson` | 31 district outlines | © OpenStreetMap contributors | ODbL 1.0 |
| `karnataka-assembly.geojson` | 224 assembly constituency outlines | DataMeet India community | CC BY 2.5 India |

Boundaries in both files are simplified and for illustration only. They are not an
authoritative or legal map.

---

## karnataka-districts.geojson

- **Source:** © OpenStreetMap contributors — https://www.openstreetmap.org/copyright
- **Licence:** Open Database License (ODbL) 1.0 — https://opendatacommons.org/licenses/odbl/1-0/
- **Downloaded:** 17 December 2026, through the Overpass API (31 OSM relations with
  `boundary=administrative`, `admin_level=5` inside Karnataka).

This file is a **derived database** made from OpenStreetMap data, so it is also
shared under the **ODbL 1.0**.

### How it was made from the original data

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

---

## karnataka-assembly.geojson

The 224 Karnataka Legislative Assembly constituencies, based on the 2008 delimitation.

- **Source:** DataMeet India community, "India – Assembly Constituencies" —
  https://github.com/datameet/maps/tree/master/assembly-constituencies
  (DataMeet made it from the Election Commission of India's polling station
  locations website)
- **Licence:** Creative Commons Attribution 2.5 India (CC BY 2.5 IN) —
  https://creativecommons.org/licenses/by/2.5/in/
- **Downloaded:** 17 December 2026
- **Credit line:** "Assembly constituency boundaries: DataMeet India community,
  CC BY 2.5 India (modified)."

### Fields

| Field | Example | Meaning |
|---|---|---|
| `ac_no` | `150` | Constituency number, 1–224 |
| `name` | `Yelahanka` | Constituency name in English (ECI spelling, without "(SC)"/"(ST)") |
| `reserved` | `"SC"`, `"ST"` or `null` | Seat reserved for Scheduled Castes or Scheduled Tribes |
| `district` | `Bengaluru Urban` | Current district the constituency (mostly) lies in |
| `pc_no` | `27` | Lok Sabha constituency number, 1–28 |
| `pc_name` | `Chikkballapur` | Lok Sabha constituency name (ECI spelling) |
| `pc_reserved` | `"SC"`, `"ST"` or `null` | Whether the Lok Sabha seat is reserved |
| `label_lon`, `label_lat` | | A point inside the constituency, for placing its name |

### What was changed from the original data

1. Kept only Karnataka (225 records).
2. **Removed one unnamed record** (number 0): a 9.6 km² area in south-east Bengaluru
   that the source does not assign to any constituency. It borders C.V. Raman Nagar,
   Shanti Nagar, B.T.M. Layout, Mahadevapura and Bommanahalli. It is left as a gap
   rather than guessed.
3. Split the reservation out of the names ("Kudachi (SC)" → name `Kudachi`,
   reserved `SC`) and tidied spacing (e.g. "Hubli-Dharwad- West").
4. Added the missing SC marker for **174 Mahadevapura**. The file now has 36 SC and
   15 ST seats, matching the official counts.
5. Replaced the source's 2001-era district names with **current districts** (31). Each
   constituency was matched to the district its area mostly falls in, using
   `karnataka-districts.geojson` (OpenStreetMap). Two constituencies cross a
   district border noticeably: 103 Jagalur (78% in Davanagere) and 181 Nelamangala
   (76% in Bengaluru North).
6. Replaced Lok Sabha names with standard ECI spellings and split out their
   reservation.
7. Simplified the shapes with mapshaper so that **no border moves more than 200 m**
   (half the constituencies change by 0.1% of their area or less; the most changed
   changes by under 3%). Coordinates are rounded to about 11 m. Two islands under 2 km² were removed.

### Checks done

- 224 constituencies, numbered 1–224 with no gaps or duplicates
- 28 Lok Sabha seats, each made of exactly 8 assembly constituencies
- 36 SC and 15 ST reserved seats
- Total area within 0.02% of the district map's total; half the constituencies lie
  99.7% or more inside a single district
- All 224 shapes are valid

### Known limitations

- DataMeet notes that its data has "some shift" and that some names may be wrong.
  The Karnataka names were checked against the delimitation list and look correct,
  but the boundaries have not been checked against official ECI maps.
- Some names use older official spellings (e.g. *Homnabad*, *Hadagalli*, *Bijapur*),
  as in the delimitation order.
