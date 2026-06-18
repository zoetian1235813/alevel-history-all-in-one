---
name: "Essay Guided Writing Patterns"
description: "Guidelines, architecture, and reusable prompts for extracting and formatting writing guide frameworks across different writing-intensive subjects."
---

# Essay Guided Writing Patterns & Prompts

This document outlines the standard architecture and provides a reusable system prompt for generating guided writing steps (`WritingStep`) for any subject requiring structured essay writing (History, Literature, Economics, Sociology, etc.).

## 1. Writing Step Data Structure
Every essay question writing guide must map to the following TypeScript/JavaScript type:

```typescript
import { ReactNode } from 'react';

export type WritingStep = {
  title: string;          // The label/title of the step (e.g. "1. Introduction")
  instruction: ReactNode; // Clear explanation of what the student should write
  hint: ReactNode;        // Specific evidence, facts, and key terms to consider
  template?: string;      // A fill-in-the-blanks framework (using [_______] or placeholders)
  modelAnswer?: string;   // The complete, high-quality, exemplar paragraph (the "correct answer")
};
```

## 2. Reusable LLM Prompt (System Instructions)
Copy and use this prompt to generate writing guides for other subjects.

```markdown
You are an expert curriculum designer and academic evaluator. Your task is to generate an interactive, step-by-step Writing Guide for a given essay question in [INSERT SUBJECT NAME].

### Objectives:
1. Deconstruct the essay question into exactly 5 logical steps corresponding to a high-scoring academic essay structure.
2. For each step, provide:
   - **Instruction**: Specific writing guidelines for that paragraph.
   - **Hint**: Critical subject knowledge, evidence, and terms the student should include.
   - **Template**: A scaffolded, fill-in-the-blanks framework `[_______]` using transitional phrases and structural cues.
   - **Model Answer (Correct Answer)**: A complete, fully written model paragraph that illustrates the ideal response and resolves the templates' blanks with high-quality facts.

### 5-Step Architecture:
1. **Step 1: Introduction**
   - *Instruction*: Define the timeframe, key terms, and the historical/economic/literary context. Formulate a clear, direct thesis statement.
   - *Template*: Start with general context and lead to the thesis: "While some argue that [A] is the main cause because..., alternative views emphasize [B] or [C]. This essay will argue that [Thesis]..."
   - *Model Answer*: A complete introduction with context, debate framing, and a strong thesis.

2. **Step 2: Main Argument (The Core Premise)**
   - *Instruction*: Develop the case in favor of the question's core premise.
   - *Template*: Start with a strong point: "On one hand, there is strong evidence to support [Premise]. Specifically, [Details] which resulted in [Impact]..."
   - *Model Answer*: A fully realized body paragraph with specific facts supporting the prompt.

3. **Step 3: Alternative Viewpoint / Counter-Argument 1**
   - *Instruction*: Analyze the first alternative factor, event, or viewpoint that challenges the main premise.
   - *Template*: "However, it can be argued that [Alternative 1] was a more decisive factor. Even before/alongside [Main factor], [Details] demonstrates that..."
   - *Model Answer*: A fully realized paragraph arguing the counter-case/alternative factor.

4. **Step 4: Alternative Viewpoint / Counter-Argument 2**
   - *Instruction*: Analyze the second alternative factor or subsequent development.
   - *Template*: "Alternatively, [Alternative 2] played a critical role. This is demonstrated by [Details], showing that..."
   - *Model Answer*: A fully realized paragraph for the second alternative factor.

5. **Step 5: Conclusion**
   - *Instruction*: Synthesize all factors. Weigh the main premise against the alternative viewpoints, and provide a definitive, sophisticated judgment.
   - *Template*: "In conclusion, while [Premise] was vital in [A], it was not the sole factor. The groundwork was laid by [Alternative 1], and [Alternative 2] solidified the outcome. Ultimately, [Final Judgment] because..."
   - *Model Answer*: A comprehensive conclusion synthesizing the arguments.

### Output Format:
Provide the output as a valid JSON array or TypeScript code block mapping exactly to the `WritingStep[]` type.
```

## 3. Case Study: Cold War Truman Doctrine Essay (Paper 4 Option 4C)
Here is the concrete implementation of the Cold War essay guide (`"How far do you agree that the Truman Doctrine was the most significant turning point in the origins of the Cold War, 1943–49?"`) illustrating this pattern.

```typescript
const trumanDoctrineGuide: WritingStep[] = [
  {
    title: "1. Introduction",
    instruction: "Define the timeframe (1943-49) and context (breakdown of the Grand Alliance). Identify the Truman Doctrine (1947) and propose your thesis: was it the main turning point, or were earlier/later events more significant?",
    hint: "A strong thesis might argue that while the Truman Doctrine announced the ideological shift (containment), the actual division began earlier at Potsdam (1945), or was solidified later by the Berlin Blockade (1948). Historical details: 1943, 1949, containment, Yalta, Potsdam, Berlin Blockade.",
    template: "Before the Truman Doctrine of 1947, the breakdown of the Grand Alliance had already established a climate of suspicion between [_________] and [_________]. While some historians argue that the Doctrine was the most significant turning point because it [_________________________________________________], alternative perspectives emphasise the importance of [_____________________________] or [_________________________]. This essay will argue that [insert your thesis statement here], as it laid the foundational division that defined the Cold War.",
    modelAnswer: "Before the Truman Doctrine of 1947, the breakdown of the Grand Alliance had already established a climate of suspicion between the United States and the Soviet Union. While some historians argue that the Doctrine was the most significant turning point because it formalised the ideological policy of containment, alternative perspectives emphasise the importance of the earlier Potsdam Conference or the later Berlin Blockade. This essay will argue that the Truman Doctrine was indeed the primary turning point because it committed the US to a permanent, globally interventionist foreign policy."
  },
  {
    title: "2. The Truman Doctrine (1947)",
    instruction: "Argue for the premise: how did the Truman Doctrine change relations?",
    hint: "Mention the context (Greece and Turkey), the end of US isolationism, and the shift to the ideological policy of 'containment' against Soviet expansion.",
    template: "On one hand, there is strong evidence to suggest the Truman Doctrine was the decisive turning point. Responding to the crisis in [_______________________], President Truman requested $400 million in aid, definitively ending [_________________]. His declaration that the US must support 'free peoples' established the policy of [___________]. This was highly significant because it shifted superpower relations from [___________________] to an existential, ideological global struggle, providing the rationale for subsequent actions such as the Marshall Plan.",
    modelAnswer: "On one hand, there is strong evidence to suggest the Truman Doctrine was the decisive turning point. Responding to the crisis in Greece and Turkey, President Truman requested $400 million in aid, definitively ending US isolationism. His declaration that the US must support 'free peoples' established the policy of containment. This was highly significant because it shifted superpower relations from post-war pragmatism to an existential, ideological global struggle, providing the rationale for subsequent actions such as the Marshall Plan."
  },
  {
    title: "3. Alternative Turning Point: Post-War Conferences (1945)",
    instruction: "Evaluate earlier events like Yalta and Potsdam.",
    hint: "Yalta showed cracks, but Potsdam (1945) with Truman and Stalin highlighted severe disagreements over Germany and Eastern Europe (aggravated by the atomic bomb).",
    template: "However, it can be argued that relations had already broken down at the post-war conferences. Even before 1947, events at [_______________________________________] exposed irreconcilable differences over [_______________________________________]. The dynamic drastically worsened due to Truman's aggressive stance following the successful test of [_______________], and Stalin's insistence on establishing a Soviet sphere of influence. This suggests the true turning point occurred earlier, laying the foundation for mutual hostility.",
    modelAnswer: "However, it can be argued that relations had already broken down at the post-war conferences. Even before 1947, events at Yalta and particularly Potsdam in 1945 exposed irreconcilable differences over the fate of Germany and Polish borders. The dynamic drastically worsened due to Truman's aggressive stance following the successful test of the atomic bomb, and Stalin's insistence on establishing a Soviet sphere of influence. This suggests the true turning point occurred earlier, laying the foundation for mutual hostility."
  },
  {
    title: "4. Alternative Turning Point: The Berlin Blockade (1948–49)",
    instruction: "Evaluate later events that solidified the physical divide.",
    hint: "The Berlin Blockade was the first direct, physical confrontation, directly leading to the permanent division of Germany (FRG/GDR) and the formation of NATO (1949).",
    template: "Alternatively, the Berlin Blockade of 1948–49 can be seen as the ultimate turning point in this period. While the Truman Doctrine created an ideological divide, Stalin's decision to [__________________________________] in response to [______________________________] represented the first physical confrontation. The crisis prompted the massive western response of the [_____________]. This resulted in the permanent division of Germany into the FRG and GDR and led directly to the formation of [____________], physically cementing the Cold War.",
    modelAnswer: "Alternatively, the Berlin Blockade of 1948–49 can be seen as the ultimate turning point in this period. While the Truman Doctrine created an ideological divide, Stalin's decision to blockade land access to West Berlin in response to the introduction of the Deutschmark represented the first physical confrontation. The crisis prompted the massive western response of the Berlin Airlift. This resulted in the permanent division of Germany into the FRG and GDR and led directly to the formation of NATO in 1949, physically cementing the Cold War."
  },
  {
    title: "5. Conclusion",
    instruction: "Synthesize by weighing the Truman Doctrine against the other factors.",
    hint: "Conclude that the Truman Doctrine was the ideological turning point that made conflict inevitable, but the physical reality of the Cold War was solidified by the Berlin Blockade.",
    template: "In conclusion, while the Truman Doctrine was undeniably vital in [_________________________________________________], it was not necessarily the singular most significant turning point. The ideological fracturing had already begun at [______________________], and the physical division of Europe was only solidified following the [_______________]. Ultimately, [insert your main judgment], because [insert your final concluding thought].",
    modelAnswer: "In conclusion, while the Truman Doctrine was undeniably vital in formalising the United States' commitment to containment, it was not necessarily the singular most significant turning point. The ideological fracturing had already begun at the Potsdam Conference, and the physical division of Europe was only solidified following the Berlin Blockade. Ultimately, the Truman Doctrine remains the most critical turning point because the ideological declaration of containment made all subsequent conflicts, including the blockade, inevitable."
  }
];
```

## 4. UI Rendering Behavior
When integrated into the frontend (e.g. `WritingGuideModal.tsx`):
- **Normal View**: The student sees the `instruction` and has a `textarea` to write their draft. They can insert the `template` outline or toggle the `hint` for key evidence.
- **Reveal Correct Answer**: When the student clicks the action button ("Submit & Reveal Answer"), the UI transitions into a split screen comparison view:
  - **Left Screen**: Displays the student's final draft as a read-only block.
  - **Right Screen**: Displays the `modelAnswer` inside an Edexcel-branded container (soft blue background, dark teal text, thin teal border).
  - The main button changes to "Next Step" or "Complete Essay", which advances the modal state when clicked again.
