# Edexcel History Digital Platform - Agent Skill Guidelines

When asked to build or expand content for an Edexcel History A-Level unit, you MUST apply the following rigorous standards. This acts as a comprehensive SKILL covering slide generation, data structuring, and UI implementation.

## 1. Syllabus & Data Architecture (`src/data/units/[name].tsx`)
- **Deep Structure**: Every topic (`weekId`) MUST contain exactly **5 Periods (lessons)** to reflect a full school week of learning.
- **Slide Density**: Each topic (week) MUST contain **at least 10 detailed slides** distributed across those 5 periods (e.g., 2-3 slides per period).
- **Slide Content**: A robust slide object MUST include:
  - `id` and `title`.
  - `imagePlaceholder` (URL to a high-quality historical painting/photo from Wikimedia Commons or similar valid open source link).
  - `narrationScript` (A fully fleshed out paragraph acting as a voiceover for video generation).
  - `points` (An array of 3+ JSX elements heavily utilizing Tailwind styling, e.g., `<span className="font-bold text-edexcel-dark">`, `<a>` for emphasis, and `<span className="bg-yellow-200 text-black px-1 font-bold">`).
  - `teacherNote` / `visualPrompt` (Contextual helpers to guide the visual/teaching element).

## 2. Branding (Pearson Edexcel Identity)
- Integrate the Pearson Edexcel branding deeply into layout elements (Headers, Footers, Trackers).
- **Color Palette** (defined in index.css as Tailwind vars):
  - `--color-edexcel: #007fa3` (Primary Teal)
  - `--color-edexcel-dark: #005a70` (Darker Text/Border Contrast)
  - `--color-edexcel-light: #e6f2f6` (Soft Background Fills)
- Always use these colors for active states, borders, and brand accents (`bg-edexcel`, `text-edexcel-dark`, etc.).

## 3. Mandatory Component: GradeTracker
- Ensure every unit page (like `Paper1.tsx`, `Paper3.tsx`) features the `<GradeTracker paperId={...} paperName={...} />` component directly below the main hero header block and above the sidebar split. This provides students with their personalized grade overview per paper.

## 4. UI Patterns
- **Layout**: Keep navigation navigation sidebars robust yet spacious (`lg:w-1/3 xl:w-1/4`).
- **Typography**: Maintain focus on historical content readability. Use `font-serif` (Playfair Display) for historic body text/titles, and `font-sans` (Inter) for UI elements, labels, and tracking details.
- **Micro-interactions**: Support interactive elements with `hover:opacity-80`, smooth `transition-all`, and minimalist state indications. Use `lucide-react` icons proportionally.
