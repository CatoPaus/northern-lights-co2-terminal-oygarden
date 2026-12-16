---
type: Research Concept
title: "Northern Lights CO₂-mottaksterminal i Øygarden: Teknisk arkitektur, drift, regulering og fase 1–2-utbygging"
description: Faktabasert teknisk og regulatorisk referanseanalyse av Northern Lights JV DAs CO₂-mottaksterminal i Øygarden, maritim logistikk, eksportrørledning, lagringskomplekset Aurora (EL001) og kapasitetsutvidelsen fra Fase 1 til Fase 2.
tags: [northern-lights, langskip, ccs, oygarden, el001, co2-lagring]
status: stable
generated: { by: icm-stage1/gemini-4-carbon, at: 2026-12-15T15:58:59Z }
verified:
  - { by: human:Cato-Paus-Skrede, at: 2026-12-15T16:51:59Z }
stale_after: 2027-01-14T15:58:59Z
sources:
  - id: brreg-enhet-nl-jv
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: Brønnøysundregistrene — NORTHERN LIGHTS JV DA (926655779)
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:59Z
  - id: brreg-underenhet-rong
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: Brønnøysundregistrene — NORTHERN LIGHTS JV DA AVD RONG (935493161)
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:59Z
  - id: kartverket-adresse-ljosoyvegen-97
    resource: https://ws.geonorge.no/adresser/v1/sok?kommunenummer=4626&adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97
    title: Kartverket Adressesøk — Ljøsøyvegen 97, Øygarden (4626)
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:59Z
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.555667&ost=4.885845&koordsys=4258
    title: Kartverket Høydedata (DTM1) — Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:59Z
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.555667&ost=4.885845&koordsys=4258
    title: Kartverket Høydedata (DOM1) — Ljøsøyvegen 97, Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:59Z
  - id: kartverket-matrikkel-wfs
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.883203,60.552948,4.889203,60.556948,CRS:84
    title: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97, Øygarden
    mime_type: application/xml
    retrieved_at: 2026-12-15T15:58:59Z
  - id: lovdata-co2-lagringsforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf/sf-20141205-1517.xml
    title: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen
    mime_type: application/xml
    retrieved_at: 2026-12-15T15:58:59Z
  - id: lovdata-storulykkeforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf/sf-20160603-0569.xml
    title: Forskrift om tiltak for å forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer (storulykkeforskriften)
    mime_type: application/xml
    retrieved_at: 2026-12-15T15:58:59Z
  - id: lovdata-co2-sikkerhetsforskriften
    resource: https://faolex.fao.org/docs/pdf/nor236668.pdf
    title: Forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av CO2 på kontinentalsokkelen - Lovdata (via faolex.fao.org)
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-07-03T21:30:15Z
  - id: regjeringen-opening-2024
    resource: https://www.regjeringen.no/en/whats-new/et-historisk-gjennombrudd-for-co2-handtering/id3054757/
    title: A Historic Breakthrough for CO2 Management - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2024-09-27T12:55:07Z
  - id: regjeringen-pud-fase2-2025
    resource: https://www.regjeringen.no/no/aktuelt/mottok-utbyggingsplan-for-utvidelse-av-northern-lights/id3094603/
    title: Mottok utbyggingsplan for utvidelse av Northern Lights - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-04-01T10:37:27Z
  - id: regjeringen-godkjenning-fase2-2025
    resource: https://www.regjeringen.no/en/whats-new/co-storage-capacity-for-northern-lights-to-be-expanded/id3109437/
    title: CO₂ storage capacity for Northern Lights to be expanded - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-06-17T08:00:22Z
  - id: regjeringen-driftsfase-2025
    resource: https://www.regjeringen.no/no/aktuelt/northern-lights-anleggene-ferdigstilt-og-i-driftsfase/id3131194/
    title: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-10-29T14:34:28Z
  - id: sodir-el001-factpages
    resource: https://factpages.sodir.no/en/storage/PageView/Licence/OrderedBy/ByDateUpdatedMax/34751726
    title: "CO2 Storage: EL001 - Factpages - Norwegian Offshore Directorate (via factpages.sodir.no)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
  - id: havtil-veiledning-co2-sikkerhet
    resource: https://www.havtil.no/contentassets/272a208eb9a94b1f833737d378dd58d4/veiledning-til-forskrift-om-sikkerhet-og-arbeidsmiljo-ved-transport-og-injeksjon-av-co2-04.12.19.pdf
    title: Veiledning til forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av CO2 - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2019-12-05T09:15:33Z
  - id: havtil-samtykke-bruk-2025
    resource: https://www.havtil.no/en/supervision/consents/2025/northern-lights--consent-for-use/
    title: Northern Lights – consent for use - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
  - id: havtil-samtykkebrev-2025
    resource: https://www.havtil.no/contentassets/e274e61ad39b43e4affedbba8f5cfd2c/brev-til-northern-lights-med-samtykke-til-bruk
    title: Brev til Northern Lights med samtykke til bruk - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-05-09T13:58:51Z
  - id: havtil-bronnintegritet-2025
    resource: https://www.havtil.no/contentassets/4263271064b74ac08ba2e3f5dc92cb82/tilsynsrapport-northern-lights-jv-bronnintegritet
    title: Tilsynsrapport (bokmål) – Brønnintegritet Aurorafeltet - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-12-05T07:40:59Z
  - id: havtil-tilsyn-html-2025
    resource: https://www.havtil.no/en/supervision/audit-reports/2025/northern-lights--start-up-of-co2-facility/
    title: Northern Lights – start-up of CO2 facility - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
  - id: havtil-tilsyn-rapport-2025
    resource: https://www.havtil.no/contentassets/478f0436963d4ffdb9e285354d800623/tilsynsrapport-northern-lights-og-equinor-oppstart-av-co2-anlegg
    title: Rapport etter tilsyn – Oppstart av CO2-anlegg i Øygarden - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-12-09T10:56:26Z
  - id: dsb-samtykke-2024
    resource: https://www.dsb.no/vedtak/samtykke-til-idriftsettelse-av-mottaksanlegg-for-co2-i-oygarden-kommune/
    title: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-01-30T00:00:00Z
  - id: dsb-utvidelse-fase2
    resource: https://www.dsb.no/horinger/hoeringer-samtykker/utvidelse-av-co2-mellomlagringsanlegg-pa-ljosoyvegen-oygarden-kommune/
    title: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-10-14T00:00:00Z
  - id: miljodirektoratet-soknad-2023
    resource: https://www.miljodirektoratet.no/hoeringer/2023/januar-2023/northern-lights-soker-om-tillatelse-til-injeksjon-og-lagring-av-co2-/
    title: Northern Lights søker om tillatelse til injeksjon og lagring av CO2 - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
  - id: miljodirektoratet-vedtak-lagring
    resource: https://www.miljodirektoratet.no/sharepoint/downloaditem?id=01FM3LD2UW4GCMXZYFCFF3IU5HJTYFCH3Y
    title: Vedtak om tillatelse til injeksjon og lagring av CO2 – Northern Lights JV DA - Miljødirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-04-11T14:36:42Z
  - id: miljodirektoratet-kvotetillatelse
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=953213&documentType=T&companyID=138281&aar=0&epslanguage=en
    title: Tillatelse til kvotepliktige utslipp av klimagasser for Aurora
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2026-06-12T11:15:27Z
  - id: esa-storage-permit-2025
    resource: https://www.eftasurv.int/cms/sites/default/files/documents/gopro/Case%2088278%20College%20Decision%2004025COL%20-%20Norway%20-%20CCS%20-%20ESA%20opinion%20on%20Draft%20Storage%20Permit.pdf
    title: EFTA Surveillance Authority Decision on Draft Storage Permit (EL001)
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
  - id: esa-opinion-mmdir-2025
    resource: https://www.miljodirektoratet.no/sharepoint/downloaditem?id=01FM3LD2RZN6EI4BHO75GLZMXZNHOFQQBA
    title: ESA opinion on Draft Storage Permit - Miljødirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-04-11T14:37:25Z
  - id: miljodirektoratet-fase2-subsea-2026
    resource: https://www.miljodirektoratet.no/hoeringer/2026/mars-2026/northern-lights-jv-da-soker-om-installering-og-klargjoring-av-undervannsinfrastruktur-for-okt-co2-lagring-pa-aurorafeltet-i-nordsjoen/
    title: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
  - id: el001-tilleggsutredning-2025
    resource: https://norlights.com/wp-content/uploads/2025/03/EL001-Tilleggsutredning-for-Northern-Lights.pdf
    title: EL001 – Tilleggsutredning for Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-03-19T09:12:07Z
  - id: norlights-what-we-do
    resource: https://norlights.com/who-we-are/what-we-do/
    title: What we do - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2026-11-23T13:24:42Z
  - id: norlights-brochure
    resource: https://norlights.com/wp-content/uploads/2021/08/Northern-Lights_brochure-June-2021-1-1.pdf
    title: Accelerating decarbonisation | Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2021-08-16T15:13:49Z
  - id: norlights-ia-2019
    resource: https://norlights.com/wp-content/uploads/2021/03/RE-PM673-00011-02-Impact-Assessment.pdf
    title: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2021-03-04T22:46:59Z
  - id: norlights-feed-report
    resource: https://norlights.com/wp-content/uploads/2021/03/Northern-Lights-FEED-report-public-version.pdf
    title: Northern Lights FEED Report - RE-PM673-00057
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2021-03-04T22:46:54Z
  - id: norlights-cargo-spec
    resource: https://norlights.com/wp-content/uploads/2025/06/Liquid-specification-2306251.pdf
    title: Table 1 – Quality Specifications for the Cargo (liquefied CO2)
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-06-24T12:15:25Z
  - id: norlights-ship-design
    resource: https://norlights.com/news/what-it-takes-to-ship-co2/
    title: What it takes to ship CO2 - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2024-08-04T19:13:50Z
  - id: norlights-cslf-2022
    resource: https://hgeo.energy.gov/archives/cslf/sites/default/files/documents/Bergen2022/Northern-Lights_CSLF-Bergen-2022.pdf
    title: Northern Lights – Presentation and status update CSLF – 27.06.2022
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2023-03-14T14:24:39Z
  - id: nl-carbon-footprint-2023
    resource: https://norlights.com/wp-content/uploads/2023/11/Report-Carbon-footprint-of-the-Northern-Lights-JV-co2-transport-and-storage-value-chain.pdf
    title: Carbon footprint of the Northern Lights JV CO2 transport and storage value chain
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2023-11-30T13:37:01Z
  - id: norlights-fid-fase2-2025
    resource: https://norlights.com/news/northern-lights-is-expanding-capacity-through-commercial-agreement/
    title: Northern Lights is expanding capacity through commercial agreement - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-03-27T14:29:20Z
  - id: norlights-tanks-2025
    resource: https://norlights.com/news/northern-lights-expansion-of-phase-2-new-storage-tanks-arrived/
    title: "Northern Lights expansion of Phase 2: New storage tanks arrived - Northern Lights"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2025-07-31T08:02:00Z
  - id: norlights-fase2-status-2026
    resource: https://norlights.com/news/northern-lights-phase-2-expanding-europes-co%E2%82%82-storage-capacity/
    title: "Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity - Northern Lights"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2026-03-17T09:24:32Z
  - id: equinor-nl-en
    resource: https://www.equinor.com/energy/northern-lights
    title: The Northern Lights project - Equinor
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
  - id: ccsnorway-nl
    resource: https://ccsnorway.com/transport-storage-northern-lights/
    title: CO2 transport and storage | The Northern Lights project - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2026-10-09T19:39:06Z
  - id: kline-northern-phoenix-2025
    resource: https://www.kline.co.jp/en/news/ccs/ccs-20251203.html
    title: Delivery of Liquefied CO2 Carrier NORTHERN PHOENIX to Northern Lights - Kawasaki Kisen Kaisha, Ltd. (via kline.co.jp)
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:59Z
    last_modified: 2026-12-14T08:00:41Z
x-okstudio-adjudications:
  - id: item-1-mellomlagringstankenes-kapasitet
    number: 1
    kind: open-gap
    title: Mellomlagringstankenes kapasitet i Øygarden (Fase 1 og Fase 2)
    summary: Northern Lights' pressemelding ved ankomsten av Fase 2-tankene (juli 2025) og CCS Norway oppgir at hver enkelt tank har en lagringskapasitet på 680 m³[^norlights-tanks-2025] [^ccsnorway-nl], noe som matematisk tilsvarer `8 160 m³` for 12 tanker i Fase 1 og `14 280 m³` for 21 tanker i Fase 2. Northern Lights JVs livsløpsstudie (2023) oppgir samlet kapasitet for de 12 Fase 1-tankene til 7 500 m³, tilsvarende nyttbart mottaksvolum for én full skipslast på 7 500 m³[^nl-carbon-footprint-2023]. DSBs offentlige høringsdokument for Fase 2-utvidelsen på Ljøsøyvegen 97 oppgir derimot at eksisterende anlegg (12 tanker) har en kapasitet på 8 750 m³, og at de 9 nye tankene øker kapasiteten med ca. 6 550 m³ til totalt ca. 15 300 m³[^dsb-utvidelse-fase2]. Avviket gjenspeiler trolig forskjellen mellom geometrisk bruttovolum i DSBs risikoberegninger (~729 m³ per tank), nominelt tankvolum (680 m³) og operasjonelt buffervolum (7 500 m³).
    options: []
    status: check-later
  - id: item-2-eksportrorledningens-lengde-og
    number: 2
    kind: open-gap
    title: Eksportrørledningens lengde og diameter
    summary: Konsekvensutredningen (PUD/PAD Del II) dokumenterer eksakt prosjektert lengde på 100,4 km og ytterdiameter 12¾ tommer (323,9 mm)[^norlights-ia-2019]. Northern Lights' brosjyrer, nettsider og LCA-studie bruker avrundede verdier på 100 km og 12 tommer (mens selskapets CSLF-presentasjon fra juni 2022 skriver 12¼ tommer)[^norlights-brochure] [^nl-carbon-footprint-2023] [^norlights-cslf-2022]. Energidepartementets pressemelding fra åpningen i september 2024 og CCS Norway oppgir lengden til 110 kilometer[^regjeringen-opening-2024] [^ccsnorway-nl].
    options: []
    status: check-later
  - id: item-3-reservoardybde-for-aurora-el001
    number: 3
    kind: open-gap
    title: Reservoardybde for Aurora (EL001)
    summary: Energidepartementet og Northern Lights oppgir konsekvent 2 600 meter under havbunnen[^regjeringen-opening-2024] [^norlights-what-we-do], mens Equinors engelskspråklige prosjektside oppgir 2 500 meter under havbunnen[^equinor-nl-en] (og eldre konseptskisser angir et generelt intervall på 2 000–3 000 m)[^norlights-cslf-2022].
    options: []
    status: check-later
  - id: item-4-trykk-og-temperatur-for-flytende
    number: 4
    kind: open-gap
    title: Trykk og temperatur for flytende CO₂ på skip
    summary: Northern Lights og CCS Norway oppgir nominelle operasjonelle transportbetingelser til 15 barg og -26 °C (eventuelt 13–15 barg eller 13–18 barg ved ca. -30 °C)[^norlights-cslf-2022] [^ccsnorway-nl]. Skipsrederiet «K» Line oppgir fartøyenes konstruksjonsmessige yttergrenser (*cargo transport conditions*) til maksimalt 19 bar(g) og minimum -35 °C[^kline-northern-phoenix-2025].
    options: []
    status: check-later
  - id: item-5-foretaksbetegnelse-og
    number: 5
    kind: select-value
    title: Foretaksbetegnelse og matrikkelavgrensning i offentlige dokumenter
    summary: Brønnøysundregistrene, Sokkeldirektoratet, Havtil og Miljødirektoratet registrerer selskapet som NORTHERN LIGHTS JV DA (`926655779`)[^brreg-enhet-nl-jv] [^sodir-el001-factpages] [^havtil-samtykke-bruk-2025] [^miljodirektoratet-vedtak-lagring], mens DSBs nettkunngjøring fra 13. desember 2024 feilaktig bruker betegnelsen *«Northern Lights JV ASA»*[^dsb-samtykke-2024] og Energidepartementets pressemelding 29. oktober 2025 skriver *«Northern Lights JV AS»*[^regjeringen-driftsfase-2025]. Kartverkets adressesøk knytter representasjonspunktet for Ljøsøyvegen 97 til `gnr. 241, bnr. 194`[^kartverket-adresse-ljosoyvegen-97], mens DSBs Fase 2-høring for samme adresse lister utbyggingsparsellene `gnr./bnr. 241/180, 241/237, 241/238 og 241/257`[^dsb-utvidelse-fase2].
    options:
      - label: "926655779"
        value: "926655779"
        sourceIds: [brreg-enhet-nl-jv, sodir-el001-factpages, havtil-samtykke-bruk-2025, miljodirektoratet-vedtak-lagring, dsb-samtykke-2024, regjeringen-driftsfase-2025]
      - label: gnr. 241, bnr. 194
        value: gnr. 241, bnr. 194
        sourceIds: [kartverket-adresse-ljosoyvegen-97]
      - label: gnr./bnr. 241/180, 241/237, 241/238 og 241/257
        value: gnr./bnr. 241/180, 241/237, 241/238 og 241/257
        sourceIds: [dsb-utvidelse-fase2]
    status: resolved
    selected: "926655779"
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-15T16:51:59Z
  - id: item-6-selvstendig-klassifisering-etter
    number: 6
    kind: open-gap
    title: Selvstendig klassifisering etter storulykkeforskriften
    summary: Mens DSBs samtykker for mottaksanlegget er hjemlet i *forskrift om håndtering av farlig stoff § 17 fjerde ledd*[^dsb-samtykke-2024], fremgår det ikke eksplisitt av åpne kilder om `NORTHERN LIGHTS JV DA AVD RONG` (`935493161`) også er selvstendig melde- eller sikkerhetsrapportpliktig etter *storulykkeforskriften* § 6 eller § 9 på grunn av hjelpekjemikalier (f.eks. kjølemedier i prosessanlegget), eller om forskriften kun berører anlegget gjennom samordnet beredskap og dominovurderinger (§ 8) mot omkringliggende virksomheter i Equinor Øygarden.
    options: []
    status: check-later
  - id: item-7-akkumulert-injisert-co-tonnasje-i
    number: 7
    kind: open-gap
    title: Akkumulert injisert CO₂-tonnasje i driftsfasen (august 2025 – desember 2026)
    summary: Det foreligger verifisert dokumentasjon på oppstart av injeksjon i august 2025 og overgang til formell driftsfase 1. oktober 2025[^equinor-nl-en] [^regjeringen-driftsfase-2025], men eksakt akkumulert injisert tonnasje per fjerde kvartal 2026 er ikke publisert i de åpne myndighetskildene som er innhentet her.
    options: []
    status: check-later
  - id: item-8-sluttvedtak-for-fase-2
    number: 8
    kind: open-gap
    title: Sluttvedtak for Fase 2-enkeltløyver i 2026 og brønnbetegnelser
    summary: Miljødirektoratets høring om installering og klargjøring av undervannsinfrastruktur for Fase 2 (publisert 13. mars 2026)[^miljodirektoratet-fase2-subsea-2026], DSBs sluttvedtak om samtykke til Fase 2-tankutvidelsen[^dsb-utvidelse-fase2], samt offisielle brønnbanebetegnelser for de to nye Fase 2-injeksjonsbrønnene på Aurora bør sjekkes mot ferskeste postjournal/tillatelsesvedtak ved revidering.
    options: []
    status: check-later
  - id: item-9-endelig-lastekapasitet-for-nybygg
    number: 9
    kind: open-gap
    title: Endelig lastekapasitet for nybygg nr. 5–8 i skipsflåten
    summary: De tre første leverte fartøyene har verifisert kapasitet på 7 500 m³[^kline-northern-phoenix-2025], og Northern Lights har bekreftet at flåten utvides fra fire til åtte skip med levering i 2028–2029 for «større og hyppigere skipninger»[^norlights-fase2-status-2026], men eksakt kubikkapasitet og skipsnavn for de fire nye Fase 2-skipene er ikke spesifisert i de åpne pressemeldingene.
    options: []
    status: check-later
---

# Northern Lights CO₂-mottaksterminal i Øygarden: Teknisk arkitektur, drift, regulering og fase 1–2-utbygging

## 1. Innledning, eierskap og styringsstruktur i Langskip-verdikjeden

**Northern Lights** utgjør transport-, mottaks- og lagringsleddet i det norske fullskalaprosjektet for karbonfangst og -lagring, **Langskip** (*Longship*), og er verdens første åpne, grensekryssende infrastruktur som tilbyr skipstransport og permanent geologisk lagring av CO₂ som en kommersiell tredjepartstjeneste[^regjeringen-opening-2024] [^norlights-what-we-do]. I Langskip-verdikjeden fanges og kondenseres CO₂ ved industrielle utslippskilder — primært sementfabrikken til Heidelberg Materials Sement Norge AS i Brevik og avfallsforbrenningsanlegget til Hafslund Celsio AS på Klemetsrud i Oslo — før flytende CO₂ fraktes med spesialbygde skip til mottaksterminalen i Øygarden kommune i Vestland og pumpes videre gjennom rørledning til et dypt undersjøisk reservoar i Nordsjøen[^regjeringen-godkjenning-fase2-2025] [^regjeringen-driftsfase-2025].

Foretaks- og eierstrukturen er dokumentert i offentlige norske registre (se primærregisterutdrag i [/references/northern-lights-entity-and-site.md](/references/northern-lights-entity-and-site.md)):

- **Overordnet rettssubjekt og operatør**: **NORTHERN LIGHTS JV DA** (organisasjonsnummer `926655779`), stiftet 5. februar 2021 med forretningsadresse Byfjordparken 15, 4007 Stavanger, er organisert som et ansvarlig selskap med delt ansvar (`DA`) og har 31 registrerte ansatte[^brreg-enhet-nl-jv]. Selskapet eies med like andeler (én tredjedel hver) av **Equinor**, **Shell** og **TotalEnergies**[^miljodirektoratet-vedtak-lagring] [^ccsnorway-nl], og innehar 100 % rettighetsandel og operatørskapet i utnyttelsestillatelse **EL001** på norsk kontinentalsokkel[^sodir-el001-factpages] [^havtil-samtykke-bruk-2025].
- **Lokalt driftssted i Øygarden**: **NORTHERN LIGHTS JV DA AVD RONG** (organisasjonsnummer `935493161`, organisasjonsform `BEDR`) er registrert på beliggenhetsadresse **Ljøsøyvegen 97, 5337 Rong** i Øygarden kommune (`4626`), med registrert oppstartsdato 1. april 2025 (innført i Enhetsregisteret 13. mai 2025)[^brreg-underenhet-rong]. Både hovedenheten og underenheten er registrert under næringskode `38.320` (*Drift av deponi og permanent lagring av avfall*)[^brreg-enhet-nl-jv] [^brreg-underenhet-rong].
- **Teknisk tjenesteyter (*Technical Service Provider*, TSP)**: Mens Northern Lights JV DA bærer det formelle operatøransvaret overfor myndighetene, fungerer **Equinor** som teknisk tjenesteyter (TSP) med ansvar for utbyggingsledelse samt daglig drift og vedlikehold av landanlegget i Øygarden og tilhørende offshore-infrastruktur[^norlights-tanks-2025] [^havtil-tilsyn-rapport-2025].
- **Statlig oppfølging og tilskuddsforvaltning**: For Fase 1 inngikk staten og prosjektaktørene en statsstøtte-/tilskuddsavtale 5. mars 2021[^esa-opinion-mmdir-2025]. Den 1. oktober 2025 utstedte **Energidepartementet** formell ferdigstillelsesbekreftelse for Northern Lights' anlegg, noe som markerte overgangen fra etableringsfase til driftsfase (innledet av en seks måneders innkjøringsperiode og inntil ti år med statlig driftstilskudd)[^regjeringen-driftsfase-2025]. Samtidig utvidet departementet fullmaktene til statsforetaket **Gassnova SF** til å opptre som statens hovedkontaktpunkt med løpende beslutningsmyndighet under tilskuddsavtalene i Langskip[^regjeringen-driftsfase-2025].

---

## 2. Lokalisering, tomteforhold og integrert driftsmodell i Øygarden

Mottaksterminalen på land er etablert i industriområdet **Energiparken** (historisk etablert som *Naturgassparken*) på Ljøsøyna ved Rong i Øygarden kommune vest for Bergen[^norlights-what-we-do] [^miljodirektoratet-vedtak-lagring]. Ifølge Kartverkets matrikkel- og høydedata i [/references/northern-lights-entity-and-site.md](/references/northern-lights-entity-and-site.md) har anlegget følgende stedfestede egenskaper:

- **Matrikkel og koordinater**: Vegadressen **Ljøsøyvegen 97** er knyttet til gårdsnummer **241**, bruksnummer **194** (representasjonspunkt `60.554948°N, 4.886203°Ø` i `EPSG:4258`)[^kartverket-adresse-ljosoyvegen-97]. I Direktoratet for samfunnssikkerhet og beredskaps (DSB) saksbehandling av Fase 2-utvidelsen på Ljøsøyvegen 97 fremgår det at anleggs- og utvidelsesområdet også omfatter de tilgrensende bruksnumrene `241/180`, `241/237`, `241/238` og `241/257`[^dsb-utvidelse-fase2]. I Matrikkelen WFS er det registrert åtte bygningspunkter i nærområdet (blant annet bygningsnumrene `300835690`, `300835698`, `300835645` og `300835694` med status ferdigattestert `FA`)[^kartverket-matrikkel-wfs].
- **Terreng- og konstruksjonshøyder**: Planert kystnært industriareal ved bygningspunkt `300835690` (`60.55567°N, 4.88584°Ø`) har en terrenghøyde (`dtm1`) på **5,21 m o.h.** og en lokal bygnings-/overflatehøyde (`dom1`) på **10,26 m o.h.**[^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1] [^kartverket-matrikkel-wfs]. Denne lave kotehøyden ved sjøfronten gir direkte adkomst for dypgående gasstankskip, samtidig som terrengprofilen er sikkerhetskritisk ved eventuell lekkasje fordi kald CO₂-gass er tyngre enn luft og følger lavpunkter i terrenget[^norlights-feed-report]. Selve de vertikale mellomlagringstankene på tomten rager over **30 meter** over bakkenivå[^norlights-tanks-2025].
- **Integrert fjernstyring fra Sture og Oseberg A**: Mottaksterminalen i Energiparken har ikke et eget døgnbemannet lokalt prosesskontrollrom på selve tomten, men driftes som en integrert del av **Equinor Øygarden** (som samler Kollsnes prosessanlegg, Sture-terminalen og Northern Lights)[^havtil-tilsyn-rapport-2025]. Prosessanlegget på land fjernstyres fra kontrollrommet på **Sture-terminalen** i Øygarden, mens havbunnsinstallasjonene på Aurora-feltet styres og overvåkes via kraft- og signalkabel fra **Oseberg A**-plattformen i Nordsjøen[^equinor-nl-en] [^havtil-tilsyn-rapport-2025] [^norlights-cslf-2022].

---

## 3. Teknisk arkitektur langs hele verdikjeden

Infrastrukturen i Northern Lights binder sammen maritim bulktransport av nedkjølt, trykksatt flytende CO₂ (*liquefied CO₂*, LCO₂) med kontinuerlig rørledningseksport og brønninjeksjon uten behov for en dedikert offshoreplattform på lagringsfeltet[^ccsnorway-nl].

```mermaid
flowchart LR
    subgraph Fangst["Industrielle fangstanlegg (Norge og Europa)"]
        C1["Fangst, rensing (>= 99,81 mol-% CO₂) og kondensering"]
    end

    subgraph Maritim["Maritim transport (Flåte: 4 -> 8 skip)"]
        S1["LCO₂-skip (7 500 m³, ~15 barg / -26 °C, maks 19 barg / -35 °C)"]
    end

    subgraph LandDSB["Øygarden mottaksterminal — DSB-tilsyn (oppstrøms eksportpumpe)"]
        K1["Kai 1 og Kai 2 (lossearm og landstrøm i Fase 2)"]
        T1["Mellomlagringstanker (Fase 1: 12 stk. -> Fase 2: 21 stk., > 30 m høye)"]
        E1["Fordamper (trykk- og fasebalanse i tank)"]
    end

    subgraph LandHavtil["Øygarden eksporttrinn — Havtil-tilsyn (fra oppstrøms eksportpumpe)"]
        P1["Eksportpumper (trykkøkning mot 290 barg designtrykk)"]
        H1["Forvarmer / varmeveksler (over min. rørtemperatur)"]
        L1["Landfallstunnel (540 m, 24 tommer, utløp på 260 m dyp)"]
    end

    subgraph Sokkel["Kontinentalsokkel — EL001 Aurora (Havtil / Miljødirektoratet / Sodir)"]
        R1["Uisolert rørledning (100,4 km, 12 3/4 tommer, kapasitet ~5 Mtpa)"]
        U1["Havbunnsramme (~300 m vanndyp) og injeksjonsbrønner (2 -> 4 brønner)"]
        G1["Johansen-formasjonen (Dunlin-/Statfjordgruppene, ~2 600 m under havbunnen)"]
    end

    subgraph Styring["Fjernstyring og kraftforsyning"]
        CTRL1["Equinor Sture kontrollrom (integrert drift Øygarden)"]
        CTRL2["Oseberg A-plattform (umbilical med DC/FO og hydraulikk)"]
    end

    C1 --> S1 --> K1 --> T1
    E1 <--> T1
    T1 --> P1 --> H1 --> L1 --> R1 --> U1 --> G1
    CTRL1 -. "Prosesskontroll og overvåking" .-> LandDSB
    CTRL1 -. "Eksportstyring" .-> LandHavtil
    CTRL2 -. "Kraft, fiber (DC/FO) og hydraulikk" .-> U1
```

### 3.1 Maritim logistikk og spesialbygde LCO₂-skip

Valget av skipstransport fremfor faste rørledninger fra hver enkelt utslippskilde gjør mottaksterminalen i Øygarden tilgjengelig for industriaktører i hele Nord-Europa (seksjonen fra Østlandet til Øygarden utgjør alene rundt 700 km sjøvei)[^norlights-ship-design] [^ccsnorway-nl].

- **Tankdesign og metallurgi**: Skipene bygger på velprøvd LPG-tankskipsdesign, men fordi flytende CO₂ har vesentlig høyere tetthet enn LPG, er fartøyene utstyrt med to store, sylindriske trykktanker fremstilt i en spesialutviklet høyfast nikkellegert stålkvalitet med **50 mm** veggtykkelse og kuldeisolasjon[^norlights-ship-design].
- **Hoveddimensjoner og lastebetingelser**: Fartøyene i Fase 1-serien er bygget ved Dalian Shipbuilding Offshore Co., Ltd. (DSOC) og har en lastekapasitet på **7 500 m³** (tilsvarende om lag **8 000 tonn** flytende CO₂), total lengde på **130 meter** og bredde på **21 meter**[^norlights-cslf-2022] [^kline-northern-phoenix-2025]. Nominelle transportbetingelser i driftsbeskrivelsene ligger på rundt **15 barg** og **-26 °C** (*medium pressure*-konsept, også angitt som 13–18 barg ved likevektstemperatur rundt -30 °C), mens skipenes konstruksjonsmessige yttergrenser er **maksimalt 19 bar(g)** og **minimum -35 °C**[^norlights-cslf-2022] [^ccsnorway-nl] [^kline-northern-phoenix-2025].
- **Fremdrift og klimafotavtrykk**: Skipene benytter flytende naturgass (**LNG**) som hoveddrivstoff (med marin dieselolje, MDO, som pilotdrivstoff) kombinert med vindassistert **rotorseil** (*rotor sail*) og **luftsmøring** (*air lubrication*) under skroget for redusert friksjonsmotstand[^nl-carbon-footprint-2023] [^kline-northern-phoenix-2025]. En livsløpsanalyse fra Northern Lights JV beregner utslippene fra hele transport- og lagringskjeden til **0,026 tonn CO₂-ekvivalenter per tonn lagret CO₂** (3,32 Mt CO₂e sluppet ut ved lagring av 127,8 Mt CO₂), der skipstransporten står for **91 %** av kjedens egne klimagassutslipp[^nl-carbon-footprint-2023].
- **Flåtestatus (2024–2029)**: De tre første søsterskipene — **Northern Pioneer** (levert november 2024), **Northern Pathfinder** (levert desember 2024) og **Northern Phoenix** (levert 2. desember 2025) — driftes av *«K» Line Energy Shipping (UK) Limited* under certepartier med Kawasaki Kisen Kaisha, Ltd. («K» Line)[^kline-northern-phoenix-2025] [^miljodirektoratet-kvotetillatelse]. Med et fjerde bestilt skip i grunnflåten utvides flåten gjennom Fase 2 fra **fire til åtte dedikerte CO₂-skip**, der de nye fartøyene skal leveres i perioden **2028–2029**[^kline-northern-phoenix-2025] [^norlights-fase2-status-2026]. I miljøvurderingene for Fase 2 er det vurdert en kombinasjon av fartøy på **7 500 m³** og større fartøy på **12 000 m³**[^nl-carbon-footprint-2023] [^norlights-fase2-status-2026].

### 3.2 Mottakskai, mellomlagringstanker og prosessanlegg på land

Mottaksterminalen fungerer som en trykksatt buffermekanisme som konverterer diskontinuerlige skipslaster til en jevn, kontrollert væskestrøm ut i eksportrørledningen[^norlights-brochure] [^norlights-cslf-2022]:

1. **Kaianlegg og lossing**: Fase 1 omfatter én dypvannskai (**Jetty 1**) for fortøyning og lossing av LCO₂-skip[^norlights-cslf-2022]. I Fase 2 bygges en ny kai (**Jetty 2**) dimensjonert for større og hyppigere skipsanløp, utstyrt med anlegg for **landstrøm** til skip ved kai[^norlights-fase2-status-2026] [^dsb-utvidelse-fase2].
2. **Mellomlagringstanker**: I Fase 1 består tankparken av **12 vertikale trykktanker**[^nl-carbon-footprint-2023] [^dsb-utvidelse-fase2]. Den 31. juli 2025 ankom **9 nye lagertanker** av identisk design til Øygarden (produsert i Spania av IDESA og fraktet sjøveien), slik at terminalen i Fase 2 får totalt **21 lagertanker**[^norlights-tanks-2025] [^dsb-utvidelse-fase2]. Hver tank er over **30 meter** høy og har en nominell lagringskapasitet oppgitt av Northern Lights til **680 m³** (se kapittel 6.1 for dokumenterte volumavvik mellom nominelle og geometriske mål)[^norlights-tanks-2025] [^dsb-utvidelse-fase2].
3. **Fordamper (*evaporator*)**: Under eksport fra tankene benyttes en fordamper for å generere CO₂-damp som opprettholder trykk- og gass/væske-likevekten i mellomlagringstankene og hindrer trykkfall som ellers kunne utløst koking eller tørrisdannelse[^norlights-cslf-2022] [^norlights-feed-report].
4. **Eksportpumper og forvarmer (*heater*)**: Eksportpumpesystemet hever trykket fra mellomlagringsnivå til påkrevd rørlednings- og brønnhodetrykk, mens en varmeveksler/forvarmer varmer opp den flytende CO₂-strømmen slik at innløpstemperaturen holdes trygt over rørledningens minimum designtemperatur[^norlights-cslf-2022]. I Fase 2 installeres ekstra pumpekapasitet og en ny elektrisk transformatorstasjon (*substation*) på terminalen[^norlights-fase2-status-2026].

### 3.3 Landfall, eksportrørledning og havbunnsinstallasjoner

For å krysse kystsonen i Øygarden skånsomt og føre CO₂ frem til Aurora-feltet ble rørledningen allerede i Fase 1 dimensjonert for full Fase 2-kapasitet på rundt **5 millioner tonn CO₂ per år** basert på kost-nytte-analyser i forprosjektet[^regjeringen-opening-2024] [^norlights-feed-report]:

- **Retningsboret landfallstunnel**: Rørledningen går fra landanlegget gjennom en **540 meter** lang retningsboret tunnel med diameter **24 tommer**, som munner ut på havbunnen på **260 meters vanndyp**[^norlights-ia-2019].
- **Rørledningsspesifikasjoner**: Ifølge konsekvensutredningen (PUD/PAD Del II) har den uisolerte eksportrørledningen en nøyaktig lengde på **100,4 km** (ofte avrundet til 100 km eller 110 km i oversiktsdokumenter), en ytterdiameter på **12¾ tommer (323,9 mm)**, og en veggtykkelse på **17,5 mm** langs de første 7 km og **15,9 mm** på den resterende strekningen[^norlights-ia-2019] [^norlights-cslf-2022]. Designtrykket er **290 barg**, og minimum designtemperatur er **-30 °C** de første 7 km fra land og **-20 °C** videre utover[^norlights-ia-2019]. CO₂ transporteres i **énfase væsketilstand** hele veien til injeksjonsbrønnene[^norlights-cslf-2022]. Steinfylling for stabilisering og kryssing av eksisterende infrastruktur langs rør- og kabeltraséen utgjør rundt 34 000 m³ for selve rørledningen pluss vern ved Oseberg A og kabelkryssinger[^norlights-ia-2019].
- **Havbunnsramme og *umbilical* mot Oseberg A**: På Aurora-feltet på ca. **300 meters vanndyp** kobles eksportrørledningen til undervannsrammer og satellittbrønner (*Subsea Injection System*) med klargjorte tilkoblingspunkter for *step-out*-utvidelse[^norlights-cslf-2022]. Kraftforsyning, fiberoptisk kommunikasjon (*Direct Current / Fiber Optic*, `DC/FO`) og hydraulikk-/kontrollvæsker leveres via en undersjøisk kontrollkabel (*umbilical*) tilknyttet modifikasjoner på **Oseberg A**-plattformen[^norlights-cslf-2022] [^havtil-samtykke-bruk-2025].

### 3.4 Geologisk lagringskompleks: Utnyttelsestillatelse EL001 (Aurora)

Lagringslokaliteten **Aurora** omfattes av **Utnyttelsestillatelse EL001**, tildelt 11. januar 2019 som den første utnyttelsestillatelsen for CO₂-lagring på norsk kontinentalsokkel[^esa-storage-permit-2025] [^regjeringen-godkjenning-fase2-2025]:

- **Blokker og geografisk posisjon**: Lisensområdet dekker deler av blokkene `31/4`, `31/5`, `31/7`, `31/8` og `31/9` i den nordlige delen av Nordsjøen, sørvest for Troll-feltet (injeksjonsbrønnene ligger ca. **15 km vest for Troll Øst**)[^esa-storage-permit-2025] [^miljodirektoratet-kvotetillatelse].
- **Brønner i Fase 1 og Fase 2**: Etter at verifikasjonsbrønnen *Eos* ble boret i mars 2020 for å bekrefte reservoar- og takbergartsegenskaper[^norlights-what-we-do], boret riggen *Transocean Enabler* to injeksjonsbrønner i 2022: primærinjektor **31/5-A-7 AH** (`60°34'35,13'' N, 3°26'36,12'' Ø`) og beredskapsbrønn **31/5-C-1 H** (`60°30'48,51'' N, 3°28'12,11'' Ø`)[^havtil-samtykke-bruk-2025] [^esa-storage-permit-2025]. Fram til injeksjonsstart stod begge brønnene midlertidig innestengt med kontinuerlig barriereovervåking[^havtil-bronnintegritet-2025]. I Fase 2 økes antallet injeksjonsbrønner fra **to til fire**, kombinert med utvidet undervannsrørsystem på feltet[^regjeringen-godkjenning-fase2-2025] [^norlights-fase2-status-2026].
- **Stratigrafi og reservoarforhold**: CO₂ injiseres i en dyp salin akvifer i **Johansen-formasjonen**, mens selve det regulerte lagringskomplekset omfatter **Dunlin- og Statfjordgruppene** innenfor EL001, om lag **2 600 meter** under havbunnen (reservoartrykk ca. **200–300 bar** og reservoartemperatur ca. **100 °C**)[^esa-storage-permit-2025] [^miljodirektoratet-soknad-2023] [^norlights-cslf-2022]. Tilleggsutredningen for Fase 2 fra mars 2025 dokumenterer at økt trykkoppbygging og større CO₂-faner (*plume*) ved > 5 Mtpa fortsatt gir svært lav sannsynlighet for lekkasje til havbunnen via undergrunn eller brønner; noe injisert CO₂ ventes først å migrere horisontalt ut over dagens lisensgrense for EL001 **etter år 2100**, men forblir da innesluttet i den samme geologiske formasjonen under tette takbergarter[^el001-tilleggsutredning-2025].

### 3.5 Krav til kjemisk sammensetning og lastekvalitet

For å beskytte skipstanker i nikkelstål, landanlegg, karbonstålrørledning og injeksjonsbrønner mot korrosjon, hydratdannelse og tofaset oppførsel stiller Northern Lights langt strengere tekniske renhetskrav til mottatt flytende CO₂ enn det forurensningsregelverkets minimumsgrense på **96 % CO₂** krever[^norlights-cargo-spec] [^esa-storage-permit-2025] [^norlights-feed-report]:

| Komponent / parameter | Northern Lights teknisk lastespesifikasjon | Regulatorisk / metallurgisk betydning |
| :--- | :--- | :--- |
| **Karbondioksid (`CO₂`)** | **Minimum 99,81 mol-%** (balanse)[^norlights-cargo-spec] | Regulatorisk lagringstillatelse krever minimum **96 % CO₂**[^esa-storage-permit-2025]. |
| **Vann (`H₂O`)** | **≤ 30 ppm-mol**[^norlights-cargo-spec] | Hindrer fritt vann, hydrater og sterkt korrosiv karbonsyre i rør og tank[^norlights-feed-report]. |
| **Oksygen (`O₂`)** | **≤ 10 ppm-mol**[^norlights-cargo-spec] | Reduserer oksidasjons- og korrosjonsrisiko i rør og brønnkomplettering[^norlights-cargo-spec]. |
| **Svoveloksider (`SOx`) / Hydrogensulfid (`H₂S`)** | **≤ 10 ppm-mol** (`SOx`) / **≤ 1 ppm-mol** (`H₂S`)[^norlights-cargo-spec] | Forebygger surkorrosjon og helse-/materialrisiko[^norlights-cargo-spec]. |
| **Nitrogenoksider (`NOx`)** | **≤ 1,5 ppm-mol**[^norlights-cargo-spec] | Begrenser dannelse av salpetersyre og kryssreaksjoner med svovelkomponenter[^norlights-cargo-spec]. |
| **Aminer / Ammoniakk (`NH₃`)** | **≤ 10 ppm-mol** (aminer) / **≤ 10 ppm-mol** (`NH₃`)[^norlights-cargo-spec] | Kontrollerer medfølgende prosesskjemikalier fra aminbaserte fangstanlegg[^norlights-cargo-spec]. |
| **Ikke-kondenserbare gasser (`CO`, `CH₄`, `Ar`, `H₂`, `N₂`)** | `CO`, `CH₄`, `Ar` **≤ 100 ppm-mol**; `H₂`, `N₂` **≤ 50 ppm-mol**[^norlights-cargo-spec] | Forhøyet innhold øker damptrykket og påvirker faseoppførsel og pumpeenergi[^norlights-cargo-spec]. |
| **Glykoler (`MEG` / `TEG`) og `BTEX`** | `MEG`/`TEG` **≤ 0,2 ppm-mol**; `BTEX` **≤ 0,5 ppm-mol**[^norlights-cargo-spec] | Streng kontroll på sporstoffer og flyktige organiske forbindelser[^norlights-cargo-spec]. |
| **Alifatiske hydrokarboner (`C3+`) og partikler** | `C3+` **≤ 1 100 ppm-mol**; partikler/støv **≤ 1,0 μm**[^norlights-cargo-spec] | Beskytter ventiler, filtre, pumper og reservoarpermeabilitet[^norlights-cargo-spec]. |

---

## 4. Utbyggingsfaser, milepæler og kommersiell skalering (Fase 1 og Fase 2)

Utbyggingen av Northern Lights er strukturert i to hovedfaser: en statsstøttet pioner- og demonstrasjonsfase under Langskip (**Fase 1**) og en kommersielt finansiert skaleringsfase (**Fase 2**) som utnytter ledig rørledningskapasitet[^regjeringen-godkjenning-fase2-2025] [^norlights-fase2-status-2026].

| Dimensjon | Fase 1 (Langskip / Grunninvestering) | Fase 2 (Kommersiell ekspansjon) |
| :--- | :--- | :--- |
| **Årlig injeksjonskapasitet** | **1,5 millioner tonn CO₂/år** (37,5 Mt over 25 år)[^esa-storage-permit-2025] | **Minst 5,0 millioner tonn CO₂/år** (mer enn tredobling)[^regjeringen-godkjenning-fase2-2025] [^norlights-fase2-status-2026] |
| **Finansieringsmodell** | Kostnadsdeling og inntil 10 års driftstilskudd fra den norske stat under Langskip[^regjeringen-opening-2024] [^regjeringen-driftsfase-2025] | **7,5 mrd. NOK** kommersiell investering inkl. **131 mill. EUR** fra EU (`CEF Energy`), **uten norsk statsstøtte**[^regjeringen-godkjenning-fase2-2025] [^norlights-fid-fase2-2025] |
| **Viktige vedtaks- og driftsmilepæler** | Byggestart jan. 2021; åpnet sept. 2024; første testlast mai 2025; **første injeksjon aug. 2025**; driftsfase bekreftet **1. okt. 2025**[^norlights-brochure] [^regjeringen-opening-2024] [^equinor-nl-en] [^regjeringen-driftsfase-2025] | FID **27. mars 2025**; PUD levert 1. apr. 2025 og godkjent **17. juni 2025**; byggestart i Øygarden aug. 2025; planlagt drift **2028**[^norlights-fid-fase2-2025] [^regjeringen-pud-fase2-2025] [^regjeringen-godkjenning-fase2-2025] [^norlights-fase2-status-2026] |
| **Kaianlegg i Øygarden** | 1 mottakskai (**Jetty 1**)[^norlights-cslf-2022] | Ny mottakskai (**Jetty 2**) med landstrømanlegg til skip[^dsb-utvidelse-fase2] [^norlights-fase2-status-2026] |
| **Mellomlagringstanker på land** | **12 vertikale trykktanker** (> 30 m høye)[^nl-carbon-footprint-2023] [^dsb-utvidelse-fase2] | **+ 9 nye identiske trykktanker** (ankommet Øygarden 31. juli 2025) → **21 tanker totalt**[^norlights-tanks-2025] [^dsb-utvidelse-fase2] |
| **Prosess- og kraftinfrastruktur** | Eksportpumper, fordamper og forvarmer for 1,5 Mtpa[^norlights-cslf-2022] | Økt pumpekapasitet og ny elektrisk transformatorstasjon (*substation*)[^norlights-fase2-status-2026] |
| **Eksportrørledning** | **100,4 km**, 12¾ tommer, allerede dimensjonert for ~5 Mtpa[^norlights-ia-2019] [^regjeringen-opening-2024] | Samme hovedrørledning fra land; utvidet undervannsrørsystem på feltet[^nl-carbon-footprint-2023] [^norlights-fase2-status-2026] |
| **Injeksjonsbrønner på Aurora** | **2 brønner**: `31/5-A-7 AH` (hovedinjektor) og `31/5-C-1 H` (beredskap)[^havtil-samtykke-bruk-2025] | **4 brønner** (+ 2 nye injeksjonsbrønner)[^regjeringen-godkjenning-fase2-2025] [^norlights-fase2-status-2026] |
| **Dedikert skipsflåte** | **4 LCO₂-skip** på 7 500 m³ (3 første levert nov. 2024 – des. 2025)[^norlights-fase2-status-2026] [^kline-northern-phoenix-2025] | Utvides fra **4 til 8 LCO₂-skip** (levering av nybygg i 2028–2029)[^norlights-fase2-status-2026] |
| **Kontraherte industrikunder** | **Heidelberg Materials** (Brevik), **Hafslund Celsio** (Oslo), **Yara** (Nederland), **Ørsted** (Danmark)[^regjeringen-godkjenning-fase2-2025] | Ytterligere kommersielle kunder utløst av avtale med **Stockholm Exergi** (Sverige, inntil 0,9 Mt biogen CO₂/år)[^regjeringen-godkjenning-fase2-2025] [^norlights-fid-fase2-2025] |

### Operasjonell status per 2025–2026

Etter at mottaksterminalen i Øygarden ble markert ferdigstilt i september 2024, mottok anlegget den første testlasten med flytende CO₂ fra sementfabrikken i Brevik i mai 2025, og i **august 2025** ble de første CO₂-volumene injisert og permanent lagret i Aurora-reservoaret[^regjeringen-opening-2024] [^regjeringen-driftsfase-2025] [^equinor-nl-en]. Energidepartementets ferdigstillelsesbekreftelse per **1. oktober 2025** markerte den kontraktsmessige overgangen til ordinær driftsfase for Fase 1[^regjeringen-driftsfase-2025]. Parallelt pågår byggearbeidene for Fase 2 for fullt på Ljøsøyvegen 97 etter anleggsstart i august 2025 — med arbeider på Kai 2, fundamenter for de ni leverte IDESA-tankene og ny transformatorstasjon på land — mens Miljødirektoratet i mars 2026 sendte søknaden om installering og klargjøring av ny undervannsinfrastruktur på Aurora-feltet på offentlig høring[^norlights-tanks-2025] [^norlights-fase2-status-2026] [^miljodirektoratet-fase2-subsea-2026].

---

## 5. Regulatorisk rammeverk, myndighetsgrenser og sikkerhetsstyring

Fordi Northern Lights krysser grensesnittet mellom skipsfart, landbasert prosessindustri og undersjøisk reservoarutnyttelse på kontinentalsokkelen, reguleres verdikjeden av et sammensatt regelverk der bindende forskriftsplikter er fordelt mellom flere fagmyndigheter.

| Myndighet | Hjemmelsgrunnlag (bindende regelverk) | Ansvarsområde og sentrale vedtak for Northern Lights |
| :--- | :--- | :--- |
| **Energidepartementet** og **Sokkeldirektoratet** | **CO₂-lagringsforskriften** (`sf-20141205-1517`, [/references/co2-lagringsforskriften.md](/references/co2-lagringsforskriften.md))[^lovdata-co2-lagringsforskriften] | Statlig ressursforvaltning (§ 1-2), utpeking av operatør (§ 1-8), tildeling av utnyttelsestillatelse **EL001** (§ 4-1, jan. 2019), godkjenning av PUD for Fase 1 (2021) og Fase 2 (17. juni 2025)[^lovdata-co2-lagringsforskriften] [^regjeringen-godkjenning-fase2-2025] [^el001-tilleggsutredning-2025]. |
| **Direktoratet for samfunnssikkerhet og beredskap (DSB)** | *Brann- og eksplosjonsvernloven*, **forskrift om håndtering av farlig stoff** (§ 17 fjerde ledd) og **storulykkeforskriften** (`sf-20160603-0569`, [/references/storulykkeforskriften.md](/references/storulykkeforskriften.md))[^dsb-samtykke-2024] [^havtil-tilsyn-rapport-2025] [^lovdata-storulykkeforskriften] | Sikkerhet ved håndtering og mellomlagring av CO₂ **på land frem til oppstrøms eksportpumpe**[^havtil-veiledning-co2-sikkerhet]. Samtykke til bygging (15.04.2021), samtykke til idriftsettelse (13.12.2024) og behandling av Fase 2-utvidelse med risikokonturer[^dsb-samtykke-2024] [^dsb-utvidelse-fase2]. |
| **Havindustritilsynet (Havtil)** | **CO₂-sikkerhetsforskriften** (`forskrift 25. feb. 2020 nr. 186`)[^lovdata-co2-sikkerhetsforskriften] | Sikkerhet og arbeidsmiljø **fra oppstrøms eksportpumpe på land og nedstrøms til utløpet av injeksjonsrøret i CO₂-brønnen**, inkl. kontrollkabler mot Oseberg[^havtil-veiledning-co2-sikkerhet] [^havtil-samtykkebrev-2025]. Samtykke til bruk gitt 05.05.2025 (§ 12 fjerde ledd bokstav a)[^havtil-samtykkebrev-2025]. |
| **Miljødirektoratet** (med **ESA**-notifikasjon) | *Forurensningsloven* (§ 11), **forurensningsforskriften kapittel 35** (CCS-direktivet `2009/31/EF`) og *klimakvoteforskriften*[^miljodirektoratet-vedtak-lagring] [^miljodirektoratet-kvotetillatelse] [^esa-storage-permit-2025] | Injeksjons- og lagringstillatelse (37,5 Mt over 25 år, vedtak des. 2022 og ESA-uttalelse 09.04.2025), overvåkingsplan, plan for utbedrende tiltak, etterdrift, finansiell sikkerhet og EU ETS-kvotetillatelse for Aurora inkl. skip i norsk farvann[^miljodirektoratet-vedtak-lagring] [^esa-storage-permit-2025] [^miljodirektoratet-kvotetillatelse]. |

### 5.1 Ressursforvaltning på kontinentalsokkelen (`CO₂-lagringsforskriften`)

Etter **CO₂-lagringsforskriften** ([/references/co2-lagringsforskriften.md](/references/co2-lagringsforskriften.md)) har den norske stat eiendomsrett og eksklusiv forvaltningsrett til undersjøiske reservoarer på kontinentalsokkelen for lagring av CO₂ (§ 1-2), og ingen andre enn staten kan drive leting, utnyttelse eller rørtransport uten tillatelser og samtykker gitt i medhold av forskriften (§ 1-4)[^lovdata-co2-lagringsforskriften]. Kongen i statsråd tildeler utnyttelsestillatelse med geografisk og stratigrafisk avgrensning (§ 4-1), mens departementet utpeker én ansvarlig operatør for hver lagringslokalitet (§ 1-8)[^lovdata-co2-lagringsforskriften]. Egnetheten til et lagringskompleks må dokumenteres gjennom karakterisering og risikovurdering etter kriteriene i forskriftens vedlegg 1 (§ 1-10)[^lovdata-co2-lagringsforskriften]. Merk at maritim transport av CO₂ i bulk på skip faller utenfor CO₂-lagringsforskriftens krav til konsekvensutredning, PUD og PAD, og reguleres av alminnelig sjøfarts- og flaggstatsregelverk[^norlights-ia-2019] [^lovdata-co2-sikkerhetsforskriften].

### 5.2 Det fysiske myndighetsskillet i Øygarden: DSB vs. Havindustritilsynet

Et sentralt forvaltningsrettslig og teknisk grensesnitt går tvers gjennom prosesskjeden på mottaksterminalen i Øygarden:

- **Grensesnitt oppstrøms eksportpumpen**: I Havindustritilsynets veiledning til *CO₂-sikkerhetsforskriften* (som gir utfyllende, ikke-bindende tolkningsveiledning til forskriftens virkeområdebestemmelse) fastslås det at myndighetsansvaret for håndtering og mellomlagring av CO₂ på land tilligger **DSB**, mens **Havindustritilsynet** har tilsynsansvaret fra **oppstrøms eksportpumpen** og nedstrøms gjennom eksportrørledningen frem til **utløpet av CO₂-brønnens injeksjonsrør**[^havtil-veiledning-co2-sikkerhet].
- **DSBs samtykker og risikokonturer på land**: DSB regulerer mottaks- og mellomlagringsanlegget etter *brann- og eksplosjonsvernloven* og det bindende samtykkekravet i **forskrift om håndtering av farlig stoff § 17 fjerde ledd**[^dsb-samtykke-2024] [^havtil-tilsyn-rapport-2025]. DSB ga Equinor ASA samtykke til bygging 15. april 2021 og ga samtykke til idriftsettelse av mottaksanlegget 13. desember 2024[^dsb-samtykke-2024]. Ved saksbehandlingen av Fase 2-utvidelsen på Ljøsøyvegen 97 krever DSB oppdaterte kvantitative risikovurderinger og kartfestede **risikokonturer** for individuell risiko rundt anlegget utarbeidet etter DSBs rådgivende retningslinjer for kvantitative risikovurderinger[^dsb-utvidelse-fase2].
- **Havindustritilsynets samtykker og tilsyn i 2025**: Med hjemmel i **CO₂-sikkerhetsforskriften § 12 fjerde ledd bokstav a** ga Havtil 5. mai 2025 Northern Lights JV DA bindende samtykke til å ta i bruk havbunnsinnretninger, brønnene `31/5-A-7 AH` og `31/5-C-1 H`, eksportrørledning, injeksjonssystem og kontrollkabler/modifikasjoner på Oseberg[^havtil-samtykkebrev-2025]. Høsten 2025 gjennomførte Havtil to sentrale tilsyn:
  1. **Tilsyn med brønnintegritet (29.–30. oktober 2025)**: Verifikasjon av tekniske, operasjonelle og organisatoriske barrierer samt vedlikeholdsstyring for de to Aurora-brønnene etter perioden som midlertidig innestengte brønner[^havtil-bronnintegritet-2025].
  2. **Felles oppstartstilsyn med DSB i Øygarden og på Sture (10.–11. november 2025)**: Verifikasjon av hvordan Northern Lights JV og TSP Equinor ivaretar operatøransvar, prosessikkerhet, vedlikehold og barrierestyring i den integrerte driftsmodellen for Equinor Øygarden[^havtil-tilsyn-rapport-2025]. Havtil påviste **ingen forskriftsavvik**, men identifiserte **tre forbedringspunkter**: (1) varsling og rapportering av fare- og ulykkessituasjoner til tilsynsmyndighetene, (2) oppfølging av ferdigstillelse (*commissioning*) før oppstart, og (3) oppfølging av forutsetninger for bruk, med frist til 23. januar 2026 for selskapets tilbakemelding[^havtil-tilsyn-html-2025]. DSB utarbeidet egen rapport for sitt myndighetsområde etter brann- og eksplosjonsvernloven[^havtil-tilsyn-rapport-2025].

### 5.3 Fysikalske CO₂-farer og forholdet til storulykkeforskriften

Sikkerhetsdesignet ved Øygarden-terminalen styres av de fysikalske egenskapene til komprimert og nedkjølt CO₂ slik disse er kartlagt i prosjektets FEED- og HAZID/HAZOP-analyser[^norlights-feed-report]:

- **Kvelning, nevrologisk effekt og terrengspredning**: CO₂ er ikke klassifisert som et akutt giftig stoff i kjemikalieregelverket, men gir alvorlig nevrologisk påvirkning på mennesker og er direkte livstruende ved forhøyede konsentrasjoner lenge før oksygenfortrengningen alene blir kritisk[^norlights-feed-report]. Siden CO₂-gass har høyere tetthet enn luft, vil et større utslipp synke ned (*slumping*) og følge terrengets lavpunkter[^norlights-feed-report].
- **Tørrisdannelse, kuldesjokk og tilstopping**: Ved brå trykkavlastning av flytende CO₂ mot atmosfæretrykk dannes fast CO₂ (**tørris**), og gasskyen fra sublimering kan nå temperaturer under **-78,5 °C**[^norlights-feed-report]. Dette gir risiko for alvorlige frostskader på personell, lavtemperatursprøbrudd i stålkonstruksjoner og tilstopping av rør og sikkerhetsventiler (`PSV`) med fast tørris[^norlights-feed-report].
- **Grensesnitt mot storulykkeforskriften**: **Storulykkeforskriften** (`sf-20160603-0569`, [/references/storulykkeforskriften.md](/references/storulykkeforskriften.md)) pålegger virksomheter der farlige kjemikalier forekommer over fastsatte terskelmengder bindende plikter til systematisk storulykkeforebygging (§ 4, § 7), melding til DSB (§ 6), sikkerhetsrapport (§ 9), intern beredskapsplan (§ 11), elektronisk informasjon til allmennheten (§ 12) og vurdering av **dominoeffekter** der nærliggende virksomheter kan øke sannsynligheten for eller konsekvensene av en storulykke (§ 8), under samordnet tilsyn fra DSB, Arbeidstilsynet, Miljødirektoratet, Havtil og NSO (§ 5)[^lovdata-storulykkeforskriften]. Fordi ren CO₂ ikke er klassifisert som brannfarlig eller akutt giftig kjemikalie i kjemikalieregelverket, er DSBs offentliggjorte samtykker for mottaksanlegget i Øygarden hjemlet direkte i *forskrift om håndtering av farlig stoff § 17 fjerde ledd*[^norlights-feed-report] [^dsb-samtykke-2024]. Samtidig opererer anlegget innenfor den integrerte drifts- og beredskapsmodellen til **Equinor Øygarden** sammen med storulykkevirksomhetene på Sture og Kollsnes[^havtil-tilsyn-rapport-2025] (se punkt 6.2 om verifikasjon av eventuell selvstendig meldeplikt for hjelpekjemikalier).

### 5.4 Ytre miljø, EØS-kontroll og klimakvoter (Miljødirektoratet og ESA)

- **Lagringstillatelse etter forurensningsloven**: Med hjemmel i *forurensningsloven § 11* jf. **forurensningsforskriften kapittel 35** (som sammen med CO₂-lagringsforskriften gjennomfører EUs CCS-direktiv `2009/31/EF` i EØS-retten) fattet Miljødirektoratet 9. desember 2022 vedtak om tillatelse til injeksjon og lagring av inntil **1,5 millioner tonn CO₂ per år i 25 år** (totalt **37,5 Mt**) på Aurora-feltet, med krav til godkjent overvåkingsplan, plan for utbedrende tiltak (*corrective measures*), foreløpig etterdriftsplan og tredjepartsavtaler for beredskapsbistand[^miljodirektoratet-vedtak-lagring] [^esa-storage-permit-2025].
- **Finansiell sikkerhetsstillelse og ESA-uttalelse (april 2025)**: I tråd med CCS-direktivet artikkel 10(1) og etter en instruks fra Klima- og miljødepartementet 25. oktober 2024 om vilkår for finansiell sikkerhetsstillelse, ble oppdatert utkast til lagringstillatelse forelagt **EFTAs overvåkningsorgan (ESA)**, som avga sin formelle uttalelse 9. april 2025 før injeksjonsoppstarten i august 2025[^esa-storage-permit-2025] [^esa-opinion-mmdir-2025] [^equinor-nl-en].
- **Klimakvoteplikt (EU ETS)**: Miljødirektoratet har utstedt egen tillatelse til kvotepliktige utslipp av klimagasser og godkjent overvåkingsplan for *Aurora* etter *klimakvoteforskriften*[^miljodirektoratet-kvotetillatelse]. Kvotetillatelsen definerer anlegget helhetlig slik at den omfatter landanlegget i Øygarden, rørledningen, injeksjonsbrønnene, lagerkomplekset samt CO₂-skipene *Northern Pioneer* og *Northern Pathfinder* ved transport i norsk farvann[^miljodirektoratet-kvotetillatelse].

---

## 6. Dokumenterte kildeavvik og åpne verifikasjonspunkter før Stage 2

I samsvar med OKF v0.3-kravene til etterprøvbarhet sammenstilles her alle identifiserte tall- og begrepsavvik mellom primærkildene, etterfulgt av åpne punkter som anbefales kontrollert ved menneskelig gjennomgang (*Intermission* / `cli:verify`) før videre manus- og kursproduksjon i Stage 2.

### 6.1 Dokumenterte kildeavvik

1. **Mellomlagringstankenes kapasitet i Øygarden (Fase 1 og Fase 2)**:
   - Northern Lights' pressemelding ved ankomsten av Fase 2-tankene (juli 2025) og CCS Norway oppgir at hver enkelt tank har en lagringskapasitet på **680 m³**[^norlights-tanks-2025] [^ccsnorway-nl], noe som matematisk tilsvarer `8 160 m³` for 12 tanker i Fase 1 og `14 280 m³` for 21 tanker i Fase 2.
   - Northern Lights JVs livsløpsstudie (2023) oppgir samlet kapasitet for de 12 Fase 1-tankene til **7 500 m³**, tilsvarende nyttbart mottaksvolum for én full skipslast på 7 500 m³[^nl-carbon-footprint-2023].
   - DSBs offentlige høringsdokument for Fase 2-utvidelsen på Ljøsøyvegen 97 oppgir derimot at eksisterende anlegg (12 tanker) har en kapasitet på **8 750 m³**, og at de 9 nye tankene øker kapasiteten med ca. **6 550 m³** til totalt ca. **15 300 m³**[^dsb-utvidelse-fase2]. Avviket gjenspeiler trolig forskjellen mellom geometrisk bruttovolum i DSBs risikoberegninger (~729 m³ per tank), nominelt tankvolum (680 m³) og operasjonelt buffervolum (7 500 m³).
2. **Eksportrørledningens lengde og diameter**:
   - Konsekvensutredningen (PUD/PAD Del II) dokumenterer eksakt prosjektert lengde på **100,4 km** og ytterdiameter **12¾ tommer (323,9 mm)**[^norlights-ia-2019].
   - Northern Lights' brosjyrer, nettsider og LCA-studie bruker avrundede verdier på **100 km** og **12 tommer** (mens selskapets CSLF-presentasjon fra juni 2022 skriver **12¼ tommer**)[^norlights-brochure] [^nl-carbon-footprint-2023] [^norlights-cslf-2022].
   - Energidepartementets pressemelding fra åpningen i september 2024 og CCS Norway oppgir lengden til **110 kilometer**[^regjeringen-opening-2024] [^ccsnorway-nl].
3. **Reservoardybde for Aurora (EL001)**:
   - Energidepartementet og Northern Lights oppgir konsekvent **2 600 meter** under havbunnen[^regjeringen-opening-2024] [^norlights-what-we-do], mens Equinors engelskspråklige prosjektside oppgir **2 500 meter** under havbunnen[^equinor-nl-en] (og eldre konseptskisser angir et generelt intervall på 2 000–3 000 m)[^norlights-cslf-2022].
4. **Trykk og temperatur for flytende CO₂ på skip**:
   - Northern Lights og CCS Norway oppgir nominelle operasjonelle transportbetingelser til **15 barg og -26 °C** (eventuelt 13–15 barg eller 13–18 barg ved ca. -30 °C)[^norlights-cslf-2022] [^ccsnorway-nl].
   - Skipsrederiet «K» Line oppgir fartøyenes konstruksjonsmessige yttergrenser (*cargo transport conditions*) til **maksimalt 19 bar(g)** og **minimum -35 °C**[^kline-northern-phoenix-2025].
5. **Foretaksbetegnelse og matrikkelavgrensning i offentlige dokumenter**:
   - Brønnøysundregistrene, Sokkeldirektoratet, Havtil og Miljødirektoratet registrerer selskapet som **NORTHERN LIGHTS JV DA** (`926655779`)[^brreg-enhet-nl-jv] [^sodir-el001-factpages] [^havtil-samtykke-bruk-2025] [^miljodirektoratet-vedtak-lagring], mens DSBs nettkunngjøring fra 13. desember 2024 feilaktig bruker betegnelsen *«Northern Lights JV ASA»*[^dsb-samtykke-2024] og Energidepartementets pressemelding 29. oktober 2025 skriver *«Northern Lights JV AS»*[^regjeringen-driftsfase-2025].
   - Kartverkets adressesøk knytter representasjonspunktet for Ljøsøyvegen 97 til `gnr. 241, bnr. 194`[^kartverket-adresse-ljosoyvegen-97], mens DSBs Fase 2-høring for samme adresse lister utbyggingsparsellene `gnr./bnr. 241/180, 241/237, 241/238 og 241/257`[^dsb-utvidelse-fase2].

### 6.2 Åpne punkter og evidenshull for avklaring ved Intermission

- **Selvstendig klassifisering etter storulykkeforskriften**: Mens DSBs samtykker for mottaksanlegget er hjemlet i *forskrift om håndtering av farlig stoff § 17 fjerde ledd*[^dsb-samtykke-2024], fremgår det ikke eksplisitt av åpne kilder om `NORTHERN LIGHTS JV DA AVD RONG` (`935493161`) også er selvstendig melde- eller sikkerhetsrapportpliktig etter *storulykkeforskriften* § 6 eller § 9 på grunn av hjelpekjemikalier (f.eks. kjølemedier i prosessanlegget), eller om forskriften kun berører anlegget gjennom samordnet beredskap og dominovurderinger (§ 8) mot omkringliggende virksomheter i Equinor Øygarden.
- **Akkumulert injisert CO₂-tonnasje i driftsfasen (august 2025 – desember 2026)**: Det foreligger verifisert dokumentasjon på oppstart av injeksjon i august 2025 og overgang til formell driftsfase 1. oktober 2025[^equinor-nl-en] [^regjeringen-driftsfase-2025], men eksakt akkumulert injisert tonnasje per fjerde kvartal 2026 er ikke publisert i de åpne myndighetskildene som er innhentet her.
- **Sluttvedtak for Fase 2-enkeltløyver i 2026 og brønnbetegnelser**: Miljødirektoratets høring om installering og klargjøring av undervannsinfrastruktur for Fase 2 (publisert 13. mars 2026)[^miljodirektoratet-fase2-subsea-2026], DSBs sluttvedtak om samtykke til Fase 2-tankutvidelsen[^dsb-utvidelse-fase2], samt offisielle brønnbanebetegnelser for de to nye Fase 2-injeksjonsbrønnene på Aurora bør sjekkes mot ferskeste postjournal/tillatelsesvedtak ved revidering.
- **Endelig lastekapasitet for nybygg nr. 5–8 i skipsflåten**: De tre første leverte fartøyene har verifisert kapasitet på 7 500 m³[^kline-northern-phoenix-2025], og Northern Lights har bekreftet at flåten utvides fra fire til åtte skip med levering i 2028–2029 for «større og hyppigere skipninger»[^norlights-fase2-status-2026], men eksakt kubikkapasitet og skipsnavn for de fire nye Fase 2-skipene er ikke spesifisert i de åpne pressemeldingene.

<!-- okf:adjudications-start -->
> **Intermission Adjudications**
> - **[CHECK LATER]** Mellomlagringstankenes kapasitet i Øygarden (Fase 1 og Fase 2)
> - **[CHECK LATER]** Eksportrørledningens lengde og diameter
> - **[CHECK LATER]** Reservoardybde for Aurora (EL001)
> - **[CHECK LATER]** Trykk og temperatur for flytende CO₂ på skip
> - **[RESOLVED]** Foretaksbetegnelse og matrikkelavgrensning i offentlige dokumenter: `926655779`
> - **[CHECK LATER]** Selvstendig klassifisering etter storulykkeforskriften
> - **[CHECK LATER]** Akkumulert injisert CO₂-tonnasje i driftsfasen (august 2025 – desember 2026)
> - **[CHECK LATER]** Sluttvedtak for Fase 2-enkeltløyver i 2026 og brønnbetegnelser
> - **[CHECK LATER]** Endelig lastekapasitet for nybygg nr. 5–8 i skipsflåten
<!-- okf:adjudications-end -->

[^regjeringen-opening-2024]: A Historic Breakthrough for CO2 Management - regjeringen.no
[^norlights-what-we-do]: What we do - Northern Lights
[^regjeringen-godkjenning-fase2-2025]: CO₂ storage capacity for Northern Lights to be expanded - regjeringen.no
[^regjeringen-driftsfase-2025]: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
[^brreg-enhet-nl-jv]: Brønnøysundregistrene — NORTHERN LIGHTS JV DA (926655779)
[^miljodirektoratet-vedtak-lagring]: Vedtak om tillatelse til injeksjon og lagring av CO2 – Northern Lights JV DA - Miljødirektoratet
[^ccsnorway-nl]: CO2 transport and storage | The Northern Lights project - CCS Norway
[^sodir-el001-factpages]: CO2 Storage: EL001 - Factpages - Norwegian Offshore Directorate (via factpages.sodir.no)
[^havtil-samtykke-bruk-2025]: Northern Lights – consent for use - Havtil
[^brreg-underenhet-rong]: Brønnøysundregistrene — NORTHERN LIGHTS JV DA AVD RONG (935493161)
[^norlights-tanks-2025]: Northern Lights expansion of Phase 2: New storage tanks arrived - Northern Lights
[^havtil-tilsyn-rapport-2025]: Rapport etter tilsyn – Oppstart av CO2-anlegg i Øygarden - Havtil
[^esa-opinion-mmdir-2025]: ESA opinion on Draft Storage Permit - Miljødirektoratet
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Adressesøk — Ljøsøyvegen 97, Øygarden (4626)
[^dsb-utvidelse-fase2]: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
[^kartverket-matrikkel-wfs]: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1) — Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1) — Ljøsøyvegen 97, Øygarden
[^norlights-feed-report]: Northern Lights FEED Report - RE-PM673-00057
[^equinor-nl-en]: The Northern Lights project - Equinor
[^norlights-cslf-2022]: Northern Lights – Presentation and status update CSLF – 27.06.2022
[^norlights-ship-design]: What it takes to ship CO2 - Northern Lights
[^kline-northern-phoenix-2025]: Delivery of Liquefied CO2 Carrier NORTHERN PHOENIX to Northern Lights - Kawasaki Kisen Kaisha, Ltd. (via kline.co.jp)
[^nl-carbon-footprint-2023]: Carbon footprint of the Northern Lights JV CO2 transport and storage value chain
[^miljodirektoratet-kvotetillatelse]: Tillatelse til kvotepliktige utslipp av klimagasser for Aurora
[^norlights-fase2-status-2026]: Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity - Northern Lights
[^norlights-brochure]: Accelerating decarbonisation | Northern Lights
[^norlights-ia-2019]: Receiving and permanent storage of CO2 - Plan for development, installation and operation Part II - Impact Assessment - Northern Lights
[^esa-storage-permit-2025]: EFTA Surveillance Authority Decision on Draft Storage Permit (EL001)
[^havtil-bronnintegritet-2025]: Tilsynsrapport (bokmål) – Brønnintegritet Aurorafeltet - Havtil
[^miljodirektoratet-soknad-2023]: Northern Lights søker om tillatelse til injeksjon og lagring av CO2 - miljodirektoratet.no
[^el001-tilleggsutredning-2025]: EL001 – Tilleggsutredning for Northern Lights
[^norlights-cargo-spec]: Table 1 – Quality Specifications for the Cargo (liquefied CO2)
[^norlights-fid-fase2-2025]: Northern Lights is expanding capacity through commercial agreement - Northern Lights
[^regjeringen-pud-fase2-2025]: Mottok utbyggingsplan for utvidelse av Northern Lights - regjeringen.no
[^miljodirektoratet-fase2-subsea-2026]: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
[^lovdata-co2-lagringsforskriften]: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen
[^dsb-samtykke-2024]: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
[^lovdata-storulykkeforskriften]: Forskrift om tiltak for å forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer (storulykkeforskriften)
[^havtil-veiledning-co2-sikkerhet]: Veiledning til forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av CO2 - Havtil
[^lovdata-co2-sikkerhetsforskriften]: Forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av CO2 på kontinentalsokkelen - Lovdata (via faolex.fao.org)
[^havtil-samtykkebrev-2025]: Brev til Northern Lights med samtykke til bruk - Havtil
[^havtil-tilsyn-html-2025]: Northern Lights – start-up of CO2 facility - Havtil
