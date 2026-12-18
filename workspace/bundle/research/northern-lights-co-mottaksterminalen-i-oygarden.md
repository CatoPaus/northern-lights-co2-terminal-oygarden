---
type: Research Concept
title: "Northern Lights CO₂-mottaksterminalen i Øygarden: teknisk arkitektur, kapasitet, regelverk, sikkerhet og drift"
description: Kildestyrt teknisk, operasjonell og regulatorisk grunnlagsanalyse av Northern Lights JV DAs CO₂-mottaksterminal i Energiparken i Øygarden og tilknyttet undersjøisk lagringsinfrastruktur i Aurora-komplekset (EL001).
tags: [northern-lights, oygarden, ccs, langskip, co2-lagring, regulering]
status: stable
generated: { by: icm-stage1/gemini-4-carbon, at: 2026-12-18T06:57:22Z }
verified:
  - { by: human:Cato-Paus-Skrede, at: 2026-12-18T07:02:02Z }
stale_after: 2027-01-17T06:57:22Z
sources:
  - id: brreg-northern-lights-jv-da
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: "Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA (926655779)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:57:22Z
  - id: brreg-northern-lights-avd-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: "Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA AVD RONG (935493161)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:57:22Z
  - id: kartverket-adresse-ljosoyvegen-97
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97&kommunenummer=4626
    title: "Kartverket Geonorge Adresse-API: Ljøsøyvegen 97, 5337 Rong (Øygarden 4626)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:57:22Z
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.88220,60.55245,4.89020,60.55745,CRS:84&count=25
    title: Kartverket Matrikkelen Bygningspunkt WFS 2.0 (Ljøsøyvegen 97 / Naturgassparken)
    mime_type: application/xml
    retrieved_at: 2026-12-18T06:57:22Z
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DTM1 (Digital terrengmodell 1 m)
    mime_type: application/json
    retrieved_at: 2026-12-18T06:57:22Z
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DOM1 (Digital overflatemodell 1 m)
    mime_type: application/json
    retrieved_at: 2026-12-18T06:57:22Z
  - id: lovdata-co2-lagringsforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf/sf-20141205-1517.xml
    title: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen (Lovdata Åpne Data, NLOD 2.0)
    mime_type: application/xml
    retrieved_at: 2026-12-18T06:57:22Z
  - id: lovdata-storulykkeforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf/sf-20160603-0569.xml
    title: Forskrift om tiltak for å forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer (storulykkeforskriften) (Lovdata Åpne Data, NLOD 2.0)
    mime_type: application/xml
    retrieved_at: 2026-12-18T06:57:22Z
  - id: regjeringen-fase2-utvidelse-2025
    resource: https://www.regjeringen.no/no/aktuelt/co2-lagringskapasiteten-for-northern-lights-utvides/id3109437/
    title: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-06-17T08:00:22Z
  - id: regjeringen-langskip-idrift-2025
    resource: https://www.regjeringen.no/no/aktuelt/langskip-settes-i-drift-et-globalt-gjennombrudd-for-karbonfangst-og-lagring/id3109272/
    title: Langskip settes i drift – et globalt gjennombrudd for karbonfangst og -lagring - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-07-22T10:10:18Z
  - id: regjeringen-tidslinje-langskip
    resource: https://www.regjeringen.no/no/tema/energi/co-handtering/tidslinje-ccs/id2864149/
    title: Tidslinje for Langskip (CCS) - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-10-29T14:51:34Z
  - id: regjeringen-ferdigstillelse-2025
    resource: https://www.regjeringen.no/no/aktuelt/northern-lights-anleggene-ferdigstilt-og-i-driftsfase/id3131194/
    title: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-10-29T14:34:28Z
  - id: miljodirektoratet-vedtak-2022
    resource: https://www.miljodirektoratet.no/sharepoint/downloaditem?id=01FM3LD2UW4GCMXZYFCFF3IU5HJTYFCH3Y
    title: Vedtak om tillatelse til injeksjon og lagring av CO2 – Northern Lights JV DA - Miljødirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-04-11T14:36:42Z
  - id: norskeutslipp-tillatelse-2025
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=899256&documentType=T&companyID=138281&aar=0&epslanguage=no
    title: Tillatelse etter forurensningsloven - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-12-11T07:44:40Z
  - id: miljodirektoratet-rorledning-2022
    resource: https://www.miljodirektoratet.no/hoeringer/2022/september-2022/northern-lights-soker-om-tillatelse-til-utslipp-i-forbindelse-med-klargjoring-og-oppstart-av-ny-rorledning/
    title: Northern Lights søker om tillatelse til utslipp i forbindelse med klargjøring og oppstart av ny rørledning - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
  - id: sodir-co2-faktasider
    resource: https://factpages.sodir.no/no/storage
    title: CO2-lagring - Factpages - Sokkeldirektoratet
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
  - id: havtil-samtykke-bruk-2025
    resource: https://www.havtil.no/tilsyn/samtykker/2025/northern-lights--samtykke-til-bruk/
    title: Northern Lights – samtykke til bruk - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
  - id: havtil-havindustriene-2026
    resource: https://www.havtil.no/contentassets/8cc3f6ec708e4bc5b8799fc3fab77a6d/sikkerhet-og-arbeidsmiljo-i-havindustriene-pa-nors-1.pdf
    title: Sikkerhet og arbeidsmiljø i havindustriene på norsk sokkel - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-08-12T10:54:30Z
  - id: dsb-samtykke-idriftsettelse-fase1
    resource: https://www.dsb.no/vedtak/samtykke-til-idriftsettelse-av-mottaksanlegg-for-co2-i-oygarden-kommune/
    title: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-01-30T00:00:00Z
  - id: dsb-horing-utvidelse-fase2
    resource: https://www.dsb.no/horinger/hoeringer-samtykker/utvidelse-av-co2-mellomlagringsanlegg-pa-ljosoyvegen-oygarden-kommune/
    title: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-10-14T00:00:00Z
  - id: dsb-samtykke-bygging-fase2-2025
    resource: https://www.dsb.no/vedtak/samtykke-til-bygging-av-utvidelse-av-mottak--og-mellomlagringsanlegg-for-co2-i-oygarden-kommune/
    title: Samtykke til bygging av utvidelse av mottak- og mellomlagringsanlegg for CO2 i Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-11-21T00:00:00Z
  - id: dsb-arsrapport-2024
    resource: https://www.dsb.no/siteassets/rapporter-og-publikasjoner/rapporter/dsb-arsrapport-2024-pub.pdf
    title: DSBs årsrapport 2024
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-04-29T11:58:25Z
  - id: ccsnorway-northern-lights
    resource: https://ccsnorway.com/no/transport-og-lagring-northern-lights/
    title: Northern Lights - CO2 transport og lagring - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-10-09T16:03:17Z
  - id: gassnova-forprosjekt
    resource: https://gassnova.no/app/uploads/sites/6/2020/10/Gassnovas-helkjederapport-redacted-version-som-publisert.pdf
    title: Demonstrasjon av fullskala CO2-håndtering - Rapport for avsluttet forprosjekt - Gassnova
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2021-11-05T10:42:04Z
  - id: equinor-forste-co2-2025
    resource: https://www.equinor.com/no/nyheter/20250825-forste-co2-lagret-i-northern-lights
    title: Første CO2 lagret i Northern Lights - Equinor
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
  - id: norlights-what-we-do
    resource: https://norlights.com/who-we-are/what-we-do/
    title: What we do - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-11-23T13:24:42Z
  - id: norlights-lca-value-chain
    resource: https://norlights.com/wp-content/uploads/2023/11/Report-Carbon-footprint-of-the-Northern-Lights-JV-co2-transport-and-storage-value-chain.pdf
    title: Carbon footprint of the Northern Lights JV CO2 transport and storage value chain
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2023-11-30T13:37:01Z
  - id: norlights-ku-2019
    resource: https://norlights.com/wp-content/uploads/2021/03/RE-PM673-00011-02-Impact-Assessment.pdf
    title: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2021-03-04T22:46:59Z
  - id: norlights-annual-report-2022
    resource: https://norlights.com/wp-content/uploads/2023/04/Northern-Lights-Annual-Report-2022.pdf
    title: Annual report 2022 | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2023-04-24T10:44:14Z
  - id: norlights-yara-2023
    resource: https://norlights.com/news/northern-lights-and-yara-signs-binding-agreement-on-co2-transport-and-storage/
    title: Northern Lights and Yara sign binding agreement on CO2 transport and storage
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-10-28T14:07:42Z
  - id: norlights-tilleggsutredning-el001-2025
    resource: https://norlights.com/wp-content/uploads/2025/03/EL001-Tilleggsutredning-for-Northern-Lights.pdf
    title: EL001 – Tilleggsutredning for Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-03-19T09:12:07Z
  - id: norlights-completion-2025
    resource: https://norlights.com/news/northern-lights-jv-receives-confirmation-of-completion/
    title: Northern Lights JV receives confirmation of completion
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-10-30T08:32:52Z
  - id: norlights-climate-award-nov-2025
    resource: https://norlights.com/news/longship-wins-the-climate-business-award-2025/
    title: Longship wins the Climate Business Award 2025 - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-12-05T12:13:54Z
  - id: norlights-phoenix-lti-dec-2025
    resource: https://norlights.com/news/northern-phoenix-delivered/
    title: Northern Phoenix delivered
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-12-02T11:34:18Z
  - id: norlights-eu-pmi-dec-2025
    resource: https://norlights.com/news/northern-lights-jv-designated-a-project-of-mutual-interest-by-the-european-union/
    title: Northern Lights JV designated a Project of Mutual Interest by the European Union
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2025-12-02T16:57:54Z
  - id: norlights-annual-report-2025
    resource: https://norlights.com/wp-content/uploads/2026/04/Northern-Lights-Annual-Report-2025.pdf
    title: Annual report 2025 | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-04-14T09:43:22Z
  - id: norlights-fleet-expansion-jan-2026
    resource: https://norlights.com/news/northern-lights-expands-the-fleet-with-four-more-co%E2%82%82-ships/
    title: Northern Lights expands the fleet with four more CO₂ ships
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-01-29T12:13:19Z
  - id: norlights-phase2-mar-2026
    resource: https://norlights.com/news/northern-lights-phase-2-expanding-europes-co%E2%82%82-storage-capacity/
    title: "Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity"
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-03-17T09:24:32Z
  - id: norlights-wastewater-mar-2026
    resource: https://norlights.com/news/northern-lights-has-injected-first-co%E2%82%82-from-wastewater/
    title: Northern Lights has injected first CO₂ from wastewater
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-11-16T16:33:23Z
  - id: norlights-purpose-jul-2026
    resource: https://norlights.com/news/northern-purpose-arrives-in-norway/
    title: Northern Purpose arrives in Norway
    mime_type: text/html
    retrieved_at: 2026-12-18T06:57:22Z
    last_modified: 2026-07-29T07:46:19Z
  - id: ccsnorway-concept-report-pm673
    resource: https://ccsnorway.com/wp-content/uploads/sites/6/2020/05/Northern-Lights-Project-Concept-report.pdf
    title: Northern Lights Project Concept report RE-PM673-00001 - CCS Norway
    mime_type: application/pdf
    retrieved_at: 2026-12-18T07:01:04Z
    last_modified: 2021-11-05T10:42:05Z
  - id: ccsnorway-feed-dg3
    resource: https://ccsnorway.com/wp-content/uploads/sites/6/2020/07/FEED-Study-Report-DG3_redacted_version_03-2.pdf
    title: FEED Study Report DG3 (redacted version) - CCS Norway
    mime_type: application/pdf
    retrieved_at: 2026-12-18T07:01:04Z
    last_modified: 2021-11-05T10:42:05Z
  - id: ccsnorway-forprosjekt-fullskala
    resource: https://ccsnorway.com/app/uploads/sites/6/2020/07/Helkjederapport_redacted-1.pdf
    title: Demonstrasjon av fullskala CO2-håndtering - CCS Norway
    mime_type: application/pdf
    retrieved_at: 2026-12-18T07:01:04Z
    last_modified: 2021-11-05T10:42:06Z
  - id: gassnova-regulatory-lessons
    resource: https://gassnova.no/app/uploads/sites/6/2022/07/Regulatory-lessons-learned-from-Longship-FINAL-WEB-1.pdf
    title: REGULATORY LESSONS LEARNED FROM LONGSHIP - Gassnova
    mime_type: application/pdf
    retrieved_at: 2026-12-18T07:01:04Z
    last_modified: 2022-09-02T11:10:17Z
  - id: norlights-ku-norsk-2019
    resource: https://norlights.com/wp-content/uploads/2021/03/EL001-Northern-Lights-Impact-Assessment-October-2019-Norwegian.pdf
    title: Konsekvensutredning - EL001 Northern Lights (PUD og PAD Del II)
    mime_type: application/pdf
    retrieved_at: 2026-12-18T07:01:04Z
    last_modified: 2021-03-04T22:46:36Z
  - id: norlights-annual-report-2024
    resource: https://norlights.com/wp-content/uploads/2025/04/Northern-Lights-4061-GS-Arsrapport-2024.pdf
    title: Annual report 2024 | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-18T07:01:04Z
    last_modified: 2025-04-24T07:26:26Z
  - id: miljodirektoratet-fase2-horing-2026
    resource: https://www.miljodirektoratet.no/hoeringer/2026/mars-2026/northern-lights-jv-da-soker-om-installering-og-klargjoring-av-undervannsinfrastruktur-for-okt-co2-lagring-pa-aurorafeltet-i-nordsjoen/
    title: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - Miljødirektoratet
    mime_type: text/html
    retrieved_at: 2026-12-18T07:01:04Z
x-okstudio-adjudications:
  - id: item-1-samlet-tankkapasitet-i-fase-1-12
    number: 1
    kind: select-value
    title: Samlet tankkapasitet i Fase 1 (12 tanker)
    summary: 7 500 m³ totalt i Northern Lights' LCA-rapport[^norlights-lca-value-chain] 680 m³ per tank (= 8 160 m³ for 12 tanker) hos CCS Norway[^ccsnorway-northern-lights] vs. 8 750 m³ (og ~15 300 m³ for 21 tanker) hos DSB[^dsb-horing-utvidelse-fase2] Avspeiler sannsynligvis skillet mellom operativt nyttbart buffervolum (tilpasset ett 7 500 m³-skip), nominelt enkeltvolum og geometrisk bruttovolum inkl. rør/systemvolum i DSBs risikosøknad.
    options:
      - label: "7"
        value: "7"
        sourceIds: [norlights-lca-value-chain]
      - label: "680"
        value: "680"
        sourceIds: [ccsnorway-northern-lights, dsb-horing-utvidelse-fase2]
    status: resolved
    selected: "Verdiene har ulike tekniske og regulatoriske roller og er alle gyldige innenfor sitt bruksområde: 7 500 m³ angir det operative arbeidsvolumet for de 12 mellomlagringstankene (dimensjonert for én skipslast på 7 500 m³ flytende $\\text{CO}_2$, med driftstrykk 13–18 barg i toppen av landtankene og fyllingsmargin for gassfase), 680 m³ per tank (8 160 m³ for 12 tanker) er enkeltbeholdernes oppgitte nominelle lagerkapasitet hos CCS Norway, mens 8 750 m³ i Fase 1 (og ca. 15 300 m³ for 21 tanker etter tilførsel av 6 550 m³ i Fase 2) er det totale geometriske kjemikalie-/bruttovolumet som ligger til grunn for DSBs samtykke- og risikovurdering etter…"
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
  - id: item-2-lengde-pa-12-tommers
    number: 2
    kind: select-value
    title: Lengde på 12-tommers eksportrørledning
    summary: 100 km i driftsmeldinger (2025–2026) fra Northern Lights og Equinor samt LCA-rapport[^norlights-completion-2025] [^equinor-forste-co2-2025] [^norlights-lca-value-chain] 110 km hos CCS Norway og i Northern Lights' årsrapport for 2022[^ccsnorway-northern-lights] [^norlights-annual-report-2022] Avrundet trassélengde i kommunikasjon (~100 km) kontra innmålt sveiset rørledningslengde (~110 km) under fabrikasjon i 2022.
    options:
      - label: 100 km i
        value: 100 km i
        sourceIds: [norlights-completion-2025, equinor-forste-co2-2025, norlights-lca-value-chain]
      - label: 110 km hos
        value: 110 km hos
        sourceIds: [ccsnorway-northern-lights, norlights-annual-report-2022]
    status: resolved
    selected: "Begge tall forekommer i offisielle primærkilder med ulik avgrensning: I den norskspråklige konsekvensutredningen til PUD og PAD Del II spesifiseres hovedrøret som en 100 km lang `12¾\"`-rørledning fra mottaksanlegget på land frem til primær injeksjonsbrønn (med innebygd transportkapasitet på 5–7 millioner tonn $\\text{CO}_2$/år tilstrekkelig for Fase 2), mens 110 km benyttes i CCS Norways oversikt over samlet rørledningssystem."
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
  - id: item-3-antall-skip-knyttet-til-fase-1
    number: 3
    kind: select-value
    title: Antall skip knyttet til Fase 1
    summary: 2 spesialbygde skip omfattet av statens ferdigstillelsesbekreftelse under Langskip-tilskuddsavtalen[^regjeringen-ferdigstillelse-2025] 4 skip × 7 500 m³ omtalt av Northern Lights som fullført flåte for Fase 1-operasjoner i juli 2026[^norlights-purpose-jul-2026] [^ccsnorway-northern-lights] De to første skipene inngår i den statlig delfinansierte Langskip-leveransen, mens skip nr. 3 og 4 ble kontrahert kommersielt for å betjene Yara og Ørsted innenfor Fase 1-anleggets kapasitet på 1,5 Mtpa.
    options:
      - label: 2 spesialbygde skip
        value: 2 spesialbygde skip
        sourceIds: [regjeringen-ferdigstillelse-2025]
      - label: 4 skip
        value: 4 skip
        sourceIds: [norlights-purpose-jul-2026, ccsnorway-northern-lights]
    status: resolved
    selected: "Verdiene representerer to distinkte kontraktsrammer: 2 spesialbygde skip (*Northern Pioneer* og *Northern Pathfinder*, levert i 2024) utgjør den statlig delfinansierte skipskapasiteten som kreves og er ferdigstillelsesbekreftet (1. oktober 2025) under Langskip-tilskuddsavtalen for å betjene ett eller to norske fangstanlegg, mens 4 skip × 7 500 m³ (inkludert de kommersielt kontraherte søsterskipene *Northern Phoenix* og *Northern Purpose*, fulltallige i juli 2026) utgjør den samlede flåten som betjener full Fase 1-terminalkapasitet på 1,5 Mt/år inkludert kommersielle laster fra Yara og Ørsted."
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
  - id: item-4-foretakets-selskapsform
    number: 4
    kind: select-value
    title: Foretakets selskapsform
    summary: "`NORTHERN LIGHTS JV DA` (Ansvarlig selskap med delt ansvar) i Enhetsregisteret og Miljødirektoratets vedtak[^brreg-northern-lights-jv-da] [^miljodirektoratet-vedtak-2022] Omtalt som *«Northern Lights JV ASA»* hos DSB[^dsb-samtykke-idriftsettelse-fase1] og *«Northern Lights JV AS»* i én pressemelding fra Energidepartementet[^regjeringen-ferdigstillelse-2025] Enhetsregisteret (`926655779`, organisasjonsform `DA`) er juridisk autoritativt; `ASA`/`AS` i enkelte forvaltningsdokumenter er skrivefeil."
    options:
      - label: NORTHERN LIGHTS JV DA
        value: NORTHERN LIGHTS JV DA
        sourceIds: [brreg-northern-lights-jv-da, miljodirektoratet-vedtak-2022]
      - label: Northern Lights JV ASA
        value: Northern Lights JV ASA
        sourceIds: [dsb-samtykke-idriftsettelse-fase1, regjeringen-ferdigstillelse-2025]
    status: resolved
    selected: NORTHERN LIGHTS JV DA
    note: Juridisk autoritativt foretaksnavn i Brønnøysundregistrene Enhetsregisteret er `NORTHERN LIGHTS JV DA` (org.nr. `926655779`, organisasjonsform `DA` – *Ansvarlig selskap med delt ansvar*, stiftet 5. februar 2021), som også benyttes konsekvent i Miljødirektoratets vedtak og høringer i 2022–2026; formene *«ASA»* og *«AS»* i enkeltdokumenter er rene skrivefeil.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
  - id: item-5-matrikkel-og-konstruksjonshoyde
    number: 5
    kind: select-value
    title: Matrikkel og konstruksjonshøyde
    summary: "`Gnr. 241, Bnr. 194` med 9,20 m beregnet høyde (`DOM1 − DTM1`) i Kartverket LiDAR[^kartverket-adresse-ljosoyvegen-97] [^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1] `Gnr./bnr. 241/180, 237, 238, 257` i DSB-søknaden[^dsb-horing-utvidelse-fase2] og trykktanker på > 30 m høyde hos CCS Norway[^ccsnorway-northern-lights] Adressekoordinaten for Ljøsøyvegen 97 treffer bygningsmassen ved adkomst/administrasjon (`241/194`), mens selve prosess- og tankparken strekker seg over tilstøtende bruksnumre i Energiparken."
    options:
      - label: Gnr. 241, Bnr. 194
        value: Gnr. 241, Bnr. 194
        sourceIds: [kartverket-adresse-ljosoyvegen-97, kartverket-hoydedata-dtm1, kartverket-hoydedata-dom1]
      - label: Gnr./bnr. 241/180, 237, 238, 257
        value: Gnr./bnr. 241/180, 237, 238, 257
        sourceIds: [dsb-horing-utvidelse-fase2, ccsnorway-northern-lights]
    status: resolved
    selected: "Begge matrikkelangivelser og høyder gjelder reelle, men fysisk adskilte deler av anleggsområdet i Energiparken: `Gnr. 241, Bnr. 194` er den offisielle adresserte vegtomten for Ljøsøyvegen 97 (med beregnet bygningshøyde 9,20 m over terreng i Kartverkets LiDAR-punkt ved adkomst-/bygningsmassen), mens de tilstøtende bruksnumrene `gnr./bnr. 241/180, 241/237, 241/238 og 241/257` i DSBs høringsvedtak omfatter selve prosess- og mellomlagringsområdet med de > 30 meter høye vertikale $\\text{CO}_2$-trykktankene."
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
  - id: item-6-eksakte-utlopsparametere-etter
    number: 6
    kind: open-gap
    title: Eksakte utløpsparametere etter eksportpumper og varmevekslere på land
    summary: Mens innløpstilstanden i skip og mellomlagringstanker er bekreftet til 15 barg og −26 °C[^ccsnorway-northern-lights] [^norlights-ku-2019], oppgir ikke de åpne primærkildene eksakt dimensjonerende utløpstrykk (bar), utløpstemperatur (°C) til eksportrørledningen eller installert elektrisk merkeytelse (MW) på eksportpumpene og varmevekslerne i henholdsvis Fase 1 og Fase 2.
    options: []
    status: resolved
    selected: Ifølge PUD/PAD-konsekvensutredningen (kap. 3.7) og konseptrapport `RE-PM673-00001` mottas flytende $\text{CO}_2$ fra skip ved 13–18 barg i toppen av landtankene, trykkøkes først av boosterpumper mellom tankmanifold og eksportpumper til nødvendig sugetrykk, pumpes videre av frekvensstyrte (VSD) eksportpumper i parallell med én boosterpumpe hver, og varmes nedstrøms eksportpumpene i et eksport-oppvarmingselement til en utløpstemperatur på 1 °C for å forhindre innfrysing av sjøvann i ilandføringstunnelen (*landfall tunnel*) og på havbunnen (i tillegg til et separat oppvarmingselement for gassretur til skip).
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
  - id: item-7-kvantitativ-tabell-for
    number: 7
    kind: open-gap
    title: Kvantitativ tabell for urenhetsgrenser (ppm / mol-%) i $\text{CO}_2$-strømmen
    summary: Det er verifisert at all rensing skjer ved fangstanleggene før flytendegjøring[^gassnova-forprosjekt], og at uforenlige $\text{CO}_2$-strømmer reguleres strengt etter lagringsregelverket[^lovdata-co2-lagringsforskriften], men Northern Lights' detaljerte kommersielle spesifikasjonstabell for maksimale enkeltkonsentrasjoner av sporkomponenter (som $\text{H}_2\text{O}$, $\text{O}_2$, $\text{H}_2\text{S}$, $\text{SO}_x$, $\text{NO}_x$ og aminer) er ikke gjengitt verbatim i de innhentede dokumentene.
    options: []
    status: resolved
    selected: "Northern Lights' prosjektspesifikasjon for flytende $\\text{CO}_2$ er offentliggjort verbatim i konseptrapport `RE-PM673-00001` (Tabell 3-5) og `FEED Study Report DG3` med følgende øvre grenseverdier i $\\text{ppm (mol)}$: vann ($\\text{H}_2\\text{O}$) $\\le 30$ (hindrer hydratblokkering og fritt vann/korrosjon), oksygen ($\\text{O}_2$) $\\le 10$ (hindrer korrosjon i nedre brønnkomplettering ved kontakt med kloridholdig formasjonsvann), svoveloksider ($\\text{SO}_x$) $\\le 10$, nitrogenoksider ($\\text{NO}_x$) $\\le 10$, hydrogensulfid ($\\text{H}_2\\text{S}$) $\\le 9$, karbonmonoksid ($\\text{CO}$) $\\le 100$, aminer $\\le 10$, ammoniakk ($\\text{NH}_3$)…"
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
  - id: item-8-kontrollromsorganisering-pa-land
    number: 8
    kind: open-gap
    title: Kontrollromsorganisering på land og oppdatert forurensningstillatelse for Fase 2
    summary: Mens fjernstyring av undervannsbrønnene fra Oseberg-plattformen[^norlights-annual-report-2022] og Equinors rolle som driftsansvarlig TSP[^equinor-forste-co2-2025] er verifisert, spesifiserer ikke kildene hvorvidt landterminalen på Ljøsøyvegen 97 døgnbemannes fra eget lokalt kontrollrom eller samkjøres fra Equinors eksisterende kontrollrom på Sture/Kollsnes i Øygarden. Videre gjelder den publiserte tillatelsen på Norske utslipp (oppdatert desember 2025) fortsatt Fase 1-rammen på 37,5 millioner tonn over 25 år[^norskeutslipp-tillatelse-2025]; søknads- eller vedtaksstatus hos Miljødirektoratet for oppjustert lagringsramme etter forurensningsloven for Fase 2 (≥ 5 Mtpa fra 2028) bør bekreftes før Stage 2.
    options: []
    status: resolved
    selected: PUD/PAD-konsekvensutredningen (kap. 3.17) og Northern Lights' årsrapport for 2024 bekrefter at mottaksterminalen i Øygarden er et høyt automatisert, delvis bemannet anlegg med lav grunnbemanning og eget lokalt kontrollrom, som i ordinær døgndrift (24/7) fjernstyres fra et sentralt fjernkontrollrom på Equinors Sture-terminal (*remote central control room at Sture*, installert i 2024); landkontrollrommet styrer injeksjonsraten via brønnens strupeventil (*choke valve*) under normal drift, mens Oseberg feltsenter opererer brønnen ved innstengning og oppstart, med kontinuerlig brønnovervåkning i begge kontrollrom.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-18T07:01:05Z
---

# Northern Lights CO₂-mottaksterminalen i Øygarden: teknisk arkitektur, kapasitet, regelverk, sikkerhet og drift

**Northern Lights CO₂-mottaksterminalen** i **Energiparken** (tidligere omtalt som Naturgassparken) på Ljøsøyvegen 97 i Øygarden kommune utgjør det landbaserte knutepunktet i verdens første åpne, grensekryssende infrastruktur for transport og permanent geologisk lagring av karbondioksid ($\text{CO}_2$)[^norlights-what-we-do] [^equinor-forste-co2-2025]. Anlegget inngår i **Fase 1** som transport-, mottaks- og lagringskomponenten i den norske statens fullskala demonstrasjonsprosjekt for karbonfangst og -lagring, **Langskip** (*Longship*)[^regjeringen-langskip-idrift-2025] [^regjeringen-ferdigstillelse-2025].

Etter at første skipslast med flytende $\text{CO}_2$ fra Heidelberg Materials' sementfabrikk i Brevik ble mottatt våren/forsommeren 2025, startet permanent injeksjon i **Aurora-reservoaret** (`EL001`) **21. august 2025**[^regjeringen-ferdigstillelse-2025] [^norlights-completion-2025]. Energidepartementet utstedte formell ferdigstillelsesbekreftelse for Fase 1-anleggene med virkning fra **1. oktober 2025**, noe som markerte overgangen til ordinær driftsfase med en kapasitet på **1,5 millioner tonn $\text{CO}_2$ per år (Mtpa)**[^regjeringen-ferdigstillelse-2025] [^norlights-completion-2025]. Parallelt pågår utbyggingen av **Fase 2** etter endelig investeringsbeslutning i mars 2025 og godkjent utbyggingsplan (PUD) i juni 2025, som mer enn tredobler kapasiteten til **minst 5 millioner tonn $\text{CO}_2$ per år innen 2028**[^regjeringen-fase2-utvidelse-2025] [^norlights-phase2-mar-2026].

---

## 1. Foretaksstruktur, eierskap og fysisk lokalisering

Autoritative register- og kartdata er dokumentert i arbeidsrommets referansefil [/references/northern-lights-jv-da-oygarden.md](/references/northern-lights-jv-da-oygarden.md) og supplert av selskaps- og myndighetskilder.

### 1.1 Juridisk enhet, eierskap og driftsoperatør

- **Hovedenhet:** **NORTHERN LIGHTS JV DA** (organisasjonsnummer `926655779`), registrert som *Ansvarlig selskap med delt ansvar* (`DA`), stiftet `2021-02-05` og registrert i Enhetsregisteret `2021-02-23`[^brreg-northern-lights-jv-da]. Selskapets forretningsadresse er Byfjordparken 15, 4007 Stavanger (kommunenummer `1103`), med næringskode `38.320` (*Drift av deponi og permanent lagring av avfall*) og 30 registrerte ansatte i hovedenheten[^brreg-northern-lights-jv-da].
- **Underenhet i Øygarden:** **NORTHERN LIGHTS JV DA AVD RONG** (organisasjonsnummer `935493161`, registrert oppstartsdato `2025-04-01`), med beliggenhetsadresse **Ljøsøyvegen 97, 5337 Rong** i Øygarden kommune (kommunenummer `4626`)[^brreg-northern-lights-avd-rong].
- **Eierskap og operatørrolle:** Northern Lights JV DA eies med like andeler (1/3 hver) av **Equinor**, **Shell** og **TotalEnergies**[^equinor-forste-co2-2025] [^miljodirektoratet-vedtak-2022]. Selskapet overtok **7. juni 2021** rollen som formell operatør for utnyttelsestillatelse **`EL001`** på norsk kontinentalsokkel[^norlights-annual-report-2022].
- **Teknisk tjenesteleverandør (TSP):** **Equinor** har som *Technical Service Provider* (TSP) vært ansvarlig for prosjektering og utbygging av både landanlegget i Øygarden og havbunnsanleggene på vegne av partnerskapet, og innehar også det operative driftsansvaret for $\text{CO}_2$-anlegget[^equinor-forste-co2-2025]. Hovedleverandør for fabrikasjon og installasjon av prosessanlegget på land i Fase 1 var Aker Solutions[^norlights-annual-report-2022].

### 1.2 Geografisk plassering, matrikkel og terrengforhold

- **Industriområde:** Mottaksterminalen ligger i **Energiparken** på Ljøsøyna/Rong i Øygarden kommune på vestkysten av Vestland, i samme regionale petroleums- og gassklynge som Kollsnes prosessanlegg, Sture oljeterminal og Gasnors LNG-anlegg[^norlights-what-we-do] [^norlights-ku-2019].
- **Matrikkel og koordinater:** Offisiell vegadresse Ljøsøyvegen 97 er i Kartverkets matrikkel knyttet til **Gnr. 241, Bnr. 194** (adresse-ID `6392184630`) med representasjonspunkt `60.554948° N`, `4.886203° Ø` (`EPSG:4258`)[^kartverket-adresse-ljosoyvegen-97]. I Matrikkelens bygningspunkt-tjeneste (WFS) er det registrert 9 bygninger i søkevinduet rundt adressen, der nærmeste bygning har bygningsnummer `300835645` (bygningstype `319`, næringsgruppe `C`, ikke kulturminne)[^kartverket-wfs-bygningspunkt]. I søknaden til DSB for Fase 2-utvidelsen av prosess- og tankområdet omfattes i tillegg nabobruksnumrene **gnr./bnr. `241/180`, `241/237`, `241/238` og `241/257`**[^dsb-horing-utvidelse-fase2].
- **Terreng- og konstruksjonshøyder:** Ved LiDAR-målepunktet `60.554935° N, 4.886321° Ø` på `241/194` er terrenghøyden (**DTM1**) **2,20 moh.** og overflatehøyden (**DOM1**) **11,40 moh.**, tilsvarende en bygningshøyde på **9,20 meter** over terreng[^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1]. På selve tankområdet rager de vertikale $\text{CO}_2$-trykktankene **over 30 meter** over terreng[^ccsnorway-northern-lights].

---

## 2. Teknisk arkitektur i hele verdikjeden

Northern Lights-verdikjeden kobler spredte industrielle punktutslipp i Norge og Nord-Europa til permanent geologisk lagring i Nordsjøen uten bruk av ny fast offshoreplattform[^norlights-purpose-jul-2026] [^ccsnorway-northern-lights]. Utformingen og driften av mottaksterminalen bygger i stor grad på kjent teknologi fra håndtering av flytende petroleumsgass (LPG) og undervanns petroleumsproduksjon[^ccsnorway-northern-lights] [^havtil-havindustriene-2026].

```mermaid
flowchart LR
    subgraph Fangst["1. Fangst og transport"]
        C1["Industrielle fangstanlegg (flytendegjøring og rensing)"]
        S1["Dedikerte LCO2-skip (7 500 m3 / 12 000 m3, 15 barg, -26 C)"]
        T1["Tankbil-leveranser (biogen CO2 pilot, 7 000 t/år)"]
        C1 --> S1
    end

    subgraph Landanlegg["2. Mottaksterminal i Øygarden (Ljøsøyvegen 97)"]
        K1["Importkai 1 og Kai 2 (lossearmer og landstrøm)"]
        M1["Mellomlagringstanker (Fase 1: 12 tanker / Fase 2: 21 tanker)"]
        P1["Eksportpumper og varmevekslere (trykkøkning og oppvarming)"]
        K1 --> M1
        M1 --> P1
    end

    subgraph Sokkel["3. Rørtransport og havbunnslagring (EL001 Aurora)"]
        R1["12-tommers undersjøisk rørledning (100-110 km)"]
        O1["Oseberg-plattformen (kontrollkabel, kraft og fiberoptikk)"]
        B1["Havbunnsbrønner ~305 m dyp (Fase 1: A-7 AH og C-1H / Fase 2: +2 brønner)"]
        G1["Aurora-reservoaret ~2 600 m under havbunnen (Johansen / Cook / Statfjord)"]
        R1 --> B1
        O1 --> B1
        B1 --> G1
    end

    S1 --> K1
    T1 --> M1
    P1 --> R1
```

### 2.1 Skipstransport, bilmottak og kaianlegg

- **Fase 1-skipsflåte (4 × 7 500 m³):** For å betjene de norske Langskip-anleggene (ca. 700 km seilingsdistanse fra Østlandet) og de første europeiske kundene opererer Northern Lights fire spesialbygde søsterskip med lastekapasitet på **7 500 m³** flytende $\text{CO}_2$: *Northern Pioneer*, *Northern Pathfinder*, *Northern Phoenix* (levert desember 2025) og *Northern Purpose* (levert fra Dalian Shipbuilding Offshore Company og ankommet Norge i juli 2026)[^ccsnorway-northern-lights] [^norlights-phoenix-lti-dec-2025] [^norlights-purpose-jul-2026]. Skipene er **130 meter** lange med **8 meter** dypgående, har thrustere forut og akter, drives primært på flytende naturgass (**LNG**) med marin dieselolje (MDO) som pilotdrivstoff, og er utstyrt med vindassistert rotorseil, skrog-luftsmøring (*air lubrication*) samt ca. **45 minutters batteridrift** ved anløp og avgang[^norlights-lca-value-chain] [^norlights-ku-2019].
- **Fase 2-flåteutvidelse (fra 4 til 8 skip):** Som del av Fase 2 utvides flåten med fire nye fartøy til totalt **åtte dedikerte $\text{CO}_2$-skip**[^norlights-phase2-mar-2026]. I januar 2026 tildelte Northern Lights JV DA langsiktige tidscertepartier til et konsortium av Kawasaki Kisen Kaisha («K» LINE) og MISC Berhad (ett skip tildelt, med opsjon/tildeling av skip nr. to i april 2026) samt Mitsui O.S.K. Lines (to skip)[^norlights-fleet-expansion-jan-2026]. De tre første tildelte nybyggene har hver en lastekapasitet på **12 000 m³**, bygges ved verftene Dalian Shipbuilding Offshore Co. (DSOC) og HD Hyundai Heavy Industries (HHI), og leveres mellom andre halvår 2028 og første halvår 2029[^norlights-fleet-expansion-jan-2026].
- **Kaianlegg, lossearmer og landstrøm:** Ved anløp i Øygarden kobles skipene til **landstrøm** ved kai og losser flytende $\text{CO}_2$ gjennom dedikerte **lossearmer** (*offloading arms*) inn til tankparken[^norlights-ku-2019] [^dsb-horing-utvidelse-fase2]. Fase 2 omfatter bygging av en **ny kai (Jetty 2)** med landstrømanlegg for å håndtere større skip og hyppigere anløp[^norlights-phase2-mar-2026] [^dsb-horing-utvidelse-fase2].
- **Tankbilmottak:** Siden februar 2026 har terminalen også mottatt flytende biogen $\text{CO}_2$ levert med **tankbiler** som losser direkte til tankanlegget i Øygarden[^norlights-wastewater-mar-2026].

### 2.2 Mellomlagringstanker og prosessanlegg på land

- **Trykk- og temperaturregime:** Flytende $\text{CO}_2$ transporteres på skip og mellomlagres på land i trykktanker ved **15 barg trykk og −26 °C**[^ccsnorway-northern-lights] [^norlights-ku-2019].
- **Fravær av renseanlegg på terminalen:** Mottaksterminalen har ikke eget prosessanlegg for kjemisk rensing av $\text{CO}_2$[^gassnova-forprosjekt]. Under forprosjektet dokumenterte Northern Lights at rensing av mottatt flytende $\text{CO}_2$ på terminalen ville krevd full fordampning, rensing i gassfase og påfølgende rekondensering; all rensing og tørking gjennomføres derfor hos fangstaktørene som en integrert del av flytendegjøringsprosessen før skipning[^gassnova-forprosjekt].
- **Tankpark i Fase 1 og Fase 2:** I Fase 1 består mellomlageret av **12 vertikale trykktanker**, hver med en høyde på over **30 meter** (oppgitt til 680 m³ per tank hos CCS Norway, 7 500 m³ samlet kapasitet i Northern Lights' verdikjedestudie og 8 750 m³ i DSBs høringsgrunnlag; se avsnitt 7.1)[^ccsnorway-northern-lights] [^norlights-lca-value-chain] [^dsb-horing-utvidelse-fase2]. I juli 2025 ankom **9 nye lagringstanker** av samme type til Øygarden for Fase 2, noe som øker tankparken til **21 tanker** med en samlet kapasitet på ca. **15 300 m³** (en økning på ca. 6 550 m³ i DSB-søknaden)[^norlights-annual-report-2025] [^dsb-horing-utvidelse-fase2].
- **Eksportpumper, oppvarming og kraftforsyning:** Fra mellomlagringstankene mates flytende $\text{CO}_2$ gjennom **pumper** (trykkøkning for rørtransport og brønninjeksjon) og **oppvarmingsanlegg / varmevekslere** før utsending i den undersjøiske rørledningen[^ccsnorway-northern-lights]. Fase 2 utvider landanlegget med ekstra pumpekapasitet, nye prosessfundamenter og en ny **transformatorstasjon** (*substation*)[^regjeringen-fase2-utvidelse-2025] [^norlights-phase2-mar-2026].

### 2.3 Undersjøisk rørledning, fjernstyring og Aurora-lagringskomplekset (`EL001`)

- **Undersjøisk eksportrørledning:** Fra Energiparken i Øygarden transporteres $\text{CO}_2$ i en **12 tommers** (12-inch) undersjøisk rørledning til injeksjonsbrønnene i Nordsjøen[^norlights-lca-value-chain] [^ccsnorway-northern-lights]. Rørledningens lengde oppgis til **100 km** i nyere driftsmeldinger fra Northern Lights og Equinor (og **110 km** i CCS Norways faktaoversikt og årsrapporten for 2022; se avsnitt 7.1)[^norlights-completion-2025] [^equinor-forste-co2-2025] [^ccsnorway-northern-lights] [^norlights-annual-report-2022]. Hovedrørledningen ble allerede fra starten dimensjonert for en kapasitet på rundt **5 millioner tonn $\text{CO}_2$ per år**, slik at den kan føre Fase 2-volumene uten legging av ny hovedrørledning fra land, men med en forlengelse av rørsystemet på havbunnen frem til nye injeksjonsbrønner[^norlights-lca-value-chain] [^ccsnorway-northern-lights] [^norlights-phase2-mar-2026].
- **Fjernstyring via Oseberg-plattformen:** Injeksjonsbrønnene er lokalisert på ca. **305 meters vanndybde** (ved brønn `31/5-C-1`) og opereres som havbunnsinstallasjoner uten egen plattform[^miljodirektoratet-rorledning-2022] [^ccsnorway-northern-lights]. Kontrollkabel (*umbilical*), likestrøms-/kraftkabel og fiberoptisk kabel (*DC/FO*) er installert mellom **Oseberg-plattformen** og undervannsbrønnene for kraftforsyning, hydraulikk og styringssignaler[^norlights-annual-report-2022] [^norlights-lca-value-chain].
- **Geologi og injeksjonsbrønner i `EL001`:** Lagringskomplekset **Aurora** ligger i utnyttelsestillatelse **`EL001`** (tildelt i januar 2019), om lag **2 600 meter under havbunnen** (i dybdeintervallet 2 000–3 000 meter)[^norlights-what-we-do] [^norlights-lca-value-chain]. Bekreftelsesbrønnen *Eos* ble boret i mars 2020 og verifiserte reservoar- og forseglingsegenskapene[^norlights-what-we-do]. Lagringskomplekset omfatter **Dunlin-gruppen** og **Statfjord-gruppen**: $\text{CO}_2$ injiseres primært i porøs og permeabel saltvannsfylt sandstein i **Johansen-formasjonen**, lagres i Johansen- og overliggende **Cook-formasjonen** (forseglet av tett takbergart/skifer), og omfatter også tillatelse til lagring i Statfjord-gruppen[^norskeutslipp-tillatelse-2025] [^gassnova-forprosjekt].
  - **Fase 1-brønner (2 brønner):** Primær injeksjonsbrønn **`A-7 AH`** (`60°34'35,13'' N, 3°26'36,12'' Ø`) og beredskapsbrønn **`C-1H`** / `31/5-C-1` (`60°30'48,51'' N, 3°28'12,11'' Ø`)[^norskeutslipp-tillatelse-2025] [^miljodirektoratet-rorledning-2022].
  - **Fase 2-brønner (+2 brønner):** Antall injeksjonsbrønner til havs økes fra **to til fire**, med planlagt borestart for de to nye brønnene i **2027**[^regjeringen-fase2-utvidelse-2025] [^norlights-eu-pmi-dec-2025].

---

## 3. Kapasitet, utbyggingsfaser og operasjonelle milepæler

Tabellen under oppsummerer de verifiserte tekniske og finansielle rammene for Fase 1 og Fase 2 ved utgangen av 2026.

| Parameter | Fase 1 (Langskip-grunnkapasitet) | Fase 2 (Kommersiell ekspansjon) |
| :--- | :--- | :--- |
| **Årlig transport- og lagringskapasitet** | **1,5 millioner tonn $\text{CO}_2$/år** (fullbooket)[^equinor-forste-co2-2025] | **Minst 5,0 millioner tonn $\text{CO}_2$/år** (total systemkapasitet)[^regjeringen-fase2-utvidelse-2025] [^norlights-phase2-mar-2026] |
| **Tillatt 25-års lagringsvolum (Fase 1-vedtak)** | **37,5 millioner tonn $\text{CO}_2$** over 25 år[^norskeutslipp-tillatelse-2025] | Omfatter høyere sluttvolum i `EL001` (tilleggsutredet 2025)[^norlights-tilleggsutredning-el001-2025] |
| **Finansieringsmodell og investeringsramme** | Del av Langskip; statlig investerings- og driftstilskudd (inntil 10 år)[^regjeringen-ferdigstillelse-2025] | **7,5 mrd. NOK** kommersiell investering inkl. **131 mill. EUR** EU CEF-støtte (0 NOK norsk statsstøtte)[^regjeringen-fase2-utvidelse-2025] |
| **Mellomlagringstanker i Øygarden** | **12 vertikale trykktanker** (7 500–8 750 m³ oppgitt)[^norlights-lca-value-chain] [^dsb-horing-utvidelse-fase2] | **+9 nye trykktanker** (ankommet juli 2025) → **21 tanker** (~15 300 m³)[^norlights-annual-report-2025] [^dsb-horing-utvidelse-fase2] |
| **Kaianlegg i Øygarden** | **Importkai 1** med lossearmer og landstrøm[^norlights-ku-2019] | **+Ny kai (Jetty 2)** med landstrøm for større og hyppigere skip[^norlights-phase2-mar-2026] [^dsb-horing-utvidelse-fase2] |
| **Prosessutstyr på land** | Eksportpumper og oppvarmingsanlegg[^ccsnorway-northern-lights] | Økt pumpekapasitet og ny transformatorstasjon[^regjeringen-fase2-utvidelse-2025] [^norlights-phase2-mar-2026] |
| **Dedikert skipsflåte** | **4 skip × 7 500 m³** (alle levert per juli 2026; 2 skip inngår i statens tilskuddsavtale)[^norlights-purpose-jul-2026] [^regjeringen-ferdigstillelse-2025] | **+4 nye skip** (tre første på **12 000 m³**) → totalt **8 skip** (levering H2 2028 – H1 2029)[^norlights-phase2-mar-2026] [^norlights-fleet-expansion-jan-2026] |
| **Undersjøisk rørledning og brønner** | 12" hovedrør (100–110 km); **2 brønner** (`A-7 AH`, `C-1H`)[^norskeutslipp-tillatelse-2025] [^ccsnorway-northern-lights] | Eksisterende 12" hovedrør + forlenget havbunnsrør; **4 brønner** (+2 bores i 2027)[^norlights-phase2-mar-2026] [^norlights-eu-pmi-dec-2025] |
| **Driftsstatus (per desember 2026)** | **I ordinær drift** (første injeksjon 21.08.2025; ferdigstillelse bekreftet 01.10.2025)[^norlights-completion-2025] | **Under bygging** (byggestart land august 2025; DSB-samtykke 19.11.2025; drift **2028**)[^norlights-phase2-mar-2026] [^dsb-samtykke-bygging-fase2-2025] |

### Sentrale utviklings- og driftsmilepæler

1. **Konsesjon og utbyggingsvedtak (2019–2021):** Utnyttelsestillatelse `EL001` ble tildelt i januar 2019[^norlights-what-we-do]. Stortinget vedtok Langskip-satsingen (Meld. St. 33 (2019–2020)) i januar 2021, og PUD/PAD for Fase 1 ble første gang godkjent av departementet i februar 2021[^regjeringen-tidslinje-langskip] [^norskeutslipp-tillatelse-2025]. DSB ga Equinor ASA byggetillatelse/samtykke for mottaksanlegget 15. april 2021[^dsb-samtykke-idriftsettelse-fase1].
2. **Myndighetssamtykker og oppstart av Fase 1 (2024–2025):** DSB ga samtykke til idriftsettelse av landanlegget i 2024[^dsb-arsrapport-2024]. I mai 2025 forelå alle sluttgodkjenninger for injeksjon og lagring, inkludert Havindustritilsynets samtykke til bruk av 12. mai 2025[^havtil-samtykke-bruk-2025]. Første testlast med flytende $\text{CO}_2$ fra Heidelberg Materials i Brevik ble sendt i mai / starten av juni 2025 og losset til lagertankene i Øygarden[^regjeringen-ferdigstillelse-2025] [^regjeringen-langskip-idrift-2025].
3. **Første injeksjon og overgang til driftsfase (august–oktober 2025):** Den **21. august 2025** ble de første $\text{CO}_2$-volumene pumpet fra Øygarden gjennom rørledningen og injisert i Aurora-reservoaret[^norlights-completion-2025]. Energidepartementet utstedte ferdigstillelsesbekreftelse under tilskuddsavtalen med virkning fra **1. oktober 2025**, som innledet en seks måneders innkjøringsperiode og en driftsfase med statlig driftstilskudd i inntil ti år[^regjeringen-ferdigstillelse-2025] [^norlights-completion-2025]. Ved utgangen av november 2025 anløp skip fra Brevik ukentlig, og rundt **1 000 tonn flytende $\text{CO}_2$** ble lagret under Nordsjøen per dag[^norlights-climate-award-nov-2025]. Høsten 2025 utstedte Northern Lights også sitt første verifiserte **$\text{CO}_2$-lagringssertifikat** til Heidelberg Materials[^norlights-annual-report-2025]. Kapitalinvesteringene i Northern Lights JV DA utgjorde 1 902 millioner kroner i 2025[^norlights-annual-report-2025].
4. **Gjennomføring av Fase 2 og EU PMI-status (2025–2028):** Eierne fattet endelig investeringsbeslutning for Fase 2 i mars 2025, overleverte PUD til Energidepartementet 1. april 2025 og mottok departementets godkjenning **17. juni 2025**[^regjeringen-tidslinje-langskip] [^regjeringen-fase2-utvidelse-2025]. Ni nye lagertanker ankom Øygarden i juli 2025, anleggsarbeidene på land for Kai 2, tankfundamenter og ny trafostasjon startet i august 2025, og DSB ga samtykke til bygging av utvidelsen **19. november 2025**[^norlights-annual-report-2025] [^norlights-phase2-mar-2026] [^dsb-samtykke-bygging-fase2-2025]. I desember 2025 ble Northern Lights utpekt av Europakommisjonen som et *Project of Mutual Interest* (**PMI**), som gir tilgang til akselererte tillatelsesprosesser og EU-finansiering[^norlights-eu-pmi-dec-2025].

---

## 4. Kommersiell drift, forretningsmodell og kundeportefølje

Northern Lights opererer etter en tjenestebasert forretningsmodell (*$\text{CO}_2$ transport and storage as a service*) med åpen tredjepartsadgang for europeiske industriutslipp som er vanskelige å elektrifisere[^norlights-what-we-do] [^norlights-phase2-mar-2026]. Grensekryssende eksport av $\text{CO}_2$ for geologisk lagring under havbunnen ble folkerettslig muliggjort da partene til **Londonprotokollen** den **11. oktober 2019** vedtok å tillate midlertidig anvendelse av 2009-endringen i protokollen[^norlights-ku-2019].

Mens Fase 1 kombinerer norske Langskip-volumer med de første kommersielle kundene, er Fase 2-investeringen på 7,5 milliarder kroner besluttet på **rent forretningsmessig grunnlag** støttet av 131 millioner euro fra EUs *Connecting Europe Facility for Energy* (CEF Energy), uten finansiell støtte fra den norske staten[^regjeringen-fase2-utvidelse-2025]. De første inntektene fra kommersielle kundekontrakter ble i årsrapporten for 2025 forventet bokført fra 2026[^norlights-annual-report-2025].

| Kunde / Aktør | Lokasjon og land | Industrisektor / $\text{CO}_2$-kilde | Kontraktstype og avtalt volum | Leveranse- og driftsstatus |
| :--- | :--- | :--- | :--- | :--- |
| **Heidelberg Materials Sement Norge AS** | Brevik, Norge | Sementfabrikk (prosess- og forbrenningsutslipp) | Langskip-avtale (statlig støttet fangst)[^regjeringen-ferdigstillelse-2025] | **I drift:** Første last mai/juni 2025, ukentlige skipninger og første lagringssertifikat utstedt i 2025[^regjeringen-ferdigstillelse-2025] [^norlights-climate-award-nov-2025] [^norlights-annual-report-2025] |
| **Hafslund Celsio AS** | Klemetsrud (Oslo), Norge | Avfallsforbrenningsanlegg (*waste-to-energy*) | Langskip-avtale (ny statlig tilskuddsavtale signert 27.01.2025)[^regjeringen-tidslinje-langskip] | Under utbygging; planlagt innfaset etter 2026-oppstartene[^norlights-climate-award-nov-2025] |
| **Yara International** | Sluiskil, Nederland | Ammoniakk- og gjødselproduksjon | Verdens første kommersielle grensekryssende CCS-avtale (hovedvilkår aug. 2022, bindende nov. 2023); **800 000 tonn $\text{CO}_2$/år**[^norlights-yara-2023] | Kommersiell oppstart fra **2026** (*Northern Phoenix* dedikert til Yara-transport)[^norlights-yara-2023] [^norlights-phoenix-lti-dec-2025] |
| **Ørsted** | Danmark | Kraftvarme / biogen $\text{CO}_2$ | Kommersiell grensekryssende transport- og lagringsavtale[^norlights-completion-2025] | Kommersiell håndtering av volumer fra **2026**[^norlights-climate-award-nov-2025] |
| **Stockholm Exergi** | Stockholmsregionen, Sverige | Bioenergiverk (biogen $\text{CO}_2$ / BECCS) | Langsiktig kommersiell avtale signert mars 2025; opptil **900 000 tonn $\text{CO}_2$/år** (0,9 Mtpa)[^regjeringen-fase2-utvidelse-2025] [^norlights-annual-report-2025] | Utløste FID for Fase 2; planlagt innfaset i takt med Fase 2-kapasiteten[^norlights-climate-award-nov-2025] [^norlights-annual-report-2025] |
| **Inherit / Veas** | Slemmestad (Asker), Norge | Biogassproduksjon ved avløpsrenseanlegg (biogen $\text{CO}_2$ / CDR) | Kommersielt pilotprosjekt for karbonfjerning; kapasitet på **7 000 tonn $\text{CO}_2$/år**[^norlights-wastewater-mar-2026] | **I drift:** Levert med tankbil til Øygarden siden februar 2026; injeksjon startet mars 2026[^norlights-wastewater-mar-2026] |

---

## 5. Regulatorisk rammeverk og myndighetsdeling

Fordi Northern Lights knytter et landbasert kjemikalie-/gassterminalanlegg direkte til en undersjøisk eksportrørledning og et geologisk reservoar på norsk kontinentalsokkel, er virksomheten underlagt et delt, men samordnet tilsynsregime mellom fire departementer/direktoratspor.

```mermaid
flowchart TD
    subgraph Land["Landanlegg i Øygarden (Ljøsøyvegen 97)"]
        DSB["DSB: Forskrift om håndtering av farlig stoff (§ 17 fjerde ledd) - Samtykke til bygging og idriftsettelse"]
        DSB_NOTE["Ikke omfattet av storulykkeforskriften eller brann- og eksplosjonsvernloven § 24, men offentlig høring jf. forvaltningsloven § 17"]
        DSB --> DSB_NOTE
    end

    subgraph SokkelTransport["Eksportrørledning og havbunnsinjeksjon"]
        HAVTIL["Havindustritilsynet: CO2-sikkerhetsforskriften (fastsatt 25.02.2020) - Tilsyn og samtykke til bruk"]
        ED_PAD["Energidepartementet / Sokkeldirektoratet: CO2-lagringsforskriften (nr. 1517) - PUD/PAD og utnyttelsestillatelse EL001"]
    end

    subgraph ReservoarMiljo["Geologisk lagringskompleks og ytre miljø (Aurora)"]
        MDIR["Miljødirektoratet (KLD): Forurensningsloven § 11 og forurensningsforskriften kap. 35 - Lagringstillatelse, MMV og finansiell sikkerhet"]
        GASSNOVA["Gassnova SF (ED): Forvaltning og oppfølging av statens tilskuddsavtaler i Langskip"]
    end

    Land --> SokkelTransport
    SokkelTransport --> ReservoarMiljo
    ED_PAD --- MDIR
    ED_PAD --- HAVTIL
```

### 5.1 Energidepartementet, Sokkeldirektoratet og Gassnova (`CO₂-lagringsforskriften`)

- **Hjemmelsgrunnlag:** Virksomheten på kontinentalsokkelen er forankret i lov 21. juni 1963 nr. 12 om vitenskapelig utforskning og undersøkelse etter og utnyttelse av andre undersjøiske naturforekomster enn petroleumsforekomster § 1 og § 3 samt **forskrift 5. desember 2014 nr. 1517** (*CO₂-lagringsforskriften*, se [/references/co2-lagringsforskriften.md](/references/co2-lagringsforskriften.md)), som sammen med forurensningsforskriften kapittel 35 gjennomfører EUs lagringsdirektiv (`2009/31/EC`) i norsk rett[^lovdata-co2-lagringsforskriften] [^havtil-havindustriene-2026].
- **Statlig eiendomsrett og utnyttelsestillatelse:** Den norske stat har eiendomsrett til undersjøiske reservoarer på kontinentalsokkelen og eksklusiv forvaltningsrett (§ 1-2)[^lovdata-co2-lagringsforskriften]. Kongen i statsråd tildeler utnyttelsestillatelse med geografisk og stratigrafisk avgrensning (§ 4-1) og fastsatt varighet (§ 4-4), som gir enerett til $\text{CO}_2$-lagring i det aktuelle området[^lovdata-co2-lagringsforskriften] [^sodir-co2-faktasider]. **Sokkeldirektoratet** fører register over tildelte tillatelser (`EL001` var den første tildelte tillatelsen i 2019) og bistår **Energidepartementet** i faglig vurdering av Plan for utbygging og drift (PUD) og Plan for anlegg og drift (PAD)[^sodir-co2-faktasider] [^norskeutslipp-tillatelse-2025]. Skipstransport av $\text{CO}_2$ omfattes ikke av kravene til KU, PUD og PAD under lagringsforskriften[^norlights-ku-2019].
- **Forsvarlig lagring, tilsyn og erstatningsansvar:** Etter § 5-1 skal lagring, nedlukking og etterdrift skje slik at lekkasjer ved transport og fra lagringslokaliteten så vidt mulig unngås[^lovdata-co2-lagringsforskriften]. Departementet eller den det bemyndiger skal føre tilsyn minst én gang i året inntil tre år etter nedstengning, og deretter hvert femte år inntil ansvaret overdras til staten, samordnet med forurensningsmyndighetens tilsyn etter forurensningsforskriften § 35-11 (§ 5-5)[^lovdata-co2-lagringsforskriften]. Kapittel 8 (§ 8-1) og kapittel 9 (§ 9-1) regulerer ansvar for forurensningsskade og erstatning for økonomisk tap som virksomheten påfører norske fiskere ved beslagleggelse av fiskefelt eller skade[^lovdata-co2-lagringsforskriften].
- **Gassnova SF:** Gassnova representerer staten som koordinerende organ i Langskip, og fikk i oktober 2025 utvidede fullmakter fra Energidepartementet som statens hovedkontaktpunkt med løpende beslutningsmyndighet under tilskuddsavtalene overfor Northern Lights, Heidelberg Materials og Hafslund Celsio[^regjeringen-ferdigstillelse-2025].

### 5.2 Klima- og miljødepartementet og Miljødirektoratet (`forurensningsloven` og `forurensningsforskriften` kap. 35)

- **Utslipps- og lagringstillatelse:** Før injeksjon kan starte, kreves tillatelse fra **Miljødirektoratet** med hjemmel i **forurensningsloven § 11**, jf. **forurensningsforskriften kapittel 35**[^miljodirektoratet-vedtak-2022]. Miljødirektoratet fattet vedtak om tillatelse for Fase 1 den 9. desember 2022 (saksnr. `2022/2406`, oppdatert i Norske utslipp 11. desember 2025)[^miljodirektoratet-vedtak-2022] [^norskeutslipp-tillatelse-2025].
- **Vilkår og «vesentlig risiko»:** Etter forurensningsforskriften § 35-4 tredje ledd bokstav c kan tillatelse kun gis dersom virksomheten ikke innebærer noen *«vesentlig risiko»* for skade på miljøet eller menneskers helse (definert i § 35-3 første ledd bokstav l)[^miljodirektoratet-vedtak-2022]. Tillatelsen omfatter injeksjon og lagring av inntil **37,5 millioner tonn $\text{CO}_2$ over 25 år** (regnet fra oppstart av injeksjon fra Øygarden) via brønnene `A-7 AH` og `C-1H` i Dunlin- og Statfjord-gruppen innenfor `EL001`[^norskeutslipp-tillatelse-2025].
- **Bindende vedlegg og finansiell sikkerhet:** Tillatelsen er betinget av at det til enhver tid foreligger godkjent **finansiell sikkerhet**, dokumenterte tredjepartsavtaler for assistanse ved utbedrende tiltak, samt etterlevelse av tre lovpålagte planer som inngår som vedlegg i tillatelsen: (1) **overvåkingsplan**, (2) **plan for utbedrende tiltak** og (3) **foreløpig plan for nedlukking og etterdrift**[^miljodirektoratet-vedtak-2022] [^norskeutslipp-tillatelse-2025]. Dersom volumer eller varighet skal utvides utover tillatelsens rammer, må Northern Lights søke Miljødirektoratet i god tid for forhåndsvarsling og offentlig høring[^norskeutslipp-tillatelse-2025]. I tillegg kreves særskilte utslippstillatelser ved rørledningsklargjøring (utslipp av bl.a. oksygenredusert sjøvann, MEG, sporstoff, nitrogen og flytende $\text{CO}_2$ på havbunnen ved `31/5-C-1`)[^miljodirektoratet-rorledning-2022].

### 5.3 Havindustritilsynet (`CO₂-sikkerhetsforskriften`)

- **Delegering og virkeområde:** **Havindustritilsynet** (Havtil, som skiftet navn fra Petroleumstilsynet 1. januar 2024) er underlagt Energidepartementet og fikk i 2018 delegert myndighetsansvar for sikkerhet, arbeidsmiljø, beredskap og sikring ved rørledningstransport og injeksjon av $\text{CO}_2$ på kontinentalsokkelen[^havtil-havindustriene-2026].
- **`CO₂-sikkerhetsforskriften`:** Den 25. februar 2020 fastsatte tilsynet **forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av CO2 på kontinentalsokkelen** (*CO₂-sikkerhetsforskriften*), hjemlet i kontinentalsokkelloven § 3, arbeidsmiljøloven (lov 17. juni 2005 nr. 62 § 1-3 m.fl.) og CO₂-lagringsforskriften § 11-23 første ledd (endret i desember 2022, desember 2023 og desember 2024)[^havtil-havindustriene-2026]. Forskriften oppstiller funksjonsbaserte krav etter modell fra petroleumsregelverket, herunder krav til at innretninger skal kunne opereres, prøves og vedlikeholdes med lavest mulig risiko for personell og forurensning (§ 14) samt krav til systematisk kvalifisering og prøving ved bruk av ny teknologi eller nye metoder (§ 14a)[^havtil-havindustriene-2026].
- **Samtykkeregime:** Operatøren må innhente formelt **samtykke fra Havindustritilsynet** før rørledning og injeksjonsanlegg tas i bruk; Havtil meddelte samtykke til bruk for Northern Lights Fase 1 den **12. mai 2025**[^miljodirektoratet-vedtak-2022] [^havtil-samtykke-bruk-2025].

### 5.4 DSB: Avgrensning mot `storulykkeforskriften` og regulering etter `forskrift om håndtering av farlig stoff`

Et sentralt regulatorisk særtrekk ved landanlegget i Øygarden gjelder forholdet til **storulykkeforskriften** (`sf/sf-20160603-0569.xml`, se [/references/storulykkeforskriften.md](/references/storulykkeforskriften.md))[^lovdata-storulykkeforskriften]:

- **Utløser *ikke* storulykkeforskriften:** **Direktoratet for samfunnssikkerhet og beredskap (DSB)** har i sine vedtak og høringsdokumenter for Ljøsøyvegen 97 fastslått at **$\text{CO}_2$-mellomlagringsanlegget *ikke* utløser plikter etter storulykkeforskriften**, og dermed heller ikke omfattes av brann- og eksplosjonsvernloven § 24[^dsb-horing-utvidelse-fase2]. Årsaken er at karbondioksid verken er klassifisert som brannfarlig, eksplosjonsfarlig eller akutt giftig i henhold til kjemikalieklassifiseringen som utløser terskelverdiene i storulykkeforskriften[^dsb-horing-utvidelse-fase2] [^lovdata-storulykkeforskriften].
- **Særskilt samtykkeplikt etter `forskrift om håndtering av farlig stoff § 17 fjerde ledd`:** Fordi $\text{CO}_2$ likevel er kvelende og dødelig i høye konsentrasjoner, og lagring av tusenvis av kubikkmeter flytende $\text{CO}_2$ innebærer potensial for farlig eksponering av omgivelsene og tredjeperson ved uhell, fattet DSB i forkant av Fase 1 særskilt vedtak om at Northern Lights er underlagt **samtykkeplikt etter forskrift om håndtering av farlig stoff § 17 fjerde ledd**[^dsb-horing-utvidelse-fase2] [^dsb-samtykke-idriftsettelse-fase1].
- **Offentlig høring etter modell av storulykkeanlegg:** Selv om anlegget faller utenfor storulykkeforskriften §§ 7 og 10, valgte DSB — for å oppfylle utredningsplikten i **forvaltningsloven § 17** — å gjennomføre offentlig høring av utvidelsessøknaden (Fase 2) på tilsvarende måte som for storulykkeanlegg, inkludert offentliggjøring av kvantitative risikokonturer og beredskapsforhold[^dsb-horing-utvidelse-fase2] [^lovdata-storulykkeforskriften].
- **Meddelte DSB-samtykker:**
  1. Samtykke til bygging av Fase 1-mottaksanlegget (meddelt Equinor ASA **15. april 2021**)[^dsb-samtykke-idriftsettelse-fase1].
  2. Samtykke til idriftsettelse av Fase 1-mottaksanlegget (meddelt i **2024** i medhold av forskrift om håndtering av farlig stoff § 17 fjerde ledd)[^dsb-samtykke-idriftsettelse-fase1] [^dsb-arsrapport-2024].
  3. Samtykke til bygging av Fase 2-utvidelsen på Ljøsøyvegen 97 (meddelt **19. november 2025** i medhold av forskrift om håndtering av farlig stoff § 17)[^dsb-samtykke-bygging-fase2-2025].

---

## 6. HMS, prosessikkerhet og reservoarovervåkning

### 6.1 Fysikalsk-kjemisk risikobilde og kvantitative risikokonturer (QRA) på land

- **Eksponeringsfare:** Flytende $\text{CO}_2$ ved 15 barg og −26 °C innebærer ved tap av inneslutning (*loss of containment*) fare for rask gassutstrømning, nedkjøling/tørrisdannelse og dannelse av tung gassky som fortrenger oksygen og er **dødelig ved innånding i høye konsentrasjoner**[^dsb-horing-utvidelse-fase2] [^ccsnorway-northern-lights].
- **Kvantitativ risikovurdering (QRA):** I samsvar med DSBs retningslinjer for kvantitative risikovurderinger for anlegg som håndterer farlig stoff er det beregnet individuelle risikokonturer rundt anlegget i Øygarden både for Fase 1 (12 tanker) og Fase 2 (21 tanker)[^dsb-horing-utvidelse-fase2]. Risikokonturene angir den statistiske årlige sannsynligheten for dødsfall for en person som oppholder seg kontinuerlig i et gitt punkt utendørs hele døgnet gjennom et helt år, summert over alle modellerte uhellsscenarier[^dsb-horing-utvidelse-fase2]:
  - **Risikokontur $10^{-5}$ per år:** Statistisk ett dødelig utfall per 100 000 år i punktet[^dsb-horing-utvidelse-fase2].
  - **Risikokontur $10^{-6}$ per år:** Statistisk ett dødelig utfall per 1 000 000 år i punktet[^dsb-horing-utvidelse-fase2].
  - **Risikokontur $10^{-7}$ per år:** Statistisk ett dødelig utfall per 10 000 000 år i punktet[^dsb-horing-utvidelse-fase2].
- **HMS-resultater i utbygging og oppstart:** Under byggingen av Øygarden-terminalen og den påfølgende idriftsettelsen passerte Northern Lights-prosjektet i desember 2025 mer enn **3 millioner arbeidstimer uten fraværsskader** (*Lost Time Injuries*, LTI-free)[^norlights-phoenix-lti-dec-2025].

### 6.2 Reservoarintegritet og overvåkning (MMV)

- **Kontinuerlig overvåkningsplikt:** Etter CO₂-lagringsforskriften § 5-4 og Miljødirektoratets tillatelse skal operatøren overvåke injeksjonsanleggene, lagringskomplekset og $\text{CO}_2$-skyens utbredelse (*plume*) for å sammenligne faktisk og modellert oppførsel av $\text{CO}_2$ og formasjonsvann, samt avdekke eventuelle uregelmessigheter eller lekkasjer[^lovdata-co2-lagringsforskriften] [^norskeutslipp-tillatelse-2025]. Overvåkningssystemet bygger direkte på Equinors mangeårige operasjonelle erfaringer fra $\text{CO}_2$-lagringsfeltene **Sleipner** og **Snøhvit**[^ccsnorway-northern-lights].
- **Langtidssimuleringer for Fase 2 (`EL001` tilleggsutredning 2025):** I forbindelse med økningen til full systemkapasitet (≥ 5 Mtpa) i Fase 2 ble oppdaterte reservoar- og trykksimuleringer fremlagt i mars 2025[^norlights-tilleggsutredning-el001-2025]. Utredningen bekrefter at risikoen for lekkasje til havbunnen via geologiske formasjoner eller brønner er svært lav[^norlights-tilleggsutredning-el001-2025]. I et langtidsperspektiv forventes en andel av den injiserte $\text{CO}_2$-en å migrere horisontalt utover dagens geografiske lisensgrense for `EL001`, men dette er beregnet til **ikke å inntreffe før etter år 2100**, og $\text{CO}_2$-en vil forbli trygt innesluttet i den samme geologiske undergrunnsformasjonen uten økt lekkasjerisiko til havbunnen[^norlights-tilleggsutredning-el001-2025].

---

## 7. Eksplisitte kildeavvik og åpne verifikasjonspunkter

I tråd med OKF v0.3-kravene til epistemisk presisjon dokumenteres her alle identifiserte avvik mellom autoritative primærkilder samt åpne tekniske/regulatoriske detaljer som bør gjennomgås ved *Intermission* (`cli:verify`) før Stage 2.

### 7.1 Dokumenterte avvik mellom primærkilder

| Tema | Kilde A (oppgitt verdi) | Kilde B / C (oppgitt verdi) | Faglig forklaring og vurdering |
| :--- | :--- | :--- | :--- |
| **Samlet tankkapasitet i Fase 1 (12 tanker)** | **7 500 m³** totalt i Northern Lights' LCA-rapport[^norlights-lca-value-chain] | **680 m³ per tank** (= 8 160 m³ for 12 tanker) hos CCS Norway[^ccsnorway-northern-lights] vs. **8 750 m³** (og ~15 300 m³ for 21 tanker) hos DSB[^dsb-horing-utvidelse-fase2] | Avspeiler sannsynligvis skillet mellom operativt nyttbart buffervolum (tilpasset ett 7 500 m³-skip), nominelt enkeltvolum og geometrisk bruttovolum inkl. rør/systemvolum i DSBs risikosøknad. |
| **Lengde på 12-tommers eksportrørledning** | **100 km** i driftsmeldinger (2025–2026) fra Northern Lights og Equinor samt LCA-rapport[^norlights-completion-2025] [^equinor-forste-co2-2025] [^norlights-lca-value-chain] | **110 km** hos CCS Norway og i Northern Lights' årsrapport for 2022[^ccsnorway-northern-lights] [^norlights-annual-report-2022] | Avrundet trassélengde i kommunikasjon (~100 km) kontra innmålt sveiset rørledningslengde (~110 km) under fabrikasjon i 2022. |
| **Antall skip knyttet til Fase 1** | **2 spesialbygde skip** omfattet av statens ferdigstillelsesbekreftelse under Langskip-tilskuddsavtalen[^regjeringen-ferdigstillelse-2025] | **4 skip × 7 500 m³** omtalt av Northern Lights som fullført flåte for Fase 1-operasjoner i juli 2026[^norlights-purpose-jul-2026] [^ccsnorway-northern-lights] | De to første skipene inngår i den statlig delfinansierte Langskip-leveransen, mens skip nr. 3 og 4 ble kontrahert kommersielt for å betjene Yara og Ørsted innenfor Fase 1-anleggets kapasitet på 1,5 Mtpa. |
| **Foretakets selskapsform** | **`NORTHERN LIGHTS JV DA`** (Ansvarlig selskap med delt ansvar) i Enhetsregisteret og Miljødirektoratets vedtak[^brreg-northern-lights-jv-da] [^miljodirektoratet-vedtak-2022] | Omtalt som *«Northern Lights JV ASA»* hos DSB[^dsb-samtykke-idriftsettelse-fase1] og *«Northern Lights JV AS»* i én pressemelding fra Energidepartementet[^regjeringen-ferdigstillelse-2025] | Enhetsregisteret (`926655779`, organisasjonsform `DA`) er juridisk autoritativt; `ASA`/`AS` i enkelte forvaltningsdokumenter er skrivefeil. |
| **Matrikkel og konstruksjonshøyde** | `Gnr. 241, Bnr. 194` med **9,20 m** beregnet høyde (`DOM1 − DTM1`) i Kartverket LiDAR[^kartverket-adresse-ljosoyvegen-97] [^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1] | `Gnr./bnr. 241/180, 237, 238, 257` i DSB-søknaden[^dsb-horing-utvidelse-fase2] og trykktanker på **> 30 m** høyde hos CCS Norway[^ccsnorway-northern-lights] | Adressekoordinaten for Ljøsøyvegen 97 treffer bygningsmassen ved adkomst/administrasjon (`241/194`), mens selve prosess- og tankparken strekker seg over tilstøtende bruksnumre i Energiparken. |

### 7.2 Åpne punkter / ikke-verifiserte detaljer (for gjennomgang ved Intermission)

Følgende tekniske og forvaltningsmessige detaljer fremgår ikke entydig av de åpne primærkildene som er innhentet i Stage 1, og flagges derfor som åpne punkter:

1. **Eksakte utløpsparametere etter eksportpumper og varmevekslere på land:** Mens innløpstilstanden i skip og mellomlagringstanker er bekreftet til **15 barg og −26 °C**[^ccsnorway-northern-lights] [^norlights-ku-2019], oppgir ikke de åpne primærkildene eksakt dimensjonerende utløpstrykk (bar), utløpstemperatur (°C) til eksportrørledningen eller installert elektrisk merkeytelse (MW) på eksportpumpene og varmevekslerne i henholdsvis Fase 1 og Fase 2.
2. **Kvantitativ tabell for urenhetsgrenser (ppm / mol-%) i $\text{CO}_2$-strømmen:** Det er verifisert at all rensing skjer ved fangstanleggene før flytendegjøring[^gassnova-forprosjekt], og at uforenlige $\text{CO}_2$-strømmer reguleres strengt etter lagringsregelverket[^lovdata-co2-lagringsforskriften], men Northern Lights' detaljerte kommersielle spesifikasjonstabell for maksimale enkeltkonsentrasjoner av sporkomponenter (som $\text{H}_2\text{O}$, $\text{O}_2$, $\text{H}_2\text{S}$, $\text{SO}_x$, $\text{NO}_x$ og aminer) er ikke gjengitt verbatim i de innhentede dokumentene.
3. **Kontrollromsorganisering på land og oppdatert forurensningstillatelse for Fase 2:** Mens fjernstyring av undervannsbrønnene fra **Oseberg-plattformen**[^norlights-annual-report-2022] og Equinors rolle som driftsansvarlig TSP[^equinor-forste-co2-2025] er verifisert, spesifiserer ikke kildene hvorvidt landterminalen på Ljøsøyvegen 97 døgnbemannes fra eget lokalt kontrollrom eller samkjøres fra Equinors eksisterende kontrollrom på Sture/Kollsnes i Øygarden. Videre gjelder den publiserte tillatelsen på Norske utslipp (oppdatert desember 2025) fortsatt Fase 1-rammen på **37,5 millioner tonn over 25 år**[^norskeutslipp-tillatelse-2025]; søknads- eller vedtaksstatus hos Miljødirektoratet for oppjustert lagringsramme etter forurensningsloven for Fase 2 (≥ 5 Mtpa fra 2028) bør bekreftes før Stage 2.



<!-- okf:gap-addendum-start -->
> - **Samlet tankkapasitet i Fase 1 (12 tanker):** Verdiene har ulike tekniske og regulatoriske roller og er alle gyldige innenfor sitt bruksområde: **7 500 m³** angir det operative arbeidsvolumet for de 12 mellomlagringstankene (dimensjonert for én skipslast på 7 500 m³ flytende $\text{CO}_2$, med driftstrykk 13–18 barg i toppen av landtankene og fyllingsmargin for gassfase)[^norlights-lca-value-chain] [^ccsnorway-concept-report-pm673], **680 m³ per tank** (8 160 m³ for 12 tanker) er enkeltbeholdernes oppgitte nominelle lagerkapasitet hos CCS Norway[^ccsnorway-northern-lights], mens **8 750 m³** i Fase 1 (og ca. **15 300 m³** for 21 tanker etter tilførsel av 6 550 m³ i Fase 2) er det totale geometriske kjemikalie-/bruttovolumet som ligger til grunn for DSBs samtykke- og risikovurdering etter forskrift om håndtering av farlig stoff § 17[^dsb-horing-utvidelse-fase2].
> - **Lengde på 12-tommers eksportrørledning:** Begge tall forekommer i offisielle primærkilder med ulik avgrensning: I den norskspråklige konsekvensutredningen til PUD og PAD Del II spesifiseres hovedrøret som en **100 km** lang `12¾"`-rørledning fra mottaksanlegget på land frem til primær injeksjonsbrønn (med innebygd transportkapasitet på 5–7 millioner tonn $\text{CO}_2$/år tilstrekkelig for Fase 2)[^norlights-ku-norsk-2019] [^gassnova-regulatory-lessons] [^norlights-lca-value-chain], mens **110 km** benyttes i CCS Norways oversikt over samlet rørledningssystem[^ccsnorway-northern-lights].
> - **Antall skip knyttet til Fase 1:** Verdiene representerer to distinkte kontraktsrammer: **2 spesialbygde skip** (*Northern Pioneer* og *Northern Pathfinder*, levert i 2024) utgjør den statlig delfinansierte skipskapasiteten som kreves og er ferdigstillelsesbekreftet (1. oktober 2025) under **Langskip-tilskuddsavtalen** for å betjene ett eller to norske fangstanlegg[^ccsnorway-forprosjekt-fullskala] [^norlights-annual-report-2024] [^regjeringen-ferdigstillelse-2025], mens **4 skip** × 7 500 m³ (inkludert de kommersielt kontraherte søsterskipene *Northern Phoenix* og *Northern Purpose*, fulltallige i juli 2026) utgjør den samlede flåten som betjener full Fase 1-terminalkapasitet på 1,5 Mt/år inkludert kommersielle laster fra Yara og Ørsted[^norlights-purpose-jul-2026] [^ccsnorway-northern-lights].
> - **Foretakets selskapsform:** Juridisk autoritativt foretaksnavn i Brønnøysundregistrene Enhetsregisteret er **`NORTHERN LIGHTS JV DA`** (org.nr. `926655779`, organisasjonsform `DA` – *Ansvarlig selskap med delt ansvar*, stiftet 5. februar 2021), som også benyttes konsekvent i Miljødirektoratets vedtak og høringer i 2022–2026[^brreg-northern-lights-jv-da] [^miljodirektoratet-vedtak-2022] [^miljodirektoratet-fase2-horing-2026]; formene *«ASA»* og *«AS»* i enkeltdokumenter er rene skrivefeil[^regjeringen-ferdigstillelse-2025].
> - **Matrikkel og konstruksjonshøyde:** Begge matrikkelangivelser og høyder gjelder reelle, men fysisk adskilte deler av anleggsområdet i Energiparken: **`Gnr. 241, Bnr. 194`** er den offisielle adresserte vegtomten for Ljøsøyvegen 97 (med beregnet bygningshøyde **9,20 m** over terreng i Kartverkets LiDAR-punkt ved adkomst-/bygningsmassen)[^kartverket-adresse-ljosoyvegen-97] [^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1], mens de tilstøtende bruksnumrene **`gnr./bnr. 241/180, 241/237, 241/238 og 241/257`** i DSBs høringsvedtak omfatter selve prosess- og mellomlagringsområdet med de > 30 meter høye vertikale $\text{CO}_2$-trykktankene[^dsb-horing-utvidelse-fase2] [^ccsnorway-northern-lights].
> - **Eksakte utløpsparametere etter eksportpumper og varmevekslere på land:** Ifølge PUD/PAD-konsekvensutredningen (kap. 3.7) og konseptrapport `RE-PM673-00001` mottas flytende $\text{CO}_2$ fra skip ved **13–18 barg** i toppen av landtankene, trykkøkes først av **boosterpumper** mellom tankmanifold og eksportpumper til nødvendig sugetrykk, pumpes videre av frekvensstyrte (**VSD**) **eksportpumper** i parallell med én boosterpumpe hver, og varmes nedstrøms eksportpumpene i et **eksport-oppvarmingselement** til en **utløpstemperatur på 1 °C** for å forhindre innfrysing av sjøvann i ilandføringstunnelen (*landfall tunnel*) og på havbunnen (i tillegg til et separat oppvarmingselement for gassretur til skip)[^norlights-ku-2019] [^ccsnorway-concept-report-pm673]. Eksakt dimensjonerende utløpstrykk (bar) og installert elektrisk merkeytelse (MW) på eksportpumpetogene i Fase 1 og Fase 2 er ikke spesifisert i de åpne rapportutdragene og gjenstår for verifikasjon i intern prosjektdokumentasjon.
> - **Kvantitativ tabell for urenhetsgrenser (ppm / mol-%) i $\text{CO}_2$-strømmen:** Northern Lights' prosjektspesifikasjon for flytende $\text{CO}_2$ er offentliggjort verbatim i konseptrapport `RE-PM673-00001` (Tabell 3-5) og `FEED Study Report DG3` med følgende øvre grenseverdier i **$\text{ppm (mol)}$**: vann ($\text{H}_2\text{O}$) **$\le 30$** (hindrer hydratblokkering og fritt vann/korrosjon), oksygen ($\text{O}_2$) **$\le 10$** (hindrer korrosjon i nedre brønnkomplettering ved kontakt med kloridholdig formasjonsvann), svoveloksider ($\text{SO}_x$) **$\le 10$**, nitrogenoksider ($\text{NO}_x$) **$\le 10$**, hydrogensulfid ($\text{H}_2\text{S}$) **$\le 9$**, karbonmonoksid ($\text{CO}$) **$\le 100$**, aminer **$\le 10$**, ammoniakk ($\text{NH}_3$) **$\le 10$**, hydrogen ($\text{H}_2$) **$\le 50$**, formaldehyd **$\le 20$**, acetaldehyd **$\le 20$**, kvikksølv ($\text{Hg}$) **$\le 0,03$**, samt sum av kadmium og tallium ($\text{Cd} + \text{Tl}$) **$\le 0,03$** (avvik fra spesifikasjonen for nye kilder krever særskilt risikovurdering)[^ccsnorway-concept-report-pm673] [^ccsnorway-feed-dg3].
> - **Kontrollromsorganisering på land og oppdatert forurensningstillatelse for Fase 2:** PUD/PAD-konsekvensutredningen (kap. 3.17) og Northern Lights' årsrapport for 2024 bekrefter at mottaksterminalen i Øygarden er et høyt automatisert, delvis bemannet anlegg med lav grunnbemanning og eget lokalt kontrollrom, som i ordinær døgndrift (24/7) fjernstyres fra et **sentralt fjernkontrollrom på Equinors Sture-terminal** (*remote central control room at Sture*, installert i 2024); landkontrollrommet styrer injeksjonsraten via brønnens strupeventil (*choke valve*) under normal drift, mens **Oseberg feltsenter** opererer brønnen ved innstengning og oppstart, med kontinuerlig brønnovervåkning i begge kontrollrom[^norlights-ku-2019] [^norlights-annual-report-2024]. For Fase 2 kunngjorde **Miljødirektoratet** den **13. mars 2026** søknad og offentlig høring fra Northern Lights JV DA om installering og klargjøring av ny undervannsinfrastruktur på Aurorafeltet for økt lagringskapasitet fra 1,5 til **mer enn 5 millioner tonn $\text{CO}_2$ per år** (høringsfristen er utløpt, mens publisering av oppdatert tillatelsesdokument i Norske utslipp / eInnsyn følger ved sluttvedtak)[^miljodirektoratet-fase2-horing-2026].
<!-- okf:gap-addendum-end -->

<!-- okf:adjudications-start -->
> **Intermission Adjudications**
> - **[RESOLVED]** Samlet tankkapasitet i Fase 1 (12 tanker): `Verdiene har ulike tekniske og regulatoriske roller og er alle gyldige innenfor sitt bruksområde: 7 500 m³ angir det operative arbeidsvolumet for de 12 mellomlagringstankene (dimensjonert for én skipslast på 7 500 m³ flytende $\text{CO}_2$, med driftstrykk 13–18 barg i toppen av landtankene og fyllingsmargin for gassfase), 680 m³ per tank (8 160 m³ for 12 tanker) er enkeltbeholdernes oppgitte nominelle lagerkapasitet hos CCS Norway, mens 8 750 m³ i Fase 1 (og ca. 15 300 m³ for 21 tanker etter tilførsel av 6 550 m³ i Fase 2) er det totale geometriske kjemikalie-/bruttovolumet som ligger til grunn for DSBs samtykke- og risikovurdering etter…`
> - **[RESOLVED]** Lengde på 12-tommers eksportrørledning: `Begge tall forekommer i offisielle primærkilder med ulik avgrensning: I den norskspråklige konsekvensutredningen til PUD og PAD Del II spesifiseres hovedrøret som en 100 km lang 12¾"-rørledning fra mottaksanlegget på land frem til primær injeksjonsbrønn (med innebygd transportkapasitet på 5–7 millioner tonn $\text{CO}_2$/år tilstrekkelig for Fase 2), mens 110 km benyttes i CCS Norways oversikt over samlet rørledningssystem.`
> - **[RESOLVED]** Antall skip knyttet til Fase 1: `Verdiene representerer to distinkte kontraktsrammer: 2 spesialbygde skip (*Northern Pioneer* og *Northern Pathfinder*, levert i 2024) utgjør den statlig delfinansierte skipskapasiteten som kreves og er ferdigstillelsesbekreftet (1. oktober 2025) under Langskip-tilskuddsavtalen for å betjene ett eller to norske fangstanlegg, mens 4 skip × 7 500 m³ (inkludert de kommersielt kontraherte søsterskipene *Northern Phoenix* og *Northern Purpose*, fulltallige i juli 2026) utgjør den samlede flåten som betjener full Fase 1-terminalkapasitet på 1,5 Mt/år inkludert kommersielle laster fra Yara og Ørsted.`
> - **[RESOLVED]** Foretakets selskapsform: `NORTHERN LIGHTS JV DA` — Juridisk autoritativt foretaksnavn i Brønnøysundregistrene Enhetsregisteret er `NORTHERN LIGHTS JV DA` (org.nr. `926655779`, organisasjonsform `DA` – *Ansvarlig selskap med delt ansvar*, stiftet 5. februar 2021), som også benyttes konsekvent i Miljødirektoratets vedtak og høringer i 2022–2026; formene *«ASA»* og *«AS»* i enkeltdokumenter er rene skrivefeil.
> - **[RESOLVED]** Matrikkel og konstruksjonshøyde: `Begge matrikkelangivelser og høyder gjelder reelle, men fysisk adskilte deler av anleggsområdet i Energiparken: Gnr. 241, Bnr. 194 er den offisielle adresserte vegtomten for Ljøsøyvegen 97 (med beregnet bygningshøyde 9,20 m over terreng i Kartverkets LiDAR-punkt ved adkomst-/bygningsmassen), mens de tilstøtende bruksnumrene gnr./bnr. 241/180, 241/237, 241/238 og 241/257 i DSBs høringsvedtak omfatter selve prosess- og mellomlagringsområdet med de > 30 meter høye vertikale $\text{CO}_2$-trykktankene.`
> - **[RESOLVED]** Eksakte utløpsparametere etter eksportpumper og varmevekslere på land: `Ifølge PUD/PAD-konsekvensutredningen (kap. 3.7) og konseptrapport RE-PM673-00001 mottas flytende $\text{CO}_2$ fra skip ved 13–18 barg i toppen av landtankene, trykkøkes først av boosterpumper mellom tankmanifold og eksportpumper til nødvendig sugetrykk, pumpes videre av frekvensstyrte (VSD) eksportpumper i parallell med én boosterpumpe hver, og varmes nedstrøms eksportpumpene i et eksport-oppvarmingselement til en utløpstemperatur på 1 °C for å forhindre innfrysing av sjøvann i ilandføringstunnelen (*landfall tunnel*) og på havbunnen (i tillegg til et separat oppvarmingselement for gassretur til skip).`
> - **[RESOLVED]** Kvantitativ tabell for urenhetsgrenser (ppm / mol-%) i $\text{CO}_2$-strømmen: `Northern Lights' prosjektspesifikasjon for flytende $\text{CO}_2$ er offentliggjort verbatim i konseptrapport RE-PM673-00001 (Tabell 3-5) og FEED Study Report DG3 med følgende øvre grenseverdier i $\text{ppm (mol)}$: vann ($\text{H}_2\text{O}$) $\le 30$ (hindrer hydratblokkering og fritt vann/korrosjon), oksygen ($\text{O}_2$) $\le 10$ (hindrer korrosjon i nedre brønnkomplettering ved kontakt med kloridholdig formasjonsvann), svoveloksider ($\text{SO}_x$) $\le 10$, nitrogenoksider ($\text{NO}_x$) $\le 10$, hydrogensulfid ($\text{H}_2\text{S}$) $\le 9$, karbonmonoksid ($\text{CO}$) $\le 100$, aminer $\le 10$, ammoniakk ($\text{NH}_3$)…`
> - **[RESOLVED]** Kontrollromsorganisering på land og oppdatert forurensningstillatelse for Fase 2: `PUD/PAD-konsekvensutredningen (kap. 3.17) og Northern Lights' årsrapport for 2024 bekrefter at mottaksterminalen i Øygarden er et høyt automatisert, delvis bemannet anlegg med lav grunnbemanning og eget lokalt kontrollrom, som i ordinær døgndrift (24/7) fjernstyres fra et sentralt fjernkontrollrom på Equinors Sture-terminal (*remote central control room at Sture*, installert i 2024); landkontrollrommet styrer injeksjonsraten via brønnens strupeventil (*choke valve*) under normal drift, mens Oseberg feltsenter opererer brønnen ved innstengning og oppstart, med kontinuerlig brønnovervåkning i begge kontrollrom.`
<!-- okf:adjudications-end -->

[^norlights-what-we-do]: What we do - Northern Lights
[^equinor-forste-co2-2025]: Første CO2 lagret i Northern Lights - Equinor
[^regjeringen-langskip-idrift-2025]: Langskip settes i drift – et globalt gjennombrudd for karbonfangst og -lagring - regjeringen.no
[^regjeringen-ferdigstillelse-2025]: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
[^norlights-completion-2025]: Northern Lights JV receives confirmation of completion
[^regjeringen-fase2-utvidelse-2025]: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
[^norlights-phase2-mar-2026]: Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity
[^brreg-northern-lights-jv-da]: Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA (926655779)
[^brreg-northern-lights-avd-rong]: Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA AVD RONG (935493161)
[^miljodirektoratet-vedtak-2022]: Vedtak om tillatelse til injeksjon og lagring av CO2 – Northern Lights JV DA - Miljødirektoratet
[^norlights-annual-report-2022]: Annual report 2022 | Northern Lights
[^norlights-ku-2019]: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Geonorge Adresse-API: Ljøsøyvegen 97, 5337 Rong (Øygarden 4626)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS 2.0 (Ljøsøyvegen 97 / Naturgassparken)
[^dsb-horing-utvidelse-fase2]: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (Digital terrengmodell 1 m)
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (Digital overflatemodell 1 m)
[^ccsnorway-northern-lights]: Northern Lights - CO2 transport og lagring - CCS Norway
[^norlights-purpose-jul-2026]: Northern Purpose arrives in Norway
[^havtil-havindustriene-2026]: Sikkerhet og arbeidsmiljø i havindustriene på norsk sokkel - Havtil
[^norlights-phoenix-lti-dec-2025]: Northern Phoenix delivered
[^norlights-lca-value-chain]: Carbon footprint of the Northern Lights JV CO2 transport and storage value chain
[^norlights-fleet-expansion-jan-2026]: Northern Lights expands the fleet with four more CO₂ ships
[^norlights-wastewater-mar-2026]: Northern Lights has injected first CO₂ from wastewater
[^gassnova-forprosjekt]: Demonstrasjon av fullskala CO2-håndtering - Rapport for avsluttet forprosjekt - Gassnova
[^norlights-annual-report-2025]: Annual report 2025 | Northern Lights
[^miljodirektoratet-rorledning-2022]: Northern Lights søker om tillatelse til utslipp i forbindelse med klargjøring og oppstart av ny rørledning - miljodirektoratet.no
[^norskeutslipp-tillatelse-2025]: Tillatelse etter forurensningsloven - Norske utslipp
[^norlights-eu-pmi-dec-2025]: Northern Lights JV designated a Project of Mutual Interest by the European Union
[^norlights-tilleggsutredning-el001-2025]: EL001 – Tilleggsutredning for Northern Lights
[^dsb-samtykke-bygging-fase2-2025]: Samtykke til bygging av utvidelse av mottak- og mellomlagringsanlegg for CO2 i Øygarden kommune - DSB
[^regjeringen-tidslinje-langskip]: Tidslinje for Langskip (CCS) - regjeringen.no
[^dsb-samtykke-idriftsettelse-fase1]: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
[^dsb-arsrapport-2024]: DSBs årsrapport 2024
[^havtil-samtykke-bruk-2025]: Northern Lights – samtykke til bruk - Havtil
[^norlights-climate-award-nov-2025]: Longship wins the Climate Business Award 2025 - Northern Lights
[^norlights-yara-2023]: Northern Lights and Yara sign binding agreement on CO2 transport and storage
[^lovdata-co2-lagringsforskriften]: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen (Lovdata Åpne Data, NLOD 2.0)
[^sodir-co2-faktasider]: CO2-lagring - Factpages - Sokkeldirektoratet
[^lovdata-storulykkeforskriften]: Forskrift om tiltak for å forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer (storulykkeforskriften) (Lovdata Åpne Data, NLOD 2.0)
[^ccsnorway-concept-report-pm673]: Northern Lights Project Concept report RE-PM673-00001 - CCS Norway
[^norlights-ku-norsk-2019]: Konsekvensutredning - EL001 Northern Lights (PUD og PAD Del II)
[^gassnova-regulatory-lessons]: REGULATORY LESSONS LEARNED FROM LONGSHIP - Gassnova
[^ccsnorway-forprosjekt-fullskala]: Demonstrasjon av fullskala CO2-håndtering - CCS Norway
[^norlights-annual-report-2024]: Annual report 2024 | Northern Lights
[^miljodirektoratet-fase2-horing-2026]: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - Miljødirektoratet
[^ccsnorway-feed-dg3]: FEED Study Report DG3 (redacted version) - CCS Norway
