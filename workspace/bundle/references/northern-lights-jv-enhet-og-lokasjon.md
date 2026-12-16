---
type: Reference
title: Northern Lights JV DA — Selskapsdata (Brønnøysundregistrene) og lokalitetsdata (Kartverket)
description: Verifiserte åpne registerdata for Northern Lights JV DA (org.nr. 926 655 779), mottaksanlegget avd. Rong (org.nr. 935 493 161) i Ljøsøyvegen 97, Øygarden, samt adresse- og høydedata fra Kartverket.
tags: [northern-lights, oygarden, brreg, kartverket, ccs, open-data]
status: stable
generated: { by: northern-lights-open-data-sync/1.0, at: 2026-12-16T09:42:44Z }
verified:
  - { by: northern-lights-open-data-sync/1.0, at: 2026-12-16T09:42:44Z }
stale_after: 2027-03-16T09:42:44Z
sources:
  - id: brreg-nl-jv
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: "Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:42:45Z
    x-okstudio-content-sha256: 085702082e9fdde7834365675aed82951a1d6c99f07d12b43197312235b66770
  - id: brreg-nl-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:42:45Z
    x-okstudio-content-sha256: 721e0ae42088b98a6c12ee20545a63ec73021261481565ef4674fd00c6e48a6c
  - id: brreg-nl-stavanger
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/926692283
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:42:45Z
    x-okstudio-content-sha256: 0468858d4b2200268ced92329ce8b480355063d4563c9a0070e1a0090fdd311e
  - id: brreg-nl-roller
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779/roller
    title: Brønnøysundregistrene — Roller for NORTHERN LIGHTS JV DA (926 655 779)
    mime_type: application/json
    retrieved_at: 2026-12-16T09:42:45Z
    x-okstudio-content-sha256: 0c548336a88d95e72613a8b7d8dc01d4ed67ff2170300932226779d6ab5ed4a2
  - id: kartverket-adresse
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen+97&kommunenummer=4626
    title: Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong (Øygarden)
    mime_type: application/json
    retrieved_at: 2026-12-16T09:42:45Z
    x-okstudio-content-sha256: af0e4ab98dc5ae2ac5a4939293d0c597951a2b94ba3fc7ee647f4c750d9f12c6
  - id: kartverket-dtm
    resource: https://ws.geonorge.no/hoydedata/v1/punkt?nord=60.554948&ost=4.886203&koordsys=4258&geojson=false
    title: Kartverket Høydedata API — Terrengmodell (DTM) for Ljøsøyvegen 97
    mime_type: application/json
    retrieved_at: 2026-12-16T09:42:46Z
    x-okstudio-content-sha256: 4cbbe548bd7f7116d0349a0df99fb020311b9f5908a2aa73e3be2e0c8b072fb8
x-okstudio-license: NLOD 2.0 / CC BY 4.0 (Brønnøysundregistrene & Kartverket)
---

# Northern Lights JV DA — Offisielle register- og lokalitetsdata

## 1. Hovedenhet (Brønnøysundregistrene)
- **Navn:** NORTHERN LIGHTS JV DA (`org.nr. 926655779`) [^brreg-nl-jv]
- **Organisasjonsform:** Ansvarlig selskap med delt ansvar (`DA`) [^brreg-nl-jv]
- **Næringskode:** `38.320` — Drift av deponi og permanent lagring av avfall [^brreg-nl-jv]
- **Aktivitet:** Eie og drive anlegg for transport og lagring av CO2 med tilhørende aktiviteter. [^brreg-nl-jv]
- **Forretningsadresse:** Byfjordparken 15, 4007 STAVANGER (STAVANGER, kommunenummer 1103) [^brreg-nl-jv]
- **Registrert antall ansatte:** 30 (per 2026-12-15) [^brreg-nl-jv]
- **Registreringsdato Enhetsregisteret:** 2021-02-23 [^brreg-nl-jv]

## 2. Underenheter (Driftssteder)
- **Mottaksanlegget i Øygarden:** NORTHERN LIGHTS JV DA AVD RONG (`org.nr. 935493161`), beliggenhetsadresse Ljøsøyvegen 97, 5337 RONG (ØYGARDEN, kommunenummer 4626), oppstartsdato 2025-04-01, registrert 2025-05-13. [^brreg-nl-rong]
- **Avdeling Stavanger:** NORTHERN LIGHTS JV DA AVD STAVANGER (`org.nr. 926692283`), Byfjordparken 15, 4007 STAVANGER, oppstartsdato 2021-02-05, registrert antall ansatte: 30. [^brreg-nl-stavanger]

## 3. Deltakere og styre (Roller)
- Ingen roller returnert.

## 4. Fysisk lokasjon, matrikkel og terrenghøyde (Kartverket)
- **Offisiell vegadresse:** Ljøsøyvegen 97, 5337 RONG, ØYGARDEN kommune (kommunenummer `4626`) [^kartverket-adresse]
- **Matrikkelidentifikasjon:** Gnr. `241`, Bnr. `194` (Adresse-ID: `6392184630`) [^kartverket-adresse]
- **Koordinater (EPSG:4258):** Breddegrad `60.554948`, lengdegrad `4.886203` [^kartverket-adresse]
- **Terrenghøyde (DTM, `dtm1`):** `2.6` moh., terrengklasse: Industriområde [^kartverket-dtm]

---

[^brreg-nl-jv]: Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)
[^brreg-nl-rong]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^brreg-nl-stavanger]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)
[^brreg-nl-roller]: Brønnøysundregistrene — Roller for NORTHERN LIGHTS JV DA (926 655 779)
[^kartverket-adresse]: Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong (Øygarden)
[^kartverket-dtm]: Kartverket Høydedata API — Terrengmodell (DTM) for Ljøsøyvegen 97
