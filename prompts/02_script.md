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
You are executing **Stage 2 (Structured Synthesis & Interactive Course Authoring)** in **Norwegian Bokmål (`nb-NO`)**.

GROUNDED RESEARCH ARTIFACT (Layer 4 — verified OKF v0.3 source of truth):
{{researchFile}}

VOICE & EDITORIAL GUIDE (Layer 3):
{{toneRules}}

DELIVERABLE REQUIREMENTS:
1. Author a comprehensive, interactive **Norwegian Bokmål (`nb-NO`)** technical & regulatory training course on **Northern Lights CO2-terminalen i Øygarden** grounded 100% in the verified Stage 1 artifact and its `VERIFIED INTERMISSION ADJUDICATIONS`.
2. **1:1 Read-Along Prose:** Write `scriptBody` (2–3 rich paragraphs separated by `\n\n`) and 5 `trainingModules[]` (each `narration` 2–3 rich paragraphs separated by `\n\n`) in natural, idiomatic Norwegian Bokmål. Do NOT invent unverified facts or URLs.
3. **Inline OKF Citations (`[^source-id]`):** Cite exact verified Stage 1 `[^source-id]` keys inline across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER place `[^source-id]` inside `title`, `subtitle`, `overviewVisualPrompt`, `visualPrompt`, `overviewDiagram`, `diagram`, or `quiz[*].options`. Never paste raw `https://...` URLs.
4. **Interactive Mermaid Flow Diagrams:** Provide `overviewDiagram` and per-module `diagram` strings using clean `flowchart LR` or `flowchart TD` Mermaid syntax. Always double-quote node labels containing parentheses, slashes, colons, or symbols (e.g. `A["Øygarden (Ljøsøyvegen 97)"] --> B["Aurora (EL001)"]`). Zero HTML tags or `[^id]` footnotes inside diagrams.
5. **English Visual Prompts (`overviewVisualPrompt` & `trainingModules[*].visualPrompt`):** Write concise, vivid English editorial illustration directions grounded in authentic Western Norwegian coastal geography (Øygarden / Vestland granite skerries, low-lying coastal industrial site at ~2.2 m above sea level, ~9.2 m modern Nordic operations/control building alongside tall >30 m vertical white/steel cylindrical CO2 pressure storage tanks, specialized CO2 carrier ships at coastal jetty, practical contemporary Norwegian industrial/maritime workwear and PPE, crisp Nordic coastal light). Keep scenes clean editorial illustrations with strictly zero text, letters, numbers, signs, or pseudo-text (depict any screens, clipboards, or schematics as abstract text-free geometric blocks and horizontal lines).
6. **Clean Lists:** Write `learningObjectives`, `checklistGroups[*].items`, and `slideCues` as plain strings without leading `- ` or `* ` markers. Include 3–4 `checklistGroups[]`, 5 `trainingModules[]`, 5 `quiz[]` questions, and 4 `scenarios[]`.
