---
type: Research Concept
title: "Northern Lights CO2-terminalen i Øygarden: Teknisk arkitektur, kapasitet, sikkerhet, regulering og driftsstatus i Langskip"
description: Kunnskapsgrunnlag om teknisk anleggsarkitektur, kapasitetsfaser, myndighetsregulering, sikkerhetsstyring og operativ driftsstatus for Northern Lights CO2-mottaksterminalen i Øygarden og lagringskomplekset Aurora (EL001).
tags: [northern-lights, langskip, ccs, oygarden, co2-lagring, el001]
status: stable
generated: { by: icm-stage1/gemini-4-carbon, at: 2026-12-19T13:03:08Z }
verified:
  - { by: human:Cato-Paus-Skrede, at: 2026-12-19T13:06:55Z }
stale_after: 2027-01-18T13:03:08Z
sources:
  - id: brreg-northern-lights-jv
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: "Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)"
    mime_type: application/json
    retrieved_at: 2026-12-19T13:03:08Z
  - id: brreg-northern-lights-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)"
    mime_type: application/json
    retrieved_at: 2026-12-19T13:03:08Z
  - id: brreg-northern-lights-stavanger
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/926692283
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)"
    mime_type: application/json
    retrieved_at: 2026-12-19T13:03:08Z
  - id: kartverket-adresse-oygarden
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen%2097&kommunenummer=4626&treffPerSide=5
    title: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-19T13:03:08Z
  - id: kartverket-wfs-bygning-oygarden
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.8832,60.5529,4.8902,60.5569,CRS:84&count=25
    title: Kartverket Matrikkelen Bygningspunkt WFS — Industriområde Ljøsøyvegen 97
    mime_type: application/xml
    retrieved_at: 2026-12-19T13:03:08Z
  - id: kartverket-dtm1-oygarden
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DTM1 — Terrenghøyde ved bygningspunkt 300835645
    mime_type: application/json
    retrieved_at: 2026-12-19T13:03:08Z
  - id: kartverket-dom1-oygarden
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.554935&ost=4.886321
    title: Kartverket Høydedata DOM1 — Overflatehøyde ved bygningspunkt 300835645
    mime_type: application/json
    retrieved_at: 2026-12-19T13:03:08Z
  - id: lovdata-co2-lagringsforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf/sf-20141205-1517.xml
    title: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen
    mime_type: application/xml
    retrieved_at: 2026-12-19T13:03:08Z
  - id: regjeringen-fase2-godkjenning-2025
    resource: https://www.regjeringen.no/no/aktuelt/co2-lagringskapasiteten-for-northern-lights-utvides/id3109437/
    title: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-06-17T08:00:22Z
  - id: regjeringen-ferdigstillelse-2025
    resource: https://www.regjeringen.no/no/aktuelt/northern-lights-anleggene-ferdigstilt-og-i-driftsfase/id3131194/
    title: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-10-29T14:34:28Z
  - id: regjeringen-meld-st-33
    resource: https://www.regjeringen.no/en/documents/meld.-st.-33-20192020/id2765361/?ch=9
    title: 8 Development plan for Northern Lights - Meld. St. 33 (2019–2020) - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2020-12-15T12:49:12Z
  - id: havtil-samtykke-bruk-2025
    resource: https://www.havtil.no/tilsyn/samtykker/2025/northern-lights--samtykke-til-bruk/
    title: Northern Lights – samtykke til bruk - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
  - id: havtil-tilsyn-oppstart-2025
    resource: https://www.havtil.no/tilsyn/tilsynsrapporter/2025/northern-lights--oppstart-av-co2-anlegg/
    title: Northern Lights – oppstart av CO2 anlegg - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
  - id: havtil-sikkerhet-havindustrier-2026
    resource: https://www.havtil.no/contentassets/8cc3f6ec708e4bc5b8799fc3fab77a6d/sikkerhet-og-arbeidsmiljo-i-havindustriene-pa-nors-1.pdf
    title: Sikkerhet og arbeidsmiljø i havindustriene på norsk sokkel - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2026-08-12T10:54:30Z
  - id: miljodir-vedtak-injeksjon-lagring
    resource: https://www.miljodirektoratet.no/sharepoint/downloaditem?id=01FM3LD2UW4GCMXZYFCFF3IU5HJTYFCH3Y
    title: Vedtak om tillatelse til injeksjon og lagring av CO2 ‒ Northern Lights JV DA - Miljødirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-04-11T14:36:42Z
  - id: miljodir-esa-opinion-2025
    resource: https://www.miljodirektoratet.no/sharepoint/downloaditem?id=01FM3LD2RZN6EI4BHO75GLZMXZNHOFQQBA
    title: ESA opinion on Draft Storage Permit - Miljødirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-04-11T14:37:25Z
  - id: esa-uttalelse-co2-lagring-2025
    resource: https://www.eftasurv.int/newsroom/updates/esa-issues-opinion-storage-co2-norway:nb
    title: ESA publiserer uttalelse om CO2-lagring i Norge | EFTA Surveillance Authority
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
  - id: miljodir-fase2-undervann-2026
    resource: https://www.miljodirektoratet.no/hoeringer/2026/mars-2026/northern-lights-jv-da-soker-om-installering-og-klargjoring-av-undervannsinfrastruktur-for-okt-co2-lagring-pa-aurorafeltet-i-nordsjoen/
    title: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
  - id: norskeutslipp-aurora
    resource: https://www.norskeutslipp.no/no/Diverse/Virksomhet/?CompanyID=138281
    title: Aurora co2 injeksjon og lagring (Northern lights jv da) - Norske utslipp, Virksomhet
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
  - id: dsb-samtykke-idriftsettelse
    resource: https://www.dsb.no/vedtak/samtykke-til-idriftsettelse-av-mottaksanlegg-for-co2-i-oygarden-kommune/
    title: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-01-30T00:00:00Z
  - id: dsb-samtykke-bygging-fase2-2025
    resource: https://www.dsb.no/vedtak/samtykke-til-bygging-av-utvidelse-av-mottak--og-mellomlagringsanlegg-for-co2-i-oygarden-kommune/
    title: Samtykke til bygging av utvidelse av mottak- og mellomlagringsanlegg for CO2 i Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-11-21T00:00:00Z
  - id: ccsnorway-northern-lights
    resource: https://ccsnorway.com/no/transport-og-lagring-northern-lights/
    title: Northern Lights - CO2 transport og lagring - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2026-10-09T16:03:17Z
  - id: ccsnorway-tidslinje-langskip
    resource: https://ccsnorway.com/no/tidslinje/
    title: Tidslinje - Fullskala - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2024-02-27T07:54:58Z
  - id: ccsnorway-johansen-historie
    resource: https://ccsnorway.com/no/historien-om-johansen-formasjonen/
    title: Historien om Johansen-formasjonen - Langskips CO2-lager - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2026-10-23T20:57:34Z
  - id: ccsnorway-etableringsrapport-2026
    resource: https://ccsnorway.com/no/northern-lights-dokumenterer-etableringsperioden/
    title: Northern Lights dokumenterer etableringsperioden - Fullskala - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2026-08-21T11:22:42Z
  - id: norlights-what-we-do
    resource: https://norlights.com/who-we-are/what-we-do/
    title: What we do - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2026-11-23T13:24:42Z
  - id: norlights-green-light-2025
    resource: https://norlights.com/news/green-light-for-co2-injection-and-storage/
    title: Green light for CO2 injection and storage - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-05-06T07:45:37Z
  - id: norlights-phase2-tanks-2025
    resource: https://norlights.com/news/northern-lights-expansion-of-phase-2-new-storage-tanks-arrived/
    title: "Northern Lights expansion of Phase 2: New storage tanks arrived"
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-07-31T08:02:00Z
  - id: norlights-phase2-status-2026
    resource: https://norlights.com/news/northern-lights-phase-2-expanding-europes-co%E2%82%82-storage-capacity/
    title: "Northern Lights Phase 2: Expanding Europe's CO2 Storage Capacity"
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2026-03-17T09:24:32Z
  - id: equinor-forste-co2-lagret-2025
    resource: https://www.equinor.com/no/nyheter/20250825-forste-co2-lagret-i-northern-lights
    title: Første CO2 lagret i Northern Lights - Equinor
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
  - id: el001-tilleggsutredning-2025
    resource: https://norlights.com/wp-content/uploads/2025/03/EL001-Tilleggsutredning-for-Northern-Lights.pdf
    title: EL001 – Tilleggsutredning for Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-03-19T09:12:07Z
  - id: equinor-eos-well-2020
    resource: https://www.equinor.com/news/archive/20201019-sharing-data-northern-lights
    title: Sharing data from Northern Lights well - equinor.com
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
  - id: equinor-miljorisiko-el001
    resource: https://www.equinor.com/content/dam/statoil/documents/impact-assessment/northern-lights/equinor-miljoerisiko-for-el001-northern-lights-mottak-og-permanent-lagring-av-co2.pdf
    title: Miljørisiko for EL001, Northern Lights, mottak og permanent lagring av CO2 | Equinor
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2023-03-28T14:51:51Z
  - id: tu-nye-lagertanker-2025
    resource: https://www.tu.no/energi/de-nye-co2-lagertankene-er-pa-plass-i-oygarden/909051
    title: De nye CO2-lagertankene er på plass i Øygarden | Tu.no
    mime_type: text/html
    retrieved_at: 2026-12-19T13:03:08Z
    last_modified: 2025-08-04T07:36:58Z
  - id: norlights-annual-report-2024
    resource: https://norlights.com/wp-content/uploads/2025/04/Northern-Lights-4061-GS-Arsrapport-2024.pdf
    title: Annual report 2024 | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2025-04-24T07:26:26Z
  - id: norlights-annual-report-2023
    resource: https://norlights.com/wp-content/uploads/2024/04/Northern-Lights-4061-SF8-Arsrapport-2023.pdf
    title: Annual report 2023 | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2024-04-09T07:39:15Z
  - id: norlights-annual-report-2022
    resource: https://norlights.com/wp-content/uploads/2023/04/Northern-Lights-Annual-Report-2022.pdf
    title: Annual report 2022 | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2023-04-24T10:44:14Z
  - id: norlights-annual-report-2025
    resource: https://norlights.com/wp-content/uploads/2026/04/Northern-Lights-Annual-Report-2025.pdf
    title: Annual report 2025 | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2026-04-14T09:43:22Z
  - id: norlights-pud-impact-2019
    resource: https://norlights.com/wp-content/uploads/2021/03/RE-PM673-00011-02-Impact-Assessment.pdf
    title: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2021-03-04T22:46:59Z
  - id: norlights-carbon-footprint-2023
    resource: https://norlights.com/wp-content/uploads/2023/11/Report-Carbon-footprint-of-the-Northern-Lights-JV-co2-transport-and-storage-value-chain.pdf
    title: Carbon footprint of the Northern Lights JV CO2 transport and storage value chain
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2023-11-30T13:37:01Z
  - id: norlights-pioneer-delivery-2024
    resource: https://norlights.com/news/northern-lights-first-co2-transport-ship-ready-for-delivery/
    title: Northern Lights' first CO2 transport ship ready for delivery
    mime_type: text/html
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2024-11-25T18:32:15Z
  - id: norlights-fleet-expansion-2026
    resource: https://norlights.com/news/northern-lights-expands-the-fleet-with-four-more-co%E2%82%82-ships/
    title: Northern Lights expands the fleet with four more CO2 ships
    mime_type: text/html
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2026-01-29T12:13:19Z
  - id: dsb-utvidelse-oygarden
    resource: https://www.dsb.no/horinger/hoeringer-samtykker/utvidelse-av-co2-mellomlagringsanlegg-pa-ljosoyvegen-oygarden-kommune/
    title: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2025-10-14T00:00:00Z
  - id: norskeutslipp-tillatelse-aurora
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=899256&documentType=T&companyID=138281&aar=0&epslanguage=no
    title: Tillatelse etter forurensningsloven (Aurora) - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2025-12-11T07:44:40Z
  - id: norskeutslipp-tilsyn-okt-2026
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=957955&documentType=K&companyID=138281&aar=2026&epslanguage=en
    title: Rapport etter tilsyn 28. oktober - 29. oktober 2026 - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-19T13:05:56Z
    last_modified: 2026-11-16T08:33:00Z
x-okstudio-adjudications:
  - id: item-1-rorledningens-eksakte-lengde-110
    number: 1
    kind: select-value
    title: Rørledningens eksakte lengde (110 km vs. 100 km)
    summary: Gassnova / CCS Norway oppgir rørledningens lengde til 110 km (12 tommer diameter)[^ccsnorway-northern-lights], mens Equinor i sin pressemelding ved injeksjonsstart i august 2025 oppgir en 100-kilometer lang rørledning[^equinor-forste-co2-lagret-2025]. Forskjellen skyldes trolig avrunding kontra eksakt rørtrasélengde fra landtak i Øygarden til brønnramme i `EL001`, og bør låses til én autoritativ teknisk verdi ved Intermission.
    options:
      - label: 110 km
        value: 110 km
        sourceIds: [ccsnorway-northern-lights, equinor-forste-co2-lagret-2025]
      - label: 100 km
        value: 100 km
    status: resolved
    selected: 110 km
    note: Ferdig installert og sammenkoblet eksportrørledning (12" nominell diameter / 12¾" utvendig diameter) fra landtaket i Øygarden til havbunnsbrønnen i `EL001` er 110 km lang i henhold til Northern Lights' årsrapporter for sveiset og ferdiglagt rørtrasé i 2022–2024 , mens «100 km» stammer fra avrundede lengdeanslag i konsekvensutredningen fra 2019 og populærfaglig oversiktsomtale .
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-19T13:05:57Z
  - id: item-2-skipsantall-i-fase-1-2-skip-i
    number: 2
    kind: select-value
    title: Skipsantall i fase 1 (2 skip i Langskip-tilskuddet vs. 4 skip i samlet flåte)
    summary: Energidepartementets ferdigstillelsesbekreftelse av 1. oktober 2025 omtaler to spesialbygde $\text{CO}_2$-transportskip som del av de ferdigstilte anleggene under statens Langskip-tilskuddsavtale[^regjeringen-ferdigstillelse-2025], mens Gassnova og Northern Lights' statusoppdatering fra mars 2026 oppgir en operativ fase 1-flåte på fire dedikerte $\text{CO}_2$-skip som utvides til åtte skip i fase 2[^ccsnorway-northern-lights] [^norlights-phase2-status-2026]. Dette gjenspeiler skillet mellom de to Langskip-finansierte skipene og to ytterligere kommersielt kontrahert skip for europeiske fase 1-kunder, men bør presiseres konsekvent i nedstrøms formidling.
    options:
      - label: 2 skip i Langskip-tilskuddet
        value: 2 skip i Langskip-tilskuddet
      - label: 4 skip i samlet flåte
        value: 4 skip i samlet flåte
    status: resolved
    selected: "Begge tallene har distinkte, gyldige roller i offisielle primærkilder: 2 skip (*Northern Pioneer* og *Northern Pathfinder*, 7 500 $\\text{m}^3$ hver, satt i drift i 2025) utgjør fartøyene innenfor den statlig støttede Langskip-avtalen, mens 4 skip utgjør den samlede fase 1-flåten av identiske 7 500 $\\text{m}^3$ søsterskip når to ekstra fartøyer kontrahert for de første kommersielle europeiske kundene (*Northern Phoenix* og et fjerde søsterskip med levering i 2026) medregnes ."
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-19T13:05:57Z
  - id: item-3-eksakt-antall
    number: 3
    kind: select-value
    title: Eksakt antall mellomlagringstanker i fase 1 og total tankhøyde (>30 m vs. 36 m; bygningshøyde i Kartverket)
    summary: Primærkildene Northern Lights og Gassnova oppgir at hver tank rommer 680 $\text{m}^3$, er over 30 meter høy, og at det ble levert ni nye tanker til fase 2 sommeren 2025[^norlights-phase2-tanks-2025] [^ccsnorway-northern-lights]. Det konkrete tallet på 12 eksisterende tanker i fase 1 og en eksakt høyde på 36 meter stammer fra sekundær teknisk fagpresse (Teknisk Ukeblad)[^tu-nye-lagertanker-2025] og bør bekreftes mot Equinors/Northern Lights' tekniske anleggsdokumentasjon. Merk også at Kartverkets LiDAR-måling ved bygningspunkt `300835645` (`DOM1 − DTM1` = 9,20 m)[^kartverket-dtm1-oygarden] [^kartverket-dom1-oygarden] gjelder en lavere bygningskropp på adressen, ikke trykktankene.
    options:
      - label: ">30 m"
        value: ">30 m"
      - label: 36 m; bygningshøyde i Kartverket
        value: 36 m; bygningshøyde i Kartverket
    status: resolved
    selected: Offisielle primærdokumenter fra DSB og Northern Lights bekrefter nå eksakt 12 eksisterende lagertanker i fase 1 (med 7 500 $\text{m}^3$ effektiv arbeidskapasitet og 8 750 $\text{m}^3$ totalvolum hos DSB) og 9 nye lagertanker av samme type i fase 2 (21 tanker totalt; ca. 15 300 $\text{m}^3$ totalvolum hos DSB på gnr./bnr. 241/180, 241/237, 241/238 og 241/257, samt ny kai med landstrøm) ; i åpne primærkilder angis tankhøyden kun som over 30 meter, mens Kartverkets bygningshøyde (9,20 m) gjelder et separat administrasjons-/driftsbygg på tomten.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-19T13:05:57Z
  - id: item-4-tidslinje-og-datering-av
    number: 4
    kind: select-value
    title: Tidslinje og datering av Miljødirektoratets lagringstillatelse (2022-indeksering vs. 2024/2025-sluttvedtak) samt fase 2-tillatelse
    summary: Et vedtaksdokument fra Miljødirektoratet med saksreferanse `2022/2406` er søkeindeksert med dato fra desember 2022[^miljodir-vedtak-injeksjon-lagring], mens ESAs offisielle gjennomgang viser at revidert utkast til tillatelse (etter supplerende informasjon i 2023–2024) ble sendt ESA i desember 2024 og vurdert i april 2025 før endelig grønt lys ble bekreftet 6. mai 2025[^miljodir-esa-opinion-2025] [^esa-uttalelse-co2-lagring-2025] [^norlights-green-light-2025]. Videre var søknaden om fase 2-undervannsinfrastruktur (høringsnr. `2025/2685`) på høring med frist 10. april 2026[^miljodir-fase2-undervann-2026]; vedtaksdato for både det endelige 2025-vedtaket og 2026-søknaden bør kontrolleres mot eInnsyn ved Intermission.
    options:
      - label: 2022-indeksering
        value: 2022-indeksering
      - label: 2024/2025-sluttvedtak
        value: 2024/2025-sluttvedtak
    status: resolved
    selected: 2024/2025-sluttvedtak
    note: Saksnummer `2022/2406` gjenspeiler kun saksopprettelsen i 2022 (som ga 2022-metadata på landingssiden, med behandlingsgebyr kr 443 400 etter forurensningsforskriften § 39-4), mens gjeldende tillatelse etter forurensningsloven for Aurorafeltet (anleggsnr. `0000 0319.01`, med krav om femårig revurdering av finansiell sikkerhetsstillelse) på *Norske utslipp* er datert april 2025 (oppdatert desember 2025); for fase 2 ga Statsforvalteren 6. oktober 2025 (sak `2020/8821`) tillatelse til sjøarbeider og undervannssprengning våren 2026 for ny kai ved Ljøsøyna, mens sluttvedtak på søknaden om ny undervannsinfrastruktur på Aurorafeltet (sak…
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-19T13:05:57Z
  - id: item-5-apne-operasjonelle-detaljer-ikke
    number: 5
    kind: open-gap
    title: Åpne operasjonelle detaljer ikke fullt ut verifisert i åpne primærkilder
    summary: Detaljerte fartøyspesifikasjoner for hele flåten på fire/åtte skip (eksakt lastekapasitet i $\text{m}^3$ per skip, fremdriftsteknologi og skipsoperatør) samt den interne arbeidsdelingen mellom kontrollrom på Øygarden/Sture og Oseberg feltsenter. Lukkingsstatus etter fristen 23. januar 2026 for Havindustritilsynets tre forbedringspunkter fra november 2025[^havtil-tilsyn-oppstart-2025], og eventuelle funn i Miljødirektoratets kontrollrapport fra 2026[^norskeutslipp-aurora]. Hvorvidt landanlegget i Øygarden i fase 1 eller etter utvidelsen i fase 2 også omfattes av særskilte plikter etter *storulykkeforskriften* utover samtykkene etter *forskrift om håndtering av farlig stoff § 17*[^dsb-samtykke-idriftsettelse] [^dsb-samtykke-bygging-fase2-2025].
    options: []
    status: resolved
    selected: "Offentlige primærkilder avklarer fire hovedpunkter: (1) Skipsflåte: De fire fase 1-søsterskipene fra DSIC har lastekapasitet 7 500 $\\text{m}^3$, lengde 130 m, bredde 21 m, lastebetingelser maks. 19 bar(g) / min. −35 °C, DNV-klasse under NOR-flagg, LNG-hovedfremdrift med rotorseil og luftsmøring, der de tre første (*Northern Pioneer*, *Northern Pathfinder*, *Northern Phoenix*) opereres av «K» LINE LNG Shipping (UK) Ltd. og det fjerde eies/opereres av Bernhard Schulte , mens de fire nye fase 2-skipene (levering 2. halvår 2028 – 1. halvår 2029 fra DSOC og HD Hyundai Heavy Industries) eies/opereres av «K» LINE / MISC Berhad (2 skip) og Mitsui…"
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-19T13:05:57Z
---

# Northern Lights CO2-terminalen i Øygarden: Teknisk arkitektur, kapasitet, sikkerhet, regulering og driftsstatus i Langskip

## 1. Prosjektkontekst, eierskap og selskapsstruktur i Langskip

**Northern Lights** utgjør transport-, mottaks- og lagringsleddet i det norske demonstrasjonsprosjektet for fullskala karbonfangst og -lagring (**Langskip**), og er verdens første åpne, grensekryssende tredjepartsinfrastruktur som tilbyr maritim transport og permanent geologisk lagring av $\text{CO}_2$ som en kommersiell tjeneste[^regjeringen-fase2-godkjenning-2025] [^norlights-what-we-do] [^equinor-forste-co2-lagret-2025]. Mens de tidligere norske $\text{CO}_2$-lagrene på Sleipner Vest (i Utsira-formasjonen siden 1996) og Snøhvit ble utviklet som integrerte deler av petroleumsproduksjon, er Northern Lights og lagringskomplekset **Aurora** i utnyttelsestillatelse **EL001** det tredje norske $\text{CO}_2$-lageret på kontinentalsokkelen og det første som er bygget ut utelukkende for lagring av $\text{CO}_2$ fra eksterne industrielle utslippskilder[^ccsnorway-johansen-historie].

### Foretaksstruktur og operatøransvar

I henhold til offentlige registerdata i [Northern Lights JV DA og CO2-terminalen i Øygarden — Foretaks- og stedsdata](/references/northern-lights-entity-site.md) er virksomheten organisert gjennom følgende enheter:

- **Hovedenhet og operatør:** **NORTHERN LIGHTS JV DA** (organisasjonsnummer **926 655 779**) er et ansvarlig selskap med delt ansvar (DA), stiftet 5. februar 2021 og registrert i Enhetsregisteret og Foretaksregisteret 23. februar 2021[^brreg-northern-lights-jv]. Selskapet har forretningsadresse i Byfjordparken 15, 4007 Stavanger (kommunenr. 1103), er registrert under næringskode **38.320** (*Drift av deponi og permanent lagring av avfall*) med 30 registrerte ansatte per 15. desember 2026, og har som vedtektsfestet formål å eie og drive anlegg for transport og lagring av $\text{CO}_2$ med tilhørende aktiviteter[^brreg-northern-lights-jv] [^brreg-northern-lights-stavanger].
- **Eierstruktur og teknisk tjenesteleverandør (TSP):** Selskapet eies med like andeler (1/3 hver) av **Equinor**, **Shell** og **TotalEnergies**[^equinor-forste-co2-lagret-2025] [^miljodir-vedtak-injeksjon-lagring]. Mens Northern Lights JV DA er formell operatør og rettighetshaver for utnyttelsestillatelse **EL001**[^havtil-samtykke-bruk-2025], fungerer **Equinor** som teknisk tjenesteleverandør (*Technical Service Provider*, TSP) med utførende ansvar for prosjektering, utbygging og operativ drift av både mottaksanlegget i Øygarden og undervannsanleggene til havs[^equinor-forste-co2-lagret-2025] [^havtil-tilsyn-oppstart-2025].
- **Driftsavdeling i Øygarden:** Den lokale driftsenheten på terminalområdet er registrert som underenhet **NORTHERN LIGHTS JV DA AVD RONG** (organisasjonsnummer **935 493 161**) med oppstartsdato **1. april 2025** og beliggenhetsadresse **Ljøsøyvegen 97, 5337 Rong** i Øygarden kommune[^brreg-northern-lights-rong]. I tillegg er administrasjonsenheten i Stavanger registrert som underenhet **NORTHERN LIGHTS JV DA AVD STAVANGER** (organisasjonsnummer **926 692 283**)[^brreg-northern-lights-stavanger].

### Finansieringsmodell og kommersiell kundeportefølje

Utbyggingen av Northern Lights er strukturert i to hovedfaser med ulik finansieringsmodell:

1. **Fase 1 (Langskip-rammen, 1,5 Mt $\text{CO}_2$/år):** Den norske staten dekker om lag 80 prosent av investeringskostnadene i fase 1 og yter driftstilskudd i inntil ti år fra overgangen til driftsfase i henhold til tilskuddsavtalen med Energidepartementet[^equinor-forste-co2-lagret-2025] [^regjeringen-ferdigstillelse-2025]. Statens oppfølging under tilskuddsavtalene ivaretas av statsforetaket **Gassnova**, som høsten 2025 fikk utvidede fullmakter som statens hovedkontaktpunkt overfor Northern Lights, Heidelberg Materials Sement Norge AS og Hafslund Celsio AS[^regjeringen-ferdigstillelse-2025]. Kapasiteten på 1,5 millioner tonn per år er fullbooket gjennom de norske Langskip-fangstprosjektene ved **Heidelberg Materials'** sementfabrikk i Brevik og **Hafslund Celsios** avfallsforbrenningsanlegg på Klemetsrud i Oslo, samt grensekryssende kommersielle avtaler med **Yara** og **Ørsted**[^equinor-forste-co2-lagret-2025] [^regjeringen-fase2-godkjenning-2025].
2. **Fase 2 (Kommersiell skalering, minst 5,0 Mt $\text{CO}_2$/år):** Endelig investeringsbeslutning (*FID*) ble tatt på forretningsmessig grunnlag i mars 2025 med en samlet investeringsramme på **7,5 milliarder kroner**[^regjeringen-fase2-godkjenning-2025] [^equinor-forste-co2-lagret-2025]. Prosjektet mottar et tilskudd på **131 millioner euro** fra EUs finansieringsordning *Connecting Europe Facility for Energy* (**CEF Energy**), mens restfinansieringen dekkes kommersielt av eierselskapene uten statsstøtte fra Norge[^norlights-phase2-tanks-2025] [^regjeringen-fase2-godkjenning-2025]. Utvidelsen ble utløst blant annet av en langsiktig avtale med **Stockholm Exergi** om lagring av inntil **0,9 millioner tonn** biogen $\text{CO}_2$ årlig fra Stockholmsregionen[^regjeringen-fase2-godkjenning-2025]. Samlet har fem industrielle utslippsaktører i Norge, Sverige, Nederland og Danmark sikret langsiktige lagringsavtaler per mars 2026[^norlights-phase2-status-2026].

---

## 2. Fysisk lokalisering, matrikkel- og terrengdata i Øygarden

Mottaksterminalen er etablert i industriområdet **Energiparken / Naturgassparken** nord i Øygarden kommune på vestkysten av Vestland fylke[^norlights-what-we-do] [^miljodir-vedtak-injeksjon-lagring]. Autoritative geodata fra Kartverket i [Northern Lights JV DA og CO2-terminalen i Øygarden — Foretaks- og stedsdata](/references/northern-lights-entity-site.md) fastsetter følgende steds- og terrengparametere:

- **Offisiell vegadresse og matrikkel:** **Ljøsøyvegen 97, 5337 Rong**, Øygarden kommune (kommunenummer **4626**), **gårdsnummer 241 / bruksnummer 194**[^kartverket-adresse-oygarden].
- **Geografiske koordinater (EPSG:4258):** `60.554948° N, 4.886203° Ø` for selve vegadressen[^kartverket-adresse-oygarden].
- **Bygnings- og høydedata (Matrikkelen WFS og LiDAR 1 m):** Innenfor søkeutsnittet på industritomten er det registrert åtte bygningspunkter[^kartverket-wfs-bygning-oygarden]. Nærmeste registrerte bygning har bygningsnummer **300835645** (bygningstype **319**, status **FA** – ferdigattest, næringsgruppe **C**, ingen kulturminnestatus, koordinater `60.554935° N, 4.886321° Ø`)[^kartverket-wfs-bygning-oygarden]. Terrenghøyden (**DTM1**) i dette punktet ligger lavt nær sjøen på **2,20 moh.**[^kartverket-dtm1-oygarden], med en målt overflatehøyde (**DOM1**) på **11,40 moh.**[^kartverket-dom1-oygarden], tilsvarende en bygningshøyde på om lag **9,20 meter** over planert terreng[^kartverket-dtm1-oygarden] [^kartverket-dom1-oygarden]. Selve de vertikale $\text{CO}_2$-mellomlagringstankene på prosessområdet rager til sammenligning over 30 meter over bakken[^norlights-phase2-tanks-2025] [^ccsnorway-northern-lights].

---

## 3. Teknisk verdikjede og anleggsarkitektur

Northern Lights-verdikjeden knytter europeiske fangstanlegg sammen med dyptliggende geologiske formasjoner i Nordsjøen gjennom spesialbygde tankskip, et kystbasert mottaks- og prosessanlegg i Øygarden, en direkte eksportrørledning og havbunnsbaserte injeksjonsbrønner fjernstyrt via eksisterende sokkelinfrastruktur[^ccsnorway-northern-lights] [^havtil-samtykke-bruk-2025]. Mye av utformingen og driftsteknologien på land og under transport bygger på velprøvde løsninger fra håndtering av flytende petroleumsgass (LPG)[^ccsnorway-northern-lights].

```mermaid
flowchart LR
  fangst["Industrielle fangstanlegg i Norge og Europa (flytendegjøring av CO2)"] --> skip["Spesialbygde CO2-skip (15 barg, -26 °C; 4 skip i fase 1, 8 skip i fase 2)"]
  skip --> kai["Importkaier i Øygarden (Fase 1-kai + Jetty 2 under bygging)"]
  kai --> tanker["Mellomlagring på land (vertikale trykktanker à 680 m3)"]
  tanker --> prosess["Pumpe-, kondisjonerings- og oppvarmingsanlegg"]
  prosess --> ror["Undersjøisk rørledning (12 tommer, 100–110 km vestover)"]
  ror --> bronner["Havbunnsbrønner i EL001 (31/5-A-7 AH hovedinjektor, 31/5-C-1 H beredskap)"]
  oseberg["Oseberg-feltet (modifikasjoner og kontrollkabler)"] -. "Fjernstyring og sikkerhetsfunksjoner" .-> bronner
  bronner --> aurora["Aurora-komplekset 2 600–2 700 m under havbunnen (Johansen/Cook, forseglet av Drake)"]
```

### 3.1 Maritim CO2-transport og kaiinfrastruktur

Etter fangst hos industrikundene kondenseres $\text{CO}_2$ og transporteres i flytende fase ved middels trykk og lav temperatur — oppgitt av Gassnova til **15 barg og −26 °C**[^ccsnorway-northern-lights]. For de norske fangstprosjektene på Østlandet utgjør den maritime transportdistansen til Øygarden om lag **700 km**[^ccsnorway-northern-lights].

- **Skipsflåte:** I den statlig delfinansierte delen av fase 1 inngår **to** spesialbygde $\text{CO}_2$-transportskip (herunder *Northern Pioneer*, som har operert mot terminalen i Øygarden)[^regjeringen-ferdigstillelse-2025] [^ccsnorway-northern-lights] [^ccsnorway-etableringsrapport-2026]. Inkludert fartøyer dedikert til øvrige kommersielle fase 1-volumer teller flåten **fire** spesialbygde $\text{CO}_2$-skip[^ccsnorway-northern-lights] [^norlights-phase2-status-2026]. Som del av fase 2-utbyggingen utvides flåten fra **fire til åtte** dedikerte fartøyer, der de fire neste generasjons skipene skal leveres mellom **2028 og 2029**[^norlights-phase2-status-2026].
- **Kaianlegg (Jetty 1 og Jetty 2):** Mottaksterminalen ble allerede i fase 1 prosjektert med areal- og grensesnittreserver for en ekstra kai slik at to tankskip kan betjenes samtidig[^ccsnorway-northern-lights]. I august 2025 startet anleggsarbeidene på land for fase 2, der bygging av ny importkai (**Jetty 2**) for større og hyppigere skipninger utgjør en av hovedaktivitetene i 2026[^norlights-phase2-status-2026].

### 3.2 Mottaksterminal, mellomlagring og prosessanlegg på land

På landanlegget i Øygarden losses flytende $\text{CO}_2$ fra skipene via lossearmer til isolerte vertikale trykktanker for midlertidig bufferlagring før kontinuerlig utpumping i rørledningen[^ccsnorway-northern-lights] [^miljodir-vedtak-injeksjon-lagring]:

- **Mellomlagringstanker:** Hver vertikal trykktank har en lagringskapasitet på **680 kubikkmeter** ($\text{m}^3$) og en høyde på **over 30 meter**[^ccsnorway-northern-lights] [^norlights-phase2-tanks-2025] (spesifisert til 36 meter i fagpressen, der fase 1 rapporteres å omfatte **12 tanker**[^tu-nye-lagertanker-2025]). Sommeren 2025 ankom **ni nye $\text{CO}_2$-lagringstanker** med identisk design og kapasitet (680 $\text{m}^3$ per tank), fabrikert i Spania av IDESA og fraktet sjøveien til Øygarden for fase 2[^equinor-forste-co2-lagret-2025] [^norlights-phase2-tanks-2025].
- **Prosess-, pumpe- og kraftsystemer:** Fra mellomlagringstankene trykksettes og tempereres (oppvarmes) $\text{CO}_2$-strømmen gjennom terminalens pumpe- og kondisjoneringssystemer før eksport offshore[^ccsnorway-northern-lights]. Fase 2-utbyggingen på land omfatter økt pumpekapasitet, fundamentering for tilleggstanker og etablering av en ny transformatorstasjon (*substation*)[^regjeringen-fase2-godkjenning-2025] [^norlights-phase2-status-2026].

### 3.3 Undersjøisk rørledning, brønnsystem og reservoargeologi (Aurora / EL001)

Fra mottaksanlegget i Øygarden føres $\text{CO}_2$ direkte ut på kontinentalsokkelen uten bruk av en egen offshore-plattform[^ccsnorway-northern-lights]:

- **Eksportrørledning:** Rørledningen har en diameter på **12 tommer** og en lengde oppgitt til **110 km** hos Gassnova (omtalt som ca. 100 km hos Equinor)[^ccsnorway-northern-lights] [^equinor-forste-co2-lagret-2025]. Selve rørledningen ble allerede fra starten dimensjonert med en transportkapasitet på om lag **5 millioner tonn $\text{CO}_2$ per år**, slik at kapasitetsøkningen i fase 2 utnytter det eksisterende hovedrøret kombinert med utvidet undervanns rør- og brønninfrastruktur[^ccsnorway-northern-lights] [^norlights-phase2-status-2026] [^el001-tilleggsutredning-2025].
- **Brønner og fjernstyring via Oseberg:** Utnyttelsestillatelse **EL001** ble tildelt 11. januar 2019 og omfatter blokkene **31/4, 31/5, 31/7, 31/8 og 31/9** i den nordlige delen av Nordsjøen, sør for Trollfeltet[^miljodir-esa-opinion-2025] [^equinor-miljorisiko-el001]. Verifikasjonsbrønnen **31/5-7 (*Eos*)** ble boret og testet fra 2. desember 2019 til 7. mars 2020 for å bekrefte reservoaregenskaper og takbergartsintegritet[^equinor-eos-well-2020]. I fase 1 benyttes to brønner som omfattes av Havindustritilsynets brukssamtykke[^havtil-samtykke-bruk-2025] [^miljodir-esa-opinion-2025]:
  - **31/5-A-7 AH** (`60°34'35,13'' N, 3°26'36,12'' Ø`) — primær injeksjonsbrønn (hovedinjektor)[^havtil-samtykke-bruk-2025] [^miljodir-esa-opinion-2025].
  - **31/5-C-1 H** (`60°30'48,51'' N, 3°28'12,11'' Ø`) — beredskapsbrønn (*emergency response well*)[^havtil-samtykke-bruk-2025] [^miljodir-esa-opinion-2025].
  I fase 2 økes antall offshore injeksjonsbrønner fra **to til fire**[^regjeringen-fase2-godkjenning-2025] [^norlights-phase2-status-2026]. Havbunnsinnretningene og injeksjonssystemet styres og overvåkes gjennom kontrollkabler og tilhørende modifikasjoner knyttet opp mot **Oseberg-feltet**[^havtil-samtykke-bruk-2025] [^ccsnorway-northern-lights].
- **Stratigrafi og geologisk forsegling i Aurora:** Injeksjon og permanent lagring skjer **2 600–2 700 meter** under havbunnen i lagringskomplekset **Aurora**, som omfatter geologiske enheter i **Dunlin- og Statfjordgruppene**[^esa-uttalelse-co2-lagring-2025] [^miljodir-esa-opinion-2025]. $\text{CO}_2$ injiseres i **Johansen-formasjonen** og lagres i sandsteinslagene i både **Johansen- og Cook-formasjonene**, som begge har svært gode reservoaregenskaper (porøsitet og permeabilitet) og er atskilt av et finkornet, heterolitisk intervall omtalt som *«Burton Formasjon-ekvivalent»*[^regjeringen-meld-st-33] [^el001-tilleggsutredning-2025]. Primær takbergart utgjøres av tette leirsteiner og skifer i **Drake-formasjonen** (der *Drake 1* deles inn i nedre Drake 1, intra-Drake og øvre Drake 1, og der *Eos*-brønnen påviste et 75 meter tykt forseglende skiferlag med tilstrekkelig integritet)[^equinor-eos-well-2020] [^el001-tilleggsutredning-2025] [^regjeringen-meld-st-33]. Over Dunlin-gruppen ligger Brent- og Vikinggruppene samt en om lag **2 km tykk overliggende sedimentpakke**[^equinor-miljorisiko-el001].

---

## 4. Kapasitetsfaser og operativ driftsstatus (2019–2028)

Tabellen under sammenstiller verifiserte tekniske, operasjonelle og finansielle nøkkelparametere for Fase 1 og Fase 2 av Northern Lights.

| Parameter | Fase 1 (Langskip-utbygging) | Fase 2 (Kommersiell utvidelse) |
| :--- | :--- | :--- |
| **Årlig injeksjonskapasitet** | **1,5 Mt $\text{CO}_2$/år** (37,5 Mt over 25 år)[^miljodir-vedtak-injeksjon-lagring] [^norlights-green-light-2025] | **Minst 5,0 Mt $\text{CO}_2$/år**[^regjeringen-fase2-godkjenning-2025] [^norlights-phase2-status-2026] |
| **Driftsstatus (desember 2026)** | **I ordinær drift** (første injeksjon august 2025; formell driftsfase fra 1. oktober 2025)[^equinor-forste-co2-lagret-2025] [^regjeringen-ferdigstillelse-2025] | **Under bygging** (anleggsstart i Øygarden august 2025; planlagt driftsstart **2028**)[^norlights-phase2-status-2026] |
| **Mellomlagringstanker på land** | Trykktanker à **680 $\text{m}^3$**, >30 m høye (rapportert 12 stk. i fagpresse)[^ccsnorway-northern-lights] [^tu-nye-lagertanker-2025] | **+9 nye trykktanker** à **680 $\text{m}^3$** levert Øygarden juli 2025 + økt pumpe-/kraftkapasitet[^norlights-phase2-tanks-2025] [^norlights-phase2-status-2026] |
| **Kaiinfrastruktur i Øygarden** | 1 importkai i drift[^ccsnorway-northern-lights] | Ny importkai (**Jetty 2**) under bygging for større og hyppigere anløp[^regjeringen-fase2-godkjenning-2025] [^norlights-phase2-status-2026] |
| **Dedikerte $\text{CO}_2$-skip** | **4 skip** totalt (hvorav **2 skip** inngår i den norske Langskip-tilskuddsavtalen)[^ccsnorway-northern-lights] [^regjeringen-ferdigstillelse-2025] | Utvides fra **4 til 8 skip** (levering av 4 nye skip i 2028–2029)[^norlights-phase2-status-2026] |
| **Offshore brønner (EL001)** | **2 brønner** (`31/5-A-7 AH` hovedinjektor og `31/5-C-1 H` beredskapsbrønn)[^havtil-samtykke-bruk-2025] [^regjeringen-fase2-godkjenning-2025] | Økes fra **2 til 4 injeksjonsbrønner** med utvidet undervannsinfrastruktur[^regjeringen-fase2-godkjenning-2025] [^miljodir-fase2-undervann-2026] |
| **Eksportrørledning** | 12-tommers rørledning (100–110 km), forhåndsdimensjonert for ~5 Mt/år[^ccsnorway-northern-lights] [^equinor-forste-co2-lagret-2025] | Viderefører eksisterende 12-tommers hovedrørledning med utvidet havbunnsrørsystem[^ccsnorway-northern-lights] [^norlights-phase2-status-2026] |
| **Finansieringsstruktur** | Ca. **80 % norsk statsstøtte** til investering + driftstilskudd i inntil 10 år[^equinor-forste-co2-lagret-2025] [^regjeringen-ferdigstillelse-2025] | **7,5 mrd. kr** kommersiell investering inkl. **131 mill. euro** i EU CEF-støtte (0 kr norsk statsstøtte)[^regjeringen-fase2-godkjenning-2025] [^norlights-phase2-tanks-2025] |

### Verifiserte prosjekt- og driftsmilepæler

- **11. januar 2019:** Utnyttelsestillatelse **EL001** tildeles på norsk kontinentalsokkel[^miljodir-esa-opinion-2025] [^norlights-what-we-do].
- **Desember 2019 – mars 2020:** Verifikasjonsbrønnen **31/5-7 (*Eos*)** bores og bekrefter reservoar- og forseglingskvaliteten i Dunlin-gruppen[^equinor-eos-well-2020] [^norlights-what-we-do].
- **2020–2021:** Plan for utbygging, anlegg og drift (PUD/PAD) leveres 30. april 2020 og godkjennes av departementet i 2021; Northern Lights JV DA stiftes i februar 2021, og DSB gir byggesamtykke for landanlegget 15. april 2021[^regjeringen-meld-st-33] [^el001-tilleggsutredning-2025] [^brreg-northern-lights-jv] [^dsb-samtykke-idriftsettelse].
- **Mars 2025:** Eierne treffer endelig investeringsbeslutning (*FID*) på 7,5 milliarder kroner for fase 2[^equinor-forste-co2-lagret-2025] [^regjeringen-fase2-godkjenning-2025].
- **1. april 2025:** Underenheten **NORTHERN LIGHTS JV DA AVD RONG** registreres med oppstart på Ljøsøyvegen 97 i Øygarden, og utbyggingsplan for fase 2 overleveres Energidepartementet[^brreg-northern-lights-rong] [^regjeringen-fase2-godkjenning-2025].
- **April – mai 2025:** ESA avgir sin uttalelse om utkastet til lagringstillatelse etter CCS-direktivet (april 2025)[^esa-uttalelse-co2-lagring-2025], samtlige departements- og direktoratstillatelser for injeksjonsstart bekreftes 6. mai 2025[^norlights-green-light-2025], Havindustritilsynet meddeler formelt samtykke til bruk 12. mai 2025[^havtil-samtykke-bruk-2025], og den første testlasten med $\text{CO}_2$ sendes fra Heidelberg Materials i Brevik til Øygarden i mai 2025[^regjeringen-ferdigstillelse-2025].
- **17. juni 2025:** Langskip settes offisielt i drift, og Energidepartementet godkjenner samtidig utbyggingsplanen for Northern Lights fase 2[^ccsnorway-tidslinje-langskip] [^regjeringen-fase2-godkjenning-2025].
- **Juli – august 2025:** Ni nye lagringstanker til fase 2 ankommer Øygarden med skip i slutten av juli 2025[^norlights-phase2-tanks-2025], anleggsarbeidene på land for fase 2 starter i august 2025[^norlights-phase2-status-2026], og **25. august 2025** kunngjøres det at de første $\text{CO}_2$-volumene er injisert og permanent lagret i Aurora-reservoaret[^ccsnorway-tidslinje-langskip] [^equinor-forste-co2-lagret-2025].
- **1. oktober 2025:** Energidepartementet utsteder formell **ferdigstillelsesbekreftelse** etter tilskuddsavtalen, som markerer overgangen fra etableringsfasen til den tiårige driftsfasen (innledet av en seks måneders innkjøringsperiode)[^regjeringen-ferdigstillelse-2025].
- **19. november 2025:** DSB gir byggesamtykke for utvidelsen av mottaks- og mellomlagringsanlegget i Øygarden (fase 2)[^dsb-samtykke-bygging-fase2-2025].
- **Mars – august 2026:** Fase 2 følger tidsplanen mot oppstart i 2028 med pågående kai- og fundamentarbeider i Øygarden[^norlights-phase2-status-2026], Miljødirektoratet sender søknad om installering og klargjøring av ny undervannsinfrastruktur på Aurorafeltet på offentlig høring (frist 10. april 2026)[^miljodir-fase2-undervann-2026], og i august 2026 publiseres Northern Lights' samlede erfaringsrapport fra etableringsperioden 2021–2025 via Gassnova[^ccsnorway-etableringsrapport-2026].

---

## 5. Regulatorisk rammeverk, myndighetsdeling og lovpålagte plikter

Virksomheten ved CO2-terminalen i Øygarden og lagringskomplekset Aurora reguleres av et sammensatt norsk og EØS-rettslig rammeverk der ressursforvaltning, forurensningskontroll og teknisk/operasjonell sikkerhet er fordelt på flere fagmyndigheter[^lovdata-co2-lagringsforskriften] [^norlights-green-light-2025].

```mermaid
flowchart TD
  subgraph SokkelRessurs["Ressurs- og utbyggingsforvaltning"]
    ED["Energidepartementet / Kongen i Statsråd"]
    SODIR["Sokkeldirektoratet (kopi-, gebyr- og fagmyndighet)"]
    ED -- "CO2-lagringsforskriften (§ 1-8, § 4-1, § 4-5): EL001, operatør og PUD/PAD" --> NL["Northern Lights JV DA (Operatør) & Equinor ASA (TSP)"]
    SODIR -. "Kopi av søknader, trasémelding (§ 1-11) og undergrunnsdata" .-> NL
  end

  subgraph YtreMiljo["Ytre miljø, lagringstillatelse og EØS-tilsyn"]
    KLD["Klima- og miljødepartementet"]
    MDIR["Miljødirektoratet"]
    ESA["EØS-tilsynet ESA (CCS-direktivet)"]
    KLD --> MDIR
    ESA -. "Ikke-bindende uttalelse om utkast til tillatelse (4 mnd. frist)" .-> MDIR
    MDIR -- "Forurensningsloven § 11 / forurensningsforskriften kap. 35 & kvoteplikt" --> NL
  end

  subgraph SikkerhetHMS["HMS, prosessikkerhet og farlig stoff"]
    HAVTIL["Havindustritilsynet (Havtil)"]
    DSB["Direktoratet for samfunnssikkerhet og beredskap (DSB)"]
    HAVTIL -- "CO2-sikkerhetsforskriften: brukssamtykke og HMS-/barrieretilsyn" --> NL
    DSB -- "Forskrift om håndtering av farlig stoff § 17: bygge- og driftssamtykke land" --> NL
  end

  subgraph StatligTilskudd["Langskip tilskuddsforvaltning"]
    GASSNOVA["Gassnova SF"]
    GASSNOVA -- "Hovedkontaktpunkt og oppfølging av tilskuddsavtale (fase 1)" --> NL
  end
```

### 5.1 Ressurs- og sokkelforvaltning (`CO2-lagringsforskriften`)

De primære konsesjons- og utbyggingspliktene følger av [Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen](/references/co2-lagringsforskriften.md) (`sf-20141205-1517.xml`)[^lovdata-co2-lagringsforskriften]:

- **Statlig eiendomsrett og konsesjonsplikt (§§ 1-2, 1-4 og 1-5):** Den norske stat har eiendomsrett og eksklusiv forvaltningsrett til undersjøiske reservoarer på kontinentalsokkelen for lagring av $\text{CO}_2$ (`§ 1-2`), og ingen andre enn staten kan drive utnyttelse eller rørtransport uten nødvendige tillatelser, godkjennelser og samtykker (`§ 1-4`), samtidig som annen norsk lovgivning gjelder supplerende (`§ 1-5`)[^lovdata-co2-lagringsforskriften].
- **Definisjon av $\text{CO}_2$-strøm og karakterisering (§§ 1-6 og 1-10):** Forskriften definerer *$\text{CO}_2$-strømmer* som massestrømmen av $\text{CO}_2$ og eventuelle tilfeldig medfølgende stoffer fra fangstprosesser (`§ 1-6`), og krever at reservoarets egnethet fastsettes gjennom en formell karakterisering og vurdering av lagringslokaliteten og omkringliggende område etter kriteriene i forskriftens vedlegg 1 (`§ 1-10`)[^lovdata-co2-lagringsforskriften].
- **Operatøransvar (§ 1-8):** Departementet skal utpeke eller godkjenne én operatør, og det kan **kun være én operatør for hver lagringslokalitet**[^lovdata-co2-lagringsforskriften].
- **Varslingsplikt ved grunn- og traséundersøkelser (§ 1-11):** Rettighetshaver plikter senest **fem uker** før trasé- og grunnundersøkelser påbegynnes å sende lovpålagte opplysninger til Sokkeldirektoratet, Fiskeridirektoratet, Havforskningsinstituttet og Forsvarsdepartementet[^lovdata-co2-lagringsforskriften].
- **Utnyttelsestillatelse og utbyggingsplan (§§ 4-1 til 4-5):** Kongen i Statsråd tildeler utnyttelsestillatelse avgrenset med lengde-/breddegrader og stratigrafiske geologiske enheter (`§ 4-1`, som i **EL001**)[^lovdata-co2-lagringsforskriften] [^miljodir-esa-opinion-2025]. Søknad sendes departementet med kopi til Sokkeldirektoratet og Havindustritilsynet mot et behandlingsgebyr på kr 109 000 (`§§ 4-2, 4-3`)[^lovdata-co2-lagringsforskriften]. Før utbygging skal rettighetshaver forelegge en **plan for utbygging og drift (PUD)** med konsekvensutredning for godkjennelse; en samlet plan som også omfatter sikkerhet og arbeidsmiljø skal sendes Energidepartementet og Klima- og miljødepartementet med kopi til Sokkeldirektoratet, Havindustritilsynet og Miljødirektoratet (`§ 4-5`)[^lovdata-co2-lagringsforskriften]. Per juni 2025 var Northern Lights' **EL001** fortsatt den eneste tildelte utnyttelsestillatelsen for $\text{CO}_2$-lagring på norsk sokkel (ved siden av 12 tildelte letetillatelser)[^regjeringen-fase2-godkjenning-2025].

### 5.2 Forurensningsloven, kvoteplikt og EØS/CCS-direktivet

Injeksjon og geologisk lagring av $\text{CO}_2$ krever særskilt tillatelse fra **Miljødirektoratet** med hjemmel i **forurensningsloven § 11**, jf. **forurensningsforskriften kapittel 35** (som gjennomfører EUs CCS-direktiv i norsk miljørett), samt tillatelse og overvåkingsplan etter klimakvoteregelverket der Miljødirektoratet er kvotemyndighet[^miljodir-vedtak-injeksjon-lagring] [^esa-uttalelse-co2-lagring-2025] [^norskeutslipp-aurora]:

- **Bindende vilkår i lagringstillatelsen (fase 1):** Tillatelsen for Aurorafeltet gir rett til injeksjon og lagring av inntil **1,5 millioner tonn $\text{CO}_2$ per år i 25 år** (totalt **37,5 millioner tonn**) levert via rørledning fra Energiparken i Øygarden[^miljodir-vedtak-injeksjon-lagring] [^norlights-green-light-2025]. Tillatelsen fastsetter bindende krav om **godkjent overvåkingsplan**, **godkjent plan for utbedrende tiltak** (*corrective measures*), **godkjent foreløpig plan for etterdrift** samt krav om finansiell sikkerhetsstillelse[^miljodir-vedtak-injeksjon-lagring] [^esa-uttalelse-co2-lagring-2025]. Operatøren pliktet blant annet å dokumentere inngåtte tredjepartsavtaler om assistanse og ressurstilgang for utbedrende tiltak senest to uker før injeksjonsstart[^miljodir-vedtak-injeksjon-lagring].
- **Konsultasjon med EØS-tilsynet ESA (skille mellom bindende plikt og rådgivende uttalelse):** Etter CCS-direktivet har norske myndigheter en **bindende prosessplikt** til å oversende lagringssøknader til ESA innen én måned etter mottak og sende utkast til tillatelse til ESA før vedtak[^esa-uttalelse-co2-lagring-2025]. ESAs uttalelse innen fire måneder (avgitt i april 2025 for Northern Lights) er derimot rettslig sett **ikke-bindende** rådgivning til nasjonal myndighet, der ESA vurderte det tekniske grunnlaget som godt dokumentert og kom med innspill om avgrensning av lagringskomplekset og finansiell sikkerhetsstillelse[^esa-uttalelse-co2-lagring-2025].

### 5.3 Sikkerhetsregulering på sokkel og land (Havtil og DSB)

Sikkerhets- og HMS-tilsynet omfatter både funksjonelle forskriftskrav under Havindustritilsynet og samtykkekrav for farlig stoff på land under DSB:

- **Havindustritilsynet (`CO2-sikkerhetsforskriften`):** Havindustritilsynet fører tilsyn med både Northern Lights JV DA og TSP Equinor etter **CO2-sikkerhetsforskriften**, herunder ved selve $\text{CO}_2$-anlegget i Øygarden og undervannsinstallasjonene til havs[^havtil-tilsyn-oppstart-2025] [^havtil-samtykke-bruk-2025]. Forskriften ble utformet med utgangspunkt i blant annet konsept- og PUD/PAD-løsningene for Northern Lights, og kombinerer **bindende funksjonelle HMS- og barrierekrav** med **ikke-bindende veiledning** som viser til anerkjente industristandarder og normer[^havtil-sikkerhet-havindustrier-2026]. Før oppstart ga Havtil 12. mai 2025 formelt **samtykke til bruk** av havbunnsinnretninger, brønnene `31/5-A-7 AH` og `31/5-C-1 H`, rørledninger, injeksjonssystem, kontrollkabler og modifikasjoner på Oseberg[^havtil-samtykke-bruk-2025].
- **Direktoratet for samfunnssikkerhet og beredskap (`forskrift om håndtering av farlig stoff § 17`):** Håndtering og mellomlagring av store mengder trykksatt, nedkjølt $\text{CO}_2$ på mottaksterminalen i Øygarden utløser bindende samtykkekrav etter **forskrift om håndtering av farlig stoff § 17**[^dsb-samtykke-idriftsettelse] [^dsb-samtykke-bygging-fase2-2025]. DSB ga samtykke til bygging av fase 1-mottaksanlegget 15. april 2021, påfølgende samtykke til idriftsettelse etter `§ 17 fjerde ledd`[^dsb-samtykke-idriftsettelse], og ga **19. november 2025** nytt samtykke til bygging av utvidelsen av mottaks- og mellomlagringsanlegget i Øygarden (fase 2)[^dsb-samtykke-bygging-fase2-2025].

---

## 6. Sikkerhet, risikoforhold og tilsynserfaringer

### Geologisk lagringssikkerhet og miljørisiko

Miljørisikoanalyser utført av DNV GL for `EL001` og oppdaterte reservoarsimuleringer i tilleggsutredningen fra mars 2025 for fase 2 vurderer risikoen langs hele kjeden fra mellomlagring på land og eksportrørledning til injeksjonsbrønner og geologisk takbergart[^equinor-miljorisiko-el001] [^el001-tilleggsutredning-2025]:

- **Lav lekkasjerisiko og brønnintegritet:** Simuleringene for økte injeksjonsvolumer i fase 2 viser at trykkoppbygging og vertikal/horisontal utbredelse av $\text{CO}_2$-fanen håndteres innenfor bergmekaniske tålegrenser (kalibrert mot in-situ spenningsmålinger av minimum horisontal spenning, $S_{\text{hmin}}$, i nedre Drake 1), og konkluderer med at lekkasje til havbunnen gjennom undergrunnen eller via brønner er svært lite sannsynlig[^el001-tilleggsutredning-2025]. Tilstedeværelsen av dedikert beredskapsbrønn (`31/5-C-1 H`) og et permanent overvåkingsprogram etter mønster fra erfaringene på Sleipner og Snøhvit utgjør sentrale tekniske og operasjonelle barrierer[^havtil-samtykke-bruk-2025] [^ccsnorway-northern-lights].
- **Langsiktig horisontal migrasjon etter år 2100:** Tilleggsutredningen for fase 2 påpeker at injisert $\text{CO}_2$ beveger seg nordover i strukturen, men uten å nå de produserende reservoarene i Troll Vest (som ligger 15–20 km nord for injeksjonspunktet og flere hundre meter grunnere i Vikinggruppen)[^el001-tilleggsutredning-2025] [^equinor-miljorisiko-el001]. Etter år **2100** forventes noe injisert $\text{CO}_2$ å migrere horisontalt utenfor den nåværende lisensgrensen for `EL001`, men fortsatt forbli innesluttet under takbergarten i den samme geologiske formasjonen uten økt lekkasjerisiko til havbunnen[^el001-tilleggsutredning-2025].

### Operasjonell prosessikkerhet, kvalitetsovervåking og tilsynsfunn

- **Prosess- og barrierestyring i Øygarden:** Den **10. og 11. november 2025** gjennomførte Havindustritilsynet et bredt oppstartstilsyn ved $\text{CO}_2$-anlegget i Øygarden rettet mot prosessikkerhet, konstruksjonssikkerhet, risikostyring, barrierestyring og vedlikeholdsstyring hos Northern Lights JV og TSP Equinor[^havtil-tilsyn-oppstart-2025]. Tilsynet påviste **ingen forskriftsavvik (0 avvik)**, men identifiserte **tre forbedringspunkter**[^havtil-tilsyn-oppstart-2025]:
  1. Rutiner for varsling og melding til tilsynsmyndighetene ved fare- og ulykkessituasjoner[^havtil-tilsyn-oppstart-2025].
  2. Oppfølging av teknisk ferdigstilling før oppstart[^havtil-tilsyn-oppstart-2025].
  3. Oppfølging av forutsetninger for bruk[^havtil-tilsyn-oppstart-2025].
  Havindustritilsynet ba Northern Lights legge frem sin vurdering av forbedringspunktene innen **23. januar 2026**[^havtil-tilsyn-oppstart-2025].
- **Miljøkontroll i driftsfasen:** I Miljødirektoratets virksomhetsregister *Norske utslipp* er *Aurora CO2 injeksjon og lagring* registrert med gjennomført myndighetskontroll i **2026** under forurensnings- og kvoteregelverket[^norskeutslipp-aurora].

---

## 7. Dokumentasjonsavvik, kildekonflikter og åpne verifikasjonspunkter

For gjennomgang i **Intermission (`cli:verify`)** før utarbeidelse av kurs- eller briefingmanus i Stage 2, flagges følgende kildeavvik og åpne verifikasjonspunkter i det innhentede materialet:

1. **Rørledningens eksakte lengde (110 km vs. 100 km):** Gassnova / CCS Norway oppgir rørledningens lengde til **110 km** (12 tommer diameter)[^ccsnorway-northern-lights], mens Equinor i sin pressemelding ved injeksjonsstart i august 2025 oppgir en **100-kilometer** lang rørledning[^equinor-forste-co2-lagret-2025]. Forskjellen skyldes trolig avrunding kontra eksakt rørtrasélengde fra landtak i Øygarden til brønnramme i `EL001`, og bør låses til én autoritativ teknisk verdi ved Intermission.
2. **Skipsantall i fase 1 (2 skip i Langskip-tilskuddet vs. 4 skip i samlet flåte):** Energidepartementets ferdigstillelsesbekreftelse av 1. oktober 2025 omtaler **to** spesialbygde $\text{CO}_2$-transportskip som del av de ferdigstilte anleggene under statens Langskip-tilskuddsavtale[^regjeringen-ferdigstillelse-2025], mens Gassnova og Northern Lights' statusoppdatering fra mars 2026 oppgir en operativ fase 1-flåte på **fire** dedikerte $\text{CO}_2$-skip som utvides til **åtte** skip i fase 2[^ccsnorway-northern-lights] [^norlights-phase2-status-2026]. Dette gjenspeiler skillet mellom de to Langskip-finansierte skipene og to ytterligere kommersielt kontrahert skip for europeiske fase 1-kunder, men bør presiseres konsekvent i nedstrøms formidling.
3. **Eksakt antall mellomlagringstanker i fase 1 og total tankhøyde (>30 m vs. 36 m; bygningshøyde i Kartverket):** Primærkildene Northern Lights og Gassnova oppgir at hver tank rommer **680 $\text{m}^3$**, er **over 30 meter høy**, og at det ble levert **ni nye tanker** til fase 2 sommeren 2025[^norlights-phase2-tanks-2025] [^ccsnorway-northern-lights]. Det konkrete tallet på **12 eksisterende tanker** i fase 1 og en eksakt høyde på **36 meter** stammer fra sekundær teknisk fagpresse (Teknisk Ukeblad)[^tu-nye-lagertanker-2025] og bør bekreftes mot Equinors/Northern Lights' tekniske anleggsdokumentasjon. Merk også at Kartverkets LiDAR-måling ved bygningspunkt `300835645` (`DOM1 − DTM1` = **9,20 m**)[^kartverket-dtm1-oygarden] [^kartverket-dom1-oygarden] gjelder en lavere bygningskropp på adressen, ikke trykktankene.
4. **Tidslinje og datering av Miljødirektoratets lagringstillatelse (2022-indeksering vs. 2024/2025-sluttvedtak) samt fase 2-tillatelse:** Et vedtaksdokument fra Miljødirektoratet med saksreferanse `2022/2406` er søkeindeksert med dato fra desember 2022[^miljodir-vedtak-injeksjon-lagring], mens ESAs offisielle gjennomgang viser at revidert utkast til tillatelse (etter supplerende informasjon i 2023–2024) ble sendt ESA i desember 2024 og vurdert i april 2025 før endelig grønt lys ble bekreftet 6. mai 2025[^miljodir-esa-opinion-2025] [^esa-uttalelse-co2-lagring-2025] [^norlights-green-light-2025]. Videre var søknaden om fase 2-undervannsinfrastruktur (høringsnr. `2025/2685`) på høring med frist 10. april 2026[^miljodir-fase2-undervann-2026]; vedtaksdato for både det endelige 2025-vedtaket og 2026-søknaden bør kontrolleres mot eInnsyn ved Intermission.
5. **Åpne operasjonelle detaljer ikke fullt ut verifisert i åpne primærkilder:**
   - Detaljerte fartøyspesifikasjoner for hele flåten på fire/åtte skip (eksakt lastekapasitet i $\text{m}^3$ per skip, fremdriftsteknologi og skipsoperatør) samt den interne arbeidsdelingen mellom kontrollrom på Øygarden/Sture og Oseberg feltsenter.
   - Lukkingsstatus etter fristen **23. januar 2026** for Havindustritilsynets tre forbedringspunkter fra november 2025[^havtil-tilsyn-oppstart-2025], og eventuelle funn i Miljødirektoratets kontrollrapport fra 2026[^norskeutslipp-aurora].
   - Hvorvidt landanlegget i Øygarden i fase 1 eller etter utvidelsen i fase 2 også omfattes av særskilte plikter etter *storulykkeforskriften* utover samtykkene etter *forskrift om håndtering av farlig stoff § 17*[^dsb-samtykke-idriftsettelse] [^dsb-samtykke-bygging-fase2-2025].



<!-- okf:gap-addendum-start -->
> - **Rørledningens eksakte lengde (110 km vs. 100 km):** Ferdig installert og sammenkoblet eksportrørledning (12" nominell diameter / 12¾" utvendig diameter) fra landtaket i Øygarden til havbunnsbrønnen i `EL001` er **110 km** lang i henhold til Northern Lights' årsrapporter for sveiset og ferdiglagt rørtrasé i 2022–2024[^norlights-annual-report-2022] [^norlights-annual-report-2023] [^norlights-annual-report-2024], mens «100 km» stammer fra avrundede lengdeanslag i konsekvensutredningen fra 2019 og populærfaglig oversiktsomtale[^norlights-pud-impact-2019] [^norlights-annual-report-2025].
> - **Skipsantall i fase 1 (2 skip i Langskip-tilskuddet vs. 4 skip i samlet flåte):** Begge tallene har distinkte, gyldige roller i offisielle primærkilder: **2 skip** (*Northern Pioneer* og *Northern Pathfinder*, 7 500 $\text{m}^3$ hver, satt i drift i 2025) utgjør fartøyene innenfor den statlig støttede Langskip-avtalen, mens **4 skip** utgjør den samlede fase 1-flåten av identiske 7 500 $\text{m}^3$ søsterskip når to ekstra fartøyer kontrahert for de første kommersielle europeiske kundene (*Northern Phoenix* og et fjerde søsterskip med levering i 2026) medregnes[^norlights-annual-report-2023] [^norlights-annual-report-2025] [^norlights-fleet-expansion-2026].
> - **Eksakt antall mellomlagringstanker i fase 1 og total tankhøyde (>30 m vs. 36 m; bygningshøyde i Kartverket):** Offisielle primærdokumenter fra DSB og Northern Lights bekrefter nå eksakt **12 eksisterende lagertanker** i fase 1 (med 7 500 $\text{m}^3$ effektiv arbeidskapasitet og 8 750 $\text{m}^3$ totalvolum hos DSB) og **9 nye lagertanker** av samme type i fase 2 (21 tanker totalt; ca. 15 300 $\text{m}^3$ totalvolum hos DSB på gnr./bnr. 241/180, 241/237, 241/238 og 241/257, samt ny kai med landstrøm)[^dsb-utvidelse-oygarden] [^norlights-annual-report-2022] [^norlights-carbon-footprint-2023]; i åpne primærkilder angis tankhøyden kun som **over 30 meter**, mens Kartverkets bygningshøyde (9,20 m) gjelder et separat administrasjons-/driftsbygg på tomten[^norlights-pud-impact-2019].
> - **Tidslinje og datering av Miljødirektoratets lagringstillatelse (2022-indeksering vs. 2024/2025-sluttvedtak) samt fase 2-tillatelse:** Saksnummer `2022/2406` gjenspeiler kun saksopprettelsen i 2022 (som ga 2022-metadata på landingssiden, med behandlingsgebyr kr 443 400 etter forurensningsforskriften § 39-4)[^miljodir-vedtak-injeksjon-lagring], mens gjeldende tillatelse etter forurensningsloven for Aurorafeltet (anleggsnr. `0000 0319.01`, med krav om femårig revurdering av finansiell sikkerhetsstillelse) på *Norske utslipp* er datert **april 2025** (oppdatert desember 2025)[^norskeutslipp-tillatelse-aurora]; for fase 2 ga Statsforvalteren 6. oktober 2025 (sak `2020/8821`) tillatelse til sjøarbeider og undervannssprengning våren 2026 for ny kai ved Ljøsøyna[^norskeutslipp-tillatelse-aurora], mens sluttvedtak på søknaden om ny undervannsinfrastruktur på Aurorafeltet (sak `2025/2685`, høringsfrist 10. april 2026) kunngjøres i eInnsyn/*Norske utslipp* ved ferdigbehandling[^miljodir-fase2-undervann-2026].
> - **Åpne operasjonelle detaljer ikke fullt ut verifisert i åpne primærkilder:** Offentlige primærkilder avklarer fire hovedpunkter: (1) **Skipsflåte:** De fire fase 1-søsterskipene fra DSIC har lastekapasitet **7 500 $\text{m}^3$**, lengde 130 m, bredde 21 m, lastebetingelser maks. 19 bar(g) / min. −35 °C, DNV-klasse under NOR-flagg, LNG-hovedfremdrift med rotorseil og luftsmøring, der de tre første (*Northern Pioneer*, *Northern Pathfinder*, *Northern Phoenix*) opereres av **«K» LINE LNG Shipping (UK) Ltd.** og det fjerde eies/opereres av **Bernhard Schulte**[^norlights-carbon-footprint-2023] [^norlights-pioneer-delivery-2024] [^norlights-annual-report-2025], mens de fire nye fase 2-skipene (levering 2. halvår 2028 – 1. halvår 2029 fra DSOC og HD Hyundai Heavy Industries) eies/opereres av **«K» LINE / MISC Berhad** (2 skip) og **Mitsui O.S.K. Lines** (2 skip), der de tre først tildelte skipene rommer **12 000 $\text{m}^3$** hver[^norlights-fleet-expansion-2026]; (2) **Kontrollromsdeling:** TSP Equinor overvåker og styrer daglig drift og injeksjonsrate (via strupeventil på havbunnsbrønnen) fra **sentralt kontrollrom på Stureterminalen** (installert i 2024), mens **Oseberg A (OSA)** leverer kraft, fiberoptiske signaler, hydraulikk og MEG via kontrollkabel og opererer brønnen ved oppstart og nedstengning[^norlights-pud-impact-2019] [^norlights-annual-report-2024] [^norskeutslipp-tilsyn-okt-2026]; (3) **Storulykkeforskriften:** DSB fastslår uttrykkelig at $\text{CO}_2$-anlegget i Øygarden **ikke utløser plikter etter storulykkeforskriften** (og ikke omfattes av brann- og eksplosjonsvernloven § 24), men reguleres gjennom vedtak om samtykkeplikt etter forskrift om håndtering av farlig stoff § 17 fjerde ledd med risikokonturer ($10^{-5}$, $10^{-6}$, $10^{-7}$)[^dsb-utvidelse-oygarden]; og (4) **Tilsyn i 2026:** Miljødirektoratets tilsyn 28.–29. oktober 2026 (rapport 16. november 2026, tilsynsnr. `2026.0446.miljodir`) påviste **1 avvik** vedrørende manglende rutiner for oppfølging av enkelte tillatelseskrav og bekreftet at injeksjon siden oppstart høsten 2025 har skjedd via én brønn[^norskeutslipp-tilsyn-okt-2026], mens Northern Lights' skriftlige lukkingssvar til Havindustritilsynet etter fristen 23. januar 2026 ikke ligger åpent publisert og gjenstår for direkte innsyns-/stedsverifikasjon.
<!-- okf:gap-addendum-end -->

<!-- okf:adjudications-start -->
> **Intermission Adjudications**
> - **[RESOLVED]** Rørledningens eksakte lengde (110 km vs. 100 km): `110 km` — Ferdig installert og sammenkoblet eksportrørledning (12" nominell diameter / 12¾" utvendig diameter) fra landtaket i Øygarden til havbunnsbrønnen i `EL001` er 110 km lang i henhold til Northern Lights' årsrapporter for sveiset og ferdiglagt rørtrasé i 2022–2024, mens «100 km» stammer fra avrundede lengdeanslag i konsekvensutredningen fra 2019 og populærfaglig oversiktsomtale.
> - **[RESOLVED]** Skipsantall i fase 1 (2 skip i Langskip-tilskuddet vs. 4 skip i samlet flåte): `Begge tallene har distinkte, gyldige roller i offisielle primærkilder: 2 skip (*Northern Pioneer* og *Northern Pathfinder*, 7 500 $\text{m}^3$ hver, satt i drift i 2025) utgjør fartøyene innenfor den statlig støttede Langskip-avtalen, mens 4 skip utgjør den samlede fase 1-flåten av identiske 7 500 $\text{m}^3$ søsterskip når to ekstra fartøyer kontrahert for de første kommersielle europeiske kundene (*Northern Phoenix* og et fjerde søsterskip med levering i 2026) medregnes.`
> - **[RESOLVED]** Eksakt antall mellomlagringstanker i fase 1 og total tankhøyde (>30 m vs. 36 m; bygningshøyde i Kartverket): `Offisielle primærdokumenter fra DSB og Northern Lights bekrefter nå eksakt 12 eksisterende lagertanker i fase 1 (med 7 500 $\text{m}^3$ effektiv arbeidskapasitet og 8 750 $\text{m}^3$ totalvolum hos DSB) og 9 nye lagertanker av samme type i fase 2 (21 tanker totalt; ca. 15 300 $\text{m}^3$ totalvolum hos DSB på gnr./bnr. 241/180, 241/237, 241/238 og 241/257, samt ny kai med landstrøm); i åpne primærkilder angis tankhøyden kun som over 30 meter, mens Kartverkets bygningshøyde (9,20 m) gjelder et separat administrasjons-/driftsbygg på tomten.`
> - **[RESOLVED]** Tidslinje og datering av Miljødirektoratets lagringstillatelse (2022-indeksering vs. 2024/2025-sluttvedtak) samt fase 2-tillatelse: `2024/2025-sluttvedtak` — Saksnummer `2022/2406` gjenspeiler kun saksopprettelsen i 2022 (som ga 2022-metadata på landingssiden, med behandlingsgebyr kr 443 400 etter forurensningsforskriften § 39-4), mens gjeldende tillatelse etter forurensningsloven for Aurorafeltet (anleggsnr. `0000 0319.01`, med krav om femårig revurdering av finansiell sikkerhetsstillelse) på *Norske utslipp* er datert april 2025 (oppdatert desember 2025); for fase 2 ga Statsforvalteren 6. oktober 2025 (sak `2020/8821`) tillatelse til sjøarbeider og undervannssprengning våren 2026 for ny kai ved Ljøsøyna, mens sluttvedtak på søknaden om ny undervannsinfrastruktur på Aurorafeltet (sak…
> - **[RESOLVED]** Åpne operasjonelle detaljer ikke fullt ut verifisert i åpne primærkilder: `Offentlige primærkilder avklarer fire hovedpunkter: (1) Skipsflåte: De fire fase 1-søsterskipene fra DSIC har lastekapasitet 7 500 $\text{m}^3$, lengde 130 m, bredde 21 m, lastebetingelser maks. 19 bar(g) / min. −35 °C, DNV-klasse under NOR-flagg, LNG-hovedfremdrift med rotorseil og luftsmøring, der de tre første (*Northern Pioneer*, *Northern Pathfinder*, *Northern Phoenix*) opereres av «K» LINE LNG Shipping (UK) Ltd. og det fjerde eies/opereres av Bernhard Schulte, mens de fire nye fase 2-skipene (levering 2. halvår 2028 – 1. halvår 2029 fra DSOC og HD Hyundai Heavy Industries) eies/opereres av «K» LINE / MISC Berhad (2 skip) og Mitsui…`
<!-- okf:adjudications-end -->

[^regjeringen-fase2-godkjenning-2025]: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
[^norlights-what-we-do]: What we do - Northern Lights
[^equinor-forste-co2-lagret-2025]: Første CO2 lagret i Northern Lights - Equinor
[^ccsnorway-johansen-historie]: Historien om Johansen-formasjonen - Langskips CO2-lager - CCS Norway
[^brreg-northern-lights-jv]: Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)
[^brreg-northern-lights-stavanger]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)
[^miljodir-vedtak-injeksjon-lagring]: Vedtak om tillatelse til injeksjon og lagring av CO2 ‒ Northern Lights JV DA - Miljødirektoratet
[^havtil-samtykke-bruk-2025]: Northern Lights – samtykke til bruk - Havtil
[^havtil-tilsyn-oppstart-2025]: Northern Lights – oppstart av CO2 anlegg - Havtil
[^brreg-northern-lights-rong]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^regjeringen-ferdigstillelse-2025]: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
[^norlights-phase2-tanks-2025]: Northern Lights expansion of Phase 2: New storage tanks arrived
[^norlights-phase2-status-2026]: Northern Lights Phase 2: Expanding Europe's CO2 Storage Capacity
[^kartverket-adresse-oygarden]: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden
[^kartverket-wfs-bygning-oygarden]: Kartverket Matrikkelen Bygningspunkt WFS — Industriområde Ljøsøyvegen 97
[^kartverket-dtm1-oygarden]: Kartverket Høydedata DTM1 — Terrenghøyde ved bygningspunkt 300835645
[^kartverket-dom1-oygarden]: Kartverket Høydedata DOM1 — Overflatehøyde ved bygningspunkt 300835645
[^ccsnorway-northern-lights]: Northern Lights - CO2 transport og lagring - CCS Norway
[^ccsnorway-etableringsrapport-2026]: Northern Lights dokumenterer etableringsperioden - Fullskala - CCS Norway
[^tu-nye-lagertanker-2025]: De nye CO2-lagertankene er på plass i Øygarden | Tu.no
[^el001-tilleggsutredning-2025]: EL001 – Tilleggsutredning for Northern Lights
[^miljodir-esa-opinion-2025]: ESA opinion on Draft Storage Permit - Miljødirektoratet
[^equinor-miljorisiko-el001]: Miljørisiko for EL001, Northern Lights, mottak og permanent lagring av CO2 | Equinor
[^equinor-eos-well-2020]: Sharing data from Northern Lights well - equinor.com
[^esa-uttalelse-co2-lagring-2025]: ESA publiserer uttalelse om CO2-lagring i Norge | EFTA Surveillance Authority
[^regjeringen-meld-st-33]: 8 Development plan for Northern Lights - Meld. St. 33 (2019–2020) - regjeringen.no
[^norlights-green-light-2025]: Green light for CO2 injection and storage - Northern Lights
[^miljodir-fase2-undervann-2026]: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
[^dsb-samtykke-idriftsettelse]: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
[^ccsnorway-tidslinje-langskip]: Tidslinje - Fullskala - CCS Norway
[^dsb-samtykke-bygging-fase2-2025]: Samtykke til bygging av utvidelse av mottak- og mellomlagringsanlegg for CO2 i Øygarden kommune - DSB
[^lovdata-co2-lagringsforskriften]: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen
[^norskeutslipp-aurora]: Aurora co2 injeksjon og lagring (Northern lights jv da) - Norske utslipp, Virksomhet
[^havtil-sikkerhet-havindustrier-2026]: Sikkerhet og arbeidsmiljø i havindustriene på norsk sokkel - Havtil
[^norlights-annual-report-2022]: Annual report 2022 | Northern Lights
[^norlights-annual-report-2023]: Annual report 2023 | Northern Lights
[^norlights-annual-report-2024]: Annual report 2024 | Northern Lights
[^norlights-pud-impact-2019]: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
[^norlights-annual-report-2025]: Annual report 2025 | Northern Lights
[^norlights-fleet-expansion-2026]: Northern Lights expands the fleet with four more CO2 ships
[^dsb-utvidelse-oygarden]: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
[^norlights-carbon-footprint-2023]: Carbon footprint of the Northern Lights JV CO2 transport and storage value chain
[^norskeutslipp-tillatelse-aurora]: Tillatelse etter forurensningsloven (Aurora) - Norske utslipp
[^norlights-pioneer-delivery-2024]: Northern Lights' first CO2 transport ship ready for delivery
[^norskeutslipp-tilsyn-okt-2026]: Rapport etter tilsyn 28. oktober - 29. oktober 2026 - Norske utslipp
