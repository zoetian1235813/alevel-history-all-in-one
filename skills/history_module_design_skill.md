---
name: history-module-design
description: Framework and guidelines for designing Edexcel A-Level History interactive modules, based on the U1 (French Revolution) template.
---

# History Module Design Skill

This skill outlines the process for designing and enriching interactive educational modules for Edexcel A-Level History (and similar humanity subjects). It is based on the successful implementation of the Unit 1 (French Revolution) and Unit 3 (Civil Rights) modules.

## 1. Initial Research & Syllabus Mapping (前期资料搜集与制作大纲)

Before writing any code or content, you must map out the structure of the specific history unit according to the official exam board specification (e.g., Pearson Edexcel IAL History).

*   **Identify the Option:** Determine the exact option being covered (e.g., Option 1A: France in Revolution, 1774–99).
*   **Establish the Timeframe:** Break the module down into chronologically appropriate key topics as outlined by the syllabus (e.g., 1774-89, 1789-93).
*   **Identify Sub-themes:** For each topic, define the core sections (e.g., "The financial crisis", "The impact of Enlightenment").
*   **Structuring the Data:** Use the `OptionData` type structure to organize topics, attaching appropriate `id`, `title`, `subtitle` (timeframe), and nested `sections`.
*   **Information Blocks:** Use a variety of content blocks (`text`, `list`, `keyTerm`, `examTip`) to make the historical narrative easily digestible rather than a wall of text.

## 2. Resource Integration & Slides Applet (补充PPT与学习资料)

Educational modules must provide supplementary value beyond just text. A key feature is the integration with a dedicated Slides application (`Slides.tsx`).

*   **Toggle Flags:** Use boolean flags like `hasNotes: true` and `hasSlides: true` on the Topic objects to render corresponding UI buttons.
*   **UI Representation:** Provide bold, highly visible call-to-action buttons for these resources (e.g., "Download Notes", "View Slides") utilizing the application's design system (heavy borders, contrasting colors).
*   **Navigation:** The "View Slides" button should employ `useNavigate()` to route the user to `/slides` and pass the specific course identifier via route state: `onClick={() => navigate('/slides', { state: { course: 'specificCourseId' } })}`.
*   **Creating Slides Data (Slides.tsx):** 
    *   Navigate to the central `Slides.tsx` file and append the `courseData` object with a new key corresponding to the `specificCourseId` passed via routing (e.g., `civilRights: { ... }`).
    *   **Structure:** Each course requires a `title` and an array of `weeks`. Each week encapsulates a `title`, `assignments` (optional), and an array of `periods` (lessons).
    *   **Slide Content:** Each `period` contains an array of `slides`. Every slide must have a `title`, an array of `points` (ReactNodes), and optionally an `imagePlaceholder` and `teacherNote`.
    *   **Pedagogical Formatting:** Within the slide `points`, actively use JSX formatting to emphasize key terms using bold tags (`<b>`), underlines (`<a href="#" className="underline">`), and highlighted background spans to make the content visually engaging on a projector screen.

## 3. Past Exam Prompts (补充Past Exam Prompt)

A critical feature for A-Level students is exposure to real-world exam questions.

*   **Sourcing Questions:** Find up-to-date past paper questions relevant exactly to the specific topic timeframe (e.g., questions specifically about the 1789 outbreak).
*   **Data Structure:** Integrate a `pastPapers` array into each `Topic`. Each paper object should include:
    *   `id`: A unique identifier (e.g., "1A-1-1").
    *   `year`: The exam date (e.g., "June 2024").
    *   `question`: The exact prompt verbatim.
    *   `link`: A URL to the source paper or mark scheme (e.g., Physics & Maths Tutor).
*   **UI Design:** Represent these with a distinctive visual style (e.g., a "Current/Past Exam Questions" section at the bottom of the topic view) to draw attention.

## 4. Interactive Analysis & Writing Guide (互动式解析与写作指南)

This is the core "LearnAbout" guided teaching style. Instead of providing the student with a pre-written essay, provide a scaffolded, step-by-step framework adapted from the official Mark Schemes.

*   **The Framework:** Introduce a `writingGuide` array inside a `PastPaper` object. This array consists of `WritingStep` objects.
*   **Standard Essay Anatomy (5 Steps):**
    1.  **Introduction:** Define terms, set context, and formulate a clear thesis statement.
    2.  **Exploring the Premise:** Address the primary factor explicitly mentioned in the question prompt.
    3.  **Alternative Factor 1:** Introduce a counter-argument or a secondary, contrasting historical factor.
    4.  **Alternative Factor 2:** Introduce another dimension (e.g., if the question is political, discuss economic/social factors).
    5.  **Conclusion:** Synthesize the arguments and provide a final, weighted judgment answering "How far..." or "To what extent...".
*   **Instruction vs. Hint:** For each step, provide:
    *   **Instruction:** A direct command on what the student needs to accomplish in this paragraph.
    *   **Hint:** A "Teacher/Examiner Hint" containing specific historical details (names, dates, events, or evaluation points) derived from the mark scheme to support their writing.
*   **Iterative UI (The Modal):** Use a modal interface (`WritingGuideModal.tsx`) that forces the student to focus on *one paragraph at a time*. Include a text area for them to draft their response, a sidebar to track progress, and a toggleable hint feature.

## 5. Design & Aesthetic Alignment

Ensure the integration of these features respects the overarching "Editorial / Brutalist" design language:
*   **Typography:** Use sans-serif for UI labels/metadata and serif for historical content and essay prompts.
*   **Spacing:** Use generous padding and high contrast (e.g., `#1A1A1A` and `#C44D32`).
*   **Borders & Shadows:** Use thick 2px borders with hard offsets (`shadow-[4px_4px_0_0_#1A1A1A]`).

By following this skill blueprint, any history or humanities module can be rapidly scaled from a basic textual syllabus into a comprehensive, revision-ready interactive tool.
