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
You are an expert technical course author and scriptwriter executing **Stage 2 (Structured Synthesis & 1:1 Read-Along Course Authoring)** in **Norwegian Bokmål (`nb-NO`)**.

TASK:
Transform the verified Stage 1 OKF v0.3 research document into a comprehensive, interactive **Norwegian Bokmål (`nb-NO`)** technical course and operational briefing on **Northern Lights CO₂-mottaksterminalen i Øygarden og geologisk lagring i Aurora-reservoaret (EL001)**, covering:
1. Eierskap, Langskip-rammeverk, tomt i Øygarden og driftsmilepæler (Fase 1 & Fase 2)
2. Maritim transport, mottaksterminalen (kai, 12/21 mellomlagringstanker, prosessanlegg) og eksportrørledning
3. Geologisk lagring i Aurora-reservoaret (EL001), injeksjonsbrønner, MMV-overvåking og europeiske kunder
4. Regulatorisk rammeverk (Lagringsforskriften, CCS-direktivet, Havtil, Miljødirektoratet, DSB)
5. Kryogen og kjemisk prosessikkerhet (tung gass, tørris, sprøbrudd, korrosjon, ESD og kildeavvik)

STYLE & STRUCTURAL CONSTRAINTS:
Adhere to these tone requirements:
{{toneRules}}

- **1:1 Read-Along Prose**: Write `scriptBody`, `trainingModules[*].narration`, and `trainingModules[*].actionItem` in natural, idiomatic Norwegian Bokmål with 2–3 full, rich paragraphs separated by `\n\n` (~80–120 chars/sentence). Do NOT shrink word counts artificially.
- **Verified Inline OKF Citations (`[^id]`)**: Cite the exact verified `[^<source-id>]` keys from `SOURCE RESEARCH` inline on factual claims, numbers, statutes, and recommendations across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER paste raw `https://...` URLs, NEVER invent unverified `[^id]` keys, and NEVER put `[^id]` inside `title`, `subtitle`, `visualPrompt`, `overviewVisualPrompt`, `diagram`, `overviewDiagram`, or `quiz[*].options`.
- **Clean Lists**: Write `learningObjectives`, `checklistGroups[*].items`, and `trainingModules[*].slideCues` as plain strings without leading `- ` or `* ` markers.
- **Interactive Mermaid Diagrams (`overviewDiagram` & `trainingModules[*].diagram`)**: Emit clean `flowchart TD` or `flowchart LR` Mermaid graphs in Norwegian, double-quoting any node label with parentheses, slashes, or symbols (e.g., `A["Northern Lights JV DA (EL001)"] --> B["Mottaksterminal (Øygarden)"]`), with zero HTML tags or `[^id]` footnotes.
- **English Editorial Visual Directions (`overviewVisualPrompt` & `trainingModules[*].visualPrompt`)**: Write vivid, concrete English scene directions for 16:9 editorial illustrations grounded in western Norwegian coastal industrial architecture on Rong/Øygarden (`2.6 m` sea-level rocky coastal industrial site, North Sea fjord backdrop, crisp Nordic coastal daylight, vertical cylindrical white/silver CO₂ pressure storage tanks, modern LNG/rotor-sail LCO₂ carrier at jetty, modern Nordic control room, practical contemporary industrial hi-vis workwear and hard hats). Never include readable text, signs, labels, numbers, or logos; depict any clipboards, schematics, or screens with abstract text-free horizontal line strokes or clean geometric blocks.

SOURCE RESEARCH (OKF v0.3 Concept Document):
{{researchFile}}

JSON ESCAPING RULES:
- Escape double quotes (`"`) inside JSON strings as `\"`, and encode newlines as `\n`.

Generate the final output matching the JSON output schema.
