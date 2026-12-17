---
type: Reference
title: Northern Lights CO2-terminalen i Øygarden — Teknisk arkitektur, verdikjede til Aurora (EL001), regelverk og fase 2-utvidelse
description: Autoritativ teknisk, operasjonell og regulatorisk referanse for Northern Lights JV DAs CO2-mottaksterminal i Øygarden kommune, rørlednings- og injeksjonssystemet til Aurora-reservoaret (EL001) og utvidelsen fra 1,5 til minst 5 millioner tonn CO2 per år.
tags: [northern-lights, oygarden, ccs, langskip, el001, co2-lagring]
status: stable
generated: { by: icm-stage1/gemini-4-carbon, at: 2026-12-17T06:15:56Z }
verified:
  - { by: human:Cato-Paus-Skrede, at: 2026-12-17T06:19:33Z }
stale_after: 2027-06-17T00:00:00Z
sources:
  - id: brreg-northern-lights-jv
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: "Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)"
    mime_type: application/json
    retrieved_at: 2026-12-17T06:15:56Z
  - id: brreg-northern-lights-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)"
    mime_type: application/json
    retrieved_at: 2026-12-17T06:15:56Z
  - id: kartverket-adresse-ljosoyvegen97
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen+97&kommunenummer=4626
    title: Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
    mime_type: application/json
    retrieved_at: 2026-12-17T06:15:56Z
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.8822,60.5519,4.8902,60.5579,CRS:84&count=30
    title: Kartverket Matrikkelen Bygningspunkt WFS — Naturgassparken / Ljøsøyvegen 97, Øygarden
    mime_type: application/xml
    retrieved_at: 2026-12-17T06:15:56Z
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.554935&ost=4.886321&koordsys=4258
    title: Kartverket Høydedata API (dtm1) — Terrenghøyde ved Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-17T06:15:56Z
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.554935&ost=4.886321&koordsys=4258
    title: Kartverket Høydedata API (dom1) — Overflatehøyde ved Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-17T06:15:56Z
  - id: lovdata-co2-lagringsforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf/sf-20141205-1517.xml
    title: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2
    mime_type: application/xml
    retrieved_at: 2026-12-17T06:15:56Z
  - id: sodir-el001-faktasider
    resource: https://factpages.sodir.no/nb-no/storage/pageview/licence/all/34751726
    title: "CO2-lagring: EL001 - Faktasider - Sokkeldirektoratet"
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: regjeringen-utvidelse-2025
    resource: https://www.regjeringen.no/no/aktuelt/co2-lagringskapasiteten-for-northern-lights-utvides/id3109437/
    title: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-06-17T08:00:22Z
  - id: regjeringen-expansion-en-2025
    resource: https://www.regjeringen.no/en/whats-new/co-storage-capacity-for-northern-lights-to-be-expanded/id3109437/
    title: CO₂ storage capacity for Northern Lights to be expanded - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-06-17T08:00:22Z
  - id: regjeringen-langskip-2025
    resource: https://www.regjeringen.no/no/aktuelt/langskip-settes-i-drift-et-globalt-gjennombrudd-for-karbonfangst-og-lagring/id3109272/
    title: Langskip settes i drift – et globalt gjennombrudd for karbonfangst og -lagring
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-07-22T10:10:18Z
  - id: regjeringen-driftsfase-2025
    resource: https://www.regjeringen.no/no/aktuelt/northern-lights-anleggene-ferdigstilt-og-i-driftsfase/id3131194/
    title: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-10-29T14:34:28Z
  - id: regjeringen-pud-mottatt-2025
    resource: https://www.regjeringen.no/no/aktuelt/mottok-utbyggingsplan-for-utvidelse-av-northern-lights/id3094603/
    title: Mottok utbyggingsplan for utvidelse av Northern Lights - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-04-01T10:37:27Z
  - id: miljodir-injeksjonstillatelse-2022
    resource: https://www.miljodirektoratet.no/sharepoint/downloaditem?id=01FM3LD2UW4GCMXZYFCFF3IU5HJTYFCH3Y
    title: Vedtak om tillatelse til injeksjon og lagring av CO2 ‒ Northern Lights JV DA - Miljødirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-04-11T14:36:42Z
  - id: norskeutslipp-lagringstillatelse-2025
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=899256&documentType=T&companyID=138281&aar=0&epslanguage=no
    title: Tillatelse etter forurensningsloven - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-12-11T07:44:40Z
  - id: miljodir-esa-opinion-2025
    resource: https://www.miljodirektoratet.no/sharepoint/downloaditem?id=01FM3LD2RZN6EI4BHO75GLZMXZNHOFQQBA
    title: ESA opinion on Draft Storage Permit - Miljødirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-04-11T14:37:25Z
  - id: miljodir-rorledning-soknad-2022
    resource: https://www.miljodirektoratet.no/hoeringer/2022/september-2022/northern-lights-soker-om-tillatelse-til-utslipp-i-forbindelse-med-klargjoring-og-oppstart-av-ny-rorledning/
    title: Northern Lights søker om tillatelse til utslipp i forbindelse med klargjøring og oppstart av ny rørledning - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: norskeutslipp-rorledning-endring-2025
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=880999&documentType=T&companyID=138281&aar=0&epslanguage=no
    title: Vedtak om endring av tillatelse til klargjøring og oppstart av ny rørledning - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-07-24T08:41:26Z
  - id: miljodir-fase2-horing-2026
    resource: https://www.miljodirektoratet.no/hoeringer/2026/mars-2026/northern-lights-jv-da-soker-om-installering-og-klargjoring-av-undervannsinfrastruktur-for-okt-co2-lagring-pa-aurorafeltet-i-nordsjoen/
    title: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: norskeutslipp-kaianlegg-2025
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=890013&documentType=T&companyID=156374&aar=0&epslanguage=en
    title: Tillatelse etter forurensningsloven til anleggsarbeider i sjø for å oppnå tilstrekkelig seilingsdyp for nytt kaianlegg - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
  - id: havtil-oppstart-tilsyn-2025
    resource: https://www.havtil.no/tilsyn/tilsynsrapporter/2025/northern-lights--oppstart-av-co2-anlegg/
    title: Northern Lights – oppstart av CO2 anlegg - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: havtil-oppstart-rapport-2025
    resource: https://www.havtil.no/contentassets/478f0436963d4ffdb9e285354d800623/tilsynsrapport-northern-lights-og-equinor-oppstart-av-co2-anlegg
    title: Rapport etter tilsyn med Northern Lights JV og Equinor som TSP etter oppstart av CO2-anlegget - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-12-09T10:56:26Z
  - id: havtil-bronnintegritet-rapport-2025
    resource: https://www.havtil.no/contentassets/4263271064b74ac08ba2e3f5dc92cb82/tilsynsrapport-northern-lights-jv-bronnintegritet
    title: "Tilsynsrapport: Northern Lights – brønnintegritet - Havtil"
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-12-05T07:40:59Z
  - id: havtil-samtykke-2025
    resource: https://www.havtil.no/tilsyn/samtykker/2025/northern-lights--samtykke-til-bruk/
    title: Northern Lights – samtykke til bruk - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: havtil-sikkerhetsforskriften-2026
    resource: https://www.havtil.no/contentassets/8cc3f6ec708e4bc5b8799fc3fab77a6d/sikkerhet-og-arbeidsmiljo-i-havindustriene-pa-nors-1.pdf
    title: Sikkerhet og arbeidsmiljø i havindustriene på norsk sokkel - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2026-08-12T10:54:30Z
  - id: havtil-nl-co2-egenskaper
    resource: https://www.havtil.no/contentassets/7ff70364b5f64f11847dd6e66a640c33/northern-lights-sikkerhetsforum.pdf
    title: Northern Lights – CO2 - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2023-12-12T13:47:39Z
  - id: dsb-samtykke-2024
    resource: https://www.dsb.no/vedtak/samtykke-til-idriftsettelse-av-mottaksanlegg-for-co2-i-oygarden-kommune/
    title: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-01-30T00:00:00Z
  - id: dsb-utvidelse-fase2
    resource: https://www.dsb.no/horinger/hoeringer-samtykker/utvidelse-av-co2-mellomlagringsanlegg-pa-ljosoyvegen-oygarden-kommune/
    title: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-10-14T00:00:00Z
  - id: norlights-what-we-do
    resource: https://norlights.com/who-we-are/what-we-do/
    title: What we do - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2026-11-23T13:24:42Z
  - id: norlights-first-co2
    resource: https://norlights.com/news/northern-lights-jv-has-successfully-stored-first-co%E2%82%82/
    title: Northern Lights JV has successfully stored first CO₂ - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-10-02T13:18:41Z
  - id: norlights-phase2-2026
    resource: https://norlights.com/news/northern-lights-phase-2-expanding-europes-co%E2%82%82-storage-capacity/
    title: "Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity - Northern Lights"
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2026-03-17T09:24:32Z
  - id: norlights-wastewater-2026
    resource: https://norlights.com/news/northern-lights-has-injected-first-co%E2%82%82-from-wastewater/
    title: Northern Lights has injected first CO₂ from wastewater - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2026-11-16T16:33:23Z
  - id: norlights-pioneer-delivery
    resource: https://norlights.com/news/northern-lights-first-co2-transport-ship-ready-for-delivery/
    title: Northern Lights' first CO2 transport ship ready for delivery - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2024-11-25T18:32:15Z
  - id: norlights-ship-design
    resource: https://norlights.com/news/what-it-takes-to-ship-co2/
    title: What it takes to ship CO2 - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2024-08-04T19:13:50Z
  - id: gassnova-co2-measurement
    resource: https://gassnova.no/app/uploads/sites/6/2025/06/CO2-metering-in-Longship-value-chain.pdf
    title: CO2 measurement in Longship - Gassnova
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-06-10T11:59:45Z
  - id: gassnova-skip-erfaring-2024
    resource: https://gassnova.no/app/uploads/sites/6/2025/04/Annual-Experience-Report-Lessons-learned-NLJV-Gassnova.pdf
    title: Annual Experience Report 2024 – Lessons learned Northern Lights Joint Venture - Gassnova
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-04-23T08:14:50Z
  - id: ccsnorway-co2-transport
    resource: https://ccsnorway.com/no/transport-og-lagring-northern-lights/
    title: Northern Lights - CO2 transport og lagring - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2026-10-09T16:03:17Z
  - id: ccsnorway-concept-report
    resource: https://ccsnorway.com/wp-content/uploads/sites/6/2020/05/Northern-Lights-Project-Concept-report.pdf
    title: Northern Lights Project Concept report RE-PM673-00001 - CCS Norway
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2021-11-05T10:42:05Z
  - id: ccsnorway-etableringsrapport-2026
    resource: https://ccsnorway.com/no/northern-lights-dokumenterer-etableringsperioden/
    title: Northern Lights dokumenterer etableringsperioden - Fullskala - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2026-08-21T11:22:42Z
  - id: lco2-cargo-quality-spec
    resource: https://norlights.com/wp-content/uploads/2025/06/Liquid-specification-2306251.pdf
    title: Table 1 – Quality Specifications for the Cargo (liquefied CO2)
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-06-24T12:15:25Z
  - id: equinor-northern-lights
    resource: https://www.equinor.com/no/energi/northern-lights
    title: Northern Lights - Equinor
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: equinor-first-co2
    resource: https://www.equinor.com/news/20250825-first-co2-volumes-stored-at-northern-lights
    title: First CO2 volumes stored at Northern Lights - Equinor
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: equinor-oygarden
    resource: https://www.equinor.com/no/energi/oygarden
    title: "Øygarden: Kollsnes, Sture og Northern Lights - Equinor"
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
  - id: el001-tilleggsutredning-2025
    resource: https://norlights.com/wp-content/uploads/2025/03/EL001-Tilleggsutredning-for-Northern-Lights.pdf
    title: EL001 – Tilleggsutredning for Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2025-03-19T09:12:07Z
  - id: el001-konsekvensutredning-2019
    resource: https://norlights.com/wp-content/uploads/2021/03/EL001-Northern-Lights-Impact-Assessment-October-2019-Norwegian.pdf
    title: Konsekvensutredning - EL001 Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2021-03-04T22:46:36Z
  - id: shell-norge-nl
    resource: https://www.shell.no/var-virksomhet/drift-og-prosjekter/ccs-prosjektet-northern-lights.html
    title: Northern Lights | Vår virksomhet - Shell Norge
    mime_type: text/html
    retrieved_at: 2026-12-17T06:15:56Z
    last_modified: 2026-12-10T12:35:00Z
  - id: totalenergies-nl
    resource: https://totalenergies.com/company/projects/carbon-capture-and-storage/northern-lights-norway
    title: "Northern Lights: a CO2 transport and storage project to reduce industrial emissions in Europe | TotalEnergies.com"
    retrieved_at: 2026-12-17T06:15:56Z
  - id: nl-pdo-pio-part2-2019
    resource: https://norlights.com/wp-content/uploads/2021/03/RE-PM673-00011-02-Impact-Assessment.pdf
    title: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:18:33Z
    last_modified: 2021-03-04T22:46:59Z
  - id: gassnova-forprosjekt-rapport
    resource: https://gassnova.no/app/uploads/sites/6/2020/10/Gassnovas-helkjederapport-redacted-version-som-publisert.pdf
    title: Demonstrasjon av fullskala CO2-håndtering - Rapport for avsluttet forprosjekt - Gassnova
    mime_type: application/pdf
    retrieved_at: 2026-12-17T06:18:33Z
    last_modified: 2021-11-05T10:42:04Z
  - id: sodir-31-5-7-factpages
    resource: https://factpages.sodir.no/en/wellbore/pageview/CO2storage/8951
    title: "Wellbore: 31/5-7 - Factpages - Norwegian Offshore Directorate (via factpages.sodir.no)"
    mime_type: text/html
    retrieved_at: 2026-12-17T06:18:33Z
  - id: regjeringen-apning-2024
    resource: https://www.regjeringen.no/no/aktuelt/et-historisk-gjennombrudd-for-co2-handtering/id3054757/
    title: Et historisk gjennombrudd for CO2-håndtering - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-17T06:18:33Z
    last_modified: 2024-10-04T10:10:02Z
  - id: equinor-forste-co2-2025
    resource: https://www.equinor.com/no/nyheter/20250825-forste-co2-lagret-i-northern-lights
    title: Første CO2 lagret i Northern Lights - Equinor
    mime_type: text/html
    retrieved_at: 2026-12-17T06:18:33Z
x-okstudio-adjudications:
  - id: item-1-1-lagringsvolum-i-trykktanker-pa
    number: 1
    kind: open-gap
    title: 1. Lagringsvolum i trykktanker på Øygarden
    summary: 680 m³ per tank oppgis av CCS Norway / Gassnova (som for 12 tanker gir 8 160 m³ og for 21 tanker gir 14 280 m³)[^ccsnorway-co2-transport]. Ca. 8 750 m³ for 12 eksisterende tanker (~729 m³/tank) og +6 550 m³ for 9 nye tanker -> totalt ca. 15 300 m³ oppgis i DSBs høring for fase 2[^dsb-utvidelse-fase2]. Skyldes trolig forskjell mellom *netto operasjonelt arbeidsvolum* (CCS Norway) og *geometrisk bruttovolum* i søknad om håndtering av farlig stoff (DSB). Begge tall bør beholdes med presisering.
    options: []
    status: resolved
    selected: PUD/PAD Del II (Konsekvensutredningen) fastsetter at hver av de 12 vertikale sylindriske ståltankene (høyde 35 m, innvendig diameter 6,1 m, veggtykkelse 35 mm, designtrykk 21,8 barg, minimum designtemperatur −46 °C) har et netto operasjonelt lagringsvolum på 625 m³ + 10 % margin (dvs. 687,5 m³, avrundet til 680 m³ hos CCS Norway) slik at 12 tanker rommer en full skipslast på 7 500 m³ netto , mens DSBs høringstall på ca. 8 750 m³ i fase 1 (~729 m³/tank) og ca. 15 300 m³ (+6 550 m³ for 9 nye tanker) i fase 2 angir tankenes fysiske geometriske bruttovolum ved beregning av farlig stoff.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-17T06:18:34Z
  - id: item-2-2-lengde-og-diameter-pa
    number: 2
    kind: select-value
    title: 2. Lengde og diameter på undervannsrørledning
    summary: 100 km oppgis konsekvent av Northern Lights JV, Equinor og Energidepartementet[^norlights-first-co2] [^equinor-first-co2]. 110 km og 12 tommer oppgis på CCS Norways faktaside[^ccsnorway-co2-transport], mens konseptrapport `RE-PM673-00001` oppgir 12 ¼ tommer og varierer i tidlig prosjektdokumentasjon[^ccsnorway-concept-report]. 110 km stammer fra tidlig konseptfase før endelig rørtrasé til brønn `31/5-A-7 AH` / `C-1 H` ble fastlagt til ca. 100 km; 12 ¼ tommer er eksakt teknisk dimensjon avrundet til 12 tommer.
    options:
      - label: 100 km oppgis
        value: 100 km oppgis
        sourceIds: [norlights-first-co2, equinor-first-co2]
      - label: 110 km og
        value: 110 km og
        sourceIds: [ccsnorway-co2-transport, ccsnorway-concept-report]
    status: resolved
    selected: 100 km oppgis
    note: Autoritative ferdigprosjekterings- og driftskilder fra Gassnova (sluttrapport for avsluttet forprosjekt) og TSP Equinor ved idriftsettelse i august 2025 fastsetter den bygde rørledningslengden fra Øygarden til EL001 Aurora til 100 km (med rørdimensjon 12 ¼ tommer, avrundet til 12 tommer), mens 110 km stammer fra tidlige konseptanslag i 2019 før endelig brønnlokasjon ble låst .
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-17T06:18:34Z
  - id: item-3-3-reservoardybde-under-havbunnen
    number: 3
    kind: select-value
    title: 3. Reservoardybde under havbunnen
    summary: 2 600 meter oppgis av Northern Lights JV, Energidepartementet og CCS Norway[^norlights-first-co2] [^regjeringen-langskip-2025] [^ccsnorway-co2-transport]. Om lag 2 500 meter oppgis på Equinors oversiktsside for Øygarden-anleggene[^equinor-oygarden]. Avrundingsforskjell for dybde til Johansen-formasjonen i Dunlin-gruppen; 2 600 m er standardisert referansedybde i nyere myndighets- og operatørdokumenter.
    options:
      - label: "2"
        value: "2"
        sourceIds: [norlights-first-co2, regjeringen-langskip-2025, ccsnorway-co2-transport]
      - label: Om lag 2 500 meter
        value: Om lag 2 500 meter
        sourceIds: [equinor-oygarden]
    status: resolved
    selected: "2"
    note: 2 600 meter under havbunnen er den autoritative referansedybden for lagringsreservoaret i Johansen- og Cook-formasjonene (173 m samlet sandsteinstykkelse under 75 m takbergart i nedre Drake-formasjon), bekreftet ved Sokkeldirektoratets Faktasider for verifikasjonsbrønn `31/5-7` (boret på ~305 m vanndyp til totalt målt dyp 2 915 m i Statfjordgruppen) samt Energidepartementet og Equinors driftsmelding .
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-17T06:18:34Z
  - id: item-4-4-trykk-og-temperatur-pa-lco
    number: 4
    kind: select-value
    title: 4. Trykk og temperatur på LCO₂
    summary: 15 barg og −26 °C (operasjonell tilstand) hos CCS Norway[^ccsnorway-co2-transport]; 13–15 barg (skip) og 13–18 barg (landtanker) i konseptrapport[^ccsnorway-concept-report]. Maksimum 19 bar(g) og minimum −35 °C i skipsspesifikasjonen for *Northern Pioneer*[^norlights-pioneer-delivery]. Ingen reell motsetning, men skillet mellom *nominelt driftstrykk* (13–18 barg / ca. −26 °C) og *mekaniske designgrenser* (19 barg / −35 °C) må formidles presist i Stage 2.
    options:
      - label: 15 barg og
        value: 15 barg og
        sourceIds: [ccsnorway-co2-transport, ccsnorway-concept-report]
      - label: Maksimum 19 bar(g) og minimum −35 °C
        value: Maksimum 19 bar(g) og minimum −35 °C
        sourceIds: [norlights-pioneer-delivery]
    status: resolved
    selected: "Verdiene har ulike, gyldige tekniske roller: 15 barg og −26 °C (operasjonelt spenn 13–15 barg på skip og 13–18 barg på landtanker) angir *nominelle driftsbetingelser* for flytende CO₂, mens 19 bar(g) og −35 °C på skipstankene — og 21,8 barg designtrykk og −46 °C minimum designtemperatur på landtankene i Øygarden iht. PUD/PAD Del II — angir *mekaniske konstruksjons- og designgrenser*."
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-17T06:18:34Z
  - id: item-5-5-tidfesting-av-apning-og
    number: 5
    kind: open-gap
    title: 5. Tidfesting av «åpning» og «idriftsettelse»
    summary: TotalEnergies oppgir *«Operational since 2024»*[^totalenergies-nl]; Equinor tidfester offisiell åpning til 26. september 2024[^equinor-northern-lights]; Shell Norge skriver *«offisielt åpnet våren 2025»*[^shell-norge-nl]. Første CO₂-injeksjon skjedde i august 2025[^norlights-first-co2], og Energidepartementet fastsatte formell overgang til driftsfase til 1. oktober 2025[^regjeringen-driftsfase-2025]. Skyldes sammenblanding av mekanisk ferdigstillelse/åpningsseremoni (sept. 2024), første skipsleveranse (mai/juni 2025), første brønninjeksjon (aug. 2025) og kontraktsmessig driftsstart (1. okt. 2025).
    options: []
    status: resolved
    selected: 26. sept. 2024 åpning; aug. 2025 første injeksjon; 1. okt. 2025 formell driftsfase
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-17T06:19:33Z
  - id: item-6-6-selskapsform-og-matrikkel-i
    number: 6
    kind: select-value
    title: 6. Selskapsform og matrikkel i myndighetsvedtak
    summary: Brønnøysundregistrene registrerer NORTHERN LIGHTS JV DA (org.nr. `926 655 779`)[^brreg-northern-lights-jv], og Kartverket knytter Ljøsøyvegen 97 til gnr. 241 / bnr. 194[^kartverket-adresse-ljosoyvegen97]. DSB omtaler selskapet som *«Northern Lights JV ASA»* i vedtak av 13.12.2024[^dsb-samtykke-2024] og lister gnr. 241 / bnr. 180, 237, 238, 257 for fase 2[^dsb-utvidelse-fase2]; Energidepartementet skriver ett sted *«Northern Lights JV AS»*[^regjeringen-driftsfase-2025]. `ASA` og `AS` er rene skrivefeil i pressemeldinger/omtale; juridisk selskapsform er DA. Bruksnumrene hos DSB gjelder naboteiger på industriområdet som inngår i fase 2-utbyggingen rundt hovedadressen på `241/194`.
    options:
      - label: 926 655 779
        value: 926 655 779
        sourceIds: [brreg-northern-lights-jv, kartverket-adresse-ljosoyvegen97]
      - label: Northern Lights JV ASA
        value: Northern Lights JV ASA
        sourceIds: [dsb-samtykke-2024, dsb-utvidelse-fase2, regjeringen-driftsfase-2025]
    status: resolved
    selected: 926 655 779
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-17T06:19:33Z
  - id: item-7-oppvarmingsmedium-og-eventuelle
    number: 7
    kind: open-gap
    title: Oppvarmingsmedium og eventuelle termiske sjøvannsutslipp på landterminalen
    summary: Konseptrapporten og CCS Norway bekrefter at landterminalen har et oppvarmingsanlegg (*heater*) og en fordamper (*evaporator*) for å heve LCO₂-temperaturen før eksport i rørledningen[^ccsnorway-co2-transport] [^ccsnorway-concept-report], men de åpne kildene spesifiserer ikke om varmevekslingen i Øygarden benytter sjøvann (med tilhørende konsesjonsgrenser for vannmengde og $\Delta T$-temperaturdifferanse i utslippstillatelse for landanlegget) eller elektrisk/indirekte oppvarming.
    options: []
    status: check-later
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-17T06:19:33Z
  - id: item-8-eksakt-elektrisk-effektkapasitet
    number: 8
    kind: open-gap
    title: Eksakt elektrisk effektkapasitet (MW og spenningsnivå)
    summary: Det er verifisert at fase 2 inkluderer en ny transformatorstasjon (*new electrical substation*) på terminalen og landstrømanlegg ved Kai 2[^norlights-phase2-2026] [^dsb-utvidelse-fase2], men installert ytelse i MVA/MW og nettilknytningsvilkår mot regionalt nettselskap er ikke oppgitt i de åpne kildene.
    options: []
    status: check-later
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-17T06:19:33Z
  - id: item-9-detaljert-geofysisk
    number: 9
    kind: open-gap
    title: Detaljert geofysisk overvåkingsprogram (4D-seismikk og havbunnsmålere)
    summary: At godkjent overvåkingsplan inngår som vedlegg 1 i Miljødirektoratets tillatelse etter forurensningsloven er verifisert[^norskeutslipp-lagringstillatelse-2025], men selve vedleggsteksten med intervaller for repetert 4D-seismikk, passiv mikroseismisk overvåking og brønnhode-/reservoarsensorer er ikke gjengitt i det åpne vedtaksutdraget på Norske utslipp.
    options: []
    status: check-later
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-17T06:19:33Z
---

# Northern Lights CO₂-terminalen i Øygarden — Teknisk arkitektur, verdikjede til Aurora (EL001), regelverk og fase 2-utvidelse

**Northern Lights** utgjør transport-, mottaks- og lagringsleddet i det norske fullskalaprosjektet for karbonfangst og -lagring (**Langskip**), og er verdens første åpne, kommersielle og grensekryssende tredjepartsinfrastruktur for transport og permanent geologisk lagring av karbondioksid (CO₂)[^regjeringen-langskip-2025] [^norlights-first-co2]. Mottaksterminalen på land ligger i **Energiparken** (også omtalt som **Naturgassparken**) ved **Ljøsøyvegen 97** på Rong i **Øygarden kommune**, Vestland[^kartverket-adresse-ljosoyvegen97] [^norlights-what-we-do]. Her mottas og mellomlagres flytende CO₂ før den pumpes gjennom en undersjøisk rørledning til injeksjonsbrønner i **Aurora-lagringskomplekset** (utnyttelsestillatelse **EL001**) om lag 2 600 meter under havbunnen i Nordsjøen[^norlights-first-co2] [^sodir-el001-faktasider].

---

## 1. Selskapsstruktur, operatørmodell og stedsforankring i Øygarden

### 1.1 Eierstruktur, registrerte enheter og operasjonell rollefordeling (TSP)

Infrastrukturen eies og forvaltes av fellesforetaket **NORTHERN LIGHTS JV DA**, som i [offisielle register- og stedsdata](/references/northern-lights-entity-site.md) er registrert med følgende foretaks- og underenhetsstruktur[^brreg-northern-lights-jv] [^brreg-northern-lights-rong]:

- **Hovedenhet og eierfordeling:** `NORTHERN LIGHTS JV DA` (org.nr. **926 655 779**) er organisert som et ansvarlig selskap med delt ansvar (**DA**), stiftet 5. februar 2021 og registrert i Enhets- og Foretaksregisteret 23. februar 2021[^brreg-northern-lights-jv]. Selskapet eies med like andeler (33,3 % hver) av konsernene **Equinor**, **Shell** og **TotalEnergies**[^norlights-first-co2] [^totalenergies-nl].
- **Næringskode og formål:** Selskapet er registrert under næringskode `38.320` (*Drift av deponi og permanent lagring av avfall*) med vedtektsfestet formål om *«å eie og drive anlegg for transport og lagring av CO2 med tilhørende aktiviteter»*[^brreg-northern-lights-jv].
- **Hovedkontor og lokal driftsunderenhet:** Hovedkontoret har forretningsadresse **Byfjordparken 15, 4007 Stavanger** (kommunenr. `1103`, underenhet org.nr. `926 692 283`) og har 30 registrerte ansatte[^brreg-northern-lights-jv]. Mottaksterminalen i Øygarden er skilt ut som en egen registrert bedriftsunderenhet, **NORTHERN LIGHTS JV DA AVD RONG** (org.nr. **935 493 161**), med beliggenhetsadresse **Ljøsøyvegen 97, 5337 Rong** og registrert oppstartsdato 1. april 2025[^brreg-northern-lights-rong].
- **Operatørskap og teknisk tjenesteyter (TSP):** `Northern Lights JV DA` er formell rettighetshaver (100 % andel fra 7. juni 2021) og operatør for utnyttelsestillatelse **EL001**[^sodir-el001-faktasider] [^havtil-nl-co2-egenskaper]. **Equinor** fungerer som teknisk tjenesteyter (*Technical Service Provider*, **TSP**) og har hatt utbyggingsansvaret for landterminalen og undervannsanleggene, samt det løpende driftsansvaret for CO₂-anlegget på vegne av fellesforetaket[^equinor-first-co2] [^havtil-oppstart-rapport-2025]. Prosessovervåking og fjernstyring er integrert mot **kontrollrommet på Stureterminalen** i Øygarden[^havtil-oppstart-rapport-2025], mens **Equinor Oseberg (Oseberg Feltsenter)** ivaretar TSP-oppfølgingen av brønnintegritet og brønnovervåking for injeksjonsbrønnene på Aurora-feltet[^equinor-first-co2] [^havtil-bronnintegritet-rapport-2025].

### 1.2 Fysisk lokalisering, matrikkel og terrengforhold ved Ljøsøyvegen 97

Mottaksterminalen er etablert i et kystnært industriområde på Ljøsøyna/Rongøyna i **Energiparken / Naturgassparken** nord for petroleumsknutepunktene Sture og Kollsnes i Øygarden kommune (kommunenr. `4626`)[^kartverket-adresse-ljosoyvegen97] [^equinor-oygarden] [^norskeutslipp-kaianlegg-2025].

| Parameter | Offisiell registerverdi | Kildegrunnlag |
| :--- | :--- | :--- |
| **Vegadresse** | Ljøsøyvegen 97, 5337 RONG (adresse-ID `6392184630`) | Kartverket Adresse-API[^kartverket-adresse-ljosoyvegen97] |
| **Primær matrikkel (adresse)** | Gnr. **241**, bnr. **194** i Øygarden kommune (`4626`) | Kartverket Adresse-API[^kartverket-adresse-ljosoyvegen97] |
| **Utvidelsestomter (Fase 2)** | Gnr. **241**, bnr. **180, 237, 238 og 257** | DSB høringsdokument[^dsb-utvidelse-fase2] |
| **Geografiske koordinater** | `60.554948° N`, `4.886203° Ø` (`EPSG:4258`) | Kartverket Adresse-API[^kartverket-adresse-ljosoyvegen97] |
| **Bygningsmasse i søkeområde** | 10 registrerte bygningspunkter; nærmeste bygningsnr. `300835645` (type `319`, status `FA`, ikke kulturminne) | Kartverket Matrikkelen WFS[^kartverket-wfs-bygningspunkt] |
| **Terreng- og konstruksjonshøyde** | Terreng (`DTM1`): **2,20 moh.** · Overflate (`DOM1`): **11,40 moh.** (ca. **9,2 m** bygningshøyde ved referansepunktet) | Kartverket Høydedata (`dtm1`/`dom1`)[^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1] |

*Merknad om høydeforhold:* LiDAR-målingen på ca. 9,2 meter gjelder det nærmeste registrerte bygningspunktet ved adkomst-/administrasjonsområdet (`60.554935° N`, `4.886321° Ø`)[^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1], mens selve de vertikale trykktankene på prosessområdet rager **over 30 meter** over bakkenivå[^ccsnorway-co2-transport].

### 1.3 Anleggsstruktur på land, kaianlegg og kraftforsyning

Landterminalen i Øygarden er fra starten planlagt med ledig areal og modulær arkitektur for trinnvis kapasitetsøkning[^ccsnorway-co2-transport] [^ccsnorway-concept-report]:

- **Bygnings- og prosessinfrastruktur:** Anlegget består av dypvannskai (importkai 1), tankpark med vertikale trykktanker for mellomlagring, prosessområde med eksport-/injeksjonspumper, fordamper (*evaporator*) og oppvarmingsanlegg (*heater*), tunnel for ilandføring/utløp av rørledningen til sjø, verksted samt administrasjonsbygg med visnings- og besøkssenter[^ccsnorway-concept-report] [^havtil-nl-co2-egenskaper] [^equinor-northern-lights].
- **Kaianlegg og utvidelse med Kai 2:** Importkai 1 betjener spesialbygde CO₂-tankskip i fase 1[^ccsnorway-concept-report]. Som ledd i fase 2-utvidelsen bygges **Kai 2** (*jetty 2*) for å håndtere hyppigere anløp og større skip[^norlights-phase2-2026]. Statsforvalteren ga 6. oktober 2025 `Northern Lights JV DA Avd Rong` tillatelse etter forurensningsloven til peling og undervannssprengning ved Ljøsøyna (planlagt utført februar–mai 2026) for å oppnå tilstrekkelig seilingsdyp ved det nye kaianlegget[^norskeutslipp-kaianlegg-2025].
- **Kraftforsyning og landstrøm:** Landterminalen forsynes elektrisk fra regionalt/lokalt kraftnett i Energiparken, og fase 2-utbyggingen inkluderer oppføring av en **ny transformatorstasjon (`new electrical substation`)** for å dekke det økte effektbehovet fra større injeksjonspumper og prosessutstyr[^norlights-phase2-2026], samt etablering av **landstrømanlegg til skip** ved den nye kaien[^dsb-utvidelse-fase2]. Undervannsinstallasjonene på Aurora-feltet forsynes ikke med kraft fra Øygarden, men via en egen kontroll- og kraftkabel (*umbilical*) fra Oseberg-feltet[^ccsnorway-concept-report] [^equinor-first-co2].

---

## 2. Teknisk verdikjede, prosessarkitektur og kapasitet

### 2.1 Dedikert CO₂-skipstransport, lastespesifikasjoner og multimodal mottakslogikk

I motsetning til lukkede rørledningssystemer fra enkeltkilder benytter Northern Lights en fleksibel maritim logistikkmodell der fanget og flytendegjort CO₂ (*LCO₂*) hentes ved kundenes utskipningskaier i Norge og Europa[^gassnova-co2-measurement] [^norlights-ship-design].

- **Skipsflåte og design:** De to første spesialbygde LCO₂-skipene, **Northern Pioneer** og **Northern Pathfinder**, ble levert fra verftet Dalian Shipbuilding Industry Co. (DSIC) i Kina i 2024[^norlights-pioneer-delivery] [^gassnova-skip-erfaring-2024]. Fase 1-flåten på **fire søsterskip** utvides i fase 2 til **åtte dedikerte CO₂-skip**, der neste generasjons fartøyer leveres i perioden 2028–2029[^norlights-phase2-2026]. Skipene er basert på videreutviklet LPG-tankskipsdesign, men fordi flytende CO₂ har vesentlig høyere egenvekt enn LPG, er lasten fordelt på to sylinderformede trykktanker produsert i høyfast nikkelstållegering med **50 mm veggtykkelse**[^norlights-ship-design].
- **Fremdrift og lavutslippsteknologi:** Skipene har en lengde på **130 meter**, bredde på **21 meter** og lastekapasitet på **7 500 m³**[^norlights-pioneer-delivery]. De benytter flytende naturgass (**LNG**) som primærdrivstoff kombinert med vindassistert **rotorseil** og **luftsmøring av skroget** (*air lubrication*) for å redusere drivstofforbruk og karbonavtrykk[^norlights-pioneer-delivery].
- **Termodynamiske transportbetingelser:** Skipenes lastetanker er dimensjonert for maksimalt **19 bar(g)** trykk og minimum **−35 °C** temperatur[^norlights-pioneer-delivery]. I normal drift transporteres LCO₂ ved middels trykk rundt **13–15 barg** (ofte oppgitt som nominelt **15 barg og −26 °C**, eller likevektstemperatur nær −30 °C til −26 °C)[^ccsnorway-co2-transport] [^ccsnorway-concept-report].
- **Multimodal mottakskapasitet (tankbilpilot):** I tillegg til skipsanløp har terminalen i Øygarden etablert mottak fra **tankbil** (*cargo trucks*) direkte til tankparken[^norlights-wastewater-2026]. Siden februar 2026 har karbonfjerningsselskapet **Inherit** levert flytende biogen CO₂ på bil fra biogassproduksjonen ved **Veas** avløpsrenseanlegg i Slemmestad (et pilotprosjekt med kapasitet på **7 000 tonn CO₂ per år**), med første injeksjon i Aurora-reservoaret bekreftet i mars 2026[^norlights-wastewater-2026].

For å hindre korrosjon, hydratdannelse, frysing og materialskader i skip, landtanker, rørledning og brønner stiller Northern Lights strenge krav til gassrenhet ved overtakelsespunktet (*custody transfer*). Laster som avviker fra spesifikasjonen kan avvises ved innlasting[^gassnova-co2-measurement].

| Komponent i LCO₂-last | Enhet | Grenseverdi i lastespesifikasjon | Teknisk og sikkerhetsmessig begrunnelse |
| :--- | :--- | :--- | :--- |
| **Karbondioksid ($\text{CO}_2$)** | mol-% | Balanse (**minimum 99,81 %**) | Sikrer ensartet faseoppførsel og høy lagringseffektivitet[^lco2-cargo-quality-spec] |
| **Vann ($\text{H}_2\text{O}$)** | ppm-mol | **$\le 30$** | Forebygger fri vannfase, karbonsyrekorrosjon og hydratdannelse[^lco2-cargo-quality-spec] |
| **Oksygen ($\text{O}_2$)** | ppm-mol | **$\le 10$** | Reduserer korrosjonsrisiko og uønskede kjemiske reaksjoner i brønn/reservoar[^lco2-cargo-quality-spec] |
| **Svoveloksider ($\text{SO}_x$) / $\text{H}_2\text{S}$** | ppm-mol | **$\le 10$** ($\text{SO}_x$) · **$\le 1$** ($\text{H}_2\text{S}$) | Hindrer surkorrosjon og giftig gassrisiko ved lekkasje[^lco2-cargo-quality-spec] |
| **Nitrogenoksider ($\text{NO}_x$)** | ppm-mol | **$\le 1,5$** | Hindrer dannelse av korrosive syrer med sporfuktighet[^lco2-cargo-quality-spec] |
| **Aminer / Ammoniakk ($\text{NH}_3$)** | ppm-mol | **$\le 10$** (aminer) · **$\le 10$** ($\text{NH}_3$) | Begrenser medfølgende prosesskjemikalier fra fangstanlegg[^lco2-cargo-quality-spec] |
| **Karbonmonoksid ($\text{CO}$)** | ppm-mol | **$\le 100$** | Begrenser toksiske og ikke-kondenserbare sporgasser[^lco2-cargo-quality-spec] |
| **Hydrogen ($\text{H}_2$) / Nitrogen ($\text{N}_2$)** | ppm-mol | **$\le 50$** ($\text{H}_2$) · **$\le 50$** ($\text{N}_2$) | Begrenser økning i damptrykk og tofaseutfordringer[^lco2-cargo-quality-spec] |
| **Metan ($\text{CH}_4$) / Alifatiske HC ($\text{C}_{3+}$)** | ppm-mol | **$\le 100$** ($\text{CH}_4$) · **$\le 1\,100$** ($\text{C}_{3+}$) | Kontrollerer hydrokarboninnhold og faseegenskaper[^lco2-cargo-quality-spec] |
| **Kvikksølv ($\text{Hg}$) / BTEX** | ppm-mol | **$\le 0,0003$** ($\text{Hg}$) · **$\le 0,5$** (BTEX) | Forhindrer flytende metall-sprøhet i legeringer og miljøgiftutslipp[^lco2-cargo-quality-spec] |
| **MEG / TEG (glykoler)** | ppm-mol | **$\le 0,2$** (MEG) · **$\le 0,2$** (TEG) | Unngår utfelling og tilstopping i kalde prosessdeler[^lco2-cargo-quality-spec] |
| ** Faste partikler / støv** | $\mu\text{m}$ | **$\le 1,0$** | Beskytter ventiler, filtre, pumper og reservoarporer[^lco2-cargo-quality-spec] |

### 2.2 Mellomlagring, kondisjonering og eksportprosess på Øygarden-terminalen

Ved anløp til Øygarden losses LCO₂ fra skipets lastetanker over til landterminalens tankpark, der gassen holdes i væskefase ved et trykk på **13–18 barg** i toppen av lagertankene ved tilhørende likevektstemperatur[^ccsnorway-concept-report].

1. **Bufferlagring i vertikale trykktanker:** Tankvolumet i fase 1 er dimensjonert ut fra skipenes lastestørrelse på 7 500 m³ slik at hele skipslasten kan losses raskt og deretter injiseres kontinuerlig og jevnt ut i rørledningen frem til neste skipsanløp[^ccsnorway-concept-report]. Fase 1 omfatter **12 vertikale sylindriske trykktanker**, hver over 30 meter høye[^dsb-utvidelse-fase2] [^ccsnorway-co2-transport]. I fase 2 installeres **9 nye trykktanker** av tilsvarende type (totalt **21 tanker**)[^dsb-utvidelse-fase2]. (Se kapittel 5.1 for dokumentert kildeavvik mellom 680 m³ per tank hos CCS Norway og 8 750 / 15 300 m³ samlet kapasitet hos DSB[^ccsnorway-co2-transport] [^dsb-utvidelse-fase2].)
2. **Trykkbalansering med fordamper (*evaporator*):** Under utpumping fra mellomlagringstankene benyttes en fordamper for å opprettholde kontrollert damp-/væskelikevekt og positivt gasstrykk i tanktoppen slik at utilsiktet trykkfall og nedkjøling unngås[^ccsnorway-concept-report].
3. **Trykkøkning og oppvarming (*pump & heater system*):** Fra tankparken ledes flytende CO₂ gjennom høytrykks eksport-/injeksjonspumper og et oppvarmingsanlegg (*heater*) som hever temperaturen over minimumstemperaturen for den uisolerte undervannsrørledningen[^ccsnorway-co2-transport] [^ccsnorway-concept-report]. Dette sikrer stabil **enfaset væskestrøm** (*single-phase liquid CO₂*) langs hele rørledningstraseen uten frostsprengning av omkringliggende masser eller tofase-strømningsustabilitet[^ccsnorway-concept-report].

### 2.3 Undervannsrørledning, kontrollkabel fra Oseberg og injeksjonsbrønner i Aurora (EL001)

Det kreves ingen egen offshoreplattform på Aurora-feltet; hele undervannsanlegget er bygget ut som en havbunnsinstallasjon (*subsea tie-back*) på rundt **300–305 meters vanndyp**[^ccsnorway-co2-transport] [^miljodir-rorledning-soknad-2022] [^ccsnorway-concept-report].

```mermaid
flowchart LR
    subgraph Fangst["1. Fangst og logistikk"]
        C1["Industrielle fangstanlegg i Norge og Europa (LCO2 >= 99,81 mol-%)"]
        S1["LCO2-skip (4 -> 8 skip, 7 500 m3, 13-15 barg / maks 19 barg)"]
        T1["Tankbilmottak (biogen CO2 pilot, 7 000 t/år)"]
        C1 --> S1
    end

    subgraph Oygarden["2. Øygarden mottaksterminal (Ljøsøyvegen 97)"]
        K1["Importkai 1 + Kai 2 med landstrøm (Fase 2)"]
        B1["Mellomlagring: 12 -> 21 trykktanker (13-18 barg, >30 m høye)"]
        P1["Fordamper, eksportpumper og oppvarmingsanlegg"]
        ST["Fjernstyring og overvåking: Sture kontrollrom (Equinor TSP)"]
        K1 --> B1 --> P1
        ST -.->|"Prosesskontroll"| P1
    end

    subgraph Offshore["3. Transport og permanent lagring (EL001 Aurora)"]
        R1["ca. 100-110 km uisolert rørledning (12 / 12,25 tommer, enfase væske)"]
        OS["Oseberg Feltsenter (Equinor TSP brønnintegritet)"]
        W1["Havbunnsramme (~305 m dyp): A-7 AH (hovedinjektor), C-1 H (beredskap) + 2 nye brønner"]
        RES["Aurora-komplekset (~2 600 m dyp): Johansen-formasjonen (Dunlin- og Statfjordgruppen)"]
        R1 --> W1 --> RES
        OS -.->|"Umbilical (kraft, fiber, hydraulikk)"| W1
    end

    S1 --> K1
    T1 --> B1
    P1 --> R1
```

- **Eksportrørledning med forhåndsdimensjonert kapasitet:** Rørledningen går fra tunnelutløpet ved Energiparken i Øygarden ut til Aurora-feltet, er uisolert, har en diameter på **12 ¼ tommer** (ofte avrundet til **12 tommer**) og en lengde på om lag **100 km** (enkelte prosjektkilder oppgir **110 km**, jf. kapittel 5.1)[^norlights-first-co2] [^ccsnorway-co2-transport] [^ccsnorway-concept-report]. Allerede i fase 1 ble rørledningen dimensjonert for en transportkapasitet på **minst 5 millioner tonn CO₂ per år**, med tilrettelagte tilkoblingspunkter (*step-out connections*) på havbunnen for nye brønner[^ccsnorway-co2-transport] [^ccsnorway-concept-report].
- **Kontrollkabel (*umbilical*) fra Oseberg:** Elektrisk kraft (DC), fiberoptisk kommunikasjon (FO) og hydraulikk-/kjemikalievæsker til undervannsventiltrærne på Aurora leveres via en kontrollkabel knyttet opp mot eksisterende plattforminfrastruktur på **Oseberg-feltet**[^ccsnorway-concept-report] [^equinor-first-co2].
- **Brønner og geologisk lagringskompleks:** Utnyttelsestillatelse **EL001** ble tildelt 11. januar 2019 (gyldig til 31. desember 2060, NPDID `34751726`) og dekker blokkene **31/4, 31/5, 31/7, 31/8 og 31/9** sør for Troll-feltet i den nordlige Nordsjøen[^sodir-el001-faktasider] [^miljodir-esa-opinion-2025]. I mars 2020 ble verifikasjonsbrønnen **Eos** boret og fullført for å bekrefte reservoaregenskaper og forsegling[^norlights-what-we-do]. Fase 1 benytter den primære injeksjonsbrønnen **31/5-A-7 AH** (`60°34'35,13'' N`, `3°26'36,12'' Ø`) samt beredskapsbrønnen **31/5-C-1 H** (`60°30'48,51'' N`, `3°28'12,11'' Ø`)[^norskeutslipp-lagringstillatelse-2025] [^havtil-bronnintegritet-rapport-2025]. CO₂ injiseres i den saltvannsfylte sandsteinsformasjonen (**salin akvifer**) **Johansen-formasjonen** på om lag **2 600 meters dyp** under havbunnen, innenfor lagringskomplekset som omfatter **Dunlin- og Statfjordgruppen**, overliggende forseglet av tette skiferlag[^norskeutslipp-lagringstillatelse-2025] [^norlights-what-we-do]. Nede i reservoaret (ved høyt hydrostatisk trykk og reservoartemperatur rundt 100 °C) opptrer CO₂ i tett/superkritisk fase og fanges permanent i porerommene[^ccsnorway-concept-report] [^el001-tilleggsutredning-2025].

### 2.4 Kapasitetsutvikling: Fase 1 (1,5 Mt/år) og Fase 2-utvidelse (minst 5 Mt/år)

I mars 2025 tok eierne Equinor, Shell og TotalEnergies endelig investeringsbeslutning (**FID**) for **Northern Lights fase 2**, utløst av en langsiktig kommersiell avtale med det svenske energiselskapet **Stockholm Exergi** om transport og lagring av inntil **0,9 millioner tonn biogen CO₂ per år**[^regjeringen-utvidelse-2025] [^norlights-first-co2]. Utbyggingsplanen (PUD) for utvidelsen ble overlevert Energidepartementet 1. april 2025 og godkjent 17. juni 2025[^regjeringen-pud-mottatt-2025] [^regjeringen-utvidelse-2025].

| Dimensjon | Fase 1 (I kommersiell drift) | Fase 2-utvidelse (Under bygging, drift fra 2028) |
| :--- | :--- | :--- |
| **Årlig injeksjonskapasitet** | **1,5 millioner tonn CO₂/år** (37,5 Mt over 25 år; fullbooket)[^norskeutslipp-lagringstillatelse-2025] [^norlights-first-co2] | Økes til **minst 5 millioner tonn CO₂/år** (mer enn tredobling)[^regjeringen-utvidelse-2025] [^norlights-phase2-2026] |
| **Mellomlagringstanker (Øygarden)** | **12 vertikale trykktanker** (ca. 8 750 m³ iht. DSB / 680 m³ per tank iht. CCS Norway)[^dsb-utvidelse-fase2] [^ccsnorway-co2-transport] | **+9 nye trykktanker** -> totalt **21 tanker** (ca. 15 300 m³ iht. DSB)[^dsb-utvidelse-fase2] |
| **Kaianlegg og kraft** | **1 importkai** (Kai 1) og eksisterende kraftforsyning[^ccsnorway-concept-report] | **+1 ny dypvannskai** (Kai 2 med landstrøm) og **ny transformatorstasjon**[^dsb-utvidelse-fase2] [^norlights-phase2-2026] |
| **Pumper og prosess** | Eksportpumper, fordamper og oppvarmingsanlegg for 1,5 Mt/år[^ccsnorway-concept-report] | Økt pumpe- og prosesskapasitet tilpasset full rørledningskapasitet[^regjeringen-utvidelse-2025] [^norlights-phase2-2026] |
| **Injeksjonsbrønner (EL001)** | **2 brønner** (`31/5-A-7 AH` hovedinjektor og `31/5-C-1 H` beredskapsbrønn)[^norskeutslipp-lagringstillatelse-2025] [^havtil-bronnintegritet-rapport-2025] | **+2 nye offshore injeksjonsbrønner** -> totalt **4 injeksjonsbrønner** og utvidet havbunnsrørsystem[^regjeringen-utvidelse-2025] [^norlights-phase2-2026] |
| **Dedikerte CO₂-skip** | **4 fartøyer** (7 500 m³, inkl. *Northern Pioneer* og *Northern Pathfinder*)[^ccsnorway-co2-transport] [^norlights-phase2-2026] | **+4 nye neste-generasjons fartøyer** -> totalt **8 skip** (levering 2028–2029)[^norlights-phase2-2026] |
| **Finansieringsmodell** | Omfattende norsk investerings- og driftstilskudd (inntil 10 år) under Langskip[^regjeringen-driftsfase-2025] | **7,5 mrd. NOK** investering; **131 mill. EUR** fra EU (*CEF Energy*), resten 100 % kommersielt finansiert **uten norsk statsstøtte**[^regjeringen-utvidelse-2025] |
| **Byggestatus** | Første injeksjon august 2025; formell driftsfase fra 1. oktober 2025[^norlights-first-co2] [^regjeringen-driftsfase-2025] | Byggestart på land i Øygarden august 2025; høring av ny undervannsinfrastruktur mars–april 2026; planlagt drift i **2028**[^norlights-phase2-2026] [^miljodir-fase2-horing-2026] |

---

## 3. Regulatorisk rammeverk, tillatelser og myndighetstilsyn

### 3.1 Myndighetsarkitektur og ansvarsdeling på tvers av verdikjeden

Fordi Northern Lights kombinerer internasjonal skipstransport, et landbasert trykktank- og prosessanlegg i Øygarden, en rørledning fra land til kontinentalsokkelen og permanent geologisk injeksjon under havbunnen, er virksomheten underlagt et sammensatt tverrsektorielt myndighetsregime[^el001-konsekvensutredning-2019] [^havtil-oppstart-rapport-2025] [^norskeutslipp-lagringstillatelse-2025].

```mermaid
flowchart TD
    LP["Folkerettslig ramme: Londonprotokollen (2019-vedtak om grensekryssende CO2-eksport) og EØS/ESA"]

    subgraph Regjering["Ressurs-, konsesjons- og tilskuddsmyndighet"]
        ED["Energidepartementet: Tildeling av EL001 (§ 4-1), godkjenning av PUD/PAD, ferdigstillelsesbekreftelse"]
        SODIR["Sokkeldirektoratet: Faglig rådgivning, ressurs- og reservoaroppfølging på sokkelen (EL001)"]
        GN["Gassnova SF: Statens hovedkontaktpunkt og oppfølging av Langskip-tilskuddsavtalene"]
        ED --> SODIR
        ED --> GN
    end

    subgraph Miljo["Ytre miljø og lagringstillatelse"]
        MD["Miljødirektoratet: Injeksjons- og lagringstillatelse (forurensningsloven § 11 / forurensningsforskriften kap. 35), rørledningsklargjøring"]
        SF["Statsforvalteren i Vestland: Utslippstillatelse for kyst-/sjøarbeider ved nytt kaianlegg i Øygarden"]
    end

    subgraph Sikkerhet["Sikkerhet, arbeidsmiljø og storulykke/farlig stoff"]
        HAVTIL["Havindustritilsynet: Tilsyn og samtykke til bruk etter CO2-sikkerhetsforskriften (landanlegg, rørledning og brønnintegritet)"]
        DSB["DSB: Samtykke på land etter brann- og eksplosjonsvernloven / forskrift om håndtering av farlig stoff § 17"]
        KOM["Øygarden kommune: Plan- og bygningsmyndighet (Energiparken / Ljøsøyvegen 97) og lokal beredskap"]
    end

    NL["NORTHERN LIGHTS JV DA (Operatør EL001) & Equinor (TSP Øygarden / Sture / Oseberg)"]

    LP --> ED
    LP --> MD
    SODIR --> NL
    GN --> NL
    MD --> NL
    SF --> NL
    HAVTIL --> NL
    DSB --> NL
    KOM --> NL
```

### 3.2 Ressursforvaltning, utnyttelsestillatelse EL001 og Langskip-tilskuddsrammen

- **[CO₂-lagringsforskriften](/references/lovdata-co2-lagringsforskriften.md) (FOR-2014-12-05-1517):** Den norske stat har eiendomsrett til undersjøiske reservoarer på kontinentalsokkelen og eksklusiv rett til forvaltning av disse for miljøsikker lagring av CO₂ (**§ 1-1** og **§ 1-2**)[^lovdata-co2-lagringsforskriften]. Forskriften regulerer undersøkelse, leting, utnyttelse, rørledningstransport og lagring i områder under norsk jurisdiksjon, samt grensekryssende transport når det følger av folkeretten eller overenskomst med fremmed stat (**§ 1-3**)[^lovdata-co2-lagringsforskriften]. Skipstransport av CO₂ omfattes derimot ikke av kravene til konsekvensutredning (KU), plan for utbygging og drift (PUD) eller plan for anlegg og drift (PAD) etter lagringsforskriften[^el001-konsekvensutredning-2019].
- **Folkerettslig grunnlag for import (Londonprotokollen):** Grensekryssende eksport av CO₂ fra europeiske utslippskilder til permanent lagring under havbunnen i Norge ble muliggjort da partene til Londonprotokollen 11. oktober 2019 vedtok å tillate midlertidig anvendelse av 2009-endringen i protokollens artikkel 6, supplert med bilaterale avtaler/ordninger mellom Norge og avsenderstatene[^el001-konsekvensutredning-2019] [^gassnova-co2-measurement].
- **PUD/PAD og Sokkeldirektoratets rolle:** Med hjemmel i **§ 4-1** og **§ 4-4** ble utnyttelsestillatelse **EL001** tildelt 11. januar 2019 med varighet frem til 31. desember 2060[^lovdata-co2-lagringsforskriften] [^sodir-el001-faktasider]. PUD og PAD (jf. **§ 4-5** og **§ 6-1**) for fase 1 ble godkjent i februar 2021, senere utvidet til å omfatte beredskapsbrønn `C-1H` og Statfjordgruppen, før PUD for fase 2 ble godkjent av Energidepartementet 17. juni 2025[^lovdata-co2-lagringsforskriften] [^norskeutslipp-lagringstillatelse-2025] [^regjeringen-utvidelse-2025]. **Sokkeldirektoratet** fører register over utnyttelsestillatelsen, brønnbaner og stratigrafi og bistår departementet med reservoar- og ressursfaglig tilsyn[^sodir-el001-faktasider].
- **Langskip-tilskuddsavtalen og Gassnovas fullmakter:** Den 1. oktober 2025 utstedte Energidepartementet formell **ferdigstillelsesbekreftelse** for Northern Lights fase 1, noe som innledet en 6 måneders innkjøringsperiode etterfulgt av ordinær drift med statlig driftstilskudd i inntil ti år[^regjeringen-driftsfase-2025]. Samtidig utvidet departementet **Gassnova SFs** fullmakter til å være statens hovedkontaktpunkt med løpende beslutningsmyndighet under tilskuddsavtalene i Langskip, samt ansvar for kunnskapsdeling gjennom *CCS Norway*[^regjeringen-driftsfase-2025] [^ccsnorway-etableringsrapport-2026].

### 3.3 Miljøregulering og tillatelser etter forurensningsloven

- **Injeksjons- og lagringstillatelse fra Miljødirektoratet:** Mens lagringsforskriften regulerer ressursrettigheter og utbyggingsplaner, fastsetter **Miljødirektoratet** bindende miljøvilkår med hjemmel i **forurensningsloven § 11**, jf. **forurensningsforskriften kapittel 35** (som gjennomfører EUs CCS-direktiv i norsk rett, med utkast forelagt EFTAs overvåkingsorgan **ESA** for uttalelse)[^miljodir-injeksjonstillatelse-2022] [^miljodir-esa-opinion-2025]. Førstegangs tillatelse ble gitt 9. desember 2022 og oppdatert i konsolidert tillatelse av 11. desember 2025[^miljodir-injeksjonstillatelse-2022] [^norskeutslipp-lagringstillatelse-2025].
- **Omfang og vilkår i lagringstillatelsen:** Tillatelsen for fase 1 dekker injeksjon og lagring av inntil **1,5 millioner tonn CO₂ per år** og totalt inntil **37,5 millioner tonn CO₂ over 25 år** i Johansen-formasjonen (Dunlin- og Statfjordgruppen) via brønnene `A-7 AH` og `C-1 H`[^miljodir-injeksjonstillatelse-2022] [^norskeutslipp-lagringstillatelse-2025]. Tillatelsen er betinget av at det til enhver tid foreligger **godkjent finansiell sikkerhetsstillelse** (jf. også instruks til Miljødirektoratet av 25. oktober 2024), tredjepartsavtaler for beredskapsmessige utbedrende tiltak, samt tre lovpålagte vedlegg: **godkjent overvåkingsplan**, **godkjent plan for utbedrende tiltak** og **godkjent foreløpig plan for nedlukking og etterdrift**[^miljodir-esa-opinion-2025] [^norskeutslipp-lagringstillatelse-2025] [^miljodir-injeksjonstillatelse-2022].
- **Særskilte utslippstillatelser for rørledning, sjøarbeider og fase 2:**
  - *Klargjøring av rørledning:* Miljødirektoratet ga 13. desember 2022 (endret 8. januar 2024 og 24. juli 2025 med hjemmel i forurensningsloven § 18) tillatelse til utslipp av sjøvann, preserveringskjemikalier og inntil 14 kg tetningsfluid (`Klüberfluid NH14-005`) på ca. 305 meters dyp ved brønn `31/5-C-1` i forbindelse med rengjøring, vanntømming og et SINTEF-forskningsforsøk før oppstart[^miljodir-rorledning-soknad-2022] [^norskeutslipp-rorledning-endring-2025].
  - *Fase 2 undervannsinfrastruktur:* Den 13. mars 2026 sendte Miljødirektoratet på offentlig høring (sak `2025/2685`, høringsfrist 10. april 2026) Northern Lights' søknad om installering og klargjøring av ny undervannsinfrastruktur på Aurora for økning til over 5 Mt/år[^miljodir-fase2-horing-2026].
  - *Kystarbeider i Øygarden:* Statsforvalteren regulerer lokale anleggsarbeider i sjø ved Ljøsøyna etter forurensningsloven § 11, jf. § 16[^norskeutslipp-kaianlegg-2025].

### 3.4 Sikkerhetsregulering, samtykkeregime og felles tilsyn (Havtil og DSB)

Sikkerhetstilsynet ved mottaksterminalen i Øygarden og den tilknyttede rørlednings- og brønnkjeden er delt mellom **Havindustritilsynet (Havtil)** og **Direktoratet for samfunnssikkerhet og beredskap (DSB)**, som gjennomfører samordnede tilsyn på landanlegget[^havtil-oppstart-rapport-2025]:

- **Havindustritilsynet (`CO2-sikkerhetsforskriften`):** Havtil fører tilsyn med helse, miljø, sikkerhet, arbeidsmiljø, prosessikkerhet, rørledning og brønnintegritet for hele kjeden fra og med landanlegget i Øygarden til og med injeksjonsbrønnene på Aurora-feltet etter **CO₂-sikkerhetsforskriften**[^havtil-oppstart-tilsyn-2025] [^havtil-oppstart-rapport-2025]. Forskriften ble utformet med funksjonelle krav etter mønster av HMS-regelverket i petroleumsvirksomheten (med koblinger til blant annet styringsforskriften §§ 8 og 14 via CO₂-sikkerhetsforskriften § 7), og Havtil ga **samtykke til bruk** i mai 2025[^havtil-sikkerhetsforskriften-2026] [^havtil-bronnintegritet-rapport-2025] [^havtil-samtykke-2025].
- **DSB (`brann- og eksplosjonsvernloven` / `forskrift om håndtering av farlig stoff`):** Fordi CO₂ håndteres under trykk i store mengder på land, er mottaksterminalen i Øygarden underlagt DSBs samtykkeregime etter **forskrift om håndtering av farlig stoff § 17 fjerde ledd**[^dsb-samtykke-2024]. DSB ga byggetillatelse/samtykke til Equinor ASA 15. april 2021, ga **samtykke til idriftsettelse** av fase 1-anlegget 13. desember 2024, og behandler eget samtykke med kvantitative risikokonturer (QRA) for fase 2-utvidelsen på Ljøsøyvegen 97[^dsb-samtykke-2024] [^dsb-utvidelse-fase2].

### 3.5 Bindende lov- og forskriftskrav kontra veiledning og bransjenormer

For regulatorisk og operasjonell etterlevelse er det avgjørende å skille skarpt mellom rettslig bindende plikter og ikke-bindende veiledning eller kommersielle krav:

- **Rettslig bindende myndighetskrav:** Omfatter bestemmelsene i **CO₂-lagringsforskriften** (herunder plikten til forsvarlig lagring etter **§ 5-1**, reservoarovervåking etter **§ 5-4** og straksvarsling og utbedrende tiltak ved uregelmessigheter eller lekkasjefare etter **§ 5-6**)[^lovdata-co2-lagringsforskriften], funksjonelle HMS- og barrierekrav i **CO₂-sikkerhetsforskriften**[^havtil-sikkerhetsforskriften-2026], enkeltvedtak og vilkår etter **forurensningsloven / forurensningsforskriften kapittel 35**[^norskeutslipp-lagringstillatelse-2025], samt samtykkevilkår etter **forskrift om håndtering av farlig stoff § 17**[^dsb-samtykke-2024].
- **Rådgivende veiledning, industristandarder og kontraktskrav:** CO₂-sikkerhetsforskriften benytter funksjonelle lovkrav supplert med ikke-bindende myndighetsveiledning som viser til anerkjente industristandarder og normer for hvordan kravene kan oppfylles[^havtil-sikkerhetsforskriften-2026]. Tilsvarende er DSBs retningslinjer for kvantitative risikovurderinger (QRA) et metodisk veiledningsgrunnlag for beregning av risikokonturer rundt anlegget[^dsb-utvidelse-fase2], mens Northern Lights' LCO₂-lastespesifikasjon og årlige erfaringsrapporter under Langskip-avtalen utgjør henholdsvis privatrettslige leveransevilkår og anbefalt beste praksis (eksempelvis anbefalinger for plassering av CO₂-gassdetektorer)[^gassnova-co2-measurement] [^havtil-nl-co2-egenskaper].

---

## 4. Sikkerhet, miljøforhold, reservoarovervåking og driftserfaring (2024–2026)

### 4.1 Fysikalske CO₂-egenskaper, risikobilde og tekniske sikkerhetsbarrierer

I motsetning til petroleumsanleggene på Sture og Kollsnes håndterer Northern Lights-terminalen ikke brennbare eller eksplosive hydrokarboner (med unntak av LNG-drivstoff om bord på anløpende skip)[^havtil-nl-co2-egenskaper] [^norlights-pioneer-delivery]. Risikobildet på Øygarden-terminalen styres i stedet av de termodynamiske og fysiologiske egenskapene til trykksatt, nedkjølt karbondioksid[^havtil-nl-co2-egenskaper]:

- **Tung, oksygenfortrengende og akutt kvelende gass:** Gassformig CO₂ har høyere tetthet enn luft og vil ved en lekkasje søke mot bakkenivå, grøfter, rørkulverter og lavtliggende rom[^havtil-nl-co2-egenskaper]. Utslippet kan enten være usynlig eller danne en tett, hvit kondens-/tørriståke[^havtil-nl-co2-egenskaper]. Selv om enkelte forenklede oversikter omtaler gassen som kvelende fremfor klassisk giftig, inntreffer akutt fysiologisk påvirkning og kvelningsfare ved **vesentlig lavere konsentrasjoner** enn for inerte gasser som nitrogen ($\text{N}_2$), argon ($\text{Ar}$) og helium ($\text{He}$)[^havtil-nl-co2-egenskaper]. Riktig lavpunktsplassering og kalibrering av faste CO₂-detektorer på terminalen har derfor vært et eksplisitt læringspunkt i prosjektets erfaringsrapporter[^havtil-nl-co2-egenskaper].
- **Faseovergang, tørrisdannelse og kryogen nedkjøling ($< -78\text{ }^\circ\text{C}$):** Dersom flytende CO₂ avlastes fra driftstrykk (13–18 barg) ned mot atmosfærisk trykk (under trippelpunktet på ca. 5,18 bar abs.), vil Joule-Thomson-ekspansjon medføre brå nedkjøling til **under −78 °C** og omdannelse til fast **tørris** og kald gass[^havtil-nl-co2-egenskaper] [^ccsnorway-concept-report]. Dette gir risiko for tilstopping av avlastningsventiler og rør, kryogene frostskader på personell samt lavtemperatursprøhet (*brittle fracture*) i konstruksjonsstål dersom materialkvaliteter (som lavtemperatur nikkelstål) og oppvarmingsbarrierer ikke overholdes[^havtil-nl-co2-egenskaper] [^norlights-ship-design].
- **Kvantitative risikokonturer (QRA):** I forbindelse med DSB-behandling av både fase 1 og fase 2 er det beregnet individuelle risikokonturer rundt Ljøsøyvegen 97 (årlig statistisk omkommefrekvens summert over alle modellerte uhellshendelser med utslipp av farlig stoff) for å dokumentere akseptabel tredjepartsrisiko i Energiparken[^dsb-utvidelse-fase2].
- **Funn fra felles oppstartstilsyn (november 2025):** Den 10.–11. november 2025 gjennomførte Havindustritilsynet og DSB felles tilsyn på Øygarden-terminalen og i kontrollrommet på Sture etter formell oppstart[^havtil-oppstart-rapport-2025]. Havtil påviste **ingen avvik (0)**, men identifiserte **tre forbedringspunkter**: (1) rutiner for varsling og melding til tilsynsmyndighetene ved fare- og ulykkessituasjoner, (2) oppfølging av ferdigstilling før oppstart, og (3) oppfølging av operasjonelle forutsetninger for bruk[^havtil-oppstart-tilsyn-2025].

### 4.2 Miljøpåvirkning i kystsonen, sjøarbeider og prosessutslipp

I ordinær lukket drift har mottaksterminalen svært begrensede direkte utslipp til luft og sjø, og ethvert utslipp av CO₂ til ytre miljø langs transport- og injeksjonskjeden må måles, dokumenteres og rapporteres i det fiskale og regulatoriske CO₂-regnskapet[^gassnova-co2-measurement]. Miljøreguleringen i kystsonen og ved rørledningen knytter seg hovedsakelig til:

1. **Anleggsarbeider i sjø ved Ljøsøyna (Fase 2):** Peling, undervannssprengning og deponering av sprengsteinsmasser på dypt vann for Kai 2 (regulert i utslippstillatelse av 6. oktober 2025) er underlagt strenge tids- og miljøvilkår våren 2026 for å begrense partikkelspredning og undervannsstøy i kystøkosystemet[^norskeutslipp-kaianlegg-2025].
2. **Rørledningsklargjøring på sokkelen:** Før introduksjon av CO₂ i rørledningen er utslipp av preserveringsvann og mindre mengder filtrert tetningsfluid ved vanntømming på 305 meters dyp vurdert av Miljødirektoratet til å fortynnes raskt med lave miljøkonsekvenser[^norskeutslipp-rorledning-endring-2025].
3. **Landstrøm ved ny kai:** Etablering av landstrøm for CO₂-skipene ved Kai 2 reduserer lokale utslipp av $\text{NO}_x$, $\text{CO}_2$ og støy under lossing i Øygarden[^dsb-utvidelse-fase2]. *(Se kapittel 5.2 vedrørende manglende åpne detaljdata for varmevekslingsmedium / eventuelt kjøle- eller oppvarmingsvann på landterminalen.)*

### 4.3 Brønnintegritet, reservoaroppførsel og langsiktig overvåking

- **Brønnintegritet og tilsyn:** Injeksjonsbrønnen `31/5-A-7 AH` og beredskapsbrønnen `31/5-C-1 H` sto innestengt med kontinuerlig overvåking frem til prøveinjeksjon i hovedinjektoren startet i august 2025, etterfulgt av ny oppstart i slutten av oktober 2025[^havtil-bronnintegritet-rapport-2025]. Under Havtils brønnintegritetstilsyn 29.–30. oktober 2025 ble tekniske, operasjonelle og organisatoriske barrierer hos Northern Lights JV og TSP Equinor Oseberg gjennomgått, med påpekning av behov for tydeligere kompetansekrav og stillingsbeskrivelse for *«Drilling & Wells Lead»* som ivaretar operatørens påseplikt overfor TSP[^havtil-bronnintegritet-rapport-2025].
- **Reservoarovervåking og langsiktig migrasjon:** Etter CO₂-lagringsforskriften **§ 5-4** og Miljødirektoratets lagringstillatelse plikter operatøren å overvåke injeksjonsanleggene og hele lagringskomplekset for å sammenligne faktisk og modellert oppførsel til CO₂-skyen (*plume*) og formasjonsvannet, samt iverksette utbedrende tiltak ved avvik (**§ 5-6**)[^lovdata-co2-lagringsforskriften] [^norskeutslipp-lagringstillatelse-2025]. Tilleggsutredningen for fase 2 fra mars 2025 viser at økt injeksjonsvolum (> 5 Mt/år) øker reservoartrykket og den horisontale/vertikale utbredelsen i Aurora-komplekset, men bekrefter at lekkasje til havbunnen gjennom takbergart eller brønner er svært lite sannsynlig[^el001-tilleggsutredning-2025]. Simuleringene indikerer at en mindre andel injisert CO₂ på svært lang sikt vil kunne migrere ut over lisensgrensen for EL001, men først **etter år 2100**, og fortsatt fullt innesluttet i den samme geologiske undergrunnsformasjonen[^el001-tilleggsutredning-2025].

### 4.4 Verifisert driftsstatus, milepæler og kommersiell kundeportefølje

Per desember 2026 er Northern Lights fase 1 i kommersiell drift med fullbooket kapasitet (1,5 Mt/år), mens byggingen av fase 2 pågår for fullt i Øygarden og ved verftene[^norlights-phase2-2026] [^equinor-first-co2]:

1. **Verifiserte oppstartsmilepæler (2024–2026):**
   - **26. september 2024:** Fysisk ferdigstillelse og offisiell åpning av mottaksanlegget i Øygarden[^equinor-northern-lights]; DSB-samtykke til idriftsettelse gitt **13. desember 2024**[^dsb-samtykke-2024].
   - **Mai–juni 2025:** Havtil ga samtykke til bruk i mai 2025; første test- og skipslast med flytende CO₂ fra Heidelberg Materials' sementfabrikk i Brevik ble skipet og losset inn på lagertankene i Øygarden[^havtil-samtykke-2025] [^regjeringen-driftsfase-2025] [^regjeringen-langskip-2025].
   - **August 2025:** De aller første CO₂-volumene ble pumpet fra Øygarden gjennom rørledningen og injisert i Johansen-formasjonen i Aurora-reservoaret via brønn `31/5-A-7 AH`[^norlights-first-co2] [^havtil-bronnintegritet-rapport-2025].
   - **1. oktober 2025:** Energidepartementet utstedte formell ferdigstillelsesbekreftelse som markerte overgangen fra utbyggingsfase til regulær driftsfase under Langskip-tilskuddsavtalen[^regjeringen-driftsfase-2025].
   - **Februar–mars 2026:** Oppstart av tankbilleveranser og første injeksjon av biogen CO₂ fra avløpsrenseanlegget Veas via Inherit (7 000 tonn/år)[^norlights-wastewater-2026].
   - **Sommeren 2026:** Northern Lights og Gassnova publiserte den samlede erfaringsrapporten for etableringsperioden 2021–2025[^ccsnorway-etableringsrapport-2026].

2. **Kommersiell kundeportefølje (fem langsiktige industriavtaler + biogen pilot):**
   - **Heidelberg Materials Sement Norge AS (Brevik, Norge):** Langskip-kunde; leverer CO₂ på skip til Øygarden fra sommeren 2025[^regjeringen-langskip-2025] [^regjeringen-driftsfase-2025].
   - **Hafslund Celsio AS (Klemetsrud i Oslo, Norge):** Langskip-kunde (avfallsforbrenning med karbonfangst)[^regjeringen-expansion-en-2025] [^regjeringen-langskip-2025].
   - **Yara (Nederland)** og **Ørsted (Danmark):** Kommersielle tredjepartsavtaler under fase 1 for grensekryssende skipstransport til Øygarden, med innfasing av volumer fra Danmark og Nederland planlagt fra 2026[^regjeringen-expansion-en-2025] [^norlights-first-co2].
   - **Stockholm Exergi (Stockholm, Sverige):** Kommersiell ankeravtale for fase 2 om transport og permanent lagring av inntil **0,9 millioner tonn biogen CO₂ per år**[^regjeringen-utvidelse-2025] [^norlights-phase2-2026].
   - **Inherit / Veas (Slemmestad, Norge):** Pilotavtale for biogen karbonfjerning levert med tankbil (7 000 tonn/år, i drift fra våren 2026)[^norlights-wastewater-2026].

---

## 5. Kildekonflikter, terminologiavvik og åpne datapunkter for Intermission

I samsvar med OKF v0.3-kravene til kildekritikk er følgende avvik mellom offentlige myndighets- og aktørkilder, samt åpne tekniske datapunkter, trukket frem for menneskelig gjennomgang ved Intermission (`cli:verify`) før utarbeidelse av Stage 2-leveranser.

### 5.1 Identifiserte kildeavvik mellom primær- og aktørkilder

| Tema | Kilde A (Verdi / påstand) | Kilde B (Verdi / påstand) | Faglig vurdering for Intermission |
| :--- | :--- | :--- | :--- |
| **1. Lagringsvolum i trykktanker på Øygarden** | **680 m³ per tank** oppgis av CCS Norway / Gassnova (som for 12 tanker gir 8 160 m³ og for 21 tanker gir 14 280 m³)[^ccsnorway-co2-transport]. | **Ca. 8 750 m³** for 12 eksisterende tanker (~729 m³/tank) og **+6 550 m³** for 9 nye tanker -> totalt **ca. 15 300 m³** oppgis i DSBs høring for fase 2[^dsb-utvidelse-fase2]. | Skyldes trolig forskjell mellom *netto operasjonelt arbeidsvolum* (CCS Norway) og *geometrisk bruttovolum* i søknad om håndtering av farlig stoff (DSB). Begge tall bør beholdes med presisering. |
| **2. Lengde og diameter på undervannsrørledning** | **100 km** oppgis konsekvent av Northern Lights JV, Equinor og Energidepartementet[^norlights-first-co2] [^equinor-first-co2]. | **110 km** og **12 tommer** oppgis på CCS Norways faktaside[^ccsnorway-co2-transport], mens konseptrapport `RE-PM673-00001` oppgir **12 ¼ tommer** og varierer i tidlig prosjektdokumentasjon[^ccsnorway-concept-report]. | 110 km stammer fra tidlig konseptfase før endelig rørtrasé til brønn `31/5-A-7 AH` / `C-1 H` ble fastlagt til ca. 100 km; 12 ¼ tommer er eksakt teknisk dimensjon avrundet til 12 tommer. |
| **3. Reservoardybde under havbunnen** | **2 600 meter** oppgis av Northern Lights JV, Energidepartementet og CCS Norway[^norlights-first-co2] [^regjeringen-langskip-2025] [^ccsnorway-co2-transport]. | **Om lag 2 500 meter** oppgis på Equinors oversiktsside for Øygarden-anleggene[^equinor-oygarden]. | Avrundingsforskjell for dybde til Johansen-formasjonen i Dunlin-gruppen; 2 600 m er standardisert referansedybde i nyere myndighets- og operatørdokumenter. |
| **4. Trykk og temperatur på LCO₂** | **15 barg og −26 °C** (operasjonell tilstand) hos CCS Norway[^ccsnorway-co2-transport]; **13–15 barg** (skip) og **13–18 barg** (landtanker) i konseptrapport[^ccsnorway-concept-report]. | **Maksimum 19 bar(g) og minimum −35 °C** i skipsspesifikasjonen for *Northern Pioneer*[^norlights-pioneer-delivery]. | Ingen reell motsetning, men skillet mellom *nominelt driftstrykk* (13–18 barg / ca. −26 °C) og *mekaniske designgrenser* (19 barg / −35 °C) må formidles presist i Stage 2. |
| **5. Tidfesting av «åpning» og «idriftsettelse»** | TotalEnergies oppgir *«Operational since 2024»*[^totalenergies-nl]; Equinor tidfester offisiell åpning til **26. september 2024**[^equinor-northern-lights]; Shell Norge skriver *«offisielt åpnet våren 2025»*[^shell-norge-nl]. | Første CO₂-injeksjon skjedde i **august 2025**[^norlights-first-co2], og Energidepartementet fastsatte formell overgang til driftsfase til **1. oktober 2025**[^regjeringen-driftsfase-2025]. | Skyldes sammenblanding av mekanisk ferdigstillelse/åpningsseremoni (sept. 2024), første skipsleveranse (mai/juni 2025), første brønninjeksjon (aug. 2025) og kontraktsmessig driftsstart (1. okt. 2025). |
| **6. Selskapsform og matrikkel i myndighetsvedtak** | Brønnøysundregistrene registrerer **NORTHERN LIGHTS JV DA** (org.nr. `926 655 779`)[^brreg-northern-lights-jv], og Kartverket knytter Ljøsøyvegen 97 til **gnr. 241 / bnr. 194**[^kartverket-adresse-ljosoyvegen97]. | DSB omtaler selskapet som *«Northern Lights JV ASA»* i vedtak av 13.12.2024[^dsb-samtykke-2024] og lister **gnr. 241 / bnr. 180, 237, 238, 257** for fase 2[^dsb-utvidelse-fase2]; Energidepartementet skriver ett sted *«Northern Lights JV AS»*[^regjeringen-driftsfase-2025]. | `ASA` og `AS` er rene skrivefeil i pressemeldinger/omtale; juridisk selskapsform er **DA**. Bruksnumrene hos DSB gjelder naboteiger på industriområdet som inngår i fase 2-utbyggingen rundt hovedadressen på `241/194`. |

### 5.2 Åpne og ubekreftede tekniske datapunkter før Stage 2

Følgende tekniske detaljparametere fremgår ikke entydig av de offentlig tilgjengelige primærkildene som er hentet inn i Stage 1, og er derfor **ikke** tallfestet i dette dokumentet:

1. **Oppvarmingsmedium og eventuelle termiske sjøvannsutslipp på landterminalen:** Konseptrapporten og CCS Norway bekrefter at landterminalen har et oppvarmingsanlegg (*heater*) og en fordamper (*evaporator*) for å heve LCO₂-temperaturen før eksport i rørledningen[^ccsnorway-co2-transport] [^ccsnorway-concept-report], men de åpne kildene spesifiserer ikke om varmevekslingen i Øygarden benytter sjøvann (med tilhørende konsesjonsgrenser for vannmengde og $\Delta T$-temperaturdifferanse i utslippstillatelse for landanlegget) eller elektrisk/indirekte oppvarming.
2. **Eksakt elektrisk effektkapasitet (MW og spenningsnivå):** Det er verifisert at fase 2 inkluderer en ny transformatorstasjon (*new electrical substation*) på terminalen og landstrømanlegg ved Kai 2[^norlights-phase2-2026] [^dsb-utvidelse-fase2], men installert ytelse i MVA/MW og nettilknytningsvilkår mot regionalt nettselskap er ikke oppgitt i de åpne kildene.
3. **Detaljert geofysisk overvåkingsprogram (4D-seismikk og havbunnsmålere):** At godkjent overvåkingsplan inngår som vedlegg 1 i Miljødirektoratets tillatelse etter forurensningsloven er verifisert[^norskeutslipp-lagringstillatelse-2025], men selve vedleggsteksten med intervaller for repetert 4D-seismikk, passiv mikroseismisk overvåking og brønnhode-/reservoarsensorer er ikke gjengitt i det åpne vedtaksutdraget på Norske utslipp.



<!-- okf:gap-addendum-start -->
> - **1. Lagringsvolum i trykktanker på Øygarden:** PUD/PAD Del II (Konsekvensutredningen) fastsetter at hver av de 12 vertikale sylindriske ståltankene (høyde **35 m**, innvendig diameter **6,1 m**, veggtykkelse **35 mm**, designtrykk **21,8 barg**, minimum designtemperatur **−46 °C**) har et netto operasjonelt lagringsvolum på **625 m³ + 10 % margin** (dvs. **687,5 m³**, avrundet til **680 m³** hos CCS Norway) slik at 12 tanker rommer en full skipslast på **7 500 m³** netto[^nl-pdo-pio-part2-2019] [^ccsnorway-co2-transport], mens DSBs høringstall på **ca. 8 750 m³** i fase 1 (~729 m³/tank) og **ca. 15 300 m³** (+6 550 m³ for 9 nye tanker) i fase 2 angir tankenes fysiske geometriske bruttovolum ved beregning av farlig stoff[^dsb-utvidelse-fase2].
> - **2. Lengde og diameter på undervannsrørledning:** Autoritative ferdigprosjekterings- og driftskilder fra Gassnova (sluttrapport for avsluttet forprosjekt) og TSP Equinor ved idriftsettelse i august 2025 fastsetter den bygde rørledningslengden fra Øygarden til EL001 Aurora til **100 km** (med rørdimensjon **12 ¼ tommer**, avrundet til **12 tommer**), mens 110 km stammer fra tidlige konseptanslag i 2019 før endelig brønnlokasjon ble låst[^gassnova-forprosjekt-rapport] [^equinor-forste-co2-2025] [^ccsnorway-co2-transport].
> - **3. Reservoardybde under havbunnen:** **2 600 meter under havbunnen** er den autoritative referansedybden for lagringsreservoaret i Johansen- og Cook-formasjonene (173 m samlet sandsteinstykkelse under 75 m takbergart i nedre Drake-formasjon), bekreftet ved Sokkeldirektoratets Faktasider for verifikasjonsbrønn `31/5-7` (boret på ~305 m vanndyp til totalt målt dyp 2 915 m i Statfjordgruppen) samt Energidepartementet og Equinors driftsmelding[^sodir-31-5-7-factpages] [^regjeringen-apning-2024] [^equinor-forste-co2-2025].
> - **4. Trykk og temperatur på LCO₂:** Verdiene har ulike, gyldige tekniske roller: **15 barg og −26 °C** (operasjonelt spenn 13–15 barg på skip og 13–18 barg på landtanker) angir *nominelle driftsbetingelser* for flytende CO₂[^ccsnorway-co2-transport], mens **19 bar(g) og −35 °C** på skipstankene — og **21,8 barg designtrykk og −46 °C minimum designtemperatur** på landtankene i Øygarden iht. PUD/PAD Del II — angir *mekaniske konstruksjons- og designgrenser*[^nl-pdo-pio-part2-2019].
<!-- okf:gap-addendum-end -->

<!-- okf:adjudications-start -->
> **Intermission Adjudications**
> - **[RESOLVED]** 1. Lagringsvolum i trykktanker på Øygarden: `PUD/PAD Del II (Konsekvensutredningen) fastsetter at hver av de 12 vertikale sylindriske ståltankene (høyde 35 m, innvendig diameter 6,1 m, veggtykkelse 35 mm, designtrykk 21,8 barg, minimum designtemperatur −46 °C) har et netto operasjonelt lagringsvolum på 625 m³ + 10 % margin (dvs. 687,5 m³, avrundet til 680 m³ hos CCS Norway) slik at 12 tanker rommer en full skipslast på 7 500 m³ netto, mens DSBs høringstall på ca. 8 750 m³ i fase 1 (~729 m³/tank) og ca. 15 300 m³ (+6 550 m³ for 9 nye tanker) i fase 2 angir tankenes fysiske geometriske bruttovolum ved beregning av farlig stoff.`
> - **[RESOLVED]** 2. Lengde og diameter på undervannsrørledning: `100 km oppgis` — Autoritative ferdigprosjekterings- og driftskilder fra Gassnova (sluttrapport for avsluttet forprosjekt) og TSP Equinor ved idriftsettelse i august 2025 fastsetter den bygde rørledningslengden fra Øygarden til EL001 Aurora til 100 km (med rørdimensjon 12 ¼ tommer, avrundet til 12 tommer), mens 110 km stammer fra tidlige konseptanslag i 2019 før endelig brønnlokasjon ble låst.
> - **[RESOLVED]** 3. Reservoardybde under havbunnen: `2` — 2 600 meter under havbunnen er den autoritative referansedybden for lagringsreservoaret i Johansen- og Cook-formasjonene (173 m samlet sandsteinstykkelse under 75 m takbergart i nedre Drake-formasjon), bekreftet ved Sokkeldirektoratets Faktasider for verifikasjonsbrønn `31/5-7` (boret på ~305 m vanndyp til totalt målt dyp 2 915 m i Statfjordgruppen) samt Energidepartementet og Equinors driftsmelding.
> - **[RESOLVED]** 4. Trykk og temperatur på LCO₂: `Verdiene har ulike, gyldige tekniske roller: 15 barg og −26 °C (operasjonelt spenn 13–15 barg på skip og 13–18 barg på landtanker) angir *nominelle driftsbetingelser* for flytende CO₂, mens 19 bar(g) og −35 °C på skipstankene — og 21,8 barg designtrykk og −46 °C minimum designtemperatur på landtankene i Øygarden iht. PUD/PAD Del II — angir *mekaniske konstruksjons- og designgrenser*.`
> - **[RESOLVED]** 5. Tidfesting av «åpning» og «idriftsettelse»: `26. sept. 2024 åpning; aug. 2025 første injeksjon; 1. okt. 2025 formell driftsfase`
> - **[RESOLVED]** 6. Selskapsform og matrikkel i myndighetsvedtak: `926 655 779`
> - **[CHECK LATER]** Oppvarmingsmedium og eventuelle termiske sjøvannsutslipp på landterminalen
> - **[CHECK LATER]** Eksakt elektrisk effektkapasitet (MW og spenningsnivå)
> - **[CHECK LATER]** Detaljert geofysisk overvåkingsprogram (4D-seismikk og havbunnsmålere)
<!-- okf:adjudications-end -->

[^regjeringen-langskip-2025]: Langskip settes i drift – et globalt gjennombrudd for karbonfangst og -lagring
[^norlights-first-co2]: Northern Lights JV has successfully stored first CO₂ - Northern Lights
[^kartverket-adresse-ljosoyvegen97]: Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
[^norlights-what-we-do]: What we do - Northern Lights
[^sodir-el001-faktasider]: CO2-lagring: EL001 - Faktasider - Sokkeldirektoratet
[^brreg-northern-lights-jv]: Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)
[^brreg-northern-lights-rong]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^totalenergies-nl]: Northern Lights: a CO2 transport and storage project to reduce industrial emissions in Europe | TotalEnergies.com
[^havtil-nl-co2-egenskaper]: Northern Lights – CO2 - Havtil
[^equinor-first-co2]: First CO2 volumes stored at Northern Lights - Equinor
[^havtil-oppstart-rapport-2025]: Rapport etter tilsyn med Northern Lights JV og Equinor som TSP etter oppstart av CO2-anlegget - Havtil
[^havtil-bronnintegritet-rapport-2025]: Tilsynsrapport: Northern Lights – brønnintegritet - Havtil
[^equinor-oygarden]: Øygarden: Kollsnes, Sture og Northern Lights - Equinor
[^norskeutslipp-kaianlegg-2025]: Tillatelse etter forurensningsloven til anleggsarbeider i sjø for å oppnå tilstrekkelig seilingsdyp for nytt kaianlegg - Norske utslipp
[^dsb-utvidelse-fase2]: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS — Naturgassparken / Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata API (dtm1) — Terrenghøyde ved Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dom1]: Kartverket Høydedata API (dom1) — Overflatehøyde ved Ljøsøyvegen 97, Øygarden
[^ccsnorway-co2-transport]: Northern Lights - CO2 transport og lagring - CCS Norway
[^ccsnorway-concept-report]: Northern Lights Project Concept report RE-PM673-00001 - CCS Norway
[^equinor-northern-lights]: Northern Lights - Equinor
[^norlights-phase2-2026]: Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity - Northern Lights
[^gassnova-co2-measurement]: CO2 measurement in Longship - Gassnova
[^norlights-ship-design]: What it takes to ship CO2 - Northern Lights
[^norlights-pioneer-delivery]: Northern Lights' first CO2 transport ship ready for delivery - Northern Lights
[^gassnova-skip-erfaring-2024]: Annual Experience Report 2024 – Lessons learned Northern Lights Joint Venture - Gassnova
[^norlights-wastewater-2026]: Northern Lights has injected first CO₂ from wastewater - Northern Lights
[^lco2-cargo-quality-spec]: Table 1 – Quality Specifications for the Cargo (liquefied CO2)
[^miljodir-rorledning-soknad-2022]: Northern Lights søker om tillatelse til utslipp i forbindelse med klargjøring og oppstart av ny rørledning - miljodirektoratet.no
[^miljodir-esa-opinion-2025]: ESA opinion on Draft Storage Permit - Miljødirektoratet
[^norskeutslipp-lagringstillatelse-2025]: Tillatelse etter forurensningsloven - Norske utslipp
[^el001-tilleggsutredning-2025]: EL001 – Tilleggsutredning for Northern Lights
[^regjeringen-utvidelse-2025]: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
[^regjeringen-pud-mottatt-2025]: Mottok utbyggingsplan for utvidelse av Northern Lights - regjeringen.no
[^regjeringen-driftsfase-2025]: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
[^miljodir-fase2-horing-2026]: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
[^el001-konsekvensutredning-2019]: Konsekvensutredning - EL001 Northern Lights
[^lovdata-co2-lagringsforskriften]: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2
[^ccsnorway-etableringsrapport-2026]: Northern Lights dokumenterer etableringsperioden - Fullskala - CCS Norway
[^miljodir-injeksjonstillatelse-2022]: Vedtak om tillatelse til injeksjon og lagring av CO2 ‒ Northern Lights JV DA - Miljødirektoratet
[^norskeutslipp-rorledning-endring-2025]: Vedtak om endring av tillatelse til klargjøring og oppstart av ny rørledning - Norske utslipp
[^havtil-oppstart-tilsyn-2025]: Northern Lights – oppstart av CO2 anlegg - Havtil
[^havtil-sikkerhetsforskriften-2026]: Sikkerhet og arbeidsmiljø i havindustriene på norsk sokkel - Havtil
[^havtil-samtykke-2025]: Northern Lights – samtykke til bruk - Havtil
[^dsb-samtykke-2024]: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
[^regjeringen-expansion-en-2025]: CO₂ storage capacity for Northern Lights to be expanded - regjeringen.no
[^shell-norge-nl]: Northern Lights | Vår virksomhet - Shell Norge
[^nl-pdo-pio-part2-2019]: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
[^gassnova-forprosjekt-rapport]: Demonstrasjon av fullskala CO2-håndtering - Rapport for avsluttet forprosjekt - Gassnova
[^equinor-forste-co2-2025]: Første CO2 lagret i Northern Lights - Equinor
[^sodir-31-5-7-factpages]: Wellbore: 31/5-7 - Factpages - Norwegian Offshore Directorate (via factpages.sodir.no)
[^regjeringen-apning-2024]: Et historisk gjennombrudd for CO2-håndtering - regjeringen.no
