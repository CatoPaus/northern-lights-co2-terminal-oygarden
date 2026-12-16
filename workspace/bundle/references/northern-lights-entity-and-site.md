---
type: Reference
title: Northern Lights JV DA og CO2-mottaksterminalen i Øygarden — Offentlige register- og stedsdata
description: Verifiserte foretaksdata fra Brønnøysundregistrene og matrikkel-, adresse- og høydedata fra Kartverket for Northern Lights JV DA avd. Rong (Ljøsøyvegen 97, Øygarden).
tags: [northern-lights, oygarden, bronnoysundregistrene, kartverket, matrikkel, hoydedata]
status: stable
generated: { by: northern-lights-open-data-sync/1.0, at: 2026-12-15T15:46:59Z }
verified:
  - { by: northern-lights-open-data-sync/1.0, at: 2026-12-15T15:46:59Z }
stale_after: 2027-03-15T15:46:59Z
sources:
  - id: brreg-underenhet-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: Brønnøysundregistrene — NORTHERN LIGHTS JV DA AVD RONG (935493161)
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:59Z
    x-okstudio-content-sha256: 721e0ae42088b98a6c12ee20545a63ec73021261481565ef4674fd00c6e48a6c
  - id: brreg-enhet-nl-jv
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: Brønnøysundregistrene — NORTHERN LIGHTS JV DA (926655779)
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:59Z
    x-okstudio-content-sha256: b7b38e1ac9ead953bb74c36541a542a7ba3eb0a4496bff31aae39b8f1f9e0ec6
  - id: kartverket-adresse-ljosoyvegen-97
    resource: https://ws.geonorge.no/adresser/v1/sok?kommunenummer=4626&adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97
    title: Kartverket Adressesøk — Ljøsøyvegen 97, Øygarden (4626)
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:59Z
    x-okstudio-content-sha256: ae0cb4644d897da339a86fc78c048309c9d09a017b7682e5de798b3c8cef7531
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.555667&ost=4.885845&koordsys=4258
    title: Kartverket Høydedata (DTM1) — Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:59Z
    x-okstudio-content-sha256: 18f0f7cf252a1868157de621319fe0c083ee609b3c54004aa672ad7603b89481
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.555667&ost=4.885845&koordsys=4258
    title: Kartverket Høydedata (DOM1) — Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:59Z
    x-okstudio-content-sha256: 282f22f2aeb0f5fb99ae3ee7c5ef744e6602b916599644ac5974f89ca933b59e
  - id: kartverket-matrikkel-wfs
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.883203,60.552948,4.889203,60.556948,CRS:84
    title: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97, Øygarden
    mime_type: application/xml
    retrieved_at: 2026-12-15T15:46:59Z
    x-okstudio-content-sha256: 8b81413ec035c88b296ff9ae4b767c52b307d8470702442d940ed54db35d4cbe
x-license: NLOD 2.0 (Brønnøysundregistrene / Kartverket)
---

# Northern Lights JV DA og mottaksterminalen i Øygarden — Offentlige registerdata

## 1. Virksomhets- og foretakshierarki (Brønnøysundregistrene)
- **Driftssted / Underenhet**: **NORTHERN LIGHTS JV DA AVD RONG** (org.nr. **935493161**, organisasjonsform `BEDR`)[^brreg-underenhet-rong].
  - **Beliggenhetsadresse**: Ljøsøyvegen 97, 5337 RONG, ØYGARDEN (kommunenummer `4626`)[^brreg-underenhet-rong].
  - **Oppstartsdato**: 2025-04-01 (registrert i Enhetsregisteret 2025-05-13)[^brreg-underenhet-rong].
  - **Næringskode**: `38.320` — Drift av deponi og permanent lagring av avfall[^brreg-underenhet-rong].
- **Overordnet juridisk enhet**: **NORTHERN LIGHTS JV DA** (org.nr. **926655779**, organisasjonsform `DA` — Ansvarlig selskap med delt ansvar)[^brreg-enhet-nl-jv].
  - **Forretningsadresse**: Byfjordparken 15, 4007 STAVANGER, STAVANGER[^brreg-enhet-nl-jv].
  - **Stiftelsesdato**: 2021-02-05; **Antall ansatte**: 31[^brreg-enhet-nl-jv].
  - **Næringskode**: `38.320` — Drift av deponi og permanent lagring av avfall[^brreg-enhet-nl-jv].

## 2. Adresse, matrikkel og terreng-/overflatehøyde (Kartverket)
- **Offisiell vegadresse**: **Ljøsøyvegen 97**, 5337 RONG, ØYGARDEN (kommunenummer `4626`)[^kartverket-adresse-ljosoyvegen-97].
- **Matrikkelidentifikasjon**: Gårdsnummer **241**, bruksnummer **194** (festenummer 0)[^kartverket-adresse-ljosoyvegen-97].
- **Representasjonspunkt (EPSG:4258)**: 60.554948°N, 4.886203°Ø[^kartverket-adresse-ljosoyvegen-97].
- **Høydedata (LiDAR 1 m ved 60.55567°N, 4.88584°Ø)**:
  - **Terrenghøyde (`dtm1`)**: **5.21 m o.h.** (terrengtype: `ukjent`)[^kartverket-hoydedata-dtm1].
  - **Overflatehøyde (`dom1`)**: **10.26 m o.h.**[^kartverket-hoydedata-dom1].
  - **Beregnet lokal bygnings-/konstruksjonshøyde (`DOM − DTM`)**: **5.0 m**[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

## 3. Registrerte bygningspunkter i nærområdet (Matrikkelen WFS)
- Bygningsnr. **300835690**: type `212`, status `FA` (60.55567°N, 4.88584°Ø)
- Bygningsnr. **300835698**: type `219`, status `FA` (60.55547°N, 4.88623°Ø)
- Bygningsnr. **300835645**: type `319`, status `FA` (60.55494°N, 4.88632°Ø)
- Bygningsnr. **300837183**: type `999`, status `FA` (60.55596°N, 4.88631°Ø)
- Bygningsnr. **300835694**: type `439`, status `FA` (60.55536°N, 4.88637°Ø)
- Bygningsnr. **301004287**: type `999`, status `FA` (60.55589°N, 4.88660°Ø)
- Bygningsnr. **300569675**: type `219`, status `FA` (60.55405°N, 4.88403°Ø)
- Bygningsnr. **300385289**: type `231`, status `RA` (60.55372°N, 4.88363°Ø)

[^brreg-underenhet-rong]: Brønnøysundregistrene — NORTHERN LIGHTS JV DA AVD RONG (935493161)
[^brreg-enhet-nl-jv]: Brønnøysundregistrene — NORTHERN LIGHTS JV DA (926655779)
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Adressesøk — Ljøsøyvegen 97, Øygarden (4626)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1) — Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1) — Ljøsøyvegen 97, Øygarden
[^kartverket-matrikkel-wfs]: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97, Øygarden
