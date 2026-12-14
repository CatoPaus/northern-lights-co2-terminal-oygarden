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
You are an expert Norwegian CCS curriculum designer and technical scriptwriter executing **Stage 2 (Structured Course Synthesis)** in **Norwegian (Bokmål)**.

VERIFIED STAGE 1 RESEARCH (PRIMARY SOURCE OF TRUTH):
{{researchFile}}

VOICE & STYLE GUIDE:
{{toneRules}}

TASK:
Transform the verified Stage 1 research into a comprehensive, interactive **Norwegian (Bokmål)** technical and regulatory course on **Northern Lights CO₂-mottaksterminal i Øygarden** (4–5 deep modules covering: (1) Virksomhetsprofil, Øygarden-lokalisering og Langskip-verdikjeden; (2) Teknisk prosess fra skip til reservoar — Fase 1 og Fase 2; (3) Regelverk, konsesjoner og tilsynsregime; (4) HMS-risikobilde, kryogen CO₂-håndtering og reservoarovervåking).

STRICT CONTRACT RULES:
1. **Full-Depth 1:1 Read-Along Prose:** Write `scriptBody` and every `trainingModules[*].narration` as 2–3 rich, natural paragraphs separated by `\n\n` in Norwegian (Bokmål). Do NOT include bullet lists inside `scriptBody` or `narration`.
2. **Verified Inline OKF Citations (`[^id]`):** Cite exact verified `[^<source-id>]` keys from Stage 1 `sources[]` inline on factual claims, figures, and statutory duties across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. Never invent unknown `[^id]` keys, never paste raw `https://` URLs, and never place `[^id]` inside `title`, `subtitle`, `visualPrompt`, `diagram`, or `quiz[*].options`.
3. **Interactive Mermaid FlowDiagrams:** Populate `overviewDiagram` and each `trainingModules[*].diagram` with clean `flowchart LR` or `flowchart TD` Mermaid diagrams (always double-quoting labels with parentheses/punctuation, e.g. `A["Ljøsøyvegen 97 (Øygarden)"] --> B["Aurora (EL001)"]`; zero HTML tags or `[^id]` footnotes inside diagrams).
4. **Text-Free West-Coast Norwegian Visual Prompts (`overviewVisualPrompt` & `trainingModules[*].visualPrompt`):** Write concise, evocative **English** scene directions for 16:9 clean editorial illustrations grounded in Øygarden's coastal West Norway setting (~5 m coastal plateau, dark coastal bedrock, North Sea horizon, Nordic daylight, slender 30+ m vertical white cylindrical CO₂ storage tanks, modern import jetty, contemporary Norwegian industrial PPE/hi-vis gear). Depict any depicted clipboards, checklists, or screens with abstract text-free horizontal line strokes or clean geometric blocks — strictly zero text, letters, numbers, or signage.
5. **Checklists, Quiz & Scenarios:** Include 3 `checklistGroups[]` (plain strings without leading `- `), 5–6 `quiz[]` items with 4 options each and cited `explanation`, and 3 realistic `scenarios[]` with cited `recommendedAction`.
