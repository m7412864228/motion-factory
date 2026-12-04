# Photo sources

Every image in `public/photos/` with its author, licence and original page. Regenerate with `npm run sources`.
A video is not finished until this table matches the photos actually used.

| # | File on the source site | Author | Licence | Page |
|---|---|---|---|---|
| 01 | Brain tumor MRI scans | mathrock | BY-SA 2.0 ([deed](https://creativecommons.org/licenses/by-sa/2.0/)) | [source](https://www.flickr.com/photos/61504137@N00/7374758900) |
| 02 | Central nervous system drawing circa 1900 | Double--M | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/49879584@N00/5551033595) |
| 03 | Microscopic embryonic mouse brain (DAPI, GFP) | CodonAUG | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/63450246@N03/6884698095) |
| 04 | Laboratory broadens student's horizons | U.S. Army Combat Capabilities Development Command | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/34402227@N03/4968163345) |
| 05 | (untitled) | Good Eye Might | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/9859070@N07/1664942102) |
| 06 | Hospital corridor | Carlos Ebert | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/42042512@N00/2242493200) |
| 07 | Stethoscope Wooden Desk Doctor | allenallen1910 | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/146141712@N06/33877737565) |
| 08 | Big MRI | Muffet | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/53133240@N00/223220955) |
| 09 | Radiotherapie | Guy Lebègue | BY-SA 3.0 ([deed](https://creativecommons.org/licenses/by-sa/3.0/)) | [source](https://commons.wikimedia.org/w/index.php?curid=14920587) |
| 10 | Pills | The Javorac | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/63976515@N05/6556949031) |
| 11 | Helping hands: USACE, EUCOM, USAID bring virtual health care to Albanian hospitals | USACE Europe District | BY 2.0 ([deed](https://creativecommons.org/licenses/by/2.0/)) | [source](https://www.flickr.com/photos/34728058@N08/6672122721) |

# Figures on screen

| Scene | Figure | Value | Source | Checked |
|---|---|---|---|---|
| 3 | Egypt annual CPI inflation, 2022-2025 | 13.90 / 33.88 / 28.27 / 14.07 | World Bank, indicator FP.CPI.TOTL.ZG, https://api.worldbank.org/v2/country/EGY/indicator/FP.CPI.TOTL.ZG?format=json | dataset lastupdated 2026-11-11 |
| 2 | Basket prices (20->25, 15->18, 40->46, totals 89 and 128) | illustrative only | none - the "مثال توضيحي" badge is on screen for the whole scene | n/a |

Scene 3 rounds the World Bank values to one decimal on screen (13.9 / 33.9 / 28.3 / 14.1).
No other scene carries a number.

# Audio

| Track | What it is | Licence |
|---|---|---|
| s1-s8.wav | Orus narration, Egyptian Arabic, generated per scene by the channel owner | owner's own recording, not in this public repo |
| public/audio/bed/bed.wav | Score bed: 55 Hz + 82.5 Hz sine drone with slow tremolo and filtered brown noise, generated locally with ffmpeg | original, synthesised for this video, no third-party rights |
| public/audio/bed/whoosh.wav | Transition whoosh: filtered white-noise burst, generated locally | original, synthesised for this video |
| public/audio/bed/thud.wav | Coin impact and slam thud: 58 Hz sine with a short noise transient, generated locally | original, synthesised for this video |

Mix levels: the bed sits about 17 dB under the voice (bed mean -33 dB against voice mean -16 dB),
whooshes at 0.55, thuds at 0.7-0.8, master limited to -2 dBFS true peak, about -18.7 LUFS integrated.
Nothing here is a third-party track, so there is no attribution requirement and no claim risk.
