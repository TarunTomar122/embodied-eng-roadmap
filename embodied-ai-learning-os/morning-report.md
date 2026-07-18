# Morning report — Embodied AI Learning OS

## Completed

- Built a standalone Vite + React local web application in this workspace.
- Read the public `TarunTomar122/embodied-eng-roadmap` repository without modifying it. Its completed practice notebooks are surfaced as evidence links: Naive Bayes, KL divergence, PCA, logistic regression, K-means, convolution/CNN, and recurrent neural networks.
- Added a 19-topic prerequisite graph and a fully authored ten-lesson pathway from vectors to world models.
- Added source-backed claims, interactive visualisations, local progress, a diagnostic, review scheduling, notes, bookmarks, deterministic practice variants, and a locked Synthetic Childhood preview.
- Expanded every lesson with a concrete embodied-AI walkthrough (scenario → question → four reasoning steps → how to test → failure mode) and added an actionable resource shelf rather than an undifferentiated reading list.
- Added two purpose-made instructional illustrations in `public/images/`: a hero image for the observe → represent → predict → decide story, and a Synthetic Childhood world-model metaphor. Both are captioned as illustrative, not empirical evidence.

## Important design decisions

- Opening a lesson never marks it mastered. Completion is separate from attempt/confidence/review data.
- Practice evidence from the roadmap is marked as practice evidence, not proof of mastery or scientific evidence.
- The user’s supplied source repository is linked read-only; this app contains no copy or modification of it.
- All progress lives in browser localStorage. There is no server, account, or telemetry.

## Validation

Completed successfully on 2026-07-17:

- `npm test` — 1 test file, 3 deterministic-practice and review-scheduling tests passed.
- `npm run build` — TypeScript type-check and Vite production build passed.
- `npm run verify:browser` — opened the dashboard, first lesson, answer reveal, curriculum graph, and visual laboratory in Chromium; no page exceptions or browser console errors.
- Visual inspection — `browser-visual-lab.png` confirms the vector/projection interaction, labels, slider, and explanatory caption render correctly.

- Final expanded pass (2026-07-17): desktop Chromium exercised dashboard image/resource route, Lesson 1 walkthrough/resource route, answer reveal, curriculum graph, capstone image, and visual laboratory; no browser console errors. A 390px mobile pass confirmed no horizontal page overflow. Screenshots: `browser-dashboard.png`, `browser-walkthrough.png`, `browser-synthetic-childhood.png`, and `browser-mobile-dashboard.png`.

## Remaining work

- Personalise the graph further when new completed notebooks or a chosen Edinburgh course list is available.
- Expand later pathways only after the first pathway has produced real review and exercise evidence.
- Do not start Synthetic Childhood until the listed prerequisites are demonstrated through attempted work and review.
