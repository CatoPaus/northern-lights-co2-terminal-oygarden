---
type: Reference
title: Northern Lights JV DA (Øygarden) — Enhetsregisteret, Matrikkel og Høydedata
description: Offisielle registerdata for Northern Lights JV DA (org.nr 926 655 779), underenhet avd. Rong (org.nr 935 493 161), matrikkeladresse Ljøsøyvegen 97 og terreng-/overflatehøyde (DTM/DOM) fra Brønnøysundregistrene og Kartverket.
tags: [northern-lights, brreg, kartverket, oygarden, ccs]
status: stable
generated: { by: norway-ccs-open-data-sync/1.0, at: 2026-12-14T11:21:35Z }
verified:
  - { by: norway-ccs-open-data-sync/1.0, at: 2026-12-14T11:21:35Z }
stale_after: 2027-06-12T11:21:35Z
sources:
  - id: brreg-northern-lights-sub
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: Brønnøysundregistrene — Underenhet NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:35Z
    x-content-sha256: 721e0ae42088b98a6c12ee20545a63ec73021261481565ef4674fd00c6e48a6c
  - id: brreg-northern-lights-main
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: Brønnøysundregistrene — Hovedenhet NORTHERN LIGHTS JV DA (926 655 779)
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:35Z
    x-content-sha256: b7b38e1ac9ead953bb74c36541a542a7ba3eb0a4496bff31aae39b8f1f9e0ec6
  - id: kartverket-adresse-ljosoyvegen-97
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97&kommunenummer=4626
    title: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:35Z
    x-content-sha256: 748ab49fc7859990875bc2397d9ea4b6c35fb5fb025d021de78c9e0f1187888f
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.882203,60.552448,4.890203,60.557448,CRS:84&count=20
    title: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97-området
    mime_type: application/xml
    retrieved_at: 2026-12-14T11:21:35Z
    x-content-sha256: 4938f2bf5c5d88c505e9c225da3b2550e5132ae60647b9b4c6bca6be4d26a29a
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.555667&ost=4.885845
    title: Kartverket Høydedata DTM1 (terrenghøyde) — Northern Lights Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:35Z
    x-content-sha256: 18f0f7cf252a1868157de621319fe0c083ee609b3c54004aa672ad7603b89481
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.555667&ost=4.885845
    title: Kartverket Høydedata DOM1 (overflatehøyde) — Northern Lights Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:35Z
    x-content-sha256: 282f22f2aeb0f5fb99ae3ee7c5ef744e6602b916599644ac5974f89ca933b59e
x-license: NLOD-2.0
---

# Northern Lights JV DA (Øygarden) — Offisielle register- og stedsdata

## 1. Juridisk enhet og underenhet (Brønnøysundregistrene)

- **Underenhet (anlegg i Øygarden):** NORTHERN LIGHTS JV DA AVD RONG (org.nr `935493161`, form `BEDR`)[^brreg-northern-lights-sub].
  - **Beliggenhetsadresse:** Ljøsøyvegen 97, 5337 RONG, ØYGARDEN (kommunenummer `4626`)[^brreg-northern-lights-sub].
  - **Næringskode:** `38.320` — Drift av deponi og permanent lagring av avfall[^brreg-northern-lights-sub].
  - **Oppstartsdato (underenhet):** 2025-04-01 (registrert i Enhetsregisteret 2025-05-13)[^brreg-northern-lights-sub].
- **Hovedenhet (eier/operatør):** NORTHERN LIGHTS JV DA (org.nr `926655779`, form `DA` — Ansvarlig selskap med delt ansvar)[^brreg-northern-lights-main].
  - **Forretningsadresse:** Byfjordparken 15, 4007 STAVANGER[^brreg-northern-lights-main].
  - **Stiftelsesdato:** 2021-02-05 | **Registrert antall ansatte:** 31 (oppdatert 2026-09-14)[^brreg-northern-lights-main].
  - **Vedtektsfestet formål:** Å eie og drive anlegg for transport og lagring av CO2 med tilhørende aktiviteter.[^brreg-northern-lights-main].

## 2. Matrikkeladresse, bygninger og terreng-/overflatehøyde (Kartverket)

- **Vegadresse og matrikkel:** Ljøsøyvegen 97, 5337 RONG, ØYGARDEN (gnr `241`, bnr `194`, representasjonspunkt `60.554948° N, 4.886203° Ø` i `EPSG:4258`)[^kartverket-adresse-ljosoyvegen-97].
- **Registrerte bygningspunkter i nærområdet (WFS):** 9 registrerte bygningspunkter returnert i søkevinduet rundt Ljøsøyvegen 97 (eksempelpunkt bygningsnummer `300835690`, bygningstype `212`, status `FA`)[^kartverket-wfs-bygningspunkt].
- **Høydedata (LiDAR DTM1 vs. DOM1 ved `60.555667° N, 4.885845° Ø`):**
  - **Terrenghøyde (DTM1):** `5.21 moh.`[^kartverket-hoydedata-dtm1].
  - **Overflatehøyde (DOM1):** `10.26 moh.`[^kartverket-hoydedata-dom1].
  - **Beregnet bygnings-/objekthøyde (DOM1 − DTM1):** `5.05 m` over terreng[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

[^brreg-northern-lights-sub]: Brønnøysundregistrene — Underenhet NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^brreg-northern-lights-main]: Brønnøysundregistrene — Hovedenhet NORTHERN LIGHTS JV DA (926 655 779)
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97-området
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (terrenghøyde) — Northern Lights Øygarden
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (overflatehøyde) — Northern Lights Øygarden
