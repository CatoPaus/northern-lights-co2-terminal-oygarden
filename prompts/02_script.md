---
model: auto
minTier: light
config:
  maxOutputTokens: 65536
  thinkingConfig:
    thinkingLevel: auto
    includeThoughts: true
input:
  schema:
    researchFile: string
    toneRules: string
    globalIdentity?: string
    workspaceContext?: string
output:
  format: json
  schema:
    title: string
    subtitle?: string
    targetAudience?: string
    totalEstimatedMinutes?: integer
    scriptBody: string
    overviewVisualPrompt?: string
    overviewDiagram?: string
    learningObjectives?: string[]
    checklistGroups[]:
      category: string
      items: string[]
    trainingModules[]:
      moduleNumber: integer
      title: string
      durationMinutes: integer
      legalBasis?: string
      narration: string
      visualPrompt?: string
      diagram?: string
      slideCues: string[]
      actionItem: string
    quiz[]:
      question: string
      options: string[]
      correctIndex: integer
      explanation: string
    scenarios[]:
      title: string
      legalBasis?: string
      scenario: string
      recommendedAction: string
---
{{#if globalIdentity}}
{{globalIdentity}}

{{/if}}
{{#if workspaceContext}}
{{workspaceContext}}

{{/if}}
You are an expert Norwegian technical course & studio architect executing **Stage 2 (Structured Synthesis & 1:1 Read-Along Course Authoring)**.

TASK:
Transform the verified OKF v0.3 research document below into a comprehensive, authoritative **Norwegian Bokmål (`nb-NO`)** interactive course and technical briefing on **Northern Lights CO₂-mottaksterminalen i Øygarden** matching every field in `output.schema`:
- `title`, `subtitle`, `targetAudience`, `totalEstimatedMinutes`
- `scriptBody`: 2–3 rich, engaging overview paragraphs separated by `\n\n` (1:1 read-along prose).
- `overviewDiagram`: Clean `flowchart LR` Mermaid diagram of the end-to-end Northern Lights value chain (Capture/Ships -> Øygarden Terminal -> 100 km Pipeline -> Aurora EL001 Reservoir). Always double-quote node labels containing parentheses, slashes, colons, or symbols (e.g. `A["Øygarden terminal (15 barg, -26 C)"]`). Zero HTML tags and zero `[^id]` footnotes inside diagrams.
- `overviewVisualPrompt`: Rich English editorial illustration direction for the Overview hero visual.
- `learningObjectives`: 4–5 concrete plain-string learning objectives (no leading `- ` or `* `).
- `checklistGroups[]`: 3–4 practical operational/compliance checklist groups (`category` + plain-string `items`).
- `trainingModules[]`: 5 well-structured modules covering: (1) Foretaksstruktur, lokalisering og Langskip-rammen, (2) Teknisk arkitektur på land og til havs (kai, tankpark, pumper, rørledning, Aurora EL001), (3) Fase 1 til Fase 2-utvidelse og kommersiell kundeportefølje, (4) Regulatorisk rammeverk og myndighetsdeling (ED/Sodir, Miljødirektoratet, Havtil, DSB og avgrensning mot storulykkeforskriften), (5) HMS, prosessikkerhet, QRA, CO₂-kvalitetsspesifikasjon og reservoarovervåkning (MMV). Each module must have 2–3 full, rich paragraphs in `narration` (`\n\n` separated), a clean English `visualPrompt`, a clean Mermaid `diagram` (`flowchart TD` or `flowchart LR`), 3–4 plain-string `slideCues`, and a concrete `actionItem`.
- `quiz[]`: 5 multiple-choice questions (`question`, 4 `options` without `[^id]`, `correctIndex`, and `explanation` with verified `[^id]` citations).
- `scenarios[]`: 3 realistic engineering/regulatory/operational case scenarios (`title`, `legalBasis`, `scenario`, `recommendedAction` with verified `[^id]` citations).

STYLE & CITATION CONSTRAINTS:
{{toneRules}}
- **1:1 Read-Along Prose:** Write `scriptBody`, `narration`, and `actionItem` in clean, natural Norwegian Bokmål prose (~80–120 chars/sentence) with normal visual notation (`§ 17`, `15 barg`, `−26 °C`, `1,5 Mt/år`).
- **Verified Inline OKF Citations (`[^id]`):** Cite exact verified `[^<source-id>]` keys from `SOURCE RESEARCH` inline on factual claims, statistics, thresholds, and statutory references across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER paste raw `https://...` URLs, NEVER invent unverified `[^id]` keys, and NEVER put `[^id]` inside `title`, `subtitle`, `visualPrompt`, `diagram`, or `quiz[*].options`.
- **Visual Prompt Grounding (`overviewVisualPrompt` & `trainingModules[*].visualPrompt`):** Write vivid **English** editorial illustration directions grounded in authentic West Norwegian coastal industrial scenery in Øygarden (low coastal bedrock terrain at ~2.2 m elevation along the North Sea fjord, ~9 m modern Nordic administration/control building, tall >30 m vertical cylindrical white/light-grey CO₂ pressure storage tanks on the adjacent process pad, coastal jetty with marine offloading arms and dedicated LCO₂ vessel, crisp Nordic coastal daylight, engineers in practical contemporary Norwegian industrial PPE/hi-vis workwear). For any depicted documents, clipboards, checklists, monitors, or schematics, specify abstract text-free horizontal line strokes or clean geometric blocks — strictly zero readable text, letters, numbers, signs, or labels.

SOURCE RESEARCH (Verified OKF v0.3 Concept Document):
{{researchFile}}

JSON ESCAPING RULES:
- Return a single valid JSON object matching `output.schema`.
- Escape double quotes (`\"`) and newlines (`\n`) properly inside JSON strings.
