---
type: Reference
title: Northern Lights JV DA og CO2-terminalen i Øygarden — Foretaks- og stedsdata
description: Offisielle foretaks-, underenhets-, matrikkel-, bygnings- og høydedata for Northern Lights JV DA og mottaksterminalen ved Ljøsøyvegen 97 i Øygarden.
tags: [northern-lights, oygarden, brreg, kartverket, matrikkel, ccs]
status: stable
generated: { by: northern-lights-open-data-sync/1.0, at: 2026-12-19T12:51:08Z }
verified:
  - { by: northern-lights-open-data-sync/1.0, at: 2026-12-19T12:51:08Z }
stale_after: 2027-03-19T12:51:08Z
sources:
  - id: brreg-northern-lights-jv
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: "Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)"
    mime_type: application/json
    retrieved_at: 2026-12-19T12:51:08Z
    x-okstudio-content-sha256: 085702082e9fdde7834365675aed82951a1d6c99f07d12b43197312235b66770
  - id: brreg-northern-lights-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)"
    mime_type: application/json
    retrieved_at: 2026-12-19T12:51:08Z
    x-okstudio-content-sha256: 721e0ae42088b98a6c12ee20545a63ec73021261481565ef4674fd00c6e48a6c
  - id: brreg-northern-lights-stavanger
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/926692283
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)"
    mime_type: application/json
    retrieved_at: 2026-12-19T12:51:08Z
    x-okstudio-content-sha256: 0468858d4b2200268ced92329ce8b480355063d4563c9a0070e1a0090fdd311e
  - id: kartverket-adresse-oygarden
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen%2097&kommunenummer=4626&treffPerSide=5
    title: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-19T12:51:08Z
    x-okstudio-content-sha256: fc5966b98e1ea8ba73113cc4ee6032e0f5f3fad6423ce3a234ffbc6d2fa0a2a3
  - id: kartverket-wfs-bygning-oygarden
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.8832,60.5529,4.8902,60.5569,CRS:84&count=25
    title: Kartverket Matrikkelen Bygningspunkt WFS — Industriområde Ljøsøyvegen 97
    mime_type: application/xml
    retrieved_at: 2026-12-19T12:51:08Z
    x-okstudio-content-sha256: 8b81413ec035c88b296ff9ae4b767c52b307d8470702442d940ed54db35d4cbe
  - id: kartverket-dtm1-oygarden
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DTM1 — Terrenghøyde ved bygningspunkt 300835645
    mime_type: application/json
    retrieved_at: 2026-12-19T12:51:08Z
    x-okstudio-content-sha256: e99cf68e111fd0b6fd4db117904d610f3b308c71ca03037fc0f33fc40b8d1274
  - id: kartverket-dom1-oygarden
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DOM1 — Overflatehøyde ved bygningspunkt 300835645
    mime_type: application/json
    retrieved_at: 2026-12-19T12:51:08Z
    x-okstudio-content-sha256: 3e9b03a3e11e4ff6649404a53a93f94b60bb2fa6b8b095b56b8e68a90b9b4945
x-okstudio-license: NLOD 2.0 (Brønnøysundregistrene & Kartverket)
---

# Northern Lights JV DA — Foretaks- og stedsdata (Øygarden)

## Foretaksstruktur (Brønnøysundregistrene)
- **Hovedenhet:** NORTHERN LIGHTS JV DA (org.nr. **926655779**, organisasjonsform: Ansvarlig selskap med delt ansvar / DA)[^brreg-northern-lights-jv].
- **Stiftelsesdato:** 2021-02-05, registrert i Enhetsregisteret og Foretaksregisteret 2021-02-23[^brreg-northern-lights-jv].
- **Forretningsadresse:** Byfjordparken 15, 4007 STAVANGER (STAVANGER, kommunenr. 1103)[^brreg-northern-lights-jv].
- **Næringskode:** 38.320 — Drift av deponi og permanent lagring av avfall[^brreg-northern-lights-jv].
- **Registrerte ansatte (hovedenhet / avd. Stavanger):** 30 ansatte (registrert 2026-12-15)[^brreg-northern-lights-jv][^brreg-northern-lights-stavanger].
- **Vedtektsfestet formål:** Å eie og drive anlegg for transport og lagring av CO2 med tilhørende aktiviteter.[^brreg-northern-lights-jv].
- **Driftsavdeling i Øygarden (underenhet):** **NORTHERN LIGHTS JV DA AVD RONG** (org.nr. **935493161**), oppstartsdato **2025-04-01**, beliggenhetsadresse **Ljøsøyvegen 97, 5337 RONG** (ØYGARDEN, kommunenr. 4626)[^brreg-northern-lights-rong].
- **Avdeling i Stavanger (underenhet):** **NORTHERN LIGHTS JV DA AVD STAVANGER** (org.nr. **926692283**), oppstartsdato **2021-02-05**, beliggenhetsadresse Byfjordparken 15, 4007 STAVANGER[^brreg-northern-lights-stavanger].

## Fysisk lokalisering, matrikkel og terrengdata (Kartverket)
- **Vegadresse og matrikkel:** **Ljøsøyvegen 97**, 5337 RONG, ØYGARDEN (kommunenr. 4626), **gårdsnummer 241 / bruksnummer 194**[^kartverket-adresse-oygarden].
- **Koordinater (EPSG:4258):** 60.554948° N, 4.886203° Ø[^kartverket-adresse-oygarden].
- **Registrerte bygninger i nærområdet (Matrikkelen WFS):** 8 bygningspunkter innenfor søkeutsnittet; nærmeste registrerte bygning har bygningsnummer **300835645** (bygningstype **319**, status **FA**, næringsgruppe **C**, kulturminne: false, koordinater 60.554935° N, 4.886321° Ø)[^kartverket-wfs-bygning-oygarden].
- **Høyde- og terrengdata (Kartverket LiDAR 1 m):** Ved bygningspunkt 300835645 er terrenghøyden (**DTM1**) **2.20 moh.** (terrengtype: land)[^kartverket-dtm1-oygarden] og overflatehøyden (**DOM1**) **11.40 moh.**[^kartverket-dom1-oygarden], som gir en estimert bygnings-/konstruksjonshøyde (**DOM1 − DTM1**) på omtrent **9.20 m** over terreng[^kartverket-dtm1-oygarden][^kartverket-dom1-oygarden].

[^brreg-northern-lights-jv]: Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)
[^brreg-northern-lights-rong]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^brreg-northern-lights-stavanger]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)
[^kartverket-adresse-oygarden]: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden
[^kartverket-wfs-bygning-oygarden]: Kartverket Matrikkelen Bygningspunkt WFS — Industriområde Ljøsøyvegen 97
[^kartverket-dtm1-oygarden]: Kartverket Høydedata DTM1 — Terrenghøyde ved bygningspunkt 300835645
[^kartverket-dom1-oygarden]: Kartverket Høydedata DOM1 — Overflatehøyde ved bygningspunkt 300835645
