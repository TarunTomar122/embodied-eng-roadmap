# Source manifest

The application links every instructional claim to source IDs in `src/content/sources.ts`.

| ID | Type | Used for |
| --- | --- | --- |
| `bengio-2013` | Primary review | Representation-learning objectives, geometry, and open questions |
| `goodfellow-2016` | Established textbook | Linear algebra, probability, optimisation, autoencoders, backpropagation |
| `simclr-2020` | Primary paper | Contrastive learning and SimCLR’s reported findings |
| `mae-2021` | Primary paper | Masked autoencoders and pixel reconstruction |
| `ijepa-2023` | Primary paper | I-JEPA context/target/predictor and latent prediction |
| `lecun-2022` | Primary proposal | World-model architecture framing and unresolved research questions |
| `ha-2018` | Primary paper | Compact learned world-model/planning example |
| `edinburgh-msc` | Official University material | MSc course-area mapping; indicative and subject to change |
| `roadmap` | Learner-supplied repository | Practice evidence and self-reported prior exposure only |

Do not use the roadmap as evidence for a scientific claim, a course guarantee, or mastery. Do not use a paper’s abstract as proof of a general claim beyond the evaluated setting.

## Curated learning resources

The in-app study route links directly to real, usable materials rather than generic search results:

- [MIT OpenCourseWare 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) for vectors, projections, eigenvalues, and PCA prerequisites.
- [Stanford CS231n notes](https://cs231n.github.io/) for optimisation, backpropagation, neural features, and visual examples.
- [Deep Learning book table of contents](https://www.deeplearningbook.org/contents/TOC.html) and [Autoencoders chapter](https://www.deeplearningbook.org/contents/autoencoders.html) for theory and a worked encoder–decoder treatment.
- The original [SimCLR](https://arxiv.org/abs/2002.05709), [MAE](https://arxiv.org/abs/2111.06377), [I-JEPA](https://arxiv.org/abs/2301.08243), and [World Models](https://arxiv.org/abs/1803.10122) papers.
- The official [I-JEPA codebase](https://github.com/facebookresearch/ijepa), archived [MAE implementation](https://github.com/facebookresearch/mae), and [ROS 2 learning path](https://docs.ros.org/en/lyrical/Tutorials.html).

Links were selected for direct relevance to an exact lesson and are presented with a “first action” in the interface. Course availability and implementation maintenance status can change; the app identifies the MAE repository as archived.
