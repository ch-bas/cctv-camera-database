# Changelog

All notable changes to this dataset are documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)

---

## [2.42.0] — Unreleased

**31,181 cameras / 238 brands** and **4,550 recorders / 98 brands**.

### Added
- **Intelbras recorders**: 6 hybrid DVRs and IP NVRs (MHDX 3108, MHDX 3116, iMHDX 3116, NVD 1316, NVD 3116 P and NVD 3308-P), each built from its official Intelbras datasheet. Intelbras is new to the recorder list (#542 by ismaelmcosta).

### Changed
- **Varifocal lenses** marked on 250 cameras whose focal length is a range (#551 by 73anthonyL, closes #489).
- **Outdoor** environment set on three Jovision cameras rated IP65/IP66 (#554 by hdphuc201, part of #545).
- **Operating temperature** filled on 27 cameras from the range stated in their features (#536 by shihabulminhaz, closes #456).
- **microSD capacity** filled on 30 BCS cameras from the size stated in their features (#540 by Kartikey22196, closes #458).
- **Manufacturer sources** replace reseller links on three cameras (Hikvision DS-2CD2346G2P-ISU/SL, Swann SWWHD-INTCAM, Uniview IPC3618SB-ADF28KM-I0), with their specs updated to match (#541 by Renanuya, part of #450).

### Checked against datasheets
- **Secureye**: all 86 cameras re-checked against their official datasheets, including nine scanned sheets read page by page. Field of view now holds the horizontal angle; night-vision type corrected on white-light-only models (colour, not hybrid); max frame rates at full resolution and PTZ stream tables corrected; datasheets added to 10 records that cited only a product page, and one dead datasheet link replaced; removed packaged weights, unlabelled minimum illumination, wattages worked out from current ratings, CVI output on sheets that don't list it, and built-in microphone claims the sheets don't make. Values a sheet contradicts itself on are left out and explained in each record.
- **Tenda**: 34 of 36 cameras re-checked against Tenda's datasheets: resolution labels, lens options, field of view, operating temperatures, dimensions and frame rates corrected; USB-C-powered models marked as USB powered; per-stream codecs and values the sheets don't give removed, along with RTSP where no Tenda document states it.
- **ClareVision**: all 48 cameras re-checked against their cut-sheets: operating temperatures, apertures, audio (built-in microphone vs line in/out), onboard storage and sub streams corrected; stated weights and dimensions added; unlabelled minimum illumination and unstated cloud/NVR storage removed.
- **Zavio**: 45 cameras re-checked against their archived datasheets: max frame rate now taken at full resolution, field of view horizontal-only, Ethernet speed and voltage added; built-in microphone and speaker removed where only line in/out is listed; release years taken from document dates removed.
- **Mobotix**: 96 cameras re-checked against their technical datasheets: ONVIF and RTSP removed where older sheets say "ONVIF: No", minimum illumination split into B/W and colour, horizontal field of view, maximum frame rates at full resolution; audio that needs an optional module is no longer listed as built in.
- **Vitek**: 150 cameras re-checked against their spec sheets: RTSP removed where the sheet lists only ONVIF, night vision corrected to hybrid on IR + white-light models, sub and third streams added, NDAA compliance added where the sheet states it, and unlabelled minimum illumination removed.
- **Invid Tech**: 125 cameras re-checked: 92 Paramont models against their spec sheets (now cited as sources; black-housing models against the sheet that lists them), the other Paramont models against the 2026 Paramont product guide, and the Milesight-built INVID models against their datasheets. Lens options, IR ranges, resolution, streams, RTSP/ONVIF, audio, power and night-vision type corrected.
- **Uniview**: 353 cameras re-checked against their official datasheets: field of view now horizontal-only, sub and third streams added, night-vision type corrected where the white light is only a deterrent; unstated cloud storage, PoE class and IP ratings the sheets don't give removed.
- **Milesight**: 251 cameras re-checked against their datasheets: streams, Ethernet ports and speed added; built-in microphone and speaker claims removed where the sheet lists only audio in/out; IP ratings left out where a sheet's cover and spec table disagree.
- **Vivotek**: 116 cameras re-checked against their datasheets (mostly archived copies from download.vivotek.com): field of view horizontal-only, working temperature ranges, maximum frame rates at full resolution; enclosure-only IP ratings, heater-only wattages and lens-variant values removed. The rest could not be fetched (vivotek.com now serves a bot check) and are unchanged.
- **Axis**: 499 cameras re-checked against their axis.com datasheets and product pages: field of view horizontal-only, maximum frame rates and power (PoE class, wattage) corrected, operating temperatures fixed; built-in audio removed where only line in/out is listed.
- **Avigilon**: 505 cameras re-checked against their datasheets, each against its own resolution column and lens row: sensor sizes, field of view, frame rates at full resolution, power (including 24 VAC) and B/W vs colour minimum illumination corrected; mount-only weights and unstated PTZ protocol values removed.
- **LILIN**: 268 cameras re-checked against their meritlilin.com product pages: sensors, lenses, field of view and minimum illumination added; unstated audio and PTZ protocol values removed.
- **i-PRO**: all 166 stale records re-checked against their i-pro.com spec pages.
- **TVT**: 114 cameras re-checked against their product pages; unlabelled minimum illumination removed.
- **Official sources**: about 300 cameras that cited only a brand homepage, a reseller page or nothing at all were re-checked against a manufacturer datasheet or product page found for the exact model, which is now cited. Most are Infiniti Optics, Urmet, Hanwha, ACTi, D-Link, Sparsh, Sony, Bosch, BCS (25, against their bcs.pl product pages), Novus, Comelit and Matrix, plus three Uniarch cameras, a Longse and the Mobotix T24. Records with no official source for the exact model are unchanged.

### Offline viewer
- **Download progress** bar and percentage while the 75 MB `cameras.json` loads (#535 by shihabulminhaz, closes #487).
- **Field of view** shows degree signs, e.g. 102°–31° (#533 by shihabulminhaz, closes #485).
- **Heading order** fixed on camera pages and every other view, so no level is skipped (#534 by shihabulminhaz, closes #483).
- **Focus** moves to the new view's heading after navigation, for keyboard and screen-reader users (#537 by tapiwamakandigona, closes #482).
- **Favicon** added and the remaining inline styles moved into `demo.css`; the offline banner now follows the light/dark theme (#532 by Dev-Linn, closes #488).

### Tooling and docs
- **Lint**: new advisory warning for likely duplicate records in a brand (same model once spacing, dashes and a `DH-` prefix are ignored), with an allow-list for real variants (#531 by enezmeric, closes #496).
- **Schema**: descriptions for the 46 camera properties that had none (#539 by shihabulminhaz, closes #469).
- **README**: tested pandas, jq and DuckDB examples for querying the dataset (#538 by tapiwamakandigona).

### Contributors
Thanks to **shihabulminhaz**, **Kartikey22196**, **ismaelmcosta**, **tapiwamakandigona**, **Dev-Linn**, **Renanuya**, **73anthonyL** and **hdphuc201** for their first contributions, and to **enezmeric** for another one.

---

## [2.41.0] — 2026-12-24

**31,181 cameras / 238 brands** and **4,544 recorders**. This release brings 27 pull requests from 11 first-time contributors, 28 new cameras built from official datasheets, and nine brands (497 cameras) re-checked field by field against their manufacturers' datasheets.

### Changed
- **Outdoor environment** set on 540 cameras with a weatherproof IP rating (IP65 to IP68). Five records whose notes document a deliberate indoor or unclear classification were left unchanged (#477 by ezherulutas, closes #462).
- **Video codecs** filled on 232 cameras from the codecs named in their features. Two Bosch AUTODOME models were skipped because their H.264 belongs to an optional module (#476 by ezherulutas, closes #459).
- **Two-way audio** set on 101 cameras. Built-in microphone and speaker are set only where the feature line says they are built in (#475 by ezherulutas, closes #461).
- **Power consumption** filled on 31 cameras (ESCAM, Foscam, HOLOWITS, ZKTeco) using the maximum stated figure. Two ZKTeco records with an ambiguous heater figure were skipped (#452 by kaanuunl, closes #449).
- **ONVIF** added to the protocols of 27 cameras (ACTi, IDIS, Motorola Solutions) whose features state ONVIF support (#474 by ezherulutas, closes #460).
- **IR range** filled on 4 cameras (Arecont Vision, IDIS, Trassir, TVT) (#478 by ezherulutas, closes #463).
- **IP rating** set on 3 Jovision cameras (#453 by kaanuunl, closes #451).
- **Avigilon**: `weight_g` filled on 12 H4A bullet records from their stated weights (#512 by ajayraho, closes #455).
- **Jovision**: `dimensions_mm` filled on 30 records, plus 16 plain weights, from their stated sizes (#513 by ajayraho, closes #457).
- **Connectivity**: `ethernet` added on 34 Dahua, Hikvision and TKH Security cameras that already state an Ethernet speed (#525 by fazal-bhinder, closes #491).
- **Streams**: `"unknown"` placeholder resolutions removed from the sub-streams of 30 Reolink cameras and one SV3C; the real values are left for a datasheet check (#526 by fazal-bhinder, closes #492).

### Added
- **Uniview**: 12 EasyStar DL3 dual-light cameras (6MP and 8MP bullet, dome and turret models, fixed 2.8 mm and motorized 2.8–12 mm), each built from its official datasheet and listed on Uniview's NDAA compliance statement.
- **Vicon**: 5 cameras built from Vicon's official datasheets: V2102B-W313MIR bullet, V2102D-W313MIR dome, V2002D-PTZ, and the V9520D-312MIR and V9540D-312MIR turrets.
- **Dallmeier**: 10 legacy cameras built from Dallmeier's own datasheets (archived copies of dallmeier.com PDFs): DDF4320HD-DN, DDF4520HDV-DN, DDF4620HDV-DN, DDF4820HDV-DN and DDF4920HDV-DN domes, DDZ4020 DOMERA, DDZ4220HD and DDZ4230HD PTZs, and the SDF5300HD-DN/IR and SDF5400HD-DN/IR fisheyes.
- **HiLook**: IPC-B129HAA-LUF/SL (alias -LUF/SRB) split out of the IPC-B129HAA-LU record. The datasheet gives these versions a microSD slot, two-way audio, a strobe light, 10.5 W max power, 450 g and a longer body, so they are not aliases of the -LU.

### Checked against datasheets
- **Videotec**: all 47 cameras re-checked against their official datasheets. Corrected the MAXIMUS MMX 3x and 10x (sensor, lens, aperture, field of view and minimum illumination all differed from the sheet), and power on the ULISSE RADICAL, ULISSE EVO and ULISSE COMPACT HD, which had counted optional illuminators as the camera's own draw; added minimum illumination, stream details, network speed and explosion-proof/marine certifications the sheets state; removed per-stream codecs, an NDAA claim and ONVIF Profile T the MMX sheet doesn't make.
- **Oncam**: all 37 cameras re-checked against their official datasheets. Corrected max frame rate at full resolution (EVO-05 10 fps, EVO-12 and EVO-180 12 fps, previously 30), ExD power consumption and power sources, and field of view; added the stream resolutions, MJPEG and HTTP support, voltages and IP ratings the sheets state; removed min-lux values the sheets don't label as colour or B/W and built-in microphone claims (the sheets list an external mic input only).
- **Bolin**: 37 of 38 cameras re-checked against their official datasheets. Corrected PoE class and method on the B2/D2/N2/N7 lines, dimensions on the B7-220/N7-220X and D412, night-vision type and IR range on the EX1030/SD530 PTZs, and power on the SD530SHD; added NDAA compliance where the sheets state it, dimensions, network and sub-stream details; added the official RTSP paths to the R9-L420N and RANGE; removed min-lux values the sheets don't label as colour or B/W. FEX30SHD-B-RSNP2 cites a sheet for a different model and is unchanged.
- **Brickcom**: 34 of 37 cameras re-checked against their official datasheets. Corrected onboard storage and aperture on the OSD speed domes, max frame rate at full resolution on the 5 MP models, and lens and power details; added power consumption, IR range, microSD limits and network details; removed built-in microphone/speaker claims (the sheets list line-level audio only), ONVIF on sheets that don't list it, and weights the sheets give only as packaged weight. FD-130Np, VD-130Np and VD-202Ap have no datasheet for their exact model and are unchanged.
- **Eagle Eye Networks**: all 44 cameras re-checked against their official datasheets. Corrected max frame rate on the Pro series (60 fps is 1080p only; full resolution is 30 fps) and the DF04 fisheye, night-vision type on the DT03, and power sources on the DZ06 and DD07; added operating temperatures, storage, streams and minimum illumination; removed release years, two-way audio, PTZ-protocol and per-stream codec claims the sheets don't make. Sheet self-contradictions are left out and noted in `release_notes`.
- **Dallmeier**: all 78 cameras re-checked against their official datasheets. Corrected frame rates at full resolution (several records claimed the top rate of a lower resolution), resolution on the RDF6140DN and SDF6900DN, power on the outdoor DDZ5220/5232 PTZs, and weight on the MDF5400/5450; added sensor, power, IR range, IP/IK ratings, microSD limits and operating temperatures; removed unlabelled min-lux, audio and PTZ values the sheets don't support. Sheet self-contradictions are left out and noted in `release_notes`.
- **Vicon**: all 77 cameras re-checked against their official datasheets (74) and product pages (3). Corrected power on 9 models, IR range, IP rating, temperature and colour min-lux on the V2102B-W310MIR-A, and aperture on the V942 XW models; added B/W and colour minimum illumination, stream tables and 24 VAC power; removed audio, iris, storage and PTZ values the sheets don't support. Sheet self-contradictions are left out and noted in `release_notes`.
- **Luminys**: all 77 cameras re-checked against their current official datasheets. Replaced 54 datasheet links that now return 404, added NDAA compliance and the stream tables each sheet states, set night vision to hybrid where the camera has IR and white-light LEDs, corrected four values (power, operating temperature, frame rate, housing type), and removed audio, colour min-lux and stream values the sheets don't support. Where a sheet contradicts itself, the field is left out and the reason is in `release_notes`.
- **Turing Video**: all 66 cameras re-checked against their official datasheets. Field of view now holds the horizontal angle, as the schema specifies. Per-stream codecs and PoE classes the sheets don't state were removed, and sub and third streams, minimum illumination, voltage, microSD limits, HTTP/RTMP protocols and NVR compatibility were added where stated. Corrections include EVD5LP power draw (25 → 29.5 W). Values a sheet contradicts itself on were left out and explained in each record: sensor size on four HD-series models, operating temperature on TP-MED4M28C/TP-MED8M28C, EVC5ZB dimensions, lens aperture on TP-MPN5MV2/TP-X4D5AV2, and two garbled sub-stream entries.

### Offline viewer
- **Empty search results** now show the active filter chips and a **Reset filters** button, so it's clear which filters exclude everything and one click restores the full list (#509 by m7wr, closes #504).
- **Search** waits 150 ms after typing before filtering, and Enter applies it at once (#510 by Poonam146, closes #502).
- **Compare picks** for cameras and recorders now survive reloads, and picks for records that no longer exist are dropped (#514 by m7wr, closes #503).
- **Keyboard shortcuts**: press `?` for a help overlay, and `g` then `c`/`b`/`r`/`f`/`n` to jump between views (#517 by Poda204, closes #505).
- **Theme** follows the system light/dark setting until you pick one with the toggle (#522 by SrivarsanK, closes #484).
- **Sortable columns** in the camera finder work from the keyboard, and focus stays on the column after sorting (#523 by ezherulutas, closes #479).
- **Multi-select filters** announce whether they're open, close with Escape or when you tab away, and return focus to the filter (#524 by ezherulutas, closes #480).
- **Streams table** shows a dimmed dash instead of the word "unknown" for missing values (#527 by Aarpit688, closes #486).
- **Skip to content** link and a `<main>` landmark for keyboard and screen-reader users (#529 by blazze-dev, closes #481).

### Tooling
- **Tests**: `npm test` runs an automated suite for the build and lint scripts, with fixtures for each validation rule (#511 by Poda204, closes #498).
- **Citation**: `CITATION.cff` added, so GitHub shows a "Cite this repository" button (#515 by m7wr, closes #500).
- **Node version**: `.editorconfig`, `.nvmrc` and `engines: node >=20`, matching CI (#518 by Poda204, closes #499).
- **Dead-source issue form**: a dedicated template for broken or wrong manufacturer links (#519 by Poda204, closes #501).
- **API docs**: `docs/api.md` documents the static JSON API with response shapes and examples (#520 by Poda204, closes #506).
- **Lint**: new advisory warning when `features` or `power.method` states a spec (IP rating, ONVIF, two-way audio, codecs, PoE) that the structured field leaves empty (#528 by enezmeric, closes #495).
- **README**: a Contributors section with everyone's avatars (#521 by Poda204, closes #507).

### Contributors
Thanks to **ezherulutas**, **kaanuunl**, **m7wr**, **ajayraho**, **Poonam146**, **Poda204**, **fazal-bhinder**, **SrivarsanK**, **Aarpit688**, **enezmeric** and **blazze-dev** for their first contributions.

---

## [2.40.0] — 2026-12-19

**31,153 cameras / 238 brands** (+834 net: 883 new models, 49 duplicate or non-existent records removed) and **4,544 recorders**. New models across 57 brands, each from the manufacturer's own product page or datasheet for that exact model; values a source doesn't state, or contradicts itself on, were left out.

### Added
- **IDIS: 127 cameras** and **Tiandy: 106**, from their official product pages and datasheets.
- **Avigilon: 49** (H5A bullets, domes and corner models, DC1 domes), **LILIN: 37**, **AVTECH: 34**, **D-Link: 27**, **Arecont Vision: 26**, **Costar: 25**, **Zavio: 23** (from archived Zavio datasheets), **LTS: 20**, **HikMicro: 20** thermal cameras, **Luminys: 19**, **Digital Watchdog: 19** and **Pelco: 18** (Sarix Enhanced 4/4P).
- **Longse: 40** and **KBVision: 40**; **Hi-Focus: 15**, **Hanwha: 15**, **Kenik: 14**, **EZVIZ: 13**, **Ring: 13**, **Turing: 12**, **i-PRO: 12**, **Night Owl: 11** and **Milesight: 11**.
- Smaller additions: Swann 9; ZOSI, TRENDnet, IMOU, Foscam and FLIR 8 each; TRUEN, OpenEye, NOVUS and JideTech 7 each; Vicon and eneo 6; Vikylin and Axis 5; Verkada, Reolink, Eufy and Blink 4; Safire, Brickcom and Arlo 3; Bolin and AVYCON 2; and one each for Netatmo, March Networks, Lorex, Grundig, Ganz, Comelit, Cohu, Annke and Ajax.
- RTSP paths are only included where the manufacturer publishes them for that model; templates copied from other models or brands were left out.

### Changed
- **AVYCON: 27 records checked against their official datasheets.** Lighting corrected to hybrid (IR plus white light), with codecs, video streams, field of view, IR range, PoE class, SoC and microSD added. Several audio claims were removed where the datasheet lists only a microphone or a line in/out, as were IK10 and siren claims the datasheets don't support. Dimensions, colour min lux and microSD limits were removed where a datasheet contradicts itself. The black-housing NCE51F28-B and NCE81F28-B are new records, because their housing, weight and microSD limit differ.
- **LILIN: 36 Z-series records** retyped from PTZ to dome or bullet to match their product pages, and TVI/AHD-only analog models no longer list HDCVI (34 IDIS and LILIN records).
- **Tiandy: 64 records** re-sourced to current product pages, with net weights; all Tiandy product-page links now include the parameters the page needs to load.
- **Dallmeier Stadium: 14 records** re-sourced to the MK2 sheets, with codecs, 48 V DC power and field of view corrected.
- **Verkada: 13 records** marked as working locally, and corrections to Digital Watchdog, EZVIZ (CS- part numbers as aliases), Milesight, IDIS, i-PRO, Foscam, Google Nest, SimpliSafe, Ring, FLIR, YI/Kami, March Networks and D-Link records from their official pages.
- **Speco: 33 records checked against their official spec sheets.** All 33 carry Speco's NDAA Section 889 Part B statement and are now marked NDAA compliant. Sub streams, Ethernet speed, alarm I/O, power, field of view and dimensions were added or corrected, and retailer sources were replaced with the specotech.com sheets. Notable corrections: O8FD1 is IK10 (was IK07), O8VT3 runs 8MP at 20 fps (was 30), O4P25X2 has a 122 m IR range and MJPEG, and O8FB1M has audio in/out jacks rather than a built-in microphone. Claims the sheets don't support were removed (IK10 on O6B1 and O6T1, CHeKT integration on O4VT2G and O8VD3, placeholder aliases on O8VD3 and O8VT3), and values a sheet contradicts were left out: O4VT2G IR range, O8P32X IP rating, O8VD3M operating temperature and O8KT1 sensor size.
- **NDAA compliance (#348):** set on 72 cameras across 8 brands (Bosch, Costar, Eagle Eye Networks, Ganz, Homaxi, Kenik, Luma, TKH Security) whose official pages state Section 889 compliance, contributed by rev2ret in #444. NDAA claims were removed from 19 feature lists where the manufacturer's page and datasheet don't state it for that model: 12 older Costar/Arecont ConteraIP models, 6 Kenik analog HD cameras and Homaxi IPC8TF4R8-AD2. Bosch NBI-7803-AX now cites its own datasheet.

### Removed
- **American Dynamics**: its 41 records duplicated Illustra part numbers and were removed; the one model Illustra didn't have (IFS16-M10-BT03) moved to Illustra.
- **8 records for products that don't exist as listed**: Nest Cam Outdoor (Wired), SimpliSafe Indoor Camera Gen 2, Foscam V4EC-WB (Foscam sells the V4EC-W and V4EC-B, now aliases of V4EC) and five LILIN K/PK variants with no product source.

---

## [2.39.0] — 2026-12-11

**30,319 cameras / 239 brands** (+101) and **4,544 recorders**. Ethernet port speed on 2,379 more cameras, 101 new Anpviz cameras, impact (IK) ratings on 77 more cameras (61 from a community contribution), 381 records enriched and about 40 corrected from official spec sheets.

### Added
- **101 Anpviz cameras** from Anpviz's official product catalogues (V6-2026 H2 and V5-2025, linked from anpviz.com) and anpviz.com product pages: turrets, domes, bullets, panoramic and dual-lens cameras, mini PTZs and 4G/solar models. Each record cites the catalogue edition that lists the model; models whose catalogue entry was ambiguous or contradictory were left out.

### Changed
- **`ik_rating` on 61 more cameras** (52 Alibi, 4 Avtron, 2 Speco, and one each for Dahua, Cisco Meraki and GW Security): 58 IK10, 2 IK08 and 1 IK07. Each value was already stated in the record's features and is now in the field. Contributed by @rev2ret in #442 (part of #162).
- **`ik_rating` on 16 more cameras from their official datasheets** (Dahua, Hikvision): only where the model's own spec table or feature list states the rating. Sheets that mention IK10 only in series-wide text ("may vary", "select models") or list Vandal Resistance N/A were left out (part of #162).
- **`network.ethernet_speed_mbps` on 2,379 more cameras**, only where the manufacturer's datasheet or product page states the port speed for that exact model: i-PRO 517, TVT 346, Sunell 331, Vivotek 256, Bosch 183, Kedacom 179, Uniview 166, Hanwha 128, Dahua 99, Axis 74, Ubiquiti 39, Cisco Meraki 28, Hikvision 26, Trassir 8. Cameras whose sources don't state a speed were left empty. 9 existing values were corrected (Axis P1487-LE, Q1800-LE, Q1805-LE, Q1806-LE, Q3626-VE and Q3628-VE are gigabit; Axis Q8685-E and Vivotek SD9362-EH/SD9366-EH are 10/100).
- **Connectivity corrected on cameras without an Ethernet port**: Cisco Meraki MV2 (Wi-Fi, USB-C power; PoE only via an adapter), Ubiquiti AI Theta lens modules, G3/G6 Instant and G4 Doorbell/Doorbell Pro, Axis F4105-LRE and FA4115 sensor units, Vivotek IP8160-W, Hikvision DS-2XS2T47G1-LD/-LDH (solar 4G) and DS-2CFP34/38-EU (network over the power line). Meraki MV13 gains Wi-Fi.
- **Cisco Meraki weights and PoE draw** corrected from Cisco's datasheets (MV12, MV22, MV72) and added for MV63 and MV93.
- **About 40 records corrected where the model's own datasheet or product page contradicts the record**: HiLook IPC-B129HAA-LU, B429HAA-LU and T229HAA-LU have no microSD slot (only the -LUF variants do); Sony DH/RS/RX H.264 frame rates at full resolution; TKH PD920 lens, power and frame rate, PD900 (no IR illuminator) and XCU ONVIF profile; Bolide hybrid lighting and power; Amcrest IP4M-1098EW-AI microSD, IP8M-2899EW-AI-V2 colour min lux and weight, IP2M-842E aperture; GeoVision GEB4900 (external microphone and speaker) and SD4825-IR (IP67); EverFocus, Panasonic and Avycon audio; Uniview IPC2105SB-ADF16KM-I0 microSD; and a few Anpviz values.
- **381 records enriched from official spec sheets and catalogues**, add-only (no existing value was changed). Fields filled where the sheet states them for that exact model: black-and-white min lux, power voltage and draw, PoE class, microSD capacity, lens aperture, sensor, IR range, codecs and per-stream breakdowns, protocols, field of view, IP/IK ratings, operating temperature, size and weight, and NDAA where the manufacturer states it. Brands: GeoVision 78, Anpviz 63, Sony 60, ACTi and Alibi 37, Mapesen 34, Panasonic 15, Avycon 15, Hanwha 13, Amcrest 13, HiLook 11, EverFocus 10, Bolide 8, ABUS 6, TKH Security 5, Bosch 4, Hikvision 3, and a few others. 10 EverFocus records that had no sources now cite their product pages.

---

## [2.38.0] — 2026-12-06

Dataset unchanged: **30,218 cameras / 239 brands** and **4,544 recorders**. The offline viewer in `docs/` now has most features of cctv-database.com.

### Added
- **Offline viewer (`docs/demo.html`)**, still with no dependencies and no network calls beyond the local JSON files. Serve `docs/` with any static server (`python3 -m http.server`). New linkable views:
  - camera pages with streams, configs, community notes, NDAA, chipset, an RTSP URL builder, Frigate YAML and matching recorders;
  - brand directory and brand pages, recently added cameras and the five collections;
  - side-by-side compare (up to 4 cameras, differences highlighted);
  - RTSP URL guide per brand with a URL builder, a multi-camera Frigate config generator and a bandwidth and storage calculator;
  - recorder finder, recorder pages with compatible cameras, and recorder compare.
- The finder adds punctuation-tolerant search, video type, PTZ autotracking and community-notes facets, a "hide discontinued" switch, filter chips and a compare tray.
- `npm run build` copies `data/rtsp-patterns.json` to `docs/` for the viewer.

---

## [2.37.0] — 2026-12-05

Dataset: **30,218 cameras / 239 brands** (+199 net: 200 new models, 1 duplicate merged) and **4,544 recorders**. A new brand, FlexWatch; the first Hikvision video intercom door stations; and new Canon, Grandstream, CohuHD, ACTi, Pelco, Rhombus, Avigilon, JVC, 360 Vision, Eagle Eye, March Networks, Vicon, Videotec, Oncam, Ubiquiti and Synology models.

### Added
- **FlexWatch (Seyeon Tech): 39 cameras, new brand.** Bullets, domes, PTZs, a pan-tilt bullet, a miniature camera, global-shutter LPR box cameras and all-in-one LPR units from 2 MP to 8 MP, from FlexWatch's official spec sheets. Where FlexWatch states the chip, the record carries it in `soc` (17 Ambarella, 11 Eyenix).
- **Hikvision: 34 IP video intercom door stations**, typed `doorbell`: from the Pro Series the KV8 and KV6 villa door stations and the KD8003 and KD8005 modular main units, and from the Ultra, Value and 2-wire IP series the KV9503, KD9203, KD9403, KD9633, KD9434, KD9664, KD3003 and KD8003Y. Flush-mount, stainless and fingerprint versions with the same camera are listed as aliases.
- **Canon: 17 network cameras** from Canon Marketing Japan's spec pages: VB-H730F Mk II, VB-S905F Mk II, VB-M620VE/D, VB-M741LE and VB-M740E (H2), the VB-R10VE, VB-R11VE, VB-R11, VB-R12VE and VB-R13 PTZs, VB-S32VE/D, VB-S820D, VB-S920F, and the VB-H45 and VB-H43 PTZs.
- **Grandstream: 15 cameras.** The discontinued GXV3610, GXV3611IR, GXV3615 (PoE and Wi-Fi), GXV3615WP, GXV3651, GXV3662, GXV3672 and GXV3674 HD and FHD models, from Grandstream's archived manuals and datasheets.
- **CohuHD: 13 cameras.** Helios 3920HD, 3960HD, 3930HD and 3920SD, RISE 4220HD and 4290HD, the 3430HD, 3440HD and 3490HD thermal bullet, and the 8800HD positioner and stand-alone camera, mostly from archived CohuHD datasheets (CohuHD is now CostarHD).
- **ACTi: 11 cameras** (B412-P1, Z84-P1, Z42-P1, A819, B915H, KCM-8111, KCM-8211, ACM-3101, ACM-4201, TCM-3411, TCM-4511) and **Pelco: 8** Sarix Enhanced 4 non-IR 10.9–29 mm domes (2, 4, 6 and 8 MP, outdoor and indoor).
- **Rhombus: 5 cameras** (R650 PTZ, R400, R510, R360 fisheye, R170).
- **Avigilon: 6 cameras.** The Universal H6A Fisheye (8 MP 360° and 180°, 12 MP 360° and in-ceiling) and the H5A Dual Head Indoor in 6 MP and 10 MP.
- **JVC: 18 legacy VN-series cameras** (VN-V685U PTZ, VN-V225U, VN-H657U and VN-H657WPU, VN-C215V4U and VN-C215VP4U, VN-C655U, VN-C625U, VN-C205U, VN-C10U, VN-C11U, VN-C20U, VN-C30U, and the VN-C1U, C2U, C3U, C2WU and C3WU web cameras), from archived JVC Professional brochures.
- **Oncam: 11 fisheye cameras** (Evolution 12 EVO-12-NID, NCD, NMD, NRD and SS2; Evolution 05 EVO-05-NCD, NMD, NRD, SS2 and LID; Evolution 180 EVO-180-WED), from archived Oncam datasheets.
- **360 Vision Technology: 8 cameras.** Affiniti 2 and Affiniti HD, Eclipse TC Stainless 640 and 336, Eclipse HD Stainless, Predator Dualview, Predator Ultra HDA and Predator Ultra Hybrid.
- **Eagle Eye Networks: 4 cameras** (DB15 varifocal bullet, DX03 dual-sensor panoramic, DP01 pinhole, CC02 Wi-Fi cube) and **March Networks: 3** (EL2 and EL5 NanoDome, EL2 Bullet).
- **Vicon: 3 cameras** (CE202D-WN, V921D-39D-IP, V1020-WIR-180-1-G), **Videotec: 2** ULISSE PTZs (28x and 36x camera modules), **Ubiquiti: 2** (UVC-G3-Dome, UVC-G3-Micro) and **Synology: 1** (FC600 fisheye).

### Changed
- **Canon VB-R13VE** corrected from Canon's datasheet: 1/3" sensor, 4.4–132 mm F1.4–4.6 lens, 62.6–2.2 field of view, 30 fps maximum, power options and external audio.
- **Avigilon aliases.** 28 Alta cloud retention-plan part numbers (-30, -60, -120, -365) for the H6A PTZ, H6M, H6SL and H6A Dual Head are listed as aliases on the matching camera, with the Alta datasheet as a source.
- **Avigilon H3 micro dome 1 MP:** model codes corrected from 10-H3M-… to 1.0-H3M-…, as the datasheet prints them.
- **ACTi E99M and E929M:** the E-99M-THR and E-929M-THR codes are listed as aliases.

### Removed
- **Duplicate Avigilon record.** `avigilon-h5dh-do1-ir-3mp` described the same 6.0C-H5DH-DO1-IR as `avigilon-h5dh-do1-ir-6mp` and is merged into it.

---

## [2.36.0] — 2026-11-28

Dataset passes **30,000 cameras: 30,019** (+76 net: 146 new models, 70 duplicate records merged) and **4,544 recorders**. Recorders now carry the date they entered the dataset, and 133 recorder records were re-checked against their makers' datasheets and product pages.

### Added
- **TVT Digital: 36 cameras.** The full S5 line of bullets, turrets and domes (TD-9421S5 to TD-9567S5, including the -PA active-deterrence models and the motorized and non-IR versions sold under their own order codes), TD-9462C4-A, TD-9462C4-A-PA, TD-9565C4-A and -PA, TD-9430S5L-E, TD-9530S5L-E, TD-9547E4B and the TD-9342E4B-A box camera.
- **ACTi: 25 cameras.** J31, J32, J33 and their -P1 versions, J51 and J52 turrets, Z66, Z723M and Z726M dual-light domes, Z820 and Z821, the Q750 4G solar pan-tilt, Y36 and Y56 analog cameras, Z412-P1, Z812-P1, Z412-P9, Z323, Z725, the A370 and A370-P1 thermal bullets, and the A426-P9, A432-P8 and A962-P1 ALPR cameras.
- **Infinova: 12 cameras.** Earlier VT, VS, V6202, V6822, V6812 and V1772N models still documented on infinova.com.
- **GeoVision: 10 cameras.** UA-R500F2, UA-R580F2 and UA-R800F2 eyeball domes, UA-B40004F, five UA coax analog cameras (UA-CB550F3, UA-CR200F2, UA-CR250F2, UA-CR510F2, UA-CR550F2) and the GV-GTMB5831 thermal bullet.
- **Uniview: 12 cameras.** Sharp IR and dual-light bullets, turrets and domes (IPC2128SR-ADF28KM-H, IPC3618SR-ADF28KM-H, IPC2328SR-ADZK-DL3, IPC3638SR-ADZK-DL3, IPC3538SR-ADZK-DL3), IPC3616SS-ADF28K-I1, IPC3528SR-ADF28KM-WP, EC-B8F28M-V1, the PKC2641-Z28-P LPR camera and the IPC6434LR-X10-VG1, IPC6858ER-X40-VF and IPC7628EL-L-X41-VH1 PTZs.
- **Honeywell: 10 cameras.** The 30 Series IP domes, bullets, ball turrets and fisheye (HC30W42R3, HC30W45R2, HC30W45R3, HC30WB2R1, HC30WB5R1, HC30WB5R2, HC30WE2R3, HC30WE5R2, HC30WE5R3, HC30WF5R1).
- **Pelco: 10 cameras.** Sarix Enhanced 4 and 4P surface-mount IR domes with the 10.9–29 mm lens (SRXE4-2V29 to -8V29, EMD and IMD; SRXE4P-4V29 and -8V29).
- **Axis: 8 cameras.** V5914 and V5915 PTZs, XPQ1785 and the ExCam XPT Q6055, XF Q1645, XF P1377, XF M3016 and XF P1367 explosion-protected cameras, all discontinued.
- **Hanwha Vision: 7 cameras.** TNP-X6322EPT3-Z and TNP-XC6403EPT3-Z explosion-proof PTZs, the TID-A800 intercom, SNB-6010A, and the SCB-6005, SCO-6025R and SCD-6025R analog cameras.
- **Kedacom: 6 cameras.** IPC2855-Fi5N, IPC121-Bi5N, the IPC421-i020-N1, IPC425-i020-N and IPC445-i033-N PTZs, and the IPC545-F362-NL5 laser PTZ.
- **i-PRO: 4 cameras** (M-200-P, M-400-P, WV-S2130RJUX, WV-S1130VRJUX), **Milesight: 3** (PM3322-E, PM3322-E/Single, SC211), **UniFi: 2** (G6 Entry, G6 Pro Entry) and **Bosch: 1** (FLEXIDOME multi+ 7100i NMM-7703-A).
- **Aliases** on existing records: Bosch -GOV, -H and -CA variants; i-PRO Japan-market models (WV-S2136LUX, WV-S1536LBUX, WV-S1536LTNUX, WV-S2536LTNUX, WV-S1136UX and others); Hanwha SNB-H/J-6010A and -INJ bundles; Amcrest AL4M-L411W and AL4M-W301W.
- **`added` date on recorders.** `data/nvrs.json` now gives each recorder the date its file first entered the dataset, the same generated field cameras already have. It is not part of the source schema.

### Changed
- **Source notes on 9 recorders.**
  - Milesight VE0601-A and VE0602-A: the 10,000 Mbps incoming and outgoing bandwidth is what the datasheet states, and it equals the four 2.5 GbE ports combined.
  - LILIN NAV24108C: the 5,000 Mbps is the stated maximum network throughput.
  - Ernitec 0070-10404, ESP H1C864R, Luma LUM-820-NVR-64CH, Reolink RLN36, Reolink RP-N64 and Urmet 1098-334: the maker states no PoE ports.
- **Re-checked 124 more recorders** (Hanwha, Avigilon, i-PRO, Digital Watchdog, March Networks, Pelco, ANNKE and others) and updated their `last_verified` dates. Where a datasheet states no camera or channel count, as with licence-based recording servers, the channel count stays empty.

### Removed
- **70 duplicate camera records.** 68 Uniview records with an `-I12`/`-I14`/`-I15`/`-I16`/`-I18` code duplicated the `-I1` model Uniview lists (the extra digit was the megapixel count read onto the code); they are merged into the `-I1` records, and 5 more are corrected to `-I1`. Amcrest AL-P401W and AL-P402W are merged into the AL4M-P401W and AL4M-P402W records, which list them as aliases.

### Build
- The git `added` date helper is shared by the camera and recorder builds (`scripts/git-added.js`).

---

## [2.35.0] — 2026-11-28

Dataset reaches **29,943 cameras / 238 brands** (+271) and **4,544 recorders**. 275 new cameras from official manufacturer sources, hubs and kit recorders matched to the exact cameras their makers list, and verified Frigate configs from community reports.

### Added
- **Reolink: 24 cameras.** W430, Floodlight Series F751W, P320, P324, P330, P334 and RLC-1010A PoE cameras; Go G330; E320 and E321 indoor pan-tilt; TrackFlex WiFi; Argus B320-5MP and a new hardware version of the Argus 3 Ultra (3 mm lens, IP66); the B500W and B800W kit cameras; and nine Reolink Professional models (RP-PCB12M, RP-PCB8M, RP-PCB8MX, RP-PCB8MZ, RP-PCT12M, RP-PCT8M, RP-PCT16MD, RP-PCT8MD, RP-PCV8MZ).
- **Hikvision: 18 cameras.** ColorVu 3.0 and G3 models (including DS-2CD1327G3-LIU, DS-2CD1043G3-LIU/SX, DS-2CD2047G3-LIY, DS-2CD20126G3-IUY, DS-2CD23166G3-IS2UY/SL), DeepinView and DeepinViewX bullets, the DS-2DF8C435MHS-DEL, DS-2DF8C842IXG2/LM-ELY and DS-2DY5432IXG-M PTZs, and stainless-steel explosion-proof and anti-corrosion models, including DS-2XE6046G0-LIS(304).
- **HiLook: 3 cameras.** IPC-D129HAA-LU, IPC-D149HAA-LU and IPC-B469HAA-LUF/SL.
- **Axis: 6 cameras.** F2180-TE thermal sensor unit, M4348-PLR onboard fisheye, V5925 and V5938 broadcast PTZs, FA1105 and FA1125 sensor units.
- **ANNKE: 14 cameras.** C800P (I91DS), C1200P bullet and turret (I91FR, I91HR), C500P turret (I51HJ), C300 turret (I71EG), the CT1FG, C51BG and C51BM analog cameras, the I81HW four-lens multisensor, the I51CN, I71GK and I91FB Wi-Fi kit cameras, WPT800 (I91CP) and the Whiffle ML006 doorbell.
- **EmpireTech: 4 cameras.** IPC-T28IR-AS-S4, PTZ5A4K-25X-S2, the DB02F door station and IPC-T2387G3-SL.
- **Dahua: 3 cameras.** ECA7B1231-HNP-XA-F-ATC explosion-proof bullet, and the Picoo P8X and Hero H8JE 4K Wi-Fi pan-tilt cameras.
- **VIGI: 2 cameras** (C300P, C400P) and **Tapo: 4** (C425K, C550WS, C825, D315 Kit).
- **Uniview: 50 cameras.** 29 Prime I1 bullets, turrets and domes (the IPC2124SB to IPC3638SB -I1 generation, in 2.8 mm and 4 mm), 10 OwlView WP2 warm-light models, 8 LightHunter I3 dual-light bullets and domes with 60 fps and 140 dB WDR, and the Uho-B2R-M2F3-U, Uho-B2R-M2F4-U and Uho-P4SG-M44F34DH-EU 4G solar dual-lens pan-tilt.
- **Milesight: 43 cameras.** 8 G1 AI speed domes, mini PTZ domes and PTZ bullets, the MS-C9574-YPG1 fisheye, 21 TS road-traffic cameras (radar, pro bullet plus, PTZ bullet, speed dome and supplement-light models; the traffic editions differ from their MS-C security counterparts, mainly in IR range and I/O), the PMC8266-FPE and PMC8266-FGPE parking cameras, 5 TrafficX cameras, 5 4G solar kits (SP111 and SP112) and the SC411 solar perimeter sensing camera.
- **Imou: 18 cameras.** PU3E, PU5E, PU8E and PU7L in 4MP and 6MP, PU70L in 8MP and 12MP, Titan Pro, Titan Pro 4G, Titan Dual Pro, Titan Dual Pro 4G, Titan Z 4G and Cruiser SC 4G 3MP.
- **i-PRO: 24 cameras.** WV-S41500-F1, WV-S41700-F1, WV-S45500-F1L and WV-S45700-F1L AI fisheyes, WV-X45702-F1L, the WV-X45500-F1LS and WV-X45700-F1LS salt-resistant fisheyes, four U-series -V2 models, the WV-S71301-F2LW Wi-Fi camera, five remote-head cameras (WV-SC11300/SC11301/SC15300, which need a WV-SU1311-1 or WV-SU1301-1 main unit), the Remo.-only WV-B61300-ZYR, WV-B65300-ZYR and WV-B71301-F2LWR, WV-S1536LDN, WV-S2136LD, WV-S1136D and the Advidia M-5360.
- **Hanwha Vision: 10 cameras.** XNV-A9085RZ and XNV-A9095RZ PTRZ domes, XNV-A6085R and XND-A6085RV, XNO-A6014R and XNO-A8014R, the TNO-A9084ER explosion-proof bullet, the TNO-A45080R and TNO-A45090R 45MP cameras, and the Korea-market KNP-2550RHG PTZ.
- **EZVIZ: 18 cameras.** H90f Triple, C90f Triple, TY8 3K, CB30 Dual, and the CB90f Triple, CB60 Dual 4G, CB9c Dual 3K, CB90 Dual 3K, CB90x Dual 4G 3K and CB8 Lite 4G 3K+ kits with their HB versions (HB90f Triple, HB30 Dual 3K, HB60 Dual 4G, HB9c Dual 3K, HB9c Dual 3K 4G, HB90 Dual 3K, HB90x Dual 3K 4G, HB8 Lite 4G 3K+).
- **Avigilon: 8 cameras.** H6A 4MP, 6MP and 8MP short and long bullets (BO1/BO2-IR-B) and the H6A PanoPTZ (20MP panoramic with a 2MP or 4MP IR PTZ).
- **Bosch: 6 cameras.** FLEXIDOME multi 7100i and 7100i IR (NDM-7712-A, NDM-7713-A, NDM-7712-AL, NDM-7713-AL) and the MIC 7100s 4MP 30x (MIC-7803S-Z30B and the enhanced Z30BR).
- **Lorex: 7 cameras.** Connect X3 4K fixed turret, fixed bullet and vandal-resistant dome, the Connect X Series 2K+ mini PTZ dome with 5x zoom, the CN101A 4K deterrence turret, and the CA101A and CA501A analog turrets. Each names the Lorex recorders Lorex lists as compatible.
- **Eufy: 4 cameras.** PoE Cam E40, PoE Cam E41 and PoE Cam S4 (for the NVR S4), and Video Doorbell S4.
- **Digital Watchdog: 4 cameras.** DWC-MSBD08BW, DWC-MSBD08MW, DWC-MSDG08BW and DWC-MSDG08MW.
- **Sunell: 3 cameras.** SN-IPR808EDQAN-SZ-C, SN-IPR808dBZAN-VZ and SN-IPV808dEEAR-VZ.
- **Wyze: 2 cameras.** Window Bird Cam and Battery Cam (also sold with a panel as the Solar Cam).
- **Recorders: 10 added.** Reolink Home Hub, Home Hub Mini and Home Hub 2, Tapo H200 and H500 hubs, the ANNKE N48WHR and N48WEE kit NVRs and DT41BE DVR, Uniview NVR501-16E-IX-G and Hanwha PRN-3205B4.
- **Aliases:** 53 new Reolink series names on the cameras they rename (for example P327 for RLC-540A, W330 for RLC-810WA, B310 for Argus 3E, Duo P730 for Duo 2 PoE); Tapo TD20, TD21, TDB21, TD23, TD25L and D235L and VIGI C340HPWSM; Hikvision suffix variants; Ubiquiti UVC-AI-DSLR-LD; Reolink W320 on RLC-510WA; EmpireTech IPC-H4W on H4C; Dahua EPT9A1825-HNR-F-ATC and EPT9A1445-HNR-F-ATC; ANNKE black-colour SKUs and AN- order codes; Korean public-sector "G" SKUs on 31 Hanwha cameras and 22 Korea-market KND/KNO/KNP codes on 18 Hanwha cameras; Milesight's new TS road-traffic codes on 8 MS-C traffic cameras; i-PRO colour SKUs on 4 cameras; Milesight TS4441-X36RPE/W; Imou U7LP-1L6T0N on Titan Pro 6MP; the AS and LA regional versions of the Uniview Uho-P4SG; 50 black-housing and closed-dome Avigilon H6A/H6X SKUs; Bosch hydrophilic-bubble (-H) and TAA (-GOV) versions; Reolink's Hub 1, Hub P1, Hub 1 Lite and Hub 1 Pro names on the Home Hub range; Reolink Altas Series B630, D340B and Floodlight Series F310B; and Tapo multi-pack and kit SKUs (C110P2/P4, TC70P2, TC72P2, C420S4, HB112, HB410, HB610); regional Eufy SKU codes on 14 cameras; Aqara G5 Pro and G3 model and kit codes; Swann SWIFI-EVOVDB and NVW-MAXV2CAM; Lorex W881AAD-F and E895AB-Z4-R; Sunell SN-IPV808eEEAR-SZ-C; TVT TD-9846SP1-B(BA/G4/WR2); and Tiandy project-market codes on 17 cameras.

### Schema
- **Recorders: new `compatible_cameras` field.** A list of camera ids for hubs and wireless-kit recorders that only take the cameras their maker lists. When it is set, the recorder is matched to those cameras only, instead of by brand, ONVIF and resolution. The recorder build checks that every id is a camera in the dataset. Set on the Reolink Home Hub, Home Hub Pro, Home Hub Mini and Home Hub 2 (37 cameras each), the Tapo H200 and H500 (98 each), and the ANNKE N48WHR, N98WHR and N48WEE kit recorders.
- **Cameras: new `storage.compatible_recorders` field.** The recorder ids the maker names for a camera. They are always matched to it, and a camera with no RTSP or ONVIF of its own is matched only to them and to the hubs that list it. The recorder build checks every id. Set on the Reolink E1, E320 and E321, which Reolink says work with PoE NVRs on hardware N7MB01, N6MB01 and N5MB01 (RLN8-410, RLN16-410 and RLN36) as well as the Home Hub range.

### Removed
- **Reolink Home Hub, Home Hub Pro and Home Hub Mini camera records.** They are recorders, not cameras, and are now only listed as recorders. Their aliases and sources moved to the recorder records.

### Fixed
- **Hub and kit-recorder compatibility:** cameras on the makers' official lists now say which hubs or kit recorders they work with: 98 Tapo cameras (H200 and H500, with the hardware versions TP-Link excludes noted), 27 Reolink battery cameras (Home Hub, Home Hub Pro, Home Hub Mini and Home Hub 2) and 9 ANNKE kit cameras.
- **Reolink RLC-1224A** is IP67, as its datasheet states (was IP66).
- **Reolink E1:** the record now matches the current 4MP model; the first 3MP generation is noted in its release notes. It was labelled 1080p.
- **Tapo D235:** resolution and aperture in the feature list corrected to 2K 5MP and F1.8.
- **Hikvision iDS-2CD7587G2-ZHS and iDS-2CD7547G2-ZHS:** now list their 2.8–12, 8–32 and 10–50 mm motorised lens options.
- **Hikvision iDS-2CD5T87G2/V-XZHSY:** lens, aperture, field of view, size and weight removed; they came from the fixed-lens model's datasheet.
- **Hikvision DS-2CD20126G3-IY:** audio and alarm ports removed (the datasheet lists none); codecs, streams and power now follow the datasheet.
- **Hikvision DS-2XE6046G0-LIS:** the 304 stainless variant is a different camera and has its own record now.
- **HiLook IPC-B469HAA-LU:** a duplicate copy filed under Hikvision was removed.
- **ANNKE C300 (I71EP) and C500P (I51FV)** are bullets, not turrets; I51FV's size and weight corrected.
- **Hikvision DS-2XS2T41G1-ID:** weight was the battery's 185 g; the camera weighs 1.42 kg.
- **Hikvision DS-2XE6086G0-LIS:** the 304 stainless variant is a different camera (30 m IR, 12 VDC) and is no longer listed as its alias; it is part of the new DS-2XE6086G0-LIS(316L) record.
- **HiLook IPC-B469HAA-LU:** the LUF/SL and LUF/SRB variants (microSD slot, speaker, strobe) moved to their own record.
- **Imou Titan Pro 6MP** weighs 790 g and **Cruiser SC 4G 5MP** 526 g (128 x 159 x 196 mm), as the current official pages and datasheets state; the earlier hardware revisions' values are kept in the release notes. Reseller and dead sources were replaced with official ones.
- **i-PRO WV-B71301-F2LR** is a Remo. cloud-service camera that i-PRO says can't connect to recorders; it is no longer listed as NVR-compatible.
- **Recorder compatibility:** 23 new cameras now name the recorders or hubs their maker lists for them (Reolink, Tapo, ANNKE and i-PRO), with the official compatibility page as a source.
- **Lorex E893AB (#433):** a community report says RTSP is on by default and the camera works in Frigate. The record no longer says it needs the cloud, and it now has an unverified Frigate config using the Dahua stream path that other Lorex cameras use. Reported via the website by TS07.

### Verified Frigate configs
- **Reolink RLC-811A (#434):** verified on Frigate 0.18.2, with main for record and sub for detect. The detect size is now the 640x360 sub stream, and the notes say RTSP is off by default (Network > Advanced > Server Settings). Reported by talllguy.
- **Reolink Duo 2 PoE (#435):** verified on Frigate 0.18.2 at the 1536x576 detect size. The sub stream is H.264, not H.265. Reported by talllguy.
- **Reolink RLC-1224A (#436):** verified on Frigate 0.18.2. The record now lists the 896x512 H.264 sub stream, and detect uses that size. Reported by talllguy.
- **ANNKE I81EM (#432):** the streams were reported working on Frigate 0.17, but Frigate PTZ autotracking does not work on this camera, so the config now says so. Reported via the website.

## [2.34.0] — Unreleased

### Fixed
- **Storage: 271 cameras now set `storage.onboard`.** They listed a maximum microSD size but did not say they had a card slot. AVYCON (101), Bosch (50), Panasonic (33), TRUEN (25), Hikvision (22), Hyundai (12), Anpviz (9), QuarkView (9), Tapo (6), FLIR (4).
- **Trassir: 29 aliases removed** that held the maker's product description paragraph instead of an order code or name. One of them described a different model.
- **Trassir: 4 operating temperatures** written with a dash and ellipsis (`–10 … +50`) now use the standard `-10 to 50` form (TR-D7121IR1W, TR-D8121IR2W, TR-H2L1, TR-H2S1).
- **BEWARD BD3990FL2 and BD3990FLM:** focal length read `. 1.65`; it is now `1.65` mm, as on BEWARD's product pages.
- **Stray spaces removed** from the RVi-1NCE2020 (3.6) and RVi-2NCR54605 (2.7-13.5) model names and from one Dahua SD6CE245GB-HNR alias.
- **Hikvision DS-2DE3404W-DET5:** an empty focal length value was removed.

### Changed
- **Tapo C250 (#430):** its Frigate config was reported working on Frigate 0.18.2, so it is now marked verified. The reporter's setup for live view on iPhone and iPad (a go2rtc restream with H.264 video and AAC audio for MSE) and two-way talk (a go2rtc `tapo://admin:<password>@{ip}` source, ONVIF on port 2020) is added as a community note. Reported via the website by Liero.
- **NetBox Device Type Library export (#429):** `scripts/gen-netbox.js` now maps a sub-brand to the manufacturer the library already uses, with a model prefix. Cisco Meraki cameras are written as manufacturer `Cisco`, model `Meraki MV22`, file `device-types/Cisco/Meraki-MV22.yaml`, slug `cisco-meraki-mv22`, matching the library's 86 existing Meraki devices. Before writing a new manufacturer, the script warns when its name contains an existing library manufacturer or when library files already use it as a model prefix. It reads the manufacturer list from a local library clone (`--dtl <path>`, or `../devicetype-library`) and skips the check with a notice when none is found. `--plan` lists where each camera would be written without writing anything.

## [2.33.0] — Unreleased

### Added
- **Moxa, new brand: 16 VPort cameras** for rail and industrial sites, covering all 9 current series. Lens, wide-temperature and conformal-coating order codes are kept as aliases. RTSP paths come from Moxa's manuals.
- **Videotec, new brand: 45 cameras**, covering legacy MAXIMUS, NVX, NTX, NTC, NXPTZ and ULISSE models, including explosion-proof and thermal cameras. These come from archived copies of Videotec's own datasheets, because videotec.com now redirects to Pelco.
- **Geutebrueck, new brand: 27 cameras** from the G-Cam E and H series, fisheye, speed dome and thermal ranges.
- **Pelco: 2 ExSite Enhanced 2 PTZ cameras** (8 MP), plus 11 order codes added as aliases on 9 existing records.
- **Video recorders: 4,534 NVR, DVR and hybrid recorders from 96 brands**, in a new `nvrs/` folder with its own schema (`schema/nvr.schema.json`). Each record states the channel counts (IP and coax), supported coax formats, incoming and outgoing bandwidth, maximum camera resolution, decoding, video outputs, drive bays and capacity, RAID, PoE ports and budget, network ports, protocols, power, size, weight and operating temperature, where the maker publishes them. Values come from official datasheets and product pages; anything not stated is left out. Records also give alarm and audio inputs and outputs, USB ports, remote connections and built-in storage where stated, plus the condition a power or weight figure was stated under. Conflicts between a maker's own documents and values left out are listed in a separate `notes` field. The build writes `data/nvrs.json` and `data/nvrs.csv`, and both are included in the release archive.

### Changed
- **Hikvision DS-2CD1023G2-IUF (#428):** its Frigate config was reported working on Frigate 0.18.2 with the main and sub streams in H.264 and the main stream with audio, so it is now marked verified.

## [2.32.0] — 2026-10-31

### Changed
- **Source checks now separate dead links from blocked ones:** only 404s, 410s, moved pages and hosts that no longer exist fail the check and open an issue. Sites that refuse automated requests are counted per host in the report instead of being listed as broken (#164).
- **Official-source check:** more manufacturer domains are recognised, and Wayback Machine copies count according to the site they archive. Records flagged as having only reseller sources fell from 3,471 to 1,828 (#336).

### Fixed
- **21 Dahua and HiLook records had no `last_verified` date (#399).** Each was checked against its official datasheet and no differences were found, so they now carry one.

## [2.31.1] — 2026-10-30

### Changed
- **Tenda CP7 RTSP (#424):** the documented path is `rtsp://<ip>:8554/profile0` (main) and `/profile1` (sub). A user reported that their CP7 serves the main stream at `rtsp://<ip>:554/ch=1?subtype=0` instead, which is the path Tenda documents for the CP3 v3 and CH3; it is likely a newer V2.x revision. This is recorded as a community note, and the Frigate notes now give both paths. The config stays unverified.

## [2.31.0] — 2026-10-30

### Added
- **QuarkView, new brand: 22 cameras** (Shenzhen Kuake Trading Co., Ltd.), starting from the TA-XM-605GP-AI-80N requested in #421. The others are PoE bullets and domes (605GP, 608GP, 629EBP, DM13EP, DM27SP), PT825-family PoE and Wi-Fi pan-tilt and dual-lens cameras, Wi-Fi, battery and solar cameras, and two Tuya cameras. Specs come from QuarkView's own product pages and family manuals. RTSP paths are included only where a QuarkView manual documents them (the Xiongmai main-stream path); app-only cameras are marked `cloud-required`.
- **41 cameras found by comparing makers' catalogues with the dataset:**
  - Milesight: 15 D2-series mini bullets and domes (PD2 / FPD2), from their own datasheets (NDAA per the datasheet)
  - Dahua: 13, including the WizColor Lite PRO line, WizSense 2 TS cameras, Lite and HDCVI full-colour models, and SD2/SD4/SD5 PTZs
  - Swann: EliteX 6K bullet, AdvancedX bullet and dome, MaxRanger4K
  - Uniview: the HC191 ANPR checkpoint units
  - Tiandy: 2; Annke: 2 (C500D I51HK, I81HZ thermal); Wyze Bulb Cam Pan Color; Reolink OMVI 2i Ultra (announced); Lorex IC301

  Every value comes from the maker's own product page or datasheet. Catalogue entries that are variants of existing records, accessories, subscription plans, unreleased pages, or products whose page has no spec table were left out.
- **50 Imou cameras** (Imou now has 164), found by comparing imou.com's product catalogue with the dataset. They include:
  - the 2MP and 3MP variants of the Bullet, Cruiser, Cell and Ranger lines (where the dataset had only the 4MP/5MP model)
  - DK3, the PS-series bullets, turrets, PTZs and dual-lens cameras (PS2M, PS3D, PS3E, PS7F, PS70F, PS8D, PS8E)
  - Rex, Rex 2D, Rex 3D and Rex VT
  - the S21FA/S41FA PoE PTZs and the T42EA PoE turret
  - Doorbell Wired and the VDP7 2-wire video door phone

  Specs come from Imou's own detail and specification pages and the datasheets they link. Model codes are recorded where Imou publishes them. RTSP/ONVIF configs are included only where the spec sheet lists ONVIF, using the Dahua path existing Imou records use (unverified).
- **eufy Window Camera E10** (T8404121), from the official us.eufy.com spec table.
- **22 more cameras from makers' stores and datasheet libraries:**
  - Amcrest (12): the NOVALINK solar, 4G and pan-tilt cameras, the AF-2M HD-analog bullets and dome, Qcam IP bullets, and the Eco 720p bullet and dome
  - HiLook (7): HAA-series domes, /SX strobe bullets and the DS-T200 Turbo HD camera
  - Campark (2): SC22 and BC1154
  - Techage (1): the DM28 8MP fisheye

  Store listings that turned out to be existing cameras now match through new aliases (EmpireTech PTZ8C42X-T180, Hiseeu HD975B-P, Amcrest IP8M-TB2886EW-AI). Campark SC30 is now an alias of the identical Toguard SC30.

### Changed
- **Imou correction pass: 96 of the 119 existing Imou records corrected** against Imou's official spec pages and the datasheets they link. The fixes:
  - values copied from a sibling variant: the 5MP Bullet 2C/2C Pro/2E Pro/3, Cell 3C All-in-One, Rex 3D R1 and Cruiser Dual records
  - the VDP7 PoE door phone carried the 2-wire model's power and Wi-Fi values
  - the Cruiser 4G night-vision range (10 → 30 m)
  - three cameras typed as box/turret that are pan-tilt (A1 4MP, PS2M 4K, Rex 3D R1)
  - Wi-Fi-only models listing an Ethernet port
  - wrong or sibling order codes (official codes are now aliases)
  - missing sensor, FOV, frame-rate and microSD values added where the sheets state them
  - two retail price strings removed

  Every corrected record says what changed in `release_notes` and cites the spec page and datasheet. Values the official sheets don't state were left unchanged. Where Imou's spec page and datasheet disagree, the record notes both.
- **Imou duplicates merged:** Imou publishes some cameras under two names with identical official spec tables. Each pair is now one record, with the other name and codes kept as aliases:
  - Ranger 2C Pro 5MP → Ranger 2 Pro 5MP
  - Cue 2 3MP → Cue 2E 3MP
  - Ranger 2C Dual 10MP → Ranger 2 Dual
  - A1 Dual → Ranger 2C Dual 6MP
  - T22EA → Turret SE 2MP

  On the website, the old camera URLs redirect to the remaining record.

### Removed
- **`imou-indoor-2k`:** it matched no Imou product. Its sources describe the 2MP fixed Cue 2, but the record claimed a 3MP pan-tilt camera. Its URL now redirects to the Imou brand page.
- **ACTi RTSP port:** 22 ACTi cameras now use port 554 instead of 7070: A214, A426, A711, A713, A826, A951, A952, A956, Q450, Q83, Z32, Z33, Z34, Z36, Z37, Z41, Z42, Z71, Z710, Z84, Z94 and Z95. ACTi's own firmware manuals give two defaults: 7070 for most firmware generations (V, A, S and C series) and 554 for newer models and the Z-series OEM line. Only records whose own manual states 554 changed; every other ACTi record keeps 7070. Configs a user has verified are never changed by bulk corrections (none of these had one). The brand-level RTSP pattern for ACTi now says 7070, with 554 for the newer lines.
- **CONTRIBUTING.md:**
  - The field reference is rebuilt from the schema. The removed `msrp_*` price fields are gone, the type, connectivity, protocol and IK enums are corrected, and 19 undocumented fields are now documented.
  - The rules now match how records are built: official sources only (retailers only corroborate), one record per camera with packaging variants as aliases, and min-lux only when labelled.
- **README:** the QA tool section now gives the correct data path.

---

## [2.30.0] — 2026-10-25

### Added
- **UNICAM Systems, new brand: 53 cameras** from the Indian maker's official catalogue at unicamsystems.com. They break down as:
  - 25 analog HD cameras (2MP, 2.4MP and 5MP domes and bullets with AHD/TVI/CVI/CVBS output)
  - 13 2MP IP bullets, domes and turrets
  - 6 IP PTZ cameras, including a thermal/optical bi-spectrum model and two vehicle-mounted units
  - 2 long-range motorized-zoom IP cameras
  - 7 4G and 4G-solar cameras

  Each record is built from that model's own datasheet. Where the live link is dead, a Wayback Machine capture of the official PDF is used instead. Models whose datasheet is unavailable everywhere are left out: the ANPR, Wi-Fi, face-capture, IP fisheye and project-series cameras, and the 4MP/5MP/8MP IP lines. Minimum-illumination figures that a datasheet doesn't label as colour or black-and-white are not recorded. IP cameras that list RTSP use ONVIF discovery, because UNICAM publishes no stream path.

- **99 CP Plus professional cameras** (CP Plus now has 205). The dataset previously held mostly CP Plus's consumer EzyKam models. This release adds:
  - IP bullets, domes, box and fisheye cameras (CP-UNC, CP-VNC)
  - PTZ cameras (CP-UNP, CP-VNP), including an explosion-proof model
  - analog HD cameras (CP-USC, CP-VAC, CP-UVC, CP-USP, Guard+ CP-GPC)
  - Wi-Fi floodlight, vehicle and Wi-Fi pan-tilt cameras

  Each record comes from that model's own datasheet on cpplusworld.com. Many of those datasheets are image-only and were read visually. Minimum-illumination figures not labelled colour or black-and-white are left out. U-series IP cameras use the Dahua-style RTSP path that the other CP Plus records use, not yet verified per model. The V-series, floodlight, vehicle and Wi-Fi lines use ONVIF discovery.

- **77 Hanwha Vision cameras** (Hanwha now has 847), found by comparing the hanwhavision.com product sitemap with the dataset. This release adds:
  - Wisenet X AI cameras (XND/XNO/XNV/XNF-A·014R) and Wisenet L, P and Q models
  - 32MP PNM-C32084RQZ multi-sensor cameras (Lumeo and SolidEDGE/WAVE bundles)
  - analog HD+ cameras (ACx, HCx, SCx), including PTZ and box models
  - explosion-proof and stainless TNO/TNU/TNM cameras: X6320 PTZ families, thermal and bi-spectrum models, multi-sensor and fisheye

  Each record comes from that model's official datasheet, or from the specifications section of its manual where no datasheet is published. Explosion-proof SKUs that differ only by certification suffix (-C/-M/-Z) are merged into one record, with the other codes as aliases. Weights that the source gives only as "up to" a maximum are not recorded. Models with no published spec table are left out, as are installation guides that don't name the model. IP cameras use Hanwha's standard `profile2/media.smp` stream path, not yet verified per model.

- **46 Axis cameras** (Axis now has 604), found by comparing the axis.com product sitemap with the dataset. This release adds:
  - 17 modular F-series sensor units: F1004/F1005-E/F1015/F1025/F1035-E, F2105-RE/F2107-RE/F2108/F2115-R/F2135-RE/F2137-RE, F4005/F4005-E, F7225-RE and the F8804 stereo unit
  - legacy M1114-E, M3113/M3114 and M3203/M3204 cameras
  - P1343–P1365 box cameras and P3343 domes
  - the Q1931-E thermal camera, the Q6000-E quad-sensor overview unit, and the Q6032-C and Q6045 (incl. Mk II -C/-E/-S) PTZs

  Most of these models are discontinued, and their axis.com pages no longer carry specs. Each record comes from that exact model's official Axis datasheet or user manual, some through archived (Wayback Machine) copies of axis.com files. Sensor units record only the sensor's own specs; codecs and streaming come from the F-series main unit. Models with no source for the exact variant are left out: Q6034-C, Q6035-C, Q6044-ZE, P3344-VE, the M1011/M1031-W, Q8721-E/Q8722-E, and the F2180-TE.

- **37 Hikvision cameras** (Hikvision now has 3,895), found by comparing Hikvision's resource-center datasheet library with the dataset. This release adds:
  - G3 Smart Hybrid Light bullets, turrets and domes (DS-2CD1x83G3, 2xx3G3, 3x63G3/3x83G3)
  - DE3A and DE7A PTZs
  - 9MP and 16MP fisheyes
  - an ATEX explosion-proof PTZ
  - strobe-light AcuSense models
  - two Turbo HD analog cameras
  - an industrial stereo-vision camera

  Each record comes from that model's own Hikvision datasheet.

- **107 Hikvision variant codes added as aliases** to 83 existing records, for example /SL, /SRB and /SX strobe variants and thermal /P, /PY and /QA variants. Each alias is added only where the variant's datasheet names that exact code. They follow the dataset's one-record-per-base-model convention.

  Resource-center entries that link the wrong document are left out: a generic user manual, another model's datasheet, or a datasheet with no resolution. So are accessories listed as cameras: batteries, solar panels, cables and furnace-camera control units.

- **108 Bosch cameras** (Bosch now has 413), found by comparing the IQSIGHT (Keenfinity) product sitemap and Bosch's library of 276 camera datasheet families with the dataset. This release adds:
  - legacy DINION, FLEXIDOME and AUTODOME IP lines: 4000/5000/7000/8000 HD and MP, starlight, micro 2000/3000i/5000, 3000i/4000i IR, panoramic 5000/7000
  - AUTODOME 600/700/800, AUTODOME Easy II and AUTODOME IP 4000/5000 HD PTZs
  - FLEXIDOME analog 4000/5000 and VDC/VDN/VDI analog domes
  - DINION thermal 8000/9000
  - MIC inteox 7100i OC PTZs
  - the current AUTODOME 7100s, AUTODOME 7100i IR, FLEXIDOME 7000 VR and FLEXIDOME multi+ 7100i IR

  Each record comes from that model's official Bosch datasheet, most still hosted at resources.keenfinity.tech. A datasheet often lists several order numbers for one camera that differ only in PAL/NTSC, housing colour, bubble, mount or a regional -GOV/-IN suffix. Those are folded into one record as aliases, and 47 such codes are also added to existing records. `ndaa_compliant` is set only where the datasheet states NDAA compliance for that order number. Placeholders, accessories and SKUs whose datasheet gives no resolution are left out.

### Changed
- **Revodata I706-P-HS** Frigate config now has a second independent report that it works (#405). The camera was suggested in discussion #402 and first tested by [ElectronicBattle](https://github.com/ElectronicBattle).

---

## [2.29.0] — 2026-10-22

### Added
- **Motorola Solutions, new brand: 5 Vigilant license-plate (ALPR) cameras.** L5F (fixed), L5M (vehicle-mounted), L6D (dual-purpose LPR plus color video), and the L5Q and L6Q quick-deploy units, each from Motorola's product page and datasheet. Where a datasheet states a value two ways (L6D lists 3.0MP beside a 1440x1080 image resolution), the record keeps the stated pixel resolution and notes the conflict. Avigilon and Pelco stay separate brands.
- **Genetec, new brand: 4 AutoVu license-plate (ALPR) cameras.** SharpV (current G3, 1920x1200), the earlier SharpV G1/G2 (1280x960), the vehicle-mounted SharpZ3 and the SharpX, from Genetec datasheets and TechDocs. Models whose resolution Genetec doesn't publish (SharpX VGA, Cloudrunner) are left out.
- **Bosch MIC IP starlight 7000 HD** (MIC-7130-PB4/PG4/PW4): the 720p 30x ruggedized PTZ, from Bosch's archived official datasheet.

### Fixed
- **IMOU Cruiser 4MP** night vision is hybrid (IMOU's Smart Color Night Vision), not IR-only (#416).
- **Reolink E331** Frigate config is now community-verified on the main stream (#415).

---

## [2.28.0] — 2026-10-21

### Added
- **157 Dahua cameras** (Dahua now has 2,695) — every model in Dahua's official catalogue that the dataset lacked, from each model's product page and datasheet: 50 IP cameras (the new WizSense 3 `-IL` line, WizMind 5 5853Z, WizMind 4/8, a 3-sensor MFW), 18 PTZ, thermal, explosion-proof and analog models (SD5 MB-HNR, X-Spans S2, TPC V1, Ex-certified ECA/EPT/ESD), 47 traffic, ANPR and parking cameras (ITC Spotter Sky and Nano, parking-spot detection) and 42 vehicle and project-only models. Lens or PoE twins that share one datasheet are aliases of one record. Values a datasheet does not state, or states two ways, are left out. RTSP uses Dahua's documented path, not yet verified per model.
- **100 Tiandy cameras** (49 bullet, 26 turret, 19 dome, 5 PTZ, 1 fisheye), Tiandy now has 296. Tiandy's current site is already fully covered, so these come from its retired official product pages, read through Wayback Machine snapshots; each record cites both the original Tiandy URL and the snapshot. Lens and metal-housing variants are separate records. RTSP uses the brand path the existing Tiandy records use, not yet verified.
- **272 Hikvision cameras** (Hikvision now has 3,858) — models with an official datasheet in Hikvision's resource center that the dataset lacked: the G3 and G4 EasyIP and SmartIP fixed lines (including /SL strobe and /SX two-way-audio variants), value-series G3, PTZ, TandemVu and PanoVu, anti-corrosion and explosion-proof units, and Wi-Fi, 4G and solar models. Each record is built from its own datasheet, linked in sources; values a datasheet does not state are left out. Cameras whose datasheet lists no ONVIF have no ONVIF config.
- **113 more Tiandy cameras** (Tiandy now has 409), from the same retired official product pages as the 100 above, each checked field by field against its page.
- **41 HiLook cameras** (HiLook now has 418) — current HiLook models with an official datasheet that the dataset lacked: Smart Hybrid Light 3.0 /SX bullets, turrets and domes, /SL and /SRB variants, a TandemVu 4G PTZ and Turbo HD analog models. Existing HiLook records gained the variant codes their datasheets already cover.
- **Reolink E331** (#408) — indoor WiFi 6 pan-tilt camera: 5MP at 20 fps (H.264 only), 355°/50° pan-tilt, IR to 12 m, two-way audio, microSD to 512 GB, RTSP and ONVIF. Specs from Reolink's product page and spec sheet; Frigate uses Reolink's documented `/Preview_01_main` path. Suggested by [mdorchain](https://github.com/mdorchain).
- **Ubiquiti UniFi Protect G4 Doorbell Pro PoE Kit**, from Ubiquiti's tech specs.

### Fixed
- **67 duplicate camera records merged** (redoes #391 on current data) — records that rendered the same brand + model were compared field by field and merged into the record whose id matches the model: Uniview ids with a stray megapixel suffix (`-a22`, `-dl8`) or a truncated `-dl`, Sunell ids missing the `SN-` prefix, Kedacom FN/FNB and HN/HNB slugs, Intelbras ids that dropped the "+", and a Vivotek FD816B record that duplicated FD816B-HT. No later fix was lost: #391's edits were applied only where a release had not changed the field since, and fixes made to the removed copy were carried over. The old ids redirect to the surviving camera page. Products that only share a base code keep their records: the ZOSI C186, C186A, C225, C261 and C296B variants are now named by variant (base code as an alias), and the two RVi-2NCD2089 (3.6-14) products are told apart by their RVi article numbers.
- **Model-enrichment extract** (`data/model-enrichment.json`) refreshed: 12,398 → 28,593 models.
- **Matrix SATATYA (114 cameras, #407)** — every Matrix camera carried an RTSP path (`/1/1`, `/1/2`) that no Matrix document gives, and an owner reported it does not work. Matrix publishes no RTSP path for its fixed cameras (installation guides, system manual, wiki), so those records now point to ONVIF, which discovers the stream URL. The PZCR50ML42CWP PTZ takes the `/main` and `/sub` paths its own system manual lists.
- **Annke I91BK (#409, #410, #412)** — the Frigate config (main stream `/Streaming/Channels/101`, ONVIF PTZ on port 80) is now owner-verified on Frigate 0.18.2. Frigate autotracking is marked unsupported: the camera reports MoveStatus IDLE right after a move, and ONVIF zoom only reaches whole optical steps (community notes). Reported by [nikosch86](https://github.com/nikosch86).
- **Amcrest IP4M-1098EW-AI (#411, #413)** — the main stream only answers with `&unicast=true&proto=Onvif` appended; the template now includes it and is owner-verified on Frigate 0.18.2. Frigate autotracking works with relative zooming once focus is set to Manual (community note on the autofocus delay). Reported by [nikosch86](https://github.com/nikosch86).
- **Verkada CF83-E / CF83-E-F (#406)** — checked against Verkada's datasheets: 12.5MP label, 3520x3520 output resolution and main stream (3536x3536 is the sensor), network and power details; the government -F edition was described as 360-degree, the lens covers 180°. The IR range stays 20 m, as Verkada states.

## [2.27.3] — 2026-10-08

### Added
- **Revodata I706-P-HS** (new brand) — tiny indoor 5MP PoE camera with an adjustable 3.6 mm M12 lens and IR, suggested in discussion #402. RTSP `/stream1` (main) and `/stream2` on port 554 and ONVIF on port 80, from the maker's manual; community-tested in Frigate by [ElectronicBattle](https://github.com/ElectronicBattle) ([review](https://github.com/blakeblackshear/frigate/discussions/24489)).

### Fixed
- **Lorex W482CAD and B451AJD doorbell (#403)** — both WiFi cameras were listed with no RTSP and as cloud-required. They stream locally on port 554 with the Dahua-style path other Lorex cameras use (main `/cam/realmonitor?channel=1&subtype=0`, sub `subtype=1`); a user runs both in Frigate through a go2rtc restream and published the working config. Both records now list RTSP, a community-verified Frigate config and a community note. Reported by [comradestu](https://github.com/comradestu).
- **Lorex W881AAD** — also listed with no RTSP; an owner streams it locally with the same Dahua path ([rroller/dahua#353](https://github.com/rroller/dahua/issues/353)). The record now lists RTSP and the stream URLs (not yet Frigate-tested). Other Lorex Wi-Fi models stay unchanged: Lorex documents the RTSP path only for its IP cameras and recorders, and no owner report was found for them.

## [2.27.2] — 2026-10-01

Data-consistency fixes from the third CCTV expert audit (2026-10-01). Every value change cites the manufacturer's own documentation and was re-checked by an independent reviewer that reverted edits its source didn't support. No new cameras.

### Fixed
- **RTSP URLs taken from iSpy (60 → 0)** — re-sourced from each maker's own documentation: TRUEN now uses its documented `/video1+audio1` paths, Panasonic PM-series keeps `/profile1` with the manual as source; where no official path exists (ZKTeco, some ABUS, Illustra multisensor, IMOU) the iSpy path was removed so the brand guide (if any) applies.
- **RTSP guides without placeholders** — Axis, Arecont Vision, LILIN, Siqura and Cisco guides no longer carry placeholders such as `<profile>` or `<uniq>`: documented defaults were filled in or the template moved to `unverified_leads`.
- **NDAA claims on brands that resell Hikvision/Dahua cameras** — checked against each maker's statement: Honeywell (89, NDAA page and datasheets added as sources), ClareVision CLR-V (25), Luma X20 (21), IC Realtime IPND (9), Amcrest AMLINK and Helix and Night Owl (brand NDAA statement) keep their claim; unsupported Amcrest claims were removed.
- **ONVIF** — `onvif_port` without ONVIF listed: 35 → 9, checked against datasheets.
- **Two-way audio** — cameras with a microphone and speaker but "no two-way audio": 112 → 75, from datasheets.
- **Stream names** — `video.streams` use `main` / `sub` / `third` on 341 more records ("Main Stream", "Stream 1", unnamed lists in descending resolution) plus 95 from datasheets; 9 left.
- **Night vision** — 4 records with type "none" and an IR range corrected.
- **Doorbells** marked outdoor (8); a substream identical to the main stream removed (1).

No new cameras.

## [2.27.1] — 2026-10-01

Data-consistency fixes from the second CCTV expert audit (2026-10-01). Every value change cites the manufacturer's own documentation (manual, support KB, datasheet) and was re-checked by an independent reviewer that reverted edits its source didn't support. Third-party RTSP lists were not used; where a maker publishes nothing, the record is left as it was. No new cameras.

### Fixed — RTSP paths
- **20 new brand RTSP guides** (`strix/verified/`), 143 verified guides in total (was 120): 360 Vision Technology, Akuvox, AVYCON, Bolin, Comelit, Costar, Dallmeier, Eagle Eye Networks, Ernitec, ESCAM, Illustra, IQinVision, LILIN, Luminys, Oncam, Tenda, Toshiba, Trassir, Urmet, Vicon, Vikylin, Zavio. Cameras without a path of their own now get their brand's documented path: cameras listing RTSP with no path at all fell from **2,750 to 1,379**.
- **Illustra (57)** — iSpy-sourced `/primarystream` → `/videoStreamId=1` + `/videoStreamId=2`, per Illustra's Gen4 manuals.
- Per-model paths where a brand's product lines differ (Mapesen face-recognition `/stream_0`, ESCAM per-model URLs, Oncam EVO-05, Vikylin series and others).
- **29 RTSP guide files** converted to the canonical shape, so brand names display correctly (i-PRO, IDIS, LTS, ZKTeco, HOLOWITS …).
- Still without any official path: Mapesen (339), NOVUS, Grundig, Homaxi, Meari, Infiniti Optics, BCS, Avtron, Secureye, CNB, Ajax and smaller brands.

### Fixed — specs and consistency
- **ONVIF** — `onvif` added to `protocols` (or a wrong `onvif_port` removed) after checking the datasheets: mismatches fell from 804 to 35.
- **PoE class vs power draw** — classes and maximum draw re-read from datasheets (a class is only kept when the datasheet prints it): contradictions fell from 350 to 114.
- **Max resolution vs main stream** — max resolution is the main-stream output, not sensor pixels: mismatches fell from 442 to 83.
- **Protocols / connectivity / storage** — `rtsp` added on 653 cameras that have an RTSP URL, `ethernet` on 333 PoE cameras, `storage.onboard` on 181 cameras that state a microSD capacity.
- **Integration names** — Blue Iris profile values collapsed to the names Blue Iris uses (8,229 records); Home Assistant `generic_camera` → `generic`, `motionEye` → `motioneye`. 4 Sonoff RTSP templates use `{user}:{pass}@{ip}`.

No new cameras.

## [2.27.0] — 2026-10-01

A data-quality release from the 2026-09-29 CCTV expert audit. Every flagged record was checked against the manufacturer's own documentation (manuals, support KBs, datasheets), then re-checked by an independent reviewer that reverted any edit its source didn't support. Values a manufacturer does not publish were left as they are rather than estimated. No new cameras.

### Fixed — RTSP paths (1,105 cameras, 15 brands)
Per-camera RTSP paths that contradicted the brand's documented format:
- **TVT Digital (404)** — `/ch01/0` → `/profile1` (main) + `/profile2` (sub), per TVT's camera manuals; the config notes now match.
- **Longse (274)** — bare `/` → `/0` (main) + `/1` (sub), per Longse's RTSP FAQ.
- **Digital Watchdog (115)** — Dahua `realmonitor` → `/profile1` + `/profile2` (DW KB 323); the brand guide was corrected too.
- **Honeywell (57)** — 35 and 60 Series → `/live1s1.sdp`, per Honeywell's series guides.
- **Mobotix (42)** — `/cam0/stream` / `/mobotix.pro/mxpeg` → `/stream/profile0` (+ `/stream/profile1` sub on single-sensor models), per platform.
- **American Dynamics (41)** — `/ufirststream` → `/videoStreamId=1` + `/videoStreamId=2` (Illustra Gen4 guides); guide corrected.
- **Panasonic Middle East PM-series (39)** — Dahua path → `/profile1` + `/profile2` (this TVT-made line differs from i-PRO WV-*).
- **RVi (13)** — `/1/1` → `/RVi/1/1` + `/RVi/1/2`, per RVi's RTSP list.
- **Uniarch (70)** — bare `/` → `/media/video1` + `/media/video2`, per Uniarch's RTSP FAQ.
- **ClareVision CLR-V (25)** — Hikvision path → `/0` + `/1`, per Clare's RTSP article; Blue Iris and Home Assistant notes now say Generic/ONVIF instead of the Hikvision protocol. Legacy CV-/CVP- models keep their path.
- **Camius (9)** — Dahua path → `/ch01/0` + `/ch01/1` for direct camera access.
- **Canon (4)** — → `/rtpstream/config1`, per Canon's VB-series operation guides.
- **FLIR (7)** — `/avc` (FLIR's science-camera path) → the security-camera paths per product family (KB 5428).
- **ACTi (4)** — `/rtsp/av0` → `/stream1` + `/stream2`.
- **EZVIZ (1)** — Hikvision `/h264/ch1/main/av_stream` → EZVIZ's documented `/ch1/main` (C6N; other models left unchanged until EZVIZ documents them).
- **Amcrest Helix RTSP (#394)** — the three Helix (`HLX-`) cameras (`HLX-IP5M-B102EW-AI`, `HLX-IP5M-T103EW-AI`, `HLX-IP8M-T303EW-AI`) carried the Dahua-style `/cam/realmonitor?channel=1&subtype=0` path used by other Amcrest models. Amcrest's KB article [Accessing Legacy Helix Devices Using RTSP](https://support.amcrest.com/hc/en-us/articles/49119561879437-Accessing-Legacy-Helix-Devices-Using-RTSP) documents a different format for this line: `rtsp://{user}:{pass}@{ip}:554/<channel>/<stream>`, with stream 1 = main and 0 = sub. Main is now `/1/1` and the substream `/1/0`, with `/1/main` / `/1/sub` noted as a fallback. Home Assistant now points at the ONVIF integration and Blue Iris at Generic/ONVIF instead of the Dahua-based options. The Amcrest RTSP guide (`strix/verified/amcrest.json`) gains the Helix templates, marked Helix-only. Reported via the website by SrDri and Michael M. (Amcrest support).
- **RTSP guides** (`strix/verified/`) — Vivotek `/live.sdp` + `/live2.sdp` (pre-0x13 firmware access names), Bosch `/rtsp_tunnel`, Hanwha multi-sensor `/0/profile2/media.smp` and ACTi legacy `:7070/` documented as valid; Digital Watchdog and American Dynamics guides corrected; Camius, Panasonic PM and FLIR templates added.

### Fixed — specs
- **`ip_rating` +301** on outdoor cameras that had none, only where the datasheet states it (Mapesen, GW Security, American Dynamics, Hanwha, Bosch, Axis, Pelco and others).
- **Resolution** — ~140 records whose megapixels disagreed with the pixel dimensions corrected from datasheets (mostly i-PRO and ACTi).
- **`weight_g`** — 15 parse errors (e.g. 5 g) corrected or removed; **`environment`** corrected on 18.
- **Brand spelling** — `Beward` → `BEWARD` (25 cameras) so the brand has one page and its full 361-camera list; `VIVOTEK` → `Vivotek` (19).

No new cameras.

## [2.26.0] — 2026-09-30

Dataset reaches **28,400 cameras / 230 brands** (+1,038). A deep gap-fill across already-covered brands from **official manufacturer sources** — every field is transcribed from a manufacturer specification (or its archived copy), and fields a manufacturer does not publish are omitted rather than estimated. No Provision-ISR models are included. Four new brands (Vivint, Defender, Geeni, Merkury); the rest fill genuine catalogue gaps found via manufacturer datasheet APIs/PDFs, China-domestic mirrors, and Internet-Archive captures of discontinued lines.

### Enriched — field backfill across covered brands (~24,000 datasheet-sourced values)
A large ADD-only backfill campaign filled missing per-camera fields (power draw, PoE class, voltage, FOV, IR range, main-stream, codecs, max fps, storage, dimensions, weight, operating temperature, aperture, focal length, NDAA, audio) from each model's official datasheet — never overwriting an existing value and never estimating one the manufacturer does not publish. Combined with the new models, the release raised filled values across the 17 core spec lanes by **+26,204** vs 2.25.0, led by **power.voltage +5,311**, **consumption_w +2,981**, **poe_class +1,376**, **operating_temp +1,857**, **dimensions +1,706**, **weight +1,450**, **aperture +1,424**, **max_fps +1,266**, **streams +1,239**.

Enrichment spanned ~40 brands to their honest floor: **Hikvision** (CN-domestic 7-series/PTZ/speed-domes via jiankongqicai spec tables), **Dahua** (local datasheets + materialfile PDFs), **ACTi** (live spec API), **Axis, i-PRO, Vivotek, Intelbras, Longse, Uniview, Bosch, Mapesen, Hanwha, Pelco, Hyundai, Alibi, Beward, Annke, Sunell, Vitek, Novus, Safire, Avycon, Trassir, Avigilon, Eneo, InVid, BCS, Anpviz, Lilin, Hi-Focus, Speco, TVT, LTS, Kedacom, FLIR, D-Link, RVi, Abus, Tapo, Jovision, Amcrest, Arecont Vision, EZVIZ, Samsung Techwin, Bolide, Ganz, Milesight, Honeywell, Geovision, Infiniti Optics, Jidetech**. `poe_class` is only recorded where a datasheet prints an explicit class number (802.3af/at without a class is left absent) — its low absolute coverage is a manufacturer-disclosure floor, not a gap.

### Fixed — data quality
- **Hanwha RTSP** — corrected all 665 Wisenet cameras to the documented `/profile2/media.smp` (main) + `/profile3/media.smp` (sub) paths (profile1 is MJPEG); PNM multi-sensor units use the per-channel `/0/profile2/media.smp` form.
- **`config_verified` reset** — 1,270 configs whose "community-verified" flag was unsubstantiated reset to `false` (31 genuinely verified kept).
- **markets normalized** — 5,910 files lowercased with synonyms unified (uk→gb, japan→jp, india→in, germany→de, turkey→tr, europe→eu).
- **analog cleanup** — stripped DVR-side `video.codecs`/`streams`/`configs` from 298 coax cameras (encoding is recorder-side).
- **PTZ retyping** — 24 DS-2DE/2DC models corrected from other types to `ptz`; genuine multi-sensor PanoVu left as `panoramic`.
- **Frigate detect** — clamped 1,421 detect blocks to a valid substream/main resolution.

### Added — four new brands (+40)
- **Defender +16** — Guard/GO/EverWatch/Frontier consumer + Defender Pro PoE bullet/dome/fisheye/PTZ/ANPR.
- **Geeni +16** — Orbit/Hawk/Scope/Look/Perch Tuya-consumer Wi-Fi cameras, doorbell, floodlight.
- **Vivint +6** — Outdoor Camera Pro (Gen 1–3), Indoor Camera Pro, Ping, Doorbell Camera Pro Gen 2 (cloud-managed).
- **Merkury +2** — Smart Wi-Fi battery/solar PT + window camera.

### Added — existing-brand catalogue expansion (+998)
- **eneo +127** — IC/IE/IP/IS/IT IP dome/bullet/box/PTZ/fisheye/thermal + M-series HD-analog (official datasheet-render PDFs).
- **TRENDnet +98** — 2 → 100 files; TV-IP 100–800 series legacy box/dome/bullet/PTZ/cloud + modern H.265, from official spec tables.
- **Meari +84** — Bullet/Speed PTZ/Cell 4G/Flight floodlight/Bell doorbell/Snap battery/Mini + S1C Plus (official OEM catalogue).
- **March Networks +25** — SE2/ME PTZ, VA2/VA4/VA5 dome/bullet/covert/360, EL/ME edge-AI, EL20 multisensor, mobile analog (was 4 files).
- **Ganz +21** — analog covert door-frame/height-strip/gang-box, IP GXi covert, PixelPro dome.
- **IDIS +16** — DirectCX 5MP analog dome/bullet/box + PoC, explosion-proof network box/PTZ.
- **Ajax +16** — TurretCam HL/HLVF, BulletCam, Superior varifocal, BatteryCam, IndoorCam (new CCTV line).
- **Vicon +11** — Anavio cloud-AI bullet/dome/fisheye/corner, Roughneck Pro PTZ/fisheye/zoom.
- **Sunba +10** (4K/48X auto-track PTZ, dual-light, 4G solar, 960H analog), **Zmodo +8**, **Reolink +7** (Elite XPro/Pro 16MP dual-lens, Argus battery-solar), **Speco +6** (HD-TVI Intensifier + temp/facial panel + 8MP AI turret), **EverFocus +6** (edge-AI Qualcomm/Jetson), **LaView +6**, **Sannce +5** (PoE + analog), **Dallmeier +5** (Panomera multifocal), **Night Owl +4**, **Geovision +4** (GT-Y series), **Planet +3**, **Milesight +3** (OpenVision), **Imou +3**, **Google/Nest +3**, **Zumimall +3**, **Cantonk +2**, **SimpliSafe +2**, **Mobotix +1**, **Kasa +1**, **Instar +1**, **Aqara +1**, **Anran +1**, **Wansview +1**, plus **Hikvision +1 / HIKMICRO +2** thermal.
- **Hikvision +199** — China-domestic PTZ (DS-2DF/iDS-2DF/DS-2DE/iDS-2DE), DS-2CD7 deep-learning, DS-2CD6 16MP panoramic/fisheye, DS-2XA AI/4G bullets & domes, DS-2DC/2PT mini-PTZ, DS-2TB/DS-2TA bi-spectrum thermal cubes, and a DS-2XS solar/4G bullet (`markets: cn` mirror + official global/dealer datasheets).
- **Honeywell +85** — 25 Series R1/R2 dual-light dome/turret/bullet (2–8MP) + WB4R4 LPR, HDZ PTZ, HC60 fisheye, legacy HICC/HIDC, S1/HEI explosion-proof, HI-series (via the Honeywell PIF product API).
- **RVi +75** — transport/marine 4STC, explosion-proof 4CFT, thermal 4TVC (thermal-only 160/400/640 + bi-spectrum), plus IP/analog/PTZ (official catalog-v2 API).
- **Ganz +21** — analog covert door-frame/height-strip/gang-box, IP GXi covert, PixelPro dome (official datasheets).
- **Vivotek +19** — Vortex AD/AF/AS/BD/BS/TD/TS line + legacy discontinued FD/IP/IZ/SD (official datasheets).
- **Hanwha +17** — Wisenet Q IR box, Wisenet X modular AI heads, covert pinhole, mobile/LPR bullets.
- **IDIS +16** — DirectCX 5MP analog dome/bullet/box + PoC variants, explosion-proof network box/PTZ.
- **Axis +16** — Q86 PT thermal, Q8685-E PTZ, P1465-LE-3 LPR, plus early Neteye 2100-series & 205/206/210/211/213/230/232D legacy (discontinued via Wayback). Corrected the existing P1465-LE-3 lens to its 10.9–29 mm telephoto per the official datasheet.
- **Ajax +16** — TurretCam HL/HLVF, BulletCam, Superior varifocal, BatteryCam, IndoorCam (Ajax's new CCTV line).
- **Kedacom +13** — box/dome/bullet/turret/PTZ/dual-lens AI cameras (EN-site spec tables).
- **Intelbras +12** — VIP IP bullet/dome, VHDM analog vehicular, VIP LPR, VIP-7200 thermal dual-lens.
- **Arecont Vision +12** & **Panasonic +4** — legacy MegaVideo/MegaView/SurroundVideo and WV IP cameras (archived official datasheets).
- **Pelco +11** — pre-Spectra-IV legacy analog: original/III Spectra PTZ, ICS Camclosure dome, CCD composite box cameras (archived spec sheets).
- **Dahua +9** — WizSense 2 Smart Dual Light HDBW domes (global) + CN 4G active-deterrence/explosion-proof PTZ/bi-spectrum thermal/ITS box.
- **Ring +8** — Stick Up Cam Elite PoE, Floodlight/Spotlight 1st-gen, Doorbell Pro/3/Battery Plus, Outdoor Cam Pro 4K, Dome Cam 4K.
- **Reolink +7** — CX410C ColorX, Elite XPro/Pro 16MP dual-lens, Argus 3E/Eco Pro/4/PT Lite battery-solar.
- **Bosch +7** — AUTODOME IP 4000i PTZ, EXTEGRA explosion-proof, MIC 7000 HD PTZ variants (archived datasheets).
- **Swann +4**, **Digital Watchdog +3**, **Google/Nest +3** (Nest Hello, Dropcam, Dropcam Pro), **Sony +2** (legacy SNC-RZ30 PTZ via Wayback), **HIKMICRO +2** (heat-resistant thermal bullets), **Cisco Meraki +2** (1st-gen MV21/MV71 via Wayback), **TP-Link Tapo +10 / VIGI +1**, **i-PRO +1**, **Eufy +1**, **CP Plus +1**.

### Notes
- **Provenance / #165:** ~3,524 records cite a China-domestic datasheet mirror or a `web.archive.org` capture of the official page rather than a live first-party OEM URL (these CN-domestic and discontinued catalogues are not reachable any other way). The data-consistency lint flags these under advisory #165; the specs are transcribed from the official (or officially-archived) datasheets. Non-blocking.
- **Validation:** `node scripts/build.js` — 28,400 cameras, all schema-valid. `npm run lint` — passes. Aggregates + `README.md` regenerated; version 2.26.0.

## [2.25.0] — 2026-09-28

Dataset reaches **27,362 cameras / 226 brands** (+2,387). A broad multi-brand expansion from **official manufacturer sources** — every field is transcribed from a manufacturer specification (or its archived copy), and fields a manufacturer does not publish are omitted rather than estimated. No Provision-ISR models are included. This release leans on two veins: **China-domestic catalogues** (models not published on the global sites) and the **Internet Archive** (discontinued/defunct-brand catalogues that survive only in Wayback captures).

### Added — nine new brands (+362)
- **Interlogix +119** — TruVision Series 3–6 IP + HD-TVI bullets/domes/turrets/PTZ/fisheye (GE/UTC, defunct 2019; recovered from Wayback).
- **Samsung Techwin +92** — pre-Hanwha SCB/SCD/SCO/SCP/SCV analog + HD-SDI + thermal (recovered from Wayback).
- **ESCAM +62** — IP / battery-solar / 4G / PTZ / fisheye / doorbell / E27 bulb consumer cameras.
- **Redvision +21** — UK ruggedised PTZ (X-SERIES Commander/Combat/Storm), Knight fixed IP, VEGA static/thermal.
- **JVC +19** — Super LoLux VN-series network box/dome/bullet/PTZ (defunct; Wayback).
- **Aoni +19** — Tuya/app consumer WiFi bullets/PT/doorbell/floodlight.
- **Toshiba +18** — IK-WB/WD/WR/WP network box/dome/bullet/PTZ (defunct; Wayback).
- **360 Vision +8** — UK ruggedised PTZ (Predator/Invictus, incl. radar + thermal).
- **Sanyo +4** — VCC/VDC network box/dome (defunct; Wayback).

### Added — existing-brand catalogue expansion (+2,025)
Deep gap-fills across ~35 already-covered brands (real specs only; no fabrication):

- **Hikvision +977** and **Dahua +195** — China-domestic catalogues (`markets: cn`): AcuSense/ColorVu/DeepinView/PanoVu/explosion-proof/solar/thermal IP + Turbo-HD analog, from the official CN datasheet mirror.
- **RVi +339** (archived IP catalogue), **Sunell +81** (CN thermal/active-deterrence/explosion-proof), **Hyundai +59** (By Demes remainder), **ACTi +40** (legacy ACM/KCM/TCM via Wayback), **Jovision +36** (CN), **i-PRO +34** (Japan-market), **EZVIZ +32**, **Longse +31**, **Axis +31** (discontinued via Wayback), **Panasonic +26** (legacy WV via Wayback), **Beward +25**, **Vivotek +23** (discontinued), **Bosch +22** (current KEENFINITY + legacy via Wayback), **Mapesen +20** (analog-HD), **Hanwha +15** (newest Wisenet AI PTZ), **Tiandy +10**, **Sony +7** (SNC legacy via Wayback), plus TVT, Uniview, Ganz, VIGI, Kedacom, Pelco, Imou, BESDER.

### Notes
- **Provenance / #165:** ~3,300 records cite a China-domestic datasheet mirror or a `web.archive.org` capture of the official page rather than a live first-party OEM URL (the CN-domestic and defunct-brand catalogues are not reachable any other way). The data-consistency lint flags these under advisory #165; the specs themselves are transcribed from the official (or officially-archived) datasheets. Non-blocking.
- **Validation:** `node scripts/build.js` — 27,362 cameras, all schema-valid. `npm run lint` — passes. Aggregates + `README.md` regenerated; version 2.25.0.

## [2.24.0] — 2026-09-25

Dataset reaches **24,975 cameras / 217 brands** (+3,402). A broad multi-brand expansion from **official manufacturer sources only** — every field is transcribed from a manufacturer specification, and fields a manufacturer does not publish are omitted rather than estimated. No Provision-ISR models are included.

### Added — twenty-two new brands (+566)
- **Hyundai +119** — HYU-series IP and HD-analog bullets/domes/fisheye/covert (By Demes, Hikvision-OEM).
- **Secureye +86** — Indian SP/SR/SG IP series, analog 4-in-1, and PTZ speed domes.
- **Edimax +61** — IC-series network cameras (cube, pan-tilt, bullet, dome, fisheye, panoramic, peephole doorbell).
- **GW Security +44** — 5/8/12 MP IP PoE bullets/domes/turrets/PTZ and analog 4-in-1.
- **CNB +40** — T-series and Alpha300 VP/VQ IP domes/bullets/PTZ/fisheye/panoramic.
- **AirLive +19** — Ovislink AirCam IP bullets/turrets/PTZ and dual-light AI cameras.
- **Montavue +19** — US prosumer IP cameras.
- **W Box +18** — ADI house-brand WBX IP and HD-analog bullets/domes/PTZ.
- **Meari +17** — WiFi / battery / solar / pan-tilt consumer cameras.
- **Techage +16** — PoE / WiFi / solar bullets, domes and pan-tilt cameras.
- **Cantonk +15** — 4G / WiFi wire-free bullets, dual-lens and PTZ cameras.
- **Zumimall +14** — battery / solar WiFi consumer cameras.
- **Zebronics +14** — analog 4-in-1, IP network, 4G and WiFi cameras.
- **Anran +14** — solar / battery WiFi pan-tilt, dual-lens and floodlight cameras.
- **Pixord +14** — network LPR, fisheye, panoramic and box cameras.
- **Sunba +12** — 20×–48× starlight / laser / 4G PTZ cameras.
- **LiToKam +10** — WiFi consumer cameras.
- **Zicom +8** — Indian IP and analog 4-in-1 cameras.
- **Commax +7** — Korean IP and HD-analog cameras.
- **Soliom +7** — solar / battery WiFi cameras.
- **Campark +7** — WiFi / solar consumer cameras.
- **ANLAPUS +5** — PoE consumer cameras.

### Added — existing-brand catalogue expansion (+2,836)
Deep gap-fills across ~75 already-covered brands, each from the manufacturer's official product pages, datasheets and spec APIs — including China-domestic (`markets: cn`) catalogues for Hikvision and Dahua (real specs only; no fabrication):

- **Longse +331**, **Hikvision +248**, **Merit LILIN +224**, **Beward +210**, **Alibi +192**, **Sunell +164**, **Dahua +132**, **Vitek +108**, **InVID Tech +95**, **Uniview +80**, **BCS +68**, **RVi +63**, **D-Link +62**, **Mapesen +52**, **Trassir +51**, **Intelbras +43**, **American Dynamics +36**, **Messoa +35**, **Nuvico +34**, **KBVision +33**, **Prama +32**, **FLIR +32**, **Bolide +32**, **Brickcom +29**, **Speco +26**, **Hanwha +26**, **Arecont Vision +26**, **Jovision +23**, **Pelco +21**, **Honeywell +21**, **Milesight +20**, **TKH Security +18**, **Digital Watchdog +17**, **Uniarch +16**, **JideTech +16**, **Kedacom +14**, **i-PRO +13**, **Grundig +13**, **ACTi +13**, **IC Realtime +9**, **ClareVision +9**, **Ganz +8**, **Costar +8**, **Zmodo +7**, **Truen +7**, **Comelit +7**, **TVT +6**, **Grandstream +6**, **EmpireTech +6**, **Amcrest +6**, **Turing +5**, **Tiandy +5**, **Godrej +5**, **eneo +5**, **Axis +5**, **Asecam +5**, **ANNKE +5**, **SV3C +4**, **Luma +4**, **Hiseeu +4**, **GeoVision +4**, **EZVIZ +4**, **Avtron +4**, **Synology +3**, **MOBOTIX +3**, **Foscam +3**, **VStarcam +2**, **Vivotek +2**, **Verkada +2**, **Sannce +2**, **Reolink +2**, **Novus +2**, **HIKMICRO +2**, **Vicon +1**, **Lorex +1**, **Infinova +1**, **EverFocus +1**, **Camius +1**, **Avycon +1**.
- Camera families span bullet, dome, turret, PTZ (with auto-tracking where applicable), fisheye/panoramic, multi-sensor, thermal/bi-spectrum, explosion-proof / marine / onboard, solar & 4G, laser PTZ, ANPR/LPR, active-deterrence, doorbell/door-station, and HD-analog (AHD/TVI/CVI) lines. HD-analog records carry `connectivity:[coax]` / `protocols:[hdcvi]` with encoder-side fields omitted; IP records carry ONVIF/RTSP with Frigate/Home Assistant/Blue Iris `configs`.

### Changed — data-quality passes
- Cross-brand and within-brand OEM de-duplication by normalized model number (region/color/lens-config variants folded into `aliases`).
- Analog HD cameras normalized to native sensor resolution rather than interpolated marketing megapixels; enum/format corrections (`power_source`, `protocols`, source URIs) applied so every record passes strict schema validation and the data-consistency lint.

## [2.23.0] — 2026-09-23

Dataset reaches **21,573 cameras / 195 brands** (+5,752). A large multi-brand expansion from **official manufacturer sources only** — every field is transcribed from a manufacturer specification, and fields a manufacturer does not publish are omitted rather than estimated. No Provision-ISR models are included.

### Added — ten new brands (+355)
- **AVTech +89** — DGM-series IP cameras (2–8 MP domes/bullets/turrets, motorized varifocal, PTZ, fisheye, dual-lens and active-deterrence models).
- **Zavio +60** — network camera catalogue (bullet/dome/box/cube).
- **Yudor +44** — IP camera range.
- **Bolin Technology +36** — professional NDI / IP / Dante-AV PTZ and box cameras.
- **LevelOne +32** — network camera range.
- **ZOSI +30** — consumer PoE / WiFi / battery-solar / analog cameras.
- **TOGUARD +25** — consumer WiFi / solar / PoE cameras and doorbell.
- **Verint FSS +17** — enterprise IP cameras.
- **BESDER +16** — WiFi / 4G / solar PTZ, bullet and bulb cameras.
- **Nooie +6** — consumer WiFi cameras (360 pan-tilt, indoor, pro, baby).

### Added — existing-brand catalogue expansion (+5,397)
Deep gap-fills across ~95 already-covered brands, each from the manufacturer's official product pages and datasheets (real specs only; no fabrication):

- **Intelbras +459**, **Mapesen +376**, **Hikvision +303**, **TVT +288**, **Vivotek +269**, **Uniview +249**, **Sunell +235**, **Comelit +190**, **Dahua +144**, **RVi +135**, **i-PRO +133**, **Alibi +129**, **Beward +120**, **Speco +105**, **Hi-Focus +95**, **LTS +90**, **Longse +89**, **ACTi +86**, **Amcrest +70**, **Grundig +68**, **TRASSIR +64**, **Tiandy +57**, **Digital Watchdog +54**, **Matrix +52**, **Axis +50**, **Bolide +50**, **Hanwha +50**, **Prama +47**, **Dallmeier +43**, **EZVIZ +43**, **Avycon +41**, **GeoVision +40**, **Jovision +40**, **CP PLUS +38**, **Vitek +38**, **Ganz +37**, **Infinova +37**, **Honeywell +35**, **Illustra +35**, **D-Link +34**, **Foscam +34**, **Avtron +32**, **Vicon +32**, **VIGI +32**, **Vikylin +31**, **eneo +30**, **Hiseeu +30**, **JideTech +29**, **Lorex +29**, **Uniarch +29**, **FLIR +26**, **HiLook +26**, **Swann +25**, **VStarcam +25**, **Tapo +24**, **Costar +23**, **Night Owl +22**, **HIKMICRO +21**, **Sannce +21**, **Zmodo +20**, **ANNKE +19**, **IDIS +19**, **SriHome +18**, **ABUS +17**, **ClareVision +15**, **Eagle Eye Networks +15**, **Kedacom +15**, **Kenik +15**, **Ring +15**, **Verkada +15**, **Milesight +14**, **Novus +14**, **Bosch +13**, **OpenEye +13**, **INSTAR +12**, **ieGeek +11**, **Anpviz +10**, **Avigilon +10**, **Cisco Meraki +10**, **Wansview +9**, **ESP +7**, **Imou +7**, **eufy +6**, **Pelco +6**, **Ubiquiti +6**, **Blink +5**, **Wyze +5**, **Arlo +3**, **Xiaomi +3**, **Boavision +2**, **Galayou +2**, **Kasa +2**, **Homaxi +1**, **LaView +1**, **MOBOTIX +1**, **Reolink +1**, **Sparsh +1**.
- Camera families span bullet, dome, turret, PTZ (with auto-tracking where applicable), fisheye/panoramic, multi-sensor, thermal/bi-spectrum, explosion-proof, ANPR/LPR, active-deterrence, doorbell, and HD-analog lines. Cross-brand OEM duplicates (e.g. Arecont ConteraIP model numbers shared across Arecont Vision / Costar / IDIS) were de-duplicated by normalized model number.

### Changed — data-quality passes
- **`video.streams[]` backfill/enrichment** for the 2.22.0 additions (~2,900 records): per-stream capability breakdowns (name / resolution / fps / codec) — full main+sub where a datasheet publishes a per-stream table, accurate main-only otherwise (issue #177).
- **Dahua field-of-view + dimensions backfill** for the 2.22.0 WizMind additions (`field_of_view_deg`, `dimensions_mm`).
- **Re-sourcing to official URLs** — ABUS, Tiandy and Bosch records whose sources were reseller/dead links now point to official manufacturer sources (issues #336/#164).

## [2.22.0] — 2026-09-22

Dataset reaches **15,821 cameras / 185 brands** (+3,416). A large multi-brand ingestion from **official sources only**:

### Added — Dahua expansion (+59): China-market catalogue + WizMind 4 datasheets
- **Dahua +59**, all from official Dahua sources (dahuatech.com product pages and dahuasecurity.com datasheets), real specs only with per-camera Frigate/Home Assistant/Blue Iris (Dahua RTSP/ONVIF) configs:
  - **China-market (+17, `markets: [cn]`):** DH-S2-4M Wi-Fi PTZ; entry/starlight IPC lines (HDBW6243R-ZAS, HDW1330DC-A, HDBW4243R-AS, HDW2233C-A, HDW2233DC-A, HDW62W8X-A, HFW62W8Z-I2, X13-A-I2, X13-I1); warm-light full-color (HFW2233DM-LED, HDW2233DT-A-LED, HDW2433T-A-LED); Wi-Fi bullets (P20A3-W, P20A3-WT); and the 行业夜视王 / "Industry Night Vision King" full-color models (HFW5459DM3-JM, HFW5459M1-YL-SA-PV-LED, plus alias added to HFW5859M3-PV-AS-JM).
  - **Global WizMind 4 datasheets (+42):** Smart Dual-Light "S-IL" domes/turrets/bullets (HDBW…E-S-IL, HDW…T-S-IL, HFW…TC1-S-IL, 2/4/6/8MP); WizColor 24/7 full-color "PRO" turrets/bullets incl. siren-and-light active-deterrence (…-AS-PRO, …-AS-PV-B-PRO); and the AI IR range — fixed E-AS/EM-S and multi-focal T-AS plus motorized-varifocal R-ZAS domes, T-ZS turrets and T-ZAS bullets (2/4/5/8MP, F1.4/F1.5).

### Added — existing-brand catalogue gap-fills (+655)
- Deep gap-fills of nine already-covered brands, each from the manufacturer's official product pages/datasheets (no fabrication; full Frigate/Home Assistant/Blue Iris configs; OEM-accurate RTSP paths): **Axis +309** (M/P/Q network + thermal, from official datasheets), **ACTi +181** (A/B/D/E/I/K/Q/Z series, NDAA authoritatively flagged), **Tiandy +96** (AK/Spark/Pro/PTZ/Wireless/Sunflower), **Milesight +38** (AI Motorized/Speed-Dome/full-color/LPR/radar-5G variants), **Panasonic +27** (PM-* Dahua-OEM line — distinct from the separate i-PRO brand), **Ubiquiti +1** (UniFi Protect AI Theta), **Sony +73** (near-complete SNC catalogue: EB/EM/VB/VM/DH/EP/ER/WR/RS/RX/ZM/ZP/EMX/XM/HM/CX from official datasheets) + **TP-Link TL-IPC584EP-W4** (issue #379). Discontinued/unsourceable models were skipped rather than guessed.

### Added — IDIS full IP catalogue (+100)
- **IDIS +100** (1 -> 101): the full DC-* DirectIP camera range (dome/bullet/turret/PTZ/fisheye/box + explosion-proof + Edge-AI + 20MP multi-directional), from the official IDIS product datasheets and spec pages. Analog DirectCX (TC-*), intercoms, and AI appliances excluded; NDAA flagged per page.

### Added — 15 new brands (+643): consumer/prosumer & regional catalogues
Full-catalogue sweeps of fifteen previously-uncovered brands, each sourced from the manufacturer's own site/datasheets (no fabrication; fields absent from a source are omitted, and every record carries a Frigate/Home Assistant/Blue Iris `configs` block assigned by detected OEM lineage):
- **Safire +194** (#170) — SF-* IP + HDTVI catalogue from official cloudfront datasheets; **current IP range detected as TVT-OEM** (`/profile1`), not Hikvision, with the older WH series correctly flagged Hikvision-OEM and analog set to HD-over-coax.
- **Anpviz +105** (#171) — H-Series + U-Series (NDAA) from official product datasheets; Dahua-OEM (`/ch01/0`).
- **Trassir +98** (#172) — DSSL TR-* IP + analog, full text spec tables from product pages.
- **Vikylin +93** (169→95) — full catalogue from official Vikylin datasheets; Hikvision- vs Dahua-format configs per datasheet.
- **Tenda +36** (#173) — from official Tenda product datasheets, including discontinued models.
- **Ernitec +28** (#174) — NDAA Pluto/Wolf/Deimos (incl. bi-spectral thermal)/Jupitor/Orion/Saturn/Mercury from Icecat-style attribute tables.
- **Jooan +18** (#175), **Jennov +16** (#176), **YI +10** (#177), **Galayou +9** (Wansview-OEM, #178), **Kami +8** (#179), **Wuuk +8** (#180), **Blurams +7** (#181), **Cinnado +6** (Wansview-OEM, #182), **SwitchBot +4** (#183), **Akuvox +2** (VC50B/T, #184) — consumer Wi-Fi / battery / solar / 4G / doorbell / thermal lines; hardware specs taken from each model’s official product page/datasheet, with marketed-vs-real resolution corrected (real W×H recorded, inflated MP kept only in the label). Kits/NVRs/accessories and non-camera products excluded; app/cloud-only models marked as such with no invented RTSP paths.

### Added — new brand Vikylin (+2)
- **Vikylin** (new brand #169, `vikylin.com`): DT386G2 (8MP 4K AcuSense DarkFighter fixed turret — Hikvision-OEM, 1/1.8" sensor, 2.8/4/6 mm, IR 30 m, microSD 512GB, IP67) and PG2046IRCS-P (4MP dual-lens panoramic, 2×GC2063, 170° dual white-light+IR illumination, two-way audio). Specs from the official Vikylin datasheets; sourced to vikylin.com.

### Added — ESP (+20)
- **ESP (espuk.com) +20** (brand 12 → 32) from official cloudfront datasheet PDFs. **IP PoE (15):** HDview IP HC828 (8MP dual-light bullet/turret, black/white), HC428 (4MP), HC528FBW (5MP), the H512V motorised-varifocal 5MP bullets/domes (DGA/DWA carry IK10), and RC228TB (completing the RC228 IP set). **Analogue HD / coax (5):** Rekor RCTB/RCTW/RCBB/RCBW (2MP white-light full-colour) and the FHDVC18PTZ (2MP AHD PTZ, 18× optical zoom). IP models carry ONVIF Profile S/G/T (configs point to ONVIF discovery — ESP publishes no fixed RTSP path); analogue models carry DVR-ingest configs. Codecs omitted (ESP datasheets don't state them). Camera KITS and NVRs excluded.

### Added — Homaxi (+5)
- **Homaxi +5** (brand 65 → 70) from a full sweep of the six network-camera categories (i/s/x-series, dual-lens, fisheye, Quvii): IPC4BF2R8-I1-TMCR (8MP dual-light bullet), IPC8MSD2R8-I2 (dual-directional PanoVu), QUV-IPC7Q458B48R-I (4MP Quvii bullet), plus IPC8TF4R8-AD2 and IPC8MSB2R8-AD-TPMSC (partial records where the official listing states limited specs — unknown fields omitted). All 68 distinct catalogue models now covered.

### Added — Arecont Vision (+43) & Matrix backfill
- **Arecont Vision (AV Costar) +43** (brand 89 → 132): a gap analysis against the live AV Costar catalogue added the current ConteraIP lines (Indoor/Outdoor Dome, Bullet, Micro Bullet, MicroDome LX, MicroDome Duo LX, Omni LX / Omni LX RS, Fisheye, Panoramic), SurroundVideo Omni G3 & G5 Mini multi-imagers, MicroBullet, MegaDome G3 RS, and the 4K/UltraHD MegaDome/MegaVideo box models — each from its official AV Costar datasheet PDF. ConteraIP = H.265/H.264/MJPEG; older MegaIP lines = H.264/MJPEG. Multi-imager models typed `panoramic`. One-representative-per-body convention kept (feature/mount-suffix twins of existing bodies not duplicated).
- **Matrix** SATATYA MITC20FL28/36/60CWS P2 (already present) backfilled with warm-LED range (30 m) and color min-lux (0.01) from their official datasheets.

### Added — 4 new consumer brands (+42) & Reolink (+7)
- **Vstarcam** (new brand #165, +22), **Wansview** (new brand #166, +13), **Sonoff** (ITEAD, new brand #167, +6), **Shelly** (Allterco, new brand #168, +1) — consumer/prosumer Wi-Fi cameras sourced from each vendor's official site (vstarcam.com / wansview.com / sonoff.tech / shelly.com + kb.shelly.cloud). Ingestion target list came from the thingino firmware supported-device catalogue; where thingino documents the exact model, its Ingenic SoC + image sensor were attached as supplementary `soc`/`sensor` (thingino.com cited alongside the official page). RTSP/ONVIF templates applied only where the vendor officially documents local streaming — battery/4G/app-cloud-only models (per each vendor's own FAQ) are marked cloud/app-only with no invented stream URL. Records with no officially-stated resolution were dropped rather than fabricated.
- **Reolink +7**: C1 Pro (4MP indoor pan/tilt). A gap analysis against Reolink's current catalogue added the 6 remaining uncovered 2025–26 models — Go Ultra (4K 4G bullet), TrackMix LTE Plus 2 / TrackMix Wired LTE / TrackMix (battery) dual-lens auto-tracking PTZs, OMVI 2i PoE (5MP+5MP dual-lens), and the RP-WCB8MZ 4K Wi-Fi optical-zoom bullet. Wired/PoE models carry documented RTSP/ONVIF; battery/4G models are cloud-managed. RLC-423 (already present) backfilled with `poe_class`.

### Added — LTS IP catalogue (+177)
- **LTS +177** IP cameras across the Platinum (`CMIP`/`LTCMIP`), LX AI (`LXIP`) and Vantage (`VSIP`) lines — turret/dome/bullet/box/fisheye/panoramic/dual-lens (incl. LPR bullets) — sourced to their official `ltsecurityinc.com` product pages. Specs transcribed from the manufacturer spec tables (no fabrication; sparse pages kept only the fields actually stated). Configs assigned by OEM lineage: Platinum/LX = Hikvision-OEM (`/Streaming/Channels/101`), Vantage = Uniview-OEM (Ultra265, `/unicast/c1/s0/live`). Records with mismatched/conflicting source pages were dropped rather than guessed. **LTS brand total now 188** (the largest single-brand catalogue in the dataset after the majors).

### Added — LTS (+4) & Tapo (+2)
- **LTS +4** from official `pic.ltsmall.com` datasheets: CMHT3C5PW-28L (5MP dual-lens 180° panoramic HD-TVI turret, Hikvision-OEM analog), CMHT1722-28LS (2MP HD-TVI turret, hybrid IR/white + two-way + siren), VSPTZIP3122WSL-X4IR (2×2MP dual-lens IP PTZ, Uniview-OEM/Ultra265, fixed panorama + 4× zoom detail channel with PTZ auto-tracking, ONVIF S/G, PoE+), and LV-PWFL6 (2MP Wi-Fi floodlight camera — dual 13 W lamps, PIR, two-way, 110 dB siren, RTSP + microSD/cloud).
- **Tapo +2**: C103 and C104 (1080p indoor Wi-Fi bullets, local RTSP + ONVIF), from official TP-Link spec pages.

### Added — Verkada (+9) & Vivotek (+5)
- **Verkada** 20 → 29: CB53/CB63 bullets (+TE) and CH/CY multisensors (four-cam -> panoramic, two-cam -> dual-lens), from official Verkada spec pages/datasheets (RTSP + onboard/cloud storage).
- **Vivotek** +5: SD9387-EHL 30x PTZ, FD9391-EHTV-V2 / FD9387-FR-V2 domes, MA232-EHTV / MA131-EHTV VORTEX multisensors — the only live-catalogue models not already covered (legacy EOL pages are 404).

### Added — new brand Turing (+49) + weight/dimensions backfill
- **Turing** (Turing Vision, new brand #164) full Smart Series line from official `turing-marketing-assets` datasheet PDFs: Edge+ direct-to-cloud EVC (5MP) / EVL (4MP dual-light) / EVD (LPR) domes/turrets/bullets, and the on-prem SMART TP-M line — TwilightVision, VibrantView+ full-color, Active Deterrence, panoramic/multisensor, bi-spectrum thermal, and PTZ. Cloud VMS (Turing Vision) with ONVIF Profile S/G/T; typed per datasheet (TP-MVD are VF turrets). 2 models omitted (no datasheet published).
- **Weight & dimensions backfill:** re-read 137 Pelco/Avigilon datasheets to fill `weight_g` (+ `dimensions_mm` where absent) that the initial spec-extraction missed — form-factor-aware matching (bullet vs dome), component weights (back-box/dome-drive/bezel/bracket) excluded, no fabrication. Pelco weight 0→383/567, Avigilon 3→418/507.

### Added — new brand Cisco Meraki (+17)
- **Cisco Meraki** (new brand #163, cloud-managed MV smart cameras): MV13/MV23/MV33/MV44X/MV53X/MV63/MV73/MV84X/MV93 current generation (+M/X variants), from the official Cisco MV datasheet + Meraki spec docs. Cloud-required with 256GB-4TB on-camera SSD; local RTSP (rtsp://{ip}:9000/live, firmware 4.2+) where documented (omitted on MV44X). MV44X quad-imager typed panoramic, MV33/MV93 fisheye, MV44X dual-lens. Older MV2/12/22/32/52/72 not in this datasheet (not added).

### Added — new brand Rhombus (+10)
- **Rhombus Systems** (new brand #162, US cloud-managed enterprise cameras, `rhombus.com`): R120/R150/R200/R230/R360S/R410/R520/R540/R545/R600 (dome/bullet/fisheye/panoramic), specs from the official `/files/specs/<model>.pdf` sheets. Cloud-only (`cloud-required`, no local RTSP/ONVIF) with large on-camera SSD/microSD storage; configs marked cloud-managed. The exhibitor pricing sheet confirmed the model families (legacy R360/R400/R500 are superseded by the R360S/R410/R520 already captured).

### Added — new brand KBVision (+27) and +31 more
- **KBVision** (new brand #161, Vietnamese Dahua-OEM, `kbvisiongroup.com`): 20 IP + 7 HDCVI/analog cameras across turret/dome/bullet/PTZ/box/fisheye and the Y-series/DAi/EAi/FAi lines, sourced to official product pages.
- **Avigilon +10**: L6A Enterprise LPR (730/850nm), H5A Corner CR1 (steel/stainless, 3/5MP), H5A Explosion-Protected (PTZ/bullet/compact), H5A Dual Head outdoor.
- **FLIR +13**: Triton D-Series + PT-Series base thermal PTZ (per lens/FOV variant).
- **Pelco +8**: Sarix IXP box camera series (first-gen + Pro 3, 1-5MP) — retrieved via `+`-encoded files.pelco.com URLs (space-encoded ones 403).
 **HOLOWITS** 1 → 174 (official `resources.holowits.com` datasheet PDFs), new **EmpireTech** brand +76 (`empiretech01.com`, incl. refurbished-collection exclusives), **Foscam** +33 (`foscam.eu` `-WB/-W` Wi-Fi/battery/PoE line + FI99xx) with a **D4Z** re-source/backfill, **Tiandy** +17 (`en.tiandy.com` solar/wireless PT line), **FLIR** +16 (`flir.com` Quasar/Ariel datasheets), and OEM spec-sheet sweeps of **Pelco** (37 → 535, full `pelco.com` catalogue — Sarix/Spectra/Esprit/ExSite/Ulisse/Maximus/Silent Sentinel, multi-SKU) and **Avigilon** (`avigilon.com` datasheets, multi-SKU — continuing). Every record is datasheet/spec-sheet-faithful — fields absent on the source are left absent (no fabrication), and non-official mirror URLs are never used as `sources`.

### Added — Avigilon (54 → 441)
- Full `avigilon.com` / `docs.avigilon.com` datasheet sweep, multi-SKU: H6A/H6X/H6XP/H6SL/H6M (Alta cloud + Unity on-prem), H5A (modular/multisensor/PTZ/dual-head/fisheye/corner/explosion-protected), H5 Pro, H5M, H5SL, H4/H4A/H4SL/H4ES/H4 Pro/H4 thermal/H4 IR PTZ/H4 Video Intercom/H4 LPC, H3 (H.264 HD/micro/multisensor/PTZ), Alta A5 + Ava Quad cloud cameras. NDAA-compliant; Alta records `cloud-optional`. Nightingale blackbody rejected (not a camera). **Cross-checked against the official VSA USD product catalogue** and ran a targeted fill: of ~69 missing current base-SKU variants, **38 were added** (indoor/non-IR H6A domes, H5A multisensor 9-32MP, H5A PTZ) — dataset now covers 83/114 catalogue base SKUs. **Remaining backlog (31):** mostly H6SL/H6M base-SKU domes + H6X/H6A bullets + H5MOD whose specs aren't in a separately-published datasheet (catalogue lists the SKU but not full specs), plus 2 H5A explosion-protected datasheets served as JS/HTML.

### Added — deeper-search pass (FLIR +19, Avigilon +3, Pelco +2)
- **FLIR** +19: Ariel legacy visible line (CB-3102/3304/3308 bullets, CC-3103 corner, CM-3304/3308 mini-domes), Quasar CM-6308 180/360 panoramic multisensor, CM-6206/6212 hemispheric fisheye, CB-6404/6408 Premium bullets, CF-6408 4K box, CP-6402-41/CP-6408-31 IR PTZ. FLIR brand now **115**.
- **Avigilon** +3: the 8MP H6SL bullet & dome (`8.0C-H6SL-BO1/DO1-IR`, found in the Unity H6SL Rev 16 datasheet — closing 2 of the earlier "unpublished" gaps) + the **L6Q Quick-Deploy LPR** camera. Catalogue coverage now **109/114**; the final **5** (`2.0C-H6SL-D`, non-IR `H6SL-DO1` at 2/3/5MP, `H5MOD-MB3`) are confirmed absent from every ordering table. L6A LPR / Avigilon Flex / H5A Corner exist but specs are not published in a machine-readable table — left for manual entry.
- **Pelco** +2: Sarix Corner 3 anti-ligature corner domes (IBD332-1, IBD532-1).

### Added — catalogue-completion pass (Avigilon +9, Pelco +14, FLIR +1)
- **Avigilon** second fill from the Unity Indoor H6 Mini + H6A/H6X Bullet datasheets: H6M 3MP domes, 2MP H6A bullets, 4/8MP H6X bullets. Catalogue coverage now **107/114** base SKUs (the 15 earlier "gaps" were alias-format false positives — the cameras existed; their catalogue base SKU was added as an alias). **7 truly unpublished** remain (H6SL non-IR `DO1`/plain `D`/8MP, H5MOD-MB3) — verified absent from every Alta and Unity datasheet, so unaddable without fabrication.
- **Pelco** +14: ExSite Enhanced Thermal 2 explosion-proof bullets (radiometric 640×512 / 320×256, recovering thermal backlog) + Sarix Enhanced 4/4P descriptive domes (line datasheet without a part-number table).
- **FLIR** +1: Ariel CM-3202-11-I Full-HD mini-dome. FLIR's current catalogue otherwise fully covered (discontinued Saros / Ariel-bullet lines 404 with no published spec).

### Added — FLIR thermal line (+69) and Pelco IWP (+8)
- **FLIR** thermal cameras from official `flir.netx.net` datasheets (multi-SKU): Triton F-Series ID, Elara FB-Series/DX-Series, FC-Series (AI/AI-R), FCB-Series AI, FH-Series (ID/R/R-PTZ), PT-Series AI SR, plus Quasar Premium CP-6408 4K IR PTZ. Thermal detector resolutions recorded as pixel dims (e.g. 640×512, 320×256).
- **Pelco** Sarix IWP wedge-dome family (IWP133/232/233/234/236-1ERS) recovered. 8 older Pelco spec-sheets remain un-sourceable (`files.pelco.com` returns 403).

### Added — Pelco (37 → 535) and FLIR (+16)
- **Pelco** full spec-sheet sweep (multi-SKU, one record per orderable model number): Sarix (Value/Enhanced 2-4/Pro 3-4/Multi/Modular/Thermal/Fisheye/TI), Spectra (IV/IV SE/V/Enhanced 6-8/Pro/Mini), Esprit (Compact/Enhanced/Anti-Corrosion/Thermal/SE), ExSite (Enhanced 2/Pro/Explosionproof/Thermal), Ulisse, Maximus, Silent Sentinel Jaegar (thermal). Explosion-proof housings (MAXIMUS MHX/MHXT) and accessories correctly rejected as non-cameras. **Backlog:** ~36 legacy analog-CCD PTZ + thermal SKUs left out (no pixel resolution to record without fabrication) and 8 older spec-sheets whose PDFs failed to download — to revisit.
- **FLIR** +16 from official `flir.com`/`flir.netx.net` datasheets: Quasar Premium Bullet AI (5MP/4K), Quasar Premium 1080p PTZ (CP-6402), Quasar Premium Mini-Dome AI (CM-6408/6405), Quasar Hemispheric fisheye, Ariel CM-3505/CM-3508 mini-domes, Ariel Corner cameras.

### Added — Foscam (+33) + D4Z backfill
- `foscam.eu` current line: C/R/X/D/G/V/T/W/SD/PD/B/BP/FI families — `-WB`/`-W` dual-band Wi-Fi, wire-free battery+solar, PoE (`EP`/`P`) and older FI99xx pan-tilt models; a doorbell (VD1). Types read from each page (e.g. PD8-W/PD5-W are single-lens pan-tilt → `ptz`; X4-W → `box`). E1 skipped (kit; its camera is the B1). **D4Z** enriched from the official page (corrected pan/tilt, added the 4× zoom lens, gigabit, storage, weight; re-sourced).

### Added — Tiandy (+17)
- `en.tiandy.com` solar-battery + wireless PT lines (TC/TD SKUs): 8MP dual-lens, 4MP/6MP solar and 4G models, indoor cube cams, wire-free battery bullets. Specs read from the official per-page spec-sheet images; marketing-vs-printed conflicts resolved to the printed value.

### Added — Pelco (+34, ongoing) and Avigilon (+38, ongoing)
- Official spec-sheet / datasheet PDFs, **multi-SKU** (one record per orderable model): Pelco Spectra Pro, Esprit, ExSite, Sarix Value, Silent Sentinel Jaegar (thermal), Sarix Fisheye, Spectra IV SE; Avigilon Alta/Unity H6A, H5A IR PTZ, H4 Multisensor, H3 PTZ, H6XP, H4 Fisheye, H5M, Ava Quad. Thermal detector resolutions recorded as pixel dims; `ndaa_compliant` set only where the sheet states it. Full-catalogue sweep continuing.

### Added — HOLOWITS (+164 more, brand now 174)
- **Full catalogue sweep** of the HOLOWITS AI camera line from official datasheet PDFs: bullets, turrets, domes, PTZ, dual-lens, dual-spectrum thermal, and a 180° panorama — across the **A / E / P / U / HWT-M/C/D/X** families and lens/variant SKUs (2.8 / 3.6 / 2.7-12 / 8-32 mm, etc.).
- **AI / analytics** recorded where stated (TOPS compute, behavior analysis, crowd-flow, target attributes), plus SoC, DORI, IR/white-light illumination, IK/IP ratings, and dimensions/weight per datasheet.
- **Not cameras — correctly rejected:** N700-1200(34)A and N700-1200(36)A are 4U rack storage/video-management servers (Kunpeng 920), not cameras — excluded.
- Datasheet inconsistencies (e.g. WDR value differing between the feature page and the spec table) recorded in `release_notes` rather than guessed.

### Added — EmpireTech (+74, new brand — brand #160)
- New brand **EmpireTech** (Dahua ODM/rebadge, kept separate per dataset convention — same as HiLook / Uniarch), the current `empiretech01.com` catalogue across the hot-selling, PTZ, and network-camera collections: turrets, bullets, domes, PTZ, panoramic multi-sensor, thermal hybrids, LPR, and analog (HDCVI) models.
- Full specs read from each product's rendered spec table (image sensor, resolution, DORI, IVS/AI, video/power/dimensions), sourced to the official product page.
- **Modeling notes:** PTZ6C2M-45X-AI's spec table is copy-pasted from the 4MP variant — recorded the model's actual 2MP and omitted the conflicting resolution rather than propagate it. HAC-Color5M-TL is analog (`coax` / `hdcvi`). IPC-MINI4MP mapped to `covert` (pinhole). IPC-T2347G3-SLRB is a Hikvision OEM (its DS- model kept as an alias).

### Added — HOLOWITS (+9, initial)
- **PTZ:** HWT-M6641-10-Z32-Wp-S (4MP, 32x zoom, auto-tracking, HiSilicon Hi3516A V300 SoC, IR 200m); P5-4RV(4x)A (mini PTZ, IK08, IP54).
- **Thermal (dual-spectrum):** S9-4(48x)A-Th AI Pro (4MP visible + VOx thermal 384x288, fire detection to 5 km); U6-4R(40x)A-Th (industrial temperature measurement -20 to +550 C).
- **Bullets / domes:** P1-2R(2.8-12)A AI (2MP, IK10); P4-5R(2.8-12)A AI (5MP dome, IK10); U1-0LRV(2.8-12)A AI Pro (2MP base, license-upgradable to 4/6/8MP, two-way intercom).
- **Dual-lens:** U1-8LRV(4)(8-32)A AI (dual 8MP — 4mm prime + 8-32mm zoom).
- **Panorama:** U9-9(40x)A-P360 AI (16MP 360 8-sensor panorama + 4MP PTZ dome, dual-GPU) — extracted from the official datasheet; `sources[]` left empty because only a reseller-CDN copy of the PDF was available (official-source-only rule).
- SoC recorded where the datasheet names the chip. Weights left absent where not published; datasheet inconsistencies (e.g. P5-4RV resolution) flagged in `release_notes`.

---

## [2.21.0] — 2026-09-18

Dataset grows to **12,405 cameras / 159 brands** (+7 Hikvision models added while re-sourcing). A data-enrichment + provenance pass across four lanes: **System-on-Chip (SoC)** from community firmware projects, **IK impact rating** extracted from cameras' own feature text, specific **image-sensor part numbers**, and a large **Hikvision OEM re-sourcing** effort (#164).

### Added — IK / impact rating (#162)
- **`ik_rating` on 38 cameras (dataset-wide → 5,055 / 40.8%):** extracted the explicit IK rating (all IK10) already stated in each camera's `features[]` into the structured field — Amcrest (8), Avycon (6), Hikvision (12) vandal domes, Dallmeier (3), GeoVision (3), Jidetech (3), Panasonic (2), Bosch MIC-612. Pure extraction of stated values, not datasheet re-reads.
- **Held (never-misrepresent):** 17 cameras whose IK10 is *conditional* — "IK10 with optional housing" (Hanwha SNP ×6), "IK10 (optional)" (Dahua ×5, Kedacom ×4, ACTi railway), or an IK10 *junction box* (Speco) — the base camera isn't inherently IK10, so left blank.

### Changed — OEM re-sourcing: Hikvision (#164)
- **Re-sourced 166 Hikvision records** from reseller mirrors (`download.axilogi.com`, `manuals.plus`, `scribd`, hikvision-peru, …) to their **official `assets.hikvision.com` / `hikvision.com` datasheet PDFs** — each URL verified (curl 200 where the CDN allows; the `content/dam` PDFs sit behind an Akamai JS challenge and were confirmed from the official product listing). **Hikvision reseller-only 192 → 26**; dataset-wide #165 flag 726 → 563.
- **Added 7 new Hikvision models** surfaced during re-sourcing, all from official datasheets: **DS-2CD2386G2H-I** (8MP DarkFighter turret, no-audio `-I`), **DS-2CD2086G2H-I2U/SL** (8MP white-strobe + audible-deterrence bullet), the **DS-2CV2×xxG2-IDW Wi-Fi family** — DS-2CV2021G2-IDW (2MP bullet), DS-2CV2141G2-IDW (4MP dome), DS-2CV2121G2-IDW (2MP dome, H.264) — and the **ColorVu motorized-PTRZ varifocal domes** DS-2CD2747G2H-LIPTRZS (4MP, IK10) and DS-2CD2787G2H-LIPTRZS (8MP, IK10).
- **~26 records remain** on reseller mirrors (exact-SKU official docID not yet located) — tracked for a follow-up pass. The `DS-2CD2043G2-L` record is a probable truncated duplicate of `DS-2CD2043G2-LI` (left for review, not re-sourced).

### Changed — provenance heuristic (#164 / #165)
- Taught the `#165` official-source check two hosts its brand-token matcher can't reach: **`tkhsecurity.com`** (Siqura's TKH Security parent catalog) and **`rvigroup.ru`** (RVi — brand token "rvi" is under 4 chars). Reseller-only flag count 735 → 726; both were already excluded from the real re-sourcing backlog, so this just makes the tool agree.

### Added — SoC / chipset (#284, #122)
- **`soc` on 15 cameras (dataset-wide 46 → 61):** Tapo C110 / C200 / C200C / C210 and ieGeek SC1 (Ingenic T23N); IMOU Ranger 2 (T31N); LaView L2 (T31L); Xiaomi Mi Camera 2K magnetic-mount (T31); Eufy Indoor Cam 2K Pan&Tilt and Outdoor Cam E220 (T31X); Uniarch IPC-D122-PF28 (SigmaStar SSC335); Wyze Cam v3 Pro (T40XP), Cam v4 (T41NQ), Cam Pan v4 (T32NQ), Floodlight Cam v2 (T41NQ).
- **Specific image sensor on 4 Wyze models** that already carried an SoC family: Cam v3 / Cam Pan v2 / Cam Pan v3 → GalaxyCore GC2053; Cam v2 → SOI JXF22.
- **Provenance:** [thingino](https://thingino.com) `configs/cameras/` build targets (filenames encode the exact flashed SoC + sensor) and the [OpenIPC](https://openipc.org) supported-devices list — verified firmware targets, not datasheet inferences. Where we already had a Wyze SoC family, thingino independently agreed.
- **Held (never-guess):** Tapo C100 / C500 ship as *either* Ingenic T23N or T31L across production batches (cross-family ambiguity) — left empty rather than pick one.

---

## [2.20.0] — 2026-09-26

Dataset reaches **12,398 cameras / 159 brands** (+12). New **Cohu** brand (analog traffic PTZ positioners), a set of **Bosch AutoDome** and **Axis** PTZ / multi-sensor models sourced from official datasheets, a new **CC0 model-enrichment extract** for external map/3D viewers, and **Frigate-config / video-stream / IK-rating** backfills for IC Realtime and Homaxi.

### Added — Cohu (new brand) + Bosch AutoDome + Axis (+12)
- **Cohu (new brand, +3):** 3950 iVIEW, 3960 (3964/3965 variants) and 3920 iDome (3923/3925) — analog traffic PTZ camera/positioner systems (1/4" CCD, 470 TVL, 23x zoom, day/night, NEMA TS2, IP67). Modeled as `connectivity: ["coax"]` with no `configs`; their datasheets publish no field-of-view in degrees, so `field_of_view_deg` is deliberately absent rather than computed.
- **Bosch AUTODOME (+5):** AUTODOME IP starlight 7000i (NDP-7512-Z30), AUTODOME IP starlight 7000 HD, AUTODOME IP dynamic 7000 HD, and the VG4 modular AutoDome 300 + 500i series — each from the official Bosch datasheet with real FOV, lens, sensor, and sensitivity.
- **Axis (+4):** Q6155-E and Q6054-E (PTZ speed domes), plus Q6000-E Mk II and P3707-PE (typed `panoramic` — 4-sensor 360° overview and 4-sensor multidirectional). From `axis.com` datasheets.
- Model aliases carry each vendor's registry spellings (e.g. `VG4 AUTODOME H.264`, `3925 Dome`, `VG5-836`) so public-catalogue deployments resolve to the right record.

### Added — model-enrichment extract + tooling
- **`data/model-enrichment.json`** — a slim, endpoint-free CC0 projection of the dataset (id, brand, model, aliases, type, spec-page URL, FOV, resolution, PTZ, night vision, NDAA) for external viewers that enrich *identified* camera hardware. Regenerated by the new **`scripts/gen-model-enrichment.js`**. Excludes sources, configs and RTSP data by design — it describes camera products, not installations.

### Changed — IC Realtime Frigate configs (#170)
- Backfilled `configs.frigate` on **47 legacy IC Realtime IP records** (Dahua-OEM `/cam/realmonitor` scheme) that shipped without one.

### Changed — video.streams[] + ik_rating (#177)
- Backfilled `video.streams[]` and verified `ik_rating` across **133 records** — **68 IC Realtime** and **65 Homaxi** — from their official datasheets.

### Verified — community config reports
- **Uniview IPC2224SE-DF40K-WL-I0 (#368):** Frigate config confirmed working on 0.17.2 (main stream) — marked `verified`.
- **Tapo C210 (#367):** Frigate config confirmed working on 0.18 (main stream) — marked `verified`.

### Fixed
- **`bosch-ndp-5502-30` (AUTODOME IP 5000i):** removed a fabricated `night_vision` (ir / 180 m) — this camera has **no IR illuminator**; 180 m was the DORI person-identification distance at 30x. Re-sourced with the real FOV (60.9-2.4°), lens, sensor, and sensitivity, and completed the record.
- Added the `VG5-836` alias to `bosch-vg5-836-ecev`.

---

## [2.19.0] — 2026-09-13

Dataset reaches **12,386 cameras / 158 brands** (+379). Full **Vivotek** and **Amcrest** catalogue sweeps, a dataset-wide **`network.ethernet_speed_mbps`** backfill from official datasheets, missing **Uniview** and **GeoVision** bullet/dome models, and a round of sourcing/config fixes.

### Added — Amcrest catalogue sweep (90 → 181, +91) + Dahua DH-DB6I
- 91 new Amcrest models from the official `support.amcrest.com` datasheets (IP2M/IP3M/IP4M/IP5M/IP8M/IP12M bullet/dome/turret/ptz/fisheye, bi-spectrum `dual-lens`, `covert`, `floodlight`, plus ASH SmartHome), and 4 more (IP2M-842E/848E/850E/866EW). Dahua-OEM RTSP, `ndaa_compliant` omitted, `ethernet_speed_mbps` from each RJ-45 row; existing Amcrest records re-sourced to their official Technical-Specifications article URLs.
- **Dahua DH-DB6I** (LincX2PRO 5MP Wi-Fi video doorbell, #362) added from the official datasheet.

### Added — Vivotek catalogue sweep (19 → 183, +164)
- The current per-model Vivotek camera catalogue from the official `vivotek.com` download-center **Specification** datasheets: box/bullet/dome/turret/fisheye/multi-sensor panoramic/PTZ speed-dome/covert plus bi-spectrum and uncooled **thermal**. Vivotek RTSP scheme (`/live.sdp`, `/live2.sdp`), ONVIF/RTSP, `cloud_dependency: local`, `ndaa_compliant: true` (Taiwanese maker, states NDAA/TAA compliance). Non-cameras (VS-series encoders) excluded.

### Added — IC Realtime current catalogue (+42 → 101)
- IC Realtime already carried 59 records (2021 catalogue edition); this adds the **current `store.icrealtime.com` IP-camera lineup** missing from that set (+42 → 101 total), built from the server-rendered product pages (full spec tables). Covers the IPND/IPMX/IPEG/IPFX/IPEL/ICIP lines: bullets, vandal domes, eyeball turrets, a 360° fisheye, multi-sensor/panoramic (dual- and quad-imager) and dual-lens units, and full-size/mini **PTZ** (25x/32x/40x optical, auto-tracking). Dahua-OEM RTSP scheme (`/cam/realmonitor`), ONVIF/RTSP, `cloud_dependency: local`. `ndaa_compliant: true` on the 9 **IPND** models — IC Realtime's "IC Secure" NDAA series, whose product pages explicitly state NDAA/TAA-compliant; a brand-wide re-check confirmed every other line (IPEG/IPFX/IPMX/IPEL + legacy AVS/ICR/ICIP/HDEL/THIP) carries no NDAA claim, so those stay omitted (never false). Includes the two community-referenced models `IPEL-B40V-LPR1` (ANPR) and `IPEL-B80F-IRW3`.

### Added — Homaxi (new brand, +65 — full catalogue)
- New brand **Homaxi** (Chinese ONVIF-OEM), the full current camera catalogue from official `homaxi.com` product datasheets/detail pages: X/I/S-series **ColorView** 24/7 full-color, **iQSense** starlight, and **Active-Deterrence** (red/blue strobe + two-way audio) bullet/turret/dome across 4/5/6/8MP; the **Smart Dual Illumination** DL line; the 32x auto-tracking **PTZ** (`IPT651R5-Z32-AD-TPMSCR`); an 8MP **dual-lens** 180° panoramic (`IPC8MST2R8-AD-TPMSC`); a 6MP **fisheye** (`IPC8FE1R6-I2-TPMS`); and an **ANPR/LPR** bullet (`IPC8BV6R4-LPR`). ONVIF/RTSP; Homaxi publishes no fixed RTSP path so configs use ONVIF auto-config; `ethernet_speed_mbps: 100`; `ndaa_compliant: true` on the 49 models whose datasheet states NDAA compliance, omitted on the other 15 (mostly Active-Deterrence and some starlight lines). One model (`IPC8TF4R8-AD2`) whose detail page is unpublished server-side and has no reachable datasheet, plus three non-camera SKUs (`IDS8752TW`/`ODS843GR`/`ODS803N-SR`, IP-speaker/decoder line), were left out.

### Added — Uniview + GeoVision bullet/dome models (+11)
- **Uniview (+7):** the SR/Eco-series bullets/domes surfaced by an esentia.com coverage check — `IPC2124SR-ADF28KM-H`, `IPC2125SR-ADF28KM-H`, `IPC2324SR5-ADZK-H` (motorized VF), `IPC324SR-ADF28KM-H`, `IPC325SR-ADF28KM-H`, `IPC2314SR-ADF28KM-WP` (ColorHunter full-color), `EC-B4F28M-V3` (Eco IR) — from the official `uniview.com` datasheets. Ultra265/H.265/H.264/MJPEG, Uniview RTSP scheme (`/unicast/c1/s0/live`), `ndaa_compliant: true`.
- **GeoVision (+4):** `GV-GBLN4800-2F` / `-3F` (AI-ISP full-color warm-LED), `GV-GBLF4802-2F` (full-color + IR), and `UA-B580F3` (USAVision 5MP) from the official `geovision.com.tw` datasheets. GeoVision RTSP scheme (`8554/CH001.sdp`), ONVIF/RTSP.

### Changed — `network.ethernet_speed_mbps` backfill (data quality)
- Read the RJ45 / Network Interface row from official datasheets and populated `network.ethernet_speed_mbps` across the dataset — now **5,884 records** carry it. This cycle filled ~670 records: Vivotek, Matrix, Dahua (+122), Milesight (+149), Mapesen, ACTi, Hikvision, HikMicro, Alibi, Urmet, Avigilon, Bosch, GeoVision, ABUS, Amcrest, Axis. Analog/coax (HDCVI/HD-TVI), Wi-Fi-only, and cellular models — which have no RJ45 — were correctly left unset; nothing was inferred where the datasheet is silent.
- **Amcrest:** re-sourced `IP4M-1051EW` from a third-party Amazon listing to the official Amcrest datasheet.
- **LiLin:** removed an incorrect `poe` from `power_source` on AC/DC-only PTZ cameras.

### Verified — community config reports
- **Intelbras iM7 S Full Color (#360):** Frigate config confirmed working on 0.17.2 (marcosmerlo12) — marked `verified`, added a usage note (URL-encode special characters in the RTSP password; H.264 `preset-vaapi` on Intel iGPU).

### Tooling
- `gen-netbox` (NetBox device-type export): prefer specific product-page URLs over bare domain roots; derive `poe_type` from voltage/PoE-class/consumption fallbacks.

---

## [2.18.0] — 2026-09-11

Dataset grows to **12,007 cameras / 157 brands** (+394 cameras, +17 brands). Two full manufacturer-catalogue sweeps — **Intelbras** (9 → 170) and **Kedacom** (63 → 169) — a new **Alibi** brand (56), and 16 brands seeded from the RTSP-pattern backlog (#268). Every record is from an official manufacturer datasheet or product page.

### Added — Intelbras catalogue sweep (9 → 170, +161)
- The complete Intelbras camera catalogue from official `intelbras.com` (pt-br) datasheets — **HDCVI** (analog/coax), **IP**, and **Special** lines: bullet/dome/turret, pan-tilt & speed-dome PTZ, panoramic multi-sensor, fisheye, covert, and bi-spectrum **thermal** (`dual-lens`). IP cameras use the Dahua-OEM RTSP scheme (`/cam/realmonitor`) and are `cloud-optional`; HDCVI models are `local` (no RTSP/ONVIF). Includes the community-reported **iM7 S Full Color** (#358). Non-cameras in the Special catalogue (RAID/NVR servers, a PTZ control keyboard, pinhole processor-only units) were excluded. `ndaa_compliant` omitted (Brazilian brand, not a Section 889 entity, no compliance claim); `markets: ["BR","LATAM"]`.

### Added — Kedacom catalogue sweep (63 → 169, +106)
- Every current Kedacom English-site camera model across all 8 categories (Box, IR Bullet, Semi Dome, Fisheye/Pinhole, Speed Dome, Explosion Proof, PTZ, TU Series) from official `kedacom.com` product pages: box/bullet/dome/turret/fisheye/covert/ptz, plus long-range laser and bi-spectrum thermal PTZ (`dual-lens`). Kedacom RTSP scheme (`/id=0` main, `/id=1` sub), ONVIF/RTSP, `cloud-optional`. `ndaa_compliant` omitted (Chinese but not a Section 889 named entity, no claim).

### Added — new brand: Alibi (+56)
- **Alibi Security** (Nelly's Security; Uniview-OEM) from official `alibisecurity.com` datasheets: bullet/turret/dome, 180° panoramic, PTZ, ANPR, and thermal (`dual-lens`); Uniview-style RTSP (`/Streaming/Channels/101|102`). `ndaa_compliant: true` where the datasheet states NDAA compliance.

### Added — 16 brands seeded from the RTSP-pattern backlog (#268, +70)
- Representative current-model sets (from each maker's official datasheets) for brands that had verified RTSP patterns but no camera records yet: **Messoa, PLANET, Siqura, BEWARD, Nuvico, Vitek, American Dynamics, Brickcom, Neutron, Genie, RVi, ALLNET, TRENDnet, SANNCE** plus intercom makers **2N** and **Fanvil**. `ndaa_compliant` omitted for all (none are Section 889 named entities; OEM rebrands left unmarked, never `false`).

### Changed — StrixCamDB ingest hardening (#259)
- Tightened the strix pre-filter (generic/non-brand label rejection, typo/OEM-lineage brand aliases) and verified 12 candidate leads against official docs — adding **Sercomm** and **Fanvil** RTSP patterns to the verified layer.

---

## [2.17.0] — 2026-09-10

Dataset grows to **11,613 cameras / 140 brands** (+208). Two new brands — **Infinova** (+50) and **Sparsh CCTV** (+17) — plus a full **TVT Digital** catalogue sweep (9 → 147). Adds a first-class **`cloud_dependency`** field (#339) and a round of source / data-quality fixes. Every record is from an official manufacturer datasheet or product page.

### Added — new brand: Infinova (+50)
- The Infinova **VH / VS / VT / VHA** network-camera lines from official `infinova.com` datasheets + product pages: PTZ speed domes (Starlight, 30–44× optical zoom, deep-learning tracking), fixed box/bullet, minidome, integrated laser-PTZ, bi-spectrum thermal (`dual-lens`), and fisheye. `ndaa_compliant` omitted (not a Section 889 entity, no NDAA statement); `markets: ["global"]`.

### Added — new brand: Sparsh CCTV (+17)
- **Sparsh Securitech** (India, "Make in India", STQC-certified): X-series dome/bullet/turret, 5 MP box, thermal+visible dual-lens, IR-laser PTZ — from official datasheets. `ndaa_compliant` read per-datasheet (7 of 17 state NDAA); `markets: ["india"]`.

### Added — TVT Digital catalogue sweep (9 → 147)
- The full `en.tvt.net.cn` IP-camera catalogue (A / C / E-Pro / S-Lite / M-Ultra + Special / Panoramic / Thermal / PTZ / Dedicated, across all resolution tiers): box/bullet/dome/turret/fisheye/panoramic, IR / dual-light (`hybrid`) / full-colour, optical-zoom PTZ speed domes, and bi-spectrum thermal (`dual-lens`). `ndaa_compliant` omitted (Chinese ODM, not 889-named, no claim).

### Added — `cloud_dependency` field (#339)
- New optional enum **`cloud_dependency`** (`local` / `cloud-optional` / `cloud-required`) — whether a camera needs a vendor cloud/app to function, distinct from `storage.cloud` (which only means cloud storage is *supported*). Backfilled the clear cases (8,748 local · 495 cloud-optional · 423 cloud-required); powers a Compare "Cloud dependency" row + a "Local (No Cloud)" site filter. **Prama** also expanded (+4).

### Changed — data quality & sourcing
- **Hikvision (#186):** re-sourced `DS-2CD2047G2-L` and `DS-2CD2087G2-LU` to their official datasheets; removed a bogus `DS-2CD2087G2-SU` (invalid model ID duplicating `DS-2CD2087G2H-LIU/SL`).
- **Source-provenance heuristic (#165/#164):** recognize official brand domains the matcher was missing (`i-pro.com`, `een.com`, `pix-link.com`, `iqeye.com`, `espuk.com`, `ltsecurityinc.com`) — the reseller-only flag count drops 1,298 → 718.
- **Bosch:** ASCII-normalized model names and filled missing `power_source`; corrected records that listed both `ac-mains` and `dc`.
- **Reolink Video Doorbell PoE:** Frigate config re-confirmed on 0.17 (#356).

### CI
- **check-sources** weekly source-availability sweep timeout raised 60 → 150 min (source URLs ~doubled to ~14k).

---

## [2.16.0] — 2026-09-08

Dataset grows to **11,405 cameras / 138 brands** — the largest single release yet (~+2,821). Highlights: the complete **Hikvision Thermal** catalogue (+247) with a new thermal brand **HikMicro**; a **full sweep of the entire Dahua camera catalogue** (~+990 across Network, PTZ, PT, HDCVI, Thermal, Wireless, and project-exclusive) from Dahua's official product catalogue; a **bulk Hanwha Vision (Wisenet) ingest** (+545) from official datasheets; a **near-complete ACTi refresh** (+280) from official ACTi specifications; a **Mobotix expansion** (+89, ONE / 7 / MOVE / legacy lines); and two new **India** brands — **Matrix Comsec (SATATYA)** (+62) and **Prama** (+17). Every record is from an official manufacturer datasheet; thermal-specific modeling matches the existing convention (`resolution` = thermal module, NETD in `sensor`, bi-spectrum → two lenses).

### Added — Hanwha Vision / Wisenet (+545)
- Bulk ingest of the Hanwha Vision (Wisenet) network-camera catalogue from official product pages + datasheets: the X / Q / P / T / L series and legacy Samsung-Techwin SN lines — box, dome, bullet, turret, PTZ, fisheye, multi-directional/panoramic, thermal (TNO/TNU) and bi-spectral (TNM) models. `ndaa_compliant: true` throughout (South Korean, not a Section 889 covered entity); ONVIF + Hanwha RTSP (`/profile1/media.smp`) configs.

### Added — new brand: Matrix Comsec / SATATYA (+62)
- **Matrix** (Matrix Comsec, Vadodara, India) — the **SATATYA** IP-camera line: Project (`CIDR`/`CIBR`), Professional (`MIDR`/`MIBR`/`MITR` IR-turret / `MITC` all-colour turret), Ruggedized (`RIDR`, EN50155/EN45545 railway, IP68) and PTZ (38× optical, 300 m IR) series; 2/5/8 MP, Sony STARVIS, True WDR 120 dB, ONVIF S/G/T. Ingested from official datasheets. `ndaa_compliant` read per-datasheet certifications line — `true` for all except `CIBR50FL40CWP` (its sheet omits NDAA); compliant models carry `markets: ["global","india","US"]`.

### Added — new brand: Prama (+17)
- **Prama** (Prama India) — the NC-series IP cameras (Value / Pro): turret, dome, bullet and PTZ, 2/4/6/8 MP with IR / Smart-Dual-Light. Hikvision-OEM platform → Hikvision-style RTSP/ONVIF configs. `ndaa_compliant: false`, `markets: ["india"]`.

### Added — Axis (+7)
- Additional Axis models from official datasheets — the M30 / M32 series, M3945-R, and Q3626/Q3628-VE. `ndaa_compliant: true` (Swedish).

### Changed — Bosch source hygiene
- Re-sourced Bosch records to their **official Bosch datasheet PDFs** (dropping reseller/mirror links), one clean official link per record.

### Added — ACTi refresh (+280)
- Near-complete coverage of ACTi's current + legacy camera catalogue from official ACTi specifications: the A/B/D/E/I/K/Q/Z bullet/dome/turret/box/fisheye lines, zoom bullets & domes, hemispherics, PTZ (incl. laser-IR ALPR), bispectral thermal (K371/K372/A37x/A57x), covert pinhole (Q112), body-worn (PCAM), and parking domes. Non-cameras (encoders, NVRs, access-control readers, accessories) filtered out.
- **`ndaa_compliant` is per-model**, sourced from ACTi's official NDAA list (acti.com/products/ndaa): the enumerated models are `true` (and carry `markets: ["global","US"]`); all others `false`. ACTi builds with trusted Taiwan/Japan/US components + a proprietary A1 SoC.
- Every record independently **re-verified** (double-fetch + spec self-consistency) after a race condition in ACTi's spec endpoint was found to cross-contaminate concurrent requests — ~34 records were corrected or dropped as a result.

### Added — Mobotix expansion (+89)
- The MOBOTIX **ONE** (c1A-S/M1A-S/S1A-D + NurseAssist), **7** thermal/EN54-fire variants (p71 ECO Thermal, M73/S74 EN54), **16/26/25/15** legacy MxPEG dual-sensor lines (hemispheric, dual-lens, vandal, door stations), and the **MOVE** OEM line (VB bullets, VD/MD domes, VT turrets, SD speed-dome PTZ, VM/VMSD/VH multisensor). German-made (Konica Minolta group) → `ndaa_compliant: true`. MxPEG recorded as a feature, never a codec value.

### Added — Dahua full-catalogue sweep (~+990 total)
- Beyond the WizMind-5 and initial catalogue additions below, the current **and discontinued** Dahua camera catalogue from official datasheets: hundreds more Network IP (WizMind 5/7/8, WizSense 2/3, EZ-IP, anti-corrosion, box, fisheye, panoramic, ANPR, people-counting, NightHawk full-colour), HDCVI analog (Lite/Pro/full-colour/4K/PoC/active-deterrence), thermal (TPC), consumer wire-free (Apollo/Hero/Picoo), and **project-exclusive new-hardware** models (WizMind-9 `IPC-H*W9442H/9842H-MN`, the D-A1 line, thermal/positioning), region-locked SKUs tagged to their market (Mongolia/Turkey/Peru/Georgia).

### Changed — data quality
- Backfilled minimum-illumination (`night_vision.min_lux` / `min_lux_color`) on 256 Dahua records from their datasheet spec rows (skipping the `0 lux (IR on)` sentinel; no values fabricated).

### Added — new brand: HikMicro (+86)
- **HikMicro (`HM-*`)** — Hikvision's dedicated thermal sub-brand (datasheets are HIKMICRO-branded). The full security-thermal line: bi-spectrum bullets & turrets (thermal + optical, IR / smart-hybrid supplement), thermal-only presence detectors, cube (`box`) units, `TX` TandemVu (thermal bullet + integrated optical speed dome), and the high-end positioning range — anti-corrosion `TD6`, uncooled `TD95C8` (1280×1024, 3 km laser illuminator), and **cooled MWIR** `TD816A`/`TD966A` spheres with 1535/1570 nm laser rangefinders to 10–20 km. `ndaa_compliant: false` (Hikvision sub-brand, Section 889).

### Added — Dahua WizMind 5 (+42)
- The full **WizMind 5** network-camera series across every sub-category: Pro WizColor (fixed & motorized-varifocal bullets/turrets/domes), Smart Dual Light, Anti-Corrosion (ATC), 180° panoramic dual-lens, triple-lens perimeter, HDMI-output, 5G/SIM, and elevator cameras. 4/5/8 MP, IR + warm dual-light (`hybrid`). `ndaa_compliant: false`.

### Added — Dahua camera catalogue sweep (+277 beyond WizMind 5)
- **Network cameras (+~96)** — WizMind 7 (Smart-Dual-Light, IR, Dual-Sight multi-lens, Anti-Corrosion), WizMind 8 (dual-lens 3D people-counter, corner, classroom, high-temperature, self-cleaning), WizSense 3 & 2 (TiOC PRO-WizColor, Smart-Dual-Light, IR, 4G), Special (separated/covert pinhole, macro-reading), and WizMind Panoramic (multi-sensor 180°, multi-directional 360°, fisheye).
- **PTZ (+17)** — the new speed-dome / positioning models not already in the set: X-Spans multi-sensor+PTZ (`PSDW`), WizMind/WizSense `SD` speed domes, Special positioning systems (`PTZ*`, laser), and Wireless 4G/5G — top-level `ptz` with `onvif_ptz: "continuous"`.
- **PT — pan-tilt (+13)** — IP-PT multivision (`IPC-PTS`) + single-lens (`IPC-PT`, `SD*NB`) 1/2/3-series.
- **HDCVI — analog (+116)** — the full 4-in-1 (CVI/AHD/TVI/CVBS) line over coax: Pro/Lite/Cooper bullets, turrets & domes across 4K/5MP/1080p, Active-Deterrence WizColor (`ME`, red/blue + siren), Full-color warm-light (`-LED`), PoC, panorama, micro-size, and pinhole/covert (`HAC-HUM`). `connectivity: ["coax"]`, no IP stack.
- **Thermal — Dahua (+38)** — the `TPC-*` bi-spectrum & thermography line: Eureka/Ultra/Pro/Lite bullets, turrets, `SD` speed domes, `PT`/`PTD` positioning systems (incl. tri-sensor `PTD8A4C`), explosion-proof (`AE*`, ATEX), and anti-corrosion; `-T` thermography variants measure temperature (-20 to 550 C).
- **Wireless — Wi-Fi / battery / 4G (+55)** — the consumer wireless line: Hero indoor pan-tilt & dual-lens, Picoo outdoor PT, Apollo battery wire-free bullets & PT (solar-powered), the C/T/F Wi-Fi series, `IPC-WL` floodlight (active deterrence), and 4G wired/wire-free cameras. Wi-Fi/battery/solar/4G power & connectivity; app-only cameras use a generic Home Assistant config (no fabricated RTSP).
- All Dahua `ndaa_compliant: false` (Section 889). Two models (TPC-PT8641G, HM-TD2618-8) omitted — no obtainable datasheet.

### Added — community request
- **Dahua C5A** — 5MP indoor fixed-focal Wi-Fi 6 cube with magnetic base, AI human/pet detection, two-way audio, and 10 m IR (#352).

### Added — Hikvision Thermal (+161)
- The complete Hikvision `DS-2TD*` / `DS-2TX*` thermal catalogue: fixed thermal & bi-spectrum bullets/turrets (`DS-2TD12/13/16/21/23/26`), thermography temperature-measurement variants (`…T`, -20 to 550/650 C), ColorVu thermal (`DS-2TD2608`), speed domes & mobile/portable PTZ (`DS-2TD42/45`, battery/4G/GPS), large positioning systems (`DS-2TD62/66/95C8`, uncooled to 1280×1024), cooled MWIR spheres (`DS-2TD966A`), explosion-proof ATEX/IECEx (`DS-2TD65`), solar/4G kits (`DS-2TXS2628`), and smart-linkage tracking (`DS-2TX3742`). `ndaa_compliant: false`. One model (HM-TD2618-8) omitted — its datasheet is access-restricted.

## [2.15.0] — 2026-09-04

Dataset grows to **8,588 cameras / 135 brands** — a **+1,533** jump from the complete ingest of the HiLook and Hikvision manufacturer catalogues, sourced entirely from official resource-center datasheets (verified values only; every PDF cached).

### Added — HiLook catalogue (+321, 13 enriched)
- **HiLook IP Products (+233)** — the full HiLook network line: Value-Series bullets, turrets & domes (`IPC-B/D/T…HA`, ColorVu `-LU`/`-LUF`, Smart-Hybrid `HAA`/`HAE`, motorized `-Z`/`-LZU`), Wi-Fi / 4G / battery / solar cube & bullet cameras (`-D/W`, `-LD`, `IPC-CFW*`, `IPC-CFSP*`), and the PTZ mini-PT / TandemVu speed-dome range (`PTZ-N2C*`, `PTZ-N3*`). Region/colour variants folded into `aliases` with `markets` populated (GB/EU/AU/US/CA/RU/…).
- **HiLook Turbo HD (+88)** — the analog HD-TVI-over-coax line (`THC-B*` bullets, `THC-T*` turrets, `PTZ-T*`): `connectivity: ["coax"]`, no RTSP/ONVIF, 4-in-1 output where the datasheet states it.
- **13 existing HiLook records enriched** from current datasheets (video/network/dimensions/IR-range fields; corrected a handful of FOV/fps/type values).

### Added — Hikvision Turbo HD analog (+275)
- The full Hikvision Turbo HD (HD-TVI over coax) camera line: `DS-2CE10/12/16/56/57/76/78/79…` bullets, turrets & domes (ColorVu `DF`/`KF`, Smart-Hybrid `-L*`, EXIR, varifocal `-VF`) and `DS-2AE`/`PTZ-T` analog speed domes. `connectivity: ["coax"]`, DVR-connected (no IP stack). `(C)` coating variants → `aliases`.

### Added — Hikvision Network (IP) cameras (+937)
- The complete Hikvision IP catalogue from the resource centre: `DS-2CD` fixed & varifocal bullets/turrets/domes (AcuSense, DarkFighter, ColorVu, Smart Hybrid Light), cube/Wi-Fi (`DS-2CD24/CV`), covert (`DS-2CD64`), fisheye & multi-sensor PanoVu (`DS-2CD63/69/6D`, `DS-2DP`, up to 64 MP); PTZ / positioning / laser / TandemVu speed domes (`DS-2DE`, `DS-2SE`, `DS-2DF`, `DS-2DY`, `DS-2SF`, `DS-2ST` — to 3 km laser range); explosion-proof, underwater, anti-corrosion & gantry-crane (`DS-2XE`, `DS-2XC`, `DS-2XV`); solar/4G (`DS-2XS`, `DS-2CFS`); DeepinView deep-learning (`iDS-2CD7*`), ANPR, furnace-thermal, and the `PCI`/`ECI`/`DS-I` regional value lines. `ndaa_compliant: false` throughout (Section 889 brand). Accessories (mounts, lens-heads, junction/control boxes, cables), and models whose official links serve the wrong datasheet or a generic User Manual, were excluded (never fabricated).

## [2.14.0] — 2026-09-03

Dataset grows to **7,055 cameras / 135 brands** and gains a first-class **NDAA Section 889 compliance** field.

### Added — `ndaa_compliant` field (NDAA Section 889)
- **New optional schema field `ndaa_compliant`** (boolean) — manufacturer-stated NDAA Section 889 compliance; non-breaking, mirrored in the web `Camera` type and surfaced in the UI (tri-state badge + feature filter). Populated **dataset-wide: 3,928 / 7,055 records decided (56%)** — **2,787 compliant**, **1,141 non-compliant** — every value backed by an official manufacturer source, never inferred (tracking: #348).
  - **Compliant** via official portfolio declaration or published model list: i-PRO (504), Uniview (314), ACTi (179), Bosch (165), Milesight (159), Axis (136), Reolink (127), LILIN (110), Sunell (107), AVYCON (97), Arecont Vision (89), Digital Watchdog (70), Kenik (66), Honeywell (60), Illustra (60), JideTech (38), InVid (36), 3xLOGIC (31), Dallmeier (30), Uniarch (29), Hanwha (27), OpenEye (27), eneo (26), VIGI (25), Vicon (24), ClareVision (24), Ajax (23), Verkada (20), Vivotek (19), Luma (17), Pelco (17), GeoVision (17), Mobotix (16), Avigilon (16), Panasonic (14), Amcrest (12), Night Owl (11), Speco (10), Comelit (8), EverFocus (7), TKH Security (7), Bolide (6), Synology (4), March Networks (2), IDIS (1).
  - **Non-compliant** (named in Section 889 + their own sub-brands): Hikvision (480), Dahua (409), Imou (108), EZVIZ (87), HiLook (30), plus Milesight's non-NDAA C-series PTZ variants (12).
  - Third-party Hik/Dahua OEM rebrands (Annke, LTS, IC Realtime, BCS, LaView), disputed/OEM white-labels (Luminys, Holowits) and brands with no published position (Tapo, Kasa, Ring, Eufy, Wyze, Xiaomi, Arlo, Google, Sony, Lorex, ZKTeco, Tiandy, ABUS, Mapesen, Urmet, …) left **omitted** — never inferred.

### Added — camera catalogues & new brands
- **i-PRO catalogue** — WV-S4150 5MP 360° fisheye (#345), M-series modular IR bullets, and WV-X/S/U/V-series domes, fisheye & multisensor across 4 waves (i-PRO now 504 records).
- **Milesight full catalogue (+173)** — the complete IP line over 5 waves: motorized/fixed bullets, domes & turrets (incl. TrueColor `MS-CQ` Smart-Light), fisheye, 180° panoramic mini, TrueColor dual-sensor 180°, 4×5MP multi-directional, speed domes, PTZ domes, and Pro Bullet Plus (incl. 5G/AIoT). From official NDAA G1/E/D/A datasheets.
- **Uniview (+230)** — full EU catalogue (LB/LE, SB/SS/SE/SA dual-light/MultiView, EA/EB Wise-ISP, OwlView-WP2 ColorHunter) + gap records from global.uniview.com.
- **Dahua (+55)** — PTZ speed domes, WiFi & wired mini-PT (`GNY`/`GNY-W`), HDCVI analog PT (`HAC`, `-HC` → `coax`, no RTSP), multi-sensor panoramic+PTZ (`PSDW`, lens.count 5–9), multi-sensor panoramic (`IPC-PDBW`), dual-directional, and SD2A/SD3E TiOC full-colour PT. Datasheets located on the Dahua CDN.
- **Wyze +8** — Cam Pan v4 (4K), Indoor Cam Pan, Solar Cam Pan 2K, Duo Cam Pan, Battery Video Doorbell, Duo Cam Battery Doorbell, Window Cam, Bulb Cam.
- **Lorex +3** — W282CAD, OC101A, W281AA Wi-Fi cameras.
- **New brand: ecobee — 2 cameras** — Smart Doorbell Camera (wired) + Smart Camera (voice control); HomeKit/cloud.
- **New brand: Zmodo — 9 cameras** — the 720p WiFi/PoE line (mini, two-way, bullet, dome, PoE, pan-tilt).
- **Google Nest +1** — Nest Cam Outdoor (1st Gen, 2015, NC2100ES).
- **Imou +33, Arlo +7** — new models.

### Changed / Fixed
- **Physical-spec backfill** — dimensions / weight / operating-temperature / power-consumption across Uniview, Imou, Sunell, Milesight and the new consumer records, from official datasheets (left absent only where the maker publishes an adapter rating rather than a camera wattage).
- **Milesight** — reconciled 5 flagged records whose lens was wrongly listed as fixed 2.8mm (they are motorized varifocal per their exact-SKU datasheets; per-SKU focal ranges corrected).
- **Blink** — Outdoor 3rd-Gen `release_year` 2022 → 2020 (SKU B086DKSHQ4 is the 2020 product).

---

## [2.13.0] — 2026-09-02

### Added
- **Bosch +6** from the Bosch Building Technologies portfolio: AUTODOME IP starlight 5000i (NDP-5512-Z30 pendant + Z30C in-ceiling, 2MP 30x) & 5100i IR (NDP-5523-Z30L, 4MP 30x, IR 320m), DINION IP thermal 8000 (NHT-8000-F07QF, 320x240 uncooled 60Hz), DINION IP starlight 7000 HD (NBN-73013-BA) & ultra 8000 MP (NBN-80122-F2A, 12MP). Verified from portfolio.boschbuildingtechnologies.com (dedup by CTN vs the existing 231 Bosch records).
- **New brand: Philips — 1 camera** — WelcomeEye Link (`DES8900VDP`) wireless video doorbell: 1080p, 160° FOV, IR night vision, two-way audio, IP44, rechargeable battery, 32GB microSD, 80dB chime. From documents.philips.com.
- **New brand: Philips Hue — 5 cameras** — the Secure line: wireless & wired 1080p bullets, a 2K (4MP) wired bullet, a 2K desktop indoor cam and a Secure Floodlight Camera (up to 2250 lm). Zigbee + Wi-Fi, IR, IP65 outdoor, two-way audio; cloud/app-only (no RTSP). From philips-hue.com.
- **New brand: WiZ — 2 cameras** (Signify) — Home Monitoring indoor (1080p box, IP20) & outdoor (1080p bullet, IP54) cams: 30fps, 120° FOV, IR, USB-powered, 2.4GHz Wi-Fi (WPA2/WPA3), two-way audio. From wizconnected.com.
- **New brand: Delta Dore — 2 cameras** — Tycam 2100 Outdoor (2MP bullet, H.265, 4mm, IR 30m, IP67, PoE/WiFi) & Tycam 1100 Indoor (2MP, H.265, 2.8mm, PIR, 85dB siren, two-way audio). Tydom ecosystem. From deltadore.de/.co.uk.
- **Xiaomi +2** — Outdoor Camera CW100 Dual (dual-lens 2K, IP66) & CW700S (dual-lens 2.5K PTZ, 9× hybrid zoom, IP66). From mi.com.
- **D-Link +4** — Vigilance business IP line: `DCS-4618EK` (4K dome, motorized 3.3–12mm, IP66/IK10), `DCS-4712E` (2MP bullet), `DCS-4633EV` (3MP vandal dome, IP66/IK10), `DCS-4703E` (3MP PoE mini bullet). H.265/H.264, ONVIF. From official D-Link datasheets.
- **Imou +14** — PS8E 4K PoE turret, Talos 3/5/8MP Wi-Fi 6 pan-tilt, AOV Track/PT Plus & Cell PT 3C battery/solar pan-tilt, Ranger 2 Pro 4G, and the Bullet 3 Pro (S3E) active-deterrence full-colour 3/5/8MP bullets + PS7F 8MP PoE pan-tilt. From official Imou datasheets; RTSP/ONVIF configs where officially supported.
- **New brand: Inner Range — 12 cameras** (Inner Range Pty Ltd, Australia), the **IR Video** edge-camera line: 8MP domes (C8D-100/110/120Z), 8MP turrets (C8T-100/101/200/120Z), 8MP bullets (C8B-100/120Z, C8B-200Z active-deterrence, C8B-130 180° panoramic dual-lens) and the 5MP 30× IR/dual-light PTZ (C5P-10030X, auto-tracking, IR 150m). H.265, ONVIF (Profile S/T/G/M), PoE, IP66/67, built-in mic. From official Inner Range datasheets. (12MP 360° fisheye C8S-100 deferred — no full spec table published.)
- **New brand: Kenik — 145 cameras** (Kenik, Poland) — the full camera catalogue from official files.kenik.pl datasheet cards + kenik.pl product pages. **IP line** (~112): 2/4/5/6/8MP domes, bullets, turrets & motorized-zoom variants across the DP/TP/DAS/TAS/DZAS families with Smart Dual Light / active deterrence (`-ILCD`/`-ILD`), GekoVu full-colour (`-G`/`4G`/`8G`), Starlight & IR-only tiers; LPR/ANPR bullets (`-ILPR`), fisheye (KG-6020FAS, KG-12015/12315FAS), 25–38× IR speed-dome PTZs (KG-2125X/5232X/5332X/8238X, auto-tracking, IR to 250m), a dual-lens multisensor (KG-8M30VAS) and indoor IoT pan-tilts. **Analog 4-in-1 line** (33, `coax`): AHD/TVI/CVI/CVBS switchable D/L/T-series 2/5MP domes & bullets. H.265+/H.264 + ONVIF Profile S on the IP models; colour variants (`-B`/`-G`/`-W`) folded into aliases. (NVRs excluded.)
- **New brand: Fermax — 1 camera** — `9985` Peripheral IP Dome Camera (2MP minidome, 2.8mm, IR, IP65/IK08, PoE) for DUOX PLUS / MEET intercom systems. From the Fermax 2025-2026 general catalogue.
- **Ajax +1** — BulletCam (5 MP/2.8 mm): 5MP bullet, H.265, F1.6, True WDR 120dB, IR 60m, AI object detection, IP66/IK08, ONVIF Profile S. From ajax.systems.
- **Dahua +2** — IPC-PDW5849-A180-E2-ASTE (8MP dual-sensor 180° full-colour panoramic, WizMind, IP67) & TPC-DF1241 (bispectral thermal 256×192 VOx + 4MP visible eyeball, fire/smoke detection, IP67). From dahuasecurity.com.
- **Hikvision +1** — DS-2CD6D44G1H-IZS: 4-way multisensor (4× 4MP, independently positionable, motorized 2.8–12mm), True WDR 120dB, IP67/IK10, PoE 802.3at. From assets.hikvision.com.
- **Imou +5 & enrichment** — new: Ranger 2 Pro 5MP & Ranger 2C Pro 5MP (Wi-Fi 6 USB-C P&T, 5MP QHD), Ranger SE 4MP (Wi-Fi P&T), Cruiser Dual 2 8MP & 6MP (dual-lens Wi-Fi outdoor P&T, warm-light+IR 30m). Enriched from official static-website.imou.com datasheets: Ranger 2 Pro 4G 3MP/5MP (night vision → hybrid Smart Full-Color), PS3E 8MP, PS70F 10MP, PS7F 8MP, A1 Pro 4K/8MP, Cruiser Dual 2 10MP, Rex 3D R1 5MP & Cruiser SC 8MP (dimensions/weight/temp/power draw + sources).

---

## [2.12.0] — 2026-09-02

### Added
- **Tapo +19, Kasa +4, new brand TP-Link +3** (TP-Link ecosystems): Tapo TC-series & C-series pan/tilt/outdoor cams (TC41/46/47/60/65/70/71/72, C113/C201/C202/C206/C211/C212/C21A/C232/C236/C200C + TC90 solar kit); Kasa KC100/105/110/200 (Spot/Cam); legacy TP-Link NC200/NC260/NC450 cloud cameras. Verified from tp-link.com/tapo.com; multipacks folded into aliases; Tapo RTSP /stream1 + ONVIF:2020 configs where local streaming is supported.
- **New brand: Infiniti Optics — 62 cameras** (Infiniti Electro-Optics, Canada), long-range surveillance: **VIS-NIR** motorized-zoom modules (17, up to 61x/95x optical, 3-33MP, fog/heatwave mitigation, EIS), **thermal** LWIR uncooled + MWIR cooled InSb/X-Hot fixed & zoom cores (30, 640x512-1920x1080 detectors, Johnson-DRI ranges), and **PTZ positioner systems** (7 - Triton/Atlas/Neptune/Eclipse/Sentry/Leos/Vega, configurable visible/thermal/ZLID payloads). From the VIS-NIR + Thermal + 2021 catalog brochures. (Illuminators/lenses/positioner-only tiers excluded.)
- **New brand: Sunell — 155 cameras** (Sunell Technology, China): 12MP/8MP IPV turrets/domes & IPR bullets (dual-light active-deterrence + IR, WDR, IP66/67, microSD to 1TB) from official datasheets, IPC ANPR/box cameras, IPD domes, IPS/IPT PTZ speed domes (up to 40x, anti-corrosion 316L/IP68), IPV 4/8MP WDR domes, IPV8088 fisheye, CHP explosion-proof PTZs, and the full TPC/TPH/TPT/TPS thermal + radar-linked thermal-PTZ lineup — from the Sunell Selection Guide + per-model datasheets. (Selection-guide family-wildcard SKUs and mount accessories excluded.)
- **ZKTeco +7** (2026 New Products): ZKBio  dual-spectrum thermal+optical bullets/turrets (256x192 thermal + 4MP, fire/smoke detection, 3.5/7/10mm) and / 8MP 180° dual-lens stitched panoramas.
- **New brand: Legrand — 4 cameras** (Legrand / Netatmo smart home): `NA-NOC-S-PRO` & `NA-NOC-PRO` outdoor cameras (4MP, IR 15m, siren/smart-light), `NA-NSC-PRO` indoor camera (facial recognition), `NA-NDB-PRO` video doorbell (1080p, IP44/IK08). WiFi, AC/battery, built-in storage, HomeKit/Google/Alexa; cloud/app-based (no RTSP).
- **Panasonic +11** — the Panasonic MEA `PM-*` line: dual-light/full-colour bullets (EB/PB/VB, 2–8MP), a PX6NKBN box camera, and VP4/PP8 PTZ. From MEA spec sheets.
- **Hanwha +61** — legacy Samsung Techwin IP range (Samsung = Hanwha) from the Samsung catalogue: SNB boxes, SND/SNV domes, SNO IR bullets, SNP PTZ, SNZ zoom (1–5MP-era), `status: discontinued`, "Samsung <model>" aliases.
- **GeoVision +12** — new 2026 DM models: BX box, EBDP/TBLP 180° panoramic, GPH pinhole, LPC/LPR ANPR + AI-cloud bullets/domes. (20+ GV access-control readers in the DM correctly excluded.)
- **New brand: TRUEN — 20 cameras** (Truen Co., South Korea), IP cameras & long-range zoom PTZ from the TRUEN datasheet: TN-B/D boxes/domes/bullets (2MP, up to 18x), TN-P/TX-P AI laser-IR speed-dome PTZs (30x/36x/40x, IR to 300-400m, PoE++/AC24V, IP66/IK10, auto-tracking), and TCAM visible-light bullets/domes. H.265/H.264/MJPEG, ONVIF.
- **New brand: Illustra — 60 cameras** (Johnson Controls / Tyco), the full **Pro Gen4/Gen5**, **Flex Gen4** and **Essentials Gen4** IP lineup from official A&E/datasheets: bullets, mini/compact domes, fisheye, corner/anti-ligature (IK11/IP68), multisensor & PTRZ multisensor (up to 32MP), dual-sensor, stitched panoramic (Gen5 15MP, 188°), LPR, and indoor/outdoor 30×/35× PTZs. H.265/H.264/MJPEG + IntelliZip smart codec, ONVIF, PoE. (Datasheets are behind a PerimeterX bot-wall — retrieved via the WebFetch fetcher.)
- **New brand: Panasonic — 3 cameras** (Panasonic MEA surveillance line): `PM-EB4UKFC-W` (4MP dual-light IR+white bullet) and `PM-EB6ULFC-W`/`PM-EB8ULFC-W` (6/8MP full-colour white-light bullets), 1/2.7"–1/3" CMOS, H.265+/H.264+ down to H.264/MJPEG, built-in mic, PoE 802.3af, IP67. From the Panasonic MEA spec sheets.
- **New brand: Vicon — 24 cameras** (Vicon Industries, US), the current **Roughneck** IP line from official info.vicon-security.com datasheets: AI bullets & domes (`V2002/2005/2008 B/D`, 2/5/8 MP, True WDR 120dB, Starlight, IR 40m, IP67/IK10, object classification), micro-dome/corner/anti-ligature V-CELL, a 4K box, 30×/35× IR PTZs (auto-tracking, IR to 400m), 20/32 MP multi-sensor, a 12 MP 360° fisheye and 8 MP LPR bullets/box. H.265/H.264/MJPEG, ONVIF, PoE+/++. Legacy analog (V9xx, no MP) and accessories excluded.
- **New brand: ZKTeco — 35 cameras** (ZKiVision video line), transcribed via vision-OCR from the image-based ZKiVision catalogue: the IP line — `ZKIR` weatherproof IR bullets, `ZKMD` domes, `ZKIP` boxes/cube, `ZKMD` mini-domes and `ZKSD` high-speed-dome PTZs (720p H.264, WDR variants, microSD, PoE) — plus the legacy analog CCD range (`ZK-SIR` dot-matrix/array IR bullets, `ZK-SMD` mini IR domes, `ZK-SSD` 4.5"/6"/9" speed domes, TVL/coax). Values read from the catalogue spec tables; illegible fields omitted.
- **New brand: Grundig — 76 cameras** (Grundig Security, Germany), from the Grundig 2024 Product Guide: the **GD-CI** IP line (boxes, turrets, fixed domes, bullets, 4–42× PTZ speed domes, a 12MP fisheye and 8160-px multi-imager panoramic — 2–8 MP, 1/2.8"–1/1.8" CMOS, H.265pro+/H.265/H.264, Starlight low-light to 0.001 lux, IR to 500m), the **GD-TI** bi-spectrum & thermal-only bullets/domes, and the **GD-CT** HD-analog TVI domes/bullets/box/PTZ (coax). Spec-column-verified; brackets (GD-BR)/recorders/keyboards/lenses excluded.
- **New brand: eneo — 26 cameras** (Videor E. Hartig GmbH, Germany), from the eneo 2025 product brochure: `INB` bullets & `IND` domes (2/5/8 MP, Sony STARVIS / OmniVision / SmartSens sensors, True Day&Night + 24h-Colour), `INP` PTZ (incl. 33× optical), `INT` optical/thermal hybrid, and `INM`/`INB` 360°/180° panoramic multisensor. H.265/H.264, ONVIF/RTSP; sensor chip, resolution, fps and min-lux read from the per-model spec columns.
- **CP Plus — +40 cameras** (Aditya Group, India; existing brand 26→66), from the CP Plus Product Portfolio 2025-26 catalogue: `CP-UNC-*` illumax IP network domes/bullets/turrets/wedge/box (2.4–8 MP, IR + Dual-Light, Starlight, WDR 120dB), a `CP-UNP-F4521` 45× PTZ, a `CP-UNC-TT41` ANPR camera, plus `CP-URC-*` HDCVI analog domes/bullets (2.4/5 MP, coax) and `CP-UMC-*` HD two-way-audio coax cameras. Brochure-verified specs; recorders/switches/racks/cables/accessories excluded.
- **New brand: Dallmeier — 30 cameras** (Dallmeier electronic, Germany), from the official Download Centre datasheets: the **Panomera** multifocal-sensor systems — S4/S8 Area & Stadium (33–304 MPe) and W4/W8 Area wide-angle (45/95 MPe, 180°/360°×90°), plus the V8 Area — all UWDR 130 dB, Deep-AI EdgeAnalytics, ONVIF M/S/T, IP69 with heater, 48 V DC/PoE, Domera OS; the **RDF** Remote-Positioning-Dome line (`RDF6120/6140DN` 2/5 MP, `RDF6400/6800DN` 4/8 MP — motorized PTRZ, P-Iris); the **DDF6050DN** Picoline 5 MP domes (fixed + varifocal); and the **SDF6800DN** 8 MP 360° fisheye. (Airport variants + the pre-Domera legacy generations were left out — no reachable current datasheet.)
- **Honeywell 60 Series — 28 cameras** (new-to-dataset high-tier line, prod-edam datasheets): AI + non-AI indoor/outdoor domes (HC60W3x/W4x), AI + non-AI bullets (HC60WB), a box (HC60WC5I), a 12MP fisheye (HC60WFCR1-V) and 2/4/5/8MP 30–40× ultra-low-light IR speed-dome PTZs (HC60WZ, IR to 500m, auto-tracking). Hikvision-OEM; H.265/H.264/MJPEG, ONVIF, PoE++/UPoE.
- **Honeywell 35 Series — +~30 cameras**, from official 35S datasheets (prod-edam.honeywell.com): dual-light color bullet/ball (`HC35CB5R3`/`HC35CE5R3`), WDR bullets (`HC35WB*`) & turrets (`HC35WE*`) 2–8 MP, micro/WDR domes (`HC35W25R3*`/`HC35W4*`), motorized-zoom bullets (`HC35WZ*`), 6/12 MP fisheyes (`HC35WF6R1`/`HC35WFCR1`) and the `HC35WMBAR1` 180° dual-sensor panoramic. Hikvision-OEM (RTSP `/Streaming/Channels/101`); H.265/H.264/MJPEG, ONVIF G/S/T/M, microSD to 1 TB, IP67/IK10.
- **Comprehensive spec backfill across 15 brands** (verified-datasheet-only, no speculation) — filled `network.ethernet_speed_mbps`, `power.consumption_w`/`voltage`, `weight_g`, `dimensions_mm`, `operating_temp_c`, `storage.max_microsd_gb`, `night_vision.min_lux`, `sensor`/`codecs`/`lens`/`audio`/`features` from each model's official datasheet: Comelit, Eagle Eye Networks, Oncam, Bolide, IC Realtime, LILIN, Avycon, Luminys, Provision-ISR, Linovision, Arecont Vision, Ganz, InVid, i-PRO, NOVUS. Unreachable/defunct-vendor datasheets left as-is rather than sibling-inferred.
- **New brand: OpenEye — 27 cameras** (US, NDAA-compliant; openeye.net), from the OpenEye Product Line brochure + per-model A&E spec sheets (portal.openeye.net). The **C-series** (`OE-C*`, 20 models): 2–8MP fixed & motor-varifocal domes/turrets/bullets (`-S` low-profile line, active-deterrence white-LED + siren), an `OE-C8312P2` 40× IR PTZ, `OE-C9112F12` 12MP fisheye and `OE-C9912M20` 20MP multi-sensor panoramic. The **CC-series** (`OE-CC*`, 7 models): OpenEye Web Services cloud-managed domes/turrets/bullets/fisheye with high-capacity onboard microSD/SDXC (1.5–3TB). H.265/H.264/MJPEG, ONVIF/RTSP, PoE. Sensor/codecs/FPS/audio/onboard-storage/network filled from the spec sheets; lux and PoE class left empty where OpenEye publishes none (never guessed).
- **New brand: Luminys — 58 cameras** (Luminys Corp, US NDAA), the N2–N5 IP range: turrets/domes/bullets (N*T/N*D/N*B), a wedge box (N3W) and a 180° stitched dual-sensor panoramic (N5P), 4–12MP, with LumiLuxSmart (IR + white hybrid), LumiColor (24/7 full-colour white-light), LumiNightKing and LumiDeterrent (active-deterrence) variants. H.265/H.264, ONVIF/RTSP. Datasheets resolved via each product page's datacenter.luminyscorp.com blob.
- **New brand: Linovision — 13 cameras** (US): 4G/LTE units — a 4K dual-lens 180° panoramic (IPC7P8AI-CSL), 25×/30× IR PTZs (IPTZ544D-25X, 4GPTZ-M4, 4GPTZ-Portable230AI), plus PoE IPC7A27/IPC7A47 ANPR/LPR bullets, an IPC534AI-CSL ColorVu turret and an IPC-TO56C-A3 thermal/optical bi-spectrum bullet.
- **New brand: LILIN — 110 cameras** (Merit LILIN, Taiwan), from the 2025 + 2020 IP catalogues. 2025: Z7R/Z6R/S7R/S8R **PTZ speed domes** (2–8MP, 2×–40× optical + laser-IR to 800m, NEMA-4X variants), V1W **bullets** & V1R **domes** (4K/5MP, motorized/fixed, EDGEFENCE AI), and E5R **box** cameras. Plus the 2020 line: Z2R/Z3R/Z5R zoom cameras, P2R/P3R/P5R turrets/domes/bullets, P2G box and an F2R 185° fisheye. H.265/H.264, ONVIF/RTSP.
- **New brand: Oncam — 26 cameras** (Oncam Grandeye), 360°/180° single-sensor **fisheye**: EVO-180 (12MP), EVO-05 (5MP indoor/outdoor/mini/recessed/panel-mount), EVO-05/EVO-12 **ATEX/IECEx explosion-proof** (ExD), and C-08/C-12 (8/12MP indoor/outdoor). 3D dewarping, multi-stream VCam regions, microSD.
- **New brand: Oncam — 1 camera**: `EVO-180-WID` 12.4MP indoor 180°/360° fisheye-panoramic (single fisheye sensor, 3D dewarping, multi-stream VCam regions, microSD 256GB, PoE/DC).
- **New brand: InVid Tech — 39 cameras** (US; Hauppauge NY — markets US/LATAM/Africa), from official InVid spec sheets across its house lines: **Secure** & **Vision** IP (`SECA-`/`VIS-` 4/8MP turret/bullet + 160° dual-sensor panoramic), **Paramont** IP (`PAR-P12*` 12MP AI dome/bullet) and **Paramont/Elevate** HD-analog TVI/AHD (`PAR-*`/`ELEV-*` 2–8MP bullets/domes, 4-in-1), plus the InVid-branded **Milesight-OEM** range (`INVID-MS-*`/`INVID-TS-*`): AI turrets/domes/bullets/fisheyes (2–12MP), 12×–42× IR PTZs, road-traffic/LPR bullets and multi-sensor panoramics. IP → ONVIF/RTSP + H.265/H.264; analog → `coax`.
- **New brand: IC Realtime — 59 cameras** (US, Dahua-OEM), from the IC Realtime catalogues (two editions): Edge (`IPEG-*`) and Max (`IPMX-*`) 2/4MP IP bullets/domes/turrets (fixed + varifocal, IR + warm-light full-colour + active-deterrence), Elite (`IPEL-*`) 4K/8MP including 185°/180° fisheyes, a 4×2MP multi-sensor, a dual-lens and up to 40× IR PTZs, a `THIP-*` thermal/visible bispectral bullet, plus HDAVS/coax analog (`ICR-*`/`AVS-*`/`HDEL-*`) LPR & panoramic models. IP → ONVIF/RTSP + H.265/H.264; analog → `coax`. Accessory mounts (`MNT-*`, listed as MPA/MPB) correctly skipped.
- **New brand: HOLOWITS — 1 camera** (Huawei Machine Vision spinoff): `HWT-M2141-10-ELI-S` 4MP AI bullet, 1/1.8" CMOS, 2.8–12mm varifocal + 4× optical zoom, 120 dB WDR, 1-TOPS AI, IR 50m, microSD 256GB, IP67.
- **New brand: Comelit — 41 cameras**, from the Comelit CCTV catalogue (Italian): the **Next** IP series (`IP[BT]CAMN` 4/8MP bullets & turrets, incl. ColorUP white-LED full-colour), the **Advance** series (`IP[BTKDF]CAMA` bullets/turrets/box/domes/12MP fisheye/multi-imager, True WDR, DVA deep video analysis, H.265+), five IR PTZs (`IPPTZA` 4×–40× optical, 150–350m IR, auto-tracking), ANPR/LPR bullets (`IPLPRA`, 60fps HFR + Wiegand) and Wi-Fi cams (`WI…CAM`, incl. a solar dual-light bullet). ONVIF S/G; H.265+/H.265/H.264; no `configs`.
- **New brand: Ganz — 72 cameras** (CBC Group). From the 2018–19 catalogue: PixelPro IP domes/bullets/box/turrets/fisheye (`ZN-*`/`ZN8-*`/`ZN1A-*`, 1080p–6MP, P-Iris, True WDR, motorised) plus GenStar PTZs and nine analog HD/CVBS domes (`ZC-*`, 600–700 TVL, Sony HAD-II CCD, coax). Extended and superseded with newer per-model GenStar/PixelPro datasheets: the `ZN8-2P5X30DL-H` 30× dual-sensor PTZ, `ZN8-4D6DTMZ71` 4-directional multi-sensor, `ZN8-2D8WTFN3` 180° panoramic, `ZN8-80F12F18NL` 12MP fisheye, five `ZNT8-B1F*` thermal bullets, `ZN1A-D4/D6DTMZ56U`, `ZN-VD5/VD8` 4K vandal domes and the `Z8-*-2` 4-in-1 analog domes.
- **New brand: BCS — 56 cameras**, from the 2018 BCS Point catalogue (Polish; IP "BCS-P" line): 4-in-1-free pure-IP bullets, domes, turrets, box (C/CS-mount 12MP/2MP), 185° fisheyes and 20×–44× IR speed-dome PTZs (2–12 MP, H.265/H.264, WDR 120dB, SONY Starvis/Starlight). Extracted from the Polish spec tables (Przetwornik/Obiektyw/Kompresja/Zasięg IR); NVRs/switches/accessories and the back-of-catalogue index skipped.
- **New brand: Bolide — 9 cameras**: five IP PTZs (`BN1009PTZM`/`BN1029PTZMINI`/`BN1009-PTZ-5.0WP`/`BN1009PTZ-5MP`/`BN1009PTZ4K`, 10×–40× optical, up to 4K/37× with active deterrence) and four 180° panoramic turrets/bullet (`BN8109-PN`/`BN9109-PN`/`BN9109-PN-DUAL` dual-sensor/`BN9135-PN`). NDAA-compliant; datasheet-verified (local PDFs + product pages).
- **New brand: Eagle Eye Networks — 25 cameras** (cloud/Bridge-managed IP), from the official EEN/Brivo datasheets: Pro-series `PB`/`PD` bullets & domes and `PT` turrets; `DB` bullets (incl. `DB14` 8–32mm LPR), `DD` domes, `DT` turrets, `DM08` mini-dome, `DF04` 12MP fisheye, `DX01`/`DX02` multi-imager panoramics (dual + 4×5MP), and `DZ05`/`DZ06` 5×/30× PTZs. H.265/H.264/MJPEG; RTSP (ONVIF Profile S where the sheet states it); warm-white "full-colour" illuminators noted in features.
- **Avycon +13**: 12 NX-series cameras (`AVC-NX` 4MP & 8MP turrets/bullets/vandal-domes, InfiniteColor + full-AI + active deterrence, 1/1.8" ultra-low-light, IP67; specs read from the live product pages) plus the `AVC-SNDB41M-4G` solar/4G/WiFi bullet (60W panel, 4×Li battery, microSD 512GB).
- **New brand: AVYCON — 140 cameras**, from the 2025 AVYCON Product Guide. **103 IP** (`AVC-N*`): AI-series turrets/bullets/domes (4/5/8MP, InfiniteStar low-light + InfiniteColor + active-deterrence lines), 25×/33×/37× IR PTZs (`AVC-NSZ*`), 16–32MP multi-sensor panoramics (`AVC-NCMS*`), 180° dual-imager panoramics and 12MP fisheyes — ethernet + PoE/DC12V, H.265/H.264, ONVIF. **37 HD-analog** (`AVC-T*`): 4-in-1 TVI/AHD/CVI/CVBS switchable domes/bullets/turrets (2/5/8MP, `connectivity: ["coax"]`, empty `protocols`). No `configs` (the guide lists no RTSP paths). Thermal models were left for a dedicated pass. The "B/W: 0 lux (IR LED on)" spec is a sentinel → recorded as IR night vision, never as `min_lux: 0`.
- **Arecont Vision +79** from the official product matrix (all-IP megapixel cameras, extending the brand from 10 to 89): **MegaVideo** boxes (`AV1115V1`…`AV10215PM-S`, 1.3–10MP), **MicroDome** (`AV1455DN`…`AV5555DN`), **MegaView** bullets (`AV1125`…`AV10225`, IR), **MegaBall** turrets (`AV1145`…`AV5245PM`), **MegaDome** (`AV1255PM`…`AV10255`), and **SurroundVideo/omni** multi-sensor panoramics (`AV5585PM`…`AV40185`, 5–40MP across 4 imagers, 180°/360°). H.264+MJPEG; `connectivity: ["ethernet"]`, `power_source: ["poe"]`; no `configs` (matrix lists no RTSP path). Values transcribed column-by-column from the spec matrix; blank cells left empty, never inferred from model numbers.
- **New brand: ESP — 12 cameras** (UK). From the 2015 HDview catalogue: 9 `HDVC*` 720p HD-over-coax analog bullets & domes on 1/3" Sony CMOS, fixed 3.6mm and varifocal (2.8–12/5–50/6–22mm) optics, IR to 50m, IP66, D-WDR/ATR/2D+3D-NR (`connectivity: ["coax"]`, empty `protocols`, no `configs`). Plus 3 current **Rekor IP** 2MP PoE cameras from their datasheets — `RC228BB`/`RC228BW` 2.8mm bullets (black/white) and `RC228TW` turret, all 1/2.8" 1080p30, dual-light (IR + white light, 30m), ONVIF Profile S/G/T, microSD to 512GB, IP67.
- **New brand: Siemens — 6 cameras** (legacy Siemens Building Technologies fixed-dome range): `CFFC/CFVC/CFVS/CVVC/CVVS1317` 540 TVL and `CVWC1325` 500 TVL Pixim, 1/3" CCD/CMOS, monofocal 3.7mm and auto-iris varifocal domes, day/night ICR on the S-models, IP66 vandal on the V-models. Analog → coax; empty `protocols`; no `configs`. (The spec-less hybrid `CCIS1337` was left out rather than carry a placeholder resolution.)
- **NOVUS +135** — the full NVIP IP line (existing brand 29 -> 164): 2-12MP bullets/domes (WL/LITE, AI Night Colors), 25x/32x IR speed domes (NVIP-8SD), a 12MP zoom bullet, an LPR bullet (NVIP-2H-6732M), and four NVIP-H-85xx thermal bullets (uncooled microbolometer, 15/25/35/50mm). Full specs incl. weight/dimensions from novuscctv.com product pages. Original 29:, from the 2016 NOVUS AHD ShortForm catalogue: `NVAHD-*` 1MP/2MP domes/bullets/box + 10×/20× analog speed domes (Sony/Aptina/Panasonic sensors). `connectivity: ["coax"]`, empty `protocols`, no `configs`.
- **New brand: DITS Vision — 34 cameras** (Indian; image-only catalogue → vision-OCR): 16 AHD analog (`DV-A*`/`DV-K*`, incl. full-colour white-LED "Dark" series) and 18 IP/WiFi (`DVC-*` PoE bullets/domes 3/4/5 MP with H.265, plus WiFi pan-tilt/fisheye). Analog → coax; IP → ONVIF configs.
- **Bosch +15** from official 4000i/6000i datasheets and the 2016 Sensor Security guide: FLEXIDOME IP indoor/outdoor 4000i (`NDE`/`NDI-4502-A/AL`), FLEXIDOME starlight 6000 (`NIN-63013/63023-A3`), IP bullets 4000i/5000i/6000i (`NBE-4502/5503/6502-AL`), FLEXIDOME indoor 5000i (`NDI-5503-A/AL`), micro 5000 domes (`NUC-51022-F4`, `NUC-52051-F0` fisheye), AUTODOME 5000i (`NDP-5502-30`) and MIC starlight 7000i (`MIC-7230-B5`). (The 2018 Bosch "Product Technology Catalogue" was pure marketing — nothing buildable.)
- **New brand: Provision-ISR — 131 cameras**, authored from the official 2024 Provision-ISR catalogue. Israeli manufacturer; IP and 4-in-1 AHD-analog lines: bullets/domes/turrets/box, active-deterrence, LPR (`I6-*LPR*`), bispectral thermal (`BMH-*`), WiFi (`*WIP*`), fisheye (`FEI-*`) and PTZ speed domes. IP models use the documented `/MediaInput/h264` RTSP path in the Frigate configs; AHD models are `connectivity: ["coax"]` / empty `protocols` / no `configs`.
- **3 new brands + 5 extended, from the Anixter 2013 Security catalogue** (a distributor listing — thin specs: resolution/codec/fps + day-night/PoE only; everything else left empty, not fabricated). SD/analog-TVL models without a megapixel figure were skipped rather than invented:
  - **New: Sony — 26** (IPELA `SNC-*` network cameras), **Arecont Vision — 10** (MegaVideo/MegaDome/MegaView), **IQinVision — 6** (IQeye).
  - **Extended: Axis +55** (`M/P/Q`-series 2011–2013), **Bosch +59** (DINION/FLEXIDOME/AUTODOME/MIC, IP + analog), **Pelco +28** (Sarix/Spectra/Esprit), **Hanwha +10** (2013 Samsung Techwin WiseNet, `Samsung <model>` aliases), **Mobotix +8** (hemispheric/dual). Speco's 2013 line was all standard-def analog (no megapixels) → skipped.
- **D-Link — 27 cameras** from the 2013 D-Link IP Surveillance product guide (text-extracted), extending the existing brand. 2011–2013-era DCS-series IP cameras: mydlink consumer cubes (`DCS-930L`/`932L`/`942L`, VGA), HD / Full-HD cubes & boxes (`DCS-2130`/`2132L`/`2210`/`2230`/`2310L`/`2332L`, `3010`/`3110`/`3112`/`3430`/`3710`/`3716`), fixed & 360° fisheye domes (`DCS-6010L`, `6112`/`6113`/`6210`/`6511`), and PTZ speed domes (`DCS-5222L`, `6616`/`6815`/`6818` CCD, `7010L`/`7110`/`7513` outdoor bullets). Codecs H.264/MPEG-4/MJPEG (pre-H.265); D-Link RTSP path `/live1.sdp` in the Frigate configs. Fields absent from the 2013 comparison tables (fps, dimensions, weight, min-lux) left empty, not fabricated.

## [2.11.0] — 2026-08-31

### Added
- **New brand: Avtron — 55 cameras**, authored from the Avtron "Quick Model Selection" catalog (image-only PDF, OCR'd) with gaps filled from official avtrontech.com datasheets/product pages. Avtron is an Indian AI-CCTV manufacturer (ADIT Group). Spans:
  - **IP (`AM-` "Monarch")** — starlight bullets/domes/turrets (SM/UM/DM series, 2/4/5 MP, Smart-IVA, motorized), box (`AM-UM2054-NM`), fisheye (`AM-SF1299-PVR1`, `AM-SF12120-PVR1`, 12 MP), and PTZ speed domes (`AM-XD2500-R4U30` 30×, `AM-FD2500-R1U20`/`R2U33` 20×/33×, `AM-FD6255-R3U44-FSR` 44× laser, `AM-XD6255-R4U30-FSR`, `AM-K7255-R8U44-FSR` 4K dual-sensor panoramic, `AM-FD3355-U4` mini) plus a bispectral thermal PTZ (`AM-TS01121-MM`, 400×300 uncooled microbolometer).
  - **Analog (`AA-`)** — 21× 4-in-1 (AHD/TVI/CVI/CVBS, Video-over-Coax) bullets/domes/box + analog PTZ (10×/23×/33×), modeled `connectivity: ["coax"]`, empty `protocols`, no `configs`.
  - `AM-UMS030-MMR3` was intentionally not added — undocumented anywhere, resolution unverifiable (no fabrication). Bodyworn/NVR/door-phone items in the catalog are out of scope.
- **New brand: Urmet — 78 cameras**, authored from official urmet.de datasheets (image PDFs, OCR'd) plus the 2018 Urmet Video Surveillance catalogue. Italian manufacturer; VK 1099 IP and VK 1096 AHD-analog "VideoKontrol" lines, plus the earlier 1090/1092/1093/1096/1099 article ranges:
  - **2018 catalogue — 60 cameras** — IP bullets/domes/box/fisheye/PTZ (`1099/200–701`, `1093/139M2`–`1093/187C`, incl. 720P WiFi and 4K), and AHD analog bullets/domes/box/covert-pinhole/PTZ (`1092/*`, `1096/2xx–5xx`). Accessories, NVRs, monitors, switches, mounts and kits were excluded; `1096/303` deduped against the datasheet record.
  - **IP (`VK 1099/*`)** — 5 MP domes/bullets across ABSCHRECKUNG (active deterrence: white-light + siren + two-way voice), KI PLUS (AI: LPR + audio detection, NDAA 889) and ECO lines; 4K domes/bullets (`VK 1099/710/711/610/611`); 12 MP fisheye (`VK 1099/680`); dual-lens 180° panoramic (`VK 1099/682`); 32 MP multisensor dome (`VK 1099/801`, 4× 8 MP).
  - **Analog (`VK 1096/*`)** — AHD PLUS-series domes (`/505`, `/506`, `/303` with PIR), `connectivity: ["coax"]`, empty `protocols`, no `configs`.
  - Urmet IP models expose ONVIF/RTSP but publish no fixed RTSP path → ONVIF-based `configs`, no fabricated stream URL.

## [2.10.0] — 2026-08-31

### Added
- **New brand: Mapesen — 83 cameras**, authored from official Mapesen datasheets (mapesen.com). Chinese OEM spanning ONVIF/RTSP IP cameras (hybrid warm-light + IR dual illumination, AI detection, two-way audio) and 4-in-1 analog HD cameras, across 8 / 6 / 5 / 4 / 2 MP:
  - **Standard AcuSense / EASY-IP PoE bullets (`…LFA2-P`)** — `L2IQ80X/504/401`, `L6KQ80X/504/401`, `L2KQ80X/504/401`.
  - **Standard PoE domes / turrets (`…LFA2`)** — `Q3BQ80X/504/401`, `M1KQ80X/504/401`, `M2JQ80X/504`, `M6JQ80X/504`, plus onboard-storage variants `L2KQ80X-PT` (bullet), `M2JQ80X-PT` / `M6JQ80X-PT` (dome). (The `-PT` suffix denotes an onboard-microSD variant of the fixed camera — **not** a pan-tilt mechanism — per the datasheets.)
  - **Active-deterrence "Lite" series (`…SFA2`, red/blue strobe warning light, "Smart AI Alert") — 20 cameras** — bullets `L2KQ`/`L6KQ`/`80BQ` and domes `50DQ`/`M2JQ`/`M6JQ` in 5 MP (`500`) and 8 MP (`80X`), each in `-P` (no storage) and, where offered, `-PT` (onboard microSD ≤512 GB) variants.
  - **Face-recognition ("SenTrust HD", `…-FC`) — 5 cameras** — bullets `80BAI40M5A2` / `80BAI40FA` / `80BAI50M1A2` / `80BAI50FA` and dome `50DAI50FA2` (deep-learning face capture & recognition, face database / blocklist, down to 0.0001 lux, motorized or fixed lenses).
  - **License-plate (ANPR, "Vehicle License Plate", `…-LPR`) — 2 cameras** — `80BAI80SM5A2-PTBA-LPR` (8 MP, 3.3–10.5 mm motorized) and `LPR-H3KP500M4-T` (5 MP, 5–50 mm motorized, dual-lane ≤130 km/h), multi-national plate recognition.
  - **Explosion-proof PTZ** — `BE501H2-Q506-P` (5 MP, 22× optical zoom, Ex d IIC T6 / IP68, 360° endless pan, camera-side auto-tracking).
  - **People-counting (6 MP, `…-PC`) — 3 cameras** — bullets `80BG603LFA2-PTBR-PC` (PoE) / `80BG603LFA2-TBR-PC-4G` (4G cellular) and dome `50DG603LFA2-PTBR-PC` (entry/exit/pass-through occupancy analytics, RK1106G NPU).
  - **4-in-1 analog HD (AHD/TVI/CVI/CVBS, `…H###L[FV]`) — 30 cameras** — full-color metal/plastic bullets `L2IH`/`L2KH`/`L6KH`/`P1AH`/`80BH` and domes `Q2EH`, in 8 / 5 / 2 MP, fixed (`LF`) or varifocal (`LV`, the `80BH…LV`). Modeled as analog: `connectivity: ["coax"]`, empty `protocols`, no `configs` (these need a DVR/capture card, not RTSP/ONVIF).
  - Mapesen IP models do not publish a fixed RTSP path; they set `protocols: ["rtsp","onvif"]` with an ONVIF-based `configs` block (generic ONVIF for Home Assistant / Blue Iris) rather than a fabricated stream URL. On IP `…-PT`/`-PTBR` SKUs the suffix denotes an onboard-microSD variant (not a pan-tilt mechanism), typed by housing.
- **61 new Amcrest cameras** across the Helix (HLX), IP, AmLink (AL), SmartHome (ASH) and ADC lines, from official Amcrest datasheets / product pages:
  - **Helix AI PoE** — `HLX-IP5M-B102EW-AI` (5 MP bullet), `HLX-IP5M-T103EW-AI`, `HLX-IP8M-T303EW-AI` (5 MP / 4K turrets, smart dual illumination).
  - **IP AI PoE bullets/turrets** — UltraHD turrets `IP5M-T1179EW-AI-V3`, `IP8M-T2599EW-AI-V3`; 4K AI bullets `IP8M-2779EB/EW-AI`, `IP8M-2796EB/EW-AI`, `IP8M-DB3946EW-3AI`, `IP8M-2496EB/EW-V2`, `IP8M-2454EW`; 5 MP AI bullets `IP5M-B1276EW/EB-AI`, `IP5M-B1186EB-AI-V3`; 4 MP AI bullets `IP4M-1062EW-AI` (LPR), `IP4M-1046EW-AI` (NightColor); AmLink turret `AL5M-T5171EW`.
  - **IP AI PoE PTZ / zoom** — `IP2M-863EW-AI-V3` (25× zoom), `IP4M-1063EW-AI-V2` (speed dome), `IP4M-1098EW-AI`, `IP4M-1093EW-AI` (25× zoom), `IP4M-S2112EW-AI` (5× zoom).
  - **IP AI PoE domes / panoramic / multisensor** — domes `IP8M-2493EB-V2`, `IP8M-2493EB-AI-V3`, `IP8M-2693EW-AI`, `IP8M-MT2544EW`; wedge `IP5M-W1150EW-AI`; panoramic `IP4M-PD183EW-AI`, `IP4M-PB181EW-AI`, `IP8M-FCB2996EW-AI`, `IP8M-MD180E-AI`, `IP8M-MB182E-AI` (4×2 MP multisensor), `IP8M-DLB2998EW-AI` / `IP8M-DLB2998W-AI` (4K dual-lens 180°, PoE / Wi-Fi); fisheye `IP5M-F1180EW-V2` (360°).
  - **IP AI PoE dome (white V2)** — `IP8M-2493EW-V2` (4K, IK10, IVS).
  - **IP Wi-Fi pan-tilt** — `IP2M-841W-V3` / `IP2M-841B-V3` (2 MP, auto-tracking), `IP4M-1051W` / `IP4M-1051B` (4 MP, dual-band); classic RTSP/ONVIF WiFi cams `IP3M-941S` / `IP3M-941B` (3 MP 2K), `IP2M-841S` (original 1080p gen), and bullet `IP3M-943S` (3 MP, IP67).
  - **AmLink (AL) app/cloud Wi-Fi** — `AL-P402W` (2 MP pan-tilt), `AL-L411W` (4 MP light-bulb pan-tilt), `AL-W301W` (3 MP window-sticker); these are Amcrest-LINK app/cloud only (no RTSP/ONVIF).
  - **AmLink PoE** — `AL8M-B8199EW` (4K bullet), `AL5M-B5172EW` (5 MP bullet), `AL8M-T8198EW` (4K turret); **AmLink WiFi** — `AL4M-P402W` (2×2 MP dual-lens pan-tilt, auto-tracking), `AL4M-P401W` (4 MP pan-tilt).
  - **SmartHome / ADC Wi-Fi** — `ASH41-W` / `ASH41-B`, `ASH21-W` / `ASH21-B` (pan-tilt, RTSP/ONVIF, cloud), `ASH26-W`, `ASH22-W` (outdoor bullet, cloud/app), `ADC2W` (2 MP deterrent bullet, RTSP/ONVIF, spotlight + siren).
  - IP/AmLink PoE cameras use the Amcrest = Dahua protocol (`/cam/realmonitor` RTSP, ONVIF, Blue Iris "Dahua"); SmartHome (ASH) are consumer Wi-Fi (cloud/app; ASH21 also exposes RTSP/ONVIF).

### Changed
- **Amcrest refreshes** — `IP4M-1041B`, `IP8M-2493EW-AI-V3`, `IP8M-2899EW-AI-V2` refreshed against their current datasheets (fuller streams/features, `last_verified` bumped).
- **Amcrest data-quality fixes** (from a full re-verification of the pre-existing 25 Amcrest records — all confirmed real products, no fabricated models): `AD410` corrected to hardwired-only power (it is not battery-powered); `IP8M-2493EW` display name corrected from "Bullet" to "Dome"; `ASH42-W` dropped a stray "two-way audio" feature that contradicted its mic-only audio spec.

## [2.9.0] — 2026-08-30

### Added
- **New brand: ieGeek — 26 cameras**, authored from the official ieGeek product pages (de.iegeek.com). Consumer battery / solar / cellular Wi-Fi cameras spanning:
  - **Battery + solar Wi-Fi** (pan-tilt & bullet): `ZY-C2`, `ZS-GX4S` (5MP), `ZS-GX1S`, `ZS-GX3S`, `ZY-C1` (5MP), `S5`, `S2`, `S1`, plus `S1 Pro` (3K/5MP) and `S7` (9000 mAh, continuous SD/cloud recording).
  - **Spotlight** (mains): `ZS-GQ4` (5MP), `ZS-GQ2`.
  - **4G / LTE cellular** (SIM, battery + solar): `S11`, `ZY-G1`, `ZY-G2`, `ZY-G4`.
  - **Video doorbells** (battery): `Bell J1`, `Bell J9`, `Bell J9 Plus`, `Bell J10`.
  - **Indoor pan-tilt**: `SC1 Pro` (ONVIF) and `SC1`.
  - **Solar wall-light camera**: `S4` (floodlight).
  - **Baby monitors** (dual-mode Wi-Fi + bundled parent unit): `Baby 1T`, `Baby 5`, `Baby 7`.
  These are app/cloud cameras with **no local RTSP/ONVIF** (the indoor `SC1 Pro` is the lone exception, which lists ONVIF), so most carry `protocols: []` and no integration config. Only page-stated specs are recorded — unspecified sensor/lens/dimensions/min-lux fields are omitted rather than guessed.
- **New brand: Boavision — 14 cameras**, authored from the official Boavision product pages (boavision.com). OEM/CamHi outdoor IP cameras: WiFi/4G/PoE PTZ speed domes (`YG-BWF93AR-800` 4K 8 MP, 30× zoom, 100 m IR, Sony IMX415; plus 5 MP 30× and 5× optical models), WiFi/4G **dual-lens** cameras (8 MP and 4 MP, dual fixed lenses e.g. 2.8mm + 8mm), **AOV** always-on **battery + solar** PTZ cameras (2K 3 MP; `AOV-W4G` 4G LTE; `HSD38W` 940 nm invisible IR), a 1080p pan-tilt, and a 2×18650 battery bullet. CamHi/ONVIF models carry `rtsp` + `onvif` (NVR-compatible); the app/cloud-only listings carry `protocols: []`. Boavision is a reseller so most listings lack a clean SKU — those records use the product number as the model; one listing (5G2) was skipped because it stated no resolution. Only page-stated specs are recorded.
- **New brand: JideTech — 38 cameras**, authored from official JideTech product pages + datasheets (jidetech.com). PoE ONVIF IP cameras across five lines: WiseISP **ColorHunter** full-color fixed turret/bullet/dome (`DM3624-WP`, `BC10`, `DM15`, `BL3238-8MP`, `BL2318-8MP`, `BL2B28-8MP-AI`, `BC2318-WP`, `BC2V-12MP` 12 MP, `IPC3634ZP`); **170–180° wide-angle dual-lens** panoramic (`BC7-4MP-DL`, `BC7-8MP-DL`, `DM12`); **WiFi PTZ** zoom cameras (`P1`/`P2`/`P5 Plus`/`P10`/`P22` families, 4×–36× optical, several with humanoid auto-tracking); **PoE high-speed absolute-positioning PTZ** speed domes (`P22-30X/36X-8MP`, `P22-30X-12MP`, `P10-20X-8MP`, `P2-20X-8MP`, `P23`, `P25`, `P15-30X-5MP`, up to 500 m IR); and **AI face-recognition** cameras (`A3238`, `A268`, `P12`, `P16`, `P15 Plus`). All carry `rtsp` + `onvif` (NVR-compatible); optical zoom is captured in `features` (never a lens-zoom field). Datasheet-verified; unstated fields omitted.
- **New brand: EverFocus — 16 cameras**, authored from official EverFocus datasheets (everfocus.com). 11 PoE ONVIF IP cameras — `EZN`/`EHN`/`EBN` 2 MP/5 MP bullets & domes, `EFN1980` 12 MP fisheye, `EMN2560` 5 MP mini-dome (rtsp + onvif, IP66, IK10 on the vandal domes) — and 5 `EZA`/`EBA`/`EHA` **analog** AHD/TVI/CVI/CVBS switchable-output cameras (coax, DVR-connected, no RTSP/ONVIF; `EZA1281` is dual-power 12 V DC / 24 V AC). Datasheet-verified; unstated fields omitted.
- **New brand: AvertX — 8 cameras**, from official AvertX datasheets (avertx.com): professional NDAA-compliant PoE ONVIF IP cameras — 4 MP & 4K bullets and domes (`C2212B4`, `C2214B4`, `C3212D4-S`, `HD354IR`, `HD448`, `HD458`, `HD848`) and a 12 MP `HD9112F12` 180° fisheye. `rtsp` + `onvif`, IP66/IP67, True WDR, motorized-varifocal on several. Datasheet-verified; unstated fields omitted.
- **New brand: 3xLOGIC — 31 cameras**, from official 3xLOGIC datasheets (compare.3xlogic.cloud). The **VISIX VX** professional PoE ONVIF line: 5 MP bullets (`VX-5M`/`5M20`/`5M650`/`5M622`/`5M4`, incl. `VX-5M-OB-CL` full-color and `VX-5M20-B-RIAL` license-plate), 2/5/8 MP domes (`-ID`/`-OD`/`-MD`), turrets (`-OT`, incl. `VX-5M-OT-CL` ColorLux), 6/12 MP 360° fisheye + 8 MP 180° panoramic, 20 MP `SURROUND` 4-sensor multisensor, 10 MP `DUAL` and `VX-VT-56-DUAL` (thermal + visible) dual-lens, a 30× `VX-2S-OP-30X` PTZ, a `VX-VT` VIGIL thermal, and `VX-SMBK` Small-Business 4 MP bullet/dome — plus 2 `VA-2M` **analog** AHD/TVI/CVI/CVBS coax cameras. NDAA/TAA compliant; regional `-A-C`/`-X` SKU variants merged with aliases. Datasheet-verified; unstated fields omitted.
- **New brand: PIX-LINK — 27 cameras**, from official PIX-LINK product pages (pix-link.com). Budget consumer Wi-Fi cameras: indoor pan/tilt (`RW102P`, `RW206Y`, `JXLCAM`), cube/card/mini cams (`RW101P` Snowman, `RW201T`, `RW204Y`, `FW101P`, `A9`, `A10`), an E27 bulb 360° cam (`DRW125P`), dual-lens security cams (`DRW135P`/`136P`/`137P`), dual-lens solar cams (`DRW341P`/`342P`/`343P-LWF`), and an outdoor 5× PTZ (`A6`). App/cloud (no local RTSP/ONVIF). PIX-LINK publishes specs only as page images, so specs were read from those images (visually); unstated fields omitted.
- **15 new Dahua WizSense cameras** (HFW3449T1 / HFW3849T / HDBW3449 / HDW3449 families), from official Dahua datasheets: 4 MP TiOC active-deterrence bullets `IPC-HFW3449T1-AS-PV-PRO`, `-ZAS-PV`, `-ZAS-PV-PRO`, `-ZAS-PV-PRO-ATC`, `-AS-PV-PRO-ATC` (WizColor 1/1.8″ F1.0, red/blue warning lights, AcuPick; **ATC** = anti-corrosion C5-H / NEMA 4X, the fixed ATC also -40 °C cold-rated); 4 MP & 8 MP dual-illumination motorized bullets `IPC-HFW3449T-ZS-IL`/`-ZAS-IL` and `IPC-HFW3849T-ZS-IL`/`-ZAS-IL` (4K); and Smart-Dual-Light / full-color domes & eyeball `IPC-HDBW3449E-AS-IL`/`-S-IL`/`EP-AS-NI`, `IPC-HDBW3449R-ZS-IL`/`-ZAS-IL` (motorized IK10), `IPC-HDW3449QM-S-IL`.
- **2 new ACTi cameras**, from official ACTi datasheets: `K32-P1` (4 MP deep-learning AI fixed bullet, f4.0mm/F2.0, IR 50 m, WDR 130 dB, 0.001 lux, IP68/IK10) and `Z337` (4 MP fixed bullet, f4.0mm/F1.6, Smart Dual Light — IR 50 m + white 30 m, WDR 120 dB, IP68).

### Changed
- **ACTi `Y32`** — backfilled `weight_g` (135 g) from the datasheet.

## [2.8.0] — 2026-08-29

### Added
- **New brands: Hiseeu (23) + Srihome (40) + IMILAB (1)** (#268) — budget Wi-Fi cameras, authored from the official Hiseeu / manufacturer product pages. Hiseeu spans Wi-Fi+Ethernet PT/PTZ (`WHD303`/`WHD305`/`WHD405`/`WHD405B`/`WHC905`/`WHD315`/`WHD205`), 4K bullets (`TZ-HBY08`/`TZ-HB618`/`WHD308B`), 3MP bullets/box (`TZ-HB613`/`TZ-HBF03`), dual-lens (`WS03`/`WP04`/`WTS804`/`WTDS803`), and solar/battery models (`C20`/`C90`/`C90B`/`WTD403`/`WTD504`/`WTD904`/`WTDK05`); Srihome/Sricam `SH057`; IMILAB `C21` (indoor PTZ). Frigate RTSP configs from the #268 RTSP-patterns layer (Hiseeu `/live/main` on port 80, SriHome `/1/h264major`) on the mains-powered models; solar/battery + indoor-cloud models are app/cloud cameras with no local RTSP.
- **New brand: TKH Security (Siqura) — 27 cameras** (#268), authored from the official TKH Security datasheets: 7 PTZ (PD5004W/PD5004/PD2024W/PD1024/PD910/PD980/PD900, up to 42× zoom / 400 m IR), 6 fixed domes (FD5006M/FD2024M/FD2026M/FD2024F/FD980/FD950), 2 fisheye (FE5012/FD360V2, 12 MP), 4 bullets (BL5008M/BL5006M/BL2024M/BL2026M), and 1 box (BC5004). Professional ONVIF Profile S/G/T cameras (H.265+, PoE++); each aliased "Siqura &lt;model&gt;" (the former brand name).
- **New brand: Night Owl — 11 cameras** (#268), authored from the official Night Owl product pages: battery + plug-in Wi-Fi spotlight/deterrence cameras (`CAM-BWNIP2LBU`, `CAM-WNIP2LBU`, `CAM-FWIP2-IN`, `CAM-FWIP4L`, `CAM-BW4-SLR`, `CAM-BWIP4LU-FP`, `CAM-BW4`), an indoor 3 MP pan-tilt (`CAM-FWIP3PT-IN`), a wired video doorbell (`DB-DBW2`), and PoE 12 MP/4K deterrence domes (`CAM-FTN12-DM`, `CAM-FTN12-MT-B`). Night Owl publishes marketing-level specs only, so records carry the verified fields (resolution, connectivity, power, IP, temp, audio, features) with unlisted hardware details omitted.
- **12 new Hikvision cameras** (3,636 → 3,648), authored from official Hikvision datasheets:
  - **Solar 4G** — `DS-2CFS04/4G` (4 MP bullet) and `DS-2CFSP4/4G` (4 MP pan-tilt, smart tracking) — 24/7 AOV solar cameras (8 W panel + 9000 mAh battery, 4G LTE, Smart Hybrid Light 30 m, two-way audio, no cables).
  - **PanoVu multi-sensor + PTZ** — `DS-2DP8S845IXG1` (32 MP 140° stitched 8-sensor panorama + PTZ, 500 m laser IR, 17.4 kg) and `DS-2DP7D425IXG1-LEF` (16 MP 4×4 MP 360° panorama + 4 MP 25× PTZ).
  - **Omni 6C multi-sensor speed domes** — `DS-2SK6C425MWG1` (4 MP 25×), `DS-2SK6C425MXG1` (8 MP 25×), `DS-2SK6C440MXG1` (4 MP 40×), `DS-2SK6C810MCG1` (8 MP 10×) — DarkFighter, IP67/IK10, auto-tracking.
  - **TandemVu PTZ** — `DS-2SF8C425MXS-DLW` (4 MP 25×, simultaneous panoramic + PTZ).
  - **DeepinView moto-varifocal** — `iDS-2CD7A87G2H-XZHSY` (8 MP bullet), `iDS-2CD7A47G2H-XZHSY` (4 MP bullet), `iDS-2CD5146G2/V-XZHSY` (4 MP dome) — DarkFighter, deep-learning analytics (people counting / face / ANPR on `/P`), 140–150 dB WDR, hybrid IR + white light.

### Changed
- **Backfilled `weight_g` on 227 Dahua cameras** (coverage 83 → 310) — the manufacturer-datasheet weight figures.
- **Datasheet backfill on 143 records** (from the local datasheet cache, datasheet-verified only): `video.streams[]` +112 (#177), `dimensions_mm` +86 (#178), `operating_temp_c` +71 (#166), `ik_rating` +18 (#162, set only where an IK level is printed), `weight_g` +5, `field_of_view_deg` +4 (#179) — across Axis, Dahua, HiLook, TKH Security, Uniview, and the Hikvision solar cameras.
- **Network field completion (cross-brand)** — backfilled `network.ethernet_speed_mbps` on 138 cameras (Reolink, Amcrest, FLIR, Grandstream, IDIS, Intelbras, Longse, Milesight, Mobotix, Tiandy, Vivotek, Dahua) and completed the single-port `ethernet_ports` on 134, from each camera's single RJ45 interface per its datasheet.

### Fixed
- **Resolution corrections (#186)** — Axis `Q1656` (was 8 MP / 3840×2160 → **4 MP / 2688×1512** per datasheet) and Axis `M4216-LV` (was 2688×1728 → **2304×1728** max output).

## [2.7.2] — 2026-08-28

### Fixed
- **Brand correction — 11 cameras were mislabeled Uniview but are actually HiLook (Hikvision's budget sub-brand).** The records (`IPC-B120HA`, `IPC-B129HAA-LU`, `IPC-B140HA`, `IPC-B429HAA-LU`, `IPC-B469HAD-LUF`, `IPC-B529HAA-LU`, `IPC-D129HA-LU`, `IPC-T229HA-LU`, `IPC-T229HAA-LU`, `IPC-T249HA-LU`, `IPC-T269HAD-LUF`) had fabricated specs that mixed Hikvision `ColorVu` with Uniview `Ultra265` + `/media/video1` RTSP — an impossible combination templated from Uniview boilerplate rather than read from the real datasheet. Removed the Uniview records and rebuilt them under the **HiLook** brand from the actual HiLook datasheets (H.265+ codecs, Hikvision `/Streaming/Channels/101` RTSP, datasheet-verified dimensions/weight/lens/IR/temp/network). **4 of the 11 were cross-brand duplicates** of existing HiLook records (now deduped and enriched with the fuller datasheet specs). Camera count **3,640 → 3,636** (net −4 duplicates removed).

### Changed
- **Hikvision datasheet backfill (#166 / #162)** — mined 272 official Hikvision datasheets (cached locally) to fill spec fields on records that were missing them, datasheet-verified only:
  - **`operating_temp_c`** — coverage 69 → **290** (from each datasheet's "Startup and Operating Conditions" row; e.g. `-30 to 60` outdoor, `-10 to 40/45/50` indoor).
  - **`power.consumption_w`** — coverage 67 → **283** (highest stated `max. N W`, PoE figure preferred over DC).
  - **`power.poe_class`** — added on 189 records where the datasheet literally prints the PoE class (802.3af/at/bt Class 3/4/6/8); values that were not explicitly stated were left unset (no inference).
  - **`ik_rating`** — only 1 addable (DS-2CD3047G3E-LIU = IK10); the other candidates are bullet/PTZ models whose datasheets print no IK level, so they were correctly left null.
- No streams/`release_year` backfill: the records missing `video.streams[]` are the ones we lack datasheets for, and Hikvision datasheets don't state a product release year.
- **Completed `network.ethernet_ports` on 248 Dahua cameras** — cross-checked against netbox-community/devicetype-library#4504 (265 Dahua device types, which round-trip our own data via the cctv-database.com links); those records carried `ethernet_speed_mbps` but were missing the single-port `ethernet_ports: 1` confirmed by each YAML's lone `eth0` interface.
- **LaView F1 (`laview-f1`) — verified Frigate config (#327).** Added a working `configs.frigate` block (RTSP `…:8554/Streaming/Channels/101`, go2rtc restream, ONVIF on the non-standard port 8000) confirmed on model LV-PWF1B-K / Frigate 0.17 once ONVIF is enabled in the LaView app. Reported by [@nengineer](https://github.com/nengineer).

No new cameras.

## [2.7.1] — 2026-08-27

### Changed
- **Backfilled `weight_g` on 66 Axis cameras** (coverage 4 → 70) from the NetBox device-type library (community PR [netbox-community/devicetype-library#4488](https://github.com/netbox-community/devicetype-library/pull/4488) — 72 curated AXIS device types). Weights are the manufacturer-datasheet figures cross-referenced in those YAMLs; `consumption_w` was already present for the models NetBox lists PoE wattage for (values matched).
- **Backfilled the `network` field on 82 GeoVision cameras** — `ethernet_speed_mbps` (100 for 10/100 RJ45; 1000 on the 12 MP fisheye + 20 MP multi-sensor models) + `ethernet_ports`, from each datasheet's Ethernet/RJ45 row. (The v2.7.0 GeoVision import used a record template that omitted the field.)
- **Completed `network.ethernet_ports` on 74 Hikvision cameras** — cross-checked against netbox-community/devicetype-library#4500 (74 Hikvision device types, which round-trip our own data); those records had `ethernet_speed_mbps` but were missing the single-port `ethernet_ports: 1`.
- **Backfilled the `network` field on 163 more Hikvision cameras** — `ethernet_speed_mbps` from each datasheet's Ethernet-interface row (157 × 100 for 10/100 RJ45; 6 × 1000 on high-res fisheye/multisensor models). The two DS-2SF8C PanoVu multi-sensor + PTZ units were datasheet-verified as 10/100 single-port (`ethernet_ports: 1`).
- **Added the `video.streams[]` breakdown for Hikvision DS-2CD2743G2-IZS** (#177) — main 2688×1520@30 / sub 1280×720@30 / third 1920×1080@10, codecs H.265+/H.265/H.264+/H.264/MJPEG, verified against the official datasheet. Community contribution by [@elkampu](https://github.com/elkampu) ([#326](https://github.com/ch-bas/cctv-camera-database/pull/326)).

No new cameras.

## [2.7.0] — 2026-08-27

Full GeoVision IP-camera catalog import (brand 12 → 93, +81 cameras) plus the first seeding of the `soc` (chipset) field (#284). **3,559 → 3,640 cameras (+81).**

### Added
- **GeoVision — 81 new cameras** (the brand went from 12 to **93**), authored from the official GeoVision datasheet catalog + master spec table, spanning every product line — all H.265 / WDR Pro, RTSP on port 8554 (`/CH001.sdp`), ONVIF, GeoVision Blue Iris profile:
  - **Eyeball & turret** — GEB / GEBF / GEBN / REB and EBD / EBFC (2–8 MP; AI; motorized-zoom and full-color warm-LED variants; GEBN4800 down to 0.0001 lux).
  - **Dome** — GDR / GDRN / GDRF / GVD (incl. **12 MP GVD12810**), TFD / TDR / TVD / AVD / VD (indoor & vandal, Starlight, plus the face-detection **MD8710-FD**).
  - **Bullet** — GBL / GBLN / GBLF / RBL / BLFC and TBL / ABL (2–12 MP; motorized-zoom; full-color).
  - **Fisheye** — FER / GFER / RFER / PFER / QFER (5–12 MP, 180°, people-flow + heat-map AI).
  - **Multi-sensor / panoramic** — GBLP / GEBP (dual-lens 8 MP), **TMS20811** (quad 20 MP / 360°), TMS8800, and PDR / EBDP / PBL / TBLP (180° panoramic).
  - **PTZ speed domes** — SD / QSD / GPTZ / PTZ (up to **33× optical zoom**, 200 m IR, auto-tracking).
  - **Thermal** — **TMEB5800** (bispectral 256×192 thermal + 5 MP visible, fire/temperature detection).
  - Datasheet-verified across the set: `consumption_w`, `operating_temp_c`, IK/IP, `min_lux_color`, dimensions/weight, `markets` (#166 / #162 / #178 / #161).
- **`soc` (chipset) field seeded (#284)** — first pass, from verifiable sources only:
  - **Axis (12)** — ARTPEC-7/8/9, extracted from the "System on chip" line stated in the official Axis datasheets.
  - **Wyze (5)** — Ingenic T20/T31, from thingino's per-device pages (added as a source).
  - **Hikvision (1)** — DS-2CD2185FWD-I(S) = Ambarella S3L, from a device-tree boot log in an ipcamtalk teardown.
  - SoC is never fabricated: it's only recorded where datasheet-printed or community-documented for the exact model. Coverage 17 → 35.

## [2.6.0] — 2026-08-26

A new brand (Jovision, 57 cameras), Frigate configs beyond the detect/record baseline (#299), and a large ABUS datasheet-verification pass. **3,492 → 3,559 cameras (+67); 78 brands.**

### Added
- **New brand — Jovision (57 cameras).** The JVS-* / CloudSEE line, authored from official Jovision datasheets: full-color PoE bullets & turrets (EDL / YDL / TDL / SDL / MDL / UDL / XDL / JDL), 6MP & 8MP UDL, 4K-metal (N410K / N430K-SDL), motorized-zoom (ZDL) and the **N819-LPR** ANPR camera, VDB vandal domes, Z-series PTZ, WiFi pan/tilt (incl. a solar model), specialty **face-capture / people-counting / starlight** domes, and two analog-HD (AHD/TVI/CVI/CVBS) full-color cameras. RTSP on the brand's non-standard port **8554** (`/live0.264` main, `/live1.264` sub); ONVIF/CloudSEE. Illuminator-on "0 lux" figures were omitted, not recorded as min-lux.
- **ACTi A984** — 8MP outdoor PTZ (36× zoom, 150 dB WDR, deep-learning AI 2.0); the one model on ACTi's new-products page not already covered.
- **5 Kedacom cameras** — IPC2411-HN-DIR / -PIR / -SIR (4MP), IPC2211-HN-SIR (2MP), IPC2232-AN-DIR (2MP vandal IR).
- **Dahua IPC-HFW3441T-AS-P** (bullet) + **IPC-HDBW3441R-AS-P** (dome, IK10) — 4MP 1/2.7" starlight wide-angle (2.1mm / 180° FOV) WizSense with built-in mic.
- **2 ABUS analog cameras** — TVCC32512 (tube) + TVCC52512 (dome), FlexNiteView HD.
- **`configs.frigate.onvif_port` and `two_way_audio` schema fields** (#299), populated dataset-wide: `onvif_port` on 2,715 ONVIF cameras (`80`, plus the verified non-defaults `2020` Tapo / `8000` Reolink — never guessed onto cloud-only devices), and `two_way_audio: true` on 1,376 cameras with datasheet-confirmed two-way audio over ONVIF/RTSP (so Frigate's talk button works via the go2rtc backchannel).
- **[docs/frigate-beyond-baseline.md](docs/frigate-beyond-baseline.md)** — go2rtc backchannel methods, per-brand ONVIF-port table, and PTZ autotracking rules, documented once instead of per record.

### Changed / Fixed
- **ABUS datasheet-verification pass** — 11 records re-sourced to official ABUS product sheets / RS-online datasheet PDFs and cross-checked field-by-field. Real corrections: net weight on **IPCS64611A / IPCS54611A / IPCB58511A** (gross/net mix-ups, 500 g → true net); horizontal FOV on **IPCB58511A** (102°→110°) and **IPCB78521** (35–115°→45–108°); main-stream fps on **IPCB38511B** (20→25). Full backfills of the sparse EOL records **IPCA32500** and **IPCA66500** (sensor / FOV / IR / dimensions / power). Substreams and color min-lux added across the set.
- **Dahua / Hikvision stream accuracy** — fixed wrong sub-stream resolutions on the Dahua WizMind-X + Wi-Fi records and added their real third stream; backfilled the missing 1280×720 third stream on 6 Hikvision DS-2CD30xx.

### Sources (#222)
- Resolved the ABUS entries in the automated dead-source-URL report: dropped confirmed-dead URLs where a live source remained (28 cameras) and replaced all-dead source lists with verified-live official ABUS URLs (IPCB74515B + the PPIC consumer line). Side effect: `field_of_view_deg` coverage (#179) rose to ~92%.

All values are datasheet- or brand-documentation-verified — no fabricated specs, ports, or sources.

## [2.5.0] — 2026-08-25

Uniview + ASECAM expansion (3,469 → 3,492) — 23 new cameras, plus a community config verification.

### Added
- **IPC2324LB-ADZK-H** — 4MP 1/3" motorized-varifocal (2.8-12mm) IR bullet, 120 dB WDR, Smart IR 50m, built-in mic. (The model raised in Frigate discussion #19451 — the go2rtc-restream workaround for its h264 `sps_id` quirk is noted, unconfirmed, in `configs.frigate.notes`.)
- **IPC2125LB-SF28(40)-A** — 5MP 1/3" fixed-lens (2.8/4mm) IR mini bullet, Smart IR 30m.
- **8 UHO-series PTZ / mini-PTZ cameras** (regional -EU/-LA/-AS variants consolidated into one entry each, listed in aliases):
  - **Uho-P2G-M3F4D-U** / **-M3F4DH-U** — 3MP 4G solar mini-PTZ (the DH variant adds a sub-zero heater).
  - **Uho-P1A-M5F4D-U** (5MP Wi-Fi) / **Uho-P1A-M3F4D-U** (3MP Wi-Fi 6) / **Uho-P1G-M3F4D-U** (3MP 4G).
  - **Uho-P2SG-M33F34-U** / **Uho-P2S-M33F34-U** (dual 3MP) / **Uho-P2S-M55F34-U** (dual 5MP) — dual-lens panoramic + PTZ.
  - All IR + warm-light hybrid night vision, pan/tilt with auto-tracking where the datasheet states it.
- **12 more UHO cameras** — the B2D / S3S / S3E lines:
  - **UHO-B2D** (4) — 3/5MP outdoor Wi-Fi bullets (2.8/4mm), hybrid IR + warm light, IP67.
  - **UHO-S3S** (4) — 3+3MP / 5+5MP indoor **dual-lens** pan-tilt (fixed panorama + PT detail channel), USB-C.
  - **UHO-S3E** (4) — 3/5MP indoor Pan & Tilt with auto-tracking, USB-C.
- **ASECAM 8MP PoE dome** (new brand) — a white-label 8MP fixed-lens dome on the Xiongmai (XMEye) OEM platform, sold on AliExpress / asecam.net. Reseller-sourced (no official datasheet); unpublished fields omitted, near-duplicate listings consolidated, Frigate RTSP path marked unverified. Added after a Frigate user (discussion #19451) flagged that the site had no ASECAM entry.

### Verified
- **Reolink E1 Outdoor SE PoE (#319)** — community-confirmed working on Frigate 0.17.2 (both streams, no changes). Marked `configs.frigate.verified`; thanks @roger-shrop.

### Changed
- Backfilled `network.ethernet_speed_mbps` on **IPC2A12LP-ADF40KC-4G-JP** (the 4G ColorHunter bullet also carries a 10/100 RJ45 per its datasheet).

## [2.4.1] — 2026-08-24

### Fixed
- **Frigate `detect` resolution now matches the sub-stream (#298).** `configs.frigate.detect` was a heuristic default (mostly `1280x720@5`), not the resolution Frigate runs inference on. For the **411 cameras** that carry a `video.streams` entry named `sub` with a known resolution, `detect.width`/`height` now match that sub-stream (`fps` unchanged). Only the explicit `sub` stream is used, so cameras with ambiguous `Stream N` naming are left untouched. Fixes the mismatch class first reported on the Reolink E1 Zoom (e.g. ClareVision CLR-V100/V200: `1280x720` → real sub `720x480`).

---

## [2.4.0] — 2026-08-24

Uniview HA-series + Dahua Wi-Fi / WizMind-X expansion (3,444 → 3,469).

### Added — Dahua (14)
- **Wi-Fi series (9)** — 2.4 GHz, from official Dahua datasheets: IPC-HDW1230DT-SAW (2MP turret), IPC-HFW1230DS1-SAW / -1430DS-SAW (2/4MP bullets), IPC-HFW1539DTK1-SAW-IL / -1339DTK1-SAW-IL (5/3MP Smart Dual Illumination), **F3D-PV / F5D-PV** (3/5MP active deterrence — red/blue strobe + siren + two-way), **F2C-LED / F4C-LED** (2/4MP full-colour warm-light).
- **WizMind-X large-model AI (5)** — motorized varifocal, PoE+, IP67/IK10: IPC-HDBW7442E1-Z-X (4MP), IPC-HFW71242H-Z-X + IPC-HDBW71242E1-Z-X (12MP bullet/dome), IPC-HDBW7842E1-Z4-X (8MP 4× zoom) + IPC-HDBW7842E1-Z-X (8MP).

### Added — Uniview (11)
- **11 Uniview HA-series cameras** from official datasheets:
  - MD 2.0 IR bullets: **IPC-B120HA** (2MP), **IPC-B140HA** (4MP).
  - ColorVu 3.0 / Smart Hybrid Light (IR + white, built-in mic; most with two-way audio + strobe alarm): **IPC-B129HAA-LU**, **IPC-B429HAA-LU**, **IPC-B529HAA-LU**, **IPC-D129HA-LU** (IK08 dome), **IPC-T229HA-LU**, **IPC-T229HAA-LU**, **IPC-T249HA-LU** (4MP).
  - 6MP **180° panoramic** ColorVu + Smart Hybrid Light: **IPC-B469HAD-LUF** (bullet), **IPC-T269HAD-LUF** (turret).
  - Frame rate per datasheet (2MP → 30 fps, 4MP / 6MP-180° → 20 fps).

### Changed
- **Datasheet backfills:** ACTi **A973** (add IP66); Hanwha **PNB-A9001** (power consumption, operating temp, dimensions, weight) and **PNO-A9081R** (dimensions, weight, operating temp).
- **11 existing Dahua entries backfilled** from datasheets (6 PROX/PRO + 5 Wi-Fi/WizMind-X): weight, dimensions, ethernet speed, power consumption, and — for the two thin **IPC-HFW7842H-Z(4)-X** WizMind-X entries — the missing sensor / lens / resolution / video / power blocks.

### Fixed
- **9 ACTi color min-illumination values** (`a315`, `a424`, `a78`, `z318`, `z510`, `z64`, `k71`, `k72`, `k73`) carried a placeholder `night_vision.min_lux_color` of `0.001` that disagreed with the datasheet — corrected to the real values (0.002–0.005).
- **Dahua datasheet contradictions:** IPC-HFW7842H-Z-X `night_vision.range_m` 80→60 m, FOV 106-30→105-48, microSD 256→1024 GB; IPC-HFW7842H-Z4-X microSD 512→1024 GB; IPC-HFW1230DS-SAW aperture F1.6→F2.0; IPC-HFW1539DTK1-SW-PV `min_lux_color` 0.008→0.007.

## [2.3.0] — 2026-08-23

Hikvision expansion — PTZ / PanoVu multi-sensor + compact Smart Hybrid Light + value/WiFi (3,429 → 3,444).

### Added — PTZ / multi-sensor
- **DS-2SF7C442MXG2/LM-EL** — TandemVu: fixed 6MP panoramic + 4MP **42x** DarkFighter PTZ (the 42x sibling of the DS-2SF7C425MXG2).
- **DS-2DE7A425IWG1-E**, **DS-2DE7A432IWG1-E** — 4MP **25x / 32x** DarkFighter IR AcuSense speed domes (IR 200m; single 30m speaker + audio-visual alarm).
- **DS-2DE7A432IWG-EB/SL** — 4MP 32x IR AcuSense with **100m sound + strobe** active deterrence.
- **DS-2DP8A440IXG1-LEF/624(F0)** — PanoVu **24MP 270°** 6-sensor panoramic + integrated 40x IR PTZ.
- **DS-2DP7D836IXG1-LEF/432(IR)** — PanoVu **4×8MP 360°** (four individually motorized panoramic lenses) + 8MP 36x IR PTZ.

### Added — compact Smart Hybrid Light (DS-2CD3xxx G3)
- **DS-2CD3021G3-LIUF**, **DS-2CD3021G3E-LIU** — 2MP fixed bullets.
- **DS-2CD3041G3-LIUF**, **DS-2CD3041G3-LIU** — 4MP fixed bullets.
- **DS-2CD3047G3E-LIU** — 4MP **ColorVu** (F1.0) mini bullet, 24/7 full-colour.
- **DS-2CD3121G3-LIUF** — 2MP fixed dome.
- All: Smart Hybrid Light (IR + white, 30m, 3 modes), AcuSense human/vehicle, built-in microphone, IP67, PoE 802.3af. Frame rate verified per datasheet (2MP → 30 fps, 4MP → 24 fps).

### Added — value series (DS-2CD1xxx / DS-2CV)
- **DS-2CD1021G2-IU** — value 2MP fixed bullet, IR 20m, built-in mic.
- **DS-2CD1021G2-LIU** — value 2MP fixed bullet, Smart Hybrid Light (IR 20m + white 15m), built-in mic.
- **DS-2CV1021G0-IDW1** — 2MP **WiFi** fixed bullet (2.4 GHz 802.11b/g/n + RJ45), IR 30m, microSD 128GB + Hik-Connect, IP66 (consumer line — no ONVIF).

### Changed
- Backfilled the 5 existing DS-2DE7A2xx/4xx IWG speed domes (225/232 × IWG1-E/EB-SL, 425 EB/SL) with the fields they were missing — `lens.focal_length_mm`, `lens.aperture` (F1.6), `operating_temp_c` (-30 to 65), `network` (100 Mbps) — from their official datasheets.

## [2.2.0] — 2026-08-22

A correctness release: removed four duplicate camera entries (3,433 → 3,429), a community-verified Frigate config, a README/docs accuracy pass, and a wide **audit sweep of the build/generator tooling** — including making `npm run add` produce valid records and stopping several generators from fabricating or mis-reporting data. Also surfaces substream coverage/specs.

### Added
- **Substream surfacing (#177)** — no schema change; `video.streams[]` already carries it, it was just invisible. `coverage-report.js` splits the "Video streams" lane into **"Video streams (any)"** (53%) and **"Substream data"** (24%, any non-`main` stream) so the gap is trackable on its own line. `build.js` injects two derived fields into the aggregate (flat, alongside `sensor_size_inch`/`added` — kept out of the AJV schema, which validates source not build output): `substream_count` and `substream_max_resolution` (highest-pixel non-`main` stream). Per-camera docs now render a full **Streams** table (every stream's resolution/fps/codec), not just the main resolution.

### Verified
- **Hikvision DS-2CD2143G2-I Frigate config (#311):** community-confirmed working on Frigate 0.17.x and 0.18.0-beta3 (both main + sub streams, no changes needed) — marked `configs.frigate.verified` and `last_verified` bumped. Thanks @IAmKonni.

### Removed
- **Fake "NetCamCenter" brand (2 entries):** `netcamcenter-ndm-7702-a` and `-ndm-7703-al` were Bosch FLEXIDOME multi 7000i cameras (their own aliases said so), duplicating the better-sourced `bosch/ndm-7702-a` / `bosch/ndm-7703-al`. NetCamCenter is a German retailer, not a manufacturer.
- **Two Hikvision same-model duplicates:** `ds-2cd1143g2-liuf-n` and `ds-2cd2h43g2-izs-uk` — sparse entries citing generic hikvision.com homepages whose conflicting specs are wrong per the official datasheet (LIUF-N: microSD 256→512 GB, FOV 107→98°/78°; IZS-UK: IR 60→40 m, microSD 256→512 GB, FOV 106-32→95.8-29.2°). The datasheet-accurate base entries are kept; the one real signal from IZS-UK (UK market) was merged into the base.

### Docs
- **README accuracy pass:** fixed the broken "Querying the data" example (`connectivity` → `power_source` for PoE), corrected the `connectivity` field example (PoE lives in `power_source`), unified three disagreeing RTSP counts to the actual `rtsp-patterns.json` totals (172 brands / 118 verified / 54 unverified / 349 templates), dropped the hand-maintained (badly stale) Market coverage table in favor of a query snippet, replaced the all-checked Roadmap with the real open work (#164/#165 re-sourcing, #169 resolution backfill, Frigate verification, `community_notes`), documented the hosted JSON API, and added a CI status badge plus Releases/citation sections.
- **`build.js` now auto-maintains** the "search N cameras" showcase caption and the RTSP-layer counts, so they can't drift from the dataset again (joining the brand/stat counts it already syncs).
- **Corrected a miscount in the historical [1.55.0] entry:** that release actually added +159 cameras (2,617 → 2,776), not +147 → 2,764 — Uniarch gained 37 files, not 25 (12 motorized-varifocal/PTZ + UHO models were never itemized). Verified against the `v1.54.3`/`v1.55.0`/`v1.56.0` tags; the count chain now reconciles end-to-end.

### Fixed — tooling & generators (audit sweep)
Data-affecting:
- **Sensor sort for worded 1" formats:** `sensorSizeInch` (build.js + the site parser) now accepts `1-inch` / `1 in.` / `1 inch`, so Bosch's 1" flagships (MIC 7504 ×3, NDP-7804) sort by true sensor size instead of collapsing to null/last.
- **README "By the numbers" MP bins** now match their labels: `4K / 8MP+`, `4–7MP` (was mislabeled "4–5MP" but counted <8MP), `Under 4MP` (was "1080p–2MP" but counted <4MP, and dropped the 0-MP hub). The three bins now partition the whole catalogue.
- **Doc pages:** guarded `night_vision.type` so 45 ACTi pages no longer render `| Night vision | undefined |`; `gen-docs` now **prunes** pages for deleted/renamed cameras (removed 22 ghost `.md`, incl. the deleted `ds-2cd2h43g2-izs-uk`, that were still served via Pages).
- **`npm run add` wizard** was writing invalid/fabricated data — now it validates against the schema before writing (like `add-note`), records PoE correctly (`power_source`, not the wrong `connectivity` enum), stops fabricating `range_m: 20` / `megapixels: 2` / `NaNMP` / an Enter-selected form factor, drops the schema-rejected `msrp_usd`, and adds `floodlight`/`doorbell`.

Robustness (no data change):
- **check-sources** now flags datasheets that 301 to the vendor homepage (the exact rot the weekly cron exists to catch), surfaces the real `err.cause`, and exits non-zero when a filter matches nothing.
- **archive-sources** no longer counts a Wayback `429` as a successful capture (so it revisits), and a typo'd `--brand` can't throw an unhandled rejection in the never-fail-CI job.
- **gen-netbox** no longer fabricates a DC power port from a PoE nominal voltage (gated on `power_source: dc`), and the 60/90 W 802.3bt detector is word-anchored so a `360 Wh` battery spec can't match.
- **strix-fetch** snapshot-key separator is now the `\u0000` escape instead of a raw NUL byte (an editor/formatter stripping the control char would have silently invalidated ~17k keys).
- **build.js** guards the pre-validation `id` sort so a contributor file missing `id` gets Ajv's friendly error, not a bare `TypeError`.
- **build.js** #169 megapixels-vs-pixels warning no longer false-flags the 13 multi-imager cameras with `lens.count > 1` (multi-directional PTZ/domes typed `ptz`/`dome`, e.g. Hanwha PNM-9322VQP) whose stated megapixels is the combined multi-sensor total; the skip now keys on `lens.count > 1`, not just the `panoramic`/`dual-lens` type.
- **check-staleness** rejects a garbage `STALE_MONTHS` (was silently reporting 0 stale) and computes the month cutoff without the ±3-day month-end drift.
- **lint-data / coverage-report** anchor to the repo root, not the cwd; **package-release** gives a clear error when the `zip` binary is missing; **build-qa-validator** cleans up its temp file even on esbuild failure; **add-note**'s flag parser no longer swallows the following flag as a value.

---

## [2.1.0] — 2026-08-22

Adds the **`community_notes`** layer — per-camera observed behaviors/quirks that aren't in the datasheet — plus a build-time `sensor_size_inch` field for the site's sort-by-sensor, and a community data fix.

### Added
- **`community_notes` schema block** — an optional array of user-reported behaviors/quirks (RTSP/ONVIF oddities, firmware regressions, integration gotchas). Explicitly **not specs** and **not project-verified**: each note carries a `source` (URL or the literal `empirical`) + `reported_by` + `date`, rendered under an "unverified" heading. The datasheet-only rule for specs is unchanged.
  - Tooling: `npm run add-note` CLI (revalidates before writing), a `camera-quirk.yml` issue template (label `community-note`), lint checks (reject empty arrays / datasheet-domain sources; warn on spec-correction-looking text and implausible dates), a `community_notes_count` CSV column, per-camera docs section, and a coverage summary line. Seeded with 4 sourced notes.
- **`sensor_size_inch`** — a numeric sensor size derived at build time from the `sensor` string (`1/2.8"` → 0.3571), injected into `data/cameras.json` so the site can sort by sensor size without runtime parsing. ~2,776 cameras get it.

### Fixed
- **Amcrest AD410 doorbell is NVR-compatible (#307):** `storage.nvr_compatible` corrected false → true (Dahua-protocol doorbell; owner-confirmed on an Amcrest NVR).

---

## [2.0.1] — 2026-08-22

Adds a `network.ethernet_speed_mbps` schema field and backfills it for 280 PoE cameras across five brands (with a companion NetBox devicetype-library export), plus a batch of community-reported camera/config fixes and deeper Frigate/go2rtc integration notes.

### Added
- **Release archive** — GitHub Releases now include `cameras.zip`, bundling `cameras.json`, `cameras.csv`, and machine-readable `release-metadata.json` with release/commit provenance, camera count, byte sizes, and SHA-256 checksums. The standalone JSON and CSV assets remain available for compatibility.
- **`network` schema block** — optional `network.ethernet_speed_mbps` (RJ45 link speed: 10 / 100 / 1000 / 2500 / 10000) and `network.ethernet_ports`, read from the datasheet's Ethernet / Network Interface row. The field is optional; no existing record is affected.
- **Ethernet link speed for 46 Hikvision PoE cameras** — backfilled from the official datasheets (44 × 100 Mbps `10M/100M self-adaptive`, 2 × Gigabit on the iDS-2CD7A DeepinView pair). No values estimated. Two records (DS-2CD1027G2H-LIU, DS-2CD3086G2-IS) also had their `sources` upgraded from JS product pages to the official `assets.hikvision.com` datasheet PDFs.
- **Ethernet link speed for 30 Dahua PoE cameras** — backfilled from the official datasheets' `Network Port RJ-45` row (26 × 100 Mbps, 4 × Gigabit on the WizSense-3 PRO models). `IPC-HDW1439V-IL-K` was deliberately left unfilled — its exact `-IL-K` datasheet isn't publicly published, and the family value wasn't read from that model's own sheet.
- **Ethernet link speed for 86 Uniview PoE cameras** — backfilled from each model's official spec sheet (`RJ45 … Base-TX` row; 83 × 100 Mbps, 3 × Gigabit on the Pro PTZ / high-end models). Two `-WP-L2` Owlview variants were left unfilled — their published datasheets omit the network-interface row.
- **Ethernet link speed for 73 Axis PoE cameras** — backfilled from each official datasheet's `RJ45 …BASE-T` connector row (60 × 100 Mbps, 13 × Gigabit). Four were left unfilled: `AXIS F4105-LRE` (a modular sensor unit with no network port of its own) and three discontinued models (`P3265-LVE`, `P3344`, `Q2101-E`) whose datasheets aren't currently obtainable.
- **Ethernet link speed for all 45 Hanwha PoE cameras** — backfilled from each model's official datasheet `Ethernet RJ-45 (…BASE-T)` row (32 × 100 Mbps, 13 × Gigabit on the Wisenet P / multi-sensor models). Complete coverage — no Hanwha PoE camera left unfilled.
- **`scripts/gen-netbox.js`** — exports cameras that have a known link speed to [netbox-community/devicetype-library](https://github.com/netbox-community/devicetype-library) YAML device types. Skips any camera missing `ethernet_speed_mbps`, so the NetBox interface `type` is never guessed, and only annotates PoE (`poe_mode`/`poe_type`) when the datasheet states the 802.3 standard. Emits the `---` document-start marker and maps dataset brand names to the library's manufacturer/directory convention (e.g. `Axis` → `AXIS`); run the output through the library's `yamlfmt` pre-commit hook before submitting. Upstream PRs: netbox-community/devicetype-library #4485–#4489.
- **Hanwha QNP-6250R (#293):** community-submitted 2MP 25x IR PTZ (Wisenet Q). Full spec from the official datasheet — 1/2.8" CMOS, 4.44–111 mm 25x zoom, 100 m Wise IR, 120 dB WDR, auto-tracking, PoE+ Class 4, IP66/IK10, 256 GB microSD — including `network.ethernet_speed_mbps`.
- **Tapo TCB72:** 2K QHD (4MP) pan/tilt AI Wi-Fi camera (retail SKU) — 1/3" starlight CMOS, 4 mm F2.0, 850 nm IR 12 m, 12x digital zoom, two-way audio + 99 dB siren, RTSP+ONVIF, DC 9 V, indoor. Specs from the official TP-Link product page.

### Changed
- **PoE standard added to `power.method` for 22 Dahua cameras** — where the datasheet's Power Supply row states it (e.g. `12VDC/PoE` → `12VDC/PoE (802.3af)`, `12VDC/PoE+` → `12VDC/PoE+ (802.3at)`). Datasheet-grounded; enables a correct NetBox `poe_type`.
- **go2rtc `tapo://` note on 36 Tapo cameras (#297):** documents TP-Link's proprietary go2rtc protocol as a more-stable alternative to RTSP on the mains/USB models with local streaming — including the firmware-dependent password form (Tapo cloud account password, or `admin` + UPPERCASE SHA-256 of the camera password), the audio-disable workaround for non-monotonic-timestamp errors, and a Chrome live-view aspect-ratio quirk. Battery/hub/app-only models skipped.
- **Tapo ONVIF PTZ + go2rtc two-way audio documented** — on the 20 pan/tilt models, Tapo exposes ONVIF PTZ on **port 2020** (wire Frigate's `onvif` block there for manual pan/tilt); on the 34 mic+speaker models, the go2rtc `tapo://` backchannel enables Frigate's live-view talk button.

### Fixed
- **Reolink RLC-1212A form factor (#294):** was mislabeled a dome throughout (id/model/type/feature); it's a bullet (Φ67 × 187 mm barrel). Corrected and the `-dome` slug dropped → `reolink-rlc-1212a` (old URL 301-redirected in the web repo).
- **Axis multi-sensor Frigate configs (#296):** the 5 panoramic multi-sensor models (P3727-PLE, P3737-PLE, P3818-PVE, Q3819-PVE, Q6100-E) lacked `?camera=` on `/axis-media/media.amp`, so Frigate only saw the first channel. Templates now pin `?camera=1` with per-sensor notes.
- **Reolink E1 Zoom detect resolution:** `configs.frigate.detect` was the 1280×720 default but the camera's sub-stream (`/Preview_01_sub`) is locked at 640×480 — corrected to match so Frigate isn't resizing every frame.
- **SV3C C25 / C12 RTSP paths (#12, #300):** owner-reported the shipped `/stream0`+`/stream1` don't work — corrected to `/11` (main) + `/12` (sub), and documented that go2rtc needs the `ffmpeg:` prefix (its native RTSP client hangs → spinning live view).
- **SV3C C12 is RTSP-only (#12):** removed the incorrect `onvif` protocol (Home Assistant integration switched to generic); confirmed by the owner and the product listing. C25 keeps ONVIF.
- **Amcrest AD410 go2rtc backchannel (#301):** documented `#backchannel=0` (two-way off / normal button+chime — the recommended default) vs `#backchannel=1` (two-way audio on, needs extra setup).

### Verified
- **Tapo C545D (#289):** Frigate config confirmed working; documented the community-reported per-lens RTSP mapping (wide lens `/stream1` + `/stream2`, telephoto lens `/stream6` + `/stream7`).
- **Tapo C510W (#303):** Frigate config confirmed working (both streams, Frigate 0.18.0-344efb6).
- **Amcrest AD410 doorbell (#302):** Frigate config confirmed working (main stream, Frigate 0.17).

---

## [2.0.0] — 2026-08-21

Major milestone: a full redesign of the companion website ([cctv-database.com](https://cctv-database.com)), a new Dahua PTZ, three community-verified Frigate configs, and a Reolink RTSP-path correction. No dataset schema changes.

### Website (cctv-database.com)
- **Complete redesign** of the main pages — camera detail, homepage, recently-added, Frigate configs, and the RTSP reference — plus a **new Brands directory** (`/brands`). Consistent dark, theme-aware (light/dark) UI throughout.
- Camera pages gain an at-a-glance **spec strip**, an **icon feature grid**, typed **source cards**, and honest **generated-vs-verified** / cloud-required labeling.
- A community **"Did this config work?"** verification flow — Generated → Community-tested → Verified status with a ✓ badge and a two-click report — turns page visits into config verifications.
- List pages get **KPI cards, quick filters, and sortable/searchable tables**; `/blog` now aliases `/articles`.

### Added
- **Dahua SD22404DB-GNY (#281):** new 4MP Starlight WizSense PTZ — 4× optical zoom (2.8–12 mm, F1.6–3.0), 2560×1440 @ 30 fps H.265/H.264, no-IR starlight (0.005 lux colour / 0.0005 B/W), SMD 3.0 + IVS + face detection, IP66 · IK10, PoE (802.3af). Specs sourced from the official datasheet; the `/cam/realmonitor` Frigate config was reported working on Frigate 0.17 by @Geoff-S.

### Fixed
- **Reolink RTSP paths (#280):** switched every non-verified Reolink `configs.frigate` template from the legacy `/h264Preview_01_main` (+ `_sub`) to the official `/Preview_01_main` (+ `_sub`) path documented in `strix/verified/reolink.json` (Reolink RTSP KB) — **83 cameras**. The `h264Preview` path forces an in-camera H.264 re-encode and delivers noticeably lower quality on current firmware; `Preview` serves the stream at the camera's configured codec. Matching Blue Iris notes updated; `video-doorbell-poe` (community-verified on the legacy path) left unchanged.

### Verified
- **Reolink Lumus (#280):** marked `configs.frigate.verified` — confirmed working by @Uthrom on Frigate 0.18-beta3.
- **Tapo C216 (#282):** config verified — @michaelhrunyon on Frigate 0.17.2 and 0.18-beta3 (both streams, no changes needed).
- **Reolink RLC-510WA (#283):** config verified — @Eysenor on Frigate 0.17 (confirmed on the prior `/h264Preview_01` path; now shipped on the official `/Preview_01` path per #280).

---

## [1.66.0] — 2026-08-19

### Added
- **Annke** — series-completeness pass: added **76 network/PoE IP cameras** missing from the catalog, bringing Annke from 64 → 140. Compiled the full current Annke catalog from the official product pages, deduped against existing records. Coverage spans the current lineup: NightChroma full-color & smart-hybrid-light bullets/turrets/domes, dual-lens & 180° panoramic, fisheye and 4-directional multisensor, PTZ / speed domes, ANPR/LPR, plus specialty models (thermal/optical bi-spectrum, solar/4G, underwater, fire/thermal detection). TVI/analog duplicates, NVR/DVRs, kits and accessories were excluded.

### Fixed
- **Annke datasheet enrichment** — cross-checked records against 22 datasheet PDFs (linked on the official Annke product pages). Filled sensor, field-of-view, dimensions, weight, operating temperature, lens/aperture, min-lux, IR range, codecs and fps on spec-light records, and corrected real product-page errors (e.g. I51DL FOV 71.5→99°, min-lux 0.028→0.01; I51EM/I51EH turret dimensions + weight). Applied through a sanity gate that rejects packaging-vs-body dimensions and gross-vs-net weight mis-reads.

---

## [1.65.1] — 2026-08-19

Data-quality pass across several open issues (no new brands).

### Changed / Fixed
- **Dahua WizSense-2 streams (#205):** backfilled `video.streams[]` (main + sub, plus a datasheet-verified third only where the datasheet lists one — e.g. the PROX's `352×288@1` CIF and the HDBW2449F-AS-E2-IL's `1920×1080@30`) for 39 fixed cameras that had none. Corrected `max_fps` 30 → 20 on 3 records whose full-resolution main stream is actually 20 fps.
- **Avigilon/Pelco SKU corrections (#251):** fixed `avigilon-h6a-dc1-ir-2mp` lens 3-9mm → 2.8-12mm; retargeted `avigilon-h5a-do` to the real 5MP dome `5.0C-H5A-DO2` (9-22mm, non-IR).
- **Avigilon H5A line enrichment:** backfilled all 9 H5A records from the H5A line / multisensor / dual-head datasheets — monochrome `min_lux`, lens apertures (F1.3 / F1.6 / F1.5 / F1.93), codecs, max fps, IK10, operating temperature, dimensions/weight, and WDR (up to 120 dB). Fixed two sensor/lens bugs (5MP single-sensor `1/2.8"` → `1/1.8"`; DH2 lens `3.3-5.7mm` → `3.35-7.0mm`).
- **`field_of_view_deg` saturation (#179):** backfilled 110 Dahua cameras (fixed/varifocal + PTZ) from datasheets — dataset-wide FOV coverage **89.9% → 93.2%**.
- **Color min-lux (#161):** recovered color-mode minimum illumination on 26 cameras where the datasheet figure had been missed — 6 hybrid/full-color Dahua (wrapped color line) plus 20 Hikvision-family ColorVu (Hikvision, Annke, HiLook). Color figure only — never the B/W value or the "0 lux with IR/white light" sentinel.

- **`ik_rating` quick-win (#162):** promoted the explicit `IK10` rating from `features[]` into the structured `ik_rating` field for 15 ABUS vandal cameras. Rejected a Speco fisheye whose "IK10" referred to the included junction box, not the camera.

### Removed
- `avigilon-h6a-bo1-ir-5mp`, `avigilon-h6a-do1-ir-5mp`, `pelco-sarix-enhanced-4-ibv532-1er` — nonexistent SKUs (no 5MP H6A bullet/dome; `IBV532-1ER` is not a real Pelco model).

---

## [1.65.0] — 2026-08-19

### Added
- **Verkada**: 17 new cloud-managed cameras across four form factors, sourced from Verkada spec pages + official datasheet PDFs, expanding the existing Verkada brand:
  - **Dome (10):** CD22 / CD32 / CD43 / CD53 / CD63 (indoor) plus their weatherproof `-E` outdoor variants
  - **Fisheye (1):** CF83-E — 12MP 180° hemispheric
  - **Mini (4):** CM22, CM41-E, CM42, CM42-S (split-body / remote-head)
  - **PTZ (2):** CP52-E (5MP, 28× optical) and CP63-E (4K, 32× optical)
- Full specs per model: resolution, sensor, lens, field of view, IR range, color min-lux, IP/IK ratings, operating temperature, dimensions, weight, PoE class + consumption, onboard microSD storage, codecs, audio, PTZ pan/tilt + zoom.
- Cloud-managed (Verkada Command): `storage.cloud: true`, `nvr_compatible: false`. RTSP is supported (RTSP 1.0) but Command-gated per-camera with device-specific URLs, so `strix/verified/verkada.json` is recorded honestly as `unverified`. No ONVIF.

---

## [1.64.0] — 2026-08-17

### Added
- **i-PRO**: 340 new network camera models extracted from the official i-PRO documentation database (https://i-pro.com/products_and_solutions/en/surveillance/documentation-database), bringing the i-PRO total from 14 → 354 entries. Coverage includes:
  - WV-S85xxx multi-sensor panoramic domes (2–4 sensor, 4K)
  - WV-X86xxx multi-directional + PTZ combo cameras
  - WV-X67xxx ruggedized PTZ speed domes (4K 30× optical zoom)
  - WV-S/X/U 2xxx/15xxx/22xxx/25xxx fixed dome and bullet cameras
  - WV-S1xxx/32xxx/33xxx/34xxx compact and outdoor dome series
- All entries include: resolution, sensor, lens, night vision, IP/IK ratings, codec list, RTSP stream configs, power specs, and audio info sourced directly from i-PRO product pages.
- **Digital Watchdog**: 70 new MEGApix IP camera models added as a new brand (`cameras/digital-watchdog/`), sourced from digital-watchdog.com product pages. Coverage includes:
  - MB/MV/MT/MPB/MPV series — 5MP–8MP bullet, turret, and dome cameras
  - MF/MPF series — 5MP turret cameras (2.8mm, 4mm, 4–8mm focal lengths)
  - VSTB/VSBD/VSDG series — 4MP vandal-proof turret/dome/fisheye
  - XSBA/XSBC/XSBE/XSBF/XSBJ/XSWA/XSTD series — StarLight bullet and turret cameras
  - XFFA/XDBJ series — fisheye and hemispheric panoramic cameras
  - XPZA/MPTZ series — PTZ cameras (3MP–20× optical zoom)
  - XMDF/XMDS/PDS/PVX series — panoramic multi-sensor and license plate recognition
  - All MEGApix cameras use Dahua-compatible firmware; RTSP path `/cam/realmonitor?channel=1&subtype=0`
  - Includes `strix/verified/digital-watchdog.json` for RTSP pattern registry
  - Physical specs (dimensions, weight, operating temperature, power draw, release year) backfilled from official DW datasheet PDFs, linked as a second source on 69/70 models

---

## [1.63.0] — 2026-08-14

### Added — RTSP patterns expanded to 170 brands (waves 2–5)

Adds 48 more brand entries to `data/rtsp-patterns.json` and `strix/verified/`, bringing the layer to **170 brands / 116 verified / 54 honest-unverified / 344 stream templates**.

**Wave 2 — PR #263 (20 brands):**
- ✅ **Luma** `/Streaming/channels/1` (Hikvision OEM, SnapAV) · **ClareVision** `/0`, `/1`, `/2` (Hikvision OEM — differs from standard paths) · **HiLook** `/Streaming/Channels/<N>01` (Hikvision sub-brand) · **Milesight** `/main`, `/sub`, `/third` · **Camius** `/rtsp/streaming?channel=<N>&subtype=0` @port 80 · **Grandstream** `/0` (main), `/4` (sub) · **Wisenet** `/profile2/media.smp` (Hanwha consumer brand) · **Loryta** `/cam/realmonitor` (Dahua OEM via EmpireTech) · **ieGeek** `/11`, `/12`
- ⬜ Tiandy, Resideo (cloud-only), Kasa (no RTSP per TP-Link FAQ), Galayou (no static path), Provision-ISR (path in UI screenshot only), EBITCAM (cloud-only), IPC360 (P2P), Ctronics, Merkury (Tuya/app-only), ZXTech (path undisclosed)

**Wave 3 (in `release/next` — PR #266, 10 brands):**
- ✅ **TVT Digital** `/profile1`, `/profile2`, `/profile3` · **LTS Security** `/Streaming/Channels/101` (Hikvision OEM) · **Synology** `/1`, `/2` · **IDIS** `/trackID=1`, `/trackID=2` · **Wansview** `/live/ch0`, `/live/ch1` · **Kedacom** `/id=0`, `/id=1` · **Lupus Electronics** `/cam/realmonitor` (Dahua-style) · **Sunell** `/snl/live/1/1`, `/snl/live/1/2`
- ⬜ ZKTeco (no official path in public docs), March Networks (path not disclosed)

**Wave 4 (in `release/next` — PR #266, 10 brands):**
- ✅ **Holowits** `/LiveMedia/ch1/Media1` (Huawei brand) · **Surveon** `/stream1`, `/stream2` · **Brickcom** `/channel1`, `/channel2` · **Motorola Solutions** `/defaultPrimary?streamType=u` (Avigilon Alta)
- ⬜ Aqara (app-generated URL), Netatmo (cloud-only/HLS), Safire (dual OEM lineage, no single path), CoStar Technologies (holding company), Qubo (app-only)

**Wave 5 (in `release/next` — PR #266, 10 brands):**
- ✅ **Messoa** `/stream1`, `/stream2`, `/stream3` · **Genie CCTV** `/profile1`, `/profile2` · **Nuvico** `/profile1`, `/profile2` · **Vitek** `/profile1`, `/profile2`
- ⬜ CNB Technology (site inaccessible), Yale (ONVIF-only/cloud-only), Toucan (cloud-only), Safevant (site unreachable), Bosch Smart Home (cloud-only, distinct from Bosch Security), LG Business Solutions (path not documented)

---

## [1.62.0] — 2026-08-14

### Added — CC0 RTSP URL reference layer (`data/rtsp-patterns.json`)

- **`data/rtsp-patterns.json`** — a new CC0 brand-level RTSP reference layer covering **122 brands / 91 verified / 31 unverified / 290 stream templates**. Each template is independently confirmed against the manufacturer's own documentation (manual, API, or knowledge base), with `source` (the official doc) and `strix_lead` (StrixCamDB discovery credit) per entry. `status: "unverified"` with empty `templates` is an honest, intentional result — brands that publish no official RTSP path are recorded as such rather than guessing.

- **122 per-brand source files** under `strix/verified/<brand_id>.json` — the authoritative input; `data/rtsp-patterns.json` is generated from these by `scripts/build-rtsp-patterns.js`.

- **Methodology:** StrixCamDB is used only as a lead source. Every path here was re-verified against the manufacturer's own docs, so the layer is independently sourced and CC0-clean. Notable verification findings:
  - Canon: all StrixCamDB leads were wrong; real path is `/rtpstream/config1=r`
  - ABUS: all 26 leads were Hikvision cross-contamination; real path is `/h264`/`/mpeg4`
  - Reolink: leads carried a codec prefix (`/h264Preview_01_main`) not in official docs; real path is `/Preview_01_main`
  - TRENDnet/Dericam: real paths were in none of the leads (all cross-contamination)
  - Port anomalies caught: Foscam port 88, GeoVision port 8554, Speco port 9008, Eversecu/VStarcam/Zmodo port 10554, Hiseeu port 80

- Regenerate after editing `strix/verified/`: `RTSP_PATTERNS_DATE=<date> node scripts/build-rtsp-patterns.js`

## [1.61.0] — 2026-08-13

### Added — 2 new brands + 26 cameras (four-brand batch)

- **D-Link (new brand, +8).** Seeded the brand across both lines from official D-Link datasheets/spec pages. Vigilance PoE: `DCS-4718E` (8MP/4K motorized-varifocal bullet), `DCS-4714E` (4MP bullet), `DCS-4614EK` (4MP IK10 vandal dome), `DCS-4605EV` (5MP IK10 vandal dome), `DCS-4612EK` (2MP IK10 vandal dome), `DCS-4622` (1080p fisheye). mydlink Wi-Fi: `DCS-8635LH` (2K pan/zoom outdoor), `DCS-8526LH` (2K pan/tilt indoor). Verified RTSP pattern `/live1.sdp` (main) + `/live2.sdp` (sub) for the Vigilance line; ONVIF for the consumer models (no officially documented RTSP path).
- **Grandstream (new brand, +4).** Current GSC36xx line from official Grandstream datasheets/manuals: `GSC3610` (2MP dome), `GSC3615` (2MP bullet), `GSC3620` (2MP varifocal auto-focus dome), `GSC3625` (2MP varifocal box). Verified RTSP pattern `/0` (main) + `/4` (sub). (The legacy GXV36xx line is EOL — product pages 404 — so it was intentionally not seeded.)
- **Hikvision ColorVu 3.0 Smart Hybrid Light — G3/G3T generation (+6).** The current shipping flagship line (supersedes G2/G2H): `DS-2CD2047G3-LI2UY` (4MP bullet), `DS-2CD2087G3-LI2UY` (8MP bullet), `DS-2CD2347G3-LI2UY` (4MP F1.0 turret), `DS-2CD2687G3T-LIZSY` (8MP motorized-varifocal bullet), `DS-2CD2647G3T-LIZSY` (4MP 1/1.8" motorized-varifocal bullet), and `iDS-2CD7A47G2-XZHSY` (4MP DarkfighterS DeepinView, 150 dB WDR). All from dated `assets.hikvision.com` datasheet PDFs, with `min_lux_color` (ColorVu 3.0 color-at-night) filled throughout.
- **Vivotek (+8).** Fills form-factor gaps: `IP9191-HP` (4K box), `FE9382-EHV-V2` (6MP fisheye), `SD9366-EHL` (2MP 30× PTZ), `MS9321-EHV-V2` (multi-sensor panoramic), plus `IB9391-EHT` (4K bullet), `FD9391-EHTV` (4K dome), `IB9383-HTV` (5MP bullet), `IB9389-EHTV-V3` (5MP bullet). All from official Vivotek datasheets/spec pages.

### Changed
- **Hikvision `DS-2CD2147G3-LIS2UY` and `DS-2CD2187G3-LIS2UY` re-verified against the official G3 datasheets** — corrected datasheet-contradicted dimensions/weight, added missing lanes (FOV, min_lux_color, power/PoE class, sensor, video streams), and removed a `min_lux = 0` sentinel (#180).

Dataset total: **2,930 cameras / 76 brands.**

## [1.60.0] — 2026-08-13

### Added
- **+11 i-PRO cameras (2,893 → 2,904).** Expanded the i-PRO (Panasonic Security) brand from 3 → 14 with a representative set across all product lines, sourced from official i-PRO datasheets: **X-series** flagship AI (WV-X86531-Z2 multi-sensor + 21× PTZ, WV-X22300-V3L, WV-X2571LN), **S-series** (WV-S15700-V2LN 4K bullet, WV-S25700-V2L / WV-S25500-V3L / WV-S22500-V3L domes, WV-S8574L 4-sensor 360°, WV-S6532LN 22× PTZ, WV-S1536LN bullet), and **U-series** value (WV-U2532LA). Lane fill on the 11 is near-complete — min_lux_color, ik_rating, field_of_view_deg, dimensions_mm, weight_g and video.streams **11/11**, SoC 6/11, release_year 9/11 — verified data only, undocumented fields left blank. i-PRO RTSP is `/Src/MediaInput/stream_1`; ONVIF Profile S/T/G/M.

## [1.59.0] — 2026-08-13

### Added
- **+9 Amcrest cameras (2,884 → 2,893).** Current Amcrest models sourced from official datasheets, filling the open backfill lanes as they were built (#161/#162/#177/#178/#179/#166/#170): **IP8M-2597E** (4K@30fps bullet), **IP8M-VB2896EW-AI** + **IP8M-VT2779EW** (4K 5× optical-zoom varifocal bullet/turret), **IP8M-FCT2999EW-AI** (dual-lens 4K panoramic, full-color 0.0005 lx), **IP8M-2899EW-AI-V2** (4K 25× PTZ, auto-tracking), **IP8M-2493EW-AI-V3** + **IP5M-D1188EW-AI-V3** (4K/5MP AI vandal domes, IK10), **IP4M-1041B** (indoor pan/tilt), **IP4M-1055E** (4MP PoE dome). Per record, every field the datasheet documented is populated (FOV, dimensions, weight, streams, sensor, operating temp, Frigate/HA/Blue Iris configs 9/9; min_lux_color 7/9) — verified data only, undocumented fields left blank rather than guessed.

### Fixed
- **`IP4M-1041W` mis-description.** The existing record was typed `box` and carried copy-pasted "outdoor bullet / IP67 / 30m IR" features that contradicted its own indoor fields — it's actually the white variant of the indoor pan/tilt IP4M-1041. Corrected from the official shared W/B datasheet (type → `ptz`, real features, `ptz.autotracking`) and enriched to parity with IP4M-1041B (lens, sensor, streams, dimensions, weight, min_lux_color).

## [1.58.6] — 2026-08-12

### Backfilled
- **Vivotek + Kedacom + Speco + Pelco `min_lux_color` (#161).** Filled **128** color min-illumination values, extracted as the published **Color** figure only — never the `(B/W)`/mono value or a "0 lux with IR / white-LED on" figure.
  - **Vivotek (+11 → 11/11, 100%):** the `Minimum Illumination … (Color)` value from official Vivotek datasheet PDFs (CC/FD/FE/IB/MS/SD lines) — the standard 30 IRE color figure (e.g. FD9167-HT-V2 `0.035 lux @ F1.4`, not the 50 IRE 0.080).
  - **Kedacom (+55 → 58/58, 100%):** the `Min. Illumination Color:` value (@ AGC ON) from official kedacom.com product-page specs (IPC2xxx / IPC4xx / LC2xxx lines; figures 0.0002–0.05 lux).
  - **Speco (+53 → 58/61, 95%):** the `<X> Lux @F<n>` color sensitivity (the non-IR figure) from official specotech.com spec-sheet PDFs (O-series; figures 0.002–0.05 lux). 3 white-LED-only units (doorbell / LPR) and one with no official spec sheet skipped — no `@F` color figure published.
  - **Pelco (+9 → 9/10, 90%):** the color `Minimum Illumination` value from Pelco Sarix/Spectra/Optera spec sheets (figures 0.0169–0.3 lux). One entry (`IBV532-1ER`) skipped as a likely model-ID error — no such Pelco SKU exists (IBV is the Sarix Value prefix, not Enhanced).
- Dataset-wide `min_lux_color` coverage **55% → 59%** (1,578 → **1,706 / 2,884**).

## [1.58.5] — 2026-08-11

### Backfilled
- **Bosch + Axis + Hanwha + Avigilon `min_lux_color` (#161).** Filled **225** color min-illumination values from official datasheets, extracted as the published **Color** figure only — never the Monochrome/B&W value or a "0 Lux with IR / IR LED on" figure.
  - **Bosch (+101 → 133/153, 87%):** color `Sensitivity` at 30 IRE / SensUp-off from Bosch datasheet PDFs (MIC, FLEXIDOME, DINION, NDE/NDI/NDM/NDP/NDS/NDV lines). Thermal (NBT/NHT), radar, and Aviotec fire-detection units skipped (no color-lux figure); several optical PTZs carry a valid color sensitivity even where `night_vision.type` is `none`.
  - **Axis (+65 → 76/81, 94%):** the `Minimum illumination — Color:` value from axis.com spec pages (M/P/Q lines). Thermal (Q19xx) and the FA54 modular main unit skipped.
  - **Hanwha / Wisenet (+44 → 44/45, 98%):** the `Minimum illumination — Color:` value from Hanwha datasheet PDFs (ANE/ANO/ANV, PNB/PND/PNM/PNO/PNV, QND/QNE/QNO/QNV, TNV, XND/XNO/XNP/XNV lines). Only the PNM-9000VQ modular-lens body skipped (module-dependent figure).
  - **Avigilon (+15 → 15/18, 83%):** the LightCatcher `Color` minimum-illumination value from Avigilon/Motorola datasheet PDFs (H4/H5A/H5SL/H6A/H6M/H6SL lines). 3 skipped as **likely model-ID errors** — H6A bullet/dome SKUs recorded at resolutions/lenses that don't exist in Avigilon's lineup (no 5MP H6A-BO1/DO1, a phantom 3-9mm H6A-DC1); values left null and flagged for a data-quality pass.
- **Reolink lane closed as not-applicable.** All 127 Reolink models checked: Reolink publishes no numeric color min-illumination (only IR range, spotlight lumens, and the B/W "0 Lux with IR" figure), so none were fillable — recorded on #161 so it isn't re-attempted.
- Dataset-wide `min_lux_color` coverage **47% → 55%** (1,353 → **1,578 / 2,884**).

## [1.58.4] — 2026-08-10

### Backfilled
- **Hikvision `min_lux_color` (#161).** Filled **119** color min-illumination values from official Hikvision datasheets (`assets.hikvision.com` + verified mirrors), extracted as the published `Color: … Lux` figure — never the "0 Lux with IR/Light" value or a B/W-only figure. Covers IP domes/bullets/turrets, ColorVu (F1.0 → 0.0005), PTZ, and TurboHD. Hikvision `min_lux_color` coverage 309 → **428 / 448 (96%)**; dataset-wide 43% → **47%**. ~20 skipped models were left blank — most flagged as likely model-ID errors (routed to #186), the rest publish no color-lux figure.

## [1.58.3] — 2026-08-08

### Backfilled
- **Dahua `min_lux_color` (#161).** Filled **139** color min-illumination values from official Dahua datasheets (`material.dahuasecurity.com`), extracted as the published `… lux (Color, 30 IRE)` figure — never the B/W value or the "0 lux (Illuminator on)" sentinel, and handling the wrapped-line datasheet format. Covers IPC fixed domes/bullets, PTZ, traffic, and panoramic models. Dahua `min_lux_color` coverage 179 → **318 / 335 (95%)**; dataset-wide 36% → **43%**. The 12 skipped models publish only a single unlabeled illumination figure (no Color/B-W split) and were left blank rather than guessed. A handful of values came from an optically-identical regional/chipset variant datasheet (e.g. `-AUS`, `-S2`) where the exact SKU's PDF wasn't reachable — noted per model in the PR.

## [1.58.2] — 2026-08-08

### Backfilled
- **ACTi `min_lux_color` (#161) + `ik_rating` (#162).** Filled **43** color min-illumination values and **1** IK rating, extracted deterministically from the official ACTi specifications (the published `Color: … lux` AGC-on figure — never the "0 lux (IR LED on)" B/W sentinel). ACTi `min_lux_color` coverage 201 → **244 / 248** (99%). The remaining ACTi blanks are genuinely non-IK (plastic/indoor) or specify no color-lux figure.

## [1.58.1] — 2026-08-07

### Added — data-quality CI (#229, #235)
- **Consistency-lint PR gate** (`scripts/lint-data.js`, `npm run lint`) — cross-field invariants a JSON Schema can't express (environment↔IP weatherproofing, `ip_rating` shape, `weight_g` sanity, ISO `last_verified`, canonical formatting, FOV normalisation), wired into the `build` workflow so PRs fail on violations.
- **Auto coverage report** (`scripts/coverage-report.js` → `COVERAGE.md` + README badges), regenerated on every push to `main`.
- **Wayback source archiving** (`scripts/archive-sources.js` + `archive-sources.yml`) — preserves each camera's `sources[]` against manufacturer link-rot.
- **Monthly `last_verified` staleness sweep** (`scripts/check-staleness.js` + `check-staleness.yml`), companion to the weekly dead-link sweep (#222).
- All documented in [`docs/ci.md`](docs/ci.md).

### Changed
- **Canonicalised JSON formatting across the dataset (#230).** Reformatted 109 camera files to canonical 2-space indent + trailing newline via `npm run lint -- --fix`. No spec values changed (the generated `data/` aggregate is byte-identical) — purely whitespace, to keep future diffs clean.
- **Normalised `field_of_view_deg` (#231).** Stripped the `°` symbol from 62 values (Bosch/Dahua/Luma/Tapo/VIGI), preserving descriptive wording (thermal, tele/wide, per-focal).
- **Enforced formatting + FOV normalisation** as hard errors in `scripts/lint-data.js` (E5/E6), so PRs now fail on non-canonical JSON or a `°` in FOV.
- **Made the Wayback archiver resumable (#233).** `scripts/archive-sources.js` now skips URLs already snapshotted within `ARCHIVE_SKIP_DAYS` (default 45), and `archive-sources.yml` gained a monthly full-catalogue sweep — so the entire back-catalogue gets archived without re-doing work. Docs in `docs/ci.md`.
- **Audited shared source URLs (#232).** Reviewed all 145 shared `sources[]` URLs — no wrong-model copies found (sharing is by-design: catalogs, brand hubs, family pages, regional/lens variants); the weak-sourcing tail is routed to #164/#165. Tightened the lint's shared-source warning to suppress benign sharing so genuine mistakes stand out (145 → ~40).
- **Auto coverage badges (#234).** `scripts/coverage-report.js` now emits shields.io badges into `COVERAGE.md` and a README section (between `<!-- coverage:start/end -->` markers), and #163 points to the live report.

## [1.58.0] — 2026-08-07

### Added — Hikvision specialty cameras (+23)
- **Explosion-proof / anti-corrosion (8):** `DS-2XE6646G0-LIZSADC` (4MP varifocal bullet), and the full `DS-2DF4420` 20x explosion-proof speed-dome family in every enclosure grade — `WG-XEY` & `WG-XEYADCE` (aluminum-alloy / ADC), `-DXS6C304` & `-DX304E` (304 stainless), `-DXS6/316LC` & `-DX316LE` (316L marine-grade, NEMA 4X). All ATEX/IECEx Ex db IIC T6, IP68; spark-safe (no IR, starlight sensor).
- **Solar / 4G (7):** the `DS-2XS6A46G1` series (4 models — IR `-IZS`, hybrid `-LIZS`/`E-LIZS`, and `/P-IZS` ANPR; solar-kit + 4G configs folded into aliases), `DS-2SE7C432IWG-K` TandemVu 4G PTZ (32x, solar+battery), and `DS-2XS3Q47G1-LD`/`-LDH` 24/7 ColorVu solar bullets.
- **iDS DeepinView (8):** `iDS-2CD5347G2`/`5387G2/V-XS` (4/8MP turrets), `iDS-2CD5D47G2`/`5D87G2/V-XS` (4/8MP domes), `iDS-2CD5A46G2`/`5A86G2/V-XZHSY` (4/8MP motorized bullets, incl. construction-PPE algorithm), `iDS-2CD5T87G2/V-XZHSY` (8MP bullet), `iDS-2CD7T46G2/VX3-IHSY` (triple-lens Guanlan perimeter bullet, IR 120m), and `iDS-2CD70166G2-AP` (16MP box). The last two carry only confidently-derivable specs — their motorized-lens / new-product datasheets aren't published yet, so lens-specific fields were omitted rather than guessed.
- Authored from official Hikvision datasheet PDFs. Camera count 2,861 → **2,884**.

## [1.57.1] — 2026-08-07

### Fixed
- **LaView L2 (#226, reported by @empireryu)** — the entry only reflected the 4G/cloud variant. The L2 actually ships in three connectivity variants (2.4GHz Wi-Fi, 2.4/5GHz dual-band Wi-Fi, 4G LTE): `connectivity` → `["wifi","4g"]`, SKU variants added to `aliases`. The Wi-Fi variants expose ONVIF + RTSP after a firmware update, so `nvr_compatible` → `true` with `protocols: [onvif, rtsp]` and a config/release note scoping this to the Wi-Fi variants (the 4G variant stays cloud-only).

## [1.57.0] — 2026-08-06

**Pro-install & consumer catalog expansion — SnapAV (Luma + ClareVision) and Resideo, plus SV3C audit + LaView/Yale.** Camera count 2,797 → **2,861** (+64).

### Added — SnapAV / Snap One (+49)
- **Luma +25** — the full Luma Surveillance IP line from snapav.com: 220/420/520/720/820/1220 series turret/bullet/dome (fixed + motorized varifocal), 24/7-color, floodlight, 7MP dual-lens floodlight, 12MP fisheye, and the X20 25x PTZ. Full datasheet specs (sensor/lens/FOV/streams/IR/IP/IK/dimensions). 56 SKUs collapsed to 25 distinct cameras (color + heater variants folded into `aliases`).
- **ClareVision +24** — new brand (Clare/SnapAV): V100 value line (2MP/4MP, WiFi variants), V200 4MP/8MP IR turret/bullet/dome (fixed + varifocal) + fisheye, and V300 "Performance Series" Color-at-Night (full-color night vision). 45 SKUs → 24 distinct.
- Both are Hikvision-OEM, so they ship the Hikvision-protocol Frigate/Home Assistant/Blue Iris `configs`.

### Added — Resideo / First Alert Pro (+11, new brand)
- **CX4 pro AI** 8MP bullet/dome/turret, **VX** consumer WiFi (VX3 outdoor, VX1 5MP doorbell, VX5 indoor), IPCAM-WOC2, Trim 2 doorbell, and 3 Videofied/ProSeries **MotionViewers** (PIR + camera; typed `box` with an alarm-device note). Resideo's pages are marketing-oriented with JS-walled spec tables, so the pro CX4 entries are feature-level — only stated facts + model-number decode (e.g. `CX4BE08F28PW` → 8MP, 2.8mm), never fabricated.

### Added — consumer (+4)
- **LaView +2** — `B10` (2K outdoor 360° pan/tilt, full-color night vision + motion spotlight) and `F2` (2K indoor, two-way audio). LaView's storefront publishes only marketing copy, so these carry the same lean field set as the existing LaView cloud-cam entries — stated facts only, no fabricated sensor/lens/lux.
- **Yale +2** — `WIPC-301W` (Home View 720p indoor WiFi box, IR 8m, microSD/Dropbox) and the `Smart Home CCTV Dome Camera` (1080p coax DVR accessory, IR 30m). Three other Yale URLs resolved to existing entries (WIPC-303W, SV-DAFX-W) or lacked an identifiable model and were left untouched rather than duplicated/guessed.

### Backfilled — SV3C spec audit (#177/#178/#179/#161)
- Audited the 14 SV3C product pages against the catalog (all already in the dataset) and backfilled **device specs** for 8 cameras from the published specifications: `sensor`, `lens`, `field_of_view_deg`, `night_vision.range_m` / `min_lux_color`, `ip_rating`, `video.codecs`/`streams`.
- Sources recovered via Wayback (sv3c.com is now Cloudflare bot-walled). **Deliberately not recorded:** the pages' `Weight` and `Product Dimensions` figures — those are Ecwid/Amazon package/shipping values (identical across models), not device dimensions/weight. 5 pages (C25, HX03, C22-4K, PoE-36X, 4K-Dual-Network) published only marketing copy and were left unchanged.

## [1.56.0] — 2026-08-03

**Datasheet backfill sweep (ACTi + Hikvision + Dahua) + UniFi Protect catalog expansion.**

### Added
- **+21 UniFi Protect cameras (#181)** — Ubiquiti 25 → 46: the current G6 lineup (Bullet/Pro/Edge, Turret/Pro/Edge, Dome/Pro/Mini/Edge, 180 panoramic, Pro 360 fisheye, Instant), new AI models (AI PTZ, PTZ Precision, LPR, Turret, MS-2 & MS-4 multi-sensor), G5/G6 PTZ, and Doorbell Lite. Specs from techspecs.ui.com. (Chime accessories excluded — not cameras.)

### Backfilled — from official datasheets, never guessed
- **ACTi (#178/#162/#179/#177/#161)** — full 5-lane pass over the official ACTi specifications (all 248 cameras): `ik_rating` ~105→200, `dimensions_mm`→224, `field_of_view_deg`→246, `video.streams[]`→247, `min_lux_color`→201.
- **Hikvision (#178/#162/#179/#161/#177)** — all 292 pdf-sourced cameras: `dimensions_mm`/`weight_g` **22 → 298 (70%)**, `field_of_view_deg`→**100%**, `min_lux_color`→287, streams→287. Data-quality mismatches surfaced on #186.
- **Dahua `ik_rating` (#162)** — 112 → **129**; the 17 vandal-rated models (WizMind bullets/eyeballs, WizSense `-AS/-ZAS/-ZS` varifocal bullets, ITC traffic cam). Lane now saturated — the rest of Dahua's range is genuinely IP-only.

### Coverage (dataset-wide, 2,797 cameras)
`dimensions_mm` 53% · `weight_g` 47% · `field_of_view_deg` 89% · `ik_rating` 36% · `video.streams[]` 60%.

Camera count 2,776 → **2,797**.

## [1.55.0] — 2026-08-02

**Annke + Camius + Uniview + Uniarch catalog expansion (+159 cameras).**

### Added — Annke (+21) — #217, @fvdpol
- **+21 Annke analog/coax cameras** (HD-TVI/AHD/CVI — bullets, turrets, dome, PTZ): C51 (BY/BZ/EZ), CR1 (CJ/CV/CW/CX/CY/CZ/DD/DR/EQ/ES/FC), CT1 (DW/FC/GR/GS/GT/GU/GV). Each sourced to an official Annke datasheet PDF where available.
- **Source enrichment** on 36 existing Annke records — official datasheet PDFs + camera-specific product pages.

### Added — Camius (+7)
- **SCOUT4K4XPTZ** (4K PTZ), **SPOT828A-RB** (4K spotlight bullet), **IRIS8PRO** (4K dome, NDAA), **BOLTX536R** (5MP bullet), **WF4KC2** (4K battery/wireless), **FB4KPRO** + **FD4KATC2** (4K analog/HD-over-coax). Enriched IRIS528R sourcing.

### Added — Uniview (+94)
- **EasyBasic (23)**, **Owlview / Owlview Plus / Owlview PTZ (32)**, **PRIMEI / II / III (29)** — incl. fisheye and dual-lens stitched panoramic, **Pro / ProBasic / Alphaview (3)** — fisheye, 180° OmniView, 4-directional multi-sensor, **Pro / Prime PTZ (5)** — 4x–42x zoom w/ laser illuminators, and **EasyProject (8)** — LightHunter/dual-light + 4G cellular. Specs from official Uniview datasheets. Two `RVS441-2D` **security-radar** units were excluded (not IP cameras).

### Added — Uniarch (+37)
- **Halo (4):** IPC-T242/B242/T244/B244-ADF28K-WP — ColorHunter full-color turrets/bullets (2/4MP).
- **Entry (21):** ECO IR + dual-light bullets/turrets/domes (IPC-B/T/D 1/2-series, 2/4MP), the `APF28K`/`PF28K` hardware variants, and 2 pan-tilt models (IPC-P222/P224-AF40C). Specs from official uniarch.cn datasheets.
- **Motorized varifocal + PTZ (12):** `ADZK` 3-series motorized-zoom — IPC-B314 (4MP bullet), IPC-D312/D314 (2/4MP domes), IPC-T312/T314 (2/4MP turrets); the IPC-P413-X20K (3MP, 20× PTZ); and six UHO-line units — UHO-B1R-M2F3-A (2MP bullet) plus the UHO-P1A-M5F4D / UHO-S2-M3-A / UHO-S2-M4 / UHO-S2E-M3-A / UHO-S2E-M4 PTZ (3–5MP). Specs from official uniarch.cn datasheets.

### Changed / Fixed — Annke maintainer review
- **2 slug corrections** (301 redirects added on the web deploy): `annke-c800x` → `annke-c800x-i91by`, `annke-c800-i91db` → `annke-c800x-i91db`.
- Datasheet-verified: `cr1dd` / `cr1dr` resolution `2328×1504` → **`3328×1504`** (transposed-digit typo); `cr1fc` → **`2592×1944`**; `cr1cj` warm-light range 20 → **30 m**; `ct1fc` — removed a mismatched datasheet source.

Camera count 2,617 → **2,776**.

## [1.54.3] — 2026-07-31

**Night-vision lux backfill + CI checks + data-quality corrections.**

### Added (data — night vision, #161)
- **`night_vision.min_lux_color` backfilled for 179 cameras** — **ACTi (25)** and **Dahua (154)** — the Color minimum-illumination figure, extracted from official datasheets (from official ACTi and Dahua datasheets). Dataset-wide, **516 cameras** now carry a color-lux rating.
- Dahua coverage spans IP bullets/eyeballs/turrets, HDCVI full-color LED, WizColor/TiOC, panoramic PDW/PFW/PTS, and the full PTZ range (SD4/SD5/SD6/SD8 + SDT X-Spans dual-PTZ). **12 Dahua Smart Dual-Light/HAC models are deliberately left `null`** — they publish only a B/W figure, so there is no honest Color value to record.
- Recorded the `Color, 30 IRE` figure only — never the `0 lux (Illuminator on)` sentinel; single-figure WizColor models use that one figure. A re-verify pass caught the Dahua "wrapped Color line" trap (the Color value wraps above the "Min. Illumination" label), which had produced false B/W-only readings on several WizSense-3 / SD8 / SDT models.

### Added (CI)
- **Resolution sanity check (#169)** in `build.js`: FATAL on structurally-broken resolution (`max_width`/`max_height` present without the other, or non-positive); WARNING on `megapixels` vs `max_width×max_height` mismatches (single-sensor only — panoramic/dual-lens excluded) and on `megapixels` present with no pixel resolution.
- **Reseller-source lint (#165)**: WARNING listing cameras with no official OEM source (reseller/distributor-mirror only), via registrable-domain matching. Surfaces the #164 re-sourcing backlog (notably 181 Hikvision records mirrored on `download.axilogi.com`).

### Fixed (data quality)
- **Hikvision (#186):** deleted `ds-2cd2583g2-izs` — a duplicate of the real `ds-2cd2h83g2-izs` (`2583G2` = typo of `2H83G2`); corrected `ds-2cd2067g2h-liu` & `ds-2cd2167g2h-liu` resolution `3072x1728` → `3200x1800` (G2H ColorVu 6 MP).
- **Megapixels/resolution mismatches (via #169):** `acti-a429` `1920x1080` → `2688x1520` (the 1080p was the 120fps High-Frame-Mode row); `bosch-mic-550ir55-p` → `768x494` (it's an analog SD PTZ, not HD); `bosch-ndc-8502-r-ooh` → `1920x1080` (the 8502 FLEXIDOME is 2 MP; 8504 is the 4K one); `kedacom-ipc442-i405-np` megapixels `4` → `2` (max output is 1080p).

Camera count 2,618 → **2,617** (the removed duplicate). `ds-2cd2087g2-su` (a phantom model number) left flagged for maintainer review (#186).

## [1.54.2] — 2026-07-30

**`video.streams[]` — remaining Dahua + third-stream correction (#177).**

- **+13 Dahua** cameras backfilled with full main/sub(/sub2) tables — the `#182`-overlap set deferred from 1.54.0 (4 fixed WizSense-2/3 bullets/dome + 9 PTZ speed domes). This completes every Dahua camera that carries a `codecs` list.
- **Correction — WizSense-3 third stream restored (6 cameras).** An earlier extraction rule wrongly dropped "1 fps" third-stream rows, and in doing so also missed the genuinely useful **`1920×1080@30` third stream** on the WizSense-3 models. Fixed: `HFW3467E`/`HFW3667E`/`HFW3867E-AS-IL` and discontinued `HFW3449T1`/`HFW3549T1-AS-PV` now carry their real 3-stream tables; `HFW2849TH-S-PROX` (WizColor) corrected to its 3 streams (`352×288@1fps` third). Verified against official Dahua datasheet PDFs.

Known limitation (tracked in #205): the low-value **WizSense-2** optional `352×288@1fps` CIF third stream is per-model and not exhaustively captured — those records carry datasheet-verified `main`+`sub`.

## [1.54.1] — 2026-07-29

**`video.streams[]` backfill, continued (#177).** +112 cameras across 17 (mostly small) brands — dataset-wide streams coverage **1,349 → 1,461**. Main stream derived from each record's already-verified `resolution` / `max_fps` / `codecs`; main-stream-only (these OEM/consumer brands document configurable multi-profile streaming with no fixed sub-stream).

- **Annke (+34), CP Plus (+22), Tapo (+10), Kasa (+9), Foscam (+6), SV3C (+5), Kedacom (+4), LTS (+4), Uniarch (+4), Amcrest (+3), Aqara (+2), Arlo (+2), Canon (+2), Eufy (+2), EZVIZ (+1), Longse (+1), Reolink (+1).**

Includes the Tapo/Kedacom records that were held back from 1.54.0 to avoid conflicting with the codec-normalization branch (now merged).

## [1.54.0] — 2026-07-29

**`video.streams[]` backfill (#177) + codec normalization & enum (#180).**

Per-stream capability data (`video.streams[]` — name / resolution / fps / codec) backfilled for **776 cameras across 14 brands**, taking dataset-wide streams coverage from 573 to **1,349**. Every value is verified against an official datasheet, or — for brands that document configurable multi-profile streaming with no fixed sub-stream — faithfully reconstructed from already-verified `resolution` / `max_fps` / `codecs`. Nothing guessed: main resolutions cross-checked against `resolution.max_*`, and cameras were skipped (not filled) where a datasheet was ambiguous, a model ID wrong, or a source unretrievable.

- **Dahua (+167)** — full main/sub/sub2 tables from Stream Capability datasheets: WizSense-2/3 domes/turrets/bullets, SD4–SD8 PTZ, positioning systems, A180 panoramic (stitched), X-Spans/SDT thermal (visible channel only).
- **ACTi (+196)** — main stream from official ACTi specifications.
- **Hikvision (+77)** — full `video` block (codecs + max_fps + streams) for IP cameras that had none, from UA-gated datasheet PDFs; Turbo HD analog (coax) cameras excluded.
- **ABUS (+68), Speco (+57), IMOU (+46), Kedacom (+46), Xiaomi (+23), Tapo (+21), Costar (+3)** — main stream derived from each record's verified fields.
- **Hanwha (+23), Ajax (+22), Bosch (+15), INSTAR (+12)** — main stream from official datasheets. **Hanwha, Ajax, INSTAR reach 100% streams coverage.**

Main-stream-only for the OEM/consumer brands above — their datasheets describe configurable multi-profile streaming without a fixed sub-stream resolution, so a sub would be invented. Dahua and Hikvision carry explicit main/sub/sub2 where the datasheet tabulates them.

**Codec enum + hygiene (#180):**
- `video.codecs[]` and `video.streams[].codec` are now validated against a canonical enum (`H.264`, `H.264+`, `H.265`, `H.265+`, `MJPEG`, `JPEG`, `AV1`, `Ultra265`, `MPEG-4`). 114 files normalized (`M-JPEG`→`MJPEG`, `Smart 265`→`H.265`, `h264`→`H.264`, `H.264H`/`H.264B`→`H.264`, etc.).
- `build.js` gains a placeholder-sentinel lint — fails validation on `night_vision.min_lux` / `min_lux_color` / `weight_g === 0` (the "0 lux, IR on" trap).

Surfaced data-quality issues for follow-up (tracked in #186 + PR notes): several Hikvision bad model IDs / stored-vs-datasheet resolution conflicts / a wrong source URL (one fixed), and ~14 ABUS/Speco/Costar records that carry only `megapixels` with no pixel resolution.

## [1.53.0] — 2026-07-28

**Multi-brand expansion (+78).**
- **Aqara (7)** — `Camera Hub G350` (dual-lens 4K 360° pan-tilt hub), `Camera Hub G2H Pro`, `Camera G100`, `Camera E1` (2K pan-tilt), `Video Doorbell G4`/`G410`, `Doorbell Camera G400 Wired`. Pan-tilt E1/G350 are consumer PT (not in Frigate's list → Frigate fields undefined).
- **Axis (9)** — `Q3628-VE`/`Q3626-VE`/`M4228-LVE` vandal domes; `P5654-E Mk II` (21× PTZ) and `Q6411-LE` (31× **bispectral thermal+visual** PTZ); modular sensor units `F4108`, `F4105-SLRE`, `FA3105-L`, `FA4115` (partial entries — power/audio live on the main unit). Axis PTZ carry `ptz.autotracking` but not Frigate-compat (`MoveStatus` issues).
- **Speco Technologies (30)** — O8/O6/O5/O4-series turrets/domes/bullets, `O8P32X` PTZ, `VLD10`. Also normalized 10 pre-existing Speco filenames to the standard `<model>.json` convention.
- **Kasa / TP-Link (9)** — Spot / Spot Pan-Tilt (`EC60`/`EC70`/`EC71`, `KC400`/`KC401`/`KC410S`/`KC411S`), `KC120`, Doorbell `KD110`.
- **Hikvision (23)** — `DS-2CD2126G2-IMS`/`2186G2-IMS` HDMI domes; the **DS-2CD27xxG3-LIPTRZ** ColorVu repositionable family (2143/2747/2767/2787, incl. `/SL` `/SRB` variants with Black colorways as aliases); TandemVu `2T127`/`2T167`/`2T87G3P`; and fixed AcuSense turrets (`20126`/`20166` = 12/16 MP, `23126`/`23166`).
- **EZVIZ (1)** — `HB90X Dual 4G` (dual-lens 4G solar).
- **Fixes** — Aqara `Camera Hub G3` re-sourced (dead 404 caught by the `check-sources` cron; pan/tilt corrected); mislabeled `F4105-RE` → **`F4105-LRE`** (no "-RE" SKU exists); corrected `DS-2CD20166G3` to 16 MP; removed the EZVIZ `HB90X-Dual-4G-kit` duplicate.
- **Field back-fill (this release's cameras)** — enriched from official datasheets/press: `configs.frigate` on 62 (all pro models + RTSP-capable Aqara), `release_year` on 36 (press-sourced, not datasheet dates), plus `environment` (**100%**, IP-cross-checked), `markets` (**100%**), `operating_temp_c` (96%), `power.consumption_w` (80%), `ik_rating`/`min_lux_color`. Only genuinely-unpublished values (`soc`, some Speco `release_year`) left undefined.

Net: 2,540 → **2,618**.

## [1.52.2] — 2026-07-28

**Tooling & docs.**
- **Source-availability checker** (#172 — thanks @fvdpol!) — new `npm run check-sources` script that probes every URL in each camera's `sources` (HEAD→GET fallback) and reports dead/moved links, with an optional brand/path filter.
- **Weekly source-check cron** (#174) — `.github/workflows/check-sources.yml` runs the checker every Monday (plus manual dispatch), posting dead links into a self-updating tracking issue + job summary + report artifact. Advisory only (never fails the build). Feeds the reseller-source audit (#164).
- **Contributor docs** (#173 — thanks @fvdpol!) — documented `ik_rating`, `min_lux`, and `min_lux_color` in CONTRIBUTING's field reference and the add-camera issue template (splitting the old combined IP/IK input into separate Ingress-Protection and Impact-resistance fields).

## [1.52.1] — 2026-07-28

**Low-light lux enrichment** (#171 — thanks @fvdpol!). Back-filled minimum-illumination values from datasheets across ~190 entries: `night_vision.min_lux_color` **136 → 300** and `night_vision.min_lux` **6 → 31**. Also added official datasheet-PDF sources to 5 entries and corrected the Synology `CC400W` against its official datasheet (WiFi-only, 2.12mm, IR, IP65, two-way audio). Progresses the low-light-lux backfill lane (#161). No camera-count change (2,540).

## [1.52.0] — 2026-07-27

**Dahua X-Spans PTZ + WizSense-2 series completion (+67).**

- **X-Spans multi-sensor tracking PTZ (12)** — project + distribution series (`SDT3A`, `SDT4A`, `SDT4E`, `SDT5X`, `SDT6E`): panorama-array + motorized tracking optic, typed `ptz` per the `SDT8C842` convention (combined MP, single-stream max res). All get the Frigate-compat stamp (`onvif_ptz: relative`, `configs.frigate.autotracking: true`, per #124); 7 with onboard `ptz.autotracking`. Also re-sourced `SDT4E425-8P-GB-APV1` to official OEM.
- **WizSense-2 series completion (55)** — completed the full series from official Dahua specifications and back-filled every missing model: the IR (32) and Smart-Dual-Light (23) bullets/domes/turrets/panoramics (incl. the multi-sensor `PDW/PFW2849-A180` and the `IPC-HFW2449DG-4G-ZAS-PV-PRO` 4G bullet). All fixed cameras.

Net: 2,473 → **2,540**.

## [1.51.0] — 2026-07-27

**Dahua WizMind SD5/SD6/SD7/SD8 PTZ (+28).** Added 28 more Dahua motorized speed domes from official pages — the WizMind `SD5R`, `SD6E`/`SD6AL`/`SD60`, `SD7A` and `SD8A`/`SD8C` families (incl. `-ATC` anti-corrosion, `-IR`, `-WP` wiper, laser and AcuPick variants). All SD-series speed domes, so each also gets the Frigate-compat stamp (`onvif_ptz: relative`, `configs.frigate.autotracking: true`, per #124); 22 with onboard `ptz.autotracking`. Net: 2,445 → **2,473**.

## [1.50.0] — 2026-07-27

**Dahua WizMind SD8 PTZ (+6).** Added the SD8 speed-dome family from official pages: traffic PTZ `SD8A440FA-HNT` (4MP) / `SD8A840FA-HNT` (8MP) / `SD8A440FA-HNP-AID`, the `SD8A440-HNF-PA` (Auto Tracking 3.0), and the laser PTZ `SD8X442FA-HNF` (4MP) / `SD8X842FA-HNF` (8MP, 42× + 600 m laser + AcuPick). All are motorized SD-series speed domes, so each also gets the Frigate-compat stamp (`onvif_ptz: relative`, `configs.frigate.autotracking: true`, per #124); 3 with onboard `ptz.autotracking`. Net: 2,439 → **2,445**.

## [1.49.0] — 2026-07-27

**Dahua PTZ expansion (+45).** Added 45 Dahua PTZ cameras from official dahuasecurity.com pages, all motorized speed domes / positioning systems: the **wireless** line — 5G (`SD8A440PA`/`SD8A840PA-HNF-5G`) and 4G (`SD49425DB-HNY-GQ`, `SD6C3432GB-HNR-AGQ-PV1`, `SDT4E425-4F-MB-AGQ-PV1`); the **positioning systems** (`PTZ85448`/`PTZ85260`/`PTZ85848`/`PTZ83440`-HNF-PA IR & laser variants, `PTZ19245U-IRB-N`, `MPTZ1100-2030RA`, `PTZ4M231`, `PTZ37225`, `PTZ1A225`); and the **WizSense SD3/SD4/SD5/SDZ** speed-dome families (`SD3D`, `SD4A/D/E/F`, `SD5A/SD52C/SD50`, `SDZ4032`). 36 set `ptz.autotracking` (onboard SMD-plus auto-tracking); positioning/laser and SMD-only models left unflagged. Regional SKUs collapsed (`-LA`/`-EAU`/`-EG`) and the `SD49425DB-HNY-GQ` bracket kit de-duplicated. Net: 2,394 → **2,439**.

**New `connectivity` enum value: `5g`** — for the 5G wireless PTZ line.

## [1.48.0] — 2026-07-27

**Autotracking: camera-side vs Frigate-driven** (#124, closes the parent).

- **Part 1 finished.** Closed a drift gap where 12 PTZ/dual-lens cameras added after the original migration were never flagged `ptz.autotracking` (#150), and added a **build lint** (#151) that fails if a `ptz`/`dual-lens`/`panoramic` camera advertises auto-tracking in `features[]` without setting `ptz.autotracking` — so the drift can't recur. 198 cameras now carry the flag. (The 16 non-PTZ edge cases were handled earlier under #126/#148.)
- **Part 2 populated** from Frigate's official ONVIF/autotracking docs (requirement: FOV RelativeMove + working `MoveStatus`). `ptz.onvif_ptz` set on **56** cameras (39 `absolute` Reolink + 17 `relative`); `configs.frigate.autotracking` set on **115** (**17 `true`** — Dahua SD/SDT speed domes incl. the exact-match `SD49825GB-HNR`, Hikvision `DS-2DE3A404IWG-E/-E-W`, Amcrest `IP8M-2899EW-AI`; **98 `false`** — Reolink, Hikvision, Tapo, Foscam, all brand-level ❌ in Frigate's table). Undocumented cameras left undefined — ongoing backfill tracked in #154.

No camera-count change (2,394).

## [1.47.0] — 2026-07-26

**ABUS + Tapo expansion (+64).** Added **57 ABUS** cameras across the professional IP range — IPCA (18), IPCB bullets (24), IPCS domes/turrets (11) and PPIC pan/floodlight (4) series — and **7 Tapo** models (`C217`, `C245D`, `C250`, `C403`, `C410`, `C545D`, `C710`). Also corrected `abus-tvip83900` (SPECIAL-line 3 MPx fisheye): fixed resolution (3→3.1 MP), IR range (5→15 m) and sensor naming, marked it **discontinued**, and removed an incorrect "Hikvision-OEM" claim — its RTSP/integration guidance now points to Generic ONVIF (Profile S) per the official ABUS catalog. Net: 2,330 → **2,394**.

> **Note on sources:** several of the added ABUS models are discontinued / end-of-life and no longer have live pages on abus.com. Where no official manufacturer source was available, specs were taken from the official **ABUS Video IP catalog** and reputable retailer/distributor listings instead. These are flagged for a future re-source if official archived datasheets surface.

## [1.46.0] — 2026-07-26

**New field: `night_vision.min_lux`** (#147 — thanks @fvdpol!). A generic minimum-illumination figure (lux) for datasheets that state a low-light sensitivity **without** specifying whether the resulting image is colour or black-and-white — complementing `min_lux_color` (#143), which is specifically the colour threshold. `gen-docs` and the `docs/demo.html` viewer render both. Adds a "Minimum Illumination" glossary entry (with the IRE-level caveat on how vendors measure it). (Maintainer follow-up: fixed a missing `+` in the demo.html table renderer that would have thrown on the Night-vision column.)

## [1.45.1] — 2026-07-25

**Verified Frigate configs for 5 Annke models** (#142 — thanks @fvdpol!). Real-world-tested Frigate 0.17.2 configuration for `C800 I91BL`, `C800 I91BN`, `C800 I91DM (28mm)`, `C800 I91DM (40mm)` and `FCD800 I91ET`: detect FPS corrected 5→4, plus `recommended_stream_type`, per-camera `notes` (H.265 sub-stream resolution/codec guidance) and `verified` / `tested_version` / `tested_by` provenance flags.

## [1.45.0] — 2026-07-25

**New field: `night_vision.min_lux_color`** (#143 — thanks @fvdpol!). Captures the minimum illumination, in lux, required to render a usable **colour** image — the objective figure behind vendor marketing terms like ColorVu, Starlight, DarkFighter and NightChroma, so low-light colour capability can actually be compared. Migrated the value into **96 cameras** where it was documented (range 0.0001–0.18 lx). Also updates `docs/glossary.md`, the `add-camera` wizard, `gen-docs` (renders "… lux color" on the Night vision row) and the `docs/demo.html` viewer. (Maintainer follow-ups: normalised the schema indentation and added `minimum: 0`.)

## [1.44.2] — 2026-07-22

**Reseller-source audit close-out** (#138, #140). Resolved the last flagged reseller-sourced entries and a duplicate:

- **Hikvision (4)** — re-sourced `DS-2CD2347G2-L`, `DS-2CD2347G2-LSU/SL`, `DS-2CD2367G2P-LSU/SL`, `DS-2CD2367G3-LIS2UY/SL` from securitywholesalers.com.au listings to official hikvision.com datasheets, correcting specs that were wrong versus the datasheets: `2367G2P-LSU/SL` max resolution 3840×1080→**3632×1632** and sensor 1/2.7″→**1/2.5″**; `2367G3-LIS2UY/SL` 3072×2048→**3200×1800**; `2347G2-LSU/SL` microSD 256→**512 GB**.
- **Dahua (3)** — re-sourced `IPC-HDW3841TP-ZAS`, `IPC-HFW3841TP-ZAS`, `IPC-HDW5842TM-ASE` from the axilogi.com mirror to official dahuasecurity.com pages. Confirmed `HDW3841TP-ZAS` is a genuine PAL regional order code of the base model (not a relabel) and reverted two fields a prior pass had wrongly changed (IR range→50 m, SMD Plus).
- **Dedupe** — removed the redundant `IPC-HDW2849T-S-IL` India twin (same model/source as the global entry).

Net: 2,331 → 2,330.

## [1.44.1] — 2026-07-22

**Hikvision reseller-source audit** (#138, #140). Re-verified **8 ColorVu / Smart-Hybrid-Light entries** against official hikvision.com datasheets and replaced their reseller sources (securitywholesalers.com.au listings and axilogi.com mirror PDFs) with official `assets.hikvision.com` / `www.hikvision.com` datasheet URLs. Spec corrections from the datasheets: `DS-2CD2187G2H-LI` audio dropped to none (the microphone is the `-U` suffix; the retailer listing overclaimed two-way audio) and microSD max 256→512 GB; `DS-2CD2087G2H-LIU/SL` supplement-light range 30→40 m; `DS-2CD2687G2HT-LIZS` PoE corrected (retailer claimed 802.3af); marketing branding replaced with datasheet wording throughout. No camera count change (2,331).

## [1.44.0] — 2026-07-22

**Dahua catalogue expansion, cont.** (#138, #140). Added **10 more Dahua cameras** from official dahuasecurity.com pages: the X-Spans dual-lens PTZ **SDT8C842-8P-FA-APV** (2.8mm panorama + 4K zoom-detail, dual 1/1.8" CMOS); the TiOC-Pro WizColor WizSense-3 turrets **HDW3449H / HDW3649H / HDW3849H-ZAS-PV-PRO** (4/6/8MP); and the anti-corrosion (NEMA 4X / C5) WizSense-3 line — multi-sensor 180-degree panoramics **PDW31259 / PFW31259S-A180-AS-PV-ATC** (12MP), **PDW3859 / PFW3859S-A180-AS-PV-ATC** (8MP), and vandal domes **HDBW3649R1 / HDBW3849R1-ZAS-PV-PRO-ATC** (6/8MP, IK10). Net: 2,321 -> 2,331.

## [1.43.0] — 2026-07-22

**Dahua catalogue expansion + reseller-source audit** (#138, #140). Added **24 Dahua cameras** from official dahuasecurity.com pages: the WizColor WizSense-2 full-colour line (HFW/HDW 22xx-28xx-S-PRO/PROX), Smart-Dual-Light WizSense-3 (HDBW3467R-ZAS-IL, HFW3467E/3667E/3867E-AS-IL), two multi-sensor 180-degree panoramics (PFW83242-A180-S2 32MP, PFW81642-A180 16MP) and a discontinued 4K turret (HDW3841T-ZS-S2). Re-sourced 12 reseller-only Dahua entries off securitywholesalers.com.au (9 now on official Dahua pages) and fixed the SDT3E410-8P-MB-A-PV1 sensor error (1/1.8" -> 1/2.8"), resolution, IP and pan reported by @Cyphon00 (#138). Net: 2,297 -> 2,321.

## [1.42.0] — 2026-07-22

**New field: `ik_rating`** (IEC 62262 mechanical impact / vandal protection, IK00-IK11) — contributed by @fvdpol (#137). IK ratings were previously buried in `features` or incorrectly stored in `ip_rating`; this adds a dedicated field and migrates **735 cameras**, cleaning IK out of `ip_rating`. Entries rated IK10 @ 50 J were upgraded to **IK11** per the 2021 IEC 62262 Amendment 1 (31 cameras). Adds `ik_rating` to the CSV export and glossary.

## [1.41.0] — 2026-07-21

**First community contribution** (#135 — thanks @fvdpol!) — further Annke model-name disambiguation and spec corrections, sourced from the legacy datasheet revisions.

### Added -- Annke (3)
- **C800 I91BN** (dome) and **C800 I91BL** -- legacy C800 variants.
- **C800 I91DM (28mm)** -- split the I91DM turret into its 28mm and 40mm lens variants.

### Changed
- Disambiguated more Annke families to exact model numbers: **AC400 I81HQ, C500 I51HL, NC400 I81HC, NightChroma NC800 I91HJ, WZ500 I51CK** (301 redirects in the web repo preserve the old URLs).
- Spec corrections to C800 I91BD / I91BM / I91DB and C1200 I91DN from archived datasheets.
- Maintainer follow-up: regenerated data/docs, fixed a C1200 id typo, aligned the I91DM variant ids with their filenames.

Net: 2,294 -> 2,297 cameras.

## [1.40.0] — 2026-07-20

**Axis P14-LE + Q18-LE bullet series (+10).** ARTPEC-9 varifocal bullets **P1475/P1485/P1486/P1487/P1488-LE** (AV1 codec, Lightfinder, global-shutter P1486-LE) and the **Q18 series**: **Q1800-LE** (LPR, plates up to 250 km/h), **Q1805/Q1806-LE** (32x optical zoom, ARTPEC-8), **Q1808-LE** (10MP 4/3"), **Q1809-LE** (41MP). Net: 2,284 -> 2,294. The dedicated `soc` field is now populated on 7 cameras (ARTPEC-8/9), advancing #22/#122. Lens (wide/tele) and kit variants recorded as aliases.

## [1.39.1] — 2026-07-20

**Added** the Axis **M2036-LE** (4MP bullet, PoE, OptimizedIR 20m, IP66/IP67/IK08, ONVIF/RTSP with Frigate config) — contributed via #130 by @aweaton123. 2,283 -> 2,284 cameras.

## [1.39.0] — 2026-07-20

**New brand: Xiaomi (+26).** Added Xiaomi / Mi cameras: Smart Camera C-series (C100-C701 Pro), Outdoor BW/CW-series, Mi 360 pan-tilt, and dual-lens models. Net: **2,257 -> 2,283 cameras** (71 -> 72 brands).

### Notes
- All Xiaomi models are **Wi-Fi, Mi Home app-only with no native RTSP/ONVIF** — recorded honestly with no fabricated `protocols` or `rtsp_url_template`.
- The 7 models with a documented Frigate path use a **go2rtc `xiaomi://` cloud-source** note (per-camera MIoT model IDs, codecs, subnet/key-exchange caveats) rather than a fake RTSP URL — the real way to bring these into Frigate/go2rtc.
- Specs + sources from official mi.com product/spec/FAQ pages.

## [1.38.0] — 2026-07-20

**Annke catalogue expansion + C800/C1200 model-number disambiguation** (issue #129). Replaced the generic "C800 (Turret)/(Bullet)" umbrella entries with exact `I91xx` model numbers, corrected the 12MP line to the **C1200** family (removing a duplicate of the existing C1200 turret), and added the current Annke line-ups. Net: **2,230 -> 2,257 cameras** (+27; brand count unchanged). Thanks to @fvdpol (#129) for the report.

### Added -- Annke (27)
- **C800** (8MP): I91DB, I91DM, I91DL, I91DF (dome).
- **C1200** (12MP): I91DD (bullet), C1200D I91DG (dome).
- **NightChroma**: NC500 (I81HE turret / I81HD bullet), NCBR800 (I91DJ bullet / I91DU turret), NCT425 I81EL (2-in-1 dual-lens PTZ).
- **Dual-lens panoramic**: FCD600 I51FS, FCD800 (I91ET turret / I91EV bullet), I91BH, I91BI, I51DX.
- **Zoom PTZ / speed dome**: CZ804 (I91DQ dome / I91DE bullet), CZ825X I91BW (25x), CZ425X I81HB (25x), I91BK, I81EM, I51EX.
- **Other**: C500D I51DN, I91BV (full-color turret), SLPR400 I81HY (ANPR/LPR).

### Changed
- `C800 (Turret)` -> `C800 I91BM`, `C800 (Bullet)` -> `C800 I91BD` (legacy 2020 revision; id/URL preserved).
- `C1200` -> `C1200 I91DN` (enriched with its model number; identified as the 12MP turret).
- Retail order SKUs (AN-/AU-/AP-...) captured as aliases across the family.

## [1.37.0] — 2026-07-15

Reolink autotracking: separate the camera-side capability from Frigate compatibility (#124 part 2, Reolink slice).

### Changed
- **Frigate incompatibility**: on the 20 mechanical-PTZ Reolink with a Frigate config, set `configs.frigate.autotracking: false` + note ("Reolink uses absolute ONVIF PTZ; Frigate autotracking requires relative movement"), and `ptz.onvif_ptz: absolute` on the 18 that expose ONVIF.
- **Camera-side completion**: set `ptz.autotracking: true` on 10 more Reolink models confirmed to have onboard auto-tracking via official Reolink sources (product pages / support compatibility table) — Argus Track, E1, E1 Zoom, RLC-823S2, Omvi 3I PoE/WiFi, Omvi X16, Go PT Plus, Go PT Ultra, Go Ranger PT. Reolink camera-side autotracking coverage: 24 → 34.

### Notes
- Camera-side auto-tracking (onboard, which works) stays distinct from Frigate-driven (which doesn't, on Reolink's absolute PTZ).
- 4 of the 10 (E1, Go PT Plus/Ultra, Go Ranger PT) gate auto-tracking to newer hardware revisions; our entries track the model (current production), so `true` reflects the shipping hardware. E1 Zoom tracking is pan-only. Omvi X16 is a CES-2026 product (blog-sourced).
- Confirmed NO (left unset): RLC-423, Argus PT, Argus PT 2K, Go PT (base), Keen Ranger PT. Fixed dual-lens (Duo/Elite) excluded — digital tracking, not mechanical.
## [1.36.0] — 2026-07-15

Re-verified the **entire ACTi catalogue (248 cameras)** against ACTi's official sources — 33 against downloaded datasheet PDFs, 215 against ACTi's official published specifications — previously `last_verified` 2026-07-03/-11.

### Changed
- **Autotracking**: `ptz.autotracking: true` on Q992, Q982-P1, A973, A972, A966 (datasheet "PTZ Auto Tracking").
- **max_fps** (fps at the true max resolution; High-Frame-Mode rows handled correctly): A412/A957/A981 30→60; A966 60→30; Y32/Y72 25→20.
- **RTSP added**: Q120, Q121, VMGB-370 gain `rtsp` + Frigate/Home Assistant/Blue Iris config (the official "Network Protocol & Service" spec lists RTSP; they were missing it).
- **IP rating**: Y31/Y32/Y35/Y71/Y72 IP67→IP68. **IR range**: A570 30→15 m. **Power**: Z64 +`dc`. **A570-P2**: +thermal aperture/FOV.
- `last_verified` → 2026-07-15 on all 248 ACTi.

### Notes
- Everything else verified accurate (official-spec sourcing held up across 215). Deliberately preserved, not false-fixed: multi-sensor aggregate-MP, ACTi nominal-vs-effective MP, and max-*stream*-resolution (vs sensor effective pixels). Genuine 1080p120 High-Frame-Mode models (A29/A425/A982) correctly kept at 120. `protocols` left unset for models whose ACTi sheet has no "Network Protocol & Service" row.

## [1.35.0] — 2026-07-15

Separate **camera-side** autotracking from **Frigate-based** autotracking (#124, part 1).

### Added
- Schema **`ptz`** object — `ptz.autotracking` (camera-side, onboard subject tracking) and `ptz.onvif_ptz` (`relative`|`absolute`|`continuous`|`none`, the ONVIF movement model that gates Frigate compatibility).
- Schema **`configs.frigate.autotracking`** — whether Frigate can drive PTZ autotracking (requires ONVIF relative movement; distinct from the camera-side flag).

### Changed
- Migrated **153** PTZ/dual-lens cameras from free-text `features[]` autotracking tags to **`ptz.autotracking: true`**; removed 84 now-redundant pure-autotracking feature strings (versioned/descriptive strings like "Autotracking 2" retained).

### Notes
- `onvif_ptz` and `configs.frigate.autotracking` are intentionally left **unset** pending part 2 (community-sourced ONVIF-move / Frigate-compat data — Reolink → false, Frigate known-working → true). 16 non-PTZ cameras with autotracking mentions (digital/e-PTZ or fixed) were **not** migrated — flagged for manual review in #124.
## [1.34.0] — 2026-07-14

Generated-artifact feature: each camera in the **generated** `cameras.json` (data/, docs/, and downstream mirrors) now carries an **`added`** date (YYYY-MM-DD) — derived at build time from git history (`git log --diff-filter=A`, with `--follow` fallback for renamed files). Per-camera **source files are unchanged** and the schema is untouched; `added` is provenance metadata injected after validation. Powers downstream "recently added" listings and RSS feeds. CI now checks out with full history (`fetch-depth: 0`) so the stale-artifact check reproduces identical dates.

## [1.33.0] — 2026-07-11

**ACTi catalogue completion** — added **129 currently-orderable ACTi cameras** that were missing from the dataset. Identified against ACTi's official product roadmap and sourced from official ACTi specifications. Net: **2,101 -> 2,230 cameras** (71 brands unchanged). ACTi coverage 119 -> 248.

### Added — ACTi (129)
- The entire **L-series** (L31/L33/L41/L43/L71/L73/L81/L83 + -P1 variants) — a current line we had zero of.
- More **J-series** (J71/J72/J73/J81), plus **E-series**, **Z-series**, **A-series**, **B-series** fixed/zoom bullets, domes, turrets, boxes/cubes and PTZ.
- Specialty: 2 thermal bispectral bullets (A377, K372), fisheye/hemispheric (A912, B57, E96, E925M), covert (Q12/Q113/Q115), door station Q950, video intercom Q970, body-worn PCAM-1600.

### Notes
- `max_fps` recorded at the highest resolution (ACTi lists highest-res first) — not `max()` across the resolution table. Bispectral (thermal+visual) fields resolved to the visual sensor with the thermal sensor noted in `features`.
- 9 models whose ACTi spec sheet omits the Network Protocol row (RTSP not documented) get ONVIF-only with no Frigate config, matching the existing dataset methodology.
- Skipped `B943-C-V01-145` (custom bundle SKU, no published specs); `Z79-P1` inherits its `Z79` base specs.

## [1.32.0] — 2026-07-07

**Hikvision full-catalogue sweep** — the remaining **97 models** from the datasheet mirror (diffed 228 camera datasheets against the dataset; 3 `_T` regional-duplicate datasheets skipped). Every model verified against its official Hikvision datasheet (PDF extraction with printed-title verification). Net: **2,004 -> 2,101 cameras** (71 brands unchanged) — the dataset passes **2,100 cameras**.

### Added — Hikvision (97)
- **Motorized-varifocal (IZS/LIZS) bullets, domes & turrets (2CD26xx/27xx/28xx, 2CD2Hxx):** AcuSense DarkFighter + ColorVu Smart Hybrid Light, 2/4/6/8 MP — incl. G3 `LIZS2UY/SLRB` red/blue-flashing deterrence and `IPTRZS2U` PTRZ (pan/tilt/rotate/zoom) reposition models.
- **Fixed bullets (2CD2T-series):** `-2I/4I` long-range IR (to 80 m), ColorVu/Smart-Hybrid `-LI`/`-LISU/SL`/`G3-LIS2UY/SLRB`, and active-deterrence `-ISU/SL`, `-IS2U/SLRB`.
- **DS-2DE PTZ speed domes & mini-PTZ (17):** 4x-32x optical zoom, IR to 200 m, incl. WiFi mini-PTZ variants.
- **Dual-lens 180deg panoramic (2CD2T4xG2P / 2T87G2P):** stitched-image ColorVu with strobe/audible deterrence.
- **DeepinView fisheye (2CD6365/63C5/6W65 — 6/12 MP)** and standard fisheye (`2CD2955G0-ISU`).
- **DS-2CV WiFi & indoor cubes (2CV20xx/21xx/2Q21, 2CD2E/2D25):** WiFi and DC-only indoor models.
- **1-series 2/4 MP (2CD1023/1027/1043):** ColorVu / AcuSense / Smart Hybrid Light fixed bullets.

### Notes
- `2I/4I` = selectable IR-range variants (not multi-sensor); some `G2H` SKUs list IR-only supplement light despite the suffix; PTZ optical zoom recorded in `features` (the schema `lens` object has no zoom field). WiFi models carry `connectivity: ["wifi","ethernet"]`; region/packaging suffixes folded into base models.

## [1.31.0] — 2026-07-07

Large **Hikvision** catalogue expansion — **97 new models** across the 2CD1 / 2CD2 / 2CD3 / 2CD7 families (AcuSense, ColorVu, Smart Hybrid Light, DeepinView, active-deterrence and indoor-cube lines), plus a Reolink Home Hub data-quality fix. Every model was verified against official Hikvision datasheets (PDF extraction with printed-title verification). Net: **1,907 -> 2,004 cameras** (71 brands unchanged) — the dataset passes **2,000 cameras**.

### Added — Hikvision (97)

**Initial AcuSense/ColorVu/DeepinView batch (13):** DS-2CD2046G2-IU/SL, DS-2CD2066G2-IU/SL, DS-2CD2166G2-I(SU), DS-2CD2566G2-I(S), DS-2CD2686G2-IZS, DS-2CD23166G3-I(2U)Y (16MP DarkFighter turret, 4608x3456), DS-2CD3056G2-IS, DS-2CD3086G2-IS, DS-2CD3156G2-IS(U), DS-2CD3386G2-IS(U), DS-2CD3746G2-IZS, DS-2CD3766G2T-IZS(Y), iDS-2CD7A46G0/P-IZHS(Y) (DeepinView ANPR).

**1-series budget line (26)** — fixed-lens ColorVu/AcuSense/Smart Hybrid Light + motorized-varifocal IZS:
- Bullets: DS-2CD1047G0-LUF, DS-2CD1047G2H-LIUF, DS-2CD1067G2H-LIUF, DS-2CD1T27G0-LUF-C.
- Domes: DS-2CD1127G0-LUF-D, DS-2CD1123G2-I, DS-2CD1123G2-LIUF, DS-2CD1127G2H-LIUF, DS-2CD1143G2-I, DS-2CD1143G2-IUF, DS-2CD1143G2-LIUF, DS-2CD1147G0-LUF-D, DS-2CD1147G2H-LIUF, DS-2CD1167G2H-LIUF.
- Turrets: DS-2CD1323G2-IUF, DS-2CD1323G2-LIUF, DS-2CD1327G2H-LIUF, DS-2CD1343G2-IUF, DS-2CD1343G2-LIUF, DS-2CD1347G2H-LIUF, DS-2CD1367G2H-LIUF.
- Motorized varifocal IZS: DS-2CD1623G2-IZS, DS-2CD1643G2-IZS, DS-2CD1723G2-IZS, DS-2CD1743G2-IZS, DS-2CD1H43G2-IZS.

**2-series 2CD20xx/21xx (32):**
- Bullets: DS-2CD2047G2H-LIU/SL, DS-2CD2047G2H-LIU, DS-2CD2046G2H-IU, DS-2CD2046G2H-I2U/SLRB, DS-2CD2046G2-IU, DS-2CD2043G2-LI2U, DS-2CD2043G2-L, DS-2CD2043G2-IU, DS-2CD2047G3-LI2UY/SLRB, DS-2CD2026G2-IU, DS-2CD2021G1-I, DS-2CD2067G2H-LIU/SL, DS-2CD2086G2-IU/SL, DS-2CD2086G2-IU, DS-2CD2083G2-IU, DS-2CD2086G2H-IU, DS-2CD2087G2H-LIU, DS-2CD2087G3-LI2UY/SLRB.
- Domes: DS-2CD2123G2-IS, DS-2CD2125G0-IMS, DS-2CD2126G2-I, DS-2CD2126G2-ISU, DS-2CD2146G2H-ISU, DS-2CD2147G2-SU, DS-2CD2147G2H-LISU, DS-2CD2147G3-LIS2UY, DS-2CD2167G2H-LISU, DS-2CD2183G2-IS, DS-2CD2186G2-ISU, DS-2CD2186G2H-ISU, DS-2CD2187G2-LSU, DS-2CD2187G2H-LISU.

**2CD23xx turrets + panoramic (9):** DS-2CD2323G2-IU, DS-2CD2326G2-IU, DS-2CD2327G2-LU, DS-2CD2343G2-IU, DS-2CD2346G2H-IU, DS-2CD2346G2-ISU/SL, DS-2CD2346G2H-IS2U/SLRB, DS-2CD2345G0P-I (180deg panoramic-fisheye), DS-2CD2347G2P-LSU/SL (dual-lens 180deg panoramic).

**2CD236x/238x turrets, 24xx indoor cubes, 25xx mini-domes (17):**
- Turrets: DS-2CD2347G3-LIS2UY/SLRB, DS-2CD2367G2H-LIU, DS-2CD2383G2-IU, DS-2CD2386G2H-IS2U/SLRB, DS-2CD2386G2H-IU, DS-2CD2387G2H-LISU/SL, DS-2CD2387G3-LIS2UY/SLRB.
- Indoor cubes (box): DS-2CD2421G0-IDW (WiFi, DC-only), DS-2CD2423G2-I, DS-2CD2423G2-IW (WiFi), DS-2CD2443G2-I, DS-2CD2446G2-I, DS-2CD2483G2-I (H.265-only).
- Mini-domes: DS-2CD2523G2-IS, DS-2CD2546G2-IWS (WiFi), DS-2CD2547G2-LS (ColorVu), DS-2CD2583G2-IS.

### Fixed
- **Reolink Home Hub** — removed `rtsp`/`rtmp` from `protocols` (they describe re-streaming the hub's *managed* cameras, not a stream of the hub itself, which has no image sensor); the relay capability is now documented in `features`. Clears a spurious "rtsp without NVR configs" data-quality flag.

### Notes
- Naming decoded: `L*`=ColorVu white-light, `I`=AcuSense IR, `U`=built-in mic, `F`=microSD, `Z`=motorized varifocal, `G2H`/`G3`=ColorVu Smart Hybrid Light (F1.0; G3 adds HikAI-ISP), `/SL` and `SLRB`=strobe + audible active deterrence (SLRB adds red/blue flashing) with two-way audio. Indoor cubes typed `box` (no IP rating); WiFi models carry `connectivity: ["wifi","ethernet"]`. Region/packaging suffixes (`-C`/`-D`/`-eF`) and `_T` regional datasheets were folded into base models rather than duplicated.

## [1.30.0] — 2026-07-06

Reolink battery/solar/4G verification pass against official reolink.com pages. Net: **1,901 → 1,907 cameras** (71 brands unchanged). Most linked URLs were already present; six were genuinely new. All are app-only (no RTSP/ONVIF), so no NVR configs are emitted.

### Added
- **Reolink Altas** — 2K WiFi 6 battery bullet (20000mAh), ColorX color night vision.
- **Reolink Go PT S Lite** — 2K 4G LTE battery pan-tilt with auto-tracking.
- **Reolink Altas Go PT** — 2K 4G LTE solar pan-tilt (20000mAh), ColorX.
- **Reolink Talon Pro** — 4K 4G LTE cellular trail camera (Camovue line) with GPS.
- **Reolink Go Ranger PT** — 4K 4G LTE battery pan-tilt trail/wildlife cam with species recognition.
- **Reolink TrackMix LTE C** — 4K 4G dual-lens battery variant of the TrackMix LTE (6x hybrid zoom).

### Notes
- Verified ~15 existing battery/solar models (Argus/Go/Altas/TrackMix families) — all correct, no changes. The `reolink-trackmix` and `reolink-duo` base URLs resolve to the already-listed TrackMix WiFi and Duo 2.

## [1.29.0] — 2026-07-06

Reolink verification pass against official reolink.com pages, plus a Camius correction. Net: **1,896 → 1,901 cameras** (71 brands unchanged).

### Added
- **Reolink E1 Outdoor SE PoE** — 8MP 4K PoE pan-tilt with auto-tracking.
- **Reolink Lumus Pro** — 8MP 4K WiFi spotlight bullet (F1.6).
- **Reolink CX410W** — 4MP ColorX WiFi bullet (1/1.8" sensor, F1.0), WiFi variant of the CX410.
- **Reolink FE-W** — 6MP WiFi 360° fisheye, WiFi sibling of the FE-P.
- **Reolink Duo Floodlight WiFi** — 8MP dual-lens 180° floodlight cam, WiFi variant of the Duo Floodlight PoE.

### Changed
- **Camius IRIS528R** — relabelled the generic "Iris 5MP" entry with its real model number and turret form factor (verified 2K/5MP specs); "Iris 5MP" kept as an alias. The web frontend 301-redirects the old ghost `/camera/camius-triton/` URL here.
- **Reolink CX820** and **RLC-840A** corrected dome → **turret**; **RLC-1224A** and **RLC-510WA** corrected dome → **bullet** (per official product pages).
- **Reolink Lumus** — filled in missing resolution (4MP / 2560×1440).

## [1.28.0] — 2026-07-06

Major data-quality audit of **48 previously-unaudited small/mid brands**, removal of fabricated data, and large expansions of Dahua, Hikvision and HiLook — plus one new brand and one rebuilt brand. Net: **1,900 → 1,896 cameras**, **75 → 71 brands**.

### Audit — 48 small/mid brands verified against official manufacturer sources

- Verified every model of 48 brands (VIGI, Lorex, Ubiquiti, Blink, Wyze, GeoVision, Swann, Milesight, Vivotek, Pelco, Google Nest, HiLook, Uniview, Tiandy, Lupus, TVT, Synology, FLIR, Mobotix, Yale, Luma, Intelbras, Netatmo, March Networks, LaView, Camius, Hive, Qubo, Godrej, ADT, Verkada, Steinel, Somfy, IDIS, i-PRO, Aqara, Bosch Smart Home, Kasa, Honeywell, SimpliSafe, and more).
- **Removed 143 entries:** 55+ fabricated "ghost" model numbers (real product families with invented model codes that 404 on the manufacturer site), Swann NVR kits + Turbo-HD analog cams that were out of the IP-camera scope, and regional/color duplicates.
- **6 brands were found to be entirely fabricated and removed:** Sunell, Zebronics, Cathexis (a VMS-only software vendor that makes no cameras), Secureye, KBVision — and Hi-Focus (later rebuilt from real models, see below).
- Corrected dozens of form-factor `type` and `megapixels` values; replaced bare-homepage sources with verified product/spec URLs; stamped `last_verified` on every surviving entry.

### Brand rebuilds & additions

- **Bosch — audited all 160 entries** against boschsecurity.com: removed 6 fabricated ghosts (nonexistent `NMM-7703`/`NUE-3703-AL`/`NBE-7703-AL`/`NDE-7703-AL` SKUs, and a `VG4-A-PSU0` entry that is actually a *power supply*, not a camera) + 1 mounting-variant duplicate, fixed 7 form-factor types (multi-imager NDM/NMM → panoramic, F360 → panoramic, mislabelled DINION bullets typed as AUTODOME PTZ) and 3 megapixel values, corrected 5 wrong model names, reclassified 1 legacy analog MIC 550, added the missing Blue Iris profile to 134 entries, and stamped every survivor.

- **Hikvision — audited the 135 previously-unaudited entries** against hikvision.com: removed 9 ghosts (nonexistent model numbers — e.g. the fictitious `DS-2CD2N` line, a box camera with an impossible IR suffix, ColorVu SKUs missing their mandatory `L` suffix) and 10 region-tagged duplicates, fixed 3 form-factor types + 2 TandemVu megapixel values, converted 4 mislabelled analog Turbo-HD entries to `connectivity: coax`, corrected 1 typo'd model number, and stamped every survivor.


- **Hi-Focus rebuilt (0 → 60)** from real `hifocuscctv.com` models — current PTZ/dome/turret/bullet, Wi-Fi/4G, and discontinued IP lines, with OEM origin noted per model (Dahua / Uniview) and matching RTSP configs.
- **New brand — NetCamCenter (2):** `NDM-7702-A` / `NDM-7703-AL`, Bosch FLEXIDOME multi 7000i OEM multi-imager panoramic domes.
- **Dahua +22:** WizSense Starlight / Smart Dual Light, WizMind AI (incl. 12MP Ultra), WizColor, and dual-sensor TiOC panoramic PTZs.
- **Hikvision +32:** ColorVu Gen2 / ColorVu 3.0 / Smart Hybrid Light turrets, bullets and domes (incl. dual-head 180° panoramic), and AcuSense DarkFighter / TandemVu / PanoVu IP PTZ speed domes.
- **HiLook +11:** PTZ-N2C mini-PT and PTZ-N2D TandemVu dual-lens PT cameras, IPC value-line dome/turret, and ColorVu 3.0 active-deterrence HAA-LU models.

### Spot-check fixes

- Filled Speco `O12B1M` missing resolution (4000×3000) and corrected Tapo `C110` type (fixed cube → `box`). Reolink regional variants (Argus 3 Pro AU, Argus 4 Pro AT) were kept intentionally — they receive direct regional traffic.

### Scope — analog Turbo HD (opt-in)

- Added **Hikvision Turbo HD analog cameras** (`connectivity: coax`, 4-in-1 switchable TVI/AHD/CVI/CVBS, no ONVIF/RTSP): DS-2AE PTZ speed domes and DS-2CE Smart-Hybrid dual-light / EXIR / ultra-low-light bullets, turrets and box cameras. Each is flagged "NOT an IP camera" in features. This deliberately extends the dataset beyond IP-only per an explicit scope decision.

---

## [1.27.0] — 2026-07-05

Full data-quality audits + expansions of the **ABUS** (76 → 85) and **SV3C** (13 → 17) brands. Net: **1,887 → 1,900 cameras**.

### ABUS — audit + expansion (76 → 85)

- **Audited all 76 existing entries** against official `abus.com` / `security.abus.com` sources — **zero ghosts** (ABUS data was high quality). Stamped every entry with `last_verified`, replaced 5 bare-homepage sources with official product pages, and added the missing `configs.blue_iris` profile (ABUS Performance Line = Hikvision OEM) across the IP entries.
- **Type fixes:** `IPCA54581B` (thermal bi-spectral) → dual-lens; `IPCS54611A` → dome; `PPIC46520` (WLAN floodlight cam) → floodlight.
- **Spec corrections:** PPIC Wi-Fi cams confirmed app-only (App2Cam Plus, no ONVIF/RTSP); `TVIP42562`/`62562` corrected to WLAN (Wi-Fi + 12VDC, not PoE); `PPIC46520` 2MP not 3MP; IK10 added to the vandal-rated TVIP/IPCB tube & dome models. Merged the `PPIC42520 (Austria)` regional duplicate.
- **Added 10 new models** from official pages: IP Mini Tube WL bullets (`IPCS34511A/B`), IR mini-tubes (`IPCB64510A/B/C`), motorized tube `IPCB64620`, 4K fixed tube `IPCB68515A`, 12MP fisheye `IPCS24500`, 3MP indoor fisheye `TVIP83900`, and the Akku-Kamera Pro add-on battery cam `PPIC91520`.
- Flagged (kept, not removed): the 5 **analog-HD** entries (`HDCC*`/`TVCC*`) and 2 proprietary EasyLook accessories (`PPDF*`) fall outside the IP-camera scope but were retained pending a scope decision.

### SV3C — audit + expansion (13 → 17)

- **Audited all 13 existing entries** against official `sv3c.com` pages — **zero ghosts**. Stamped every entry with `last_verified` and completed the `configs` (added `home_assistant`). Corrected the outdated "no ONVIF" assumption: several newer models (`SV-B04POE`, `SV-B08POE`, `SV-D08POE`, `C12`, the 1080p WiFi PTZ) are **ONVIF-conformant** — added `onvif` to their protocols.
- **Spec fixes:** the **2K Solar Dual-Lens** kit is app-only (battery/hub, no ONVIF/RTSP) → `protocols: ["http"]`; `C12` re-sourced to its `sv3c.com` page and its zoom corrected (marketed "15X" = 10X optical + 5X digital, 5-50mm varifocal).
- **Added 4 new models:** `HX03` (4K WiFi floodlight bullet), `C22-4K` (4K WiFi PTZ dome), `SD7POE-5MP-HX` (5MP/8MP PoE PTZ, 36X optical), `B06W` (1080p WiFi bullet, ONVIF 2.4).

---

## [1.26.0] — 2026-07-05

Five new brands plus **IMOU**, **Speco Technologies**, **Ajax**, **Canon**, **Arecont/Costar** and **CP Plus** audits + expansions. Net: **1,728 → 1,887 cameras**, **69 → 75 brands**.

### CP Plus — audit + expansion (14 → 26)

- **Removed 6 fabricated ghosts:** `CP-UNC-BA41PL3`, `CP-UNC-BA81L3-S2` (`BA` isn't a CP Plus prefix), `CP-UNC-DA41L3S2-LQ`, `CP-UNC-DA41PL3C-D-LQ` (invented `S2`/`PL3C-D-LQ` codes, mis-typed turret — `DA`=dome), `CP-UNC-TA81PL3` (8MP economy `PL3` doesn't exist), `CP-UNC-WI41PL3` (`WI` isn't a CP-UNC prefix).
- **Fixed 3 ezyKam+ Wi-Fi cams** (`CP-E35Q`/`CP-E45Q`/`CP-Z43Q`) — corrected from a wrong Dahua-RTSP config to **app-only Wi-Fi** (P2P/cloud, no ONVIF/RTSP; `connectivity: wifi`, USB power). Re-sourced + stamped 4 real UNC IP cameras.
- **Added 19 real CP-UNC IP cameras** from `cpplusworld.com` (Dahua-OEM ONVIF S/G/T): box/dome/bullet/fisheye across 2/4/5/6/8MP, `Q`=IR-only vs `LQ`=dual-light (full-color), `ZL`=motorized varifocal.

### Added — Canon (2 → 4)

- Two indoor PTZ dome cameras (**VB-M46** 1.3MP, **VB-H47** 2MP/Full HD) from official Canon datasheets — 20x optical zoom, day/night IR-cut low-light, ONVIF S/G/T, PoE/DC/AC.

### Costar / Arecont Vision — ConteraIP audit + expansion (8 → 10)

- **Removed 8 fabricated/placeholder entries:** 4 ghosts with non-existent model codes (`CBR-2312IR`, `CBR-5312IR`, `CDI-2312IRV`, `CDI-5312IRV` — `CBR` isn't a Costar prefix; real Costar IP cameras use CBI/CDI-series numbering) and 4 generic bare-sourced placeholders (`ConteraIP Bullet 8MP` was itself a ghost — no 8MP single-sensor ConteraIP bullet exists; plus generic `Dome 5MP`/`Dome 8MP`/`Panoramic 12MP`).
- **Added 10 real Arecont Vision ConteraIP SKUs** from `sales.arecontvision.com`: Contera indoor/outdoor domes (AV02/AV05 CID/CLD; -200 varifocal / -201 fixed), 12MP fisheye (AV12CFE-250), MicroDome Duo dual-sensor (AV4956/AV10956/AV16956DN-28 = 2×1080p / 2×5MP / 2×8MP), and the discontinued 4-sensor panoramic AV12CPD-236.

### Added — Speco Technologies (new brand, 31 cameras)

US professional/commercial (NDAA) brand, all verified against official `specotech.com` datasheets + reputable retailers:
- **O-series** turrets/domes/bullets (O4T9, O4VT2, O4TDD2, O4D9/M, O4B9M, O8D9/M, O8B9/M, O8VD3, O8VT3), **Flexible Intensifier** line (O8FD1/M, O8FB1/M, O8FT1/M), **White-Light Intensifier** (O8VLT1, O8KT1/B), **PS professional PoE** (PS2M/3D/3E/7F/8D/70F), **multi-sensor panoramics** (O8FBMS1, O4FDMS1, O8LMST1, O84S), LPR box (O4BXLP1M), 25x PTZ (O4P25X2), 12MP fisheye/bullet (O12MDP4, O12B1M), and a video doorbell (O2DB1).
- Of the 10 pre-existing entries, 8 were spec-correct; 2 fixed (**O4BXLP1M** night vision `ir → color`, it is a white-light LPR camera; **O8VT3** power `poe → poe+dc`). Speco does not publish RTSP paths, so `configs` use ONVIF auto-discovery (`verified: false`).

### Ajax — wired-camera audit + expansion (2 → 22)

- **Removed 2 fabricated ghosts:** `OutdoorCam` (no such product; `/products/outdoorcam/` 404s) and `DualCam` (no Ajax "DualCam" exists; the only real referent is the single-camera DoorBell).
- **Added 22 verified wired PoE cameras** from official `ajax.systems` spec pages: DomeCam Mini (×4) + Mini HL (×3), DomeCam HLVF (×2), BulletCam HL (×4), TurretCam (×4), Superior BulletCam/DomeCam HLVF (×4), and the DoorBell (ADB.Y.W). All ONVIF (Profile S / S+T); Ajax doesn't publish RTSP paths so configs use ONVIF auto-discovery.

### Added — 5 new brands (51 cameras)

### Added — 5 new brands (51 cameras)

- **Foscam** (22) — consumer WiFi/PoE line (C/D/G/PD/R/SD/T/V/W/X series), verified against `us.foscam.com`/`foscam.com` product pages.
- **INSTAR** (12) — privacy-first German prosumer PT/box cams (IN-8xxx/9xxx), verified against `wiki.instar.com`.
- **LTS** (7) — US prosumer/installer line (Platinum + Pro-X); Pro-X OEM origin flagged as unconfirmed.
- **Uniarch** (6) — Uniview's budget NDAA sub-brand (IPC-B/T1xx, UHO).
- **Longse** (4) — CN OEM/budget bullets/domes.

All honestly caveated: `verified: false` + notes wherever an RTSP path or ONVIF support is not confirmed.

### IMOU — full brand audit + expansion (15 → 56)

- **Audited the 15 legacy entries** (all cited bare `imoulife.com` homepages): **3 ghosts removed** (`Go Basic` = cross-brand/Reolink naming; `Turret PoE 8MP` = no such 8MP Imou turret; `Doorbell 2MP`/`IPC-B46LP` = mislabeled Cell 2 bullet), **3 regional duplicates merged** into their canonicals (`Cruiser 2 MENA`, `Ranger S2 MENA`, `Ranger 2 VN`), and **8 fixed** for fabricated model codes / wrong specs (e.g. `Cruiser 2` code `IPC-S7XEP…`→`IPC-GS7EP-5M0WE`; `Ranger S2` code →`IPC-DK2-3H1W`; `Bullet 2E` code →`IPC-K3DP-5H0WF`; `Cell Go` 4MP/4G→3MP/WiFi; `Cruiser SE+` bullet→PTZ).
- **Added 47 verified models** from official `imou.com` pages: the battery Cell/AOV line (Cell 2/3/3C, Cell PT/2C/4G, AOV PT/Dual — `protocols: ["http"]`, no fabricated RTSP), and the wired Cruiser (Dual/Triple/Pano-Z/Z/SC/2C/4G), Bullet (2 Pro/2C/2E/3/3C), PS professional PoE (PS2M/3D/3E/7F/8D/70F), Titan Pro, DK3/DK7, Knight and Versa lines (Dahua `realmonitor` RTSP + ONVIF, `verified: false`).
- **3 deferred** (specs genuinely unpublished): `Bullet 3 Pro`, `PS5E`, `PS8E` (Imou's own spec tabs render "To be announced").

---

## [1.25.0] — 2026-07-05

Full data-quality audit of the **Kedacom** brand (master audit #28) — a **replace-the-whole-brand** case. Net: **12 → 58 cameras** (all 12 removed, 58 real models added, all verified against official `kedacom.com` product pages).

### Removed — 12 fabricated ghosts (the entire prior set)

The existing 12 entries were a made-up 4×3 grid of invented model numbers (`IPC21xx`=dome / `IPC23xx`=bullet / `IPC25xx`=box / `IPC28xx`=PTZ, 3rd digit = megapixels) with a `-HN-S`/`-HN-B`/`-HN-X`/`-HN-PZ30` naming scheme that **is not Kedacom's**. None of the 12 model numbers exist on kedacom.com, and they contradicted real products (the real `IPC2151` is a 1.3MP bullet, not a 2MP dome; Kedacom PTZ is the `IPC42x/44x` family, not `IPC28xx`; real box cameras are `IPC14x`, not `IPC25xx`). Homepage-only sourcing, no `last_verified`, templated specs — a coherent fabricated cluster.

### Added — 58 real, verified Kedacom models

Extracted field-by-field from official kedacom.com product pages across the full catalogue:
- **Semi-domes** (IPC21xx–IPC28xx FN/HN/AN/EN/DN series, LC2110) — ~33 real models: fixed + motorized-varifocal, IR / full-color / Smart Dual Light, 1.3MP–8MP, incl. the `IPC2533-FN-SIR50` 5MP and `IPC2833-FN-SIR50` 4K.
- **Bullets** — `IPC2251-HN` (2MP), `IPC2552-FN` (5MP), `IPC2852-FN` (4K), `IPC2452-HN-PIR` + `IPC2252-HN-PIR` (PIR), `IPC2252-FN-DIR` (Starlight), `IPC2151-AN/BN`, `LC2150-AN` (1.3MP).
- **Box** — `IPC143-HN` (4MP C/CS-mount).
- **PTZ speed domes** — `IPC425-F223/F233/G223-N` (23x/33x, IR 220m, human auto-tracking).
- **Face-capture / recognitive line** (tzfxsxj/rykksxj categories) — 9 models: `IPC2655-Gi7N/Gi4N`, `IPC2855-Gi4N`, `IPC2451-Fi4N`, `IPC442-i405-NP` recognitive PTZ, and `IPC121/123-Ei7N/Fi4N` recognitive boxes (face intelligence exposure, best-shot capture — visible-spectrum, not thermal).

All entries: correct Kedacom RTSP path (`rtsp://…:554/id=0`), ONVIF, complete Frigate/HA/Blue-Iris configs (`verified: false`), `["global"]` markets, `last_verified: 2026-07-04`.

---

## [1.24.0] — 2026-07-05

Full data-quality audit of the **Dahua** brand (master audit #28) — the largest single-brand audit yet: all 155 stored entries verified against official `dahuasecurity.com` product pages and datasheets. Dahua is a legitimate ONVIF/RTSP enterprise brand, so unlike the consumer brands the problem was **fabricated/typo'd model numbers and spec drift**, not fake RTSP. Net: **155 → 134 cameras** (20 removed, 23 re-keyed/renamed to their real SKUs, ~50 corrected). (Stacks on the v1.23.0 5-brand audit.)

### Removed — 20

- **10 ghosts** (model strings that return no official product): `IPC-HDW2831T-AS-PV` / `IPC-HDW2849T1-AS-PV` / `IPC-HFW2849T1-AS-PV` (no 2-series 8MP TiOC "AS-PV" eyeball/bullet — that's the 3-series), `IPC-HDW5842T-ZE-LED` / `IPC-HDW5849T1-ZE-LED` (no varifocal full-color "-LED"), `IPC-HDW7842H-Z4-X` (HDW eyeball doesn't exist — it's the HFW bullet), `IPC-HFW3849E-AS-LED(-S2)` / `IPC-HFW3849E-ZAS-LED-S2` (no 8MP "E-AS-LED"), `IPC-PT8849-A180` (Dahua A180 panoramics are PFW/PDBW, not "PT").
- **10 duplicates**: the fabricated `IPC-HDW3849H-AS-PV` EU/MENA/UK market-split clones, the `IPC-HFW2849S-S-IL` MENA/VN clones, `IPC-PFW5849-A180` (a fabricated 4-sensor build of the real 2-sensor `-E2-ASTE`), plus four wrong-SKU strings that collapse onto entries we already have (`IPC-HDBW2849H-S-IL-S2`→`-E-S-IL`, `IPC-HDBW3849H-ZAS`→`R1-ZAS-PV`, `IPC-HFW5842H-Z4E`→`-Z4HE`, `SD49225XB-HNR`→`XA`).

### Re-keyed / renamed — 23 (real cameras under a fabricated SKU string)

The dataset was riddled with **invented model-number infixes**, each corrected to the real Dahua SKU with accurate datasheet specs:
- **`-H-S`→`-T-S`/`-TM-S`** eyeball group (2241/2441/2449/2849, incl. the India-market variant) — Dahua eyeballs are `-T-S`, not `-H-S`.
- **`-PROX`→`-PRO`**, **`S1`→`T1`**, **`-ZE-LED`/`E-ZAS`→ real**, **PTZ `XB`→`GB`** (`SD6C3432GB-HNR-A-PV1`), and the HDCVI re-keys `HAC-HFW2802E-LED`→**`HAC-HFW2802E-A`** (it's IR Starlight, not full-color) and the fake 8MP `HAC-HFW2849E-A-NI-LED`→ real **2MP `HAC-HFW2249E-A-LED`**.

### Fixed — ~50 cameras

`HDW`/`HAC-HDW` eyeballs mistyped `dome`→`turret`; inflated/wrong IR ranges (e.g. `SD6AL245XA` is 2MP/550m-laser not 4MP/300m-IR; several 3-series bullets 80m→50m); wrong sensor sizes (many 1/2.7"→1/1.8" on WizMind/full-color); a mistyped dual-lens eyeball (`HDW5449H-ASE-D2` dome→dual-lens); full-color LED warm-light range 30→15m; and **~70 placeholder/reseller `sources` replaced with official dahuasecurity.com product pages / datasheet PDFs**. `["global"]` markets + `last_verified: 2026-07-04` applied to all retained entries (regional SKUs keep their market tags).

## [1.23.0] — 2026-07-05

Parallel data-quality audit of **five brands** — **Avigilon, Amcrest, Ring, Arlo, Axis** (master audit #28, issues #37/#36/#35/#33/#31) — every camera verified against official manufacturer sources. Net across the release: **1,730 → 1,703 cameras** (39 removed, 4 re-keyed to real models, 8 Arlo legacy models added, ~129 corrected; brand count unchanged at 69).

### Added — 8 Arlo legacy models

Filling gaps in Arlo's back-catalog, each verified against official Arlo/NETGEAR sources: **Arlo Q** (VMC3040), **Arlo Q Plus** (VMC3040S, PoE), **Arlo (1st Gen)** (VMC3030, 720p), **Arlo Pro** (VMC4030, 720p), **Arlo Pro 2** (VMC4030P, 1080p), **Arlo Go** (VML4030, 4G LTE), **Arlo Essential (1st Gen)** (VMC2020), and the **Arlo Essential Video Doorbell Wired** (AVD1001, the only currently-available one; the rest are `discontinued`). All app/cloud-only (`http`), no bogus RTSP.

### Removed — 35 net (23 ghosts + 16 duplicates, minus 4 re-keys)

- **Amcrest** (24 → 16): worst offender (~46% fabricated). 8 ghost model numbers (`ip8m-2483ew/2496ew/2513ew/2556ew/2577ew` + the 3 re-keyed below), 3 duplicates (`ad410p`, `ip4m-1051b`, `ip5m-t1179ew`). 22/24 entries had cited only the bare `amcrest.com` homepage.
- **Arlo** (29 → 17): 5 ghosts (`security-light` = an LED light not a camera, `solar-panel-cam` = accessory, `pro-5s-4k-ultra`, `floodlight-camera-pro`, `essential-outdoor-3rd-gen`), 7 duplicates (the `pro-5s` au/ca/eu/uk regional cluster, `essential-xl-outdoor`, `pro-4-spotlight`, `wired-doorbell-2nd-gen`).
- **Avigilon** (24 → 18): 4 ghosts (the entire fabricated **H7A line** — no such series exists — plus a fake `h6sl-do-ir-mena` regional SKU), 2 duplicates (`h6a-bullet`, `h6a-do-canada`).
- **Axis** (66 → 61): 4 ghosts (`p5676-le-mkii`, `q3538-ve`, `m3106-ma-mk2`, `m5076`), 1 duplicate (`fa54-mini`).
- **Ring** (25 → 21): 2 ghosts (`alarm-security-cam-pro` = a base-station kit, `outdoor-cam-wired` re-keyed below), 3 duplicates (`indoor-cam-gen2` — its file was misnamed `alarm-outdoor-contact-sensor.json` — `indoor-cam-2nd-gen-uk`, `spotlight-cam-battery-gen2`).

### Re-keyed — 4 ghosts rebuilt as the real product they described

- **Amcrest**: `ip5m-t1190ew` → **IP5M-T1273EW-AI** (5MP NightColor turret); `ip8m-2837ew` → **IP8M-2899EW-AI** (4K 25x PTZ); `ip8m-vt2579ew` → **IP8M-VT2879EW-AI** (4K varifocal turret) — all with real datasheet specs + ONVIF/RTSP Frigate/HA/Blue-Iris configs (`verified: false`).
- **Ring**: `outdoor-cam-wired` → **Outdoor Cam Plus** (real 2024 Retinal-2K family, app/cloud-only).
- (Arlo "Ultimate" was verified **not** a real product — that ghost was deleted, not re-keyed.)

### Fixed — ~129 cameras corrected

- **Ring/Arlo**: confirmed **zero bogus RTSP/ONVIF** (correctly app/cloud-only). Ring Pro line "2K" → 1080p; doorbells retyped `dome` → `doorbell`; Video Doorbell 4 night vision `color` → `ir`; Arlo Go 2 gained its defining `4g` connectivity; several `color` → `ir` night-vision corrections.
- **Amcrest**: indoor pan/tilt cams (IP2M-841B, IP4M-1041W, IP4M-1051) mislabeled as outdoor bullets → corrected; PoE cams relabeled from fabricated "WiFi + spotlight + two-way" back to real PoE/IR specs.
- **Avigilon**: fabricated 24MP-4×6MP-360° multisensor → real 3×8MP/270°; fixed varifocal→fixed lenses; real SKUs restored.
- **Axis**: invented/stale resolutions corrected across the line (P3267 "4K" → 5MP, M3116 "12MP fisheye" → 4MP dome, M2025/M2035-LE "4MP" → 1080p, Q6315 "4MP" → 1080p, Q9307 retyped covert → dome, several P3245 "V/VE" false-IR removed).
- Bare-homepage/reseller `sources` replaced with official product/datasheet URLs brand-wide; `["global"]` markets + `last_verified: 2026-07-04` applied to all retained entries.

---

## [1.22.0] — 2026-07-04

Full data-quality audit of the **Eufy** (Anker) brand (master audit #28) — all 36 stored entries verified against official `eufy.com` product pages and Eufy's RTSP-support documentation, plus 19 missing models added from official sources (a full lineup-coverage pass across eufy.com's current + legacy catalog), then a second-pass re-verification of the doorbell line. Unlike the fabricated-spec brands, Eufy was padded mostly with **regional-listing duplicates**. Net: **36 → 46 cameras** (9 removed, 19 added). (Version stacks on the Hikvision v1.20.0 / Annke v1.21.0 work.)

### Removed

**9 entries**:

- **8 duplicates**: the `SoloCam S340` regional cluster (`-au`, `-ca`, `-ch`, `-eu` — spec-identical to `solocam-s340`, whose `["global"]` tag covers all regions), `solocam-s220-uk` (= `s220-solocam`), `floodlight-e340` (= `floodlight-cam-e340`, both the T8425), `homebase-s380-cam-s330` (= `eufycam-3c-2k`), and `eufycam-s330-pro` (= `eufycam-3-pro`, same SKU T88711W1).
- **1 ghost**: `homebase-3-s380-cam-e340` — no standalone battery "eufyCam E340 dual-lens" exists ("E340" belongs only to the Video Doorbell and Floodlight Cam).

### Added

10 current models that were missing from the dataset, each verified against official eufy.com pages:

- **eufyCam S3 Pro** — 2024 flagship: 4K MaxColor Vision full-color, radar + PIR, battery/solar, HomeKit Secure Video; RTSP-capable via HomeBase 3.
- **eufyCam S4** — 2025 first wireless 3-lens hybrid (fixed 4K bullet + dual 2K PTZ, 8x zoom, bullet-to-PTZ tracking).
- **SoloCam E30** — 360° pan/tilt solar battery 2K cam with AI auto-tracking.
- **Indoor Cam E30** — 4K 360° pan/tilt indoor/pet cam with HomeKit (distinct from the 2K Indoor Cam E220).
- **Indoor Cam C220** — 2K 360° pan(360°)/tilt(75°) plug-in indoor cam with on-device person/pet/crying detection + auto-tracking (distinct from the E220 and fixed C120).
- **4G LTE Cam S330** — cellular (4G LTE) battery/solar pan-tilt cam for off-grid sites — the dataset's first `4g`-connectivity camera.
- **Floodlight Cam E30** — hardwired 2K dual-lens 360° pan/tilt floodlight (distinct from the wireless 3K E340).
- **Wall Light Cam S100** — wired outdoor 2K camera with an integrated 1200-lumen wall light, dual-PIR motion, color night vision, 105 dB siren.
- **Video Doorbell C30** — 2025 budget 2K (16:9) battery-only doorbell; local microSD, no HomeKit.
- **Video Doorbell C31** — 2025 budget 2K (4:3 head-to-toe) doorbell, removable battery + hardwire option enabling 24/7 recording and 5s pre-roll.

All added as app/cloud-only (`http`) except eufyCam S3 Pro (RTSP via HomeBase); `["global"]` markets + `last_verified` set.

### Re-verified (doorbell second pass)

The four Eufy video doorbells were re-checked field-by-field against their official spec pages:

- **Video Doorbell E340** — hardwire spec corrected `8-24 VAC` → **`16-24 VAC (10 VA)`** (+ 19V 0.6A DC adapter option); its dual-light **color** night vision confirmed accurate.
- **Video Doorbell S330** & **Video Doorbell Dual** — night vision corrected **`color` → `ir`** (official spec: "Infrared-Enhanced Night Vision", 4 IR sensors, black-and-white); added a product-spec source to the Dual (previously cited only the RTSP FAQ).
- **Video Doorbell S220** — confirmed accurate (single-cam 2K, app/cloud-only, no changes).

### Added — lineup coverage pass

A model-by-model coverage check against Eufy's full catalog (current + legacy) surfaced 9 more real, distinct products, each verified against official eufy.com / service.eufy.com pages:

- **eufyCam 2** (T8114) — original 1080p HomeBase battery cam; RTSP via HomeBase.
- **eufyCam 2C Pro** (T8142 / "eufyCam S220") — 2K spotlight battery cam; RTSP via HomeBase.
- **eufyCam E** (T8112) — 2018 original 1080p battery cam; app-only. `discontinued`.
- **eufyCam E40** (T8144121) — 2K MaxColor built-in-solar HomeBase cam; **distinct from SoloCam E40** (HomeBase-required, IP66 vs standalone IP65).
- **SoloCam E42** (T8173) — 2025 4K pan/tilt solar cam with license-plate/face recognition; distinct from the fixed 2K SoloCam E40.
- **Indoor Cam C210** (T8419) — 1080p 360° pan/tilt plug-in indoor cam (sits below the 2K C220).
- **Outdoor Cam E220** (T8441Z21 / "Outdoor Cam Pro" / "Solo OutdoorCam C24") — 2K wired outdoor bullet with RTSP-to-NAS; distinct from the Floodlight Cam E220 and the 1080p Outdoor Cam E210.
- **Floodlight Cam 1080p** (T8420) — 2019 original wired floodlight cam; app-only (eufy floodlights don't support RTSP). `discontinued`.
- **Floodlight Cam 2K** (T8424) — 2500-lumen wired floodlight cam; distinct from the "Floodlight Cam E 2K" (E220 / T8422, 2000 lm). `discontinued`.

RTSP added only where confirmed on Eufy's official RTSP-support docs (eufyCam 2, 2C Pro via HomeBase; Outdoor Cam E220 via app-enabled NAS/RTSP), each with `configs.frigate.verified: false` (untested). C210's RTSP was community-sourced only, so it ships app/cloud-only (`http`). `["global"]` markets + `last_verified` on all.

**Alias merges (duplicates, not new entries):** "Indoor Cam 2K" (T8400) folded into **Indoor Cam C120** (its current name); "Outdoor Cam C22" (T8442) folded into **Outdoor Cam E210** (same SKU).

### Fixed — mislabeled eufyCam 3-series + E210 RTSP

The coverage pass exposed three errors in existing entries, now corrected against official sources:

- **`eufycam-3-pro` → `eufycam-3`** — there is no official "eufyCam 3 Pro"; the entry's own source URL is the **eufyCam 3 (S330)** page. Renamed to *eufyCam 3* (alias *eufyCam S330*), replaced the unverifiable SKU `T88601D4` with the real ones (T8160 / T81601W1 / T88711W1), corrected `release_year` 2023 → **2022**, and dropped an unverified aperture value.
- **`eufycam-3c-2k` → `eufycam-3c`** — the real eufyCam 3C (S300) is **4K / 8 MP, not 2K**; corrected resolution to 4K UHD (3840×2160), replaced the bogus SKU `T8870` with the real ones (T8161 / T8161321 / T8882121), fixed `release_year` 2024 → **2022**, and renamed to *eufyCam 3C*.
- **Outdoor Cam E210** — added the (officially confirmed, previously missing) `rtsp` protocol + complete Frigate/HA/Blue Iris configs (`verified: false`), and upgraded its lone Amazon source to two official eufy.com references.

### Fixed

27 real cameras verified/corrected against eufy.com. The central theme was **RTSP/ONVIF accuracy** — each camera cross-checked against Eufy's official RTSP-support list (RTSP is served via a HomeBase, not the camera):

- **RTSP corrected**: added the (officially confirmed but missing) `rtsp` on `eufyCam 2C`, `Floodlight Cam 2 Pro`, `eufyCam 3C`, and the `Garage-Control Cam`; **removed unsupported `rtsp`** (+ the misleading Frigate configs) from `Video Doorbell Dual` and `Indoor Cam S350`.
- **Spec corrections**: `Outdoor Cam E210` is a wired 1080p camera, not battery/2K; `SoloCam S340` is 3K-wide + 2K-telephoto hybrid-zoom pan-tilt, not "4K"; `Video Doorbell S330` is a 2K dual-cam wired unit, not 4K single-lens; `Video Doorbell S220` retyped `dome` → `doorbell`; `Indoor Cam Mini` retyped `dome` → `ptz` (2K pan-tilt); `garage-cam-s330` is the real **Garage-Control Cam E110**; multiple color→ir night-vision, IP67→IP65, and battery→wired power corrections; unverified HomeKit claims removed brand-wide; `Floodlight Cam 2 Pro` 5MP→3MP.
- Market tags (`["global"]`) added to all 27; `last_verified: 2026-07-04` set.

### Changed

- Counts: Eufy 36 → 46 (net +10 after removals/additions); `last_verified: 2026-07-04` across the brand. See the README "By the numbers" for current dataset-wide totals.

---

## [1.21.0] — 2026-07-04

Full data-quality audit of the **Annke** brand (master audit #28) — all 23 entries verified against official `annke.com` product pages. Annke OEMs Hikvision hardware, and the dataset had the same fabrication pattern seen elsewhere. Net: **23 → 13 cameras**. (Version stacks on top of the Hikvision v1.20.0 work.)

### Removed

**10 entries** (nearly half the brand):

- **7 ghost models** with no product on annke.com: `C800 WiFi` and `C800X WiFi` (both cameras are PoE-only — no WiFi variant exists), `W800` (no such camera; WS800 is an NVR system), `AC800P` (no such PTZ — Annke's PTZ line uses CZ/ACZ/CPT naming), `C700` (no such C-series model), `CR200`, `CR400` (both 404, zero footprint).
- **1 duplicate**: `C800 PoE Bullet` — same SKU as `C800 (Bullet)`.
- **1 unverifiable/likely ghost**: `I91BW` — no such model in Annke's real I91B* 4K bullet family.
- **1 non-camera**: `N48POB Kit` — an 8-channel PoE **NVR system bundle**, not a single camera.

### Fixed

12 real cameras corrected against official annke.com pages. Most serious:

- **`NC400`** was stored as an IR **dome**; it's actually the **NightChroma NC400 full-color PoE bullet** (type dome→bullet, night_vision ir→color, added f/1.0 lens + sensor; marked discontinued).
- **`WZ500`** was stored as a wired **PoE** camera; it's a **WiFi Tuya-based 5MP 20x PTZ** (connectivity ethernet→wifi, power poe→dc, night_vision ir→hybrid dual-light).
- **`AC400`** mistyped bullet→**dome**; **`AC500`** resolution corrected 4:3 → 16:9 3K; **`AC800`**/**`C1200`** wrong sensor + IR range; **`C800`** family (Bullet/Turret/C800X) sensor `1/2.7"`→`1/2.4"`/`1/1.8"` and FOV (diagonal mislabeled as horizontal); **`I61DQ`** dual-lens resolution + hybrid light.
- **`NightChroma NCM800`** was a wrong model name — corrected to the real **NightChroma NC800** and the file/id renamed `ncm800` → `nc800`.
- The WiFi doorbell (`video-doorbell`) confirmed correct as app/cloud-only with **no** RTSP/ONVIF (exact SKU still unconfirmed — flagged, not changed).

### Changed

- Market tags (`["global"]`) added to all 13 surviving Annke cameras; `last_verified: 2026-07-04` set on the 12 verified.
- Counts: total 1,722 → 1,712, Annke 23 → 13. Resolution tiers 4K/8MP+ 518 → 511, 4–5MP 728 → 725, 1080p–2MP 447 (unchanged); PoE-wired 1,179 → 1,171, integration-configs 1,315 → 1,305. Brand count unchanged at 69.

---

## [1.20.0] — 2026-07-04

Eight Hikvision cameras added, each populated field-by-field from its **official Hikvision datasheet**. Net: **150 → 158 Hikvision cameras**.

### Added

- **DS-2CD1027G2H-LIU(F)** — 2MP ColorVu Smart Hybrid Light network bullet (F1.0, IR + white light up to 30m, built-in mic; value series).
- **DS-2CD1023G0E-I** — 2MP EXIR economic network bullet (H.265+, IP67, no SD slot).
- **DS-2SF7C425MXG2/LM-EL** — DeepinViewX TandemVu 7C: fixed 6MP panoramic + 4MP 25x DarkFighter PTZ speed dome, 400m IR, large-model AI perimeter protection, LPR, PoE++ 90W. One entry covers the `-EL` / `-ELW` / `-ELY` (NEMA 4X anti-corrosion) / `-ELWY` SKU variants (identical camera spec, differing only in coating/hardware options).
- **5 Turbo HD (HD-TVI analog) 2MP bullets** — `DS-2CE16D0T-IT3E` (EXIR 40m, PoC), `DS-2CE16D0T-ITFS` (EXIR 30m, 4-in-1, built-in mic), `DS-2CE16D0T-EXIF` (EXIR 20m, 4-in-1), `DS-2CE16D0T-VFIR3E` (varifocal 2.8-12mm, PoC, IK10), and `DS-2CE16D0T-LXTS` (ColorVu Smart Hybrid Light, two-way audio over coax). Modeled as analog: `coax`, no protocols/configs.

### Changed

- Counts: total 1,754 → 1,762, Hikvision 150 → 158. Resolution tiers and other "By the numbers" stats recomputed (and stale prior figures corrected).

---

## [1.19.1] — 2026-07-04

Hikvision data-quality patch — 14 corrections from a targeted audit (Hikvision model-number decode + internal-consistency checks), each **verified against official Hikvision datasheets/product pages**. Field-level fixes only; no cameras added or removed.

### Fixed

- **Night-vision type (3)** — `DS-2CD1143G2-LIUF`, `DS-2CD1153G2-LIUF`, `DS-2CD1183G2-LIUF`: Smart Hybrid Light (LIUF) models typed `ir` → corrected to `hybrid` (IR + white supplement), matching their own siblings/regional variants.
- **Form factor (7)** — `DS-2CD2367G2-L`, `DS-2CD2386G2-I`, `DS-2CD2386G2-ISU/SL`, `DS-2CD2386G2-IU` (dome → **turret**; 23xx is Hikvision's turret family); `DS-2CD2083G2-I`, `DS-2CD2087G2-SU` (dome → **bullet**; confirmed "Fixed Bullet" on Hikvision datasheets); `DS-2CD2726G2-IZS` (bullet → **dome**; "Motorized Varifocal Dome"); `DS-2CD6365G0E-IVS` (panoramic → **fisheye**; "Network Fisheye Camera").
- **Resolution (2)** — `DS-2CD6944G0-IHS`: 8 → **16MP** ("180° Stitched 16MP PanoVu", four sensors); `DS-2DE2A204IW-DE3/W`: 4 → **2MP** (max 1920×1080; the `-404` variant is the 4MP one).
- **Connectivity (1)** — `DS-2CD2443G2-IW`: the `-IW` cube is WiFi — added `wifi` to `connectivity`.
- `last_verified: 2026-07-04` set on all 14 corrected entries.

### Notes

- Flagged for maintainer review (not changed): **`DS-2CD2427G2H-LI(U)`** — no such Hikvision SKU exists; its stored spec (4MP hybrid dome, 1/1.8") matches the real `DS-2CD2147G2H-LIU`, so the model number is likely mistyped. Left as a rename-vs-remove decision.
- Patch release on top of the v1.19.0 audit (Reolink + Hanwha).

---

## [1.19.0] — 2026-07-04

Large data-quality release: full re-audits of the **Reolink** and **Hanwha** brands against official manufacturer sources (master audit #28), plus new models added from official datasheets. Net across the release: **1,754 → 1,722 cameras** (brand count unchanged at 69).

### Reolink — full brand re-audit (122 → 116 cameras)

All 122 stored Reolink cameras re-verified against official `reolink.com` product pages, datasheets, and support articles. 7 removed, 1 new model added.

- **Added** — **Argus Solar**: newly-released (2026) 5MP battery/solar wire-free camera, dual-band Wi-Fi 6 (2880×1616, 1/2.7" CMOS, f=3mm F1.6, 6500mAh, IP67, two-way audio); cloud/battery-only, no RTSP/ONVIF.
- **Removed** — 1 ghost (`RLC-823A v2`, no such product) and 6 duplicate regional listings (`RLC-823A` AU/CA/CH/EU/MENA, `RLC-810A` India); their `markets[]` were merged onto the base `RLC-823A`/`RLC-810A` first, so no market-filter coverage was lost.
- **Fixed** — misfiled `RLC-830A-v2` was actually the **RLC-840A** (renamed); fabricated zoom lenses (`RLC-812A/824A/842A`); fabricated RTSP/ONVIF + Frigate configs on cloud-only/NVR-only cameras (B/D-series add-ons, Argus battery line) and over-claimed ONVIF on several wired models; wrong `type` (Argus 4 Pro → dual-lens, RLC-423/E1 Outdoor → ptz, RLC-8xx domes mislabeled turret); wrong resolution/stale hardware (RLC-511WA "4K"→5MP, E1 Zoom 5MP→8MP, Argus Eco 2→3MP); wrong booleans (RLC-520/522/842A mic, E1 Outdoor two-way audio); plus systemic sensor/FOV/IR/microSD drift across the brand.

### Hanwha — full brand re-audit + additions (71 → 45 cameras)

Every Hanwha camera verified against official Hanwha datasheets/product pages; market tags added brand-wide. **38 fabricated entries removed** (over half the original brand), **~29 real cameras corrected**, and **12 real cameras added** from official datasheets.

- **Removed — 38 ghosts.** Consistent fabrication template: Hikvision-style specs (2.8-12mm F1.4 lenses, 50m IR, 256GB SD, "ColorVu" branding) pasted onto invented Hanwha model numbers. Families: fake "9300"/"A9300"/"9302" P- and X-series (`PNO-9300R`, `PND/PNO/PNV-A9300*`, `XNO-9300R/9302R`, `XNV-9300(+MENA)/9302R`, `PNV-9300RV`); fake Q-series 4K (`QND/QNO/QNV-9080R`, `QNO-8090R`, `QND-C9083R`); fake "Gen 2"/"V2"/suffix variants (`XNO/XNV-A9084R (Gen 2)`, `XNV-A9084R-LVE-3` (hid a fake "PNB-A9001RV Gen 2"), `XNV-9080R-V2`, `XNV-8080RSZ/RZ2`, `XNV-8080R-KR`); fake T-series (`TND/TNO/TNV-C8083R`); fake PTZ (`QPT-7230`, `QPT-9300RWX`, `QPTZ-8300HN`, `ruggedized-ptz-wisenet9`); fake AI domes (`QNV-A9402R(+WI)`); plus `AND-L7082R`, `QNO-A9400R`, `XNV-A9400R`, `XNV-C9300RW`, `XPT-A9401RW`.
- **Corrected — ~29 real cameras.** Highlights: `XNO/QNO/QNV-C9083R` stored as 4MP "ColorVu" → real 4K IR; `XNV-8093R` was a telephoto AI dome, not a wide fixed dome; `PNM-9000VQ`/`PNM-9322VQP` multisensors had fabricated IR/AI; `XNO/XNV-A9084R` confirmed as real Wisenet 9 models; `QNV-8080RB` reclassified bullet → dome; `XNP-9300RW` corrected (sensor/FOV/power/dimensions); `PNO/PNV/PND-A9081R(V)` and `PNB-A9001` normalized/rewritten from a fabricated "Gen 2" state to real datasheet specs; brand-wide Q-series lens/IR/storage/power cleanup.
- **Added — 12 real cameras** from official datasheets: `XND-A9085RV`, `XNV-A9084RS`, `QNE-C8013RL`, `QNE-C9013RL`, `ANE-L6012R`, `PNM-C9022RV`, `PNM-9031RV`, `TNV-C7013RC`, `TNV-8011C`, `PND-9080R`, `PNM-C16083RVQ`, `PNM-C34404RQPZ` (the last a 4K 4ch PTRZ + 2MP 40x PTZ AI combo).
- **Market tags** added to all 45 surviving Hanwha cameras (`["global"]`, with verified regional variants keeping `["KR","global"]` / `["AE","SA","MENA"]`).

### Release totals

**1,722 cameras / 69 brands.** Resolution tiers: 4K/8MP+ 518, 4–5MP 728, 1080p–2MP 447. PoE-wired 1,179, WiFi 474, battery/wire-free 184, integration-configs 1,315.

---


## [1.18.0] — 2026-07-03

Full data-quality audit of the Ubiquiti brand (issue #40 pattern, part of the master audit #28) — all 26 UniFi Protect cameras re-verified against official sources.

### Removed

- **1 ghost model**: `G4 Dome Mini` (`UVC-G4-DOME-MINI`) does not exist anywhere on Ubiquiti's site or in search results. Its stored specs (2688x1512, 4MP) exactly matched the real `G4 Dome` (`UVC-G4-DOME`), which was missing from the dataset entirely — replaced the ghost entry with the real product's full official spec (net camera count unchanged).

### Fixed

Every camera re-verified against `techspecs.ui.com` and/or `store.ui.com`, both fetchable directly for this brand (no PDF-export workaround needed, unlike ACTi). Corrections found, most serious first:

- **`G6 PTZ`**: stored data was almost entirely fabricated — a single-sensor 22x optical zoom camera with a 150m IR range. The real G6 PTZ is a dual-sensor (wide + tele) 10x hybrid zoom design with a 30m IR range; sensor size, both lens focal lengths, and FOV were all wrong.
- **`AI Theta Pro`**: stored as a fabricated 4-sensor 24MP 360° multisensor camera. The real product is a single 8MP-sensor hub + separate 180° fisheye lens module — not 360°, not multisensor.
- **`AI Bullet`**: stored as 8MP/4K with 3x optical zoom and 60m IR. Real product is a 4MP/2K fixed-lens camera with 25m IR, apparently conflated with a different AI-tier model.
- **`AI 360`**: resolution corrected from a fabricated 3840x2160 (4K) to the real 1920x1920 (1:1 fisheye) output; IR range and IP rating also corrected.
- **`G4 Doorbell Pro`, `G4 Doorbell`**: resolution fabricated on both (2688x1512 and 2560x1920 respectively; real spec on both is 2MP/1600x1200). `G4 Doorbell Pro`'s IP rating also corrected `IP55` → `IPX4`, and clarified it has no native PoE port (requires an optional adapter accessory).
- **`AI DSLR`**: sensor format and lens mount both wrong — stored as a 1" sensor with a C/CS lens mount; real is a Four Thirds sensor with a Micro Four Thirds mount, shipping with Olympus M.Zuiko PRO lenses.
- **`AI Pro`, `AI Pro White`**: sensor (`1/1.2"` → `1/1.8"`), lens (`2.8-12mm F1.4` → `4.1-12.3mm F1.53-3.3`), zoom ratio (`4x` → `3x`), IP rating (`IP66` → `IP65`), and IR range (`50m` → `25m` baseline, up to 40m with the optional Vision Enhancer accessory) all corrected. Confirmed AI Pro White is a color-only variant of AI Pro (identical spec) before mirroring the correction across both entries.
- **`G5 Pro`**: sensor size (`1/1.8"` → `1/2"`), lens focal length (`2.8-12mm` → `4.1-12.3mm`), IP rating (`IP66` → `IP65`), and IR range (`30m` → `25m` baseline) corrected.
- **`G5 Dome Ultra`**: resolution corrected from a fabricated 8MP/4K to the real 4MP/2K; tamper rating corrected `IK10` → `IK06`; IP rating and audio capability both had no confirming row on the official spec sheet and were removed rather than assumed from sibling models.
- **`G5 Bullet`**: IP rating corrected `IP66` → `IP55`; IR range corrected `25m` → `9m`.
- **`G5 Turret`, `G5 Turret Ultra`**: IP ratings, IR ranges, and tamper-resistance ratings (`IK08` → `IK04`) corrected across both models.
- **`G4 Instant`**: lens (`2.3mm F2.0` → `2.8mm F1.6`) and IP rating (`IP20` → `IPX5`) corrected — `IP20` understated this camera's actual splash resistance by a full rating class.
- **`G3 Bullet`**: had an `IP67` rating that actually belongs to its sibling `G3 Pro` — the Bullet's own official datasheet has no weatherproofing row at all. Also removed unconfirmed IR-range figures on `G3 Bullet` and `G3 Pro` that turned out to be the optional IR Range Extender *accessory's* rated distance, misattributed to the base camera.

### Changed

- Widespread pattern across nearly every G5 and AI-tier model: IP ratings, IR ranges, sensor sizes, and lens specs were plausible-looking but did not match official sources — the same failure mode found in the ACTi audit and other brands per the master tracking issue (#28).
- Full spec backfill (sensor, lens, power, dimensions, weight, IP rating, video codecs/FPS, audio, operating temp) applied across all 25 corrected entries.
- Database resolution-tier counts shifted slightly (several models dropped from 8MP to their real 4MP spec): 4K/8MP+ 535 → 531, 4-5MP 745 → 747, 1080p-2MP 473 → 475. Total camera count and brand count unchanged.

---

## [1.17.2] — 2026-07-03

RTSP/ONVIF protocol confirmation pass across the entire ACTi brand (follow-up to 1.17.0/1.17.1), plus 1 new camera and several data-quality fixes surfaced during verification.

### Added

- **E815** (5MP outdoor zoom dome), sourced from an official printed ACTi datasheet (doc rev. 150610) — confirmed RTSP + ONVIF.
- Used ACTi's official published specifications for the majority of this pass, instead of manual per-model PDF exports.

### Changed

- **RTSP + ONVIF now explicitly confirmed for 93 of 119 ACTi cameras** (up from a handful at the start of this pass), each cross-referenced against an official ACTi source (`?tab=specifications` page or a downloadable PDF datasheet) requiring an explicit `Network Protocol & Service` list containing RTSP *and* an `ONVIF Compliant` row — never inferred from one without the other.
- Full spec backfill (sensor, lens, power, dimensions, weight, IP rating, video codecs/max fps, audio, detection range, ONVIF profile list) applied across effectively the whole brand, regardless of protocol-confirmation outcome.
- **20 cameras remain genuinely unconfirmed**, each with the specific reason recorded in its `features`: 11 have ONVIF but no RTSP row (`A371-P2`, `A372`, `A372-P1`, `A374`, `A374-P1`, `A570-P1`, `A570-P2`, `A810`, `Q711`, `Q75`, `Z413-P1`), 3 have RTSP but no ONVIF row (`Q120`, `Q121`, `VMGB-370`), and 6 have neither documented (`A432`, `A432-P1`, `A973`, `Q170`, `Z64`, `Z914`). 12 of the 20 were additionally cross-checked against a second, independent official source (a downloadable PDF datasheet distinct from the specifications-tab widget) — all returned the same result, confirming this isn't a gap in the widget, it's a genuine gap in ACTi's own published documentation for these specific models.
- The 6 genuinely-analog Y-series cameras (`Y31`, `Y32`, `Y35`, `Y55`, `Y71`, `Y72`) correctly retain no `protocols` field — not applicable over coax.

### Fixed

- **Bug: `video.max_fps` extraction was picking the highest FPS value anywhere in a camera's frame-rate table**, but the schema defines the field as "Max FPS at highest resolution" — a different (usually lower) number for cameras whose fps drops at their top resolution tier. Corrected across every camera processed in this pass.
- **`A973`, `Z64`**: had been marked RTSP+ONVIF confirmed in an earlier round of this audit without an actual `Network Protocol & Service` row ever being checked for either model — corrected to unconfirmed on cross-verification against the official specification (ONVIF-only, same pattern as several other models in this pass). `Z64`'s official PDF datasheet does contain the string "RTSP", but only inside a `Security` row (`HTTP/RTSP/ONVIF(WSSE)` authentication schemes) rather than an explicit protocol list — noted, but not treated as sufficient confirmation.
- **`Z416`, `Z722`, `Z84`**: IP rating corrected `IP67` → `IP68` (repeat confirmation from the live spec page); `Z722`'s operating temperature widened `-30~60°C` → `-40~60°C` to match the official sheet.
- **`Q170`**: IP rating reconciled after conflicting across three checks (`IP68` web page → `IP67` dated PDF datasheet → `IP68` web page again, re-checked) — settled on `IP68` given the live page confirms it twice against a single older PDF; still has no protocols documented on any of the three sources checked.
- **15 cameras** (`A416`, `A820`, `A88`, `B416`, `B76A`, `I96`, `I98`, `KCM-5611`, `Q550`, `Z47`, `Z49`, `Z714`, `Z810`, `Z812`, `Z86`) were sitting on a much thinner, pre-audit-standard data shape (legacy `storage` object, third-party reseller-site sources, no `configs` block, generic feature bullets) — refreshed to the full spec depth used throughout the rest of this audit.

---

## [1.17.0] — 2026-07-03

Full data-quality audit of the ACTi brand (issue #40 pattern, part of the master audit #28), plus 10 new cameras.

### Added

- **10 new cameras**, all sourced from official ACTi datasheet PDFs: Z810, Z714, Z812, A820, Z86 (domes), Q550 (dual-lens), Z47, Z49 (bullets), I98 (PTZ), Z722 (turret).
- **58 more new cameras** from a full sweep of ACTi's High Resolution Cameras, New Products, and Thermal Cameras listing pages: cube/bullet/dome/turret/hemispheric/multi-imager/PTZ models across the 8MP+ line (36 cameras: E14, E16, A315/A421/A424/Z318/Z325/Z429/A432/A432-P1/Z310, A78/A817/Z913/A822/Z818/E816, Z56/Z64, A711/B511A/A317, Q450/Q711/Q75/Q83/Q84, A952/A959/K958/Z954/A981/A962/Z953/Q992/K9001); the newest-launched line (37 cameras: A214, J41/K31/K31-P1/K41/B412-K1/K32/K42/Z413-P1/Z411/A412/K33/K43/Z332, K71/K81/Z914/K72/K82/Z724/A828/K73/K83/A810, Z510/Z512/A573/A573-P1/A573-P2, A966/A982/Z959/K953/A957/K954, Q120/Q121); and 21 well-specced bi-spectrum thermal+visible cameras (A371/-P1/-P2, A372/-P1, A374/-P1, VMGB-359/-P1/370/371, A570/-P1/-P2, A972, A973, Q170, Q981, Q982 family) out of a larger thermal line -- ~17 thermal models with only a marketing blurb (no full spec table) were skipped, as were 2 body-worn cameras and several NVR/recorder hardware entries (out of scope for a camera database). Protocols/power/dimensions are largely unconfirmed for this batch since these are comparison-page summaries, not full datasheets, and are left unset rather than fabricated.

### Fixed

- **6 entries had substantially wrong core specs, not just missing fields**: `A416` (stored as 2MP/50m IR/802.3af; real spec is 4MP, IR 85m, High PoE 802.3at), `A88` (stored as a 5MP bullet with audio; real product is a 3MP Mini Zoom Dome — wrong form factor entirely — with no built-in audio), `B416` (stored as 8MP/4K; real spec is 2MP with a 30x zoom lens, and the product is discontinued), `Z84` (stored as 2MP fixed-lens with 15m IR; real spec is 4MP with a 4.3x zoom lens and 40m IR — also fills the originally-missing `ip_rating`), `Z416` (stored as a 2MP dome; real product is a 5MP bullet with 12x zoom and 100m IR).
- **2 ghost model numbers renamed to their real products**: `I68` → `I96` (no such model as "I68" exists; I96 is the closest real match, with a corrected IR claim — I96 has no IR LED at all, it relies on Extreme Low Light Sensitivity), `Q416` → `B76A` (no such model as "Q416" exists; B76A is the closest real match, corrected IR range 10m → 20m and IP66 → IP68).
- **Y55 was initially misjudged as a nonexistent ghost** (absent from ACTi's current camera matrix, zero datasheets, zero retailer listings, zero Wayback Machine snapshots) — a live acti.com screenshot proved it's real, a newly-launched IP68 refresh of Y71 not yet indexed anywhere else. Corrected with the real spec instead of deleting.
- **Backfilled the analog Y-series** (`Y31`, `Y32`, `Y35`, `Y71`, `Y72`) with lens, field of view, video, operating temperature, and protocols, confirmed via the official Y71 datasheet and cross-checked retailer listings for the 5MP variants — all are analog-only with no RTSP/ONVIF (`protocols: []`).

### Changed

- ACTi: 14 → 118 cameras (68 new, 6 corrected, 2 renamed).
- Database now covers **1,753 cameras** across **69 brands**.

---

## [1.16.0] — 2026-07-01

Full data-quality audit of the Lorex brand (issue #40, part of the master audit #28), plus 3 new cameras from Lorex's professional "Connect X" line.

### Added

- **X5 4K PoE Turret / X5 4K PoE Bullet** (CNE01P series) and **X3 4K Dual-Lens Turret** (CNU01P-1SW-AB1): verified against official Lorex spec-sheet PDFs (the product pages themselves are marketing-only). All three explicitly confirm ONVIF + RTSP in their datasheets ("Interoperability: ONVIF, RTSP") — a notably more open professional-tier line than the existing E-series, which had no such official confirmation.
- **V5 4K PoE Bullet / V5 4K PoE Turret** (CN502A series, status: announced — official page shows pre-order, ships mid-July) and **X PTZ 4K** (CNX01P-DPW-AB1, a true 30x optical zoom PTZ dome, 7–210mm motorized lens, IR range up to 250m): also verified against official spec-sheet PDFs, also ONVIF + RTSP confirmed.
- **V3 4K PoE Turret** (CN301A series) and **U3 2K+/4K PoE Turret + Bullet** (CN201/CN251 series, 4 SKUs): confirmed CN201 is the 2K+ (5MP) tier and CN251 is the 4K (8MP) tier of the same "U3" line — Lorex's own datasheet PDF headers have a copy-paste labeling quirk, but the spec tables are unambiguous. The U-series has only a confirmed microphone, no speaker/two-way talk, unlike the V-series/X-series.
- **11 more cameras found via a full sweep of Lorex's IP camera collection page**: **X3 4K PoE Turret/Bullet with Motorized Varifocal** (CNE01P series, ONVIF+RTSP confirmed via datasheet) and **V3 4K PoE Bullet** (CN301A series, ONVIF+RTSP confirmed, bullet counterpart to the already-added V3 Turret); **LNE9242B/LNB9242B** (Nocturnal N3 dome/bullet pair, listen-in audio only, no RTSP/ONVIF documented); **E920SB/E920SD** (Classic 4K+/12MP bullet/turret — official page has no full spec table, added with only the handful of confirmed fields); **E872SB** (Classic 4K Dual-Lens) and **E871AB** (H20 Halo Dual-Lens) — identical specs on every confirmed field (same lens, FOV, night vision, power, dimensions, weight), strongly suggesting shared hardware sold under two series names, added as separate entries per the twin-SKU precedent from the EZVIZ audit; **E842CDB/E842CAB** (A14 dome/bullet, listen-in audio only).

### Removed

- **3 ghost/mislabeled entries**: `4KLTE` (fabricated — Lorex has no cellular/LTE camera product at all), `E892CD` (no matching real SKU — Lorex's E892 line is E892AB/E892DD, neither of which matches the stored spec), `LNR6100` (mislabeled — confirmed to be an 8-channel NVR, not a turret camera; "LNR" is Lorex's NVR-line prefix).

### Fixed

- **Renamed 8 entries to their correct official model numbers**: `2KPTZ`→`F461AQD-E` (also corrected: no battery/solar exists for this model, it's AC-adapter only; IP65→IP66; wrong storage max), `F861AS`→`F861ASD` (missing trailing "D"), `W462AQ`→`W462AQC-E` (missing suffix; also gained confirmed ONVIF Profile S support, corrected from http-only), `W882ASD`→`W881AAD` (W882ASD doesn't exist — replaced with the real matching product). Dropped the misleading "-canada" id suffix on 4 entries confirmed **not** Canada-exclusive (same model sold in the US under the same number): `B862AJ`, `W482CAD`, `LNB9292B`, `LNE9292B`.
- **`W461ASC`** previously held an entirely different product's spec (was: outdoor battery+solar spotlight bullet; is actually: indoor AC plug-in camera) — fully rewritten from the real official page.
- **Fabricated RTSP/ONVIF/Frigate config removed from the `B862AJ` doorbell** — official FAQ and spec sheet make zero mention of local streaming, only the Lorex Home app/Fusion cloud ecosystem.
- **Downgraded RTSP/ONVIF to unconfirmed** (`protocols: []`) on the E-series PoE line (`E841CD`, `E891AB`, `E893AB`, `E896AB`) — Lorex's own help center has no RTSP/ONVIF mention for any of them; the widely-used Dahua-OEM RTSP path is a community pattern, not manufacturer-documented. Kept protocols on the Nocturnal N3/N4 line (`LNB9292B`/`LNB9393`/`LNE9292B`/`LNE9393`), where official Lorex support docs do confirm ONVIF/RTSP.
- **Audio capabilities were significantly overstated** on several PoE cameras (`E841CD`, `LNB9292B`, `LNB9393`, `LNE9292B`) — corrected from "full two-way" to the real mic-only or no-audio-at-all spec.
- **`E891AB`'s night vision was wrong**: stored as IR-only, but the model explicitly supports color night vision per its own spec sheet.
- Confirmed `LNB9292B`/`LNE9292B` ("N3") and `LNB9393`/`LNE9393` ("N4") are genuinely distinct product generations, not duplicates — kept as 4 separate entries with corrected generation-specific specs.
- Fixed several field-of-view axis-conflation errors across the brand (diagonal vs. horizontal figures swapped or blended).

### Changed

- Lorex: 21 → 40 cameras (-3 ghosts, +22 new).
- Database now covers **1,649 cameras** across **69 brands**.

---

## [1.15.0] — 2026-07-01

Full data-quality audit of the EZVIZ brand (issue #39, part of the master audit #28), plus a complete sweep of EZVIZ's official product category page to close every coverage gap.

### Added

- **66 new EZVIZ cameras**, each verified against an official ezviz.com product page before adding: H4, C3TN, C3TN 2K (retail-branded "EZVIZ OutPro"), C8c 4K (R210), C9c Dual 3K, C90 Dual 2K+, EB5 4K, CB5 4K, BC1c 4K, eLife 2K+, CB3/EB3 (AOV Version), CB8/HB8/CB8 Pro/HB8 Pro/CB8 Lite 4K/HB8 Lite 4K, HB90/CB90 Dual Kit, TY1 G1 2K, C60p Dual Mix 2K, E6, H6, C1C-B, H1c, C6c 2K, C6N G1 4K, C6N Pro 2K, H6c G1 4K, C7 Dual, CP1 Pro, TY1 Pro, H6c Pro, H6c, H7c/TY7 Dual 2K+, H3 2K, H3c Color, H8c Pro 4K (R210), H8c Pro 2K, H90 Dual 2K+, H9c Dual 3K/4G, H80f Multi 2K+, H80x Dual, H8x 2K+, EL3, LC3, H5/H8c/H8c Pro 4G, HB90x/CB90x Dual 4G Kit, EB8 Pro Ranger Kit/4G/4G, CB1, CB2/BC2, C2C H.265, CB8/HB8 Lite 4G, CB3/EB3/CB2 4G, and the PoE line (H3K PoE 4K, H4/H5/H8c PoE 2K).
- **Schema: new `floodlight` camera type** (additive, non-breaking enum value). Applied to EZVIZ EL3/LC3 (previously miscategorized as `box`) and to Reolink's Solar Floodlight Cam (previously `bullet`). Left Reolink's Duo/Elite/TrackFlex Floodlight models as `dual-lens`, since they're genuinely two-lens cameras and that's the more structurally important classification.

### Fixed

- **Recheck of all 21 pre-existing EZVIZ cameras** against official sources turned up systemic errors: wrong resolutions, lenses, FOVs, night-vision ranges, and IP ratings across most entries; a fabricated battery-capacity figure (`bc1c-elife`: "10,000mAh" → confirmed 7,800mAh, matching the same pattern found earlier on Tapo cameras); and several entries whose stored source URL/spec actually belonged to a *different* EZVIZ product.
- **`h3c-2k`**: the stored spec was a copy of the C6N indoor pan-tilt line, not the real H3c 2K (an outdoor fixed-lens bullet camera, IP67, no RTSP) — fully rewritten from the correct official page.
- **`c8w-pro-eu` → `c8w-pro-2k`**: "C8W Pro (EU)" isn't a real regional SKU; EZVIZ's actual products are "C8W Pro 2K"/"C8W Pro 3K", sold identically in EU and US. Renamed and re-sourced to the real product page.
- **RTSP/ONVIF claims downgraded to unconfirmed (`protocols: []`)** on most EZVIZ models — official spec pages and datasheets list only "EZVIZ Cloud Proprietary Protocol"; the commonly-cited "Local RTSP" toggle is documented only by community sources, not EZVIZ. Kept `rtsp`/`onvif` only where EZVIZ's own ONVIF compatibility FAQ explicitly names the model/firmware (C6N, H8c, H8 Pro 3K family). One notable exception: **H3K PoE 4K** explicitly lists RTSP in its own official protocol stack and is NVR-compatible — a genuinely different, professional-tier product line from EZVIZ's usual consumer cloud-only cameras.

### Removed

- **6 confirmed duplicate regional listings**, spec-identical to an existing base entry: `c6n-latam`, `c6n-mena`, `c6n-vn` (merged into `c6n`'s `markets`), `h8c-latam`, `h8c-vn` (merged into `h8c`), `h8-pro-3k-mena` (merged into `h8-pro-3k`).

### Changed

- EZVIZ: 21 → 87 cameras.
- Database now covers **1,630 cameras** across **69 brands**.

---

## [1.14.0] — 2026-07-01

Continued Tapo verification (per user-supplied official links) plus a new brand.

### Added

- **Kasa — new brand** (`Kasa (TP-Link)`): KC420WS, a 4MP wired outdoor bullet camera with Starlight sensor and dual IR/white-light spotlight illumination. Kasa is a separate TP-Link sub-brand/ecosystem from Tapo; confirmed via official TP-Link FAQ 1959 that Kasa cameras do **not** support RTSP/ONVIF (a different policy from Tapo's wired cameras) before assuming otherwise.
- **5 new Tapo cameras** added from official tapo.com spec pages, each checked individually before adding: `C645D Kit` (dual-lens pan/tilt, battery+solar), `TCW90 Kit` (pan/tilt dome, battery+solar), `C465` (4K wire-free, integrated solar panel), `C400 Kit` (battery+solar bullet), `C207` (DC-powered pan/tilt — RTSP+ONVIF confirmed supported, unlike the battery models).

### Fixed

- **`C615F Kit`**: `operating_temp_c` was completely missing — added `-20 to 45` from the official spec page; enriched features (800-lumen floodlight, 12x digital zoom, pan-tilt mechanical range, siren dB).
- **`C675D Kit`**: `audio` was completely empty — filled (mic/speaker/two-way confirmed); corrected `power.method` to name the included Tapo A202 solar panel; enriched `field_of_view_deg` with horizontal/vertical components.
- **`C660 Kit`**: verified fully accurate against the official page; enriched `power.method` with exact solar/adapter output specs and added 18x digital zoom to features.
- **`TC85`, `C460`**: verified against official spec pages; both had an unconfirmed "10,000mAh"-style battery capacity figure not stated on any official source — softened to only the verified charger spec.
- **`data/cameras.json` / `docs/cameras.json` sync bug**: a source-file fix (`tapo-tc40`'s missing `video.streams[].name`) had been baked into a rebuilt `data/cameras.json` and committed, but the source file change itself was never committed — a later `git reset --hard` (dropping an unrelated commit) silently discarded it from the working tree, leaving the generated files out of sync with their own source. CI's "generated files must match a fresh build" check caught it; re-applied and re-committed together this time.

### Changed

- Tapo: 42 → 47 cameras (+5 new models).
- Database now covers **1,564 cameras** across **69 brands**.

---

## [1.13.0] — 2026-06-30

Full Tapo brand recheck — every Tapo camera re-verified against official TP-Link/Tapo sources (product pages + datasheets), continuing from the #26 investigation. No fabrication: unverifiable fields left empty.

### Fixed

- **Systemic spec errors across nearly the whole brand** — `lens` (focal length/aperture), `field_of_view_deg`, `power.method`, and `storage.max_microsd_gb` were wrong on ~36 cameras (templated/guessed values from an earlier pass), corrected against official datasheets. Example: C100's lens was 2.9mm/F2.0 (wrong) → 3.15mm/F2.0 (official); microSD cap 128GB → 512GB.
- **Removed fabricated `IP20` ratings from 10 indoor cameras** (C100, C110, C125, C200, C210, C220, C222, C225, C230, C260, C840) — no official source publishes an ingress-protection rating for these indoor-only models.
- **6 cameras had data describing an entirely different product** — the id/model was real, but every stored spec belonged to a different camera. Fully corrected: `TC85` (was PTZ floodlight/AC/RTSP → is wire-free battery/solar bullet, no RTSP), `TC82` (was floodlight/RTSP/IP44 → is 3MP wire-free battery, no RTSP, IP65), `TC55` (was PTZ w/ siren/DC → is fixed-lens AC-mains floodlight), `TC40` (was 4MP bullet/IP66 → is 2MP PTZ/IP65), `D130` (was box/battery/P2P-only → is a hardwired doorbell with RTSP+ONVIF), `C222` (was dome/3MP/USB → is PTZ/4MP/DC+Ethernet).

### Removed

- **5 ghost models** that don't exist on any official TP-Link/Tapo source: `C135`, `C340` *(see also the VIGI C340 added in 1.10.0/1.12.1)*, `C440`, `C540`, `C770`.
- **14 confirmed duplicate regional listings** — spec-identical to a base model already in the dataset (different storefront/market, same hardware, no real variant): `C100 Global`→C100, `C120 Indoor`→C120, `C210` India/LATAM/MENA/Vietnam→C210, `C225` CH/EU→C225, `C310` Japan→C310, `C320WS` MENA→C320WS, `C500` EU/Outdoor→C500, `C720` India/Outdoor→C720. (`C325WB` CA/India variants kept — confirmed genuine hardware/resolution differences by region, not templated duplicates.)

### Changed

- Tapo: **61 → 42 cameras** (-19 ghosts/duplicates).
- Database now covers **1,558 cameras** across **68 brands**.

---

## [1.12.1] — 2026-06-30

### Fixed

- **Removed unsupported RTSP/ONVIF from 7 battery/solar Tapo cameras** (issue #26, reported by @romeropal). TP-Link's official FAQ confirms battery- and solar-powered Tapo cameras do **not** support RTSP/ONVIF. Set `protocols: []` and removed the fabricated Frigate/Blue Iris RTSP configs (kept the legitimate Tapo Home Assistant integration) for: **C460, C425, C420, C660 KIT, C402, C615F KIT, C675D KIT**. Sources updated to the official TP-Link FAQ + spec pages.
- `D225` left as `["rtsp"]` — TP-Link's documented exception (RTSP only when hardwired, jumper installed, always-on; no ONVIF).
- **Tapo C460** verified against the official spec page and several specs corrected/filled: night vision `color`→`hybrid` (IR 850nm ~15m + color), lens `3.3mm/F1.6`→`3.17mm/F1.65`, FOV `110°`→`113°/59°/134°`, plus added Starlight sensor, 15fps, operating temp, and dimensions.

### Removed / Added

- Removed ghost `tapo-c340-solar` — no "Tapo C340" product exists; the entry was a mislabelled/fabricated stand-in for the real **VIGI C340** (a wired PoE professional bullet, not a battery Tapo).
- Added the real **VIGI C340** (4MP fixed-lens PoE bullet, IR + full-color, ONVIF/RTSP) from the official TP-Link spec page. VIGI: 24 → 25.

---

## [1.12.0] — 2026-06-29

### Added

- **Integration configs (Frigate + Home Assistant) for 195 cameras** that supported RTSP/ONVIF but had none, using verified per-OEM RTSP patterns:
  - **137 Bosch** (FLEXIDOME / DINION / AUTODOME / MIC) — Bosch's official `rtsp://…:554/?inst=1` (main) / `?inst=2` (sub) scheme, per Bosch's "RTSP usage with Bosch Video IP Devices" doc.
  - **58 ABUS Performance Line** (IPCA/IPCB/IPCS + 8 PoE TVIP) — Hikvision-OEM `…/Streaming/Channels/101` (main) / `102` (sub); ABUS TVIP82561 shares an official manual with the IPCS84511, confirming the platform.
  - All marked `verified: false` with sourced notes (derived from the OEM family / official scheme, not individually bench-tested). "No config" cameras with RTSP/ONVIF dropped from 203 → 7.
- Added vertical field-of-view to ABUS IPCA54512A (110° H / 57° V) and the firstmall.de source.

### Changed

- No camera count change — still **1,577 cameras** across **68 brands**. Cameras with integration configs: **1,303**.

---

## [1.11.0] — 2026-06-26

### Added

- **138 new Bosch cameras** sourced from official Bosch datasheets (boschsecurity.com / catalog) cross-checked with the netcamcenter.de catalog — Bosch's full active IP range: FLEXIDOME (dome / panoramic / multisensor / micro), DINION (bullet / box), AUTODOME & MIC (ruggedized PTZ), plus **42 DINION/MIC thermal & fusion cameras**. Specs taken only where stated on an official source; fields with no published value were left empty (no fabrication).
- **48 new Dahua cameras** sourced from official dahuasecurity.com datasheets:
  - **8 HDCVI analog cameras** — Pro Series turrets and bullets (HAC-HDW/HFW): 4K Smart Dual Light, 5MP WizColor, 2MP entry-level. All with F1.0–F2.0 apertures and 4-in-1 HDCVI/TVI/AHD/CVBS output.
  - **20 WizSense IP cameras** — 2/3 Series turrets, domes, and bullets: WizColor X (F1.0, 1/1.2" sensor), TiOC PRO active deterrence (F1.2, 1/1.8" sensor, dual mic + speaker), Smart Dual Light vari-focal models, and the 4G LTE dome (IPC-HDBW3441DR1-AST-4G-LA).
  - **20 additional IP cameras** covering new product lines:
    - 3 WizMind 5 Series (IPC-HDW5259/HDBW5259) — 2MP with face detection, ePoE, 1TB microSD
    - 8 WiFi cameras (1-Series) — WiFi 6 turrets and bullets (3MP/5MP) with Bluetooth pairing and two-way talk
    - 4 PTZ cameras (SD4D series) — 2MP/4MP/8MP 25x optical zoom with 100m dual light
    - 5 entry-level PoE/WiFi cameras

### Fixed

- Added missing `hdcvi` protocol to 4 existing HDCVI cameras (HAC-HDW1509TQ-A-LED, HAC-HFW1509TH-A-LED, HAC-HFW2802E-LED, HAC-HFW2849E-A-NI-LED)

### Changed

- Bosch: **22 → 160 cameras** (+138)
- Dahua: **107 → 155 cameras** (+48)
- Database now covers **1,577 cameras** across **68 brands**

---

## [1.10.0] — 2026-06-22

### Added

- **VIGI brand — 24 TP-Link VIGI professional cameras** (TP-Link's business PoE line, distinct from the consumer Tapo line). Covers the VIGI C-series and InSight S-series: bullets, turrets, domes, PTZ, panoramic, fisheye, and an LPR/ANPR camera. Spec-sourced from official TP-Link/VIGI datasheets; ONVIF/RTSP support and Frigate configs included.

### Fixed

- VIGI `InSight LPR345Z` / `S245ZI` / `S345ZI` / `S445ZI`: `audio.two_way` corrected to `true` — these have a built-in microphone + audio-out terminal (two-way via external speaker) but no built-in speaker, per official datasheets. IK10 vandal ratings independently verified correct across the VIGI line.

### Changed

- Database now covers **1,391 cameras** across **68 brands**.

---

## [1.9.0] — 2026-06-20

ABUS brand rebuild. The ABUS section was substantially fabricated (made-up article numbers + invented RTSP/Frigate configs). It was verified against official ABUS sources and the ABUS catalog, then rebuilt — **ABUS 15 → 76 cameras**.

### Added

- **70 real ABUS cameras** from the official catalog: the consumer App2Cam line (PPIC31020/52520/54520/91000) and the full professional IP range — TVIP/IPCB/IPCS/IPCA bullets, domes, PTZ (4×/25×/32× zoom), hemispheric/fisheye, an ANPR camera, **2 bi-spectral thermal cameras**, plus analog HD (HDCC/TVCC). Sourced from `expert-security.de` cross-checked with official ABUS.

### Fixed

- Stripped **fabricated RTSP/ONVIF protocols and Frigate/HA configs** from the 5 genuine App2Cam (PPIC) cameras — they are app-only with no local streaming.
- Corrected `PPIC52520`/`PPIC54520` to **native 2 MP** (the "4K" is interpolated marketing) and `PPIC90520` night vision to **color** (white-light LED), per official ABUS datasheets/manual.

### Removed

- **9 non-existent "ghost" ABUS models** that 404 on ABUS (fabricated or misnamed article numbers).

### Changed

- Database now covers **1,367 cameras** across **67 brands**.

---

## [1.8.0] — 2026-06-18

Reolink data-quality pass — every Reolink camera verified against official Reolink sources (product pages, datasheet PDFs, support articles). Facts only; fields with no official value left empty.

### Added

- **Filled missing specs for 122 Reolink cameras** from official sources — `sensor`, `lens`, `video` (codecs/fps/streams), `dimensions_mm`, `weight_g`, `operating_temp_c`, and `environment`.

### Fixed

- **87 corrections** to existing Reolink data against official specs — resolution/megapixels (e.g. P340 6→12 MP, Duo 2 LTE 16→6 MP, several RLC-5xx 8→5 MP, Go PT 4→2 MP), IP ratings, and night-vision types. All megapixel changes independently re-verified.
- Set `protocols: []` on Reolink battery cameras — they don't support standalone RTSP/ONVIF/HTTP (only via a Reolink Home Hub).

### Removed

- **8 non-existent "ghost" Reolink models** that 404 on Reolink (fabricated or misnamed entries that padded the count): `argus-5-pro`, `argus-b60`, `cx810-wifi`, `e1-pro-v2`, `rlc-520a-wifi6`, `rlc-540wa`, `rlc-833wa`, `video-doorbell-se`.

### Changed

- Database now covers **1,306 cameras** across **67 brands**.

---

## [1.7.0] — 2026-06-17

### Removed

- **All MSRP price fields** (`msrp_usd` plus the localized `msrp_eur/gbp/inr/aed/aud/cad/vnd/chf`) — removed from the schema and stripped from 468 cameras. The pricing data was sparse (~36% of cameras, one currency each, undated) and unreliable; omitting it is more honest than publishing inaccurate prices.

### Changed

- Clarified in the schema that `video.streams[]` describes stream *capabilities* (what the camera outputs), distinct from `configs.frigate.*`, which holds the RTSP URLs to use — the two complement rather than overlap.

---

## [1.6.0] — 2026-06-17

### Added

- **Schema validation now enforced in the build** — every entry is validated against `schema/camera.schema.json` via Ajv. Previously the build only hand-checked five required fields, so the schema had silently drifted from the data; it is now the single source of truth and CI fails on any violation.
- **11 fields added to the schema** that the data already used but never declared: localized prices `msrp_eur`, `msrp_gbp`, `msrp_inr`, `msrp_aed`, `msrp_aud`, `msrp_cad`, `msrp_vnd`, `msrp_chf`; plus `markets`, `generation`, and `release_notes`.
- **`storage.notes`** field — free-text storage notes (e.g. external-hub requirements).
- **`hdcvi` and `mxpeg`** added to the `protocols` enum (HD-CVI coax for HiLook/Dahua analog; MxPEG for Mobotix).
- **Reolink Video Doorbell PoE** enriched — verified Frigate config (tested by blakeblacksear on v0.14, go2rtc), Home Assistant details (`local_push`, doorbell button, two-way audio, ONVIF events), plus `soc` (Novatek NT98566), `poe_class`, and outdoor `environment`.

### Fixed

- Removed invalid `ip_rating: null` from 3 indoor cameras (Amcrest ASH42-W, Tapo C121, Tapo C135) — the field is optional and `null` is not a valid rating.

### Changed

- Dataset mirroring to a downstream consumer is now opt-in via the `DATA_MIRROR_DIR` env var (configurable through a local, gitignored `.env`), replacing a hardcoded copy path in the build script.
- **Project now points to the website at [cctv-database.com](https://cctv-database.com)** — README links and `package.json` `homepage` updated. The GitHub Pages demo redirects there, with a standalone offline copy kept at `docs/demo.html`. The README now states explicitly that the dataset is CC0 and always will be.

---

## [1.5.0] — 2026-06-12

### Added

- **SV3C brand** (13 cameras incl. C25 & C12 verified via Amazon): PoE bullets/domes, WiFi/PoE PTZs, solar dual-lens kit — all specs from official product pages; honest ONVIF notes (C25 and the original B05W have ONVIF, the rest are RTSP-only)
- **Dahua DH-SDT7425-4P-AD3E-PV-i** (issue #11) — CN-market dual-channel panoramic+PTZ with full datasheet specs: 180° stitched 3840x1080 panoramic + 4MP 25x PTZ, starlight 0.001 lux, DC 36V/35W, Smart H.265, 150m IR + white light deterrence. ONVIF autotracking behavior verified via frigate#22135 (Channel 2 has unified VideoEncoder+PTZ profile, unlike SDT4E series)
- **Real video/power specs** for 4 Reolink doorbells and 12 Reolink cameras from official datasheets

### Fixed

- **Full Dahua config audit** (109 cameras): 8 panoramic/multi-sensor cameras got stitched-stream aspect-ratio and channel-layout notes, 8 PTZs got ONVIF autotracking instructions, 4 HDCVI analog cameras corrected (were listed as ethernet with invalid protocol — now coax), 2 duplicates removed, 1 misnamed ZAS varifocal variant renamed
- **Full Hikvision config audit** (150 cameras): PanoVu 4-sensor channel layout (101/201/301/401), TandemVu PTZ+bullet dual-camera setup, fisheye dewarp channel notes, 12 PTZs got ONVIF autotracking setup (incl. the enable-Integration-Protocol gotcha), 5 analog cameras corrected from "hdcvi" (Dahua's tech) to Turbo HD (HD-TVI) over coax, 2 miscategorized types fixed (DS-2CD2385G1-I → turret, DS-2CD2443G2-I(W) → box), solar camera got battery-drain warning

- **Fabricated RTSP/configs removed** from 13 more cameras: Aqara G3/G5 Pro (HomeKit/Matter only), Zebronics, Wyze battery & floodlight cameras (docker-wyze-bridge notes), Yale (cloud-only), ABUS battery model
- **22 duplicate camera files removed**: Axis, Arlo, Dahua, Google Nest, Hikvision, Reolink, Uniview, Tapo, ADT, CP Plus, Somfy duplicates consolidated with markets merged
- **Night vision corrections**: Axis P5655-E (has OptimizedIR), Hikvision DS-2CD2025FWD-I ("-I" suffix = EXIR 30m)
- **9 cameras** missing `power_source` field populated (Arlo, Eufy, Ring)
- **IK vandal ratings** moved out of `ip_rating` field into features (9 cameras)
- **12 cameras** with empty connectivity fixed (4G/WiFi derived from model specs)
- **22 enterprise cameras** had redundant `http` protocol removed
- **15 cameras** with megapixel/resolution mismatches corrected
- **Doorbell detect configs** flipped to portrait for UniFi G4 Doorbell/Pro
- **Cathexis cameras**: RTSP added (ONVIF implies RTSP)
- Thermal Axis cameras: corrected megapixels (0.3MP/0.08MP LWIR sensors)

### Changed

- Database now covers **1,314 cameras** across **67 brands**

---

## [1.4.0] — 2026-06-11

### Added

- **`doorbell` type** in schema — 44 doorbells migrated from `covert` to proper `doorbell` type, enabling correct filtering
- **`status` field** in schema — supports `available`, `announced`, `discontinued`; 2026 Reolink CES doorbells marked `announced`
- **`video` field** in schema — structured codecs, max FPS, and per-stream breakdown (populated with real datasheet data for 12 Reolink cameras)
- **Real video/power specs** for Reolink RLC-823A, RLC-810A, RLC-811A, RLC-812A, RLC-830A, RLC-833A, RLC-510A, RLC-520A, RLC-1210A, CX410, P430, Argus 3 Pro

### Fixed

- **Ring Doorbell 4**: consolidated 6 regional duplicate entries into 1 with `markets[]` field — same hardware was padding camera count
- **Reolink Doorbell WiFi**: protocols corrected to RTSP/ONVIF (was HTTP-only), power corrected to hardwired 12-24VAC (was wrongly listed as battery), NVR-compatible set true, full doorbell-specific configs added (go2rtc two-way audio, Visitor button-press event)
- **Reolink Doorbell PoE**: config upgraded with go2rtc opus talk-back setup and button-press event documentation
- **Amcrest AD410/AD410P**: added RTSP/ONVIF protocols (Dahua protocol), full Frigate/HA/Blue Iris configs with doorbell button-press events
- **Eufy E340/S330/Dual doorbells**: added RTSP protocol, Frigate configs with Eufy-specific RTSP enable instructions
- **Lorex B862AJ**: added RTSP/ONVIF (Dahua protocol), full configs
- **Tapo D230S1**: deleted duplicate file, removed fabricated RTSP config (hub-based, no RTSP/ONVIF), added hub requirement note
- **Tapo D235**: added RTSP/ONVIF protocols with Always-On mode caveat
- **Tapo D225**: config updated with Always-On mode requirement for RTSP
- **Wyze Doorbell Pro & v2**: removed fabricated RTSP protocol and configs (no official RTSP), replaced with honest docker-wyze-bridge note
- **EZVIZ DB2/DB2C**: honest config — cloud-only, no RTSP, not Frigate-compatible
- Removed fabricated configs from all battery/hub doorbells that inherited brand RTSP rules

### Changed

- Database now covers **1,324 cameras** across **66 brands** (down from 1,330 after deduplication)
- Form factors now 10: bullet, dome, turret, PTZ, dual-lens, panoramic, covert, box, fisheye, **doorbell**

---

## [1.3.0] — 2026-06-11

### Added

- **Major frontend overhaul** with 15 UI improvements:
  - Side-by-side camera compare (select 2-4 cameras with checkboxes)
  - Export filtered view as CSV or JSON
  - Active filter chips with click-to-remove
  - Keyboard shortcuts: `/` search, `Esc` close, `←`/`→` pages
  - Light/dark mode toggle (persists in localStorage)
  - Sticky table header
  - Resolution color coding (blue 4K+, green 4-5MP, muted 1080p)
  - URL state persistence (shareable filter links via hash)
  - Config coverage stat in stats bar (clickable)
  - Frigate compatibility checkbox filter
  - CFG badge next to model name for cameras with configs
  - Integration configs shown in detail drawer (Frigate/HA/Blue Iris)
- **Advanced filtering**:
  - Multi-select dropdowns for Brand, Type, and Power (pick multiple values)
  - Filter counts in all dropdowns (e.g. "Reolink (133)")
  - Price range slider with max price filter
  - Reset all filters button

---

## [1.2.1] — 2026-06-11

### Added

- **Blue Iris camera profiles** for 1,053 cameras across 48 brands — correct profile names (Hikvision, Dahua, Axis, Reolink, etc.) and setup notes

---

## [1.2.0] — 2026-06-11

### Added

- **Integration configs for 1,052 cameras** — Frigate RTSP URL templates and detect settings, Home Assistant integration info across 48 brands
- **Camera configs framework** — new `configs` field in schema supporting Frigate, Home Assistant, and Blue Iris
- **`configs/` directory** with templates and seed configs for community contributions
- **GitHub issue template** for submitting camera configs via web form
- **Power Source column** in frontend — new filterable column with badges (PoE, DC, USB, Battery, Solar, AC)
- **CFG badge** next to model name in table for cameras with integration configs
- **Integration Configs section** in camera detail drawer — shows Frigate YAML snippets and HA setup notes

### Changed

- **Connectivity/Power split** — `connectivity` now only covers network types (WiFi, Ethernet, 4G, Coax); power moved to new `power_source` field across all 1,330 cameras
- **Power filter dropdown** added to frontend controls
- Updated CONTRIBUTING.md with config contribution guide

---

## [1.1.0] — 2026-06-11

### Added

- **2 new brands**: ACTi (14 cameras — IP + analog, NDAA compliant), LaView (6 cameras — consumer WiFi/solar/4G)
- **15 new Reolink models**: CX410, TrackMix PoE, TrackMix WiFi, E1 Pro, E1 Outdoor, E1 Outdoor Pro, Argus Eco Ultra, P430, P830, RLC-410S, RLC-810WA, RLC-811WA, TrackMix LTE Plus, Elite WiFi, Duo 2 Battery
- **10 new Ubiquiti models**: G4 Dome Mini, G4 Doorbell, G5 Dome, G5 Dome Ultra, G5 Bullet, G5 Pro, G5 Turret, AI Pro, AI Pro White, AI DSLR
- **1 new Ubiquiti model**: G6 PTZ (replacing incorrect duplicate G5 PTZ entry)
- Database now covers **1,330 cameras** across **67 brands**

### Fixed

- Reolink E1: removed incorrect RTSP protocol listing (E1 does not support RTSP)
- Ubiquiti G5 PTZ: removed duplicate entry with wrong 8MP specs (actual G5 PTZ is 4MP)
- Removed 8 duplicate Ubiquiti camera files (unifi-* prefixed duplicates)

---

## 1.0.0

### Added

- **15 new brands** (163 cameras): Pelco, Tiandy, Milesight, GeoVision, FLIR, Kedacom, Sunell, TVT Digital, Hi-Focus, Cathexis, Costar, Secureye, Luma, Camius, March Networks
- **133 additional models** for existing brands: Hikvision (+12), Dahua (+10), Axis (+10), Hanwha (+9), Eufy (+10), Arlo (+8), Ring (+9), Tapo (+8), Amcrest (+8), Annke (+8), Ubiquiti (+7), Wyze (+7), Blink (+7), Lorex (+8), Swann (+7), Google Nest (+5)
- Database now covers **1,296 cameras** across **64 brands**
- New segments: thermal imaging (FLIR), African enterprise (Cathexis), Indian manufacturing (Hi-Focus, Secureye), retail/banking enterprise (March Networks), custom integrator (Luma)

---

## [0.1.0] — 2026-06-05

### Added

- Initial public release
- **1,000 cameras** across **49 brands**
- Coverage spans consumer (budget WiFi) through enterprise (PTZ, thermal, NDAA-compliant)
- **49 brands** including Hikvision (139), Reolink (121), Dahua (101), Hanwha (62), Axis (58), Tapo (56), and 43 more
- Market-specific entries tagged with `markets[]` for EU, UK, DE, AT, CH, IN, US, AU, CA, AE, SA, MENA, VN, JP, KR, AR, BR, LATAM, and others
- `data/cameras.json` — full dataset as a single JSON array
- `data/cameras.csv` — flattened spreadsheet-friendly export
- `schema/camera.schema.json` — JSON Schema (draft-07) with full field definitions
- `scripts/build.js` — validation + aggregation pipeline
- `scripts/add-camera.js` — interactive CLI wizard for adding cameras without writing JSON manually
- `scripts/gen-docs.js` — per-camera markdown docs under `docs/`
- GitHub Actions CI: validates all JSON and checks generated files are not stale on every push and PR
- GitHub issue templates for camera submissions and corrections (web form, no clone required)
- `docs/glossary.md` — plain-English definitions for PoE, ONVIF, RTSP, WDR, IP ratings, etc.

### Data sources

Specifications sourced from manufacturer datasheets, official product pages, and reputable retailers. Each entry includes a `sources` array with verification URLs.

### Built with

Assembled with the help of [Claude Code](https://claude.ai/code). All specs are sourced from manufacturer datasheets and retailer listings — see each entry's `sources` field.
