# Kannada names for constituencies and districts

> **Status: needs review.** These Kannada names are **not official**. They were
> written by Claude (AI) because no official Kannada list could be downloaded
> from here. Please check every name and mark corrections.

Made by `npm run i18n:places` from `data/kannada-names.json` (constituencies) and
`public/data/karnataka-districts.geojson` (districts, from OpenStreetMap). To fix a
name, change it in `data/kannada-names.json`, then run `npm run data:index` and
`npm run check:data`.

**Columns:** the English name is exactly as the Election Commission of India (ECI)
writes it. *Wikidata* is the Kannada label volunteers wrote on Wikidata, a free
public database: ✓ means it agrees with ours, ⚠️ shows its different spelling, and
— means it has none. (Wikidata copy from 2026-12-23; it is not official either.)

**Summary:** 224 assembly constituencies, 28 Lok Sabha constituencies, 31 districts.
Wikidata agrees on 88 names and differs on 11; the rest have no Kannada label there.

**The best official source to check against** is the Karnataka Legislative Assembly's
bilingual member list, which gives each constituency's number with its Kannada and
English name: https://kla.kar.nic.in/assembly/member/16assemblymemberslist.htm
(It doesn't open from outside India. If you can download it, I can compare every name automatically.)

People's names (MLAs, MPs, candidates) are not translated: they stay exactly as ECI writes them in English.

## Lok Sabha constituencies (28)

| No. | English (ECI) | ಕನ್ನಡ (ours) | Wikidata | Note |
| --- | --- | --- | --- | --- |
| 1 | Chikkodi | ಚಿಕ್ಕೋಡಿ | ✓ same |  |
| 2 | Belgaum | ಬೆಳಗಾವಿ | ✓ same |  |
| 3 | Bagalkot | ಬಾಗಲಕೋಟೆ | ✓ same |  |
| 4 | Bijapur | ವಿಜಯಪುರ | ⚠️ ಬಿಜಾಪುರ | English 'Bijapur' kept by ECI; Kannada ವಿಜಯಪುರ. |
| 5 | Gulbarga | ಕಲಬುರಗಿ | ⚠️ ಗುಲ್ಬರ್ಗ | English 'Gulbarga' kept by ECI; Kannada ಕಲಬುರಗಿ (Wikidata has the older ಗುಲ್ಬರ್ಗ). |
| 6 | Raichur | ರಾಯಚೂರು | ✓ same |  |
| 7 | Bidar | ಬೀದರ್ | ⚠️ ಬೀದರ |  |
| 8 | Koppal | ಕೊಪ್ಪಳ | ✓ same |  |
| 9 | Bellary | ಬಳ್ಳಾರಿ | ✓ same |  |
| 10 | Haveri | ಹಾವೇರಿ | ✓ same |  |
| 11 | Dharwad | ಧಾರವಾಡ | ✓ same |  |
| 12 | Uttara Kannada | ಉತ್ತರ ಕನ್ನಡ | ✓ same |  |
| 13 | Davanagere | ದಾವಣಗೆರೆ | ✓ same |  |
| 14 | Shimoga | ಶಿವಮೊಗ್ಗ | ✓ same |  |
| 15 | Udupi Chikmagalur | ಉಡುಪಿ ಚಿಕ್ಕಮಗಳೂರು | ✓ same |  |
| 16 | Hassan | ಹಾಸನ | ✓ same |  |
| 17 | Dakshina Kannada | ದಕ್ಷಿಣ ಕನ್ನಡ | ✓ same |  |
| 18 | Chitradurga | ಚಿತ್ರದುರ್ಗ | ✓ same |  |
| 19 | Tumkur | ತುಮಕೂರು | ✓ same |  |
| 20 | Mandya | ಮಂಡ್ಯ | ✓ same |  |
| 21 | Mysore | ಮೈಸೂರು | ✓ same | English 'Mysore' kept by ECI; Kannada ಮೈಸೂರು. |
| 22 | Chamarajanagar | ಚಾಮರಾಜನಗರ | ✓ same |  |
| 23 | Bangalore Rural | ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ | ✓ same |  |
| 24 | Bangalore North | ಬೆಂಗಳೂರು ಉತ್ತರ | ✓ same |  |
| 25 | Bangalore Central | ಬೆಂಗಳೂರು ಕೇಂದ್ರ | ✓ same |  |
| 26 | Bangalore South | ಬೆಂಗಳೂರು ದಕ್ಷಿಣ | ✓ same |  |
| 27 | Chikkballapur | ಚಿಕ್ಕಬಳ್ಳಾಪುರ | ✓ same |  |
| 28 | Kolar | ಕೋಲಾರ | ✓ same |  |

## Districts (31)

From OpenStreetMap's Kannada names (`name:kn`), checked when the district map was made.

| # | English | ಕನ್ನಡ (ours) | Wikidata | Note |
| --- | --- | --- | --- | --- |
| 1 | Bagalkote | ಬಾಗಲಕೋಟೆ | ✓ same |  |
| 2 | Ballari | ಬಳ್ಳಾರಿ | ✓ same |  |
| 3 | Belagavi | ಬೆಳಗಾವಿ | ✓ same |  |
| 4 | Bengaluru North | ಬೆಂಗಳೂರು ಉತ್ತರ | ⚠️ ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ | Wikidata's Kannada label is this district's former name (Bengaluru Rural). |
| 5 | Bengaluru South | ಬೆಂಗಳೂರು ದಕ್ಷಿಣ | ⚠️ ರಾಮನಗರ | Wikidata's Kannada label is this district's former name (Ramanagara). |
| 6 | Bengaluru Urban | ಬೆಂಗಳೂರು ನಗರ | ✓ same |  |
| 7 | Bidar | ಬೀದರ್ | ✓ same |  |
| 8 | Chamarajanagar | ಚಾಮರಾಜನಗರ | ✓ same |  |
| 9 | Chikkaballapura | ಚಿಕ್ಕಬಳ್ಳಾಪುರ | ✓ same |  |
| 10 | Chikkamagaluru | ಚಿಕ್ಕಮಗಳೂರು | ✓ same |  |
| 11 | Chitradurga | ಚಿತ್ರದುರ್ಗ | ✓ same |  |
| 12 | Dakshina Kannada | ದಕ್ಷಿಣ ಕನ್ನಡ | ✓ same |  |
| 13 | Davanagere | ದಾವಣಗೆರೆ | ✓ same |  |
| 14 | Dharwad | ಧಾರವಾಡ | ✓ same |  |
| 15 | Gadag | ಗದಗ | ✓ same |  |
| 16 | Hassan | ಹಾಸನ | ✓ same |  |
| 17 | Haveri | ಹಾವೇರಿ | ✓ same |  |
| 18 | Kalaburagi | ಕಲಬುರಗಿ | ⚠️ ಕಲಬುರ್ಗಿ |  |
| 19 | Kodagu | ಕೊಡಗು | ✓ same |  |
| 20 | Kolar | ಕೋಲಾರ | ✓ same |  |
| 21 | Koppal | ಕೊಪ್ಪಳ | ✓ same |  |
| 22 | Mandya | ಮಂಡ್ಯ | ✓ same |  |
| 23 | Mysuru | ಮೈಸೂರು | ✓ same |  |
| 24 | Raichur | ರಾಯಚೂರು | ✓ same |  |
| 25 | Shivamogga | ಶಿವಮೊಗ್ಗ | ✓ same |  |
| 26 | Tumakuru | ತುಮಕೂರು | ✓ same |  |
| 27 | Udupi | ಉಡುಪಿ | ✓ same |  |
| 28 | Uttara Kannada | ಉತ್ತರ ಕನ್ನಡ | ✓ same |  |
| 29 | Vijayanagara | ವಿಜಯನಗರ | ✓ same |  |
| 30 | Vijayapura | ವಿಜಯಪುರ | ✓ same |  |
| 31 | Yadgir | ಯಾದಗಿರಿ | ✓ same |  |

## Assembly constituencies (224)

| No. | English (ECI) | ಕನ್ನಡ (ours) | Wikidata | District | Note |
| --- | --- | --- | --- | --- | --- |
| 1 | Nippani | ನಿಪ್ಪಾಣಿ | ✓ same | ಬೆಳಗಾವಿ |  |
| 2 | Chikkodi-Sadalga | ಚಿಕ್ಕೋಡಿ-ಸದಲಗಾ | ⚠️ ಚಿಕ್ಕೋಡಿ | ಬೆಳಗಾವಿ | Wikidata has only ಚಿಕ್ಕೋಡಿ; the seat's full name is Chikkodi-Sadalga. |
| 3 | Athani | ಅಥಣಿ | ✓ same | ಬೆಳಗಾವಿ |  |
| 4 | Kagwad | ಕಾಗವಾಡ | ✓ same | ಬೆಳಗಾವಿ |  |
| 5 | Kudachi | ಕುಡಚಿ | ✓ same | ಬೆಳಗಾವಿ |  |
| 6 | Raybag | ರಾಯಬಾಗ | ✓ same | ಬೆಳಗಾವಿ |  |
| 7 | Hukkeri | ಹುಕ್ಕೇರಿ | ✓ same | ಬೆಳಗಾವಿ |  |
| 8 | Arabhavi | ಅರಭಾವಿ | ✓ same | ಬೆಳಗಾವಿ |  |
| 9 | Gokak | ಗೋಕಾಕ | ⚠️ ಗೋಕಾಕ್ | ಬೆಳಗಾವಿ |  |
| 10 | Yemkanmardi | ಯಮಕನಮರಡಿ | ✓ same | ಬೆಳಗಾವಿ |  |
| 11 | Belgaum Uttar | ಬೆಳಗಾವಿ ಉತ್ತರ |  | ಬೆಳಗಾವಿ | English 'Belgaum' kept by ECI; Kannada uses ಬೆಳಗಾವಿ. |
| 12 | Belgaum Dakshin | ಬೆಳಗಾವಿ ದಕ್ಷಿಣ | ✓ same | ಬೆಳಗಾವಿ |  |
| 13 | Belgaum Rural | ಬೆಳಗಾವಿ ಗ್ರಾಮಾಂತರ | ✓ same | ಬೆಳಗಾವಿ |  |
| 14 | Khanapur | ಖಾನಾಪುರ | ✓ same | ಬೆಳಗಾವಿ |  |
| 15 | Kittur | ಕಿತ್ತೂರು | ✓ same | ಬೆಳಗಾವಿ |  |
| 16 | Bailhongal | ಬೈಲಹೊಂಗಲ | ✓ same | ಬೆಳಗಾವಿ |  |
| 17 | Saundatti Yellamma | ಸವದತ್ತಿ ಯಲ್ಲಮ್ಮ | ✓ same | ಬೆಳಗಾವಿ |  |
| 18 | Ramdurg | ರಾಮದುರ್ಗ | ✓ same | ಬೆಳಗಾವಿ |  |
| 19 | Mudhol | ಮುಧೋಳ |  | ಬಾಗಲಕೋಟೆ |  |
| 20 | Terdal | ತೇರದಾಳ |  | ಬಾಗಲಕೋಟೆ |  |
| 21 | Jamkhandi | ಜಮಖಂಡಿ |  | ಬಾಗಲಕೋಟೆ |  |
| 22 | Bilgi | ಬೀಳಗಿ |  | ಬಾಗಲಕೋಟೆ |  |
| 23 | Badami | ಬಾದಾಮಿ | ✓ same | ಬಾಗಲಕೋಟೆ |  |
| 24 | Bagalkot | ಬಾಗಲಕೋಟೆ | ✓ same | ಬಾಗಲಕೋಟೆ |  |
| 25 | Hungund | ಹುನಗುಂದ |  | ಬಾಗಲಕೋಟೆ |  |
| 26 | Muddebihal | ಮುದ್ದೇಬಿಹಾಳ | ✓ same | ವಿಜಯಪುರ |  |
| 27 | Devar Hippargi | ದೇವರ ಹಿಪ್ಪರಗಿ | ✓ same | ವಿಜಯಪುರ |  |
| 28 | Basavana Bagevadi | ಬಸವನ ಬಾಗೇವಾಡಿ | ✓ same | ವಿಜಯಪುರ |  |
| 29 | Babaleshwar | ಬಬಲೇಶ್ವರ | ✓ same | ವಿಜಯಪುರ |  |
| 30 | Bijapur City | ವಿಜಯಪುರ ನಗರ | ✓ same | ವಿಜಯಪುರ | English 'Bijapur' kept by ECI; the city is now Vijayapura (ವಿಜಯಪುರ). |
| 31 | Nagthan | ನಾಗಠಾಣ | ✓ same | ವಿಜಯಪುರ |  |
| 32 | Indi | ಇಂಡಿ | ✓ same | ವಿಜಯಪುರ |  |
| 33 | Sindgi | ಸಿಂದಗಿ | ✓ same | ವಿಜಯಪುರ |  |
| 34 | Afzalpur | ಅಫಜಲಪುರ | ✓ same | ಕಲಬುರಗಿ |  |
| 35 | Jevargi | ಜೇವರ್ಗಿ |  | ಕಲಬುರಗಿ |  |
| 36 | Shorapur | ಸುರಪುರ |  | ಯಾದಗಿರಿ | Shorapur: the town is ಸುರಪುರ in Kannada; some lists write ಶೋರಾಪುರ. |
| 37 | Shahapur | ಶಹಾಪುರ |  | ಯಾದಗಿರಿ |  |
| 38 | Yadgir | ಯಾದಗಿರಿ |  | ಯಾದಗಿರಿ |  |
| 39 | Gurmitkal | ಗುರುಮಠಕಲ್ |  | ಯಾದಗಿರಿ |  |
| 40 | Chittapur | ಚಿತ್ತಾಪುರ |  | ಕಲಬುರಗಿ |  |
| 41 | Sedam | ಸೇಡಂ |  | ಕಲಬುರಗಿ |  |
| 42 | Chincholi | ಚಿಂಚೋಳಿ |  | ಕಲಬುರಗಿ |  |
| 43 | Gulbarga Rural | ಕಲಬುರಗಿ ಗ್ರಾಮಾಂತರ |  | ಕಲಬುರಗಿ | English 'Gulbarga' kept by ECI; the city is now Kalaburagi (ಕಲಬುರಗಿ). |
| 44 | Gulbarga Dakshin | ಕಲಬುರಗಿ ದಕ್ಷಿಣ |  | ಕಲಬುರಗಿ |  |
| 45 | Gulbarga Uttar | ಕಲಬುರಗಿ ಉತ್ತರ |  | ಕಲಬುರಗಿ |  |
| 46 | Aland | ಆಳಂದ | ✓ same | ಕಲಬುರಗಿ |  |
| 47 | Basavakalyan | ಬಸವಕಲ್ಯಾಣ |  | ಬೀದರ್ |  |
| 48 | Homnabad | ಹುಮನಾಬಾದ |  | ಬೀದರ್ |  |
| 49 | Bidar South | ಬೀದರ್ ದಕ್ಷಿಣ |  | ಬೀದರ್ |  |
| 50 | Bidar | ಬೀದರ್ |  | ಬೀದರ್ |  |
| 51 | Bhalki | ಭಾಲ್ಕಿ |  | ಬೀದರ್ |  |
| 52 | Aurad | ಔರಾದ | ✓ same | ಬೀದರ್ |  |
| 53 | Raichur Rural | ರಾಯಚೂರು ಗ್ರಾಮಾಂತರ |  | ರಾಯಚೂರು |  |
| 54 | Raichur | ರಾಯಚೂರು |  | ರಾಯಚೂರು |  |
| 55 | Manvi | ಮಾನ್ವಿ |  | ರಾಯಚೂರು |  |
| 56 | Devadurga | ದೇವದುರ್ಗ |  | ರಾಯಚೂರು |  |
| 57 | Lingsugur | ಲಿಂಗಸುಗೂರು |  | ರಾಯಚೂರು |  |
| 58 | Sindhanur | ಸಿಂಧನೂರು |  | ರಾಯಚೂರು |  |
| 59 | Maski | ಮಸ್ಕಿ |  | ರಾಯಚೂರು |  |
| 60 | Kushtagi | ಕುಷ್ಟಗಿ |  | ಕೊಪ್ಪಳ |  |
| 61 | Kanakagiri | ಕನಕಗಿರಿ |  | ಕೊಪ್ಪಳ |  |
| 62 | Gangawati | ಗಂಗಾವತಿ |  | ಕೊಪ್ಪಳ |  |
| 63 | Yelburga | ಯಲಬುರ್ಗಾ |  | ಕೊಪ್ಪಳ |  |
| 64 | Koppal | ಕೊಪ್ಪಳ |  | ಕೊಪ್ಪಳ |  |
| 65 | Shirahatti | ಶಿರಹಟ್ಟಿ |  | ಗದಗ |  |
| 66 | Gadag | ಗದಗ |  | ಗದಗ |  |
| 67 | Ron | ರೋಣ |  | ಗದಗ |  |
| 68 | Nargund | ನರಗುಂದ |  | ಗದಗ |  |
| 69 | Navalgund | ನವಲಗುಂದ |  | ಧಾರವಾಡ |  |
| 70 | Kundgol | ಕುಂದಗೋಳ |  | ಧಾರವಾಡ |  |
| 71 | Dharwad | ಧಾರವಾಡ |  | ಧಾರವಾಡ |  |
| 72 | Hubli-Dharwad-East | ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ ಪೂರ್ವ |  | ಧಾರವಾಡ |  |
| 73 | Hubli-Dharwad-Central | ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ ಮಧ್ಯ |  | ಧಾರವಾಡ | 'Central' written as ಮಧ್ಯ; Kannada news often writes ಸೆಂಟ್ರಲ್. |
| 74 | Hubli-Dharwad-West | ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ ಪಶ್ಚಿಮ |  | ಧಾರವಾಡ |  |
| 75 | Kalghatgi | ಕಲಘಟಗಿ |  | ಧಾರವಾಡ |  |
| 76 | Haliyal | ಹಳಿಯಾಳ |  | ಉತ್ತರ ಕನ್ನಡ |  |
| 77 | Karwar | ಕಾರವಾರ |  | ಉತ್ತರ ಕನ್ನಡ |  |
| 78 | Kumta | ಕುಮಟಾ |  | ಉತ್ತರ ಕನ್ನಡ |  |
| 79 | Bhatkal | ಭಟ್ಕಳ |  | ಉತ್ತರ ಕನ್ನಡ |  |
| 80 | Sirsi | ಶಿರಸಿ | ⚠️ ಸಿರ್ಸಿ | ಉತ್ತರ ಕನ್ನಡ |  |
| 81 | Yellapur | ಯಲ್ಲಾಪುರ |  | ಉತ್ತರ ಕನ್ನಡ |  |
| 82 | Hangal | ಹಾನಗಲ್ |  | ಹಾವೇರಿ |  |
| 83 | Shiggaon | ಶಿಗ್ಗಾಂವಿ |  | ಹಾವೇರಿ |  |
| 84 | Haveri | ಹಾವೇರಿ | ✓ same | ಹಾವೇರಿ |  |
| 85 | Byadgi | ಬ್ಯಾಡಗಿ |  | ಹಾವೇರಿ |  |
| 86 | Hirekerur | ಹಿರೇಕೆರೂರು |  | ಹಾವೇರಿ |  |
| 87 | Ranibennur | ರಾಣೆಬೆನ್ನೂರು |  | ಹಾವೇರಿ |  |
| 88 | Hadagalli | ಹಡಗಲಿ | ⚠️ ಹೂವಿನಹಡಗಲಿ | ವಿಜಯನಗರ | Hadagalli: the town is also called ಹೂವಿನಹಡಗಲಿ (Wikidata uses that). |
| 89 | Hagaribommanahalli | ಹಗರಿಬೊಮ್ಮನಹಳ್ಳಿ |  | ವಿಜಯನಗರ |  |
| 90 | Vijayanagara | ವಿಜಯನಗರ |  | ವಿಜಯನಗರ | Same Kannada spelling as 167 (Vijay Nagar, Bengaluru); the district tells them apart. |
| 91 | Kampli | ಕಂಪ್ಲಿ |  | ಬಳ್ಳಾರಿ |  |
| 92 | Siruguppa | ಸಿರುಗುಪ್ಪ |  | ಬಳ್ಳಾರಿ |  |
| 93 | Bellary | ಬಳ್ಳಾರಿ |  | ಬಳ್ಳಾರಿ |  |
| 94 | Bellary City | ಬಳ್ಳಾರಿ ನಗರ |  | ಬಳ್ಳಾರಿ |  |
| 95 | Sandur | ಸಂಡೂರು |  | ಬಳ್ಳಾರಿ |  |
| 96 | Kudligi | ಕೂಡ್ಲಿಗಿ |  | ವಿಜಯನಗರ |  |
| 97 | Molakalmuru | ಮೊಳಕಾಲ್ಮೂರು |  | ಚಿತ್ರದುರ್ಗ |  |
| 98 | Challakere | ಚಳ್ಳಕೆರೆ |  | ಚಿತ್ರದುರ್ಗ |  |
| 99 | Chitradurga | ಚಿತ್ರದುರ್ಗ |  | ಚಿತ್ರದುರ್ಗ |  |
| 100 | Hiriyur | ಹಿರಿಯೂರು |  | ಚಿತ್ರದುರ್ಗ |  |
| 101 | Hosadurga | ಹೊಸದುರ್ಗ |  | ಚಿತ್ರದುರ್ಗ |  |
| 102 | Holalkere | ಹೊಳಲ್ಕೆರೆ |  | ಚಿತ್ರದುರ್ಗ |  |
| 103 | Jagalur | ಜಗಳೂರು |  | ದಾವಣಗೆರೆ |  |
| 104 | Harapanahalli | ಹರಪನಹಳ್ಳಿ |  | ವಿಜಯನಗರ |  |
| 105 | Harihar | ಹರಿಹರ |  | ದಾವಣಗೆರೆ |  |
| 106 | Davanagere North | ದಾವಣಗೆರೆ ಉತ್ತರ |  | ದಾವಣಗೆರೆ |  |
| 107 | Davanagere South | ದಾವಣಗೆರೆ ದಕ್ಷಿಣ |  | ದಾವಣಗೆರೆ |  |
| 108 | Mayakonda | ಮಾಯಕೊಂಡ |  | ದಾವಣಗೆರೆ |  |
| 109 | Channagiri | ಚನ್ನಗಿರಿ |  | ದಾವಣಗೆರೆ |  |
| 110 | Honnali | ಹೊನ್ನಾಳಿ |  | ದಾವಣಗೆರೆ |  |
| 111 | Shimoga Rural | ಶಿವಮೊಗ್ಗ ಗ್ರಾಮಾಂತರ |  | ಶಿವಮೊಗ್ಗ |  |
| 112 | Bhadravati | ಭದ್ರಾವತಿ |  | ಶಿವಮೊಗ್ಗ |  |
| 113 | Shimoga | ಶಿವಮೊಗ್ಗ |  | ಶಿವಮೊಗ್ಗ |  |
| 114 | Tirthahalli | ತೀರ್ಥಹಳ್ಳಿ |  | ಶಿವಮೊಗ್ಗ |  |
| 115 | Shikaripura | ಶಿಕಾರಿಪುರ |  | ಶಿವಮೊಗ್ಗ |  |
| 116 | Sorab | ಸೊರಬ |  | ಶಿವಮೊಗ್ಗ |  |
| 117 | Sagar | ಸಾಗರ |  | ಶಿವಮೊಗ್ಗ |  |
| 118 | Byndoor | ಬೈಂದೂರು |  | ಉಡುಪಿ |  |
| 119 | Kundapura | ಕುಂದಾಪುರ |  | ಉಡುಪಿ |  |
| 120 | Udupi | ಉಡುಪಿ | ✓ same | ಉಡುಪಿ |  |
| 121 | Kapu | ಕಾಪು |  | ಉಡುಪಿ |  |
| 122 | Karkal | ಕಾರ್ಕಳ |  | ಉಡುಪಿ |  |
| 123 | Sringeri | ಶೃಂಗೇರಿ |  | ಚಿಕ್ಕಮಗಳೂರು |  |
| 124 | Mudigere | ಮೂಡಿಗೆರೆ |  | ಚಿಕ್ಕಮಗಳೂರು |  |
| 125 | Chikmagalur | ಚಿಕ್ಕಮಗಳೂರು |  | ಚಿಕ್ಕಮಗಳೂರು |  |
| 126 | Tarikere | ತರೀಕೆರೆ |  | ಚಿಕ್ಕಮಗಳೂರು |  |
| 127 | Kadur | ಕಡೂರು |  | ಚಿಕ್ಕಮಗಳೂರು |  |
| 128 | Chiknayakanhalli | ಚಿಕ್ಕನಾಯಕನಹಳ್ಳಿ |  | ತುಮಕೂರು |  |
| 129 | Tiptur | ತಿಪಟೂರು |  | ತುಮಕೂರು |  |
| 130 | Turuvekere | ತುರುವೇಕೆರೆ |  | ತುಮಕೂರು |  |
| 131 | Kunigal | ಕುಣಿಗಲ್ |  | ತುಮಕೂರು |  |
| 132 | Tumkur City | ತುಮಕೂರು ನಗರ |  | ತುಮಕೂರು |  |
| 133 | Tumkur Rural | ತುಮಕೂರು ಗ್ರಾಮಾಂತರ |  | ತುಮಕೂರು |  |
| 134 | Koratagere | ಕೊರಟಗೆರೆ |  | ತುಮಕೂರು |  |
| 135 | Gubbi | ಗುಬ್ಬಿ |  | ತುಮಕೂರು |  |
| 136 | Sira | ಶಿರಾ |  | ತುಮಕೂರು |  |
| 137 | Pavagada | ಪಾವಗಡ |  | ತುಮಕೂರು |  |
| 138 | Madhugiri | ಮಧುಗಿರಿ |  | ತುಮಕೂರು |  |
| 139 | Gauribidanur | ಗೌರಿಬಿದನೂರು |  | ಚಿಕ್ಕಬಳ್ಳಾಪುರ |  |
| 140 | Bagepalli | ಬಾಗೇಪಲ್ಲಿ |  | ಚಿಕ್ಕಬಳ್ಳಾಪುರ |  |
| 141 | Chikkaballapur | ಚಿಕ್ಕಬಳ್ಳಾಪುರ |  | ಚಿಕ್ಕಬಳ್ಳಾಪುರ |  |
| 142 | Sidlaghatta | ಶಿಡ್ಲಘಟ್ಟ |  | ಚಿಕ್ಕಬಳ್ಳಾಪುರ |  |
| 143 | Chintamani | ಚಿಂತಾಮಣಿ |  | ಚಿಕ್ಕಬಳ್ಳಾಪುರ |  |
| 144 | Srinivaspur | ಶ್ರೀನಿವಾಸಪುರ |  | ಕೋಲಾರ |  |
| 145 | Mulbagal | ಮುಳಬಾಗಿಲು |  | ಕೋಲಾರ |  |
| 146 | Kolar Gold Field | ಕೋಲಾರ ಚಿನ್ನದ ಗಣಿ |  | ಕೋಲಾರ | Kolar Gold Field (KGF): written as ಕೋಲಾರ ಚಿನ್ನದ ಗಣಿ; it is also commonly ಕೆ.ಜಿ.ಎಫ್. |
| 147 | Bangarapet | ಬಂಗಾರಪೇಟೆ |  | ಕೋಲಾರ |  |
| 148 | Kolar | ಕೋಲಾರ |  | ಕೋಲಾರ |  |
| 149 | Malur | ಮಾಲೂರು |  | ಕೋಲಾರ |  |
| 150 | Yelahanka | ಯಲಹಂಕ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 151 | K.R.Pura | ಕೆ.ಆರ್. ಪುರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 152 | Byatarayanapura | ಬ್ಯಾಟರಾಯನಪುರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 153 | Yeshvanthapura | ಯಶವಂತಪುರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 154 | Rajarajeshwarinagar | ರಾಜರಾಜೇಶ್ವರಿನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 155 | Dasarahalli | ದಾಸರಹಳ್ಳಿ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 156 | Mahalakshmi Layout | ಮಹಾಲಕ್ಷ್ಮಿ ಲೇಔಟ್ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 157 | Malleshwaram | ಮಲ್ಲೇಶ್ವರಂ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 158 | Hebbal | ಹೆಬ್ಬಾಳ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 159 | Pulakeshinagar | ಪುಲಕೇಶಿನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 160 | Sarvagnanagar | ಸರ್ವಜ್ಞನಗರ | ✓ same | ಬೆಂಗಳೂರು ನಗರ |  |
| 161 | C.V. Raman Nagar | ಸಿ.ವಿ. ರಾಮನ್ ನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 162 | Shivajinagar | ಶಿವಾಜಿನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 163 | Shanti Nagar | ಶಾಂತಿನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 164 | Gandhi Nagar | ಗಾಂಧಿನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 165 | Rajaji Nagar | ರಾಜಾಜಿನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 166 | Govindraj Nagar | ಗೋವಿಂದರಾಜನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 167 | Vijay Nagar | ವಿಜಯನಗರ |  | ಬೆಂಗಳೂರು ನಗರ | Same Kannada spelling as 90 (Vijayanagara); the district tells them apart. |
| 168 | Chamrajpet | ಚಾಮರಾಜಪೇಟೆ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 169 | Chickpet | ಚಿಕ್ಕಪೇಟೆ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 170 | Basavanagudi | ಬಸವನಗುಡಿ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 171 | Padmanaba Nagar | ಪದ್ಮನಾಭನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 172 | B.T.M Layout | ಬಿ.ಟಿ.ಎಂ. ಲೇಔಟ್ | ⚠️ ಬಿ.ಟಿ.ಎಮ್. ಲೇಔಟ್ | ಬೆಂಗಳೂರು ನಗರ |  |
| 173 | Jayanagar | ಜಯನಗರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 174 | Mahadevapura | ಮಹದೇವಪುರ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 175 | Bommanahalli | ಬೊಮ್ಮನಹಳ್ಳಿ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 176 | Bangalore South | ಬೆಂಗಳೂರು ದಕ್ಷಿಣ |  | ಬೆಂಗಳೂರು ನಗರ |  |
| 177 | Anekal | ಆನೇಕಲ್ | ✓ same | ಬೆಂಗಳೂರು ನಗರ |  |
| 178 | Hosakote | ಹೊಸಕೋಟೆ |  | ಬೆಂಗಳೂರು ಉತ್ತರ |  |
| 179 | Devanahalli | ದೇವನಹಳ್ಳಿ |  | ಬೆಂಗಳೂರು ಉತ್ತರ |  |
| 180 | Doddaballapur | ದೊಡ್ಡಬಳ್ಳಾಪುರ |  | ಬೆಂಗಳೂರು ಉತ್ತರ |  |
| 181 | Nelamangala | ನೆಲಮಂಗಲ |  | ಬೆಂಗಳೂರು ಉತ್ತರ |  |
| 182 | Magadi | ಮಾಗಡಿ |  | ಬೆಂಗಳೂರು ದಕ್ಷಿಣ |  |
| 183 | Ramanagaram | ರಾಮನಗರ |  | ಬೆಂಗಳೂರು ದಕ್ಷಿಣ | Ramanagaram: written ರಾಮನಗರ, the usual Kannada name. |
| 184 | Kanakapura | ಕನಕಪುರ |  | ಬೆಂಗಳೂರು ದಕ್ಷಿಣ |  |
| 185 | Channapatna | ಚನ್ನಪಟ್ಟಣ |  | ಬೆಂಗಳೂರು ದಕ್ಷಿಣ |  |
| 186 | Malavalli | ಮಳವಳ್ಳಿ |  | ಮಂಡ್ಯ |  |
| 187 | Maddur | ಮದ್ದೂರು |  | ಮಂಡ್ಯ |  |
| 188 | Melukote | ಮೇಲುಕೋಟೆ |  | ಮಂಡ್ಯ |  |
| 189 | Mandya | ಮಂಡ್ಯ |  | ಮಂಡ್ಯ |  |
| 190 | Shrirangapattana | ಶ್ರೀರಂಗಪಟ್ಟಣ |  | ಮಂಡ್ಯ |  |
| 191 | Nagamangala | ನಾಗಮಂಗಲ |  | ಮಂಡ್ಯ |  |
| 192 | Krishnarajpet | ಕೃಷ್ಣರಾಜಪೇಟೆ |  | ಮಂಡ್ಯ |  |
| 193 | Shravanabelagola | ಶ್ರವಣಬೆಳಗೊಳ |  | ಹಾಸನ |  |
| 194 | Arsikere | ಅರಸೀಕೆರೆ | ✓ same | ಹಾಸನ |  |
| 195 | Belur | ಬೇಲೂರು |  | ಹಾಸನ |  |
| 196 | Hassan | ಹಾಸನ |  | ಹಾಸನ |  |
| 197 | Holenarasipur | ಹೊಳೆನರಸೀಪುರ |  | ಹಾಸನ |  |
| 198 | Arkalgud | ಅರಕಲಗೂಡು | ✓ same | ಹಾಸನ |  |
| 199 | Sakleshpur | ಸಕಲೇಶಪುರ |  | ಹಾಸನ |  |
| 200 | Belthangady | ಬೆಳ್ತಂಗಡಿ |  | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 201 | Moodabidri | ಮೂಡುಬಿದಿರೆ |  | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 202 | Mangalore City North | ಮಂಗಳೂರು ನಗರ ಉತ್ತರ |  | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 203 | Mangalore City South | ಮಂಗಳೂರು ನಗರ ದಕ್ಷಿಣ |  | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 204 | Mangalore | ಮಂಗಳೂರು |  | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 205 | Bantval | ಬಂಟ್ವಾಳ |  | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 206 | Puttur | ಪುತ್ತೂರು |  | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 207 | Sullia | ಸುಳ್ಯ | ✓ same | ದಕ್ಷಿಣ ಕನ್ನಡ |  |
| 208 | Madikeri | ಮಡಿಕೇರಿ |  | ಕೊಡಗು |  |
| 209 | Virajpet | ವಿರಾಜಪೇಟೆ |  | ಕೊಡಗು |  |
| 210 | Piriyapatna | ಪಿರಿಯಾಪಟ್ಟಣ |  | ಮೈಸೂರು |  |
| 211 | Krishnarajanagara | ಕೃಷ್ಣರಾಜನಗರ |  | ಮೈಸೂರು |  |
| 212 | Hunsur | ಹುಣಸೂರು |  | ಮೈಸೂರು |  |
| 213 | Heggadadevankote | ಹೆಗ್ಗಡದೇವನಕೋಟೆ |  | ಮೈಸೂರು |  |
| 214 | Nanjangud | ನಂಜನಗೂಡು |  | ಮೈಸೂರು |  |
| 215 | Chamundeshwari | ಚಾಮುಂಡೇಶ್ವರಿ |  | ಮೈಸೂರು |  |
| 216 | Krishnaraja | ಕೃಷ್ಣರಾಜ |  | ಮೈಸೂರು |  |
| 217 | Chamaraja | ಚಾಮರಾಜ |  | ಮೈಸೂರು |  |
| 218 | Narasimharaja | ನರಸಿಂಹರಾಜ |  | ಮೈಸೂರು |  |
| 219 | Varuna | ವರುಣಾ |  | ಮೈಸೂರು |  |
| 220 | T.Narasipur | ತಿ. ನರಸೀಪುರ |  | ಮೈಸೂರು | T. Narasipur: ತಿ. is short for ತಿರುಮಕೂಡಲು. |
| 221 | Hanur | ಹನೂರು |  | ಚಾಮರಾಜನಗರ |  |
| 222 | Kollegal | ಕೊಳ್ಳೇಗಾಲ |  | ಚಾಮರಾಜನಗರ |  |
| 223 | Chamarajanagar | ಚಾಮರಾಜನಗರ |  | ಚಾಮರಾಜನಗರ |  |
| 224 | Gundlupet | ಗುಂಡ್ಲುಪೇಟೆ |  | ಚಾಮರಾಜನಗರ |  |
