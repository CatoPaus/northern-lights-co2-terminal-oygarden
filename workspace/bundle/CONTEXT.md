# Northern Lights CO₂-mottaksterminalen i Øygarden: teknisk arkitektur, kapasitet, regelverk, sikkerhet og drift — Portable OKF v0.3 + ICM Routing Map (`CONTEXT.md`)

> Kildestyrt teknisk, operasjonell og regulatorisk grunnlagsanalyse av Northern Lights JV DAs CO₂-mottaksterminal i Energiparken i Øygarden og tilknyttet undersjøisk lagringsinfrastruktur i Aurora-komplekset (EL001).

Portable, vendor-neutral **Open Knowledge Format (`OKF v0.3`, `okf_version: "0.3"`)** bundle (4 concepts: 1 `human-reviewed`, 3 `machine-confirmed`, 55 cited source entry/entries · License: `Apache-2.0`). Consumable by **any** AI agent, LLM, IDE, or RAG pipeline (Gemini, Claude, ChatGPT, Grok, Cursor, local Gemma/Llama, or deterministic code) with **zero runtime dependencies**.

---

## Consumer Rules (`OKF v0.3` §§5 & 11.2)

1. **Progressive Disclosure:** Start at [`index.md`](index.md) or [`llms.txt`](llms.txt) and load only the concept files needed for the user query.
2. **Current Lifecycle (`status`):** Treat `stable` (or omitted `status`) concepts as current. Treat `draft`, `deprecated` (follow `superseded_by`), and unknown `status` values as non-current.
3. **Current-Only Trust (`trust_tier`):** Compute trust strictly from `verified[]` events where `verified[].at >= generated.at` (`human:<id>` -> `human-reviewed`; `<producer>/<version>` -> `machine-confirmed`; none or older than `generated.at` -> `unverified`).
4. **Freshness & Verbatim Provenance:** Treat `now >= stale_after` (or unparseable `stale_after`) as stale ("re-check upstream"), and preserve inline `[^source-id]` citations bound to `frontmatter.sources[]`.

---

## Concept Routing Table

| Concept | Type | Status | Trust Tier | Freshness | Sources |
| :--- | :--- | :--- | :--- | :--- | ---: |
| [Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen](references/co2-lagringsforskriften.md) | `Reference` | `stable` | `machine-confirmed` (`northern-lights-open-data-sync/1.0`) | fresh (until `2027-03-18T06:46:32Z`) | 1 |
| [Northern Lights JV DA og landanlegget i Øygarden (Brreg og Kartverket)](references/northern-lights-jv-da-oygarden.md) | `Reference` | `stable` | `machine-confirmed` (`northern-lights-open-data-sync/1.0`) | fresh (until `2027-01-17T06:46:41Z`) | 6 |
| [Forskrift om tiltak for å forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer (storulykkeforskriften)](references/storulykkeforskriften.md) | `Reference` | `stable` | `machine-confirmed` (`northern-lights-open-data-sync/1.0`) | fresh (until `2027-03-18T06:46:32Z`) | 1 |
| [Northern Lights CO₂-mottaksterminalen i Øygarden: teknisk arkitektur, kapasitet, regelverk, sikkerhet og drift](research/northern-lights-co-mottaksterminalen-i-oygarden.md) | `Research Concept` | `stable` | `human-reviewed` (`human:Cato-Paus-Skrede`) | fresh (until `2027-01-17T06:57:22Z`) | 47 |

---

## Bundle Entrypoints & Surfaces

* [`index.md`](index.md) — Official OKF v0.3 progressive-disclosure directory index (`okf_version: "0.3"`).
* [`llms.txt`](llms.txt) — Standard `llms.txt` machine-readable index for web crawlers and external LLMs.
* [`log.md`](log.md) — Chronological OKF v0.3 bundle audit log (`## YYYY-MM-DD`).
* [`a2ui.html`](a2ui.html) — Self-contained offline A2UI v1.0 interactive Studio surface.
* [`viz.html`](viz.html) — Self-contained offline Cytoscape.js OKF v0.3 provenance graph explorer.
