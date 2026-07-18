# Authoring guide

Educational content is intentionally separated from the React learning engine:

- `src/content/curriculum.ts` is the curriculum graph and notebook-practice evidence.
- `src/content/representationLessons.ts` contains the full first pathway. Each `Lesson` is type-checked against the lesson contract: lecture, claims, notation, visual prompt, worked example, paper work, coding work, misconceptions, quiz, oral question, and reading IDs.
- `src/content/sources.ts` is the canonical source manifest consumed by the UI.
- `src/content/resources.ts` is the curated external study route. A resource needs a direct URL, a lesson mapping, a reason it belongs, and a concrete first action; do not add generic “further reading.”
- `src/content/walkthroughs.ts` contains the real-world mechanism walkthrough for every lesson. It must identify a scenario, a decision question, an observable test, and a failure mode.
- `curriculum.schema.json` describes the portable topic data shape.

To add a lesson, add a `Lesson` object with a unique consecutive `id`; do not put lesson prose in UI components. Cite only a source ID defined in `sources.ts`. Use the labels **Fact**, **Intuition**, **Simplification**, **Paper claim**, and **Open question** honestly. A paper claim must say what the paper reports, not silently upgrade it to a universal fact.

For a new interactive visual, add its key and label in `VisualLab.tsx`, implement its compact SVG scene, its user control, and a caption that states both the relationship it clarifies and its simplification. Do not use a visual as a substitute for the equation or a source.

The two raster instructional assets live in `public/images/`. They are visual metaphors, clearly captioned as such, and must not be presented as empirical outputs, architecture diagrams, or research evidence. Keep explanations and labels in HTML, rather than putting essential text inside images.

Progress data is intentionally browser-local under `embodied-ai-learning-os:v1`. It has no server, account, or telemetry. Preserve that behaviour unless a privacy model and migration path are deliberately designed.
