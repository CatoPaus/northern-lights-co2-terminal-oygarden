---
type: Research Concept
title: "Northern Lights CO₂-mottaksterminal i Øygarden: teknisk arkitektur, Fase 1 og Fase 2, regelverk og HMS"
description: Kildeverifisert teknisk, operasjonell og regulatorisk analyse av Northern Lights JV DAs mottaksterminal for flytende CO₂ i Øygarden, rørtransport og permanent geologisk lagring i Aurora-reservoaret (EL001) gjennom Fase 1 og Fase 2.
tags: [northern-lights, oygarden, langskip, ccs, co2-lagringsforskriften, hms]
status: stable
generated: { by: icm-stage1/gemini-4-carbon, at: 2026-12-14T11:32:02Z }
verified:
  - { by: human:Cato-Paus-Skrede, at: 2026-12-14T11:35:28Z }
stale_after: 2027-01-13T11:32:02Z
sources:
  - id: brreg-northern-lights-sub
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/935493161
    title: Brønnøysundregistrene — Underenhet NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
    mime_type: application/json
    retrieved_at: 2026-12-14T11:32:02Z
  - id: brreg-northern-lights-main
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/926655779
    title: Brønnøysundregistrene — Hovedenhet NORTHERN LIGHTS JV DA (926 655 779)
    mime_type: application/json
    retrieved_at: 2026-12-14T11:32:02Z
  - id: kartverket-adresse-ljosoyvegen-97
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97&kommunenummer=4626
    title: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
    mime_type: application/json
    retrieved_at: 2026-12-14T11:32:02Z
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=4.882203,60.552448,4.890203,60.557448,CRS:84&count=20
    title: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97-området
    mime_type: application/xml
    retrieved_at: 2026-12-14T11:32:02Z
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.555667&ost=4.885845
    title: Kartverket Høydedata DTM1 (terrenghøyde) — Northern Lights Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-14T11:32:02Z
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.555667&ost=4.885845
    title: Kartverket Høydedata DOM1 (overflatehøyde) — Northern Lights Øygarden
    mime_type: application/json
    retrieved_at: 2026-12-14T11:32:02Z
  - id: lovdata-co2-lagringsforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf-20141205-1517.xml
    title: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen (Lovdata offentlige data)
    mime_type: application/xml
    retrieved_at: 2026-12-14T11:32:02Z
  - id: lovdata-storulykkeforskriften
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2#sf-20160603-0569.xml
    title: Forskrift om tiltak for å forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer (storulykkeforskriften) (Lovdata offentlige data)
    mime_type: application/xml
    retrieved_at: 2026-12-14T11:32:02Z
  - id: regjeringen-aapning-2024
    resource: https://www.regjeringen.no/no/aktuelt/et-historisk-gjennombrudd-for-co2-handtering/id3054757/
    title: Et historisk gjennombrudd for CO2-håndtering - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2024-10-04T10:10:02Z
  - id: regjeringen-fase2-2025
    resource: https://www.regjeringen.no/no/aktuelt/co2-lagringskapasiteten-for-northern-lights-utvides/id3109437/
    title: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-06-17T08:00:22Z
  - id: regjeringen-driftsfase-2025
    resource: https://www.regjeringen.no/no/aktuelt/northern-lights-anleggene-ferdigstilt-og-i-driftsfase/id3131194/
    title: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-10-29T14:34:28Z
  - id: norlights-what-we-do
    resource: https://norlights.com/who-we-are/what-we-do/
    title: What we do - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2026-11-23T13:24:42Z
  - id: norlights-green-light-2025
    resource: https://norlights.com/news/green-light-for-co2-injection-and-storage/
    title: Green light for CO2 injection and storage - Northern Lights
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-05-06T07:45:37Z
  - id: norlights-completion-2025
    resource: https://norlights.com/news/northern-lights-jv-receives-confirmation-of-completion/
    title: Northern Lights JV receives confirmation of completion
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-10-30T08:32:52Z
  - id: norlights-phase2-2026
    resource: https://norlights.com/news/northern-lights-phase-2-expanding-europes-co%E2%82%82-storage-capacity/
    title: "Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity"
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2026-03-17T09:24:32Z
  - id: norlights-northern-purpose-2026
    resource: https://norlights.com/news/northern-purpose-arrives-in-norway/
    title: Northern Purpose arrives in Norway
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2026-07-29T07:46:19Z
  - id: equinor-first-co2-2025
    resource: https://www.equinor.com/no/nyheter/20250825-forste-co2-lagret-i-northern-lights
    title: Første CO2 lagret i Northern Lights - Equinor
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: equinor-fid-fase2-2025
    resource: https://www.equinor.com/news/20250327-northern-lights-phase-2
    title: Investing NOK 7.5 billion in expansion of the groundbreaking Northern Lights CCS-project
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: totalenergies-nl
    resource: https://totalenergies.com/company/projects/carbon-capture-and-storage/northern-lights-norway
    title: "Northern Lights: a CO2 transport and storage project to reduce industrial emissions in Europe | TotalEnergies.com"
    retrieved_at: 2026-12-14T11:32:02Z
  - id: shell-nl-fid-2025
    resource: https://www.shell.no/nyheter-og-media/nyhetsoversikt-artikler-og-nyhetsarkiv/2025/northern-lights-investerer-i-kapasitetsutvidelse-med-ny-kommersiell-avtale.html
    title: Northern Lights investerer i kapasitetsutvidelse med ny kommersiell avtale | Shell Norge
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2026-12-11T06:26:54Z
  - id: ccsnorway-transport-storage
    resource: https://ccsnorway.com/transport-storage-northern-lights/
    title: CO2 transport and storage | The Northern Lights project - CCS Norway
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2026-10-09T19:39:06Z
  - id: gassnova-ccs-projects
    resource: https://ccsnorway.com/full-scale-capture-transport-and-storage/
    title: Norcem, Hafslund Oslo Celsio and Northern Lights | CCS Projects
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-10-07T14:05:35Z
  - id: gassnova-status-2024
    resource: https://gassnova.no/app/uploads/sites/6/2024/09/Statusrapport-for-Langskip_21.02.2024.pdf
    title: Status, Longship 21.02.2024 - Gassnova
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2024-09-17T12:12:28Z
  - id: cslf-nl-presentation-2022
    resource: https://hgeo.energy.gov/archives/cslf/sites/default/files/documents/Bergen2022/Northern-Lights_CSLF-Bergen-2022.pdf
    title: Northern Lights – Presentation and status update CSLF – 27.06.2022
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2023-03-14T14:24:39Z
  - id: ku-el001-2019
    resource: https://norlights.com/wp-content/uploads/2021/03/EL001-Northern-Lights-Impact-Assessment-October-2019-Norwegian.pdf
    title: Konsekvensutredning - EL001 Northern Lights
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2021-03-04T22:46:36Z
  - id: havtil-samtykke-2025
    resource: https://www.havtil.no/tilsyn/samtykker/2025/northern-lights--samtykke-til-bruk/
    title: Northern Lights – samtykke til bruk - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: havtil-oppstart-tilsyn-2025
    resource: https://www.havtil.no/tilsyn/tilsynsrapporter/2025/northern-lights--oppstart-av-co2-anlegg/
    title: Northern Lights – oppstart av CO2 anlegg - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: havtil-co2-sikkerhetsforskriften
    resource: https://www.havtil.no/globalassets/regelverk/gjeldende-regelverk-2026/co2-sikkerhetsforskriften_n2025.pdf
    title: Forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av CO2 på kontinentalsokkelen (CO2-sikkerhetsforskriften) - Havtil
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2026-01-29T09:56:22Z
  - id: havtil-paragraf7
    resource: https://www.havtil.no/regelverk/alle-forskrifter/co2-sikkerhetsforskriften/II/7/
    title: CO2-sikkerhetsforskriften § 7 Styring av virksomheten - Havindustritilsynet
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: havtil-pud-sikkerhet
    resource: https://www.havtil.no/regelverk/alle-forskrifter/co2-sikkerhetsforskriften/III/11/
    title: Forhold som gjelder sikkerhet og arbeidsmiljø i plan for utbygging og drift av undersjøisk reservoar til injeksjon og lagring av CO2 - Havtil
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: norskeutslipp-aurora-2025
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=899256&documentType=T&companyID=138281&aar=0&epslanguage=no
    title: Tillatelse etter forurensningsloven (Aurorafeltet EL001) - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-12-11T07:44:40Z
  - id: miljodir-aurora-fase2-2026
    resource: https://www.miljodirektoratet.no/hoeringer/2026/mars-2026/northern-lights-jv-da-soker-om-installering-og-klargjoring-av-undervannsinfrastruktur-for-okt-co2-lagring-pa-aurorafeltet-i-nordsjoen/
    title: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: miljodir-rorledning-2022
    resource: https://www.miljodirektoratet.no/hoeringer/2022/september-2022/northern-lights-soker-om-tillatelse-til-utslipp-i-forbindelse-med-klargjoring-og-oppstart-av-ny-rorledning/
    title: Northern Lights søker om tillatelse til utslipp i forbindelse med klargjøring og oppstart av ny rørledning - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: kvotetillatelse-aurora-2023
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=953213&documentType=T&companyID=138281&aar=0&epslanguage=en
    title: Tillatelse til kvotepliktige utslipp av klimagasser for Aurora
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2026-06-12T11:15:27Z
  - id: miljodir-finansiell-sikkerhet
    resource: https://www.miljodirektoratet.no/publikasjoner/2016/mars-2016/narmere-bestemmelser-om-finansiell-sikkerhet-for-co2-lagring-/
    title: Nærmere bestemmelser om finansiell sikkerhet for CO2-lagring - miljodirektoratet.no
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: norskeutslipp-kaianlegg-2025
    resource: https://www.norskeutslipp.no/WebHandlers/PDFDocumentHandler.ashx?documentID=890013&documentType=T&companyID=156374&aar=0&epslanguage=en
    title: Tillatelse etter forurensningsloven til anleggsarbeider i sjø for å oppnå tilstrekkelig seilingsdyp for nytt kaianlegg - Norske utslipp
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
  - id: esa-uttalelse-2025
    resource: https://www.eftasurv.int/newsroom/updates/esa-issues-opinion-storage-co2-norway:nb
    title: ESA publiserer uttalelse om CO2-lagring i Norge | EFTA Surveillance Authority
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
  - id: dsb-idriftsettelse-samtykke
    resource: https://www.dsb.no/vedtak/samtykke-til-idriftsettelse-av-mottaksanlegg-for-co2-i-oygarden-kommune/
    title: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-01-30T00:00:00Z
  - id: dsb-utvidelse-fase2
    resource: https://www.dsb.no/horinger/hoeringer-samtykker/utvidelse-av-co2-mellomlagringsanlegg-pa-ljosoyvegen-oygarden-kommune/
    title: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2025-10-14T00:00:00Z
  - id: dsb-veiledning-storulykke
    resource: https://www.dsb.no/farlige-stoffer/storulykke/veiledning-til-storulykkeforskriften/
    title: Veiledning til storulykkeforskriften - DSB
    mime_type: text/html
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2024-11-06T00:00:00Z
  - id: sodir-veiledning
    resource: https://www.sodir.no/496130/globalassets/1-sodir/fakta/co-to/tillatelser/nr-1-2024/veiledning-for-soknad-co-to-2024-1.pdf
    title: Veiledning for søknad om tillatelse - Sokkeldirektoratet
    mime_type: application/pdf
    retrieved_at: 2026-12-14T11:32:02Z
    last_modified: 2024-04-04T12:39:30Z
x-adjudications:
  - id: item-1-lengde-og-diameter-pa
    number: 1
    kind: select-value
    title: Lengde og diameter på eksportrørledning
    summary: "`100 km` rørledning (og `12 ¼ tommer` diameter i CSLF-presentasjon) hos Northern Lights, Equinor og TotalEnergies[^norlights-completion-2025] [^equinor-first-co2-2025] [^totalenergies-nl] [^cslf-nl-presentation-2022] `110 km` rørledning og `12 tommer` diameter hos Energidepartementet (2024) og Gassnova / CCS Norway[^regjeringen-aapning-2024] [^ccsnorway-transport-storage] [^gassnova-ccs-projects] Skyldes trolig avrunding og ulik angivelse av indre versus ytre nominell rørdiameter samt målepunkt fra kystlinje kontra landanlegg/brønnramme."
    options:
      - label: 100 km
        value: 100 km
        sourceIds: [norlights-completion-2025, equinor-first-co2-2025, totalenergies-nl, cslf-nl-presentation-2022]
      - label: 110 km
        value: 110 km
        sourceIds: [regjeringen-aapning-2024, ccsnorway-transport-storage, gassnova-ccs-projects]
    status: open
  - id: item-2-volum-pa-mellomlagringstanker
    number: 2
    kind: select-value
    title: Volum på mellomlagringstanker (Fase 1 og Fase 2)
    summary: "`8 750 m³` eksisterende kapasitet (12 tanker) og `ca. 15 300 m³` etter utvidelse med 9 nye tanker (`+6 550 m³`) i DSBs høringsdokument[^dsb-utvidelse-fase2] `680 m³` per tank hos Gassnova / CCS Norway[^ccsnorway-transport-storage] [^gassnova-ccs-projects] (som for 12 tanker gir `8 160 m³`, mot `~729 m³` brutto per tank utledet av DSB-tallene) Gjenspeiler sannsynligvis forskjellen mellom netto operasjonelt arbeidsvolum (maks tillatt fyllingsgrad) hos Gassnova og brutto geometrisk tankvolum lagt til grunn i DSBs mengdeberegning."
    options:
      - label: 8 750 m³
        value: 8 750 m³
        sourceIds: [dsb-utvidelse-fase2]
      - label: 680 m³
        value: 680 m³
        sourceIds: [ccsnorway-transport-storage, gassnova-ccs-projects]
    status: open
  - id: item-3-idriftsettelsesar-2024-vs-2025
    number: 3
    kind: select-value
    title: Idriftsettelsesår («2024» vs. «2025»)
    summary: "Første testlast `mai 2025`, første injeksjon i Aurora `21. august 2025`, og formell driftsfase fra `1. oktober 2025` hos Northern Lights, Equinor og Energidepartementet[^regjeringen-driftsfase-2025] [^norlights-completion-2025] [^equinor-first-co2-2025] *«Commissioning: 2024 / Operational since 2024»* på TotalEnergies' prosjektside[^totalenergies-nl] TotalEnergies viser til mekanisk ferdigstillelse og offisiell åpning av terminalen `26. september 2024`[^regjeringen-aapning-2024], mens faktisk $\\text{CO}_2$-mottak, injeksjon og formell driftsfase startet i 2025."
    options:
      - label: mai 2025
        value: mai 2025
        sourceIds: [regjeringen-driftsfase-2025, norlights-completion-2025, equinor-first-co2-2025]
      - label: "Commissioning: 2024 / Operational since 2024"
        value: "Commissioning: 2024 / Operational since 2024"
        sourceIds: [totalenergies-nl]
      - label: 26. september 2024
        value: 26. september 2024
        sourceIds: [regjeringen-aapning-2024]
    status: open
  - id: item-4-matrikkelnummer-og-omradenavn-i
    number: 4
    kind: select-value
    title: Matrikkelnummer og områdenavn i Øygarden
    summary: "`gnr. 241, bnr. 194` i Kartverkets adresseregister for Ljøsøyvegen 97[^kartverket-adresse-ljosoyvegen-97]; områdenavn Naturgassparken i KU (2019)[^ku-el001-2019] `gnr./bnr. 241/180, 241/237, 241/238 og 241/257` hos DSB for Fase 2 på Ljøsøyvegen 97[^dsb-utvidelse-fase2]; områdenavn Energiparken i nyere vedtak[^norskeutslipp-aurora-2025] [^esa-uttalelse-2025] Terminaltomten strekker seg over flere utskilte bruksnumre på Ljøsøyna rundt vegadressens representasjonspunkt, og industriparken har skiftet navn fra Naturgassparken til Energiparken."
    options:
      - label: gnr. 241, bnr. 194
        value: gnr. 241, bnr. 194
        sourceIds: [kartverket-adresse-ljosoyvegen-97, ku-el001-2019]
      - label: gnr./bnr. 241/180, 241/237, 241/238 og 241/257
        value: gnr./bnr. 241/180, 241/237, 241/238 og 241/257
        sourceIds: [dsb-utvidelse-fase2, norskeutslipp-aurora-2025, esa-uttalelse-2025]
    status: open
  - id: item-5-selskapsform-i-omtale
    number: 5
    kind: select-value
    title: Selskapsform i omtale
    summary: "`NORTHERN LIGHTS JV DA` (org.nr `926 655 779`) i Brønnøysundregistrene, hos Havtil og Miljødirektoratet[^brreg-northern-lights-main] [^havtil-samtykke-2025] [^miljodir-aurora-fase2-2026] Omtalt som `Northern Lights JV AS` i en nyhetsmelding fra ED (`29.10.2025`)[^regjeringen-driftsfase-2025] og `Northern Lights JV ASA` i en samtykkeomtale hos DSB[^dsb-idriftsettelse-samtykke] Ren skrivefeil i enkeltsaker; Enhetsregisterets registrering som ansvarlig selskap med delt ansvar (`DA`) er juridisk autoritativ[^brreg-northern-lights-main]."
    options:
      - label: NORTHERN LIGHTS JV DA
        value: NORTHERN LIGHTS JV DA
        sourceIds: [brreg-northern-lights-main, havtil-samtykke-2025, miljodir-aurora-fase2-2026]
      - label: Northern Lights JV AS
        value: Northern Lights JV AS
        sourceIds: [regjeringen-driftsfase-2025, dsb-idriftsettelse-samtykke]
      - label: DA
        value: DA
        sourceIds: [brreg-northern-lights-main]
    status: open
  - id: item-6-eksakt-status-etter
    number: 6
    kind: open-gap
    title: Eksakt status etter storulykkeforskriften på Ljøsøyvegen 97
    summary: De innhentede offentlige DSB-dokumentene dokumenterer samtykke etter *forskrift om håndtering av farlig stoff `§ 17` fjerde ledd* og kvantitative risikokonturer[^dsb-idriftsettelse-samtykke] [^dsb-utvidelse-fase2], men bekrefter ikke eksplisitt om `NORTHERN LIGHTS JV DA AVD RONG` i tillegg er meldt inn som meldepliktig (`§ 6`) eller sikkerhetsrapportpliktig (`§ 9`) virksomhet etter *storulykkeforskriften* (eventuelt utpekt som dominovirksomhet etter `§ 8` på grunn av nabovirksomheter i Energiparken)[^lovdata-storulykkeforskriften]. Dette bør verifiseres mot DSBs storulykkeregister dersom Stage 2 krever eksplisitt klassifisering.
    options: []
    status: check-later
  - id: item-7-oppdatert-leveransetidslinje-for
    number: 7
    kind: open-gap
    title: Oppdatert leveransetidslinje for Hafslund Celsio (Oslo CCS)
    summary: Etter at Klemetsrud-prosjektet ble satt i kostnadsreduksjonsfase våren 2023[^gassnova-status-2024], omtaler Energidepartementet og Northern Lights høsten 2025 fortsatt Hafslund Celsio som én av de to norske Langskip-aktørene[^regjeringen-driftsfase-2025] [^norlights-completion-2025], men endelig dato for første $\text{CO}_2$-leveranse fra Oslo til Øygarden bør bekreftes ved behov.
    options: []
    status: check-later
  - id: item-8-detaljspesifikasjoner-for
    number: 8
    kind: open-gap
    title: Detaljspesifikasjoner for lossearm og eksportsettpunkter på land
    summary: Åpne primærkilder dokumenterer laste- og lagringsbetingelser (`15 barg`, `-26 °C`) samt reservoarbetingelser (`~200–300 bar`, `~100 °C`)[^ccsnorway-transport-storage] [^cslf-nl-presentation-2022], men spesifiserer ikke mekanisk utførelse/kapasitetsrate (m³/t) for lossearmen(e) på Jetty 1/Jetty 2 eller eksakt utløpstrykk og -temperatur nedstrøms eksportpumper og varmevekslere i Øygarden.
    options: []
    status: check-later
---

# Northern Lights CO₂-mottaksterminal i Øygarden: teknisk arkitektur, Fase 1 og Fase 2, regelverk og HMS

**Northern Lights** er verdens første åpne, grensekryssende tredjepartsinfrastruktur for skipstransport, mellomlagring på land og permanent geologisk lagring av flytende karbondioksid ($\text{CO}_2$) under havbunnen[^norlights-what-we-do] [^equinor-first-co2-2025]. Mottaksterminalen på **Ljøsøyvegen 97 på Rong i Øygarden kommune (Vestland)** utgjør knutepunktet mellom maritim transport fra industrielle fangstanlegg i Norge og Europa og undersjøisk rørtransport ut til **Aurora-reservoaret** i utnyttelsestillatelse **`EL001`** i Nordsjøen[^brreg-northern-lights-sub] [^norlights-what-we-do] [^havtil-samtykke-2025]. Etter første reservoarinjeksjon i august 2025 og formell ferdigstillelsesbekreftelse fra Energidepartementet med virkning fra 1. oktober 2025 er **Fase 1 (`1,5 Mt/år`)** i ordinær driftsfase, mens byggearbeidene for **Fase 2 (minst `5 Mt/år` innen 2028)** pågår for fullt både i Øygarden og offshore[^regjeringen-driftsfase-2025] [^norlights-completion-2025] [^norlights-phase2-2026].

---

## 1. Anleggs- og virksomhetsprofil

### 1.1 Eierstruktur, juridisk organisering og operatørmodell

Virksomheten eies og drives gjennom et eget fellesforetak registrert i norske offentlige registre (se primærregisteroppslag i [/references/northern-lights-oygarden-site.md](/references/northern-lights-oygarden-site.md)):

- **Hovedenhet og rettighetshaver:** **`NORTHERN LIGHTS JV DA`** (organisasjonsnummer `926 655 779`, selskapsform `DA` — *Ansvarlig selskap med delt ansvar*), stiftet `2021-02-05` med forretningsadresse `Byfjordparken 15, 4007 Stavanger` og `31` registrerte ansatte per `2026-09-14`[^brreg-northern-lights-main]. Selskapets vedtektsfestede formål er å eie og drive anlegg for transport og lagring av $\text{CO}_2$ med tilhørende aktiviteter[^brreg-northern-lights-main].
- **Likeverdig eierskap:** Partnerskapet eies med **33,3 % hver** av **Equinor**, **Shell** (A/S Norske Shell) og **TotalEnergies**[^totalenergies-nl] [^shell-nl-fid-2025] [^equinor-first-co2-2025].
- **Teknisk tjenesteleverandør (TSP):** mens `Northern Lights JV DA` innehar det formelle operatørskapet for `EL001` og mottaksanlegget, fungerer **Equinor** som *Technical Service Provider* (TSP) med ansvar for utbyggingen av Øygarden-anlegget og offshore-innretningene samt den løpende tekniske driften på vegne av partnerskapet[^equinor-first-co2-2025] [^havtil-samtykke-2025] [^havtil-oppstart-tilsyn-2025].
- **Lokal bedriftsunderenhet i Øygarden:** **`NORTHERN LIGHTS JV DA AVD RONG`** (organisasjonsnummer `935 493 161`, form `BEDR`), med oppstartsdato `2025-04-01` (registrert `2025-05-13`) under næringskode `38.320` (*Drift av deponi og permanent lagring av avfall*)[^brreg-northern-lights-sub].

### 1.2 Geografisk lokalisering, matrikkel og terrengdata i Øygarden

Valget av industriområdet i Øygarden vest for Bergen ble fastsatt **9. november 2017** av Equinor og Gassnova i forståelse med myndighetene, etter en totrinns stedsvalgsprosess der maritime forhold og havneforhold (`25 %`), infrastruktur (`25 %`), kostnader (`25 %`), rørledningstrasé (`10 %`), planstatus/ytre miljø (`10 %`) og tomteopparbeidelse (`5 %`) ble vektet opp mot kandidatene Mongstad og Sture[^ku-el001-2019].

- **Vegadresse og matrikkel:** Anlegget har beliggenhetsadresse **`Ljøsøyvegen 97, 5337 Rong`** i Øygarden kommune (kommunenummer `4626`), Vestland fylke[^brreg-northern-lights-sub] [^kartverket-adresse-ljosoyvegen-97] [^havtil-samtykke-2025]. I Kartverkets adresseregister er adressen knyttet til **gnr. `241`, bnr. `194`** (`60.554948° N, 4.886203° Ø` i `EPSG:4258`)[^kartverket-adresse-ljosoyvegen-97], mens tomtearealet for Fase 2-utvidelsen og kommunal detaljregulering (`KS 109/22`, vedtatt `02.11.2022`) også omfatter tilstøtende bruksnumre **gnr./bnr. `241/180`, `241/237`, `241/238` og `241/257`** på Ljøsøyna[^dsb-utvidelse-fase2] [^kartverket-hoydedata-dtm1] [^norskeutslipp-kaianlegg-2025]. Industriområdet ble ved stedsvalget benevnt **Naturgassparken**[^ku-el001-2019], og omtales i nyere operatør- og myndighetsdokumenter som **Energiparken**[^norlights-what-we-do] [^norskeutslipp-aurora-2025] [^esa-uttalelse-2025].
- **Bygnings- og høydedata (Kartverket):** I WFS-søkevinduet rundt Ljøsøyvegen 97 er det registrert `9` bygningspunkter i matrikkelen (blant annet bygningsnummer `300835690`, bygningstype `212`, status `FA`)[^kartverket-wfs-bygningspunkt]. Ved referansepunktet `60.555667° N, 4.885845° Ø` viser nasjonale LiDAR-høydedata en planert terrenghøyde (`DTM1`) på **`5,21 moh.`**[^kartverket-hoydedata-dtm1] og overflatehøyde (`DOM1`) på **`10,26 moh.`** (beregnet objekthøyde `5,05 m` i målepunktet)[^kartverket-hoydedata-dom1], mens selve de vertikale $\text{CO}_2$-lagertankene på prosessområdet rager **over `30 meter`** over bakken[^ccsnorway-transport-storage].

### 1.3 Samspill med Langskip-verdikjeden og europeiske kommersielle kunder

Northern Lights Fase 1 utgjør transport-, mottaks- og lagringsleddet i den norske statens fullskala demonstrasjonsprosjekt for $\text{CO}_2$-håndtering, **Langskip** (*Longship*)[^regjeringen-fase2-2025] [^regjeringen-driftsfase-2025]. Gjennom tilskuddsavtalen med Energidepartementet har staten finansiert størstedelen av etableringskostnadene for Fase 1 og yter driftstilskudd i inntil ti år etter overgangen til driftsfase 1. oktober 2025[^regjeringen-driftsfase-2025]. Fra oktober 2025 har Energidepartementet gitt **Gassnova SF** utvidede fullmakter som statens hovedkontaktpunkt for oppfølging av tilskuddsavtalene i Langskip[^regjeringen-driftsfase-2025].

Et sentralt strategisk grep i Langskip var å dimensjonere Fase 1 til **`1,5 millioner tonn` $\text{CO}_2$/år** — mer enn det dobbelte av volumet fra de to norske Langskip-fangstanleggene — slik at overskuddskapasiteten kunne selges kommersielt til europeiske utslippskilder uten norsk statsstøtte[^ccsnorway-transport-storage] [^gassnova-ccs-projects].

| Kunde / prosjekt | Land og bransje | Kontrahert volum og rolle | Status per 2026 |
| :--- | :--- | :--- | :--- |
| **Heidelberg Materials Sement Norge AS** (*Brevik CCS*) | Norge — sementproduksjon (Brevik, Porsgrunn) | Ca. **`400 000 t/år`** (aminteknologi, kondensering og 4 dagers mellomlagring ved kai); del av Langskip[^gassnova-ccs-projects] [^regjeringen-fase2-2025] | Første testlast sendt mai 2025; leverte $\text{CO}_2$ til første injeksjon i Aurora i august 2025[^regjeringen-driftsfase-2025] [^equinor-first-co2-2025] |
| **Hafslund Celsio AS** (*Oslo CCS*, Klemetsrud) | Norge — energigjenvinning av avfall (Oslo) | Planlagt **`350 000 t/år`** (aminteknologi, 4 dagers mellomlagring og utskiping fra Oslo havn); del av Langskip[^gassnova-ccs-projects] [^regjeringen-fase2-2025] | Satt i kostnadsreduksjonsfase våren 2023 etter kostnadsoverskridelser; inngår fortsatt i Langskip-porteføljen[^gassnova-status-2024] [^norlights-completion-2025] |
| **Yara Sluiskil** | Nederland — ammoniakk- og gjødselproduksjon | Opptil **`800 000 t/år`** kommersiell tredjepartslagring i Fase 1 (uten norsk statsstøtte)[^gassnova-status-2024] [^gassnova-ccs-projects] | Bindende transport- og lagringsavtale under Fase 1[^norlights-completion-2025] [^gassnova-status-2024] |
| **Ørsted** | Danmark — biogen $\text{CO}_2$ fra to kraftvarmeverk | **`430 000 t/år`** biogen $\text{CO}_2$ i Fase 1 (uten norsk statsstøtte)[^gassnova-status-2024] [^gassnova-ccs-projects] | Bindende avtale med planlagt leveranseoppstart fra 2026; fullbooker Fase 1 (`1,5 Mt/år`)[^gassnova-status-2024] [^equinor-first-co2-2025] |
| **Stockholm Exergi** | Sverige — biogen $\text{CO}_2$ fra bioenergiverk i Stockholm | Opptil **`900 000 t/år`** (`0,9 Mt/år`) over 15 år; ankerkunde for Fase 2[^regjeringen-fase2-2025] [^equinor-fid-fase2-2025] | Kommersiell avtale signert mars 2025; utløste investeringsbeslutningen (FID) for Fase 2[^shell-nl-fid-2025] [^equinor-fid-fase2-2025] |

---

## 2. Teknisk arkitektur, prosessflyt og kapasitet (Fase 1 og Fase 2)

### 2.1 Helhetlig prosesskjede fra skip til reservoar

Northern Lights-verdikjeden er bygget som et modulært «skip-til-rør»-system uten offshore-plattform på selve lagringsfeltet, der teknologien for håndtering av flytende $\text{CO}_2$ (`LCO₂`) på mange områder bygger på løsninger kjent fra transport og mellomlagring av flytende petroleumsgass (LPG) kombiniert med undervannsteknologi fra norsk sokkel[^ccsnorway-transport-storage] [^cslf-nl-presentation-2022].

```mermaid
flowchart LR
    A["Fangstanlegg i Norge og Europa<br/>(Rensing, kondensering og 4 dagers kai-lager)"] --> B["Spesialbygde LCO2-skip<br/>(7 500 m³, ca. 15 barg / -26 °C)"]
    B --> C["Importkai i Øygarden<br/>(Jetty 1 i Fase 1 / Jetty 2 med landstrøm i Fase 2)"]
    C --> D["Mellomlagringstanker på land<br/>(12 vertikale trykktanker i Fase 1 / 21 i Fase 2)"]
    D --> E["Prosessanlegg i Øygarden<br/>(Fordamper, eksportpumper og varmeveksler)"]
    E --> F["Undersjøisk eksportrørledning<br/>(100–110 km uisolert rør, én-fase væske)"]
    O["Oseberg-feltet<br/>(Kontrollkabel / umbilical for kraft, signal og hydraulikk)"] -.-> G
    F --> G["Havbunnsbrønner (~300 m vanndyp)<br/>(Fase 1: 31/5-A-7 AH og 31/5-C-1 H / Fase 2: 4 brønner)"]
    G --> H["Aurora-reservoaret (EL001)<br/>(Johansen-, Dunlin- og Statfjord-enhetene, ~2 600 m dyp)"]
```

### 2.2 Maritim transport og kaioperasjoner i Øygarden

- **Spesialbygde $\text{CO}_2$-tankskip:** Fordi industrielle utslippskilder ligger spredt langs kysten av Nord-Europa mens geologisk lagringskapasitet er konsentrert i Nordsjøen, fraktes $\text{CO}_2$ i flytende tilstand under mellomtrykk (**`15 barg`** og **`-26 °C`**, også beskrevet som `13–15 barg` ved likevektstemperatur rundt `-30 °C`)[^norlights-northern-purpose-2026] [^ccsnorway-transport-storage] [^cslf-nl-presentation-2022]. Skipene i Fase 1-serien er ca. `130 meter` lange med trykksatte lastetanker på **`7 500 m³`** (om lag `8 000 tonn` $\text{CO}_2$ per last) og energioptimaliserte løsninger som vindassistert fremdrift (rotorseil)[^cslf-nl-presentation-2022] [^norlights-northern-purpose-2026].
- **Verifisert Fase 1-flåte (4 fartøy):** Med ankomsten av det fjerde nybygget fra Dalian Shipbuilding Offshore Company (DSOC) til Norge i **juli 2026** ferdigstilte Northern Lights sin dedikerte Fase 1-flåte bestående av **`Northern Pioneer`**, **`Northern Pathfinder`**, **`Northern Phoenix`** og **`Northern Purpose`**[^norlights-northern-purpose-2026] [^shell-nl-fid-2025]. (Under tilskuddsavtalen med staten inngikk de to første skipene i Langskip-leveransen som fikk ferdigstillelsesbekreftelse i oktober 2025[^regjeringen-driftsfase-2025].) I Fase 2 utvides flåten med ytterligere og større $\text{CO}_2$-skip fra 2028 og utover[^norlights-northern-purpose-2026] [^norlights-phase2-2026].
- **Importkaier (Jetty 1 og Jetty 2):** I Fase 1 fortøyer skipene ved én importkai (**Jetty 1**) i Øygarden, der flytende $\text{CO}_2$ losses fra skipets lastetanker over til landanleggets rørsystem og mellomlagringstanker[^cslf-nl-presentation-2022] [^ccsnorway-transport-storage]. For å håndtere større fartøy og hyppigere anløp i Fase 2 bygges en ny importkai (**Jetty 2**) utstyrt med **landstrømanlegg til skip**[^norlights-phase2-2026] [^dsb-utvidelse-fase2]. Statsforvalteren ga i oktober 2025 tillatelse etter forurensningsloven til peling og undervannssprengning ved Ljøsøyna våren 2026 for å sikre tilstrekkelig seilingsdyp ved det nye kaianlegget[^norskeutslipp-kaianlegg-2025].

### 2.3 Mellomlagringstanker og prosessanlegg på land

Mottaksterminalen på Ljøsøyvegen 97 fungerer som en kontinuerlig buffer mellom diskrete skipslaster og jevn rørledningseksport ut til reservoaret[^ccsnorway-transport-storage] [^cslf-nl-presentation-2022]:

- **Vertikale trykktanker:** Flytende $\text{CO}_2$ mellomlagres ved ca. `15 barg` og `-26 °C` i slanke, vertikale sylindriske trykktanker som rager **over `30 meter`** i høyden[^ccsnorway-transport-storage].
  - **Fase 1:** Består av **`12` lagertanker**[^dsb-utvidelse-fase2]. Hver tank oppgis av Gassnova/CCS Norway til `680 m³`[^ccsnorway-transport-storage] [^gassnova-ccs-projects], mens DSBs samtykkebehandling oppgir anleggets samlede eksisterende kapasitet i Fase 1 til **`8 750 m³`**[^dsb-utvidelse-fase2] (se detaljert omtale av volumavvik i seksjon 4.1).
  - **Fase 2:** Omfatter oppføring av **`9` nye lagertanker** av samme type ved siden av dagens tankpark (totalt **`21` tanker**), noe som øker bufferkapasiteten med ca. `6 550 m³` til rundt **`15 300 m³`**[^dsb-utvidelse-fase2] [^norlights-phase2-2026].
- **Fordamper, eksportpumper og oppvarming:**
  - En **fordamper** (*evaporator*) opprettholder trykk- og damp/væske-balansen i lagertankene etter hvert som væske tappes ut til injeksjon[^cslf-nl-presentation-2022].
  - **Eksportpumper** øker trykket på den flytende $\text{CO}_2$-strømmen fra tanktrykk (`~15 barg`) opp til nødvendig eksport- og injeksjonstrykk for transport til reservoaret (der reservoartrykket ligger rundt `200–300 bar`)[^cslf-nl-presentation-2022] [^ccsnorway-transport-storage].
  - Et **oppvarmingssystem / varmevekslere** (*heater*) hever temperaturen på $\text{CO}_2$-strømmen fra `-26 °C` til over eksportrørledningens minimumstemperatur før utsendelse, slik at transporten skjer skånsomt i én-fase væskeform uten nedkjølingsskader på rørstål eller is-/hydratdannelse[^cslf-nl-presentation-2022] [^ccsnorway-transport-storage]. I Fase 2 installeres flere pumper, utvidet prosessutstyr og en ny transformatorstasjon (*substation*) i Øygarden[^norlights-phase2-2026] [^regjeringen-fase2-2025].

### 2.4 Rørledning, havbunnsbrønner og Aurora-reservoaret (`EL001`)

- **Undersjøisk eksportrørledning:** Fra landanlegget i Øygarden fraktes $\text{CO}_2$ i én-fase væskeform gjennom en uisolert undersjøisk rørledning på **`100 km`** (oppgitt som `110 km` i enkelte statlige kilder, med diameter `12` / `12 ¼ tommer`) ut til Aurorafeltet i nordlige Nordsjøen[^norlights-completion-2025] [^ccsnorway-transport-storage] [^cslf-nl-presentation-2022]. Allerede ved legging i Fase 1 ble stamrørledningen forhåndsdimensjonert for en transportkapasitet på rundt **`5 millioner tonn` $\text{CO}_2$ per år**, slik at Fase 2 kan utnytte eksisterende hovedrør kombinert med et utvidet havbunnsrørsystem frem til nye brønner[^regjeringen-aapning-2024] [^gassnova-ccs-projects] [^norlights-phase2-2026].
- **Plattformløs utbygging og fjernstyring via Oseberg:** Havbunnsinnretningene på Aurora ligger på ca. **`300–305 meter` vanndyp** og opereres helt uten dedikert offshore-plattform[^miljodir-rorledning-2022] [^cslf-nl-presentation-2022] [^ccsnorway-transport-storage]. Kraftforsyning, fiberoptisk kommunikasjon og hydraulikkvæsker leveres gjennom en undersjøisk kontrollkabel (*umbilical*) tilknyttet **Oseberg-feltet** (med tilhørende modifikasjoner på Oseberg) og overvåkes fra land[^cslf-nl-presentation-2022] [^havtil-samtykke-2025].
- **Geologisk lagringskompleks (`EL001` Aurora):** Utnyttelsestillatelse **`EL001`** ble tildelt i januar 2019 som Norges første lisens for kommersiell $\text{CO}_2$-lagring på kontinentalsokkelen, og reservoaregenskapene ble bekreftet gjennom boringen av verifikasjonsbrønnen *Eos* i mars 2020[^norlights-what-we-do] [^equinor-first-co2-2025]. Lagringen skjer **`2 600–2 700 meter` under havbunnen** sør for Troll-feltet (reservoartrykk ca. `200–300 bar`, temperatur ca. `100 °C`), der $\text{CO}_2$ injiseres i dyptliggende saltvannsførende sandsteinsformasjoner i **Johansen-formasjonen** innenfor lagringskomplekset som omfatter **Dunlin- og Statfjordgruppene**[^norskeutslipp-aurora-2025] [^esa-uttalelse-2025] [^cslf-nl-presentation-2022].
- **Injeksjonsbrønner i Fase 1 og Fase 2:**
  - **Fase 1 (2 brønner):** Omfatter den primære injeksjonsbrønnen **`31/5-A-7 AH`** (`60°34'35,13'' N, 3°26'36,12'' Ø`) og beredskapsbrønnen **`31/5-C-1 H`** (`60°30'48,51'' N, 3°28'12,11'' Ø`)[^havtil-samtykke-2025] [^norskeutslipp-aurora-2025].
  - **Fase 2 (4 brønner totalt):** Utvider offshore-anlegget med **to nye injeksjonsbrønner** (fra to til fire brønner totalt) og ny undervannsinfrastruktur på Aurorafeltet (omsøkt hos Miljødirektoratet på høring våren 2026, sak `2025/2685`)[^regjeringen-fase2-2025] [^norlights-phase2-2026] [^miljodir-aurora-fase2-2026].

### 2.5 Sammenligning og tidslinje: Fase 1 mot Fase 2

| Parameter | Fase 1 (Langskip / kommersiell startfase) | Fase 2 (Kommersiell oppskalering) |
| :--- | :--- | :--- |
| **Årlig injeksjonskapasitet** | **`1,5 millioner tonn` $\text{CO}_2$/år** (fullbooket; tillatelse for inntil `37,5 Mt` over 25 år)[^equinor-first-co2-2025] [^norskeutslipp-aurora-2025] | **Minst `5 millioner tonn` $\text{CO}_2$/år** («mer enn 5 Mt/år innen 2028»)[^regjeringen-fase2-2025] [^norlights-phase2-2026] |
| **Finansieringsmodell** | Del av Langskip; statlig investerings- og driftstilskudd (inntil 10 år) + partnerkapital[^regjeringen-driftsfase-2025] [^regjeringen-aapning-2024] | **`7,5 mrd. NOK`** kommersiell investering; støttet av **`131 mill. EUR`** fra EU (CEF Energy), **uten** norsk statsstøtte[^regjeringen-fase2-2025] [^equinor-fid-fase2-2025] |
| **Kaianlegg i Øygarden** | 1 importkai (**Jetty 1**)[^cslf-nl-presentation-2022] | Ny importkai (**Jetty 2**) med landstrøm for større og hyppigere skipsanløp[^dsb-utvidelse-fase2] [^norlights-phase2-2026] |
| **Mellomlagringstanker** | **`12` vertikale trykktanker** (`8 750 m³` oppgitt hos DSB; `680 m³` per tank hos Gassnova)[^dsb-utvidelse-fase2] [^ccsnorway-transport-storage] | **`+9` nye trykktanker** (**`21` tanker totalt**, ca. `15 300 m³` samlet bufferkapasitet)[^dsb-utvidelse-fase2] |
| **Prosess og kraft på land** | Fordamper, eksportpumper og varmeveksler[^cslf-nl-presentation-2022] [^ccsnorway-transport-storage] | Økt pumpekapasitet og ny transformatorstasjon (*substation*)[^regjeringen-fase2-2025] [^norlights-phase2-2026] |
| **Skipsflåte** | **4 spesialbygde LCO₂-skip** (`7 500 m³`): *Northern Pioneer*, *Pathfinder*, *Phoenix*, *Purpose*[^norlights-northern-purpose-2026] [^cslf-nl-presentation-2022] | Ytterligere og større spesialbygde $\text{CO}_2$-transportskip fra 2028[^norlights-phase2-2026] [^norlights-northern-purpose-2026] |
| **Brønner og rør offshore** | Stamrør (`100–110 km`, dimensjonert for `~5 Mt/år`) + **2 brønner** (`31/5-A-7 AH` og `31/5-C-1 H`)[^regjeringen-aapning-2024] [^havtil-samtykke-2025] | Utvidet havbunnsrørsystem + **2 nye injeksjonsbrønner** (**4 brønner totalt**)[^regjeringen-fase2-2025] [^norlights-phase2-2026] |
| **Viktigste milepæler** | Åpning Øygarden `26.09.2024`; tillatelser og første testlast `mai 2025`; **første injeksjon `21.08.2025`**; **driftsfase `01.10.2025`**[^regjeringen-aapning-2024] [^regjeringen-driftsfase-2025] [^norlights-completion-2025] | FID `mars 2025`; utbyggingsplan godkjent av ED `17.06.2025`; anleggsstart Øygarden `aug. 2025`; planlagt drift **`2028`**[^regjeringen-fase2-2025] [^norlights-phase2-2026] |

---

## 3. Regelverk, tillatelser og HMS-arkitektur

Reguleringen av Northern Lights spenner over både kontinentalsokkellovgivning, miljø- og klimalovgivning (inkludert EØS-rettens CCS-direktiv) og nasjonal sikkerhetslovgivning på land og sokkel[^lovdata-co2-lagringsforskriften] [^norskeutslipp-aurora-2025] [^havtil-co2-sikkerhetsforskriften] [^dsb-utvidelse-fase2].

```mermaid
flowchart TD
    NL["Northern Lights JV DA (Operatør, org.nr 926 655 779)<br/>& TSP Equinor / Avd. Rong (org.nr 935 493 161)"]
    ED["Energidepartementet & Sokkeldirektoratet<br/>(CO2-lagringsforskriften: EL001, PUD og PAD)"] --> NL
    MD["Miljødirektoratet, KLD & ESA / Statsforvalteren<br/>(Forurensningsloven & forurensningsforskriften kap. 35)"] --> NL
    HT["Havindustritilsynet (Havtil)<br/>(CO2-sikkerhetsforskriften, rammeforskriften & styringsforskriften)"] --> NL
    DSB["DSB & Øygarden kommune<br/>(Forskrift om håndtering av farlig stoff § 17, storulykkeforskriften & PBL)"] --> NL
```

### 3.1 Ressursforvaltning og konsesjonsregime på sokkelen (CO₂-lagringsforskriften)

Lagring og rørtransport på norsk sokkel reguleres primært av **CO₂-lagringsforskriften** (*Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen*, `sf-20141205-1517` — se [/references/co2-lagringsforskriften.md](/references/co2-lagringsforskriften.md))[^lovdata-co2-lagringsforskriften]:

- **Statlig eiendomsrett og konsesjonsplikt:** Den norske stat har eiendomsrett til undersjøiske reservoarer og eksklusiv rett til forvaltning av dem (`§ 1-2`), og ingen andre enn staten kan drive leting, utnyttelse eller rørtransport av $\text{CO}_2$ på kontinentalsokkelen uten nødvendige tillatelser, godkjennelser og samtykker (`§ 1-4`)[^lovdata-co2-lagringsforskriften]. Departementet utpeker eller godkjenner én operatør per lagringslokalitet (`§ 1-8`), og annen norsk rett gjelder supplerende (`§ 1-5`)[^lovdata-co2-lagringsforskriften].
- **Utnyttelsestillatelse, PUD og PAD:** **Energidepartementet** tildeler lete- og utnyttelsestillatelser (med faglig bistand fra **Sokkeldirektoratet**, jf. bl.a. `§§ 1-11, 2-5` og søknadsveiledning)[^lovdata-co2-lagringsforskriften] [^sodir-veiledning]. For `EL001` ble **Plan for utbygging og drift (PUD)** og **Plan for anlegg og drift (PAD)** første gang godkjent i **februar 2021**, senere utvidet til å omfatte beredskapsbrønnen `31/5-C-1 H` og lagring i Statfjordgruppen, før Energidepartementet **17. juni 2025** godkjente utbyggingsplanen for Fase 2[^norskeutslipp-aurora-2025] [^regjeringen-fase2-2025].
- **Avgrensning mot skipstransport og folkerett:** Skipstransport av $\text{CO}_2$ omfattes ikke av PUD, PAD eller konsekvensutredningsplikten etter CO₂-lagringsforskriften[^ku-el001-2019]. Grensekryssende eksport og import av $\text{CO}_2$ med skip fra EU-land til geologisk lagring i Norge bygger folkerettslig på partenes vedtak av 11. oktober 2019 om midlertidig anvendelse av 2009-endringen i **Londonprotokollen** samt bilaterale avtaler/ordninger[^ku-el001-2019] [^lovdata-co2-lagringsforskriften].

### 3.2 Miljø- og utslippstillatelser (Forurensningsloven og EUs CCS-direktiv)

Parallelt med ressurskonsesjonen kreves bindende miljøtillatelser for injeksjon, klimagassregnskap og anleggsarbeider:

- **Injeksjons- og lagringstillatelse på Aurora:** Gitt av **Miljødirektoratet** i medhold av **forurensningsloven** og **forurensningsforskriften kapittel 35** (som gjennomfører EUs CCS-direktiv i norsk rett)[^norskeutslipp-aurora-2025] [^miljodir-finansiell-sikkerhet] [^esa-uttalelse-2025]. Etter EØS-notifikasjon og positiv gjennomgang fra **EFTAs overvåkingsorgan (ESA)** i april 2025[^esa-uttalelse-2025] ga Miljødirektoratet våren 2025 (med konsolidert tillatelsesdokument i Norske utslipp) tillatelse til injeksjon og lagring av inntil **`37,5 millioner tonn` $\text{CO}_2$ over inntil `25 år`** (maks `1,5 Mt/år` i Fase 1) i Johansen-formasjonen og Dunlin-/Statfjordgruppen i `EL001`[^norlights-green-light-2025] [^norskeutslipp-aurora-2025] [^esa-uttalelse-2025].
- **Bindende vilkår og finansiell sikkerhet:** Tillatelsen er betinget av at det til enhver tid foreligger godkjent **finansiell sikkerhetsstillelse** (jf. forurensningsforskriften `§ 35-15`), samt at **godkjent overvåkingsplan** (vedlegg 1), **plan for utbedrende tiltak** (vedlegg 2) og **foreløpig plan for nedlukking og etterdrift** (vedlegg 3) etterleves[^norskeutslipp-aurora-2025] [^miljodir-finansiell-sikkerhet]. Enhver utvidelse utover 25 år eller utover rammene for Fase 1 krever ny søknad og høring hos Miljødirektoratet (slik Northern Lights sendte inn for Fase 2-undervannsinfrastruktur våren 2026)[^norskeutslipp-aurora-2025] [^miljodir-aurora-fase2-2026].
- **Kvoteplikt og kystnære tiltak:** Anlegget er omfattet av egen tillatelse til **kvotepliktige utslipp av klimagasser** for Aurora med strenge krav til måleutstyr og prosedyre for utslippshåndtering (`NL-02-HS-PR07`)[^kvotetillatelse-aurora-2023]. Lokale sjøarbeider ved utdyping av Jetty 2 ved Ljøsøyna reguleres gjennom egen tillatelse fra **Statsforvalteren** etter forurensningsloven `§ 11 jf. § 16`[^norskeutslipp-kaianlegg-2025].

### 3.3 Sikkerhets- og HMS-lovgivning (Havindustritilsynet og DSB)

Sikkerhetsreguleringen ved Northern Lights kjennetegnes av et delt, komplementært tilsynsregime mellom **Havindustritilsynet (Havtil)** og **Direktoratet for samfunnssikkerhet og beredskap (DSB)**:

1. **CO₂-sikkerhetsforskriften og Havindustritilsynets (Havtil) tilsyn:**
   - **Forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av $\text{CO}_2$ på kontinentalsokkelen (CO₂-sikkerhetsforskriften)**, fastsatt med hjemmel i CO₂-lagringsforskriften `§ 11-23` (sist endret 18. desember 2024), regulerer sikkerhet og arbeidsmiljø ved rørtransport og injeksjon[^havtil-co2-sikkerhetsforskriften].
   - Etter forskriftens `§ 7` (*Styring av virksomheten*) gjelder bestemmelsene i petroleumsvirksomhetens **rammeforskrift kapittel III** og **styringsforskrift kapittel II–VI** tilsvarende, tilpasset risikoforholdene ved transport og injeksjon av $\text{CO}_2$[^havtil-paragraf7]. Ved fremleggelse av PUD/PAD kreves det særskilt redegjørelse for sikkerhets- og arbeidsmiljøforhold (jf. rammeforskriften `§ 27`) samt vurdering av brønnbarrierer i eksisterende brønner i lagringskomplekset[^havtil-pud-sikkerhet].
   - Havtil ga i **mai 2025** `Northern Lights JV DA` formelt **samtykke til bruk** av havbunnsinnretninger, brønnene `31/5-A-7 AH` og `31/5-C-1 H`, rørledninger, injeksjonssystem, kontrollkabler og tilhørende modifikasjoner på Oseberg[^havtil-samtykke-2025]. I november 2025 (publisert `15.12.2025`) gjennomførte Havtil også dedikert **oppstartstilsyn ved $\text{CO}_2$-anlegget i Øygarden** rettet mot prosessikkerhet, konstruksjonssikkerhet, risikostyring, barrierestyring og vedlikeholdsstyring i samspillet mellom operatør `Northern Lights JV DA` og TSP `Equinor`[^havtil-oppstart-tilsyn-2025].

2. **DSB — Forskrift om håndtering av farlig stoff og forholdet til storulykkeforskriften:**
   - På land i Øygarden krever håndteringen og mellomlagringen av store volumer trykksatt, nedkjølt flytende $\text{CO}_2$ særskilt samtykke fra **DSB** etter **forskrift om håndtering av farlig stoff `§ 17` fjerde ledd**[^dsb-idriftsettelse-samtykke]. DSB ga samtykke til bygging av mottaksanlegget `15.04.2021`, ga deretter samtykke til idriftsettelse før oppstart, og har behandlet søknad om samtykke til Fase 2-utvidelsen (fra 12 til 21 lagertanker) på Ljøsøyvegen 97 basert på kvantitative risikovurderinger (QRA)[^dsb-idriftsettelse-samtykke] [^dsb-utvidelse-fase2].
   - **Storulykkeforskriften** (`sf-20160603-0569` — se [/references/storulykkeforskriften.md](/references/storulykkeforskriften.md)) fastsetter plikter for virksomheter der farlige kjemikalier forekommer i mengder lik eller over forskriftens terskelverdier (`§§ 2–3`), herunder systematisk forebygging (`§ 4`), melding til DSB (`§ 6`), strategi for å forebygge storulykker (`§ 7`), vurdering av **dominoeffekt** mot nærliggende virksomheter (`§ 8`), sikkerhetsrapport (`§ 9`), oppdatering ved anleggsendringer (`§ 10`), beredskapsplaner (`§ 11`) og informasjon til allmennheten (`§ 12`), under felles tilsyn av DSB, Arbeidstilsynet, Miljødirektoratet, Havtil og NSO (`§ 5`)[^lovdata-storulykkeforskriften] [^dsb-veiledning-storulykke]. Merk at DSBs offentlige vedtaks- og høringsdokumenter for Ljøsøyvegen 97 hjemler samtykket direkte i **forskrift om håndtering av farlig stoff `§ 17`**; eventuell tilleggsstatus under storulykkeforskriften (for eksempel knyttet til hjelpekjemikalier eller dominovurdering i Energiparken) er utdypet som åpent verifikasjonspunkt i seksjon 4.2[^dsb-idriftsettelse-samtykke] [^dsb-utvidelse-fase2].

### 3.4 HMS-risikobilde og tekniske barrierer ved flytende CO₂ og reservoarlagring

Selv om $\text{CO}_2$ i motsetning til naturgass og LPG ikke er brennbar eller eksplosiv ved antennelse, representerer storskala håndtering av kryogen/trykksatt flytende $\text{CO}_2$ (`15 barg`, `-26 °C` på tank og høyt trykk i eksportrør) et distinkt storulykkes- og HMS-risikobilde som styres gjennom tekniske og operasjonelle barrierer:

- **Tap av inneslutning, spredning av tung gass og kvelningsfare:** Ved lekkasje fra skipslossing, lagertanker, flenser eller pumper går flytende $\text{CO}_2$ raskt over i gassform som er tyngre enn luft og kan fortrenge oksygen eller gi akutt helsefare nær bakkenivå. I samsvar med DSBs retningslinjer for kvantitative risikovurderinger (QRA) av farlig stoff er det beregnet **individuelle risikokonturer** rundt Ljøsøyvegen 97 både for Fase 1 (12 tanker) og Fase 2 (21 tanker), der uhellsfrekvenser summeres i kart for å sikre akseptabel avstand og arealbruk mot omgivelsene[^dsb-utvidelse-fase2].
- **Lavtemperaturfare, brå trykkavlastning og tørrisdannelse:** Ved trykkfall på flytende $\text{CO}_2$ under trippelpunktet synker temperaturen kraftig med fare for utfelling av fast $\text{CO}_2$ (**tørris**), som kan blokkere ventiler og trykkavlastningsutstyr samt utsette karbonstål for lavtemperatur-sprøbrudd. Anlegget håndterer dette gjennom:
  - **Fordamper (*evaporator*)** som holder trykk og fasebalanse stabil i lagertankene under utpumping[^cslf-nl-presentation-2022].
  - **Oppvarming (*heater*)** oppstrøms den uisolerte eksportrørledningen for å garantere drift over rørledningens minimumstemperatur[^cslf-nl-presentation-2022] [^ccsnorway-transport-storage].
  - **Streng kvalitets- og renhetskontroll av $\text{CO}_2$-strømmen** (jf. definisjonen av medfølgende sporstoffer i CO₂-lagringsforskriften `§ 1-6`) for å unngå fritt vann, korrosjon og hydratdannelse i tankanlegg, rør og brønner[^lovdata-co2-lagringsforskriften].
- **Operasjonell risikostyring og brønnredundans:** Risikostyringen er forankret i dedikerte styringsprosedyrer hos både operatør (`NL-02-BM-PR04` og `NL-02-HS-PR07`) og TSP Equinor (`RM100`)[^kvotetillatelse-aurora-2023]. Offshore ivaretas brønnsikkerheten gjennom fjernstyrte kontroll- og sikkerhetsfunksjoner fra Oseberg, kartlegging av brønnbarrierer i lagringskomplekset og en dedikert **beredskapsbrønn (`31/5-C-1 H`)** i tillegg til hovedinjektoren (`31/5-A-7 AH`)[^havtil-samtykke-2025] [^havtil-pud-sikkerhet] [^norskeutslipp-aurora-2025].
- **Overvåking av reservoarintegritet og seismisitet:** Aurora ligger dypere (`2 600–2 700 m`) enn det nærliggende Troll-reservoaret og vurderes i konsekvensutredningen å ha likeverdig eller bedre geologisk forseglingsintegritet[^ku-el001-2019]. For å verifisere permanent inneslutning og overvåke eventuell naturlig eller indusert seismisitet (inkludert Øygarden-forkastningen ca. `40 km` unna) kombineres operatørens lovpålagte overvåkingsplan med kontinuerlige sanntidsdata fra **Norsk Nasjonalt Seismisk Nettverk (NNSN)** ved Universitetet i Bergen, forsterket med permanente havbunnsstasjoner ved blant annet Oseberg (ca. `40 km` fra Aurora) og Grane[^norskeutslipp-aurora-2025] [^ku-el001-2019].

---

## 4. Kildekonflikter og åpne punkter for Intermission-gjennomgang

I tråd med OKF v0.3-kravene til kildekritikk sammenstilles nedenfor eksplisitte avvik mellom autoritative kilder samt punkter som bør avklares ved menneskelig verifikasjon (`cli:verify`) før videre manus- eller kursproduksjon i Stage 2.

### 4.1 Dokumenterte kildeavvik

| Tema | Kilde A (operatør / fagmyndighet) | Kilde B (annen myndighet / partner) | Faglig vurdering av avviket |
| :--- | :--- | :--- | :--- |
| **Lengde og diameter på eksportrørledning** | **`100 km`** rørledning (og `12 ¼ tommer` diameter i CSLF-presentasjon) hos Northern Lights, Equinor og TotalEnergies[^norlights-completion-2025] [^equinor-first-co2-2025] [^totalenergies-nl] [^cslf-nl-presentation-2022] | **`110 km`** rørledning og **`12 tommer`** diameter hos Energidepartementet (2024) og Gassnova / CCS Norway[^regjeringen-aapning-2024] [^ccsnorway-transport-storage] [^gassnova-ccs-projects] | Skyldes trolig avrunding og ulik angivelse av indre versus ytre nominell rørdiameter samt målepunkt fra kystlinje kontra landanlegg/brønnramme. |
| **Volum på mellomlagringstanker (Fase 1 og Fase 2)** | **`8 750 m³`** eksisterende kapasitet (12 tanker) og **`ca. 15 300 m³`** etter utvidelse med 9 nye tanker (`+6 550 m³`) i DSBs høringsdokument[^dsb-utvidelse-fase2] | **`680 m³` per tank** hos Gassnova / CCS Norway[^ccsnorway-transport-storage] [^gassnova-ccs-projects] (som for 12 tanker gir `8 160 m³`, mot `~729 m³` brutto per tank utledet av DSB-tallene) | Gjenspeiler sannsynligvis forskjellen mellom netto operasjonelt arbeidsvolum (maks tillatt fyllingsgrad) hos Gassnova og brutto geometrisk tankvolum lagt til grunn i DSBs mengdeberegning. |
| **Idriftsettelsesår («2024» vs. «2025»)** | Første testlast **`mai 2025`**, første injeksjon i Aurora **`21. august 2025`**, og formell driftsfase fra **`1. oktober 2025`** hos Northern Lights, Equinor og Energidepartementet[^regjeringen-driftsfase-2025] [^norlights-completion-2025] [^equinor-first-co2-2025] | *«Commissioning: 2024 / Operational since 2024»* på TotalEnergies' prosjektside[^totalenergies-nl] | TotalEnergies viser til mekanisk ferdigstillelse og offisiell åpning av terminalen `26. september 2024`[^regjeringen-aapning-2024], mens faktisk $\text{CO}_2$-mottak, injeksjon og formell driftsfase startet i **2025**. |
| **Matrikkelnummer og områdenavn i Øygarden** | **`gnr. 241, bnr. 194`** i Kartverkets adresseregister for Ljøsøyvegen 97[^kartverket-adresse-ljosoyvegen-97]; områdenavn **Naturgassparken** i KU (2019)[^ku-el001-2019] | **`gnr./bnr. 241/180, 241/237, 241/238 og 241/257`** hos DSB for Fase 2 på Ljøsøyvegen 97[^dsb-utvidelse-fase2]; områdenavn **Energiparken** i nyere vedtak[^norskeutslipp-aurora-2025] [^esa-uttalelse-2025] | Terminaltomten strekker seg over flere utskilte bruksnumre på Ljøsøyna rundt vegadressens representasjonspunkt, og industriparken har skiftet navn fra Naturgassparken til Energiparken. |
| **Selskapsform i omtale** | **`NORTHERN LIGHTS JV DA`** (org.nr `926 655 779`) i Brønnøysundregistrene, hos Havtil og Miljødirektoratet[^brreg-northern-lights-main] [^havtil-samtykke-2025] [^miljodir-aurora-fase2-2026] | Omtalt som `Northern Lights JV AS` i en nyhetsmelding fra ED (`29.10.2025`)[^regjeringen-driftsfase-2025] og `Northern Lights JV ASA` i en samtykkeomtale hos DSB[^dsb-idriftsettelse-samtykke] | Ren skrivefeil i enkeltsaker; Enhetsregisterets registrering som ansvarlig selskap med delt ansvar (**`DA`**) er juridisk autoritativ[^brreg-northern-lights-main]. |

### 4.2 Åpne og ubekreftede punkter for Intermission-avklaring

1. **Eksakt status etter storulykkeforskriften på Ljøsøyvegen 97:** De innhentede offentlige DSB-dokumentene dokumenterer samtykke etter *forskrift om håndtering av farlig stoff `§ 17` fjerde ledd* og kvantitative risikokonturer[^dsb-idriftsettelse-samtykke] [^dsb-utvidelse-fase2], men bekrefter ikke eksplisitt om `NORTHERN LIGHTS JV DA AVD RONG` i tillegg er meldt inn som meldepliktig (`§ 6`) eller sikkerhetsrapportpliktig (`§ 9`) virksomhet etter *storulykkeforskriften* (eventuelt utpekt som dominovirksomhet etter `§ 8` på grunn av nabovirksomheter i Energiparken)[^lovdata-storulykkeforskriften]. Dette bør verifiseres mot DSBs storulykkeregister dersom Stage 2 krever eksplisitt klassifisering.
2. **Oppdatert leveransetidslinje for Hafslund Celsio (Oslo CCS):** Etter at Klemetsrud-prosjektet ble satt i kostnadsreduksjonsfase våren 2023[^gassnova-status-2024], omtaler Energidepartementet og Northern Lights høsten 2025 fortsatt Hafslund Celsio som én av de to norske Langskip-aktørene[^regjeringen-driftsfase-2025] [^norlights-completion-2025], men endelig dato for første $\text{CO}_2$-leveranse fra Oslo til Øygarden bør bekreftes ved behov.
3. **Detaljspesifikasjoner for lossearm og eksportsettpunkter på land:** Åpne primærkilder dokumenterer laste- og lagringsbetingelser (`15 barg`, `-26 °C`) samt reservoarbetingelser (`~200–300 bar`, `~100 °C`)[^ccsnorway-transport-storage] [^cslf-nl-presentation-2022], men spesifiserer ikke mekanisk utførelse/kapasitetsrate (m³/t) for lossearmen(e) på Jetty 1/Jetty 2 eller eksakt utløpstrykk og -temperatur nedstrøms eksportpumper og varmevekslere i Øygarden.

<!-- okf:adjudications-start -->
> **Intermission Adjudications**
> - **[CHECK LATER]** Eksakt status etter storulykkeforskriften på Ljøsøyvegen 97
> - **[CHECK LATER]** Oppdatert leveransetidslinje for Hafslund Celsio (Oslo CCS)
> - **[CHECK LATER]** Detaljspesifikasjoner for lossearm og eksportsettpunkter på land
<!-- okf:adjudications-end -->

[^norlights-what-we-do]: What we do - Northern Lights
[^equinor-first-co2-2025]: Første CO2 lagret i Northern Lights - Equinor
[^brreg-northern-lights-sub]: Brønnøysundregistrene — Underenhet NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^havtil-samtykke-2025]: Northern Lights – samtykke til bruk - Havtil
[^regjeringen-driftsfase-2025]: Northern Lights-anleggene ferdigstilt og i driftsfase - regjeringen.no
[^norlights-completion-2025]: Northern Lights JV receives confirmation of completion
[^norlights-phase2-2026]: Northern Lights Phase 2: Expanding Europe's CO₂ Storage Capacity
[^brreg-northern-lights-main]: Brønnøysundregistrene — Hovedenhet NORTHERN LIGHTS JV DA (926 655 779)
[^totalenergies-nl]: Northern Lights: a CO2 transport and storage project to reduce industrial emissions in Europe | TotalEnergies.com
[^shell-nl-fid-2025]: Northern Lights investerer i kapasitetsutvidelse med ny kommersiell avtale | Shell Norge
[^havtil-oppstart-tilsyn-2025]: Northern Lights – oppstart av CO2 anlegg - Havtil
[^ku-el001-2019]: Konsekvensutredning - EL001 Northern Lights
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
[^dsb-utvidelse-fase2]: Utvidelse av CO2 mellomlagringsanlegg på Ljøsøyvegen, Øygarden kommune - DSB
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (terrenghøyde) — Northern Lights Øygarden
[^norskeutslipp-kaianlegg-2025]: Tillatelse etter forurensningsloven til anleggsarbeider i sjø for å oppnå tilstrekkelig seilingsdyp for nytt kaianlegg - Norske utslipp
[^norskeutslipp-aurora-2025]: Tillatelse etter forurensningsloven (Aurorafeltet EL001) - Norske utslipp
[^esa-uttalelse-2025]: ESA publiserer uttalelse om CO2-lagring i Norge | EFTA Surveillance Authority
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97-området
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (overflatehøyde) — Northern Lights Øygarden
[^ccsnorway-transport-storage]: CO2 transport and storage | The Northern Lights project - CCS Norway
[^regjeringen-fase2-2025]: CO2-lagringskapasiteten for Northern Lights utvides - regjeringen.no
[^gassnova-ccs-projects]: Norcem, Hafslund Oslo Celsio and Northern Lights | CCS Projects
[^gassnova-status-2024]: Status, Longship 21.02.2024 - Gassnova
[^equinor-fid-fase2-2025]: Investing NOK 7.5 billion in expansion of the groundbreaking Northern Lights CCS-project
[^cslf-nl-presentation-2022]: Northern Lights – Presentation and status update CSLF – 27.06.2022
[^norlights-northern-purpose-2026]: Northern Purpose arrives in Norway
[^regjeringen-aapning-2024]: Et historisk gjennombrudd for CO2-håndtering - regjeringen.no
[^miljodir-rorledning-2022]: Northern Lights søker om tillatelse til utslipp i forbindelse med klargjøring og oppstart av ny rørledning - miljodirektoratet.no
[^miljodir-aurora-fase2-2026]: Northern Lights JV DA søker om installering og klargjøring av undervannsinfrastruktur for økt CO2-lagring på Aurorafeltet i Nordsjøen - miljodirektoratet.no
[^lovdata-co2-lagringsforskriften]: Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen (Lovdata offentlige data)
[^havtil-co2-sikkerhetsforskriften]: Forskrift om sikkerhet og arbeidsmiljø ved transport og injeksjon av CO2 på kontinentalsokkelen (CO2-sikkerhetsforskriften) - Havtil
[^sodir-veiledning]: Veiledning for søknad om tillatelse - Sokkeldirektoratet
[^miljodir-finansiell-sikkerhet]: Nærmere bestemmelser om finansiell sikkerhet for CO2-lagring - miljodirektoratet.no
[^norlights-green-light-2025]: Green light for CO2 injection and storage - Northern Lights
[^kvotetillatelse-aurora-2023]: Tillatelse til kvotepliktige utslipp av klimagasser for Aurora
[^havtil-paragraf7]: CO2-sikkerhetsforskriften § 7 Styring av virksomheten - Havindustritilsynet
[^havtil-pud-sikkerhet]: Forhold som gjelder sikkerhet og arbeidsmiljø i plan for utbygging og drift av undersjøisk reservoar til injeksjon og lagring av CO2 - Havtil
[^dsb-idriftsettelse-samtykke]: Samtykke til idriftsettelse av mottaksanlegg for CO2 i Øygarden kommune - DSB
[^lovdata-storulykkeforskriften]: Forskrift om tiltak for å forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer (storulykkeforskriften) (Lovdata offentlige data)
[^dsb-veiledning-storulykke]: Veiledning til storulykkeforskriften - DSB
