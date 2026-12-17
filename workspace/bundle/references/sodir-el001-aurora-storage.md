---
type: Reference
title: "Sokkeldirektoratet FactMaps: Utnyttelsestillatelse EL001 og bekreftelsesbrønn 31/5-7 (Eos)"
description: "Offisielle NLOD-åpne data fra Sokkeldirektoratets FactMaps API for CO2-lagringstillatelse EL001 (Aurora) og bekreftelsesbrønn 31/5-7 Eos i Nordsjøen."
tags: [sodir, el001, aurora, eos, co2-storage, open-data]
status: stable
generated:
  by: "sodir-open-data-sync/1.0"
  at: "2026-12-17T09:35:00Z"
verified:
  - by: "sodir-open-data-sync/1.0"
    at: "2026-12-17T09:35:00Z"
stale_after: "2027-06-17T09:35:00Z"
sources:
  - id: sodir-factmaps-el001
    resource: "https://factmaps.sodir.no/api/rest/services/Factmaps/FactMapsWGS84/MapServer/627/query?where=baaName%3D%27EL001%27&outFields=*&returnGeometry=false&f=json"
    title: "Sokkeldirektoratet FactMaps API — CO2 Exploitation Licence EL001 (NPDID 34751726)"
    mime_type: "application/json"
  - id: sodir-factmaps-wellbore-31-5-7
    resource: "https://factmaps.sodir.no/api/rest/services/Factmaps/FactMapsWGS84/MapServer/207/query?where=wlbWellboreName%20LIKE%20%2731/5-7%25%27&outFields=*&returnGeometry=false&f=json"
    title: "Sokkeldirektoratet FactMaps API — CO2-storage Wellbore 31/5-7 Eos (NPDID 8951)"
    mime_type: "application/json"
---

# Sokkeldirektoratet: Utnyttelsestillatelse EL001 og brønn 31/5-7 (Eos)

## Utnyttelsestillatelse EL001 (`NPDID 34751726`)
- **Tillatelsesnavn og type**: `EL001` — `EXPLOITATION LICENCE` (utnyttelsestillatelse for CO₂-lagring på norsk sokkel)[^sodir-factmaps-el001]
- **Gyldig fra**: `2019-01-11`[^sodir-factmaps-el001]
- **Omfattede blokker og areal** (samlet areal **1 406 km²**):
  - Blokk `31/4`: `51,0 km²`[^sodir-factmaps-el001]
  - Blokk `31/5`: `271,0 km²`[^sodir-factmaps-el001]
  - Blokk `31/7`: `77,0 km²`[^sodir-factmaps-el001]
  - Blokk `31/8`: `512,0 km²`[^sodir-factmaps-el001]
  - Blokk `31/9`: `495,0 km²`[^sodir-factmaps-el001]

## Bekreftelsesbrønn `31/5-7` (`31/5-A7 EOS`, `NPDID 8951`)
- **Operatør**: Northern Lights JV DA (`cmpNpdidCompany: 35000015`)[^sodir-factmaps-wellbore-31-5-7]
- **Formål og kategori**: `WILDCAT-CCS` (`EXPLORATION`), boretillatelse `1799-L`[^sodir-factmaps-wellbore-31-5-7]
- **Boreperiode og rigg**: Boret av halvt nedsenkbar rigg `WEST HERCULES` fra `2019-12-02` til `2020-03-06` (`97` boredøgn), status `PLUGGED`, innhold `WATER`[^sodir-factmaps-wellbore-31-5-7]
- **Geografisk posisjon**: Nordsjøen, `60.576425° N, 3.443367° E` (ED50), havdyp `307,0 m`[^sodir-factmaps-wellbore-31-5-7]
- **Dybde, temperatur og geologi**: Total vertikal dybde (`TVD`) `2 914,9 m RKB` (`MD 2 915,0 m RKB`), bunnhullstemperatur `115 °C`, eldste gjennomborede formasjon `STATFJORD GP` (tidlig jura)[^sodir-factmaps-wellbore-31-5-7]

[^sodir-factmaps-el001]: Sokkeldirektoratet FactMaps API — CO2 Exploitation Licence EL001 (NPDID 34751726)
[^sodir-factmaps-wellbore-31-5-7]: Sokkeldirektoratet FactMaps API — CO2-storage Wellbore 31/5-7 Eos (NPDID 8951)
