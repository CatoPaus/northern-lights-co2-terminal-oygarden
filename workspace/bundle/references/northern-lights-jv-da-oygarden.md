---
type: Reference
title: Northern Lights JV DA og landanlegget i Øygarden (Brreg og Kartverket)
description: Offisielle enhetsdata fra Brønnøysundregistrene for Northern Lights JV DA (org.nr. 926655779) og underenheten på Rong (org.nr. 935493161), samt matrikkel-, bygnings- og høydedata (DTM1/DOM1) fra Kartverket for Ljøsøyvegen 97, Øygarden.
tags: [northern-lights-jv-da, brreg, kartverket, oygarden, matrikkel]
status: stable
generated: { by: northern-lights-open-data-sync/1.0, at: 2026-12-18T06:46:41Z }
verified:
  - { by: northern-lights-open-data-sync/1.0, at: 2026-12-18T06:46:41Z }
stale_after: 2027-01-17T06:46:41Z
sources:
  - id: brreg-northern-lights-jv-da
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: "Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA (926655779)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:46:41Z
    x-okstudio-content-sha256: 085702082e9fdde7834365675aed82951a1d6c99f07d12b43197312235b66770
  - id: brreg-northern-lights-avd-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: "Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA AVD RONG (935493161)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:46:41Z
    x-okstudio-content-sha256: 721e0ae42088b98a6c12ee20545a63ec73021261481565ef4674fd00c6e48a6c
  - id: kartverket-adresse-ljosoyvegen-97
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97&kommunenummer=4626
    title: "Kartverket Geonorge Adresse-API: Ljøsøyvegen 97, 5337 Rong (Øygarden 4626)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:46:41Z
    x-okstudio-content-sha256: 748ab49fc7859990875bc2397d9ea4b6c35fb5fb025d021de78c9e0f1187888f
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.88220,60.55245,4.89020,60.55745,CRS:84&count=25
    title: Kartverket Matrikkelen Bygningspunkt WFS 2.0 (Ljøsøyvegen 97 / Naturgassparken)
    mime_type: application/xml
    retrieved_at: 2026-12-18T06:46:41Z
    x-okstudio-content-sha256: 4938f2bf5c5d88c505e9c225da3b2550e5132ae60647b9b4c6bca6be4d26a29a
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DTM1 (Digital terrengmodell 1 m)
    mime_type: application/json
    retrieved_at: 2026-12-18T06:46:41Z
    x-okstudio-content-sha256: e99cf68e111fd0b6fd4db117904d610f3b308c71ca03037fc0f33fc40b8d1274
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DOM1 (Digital overflatemodell 1 m)
    mime_type: application/json
    retrieved_at: 2026-12-18T06:46:41Z
    x-okstudio-content-sha256: 3e9b03a3e11e4ff6649404a53a93f94b60bb2fa6b8b095b56b8e68a90b9b4945
x-okstudio-license: NLOD 2.0 / CC BY 4.0 (Kartverket)
---

# Northern Lights JV DA og landanlegget i Øygarden

## 1. Foretaks- og underenhetsdata (Brønnøysundregistrene)

- **Hovedenhet:** NORTHERN LIGHTS JV DA (org.nr. `926655779`), organisasjonsform `DA` (Ansvarlig selskap med delt ansvar) [^brreg-northern-lights-jv-da].
- **Stiftelsesdato:** 2021-02-05, registrert i Enhetsregisteret 2021-02-23 [^brreg-northern-lights-jv-da].
- **Næringskode:** `38.320` — Drift av deponi og permanent lagring av avfall [^brreg-northern-lights-jv-da].
- **Antall ansatte (hovedenhet):** 30 [^brreg-northern-lights-jv-da].
- **Forretningsadresse:** Byfjordparken 15, 4007 STAVANGER (STAVANGER, kommunenr. 1103) [^brreg-northern-lights-jv-da].
- **Vedtektsfestet formål:** Å eie og drive anlegg for transport og lagring av CO2 med tilhørende aktiviteter. [^brreg-northern-lights-jv-da].
- **Underenhet på landanlegget (Øygarden):** NORTHERN LIGHTS JV DA AVD RONG (org.nr. `935493161`, oppstartsdato 2025-04-01), beliggenhetsadresse **Ljøsøyvegen 97, 5337 RONG** (ØYGARDEN, kommunenr. 4626) [^brreg-northern-lights-avd-rong].

## 2. Fysisk lokalisering, matrikkel, bygninger og terreng (Kartverket)

- **Offisiell vegadresse:** Ljøsøyvegen 97, 5337 RONG (ØYGARDEN, kommunenr. 4626) [^kartverket-adresse-ljosoyvegen-97].
- **Matrikkelidentifikasjon:** Gnr. 241, Bnr. 194 (adresse-ID `6392184630`) [^kartverket-adresse-ljosoyvegen-97].
- **Representasjonspunkt (EPSG:4258):** Breddegrad `60.554948° N`, lengdegrad `4.886203° Ø` [^kartverket-adresse-ljosoyvegen-97].
- **Registrerte bygningspunkter i nærområdet (Matrikkelen WFS):** 9 registrerte bygninger i søkevinduet rundt Ljøsøyvegen 97 (nærmeste bygningsnr. `300835645`, bygningstype `319`, næringsgruppe `C`, kulturminne: false) [^kartverket-wfs-bygningspunkt].
- **Høyde- og bygningsmassedata (LiDAR 1 m ved `60.554935° N, 4.886321° Ø`):**
  - Terrenghøyde (**DTM1**): **2.20 moh.** (datakilde `dtm1`) [^kartverket-hoydedata-dtm1].
  - Overflatehøyde (**DOM1**): **11.40 moh.** (datakilde `dom1`) [^kartverket-hoydedata-dom1].
  - Beregnet bygnings-/konstruksjonshøyde (**DOM1 − DTM1**): **9.20 m** over terreng [^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1].

[^brreg-northern-lights-jv-da]: Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA (926655779)
[^brreg-northern-lights-avd-rong]: Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA AVD RONG (935493161)
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Geonorge Adresse-API: Ljøsøyvegen 97, 5337 Rong (Øygarden 4626)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS 2.0 (Ljøsøyvegen 97 / Naturgassparken)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (Digital terrengmodell 1 m)
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (Digital overflatemodell 1 m)
