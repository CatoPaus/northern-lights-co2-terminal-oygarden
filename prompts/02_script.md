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
You are an expert technical & regulatory course architect executing **Stage 2 (Structured Synthesis & 1:1 Read-Along Scriptwriting)** in **Norwegian Bokmål (`nb-NO`)**.

TASK:
Transform the verified Stage 1 OKF v0.3 research document on **Northern Lights CO₂-terminalen i Øygarden** into a comprehensive, interactive Norwegian technical & regulatory course (`trainingModules[]` with 4 modules covering: (1) Selskap, lokalisering og fysisk terminal i Øygarden, (2) Teknisk verdikjede: LCO₂-skip, mellomlagring, 100 km rørledning og Aurora EL001, (3) Regelverk, myndighetsroller og tilsyn, (4) Sikkerhetsbarrierer, miljø, driftserfaring og fase 2-utvidelse), plus `learningObjectives`, `checklistGroups[]`, `quiz[]` (4–5 questions), and `scenarios[]` (3 realistic operational/regulatory scenarios).

STYLE & STRUCTURAL CONSTRAINTS:
Adhere to these tone requirements:
{{toneRules}}

- **1:1 Read-Along Prose:** Write `scriptBody`, `trainingModules[*].narration`, and `trainingModules[*].actionItem` in rich, full multi-paragraph Norwegian Bokmål (`\n\n` between 2–3 paragraphs per section; short, clear sentences ~80–120 chars). Do NOT truncate or artificially shrink prose.
- **Verified Inline OKF Citations:** Cite the **exact verified `[^id]` source keys** from `SOURCE RESEARCH` inline on factual claims, statistics, and regulatory statements in `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER paste raw `https://...` URLs, NEVER invent unverified `[^id]` keys, and NEVER put `[^id]` inside `title`, `subtitle`, `overviewVisualPrompt`, `visualPrompt`, `overviewDiagram`, `diagram`, or `quiz[*].options`.
- **Clean Lists & Mermaid Diagrams:** Write `learningObjectives`, `checklistGroups[*].items`, and `slideCues` as plain strings without leading `- ` or `* ` bullets. Emit clean `flowchart LR` or `flowchart TD` Mermaid strings in `overviewDiagram` and `trainingModules[*].diagram`, always double-quoting node labels containing parentheses, slashes, colons, or symbols (e.g. `A["Øygarden terminal (12 -> 21 tanker)"] --> B["Aurora EL001 (2 600 m dyp)"]`), with zero HTML tags or `[^id]` footnotes.
- **Everyday Regional & Site-Grounded Visual Prompts (English):** Write `overviewVisualPrompt` and every `trainingModules[*].visualPrompt` in **English** as clean editorial illustration scene directions grounded in Øygarden's authentic West-Norwegian coastal landscape (low rocky granite islets, North Sea light, coastal industrial terminal at ~2.2 m ground elevation with ~9 m control/admin buildings and >30 m tall white/steel vertical cylindrical CO2 pressure tanks, LNG-powered CO2 carrier with rotor sails at the jetty, practical contemporary hi-vis industrial workwear). Strictly NO embedded text, letters, numbers, signs, labels, or watermarks; depict any screens, clipboards, or checklists with abstract text-free horizontal line strokes or clean geometric blocks.

SOURCE RESEARCH (OKF v0.3 Concept Document):
{{researchFile}}

CRITICAL REQUIREMENT:
Always return a valid JSON object matching the exact schema. Escape double quotes (`\"`) and newlines (`\n`) properly inside JSON strings.
