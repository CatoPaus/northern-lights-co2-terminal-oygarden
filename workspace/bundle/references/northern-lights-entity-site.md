---
type: Reference
title: Northern Lights JV DA og mottaksanlegget i Øygarden — Offisielle register- og stedsdata
description: Primærdata fra Brønnøysundregistrene (Enhetsregisteret) og Kartverket (Adresse, Matrikkelen bygningspunkt og Høydedata DTM/DOM) for Northern Lights JV DA og Ljøsøyvegen 97, Øygarden.
tags: [northern-lights, oygarden, brreg, kartverket, open-data]
status: stable
generated: { by: northern-lights-open-data-sync/1.0, at: 2026-12-17T06:03:45Z }
verified:
  - { by: northern-lights-open-data-sync/1.0, at: 2026-12-17T06:03:45Z }
stale_after: 2027-03-17T06:03:45Z
sources:
  - id: brreg-northern-lights-jv
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: "Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)"
    mime_type: application/json
    retrieved_at: 2026-12-17T06:03:45Z
    x-okstudio-content-sha256: 085702082e9fdde7834365675aed82951a1d6c99f07d12b43197312235b66770
  - id: brreg-northern-lights-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)"
    mime_type: application/json
    retrieved_at: 2026-12-17T06:03:45Z
    x-okstudio-content-sha256: 721e0ae42088b98a6c12ee20545a63ec73021261481565ef4674fd00c6e48a6c
  - id: kartverket-adresse-ljosoyvegen97
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen+97&kommunenummer=4626
    title: Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
    mime_type: application/json
    retrieved_at: 2026-12-17T06:03:45Z
    x-okstudio-content-sha256: af0e4ab98dc5ae2ac5a4939293d0c597951a2b94ba3fc7ee647f4c750d9f12c6
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.8822,60.5519,4.8902,60.5579,CRS:84&count=30
    title: Kartverket Matrikkelen Bygningspunkt WFS — Naturgassparken / Ljøsøyvegen 97, Øygarden
    mime_type: application/xml
    retrieved_at: 2026-12-17T06:03:45Z
    x-okstudio-content-sha256: 24b99f3738538152b21e406819b87f1086c03fec3246219523e4bdf2b22bb78e
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.554935&ost=4.886321&koordsys=4258
    title: Kartverket Høydedata API (dtm1) — Terrenghøyde ved Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-17T06:03:45Z
    x-okstudio-content-sha256: e99cf68e111fd0b6fd4db117904d610f3b308c71ca03037fc0f33fc40b8d1274
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.554935&ost=4.886321&koordsys=4258
    title: Kartverket Høydedata API (dom1) — Overflatehøyde ved Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-17T06:03:45Z
    x-okstudio-content-sha256: 3e9b03a3e11e4ff6649404a53a93f94b60bb2fa6b8b095b56b8e68a90b9b4945
x-okstudio-license: NLOD 2.0 (Brønnøysundregistrene & Kartverket)
---

# Northern Lights JV DA og mottaksanlegget i Øygarden — Offisielle register- og stedsdata

## 1. Foretaks- og underenhetsstruktur (Brønnøysundregistrene)

- **Hovedenhet:** NORTHERN LIGHTS JV DA (org.nr. **926655779**, organisasjonsform: DA — Ansvarlig selskap med delt ansvar) [^brreg-northern-lights-jv]
- **Stiftelsesdato / registrering:** Stiftet 2021-02-05, registrert i Enhets- og Foretaksregisteret 2021-02-23. [^brreg-northern-lights-jv]
- **Næringskode:** 38.320 — Drift av deponi og permanent lagring av avfall. [^brreg-northern-lights-jv]
- **Vedtektsfestet formål:** Å eie og drive anlegg for transport og lagring av CO2 med tilhørende aktiviteter. [^brreg-northern-lights-jv]
- **Forretningsadresse (hovedkontor):** Byfjordparken 15, 4007 STAVANGER (STAVANGER, kommunenr. 1103). Registrert antall ansatte: 30. [^brreg-northern-lights-jv]
- **Underenhet ved mottaksanlegget i Øygarden:** NORTHERN LIGHTS JV DA AVD RONG (org.nr. **935493161**, BEDR), beliggenhetsadresse **Ljøsøyvegen 97, 5337 RONG** (ØYGARDEN, kommunenr. 4626), oppstartsdato 2025-04-01. [^brreg-northern-lights-rong]
- **Underenhet i Stavanger:** NORTHERN LIGHTS JV DA AVD STAVANGER (org.nr. 926692283), Byfjordparken 15, 4007 STAVANGER. [^brreg-northern-lights-jv]

## 2. Adresse, matrikkel og fysisk lokalisering (Kartverket)

- **Offisiell vegadresse:** Ljøsøyvegen 97, 5337 RONG (ØYGARDEN, kommunenr. 4626) [^kartverket-adresse-ljosoyvegen97]
- **Matrikkelidentifikasjon:** Gardsnummer **241**, bruksnummer **194** (adresse-ID 6392184630). [^kartverket-adresse-ljosoyvegen97]
- **Koordinater (EPSG:4258):** Breddegrad 60.554948° N, lengdegrad 4.886203° Ø (kystnært industriområde i Naturgassparken / Energiparken på Rongøyna/Ljøsøya i Øygarden). [^kartverket-adresse-ljosoyvegen97]
- **Registrerte bygningspunkter i nærområdet (Matrikkelen WFS):** 10 registrerte bygningspunkter innenfor søkeområdet rundt terminalen (nærmeste bygningspunkt: bygningsnr. 300835645, bygningstype 319, status FA, kulturminne: false). [^kartverket-wfs-bygningspunkt]
- **Terreng- og overflatehøyde (Kartverket Høydedata, 1 m LiDAR):** Ved nærmeste registrerte bygningspunkt (60.554935° N, 4.886321° Ø) er terrenghøyden (**DTM1**) **2.20 moh.** (terrengtype: land) [^kartverket-hoydedata-dtm1] og overflatehøyden (**DOM1**) **11.40 moh.** [^kartverket-hoydedata-dom1], som gir en beregnet bygnings-/konstruksjonshøyde (**DOM − DTM**) på ca. **9.2 m** over terreng.

[^brreg-northern-lights-jv]: Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)
[^brreg-northern-lights-rong]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^kartverket-adresse-ljosoyvegen97]: Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS — Naturgassparken / Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata API (dtm1) — Terrenghøyde ved Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dom1]: Kartverket Høydedata API (dom1) — Overflatehøyde ved Ljøsøyvegen 97, Øygarden
