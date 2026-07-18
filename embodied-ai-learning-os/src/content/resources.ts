export type LearningResource = {
  id: string
  title: string
  provider: string
  format: 'Course' | 'Textbook chapter' | 'Paper' | 'Reference implementation' | 'Official documentation'
  time: string
  url: string
  lessonIds: number[]
  why: string
  firstAction: string
}

// Curated resources are deliberately actionable. “First action” prevents a long list of links
// from becoming an unprioritised reading graveyard.
export const learningResources: LearningResource[] = [
  {
    id: 'mit-linear-algebra', title: '18.06 Linear Algebra', provider: 'MIT OpenCourseWare', format: 'Course', time: 'Use selectively · 45–90 min per topic', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/', lessonIds: [1, 4], why: 'A full, rigorous foundation for vectors, subspaces, eigenvalues, and positive-definite matrices—the exact background that later appears in PCA and attention.', firstAction: 'Watch the projection/eigenvalue material after Lesson 1; then solve one problem set question without notes.'
  },
  {
    id: 'dl-book-basics', title: 'Deep Learning: Chapters 2, 4, 5 and 6', provider: 'Goodfellow, Bengio & Courville', format: 'Textbook chapter', time: 'Read with notes · 30–60 min sections', url: 'https://www.deeplearningbook.org/contents/TOC.html', lessonIds: [1, 2, 3, 4], why: 'A careful primary textbook route from linear algebra and probability to numerical computation and deep feed-forward networks.', firstAction: 'Read only the section that matches the current lesson; copy one equation and explain each symbol in plain language.'
  },
  {
    id: 'cs231n-notes', title: 'CS231n course notes: optimisation, backpropagation, CNNs', provider: 'Stanford', format: 'Course', time: '45–75 min per note', url: 'https://cs231n.github.io/', lessonIds: [3, 4, 5, 6], why: 'Excellent worked visual examples of gradients, neural networks, and feature learning; especially useful after the repository’s CNN practice.', firstAction: 'Read the optimisation note after Lesson 3 and reproduce the two-variable gradient calculation by hand.'
  },
  {
    id: 'dl-book-autoencoders', title: 'Deep Learning, Chapter 14: Autoencoders', provider: 'Goodfellow, Bengio & Courville', format: 'Textbook chapter', time: '50 min focused read', url: 'https://www.deeplearningbook.org/contents/autoencoders.html', lessonIds: [5], why: 'It explains the encoder–code–decoder structure and, crucially, why an unrestricted model can just learn to copy.', firstAction: 'Read the opening two sections, then write down one constraint that prevents trivial copying.'
  },
  {
    id: 'simclr-paper', title: 'SimCLR paper', provider: 'Chen et al. · ICML', format: 'Paper', time: '75–100 min with figures', url: 'https://arxiv.org/abs/2002.05709', lessonIds: [4, 6], why: 'The original source for the contrastive objective, view augmentations, and the empirical design decisions discussed in Lesson 6.', firstAction: 'Read Figure 1 and Sections 2–3. Before reading results, predict what each augmentation is claiming should stay invariant.'
  },
  {
    id: 'mae-paper', title: 'Masked Autoencoders Are Scalable Vision Learners', provider: 'He et al.', format: 'Paper', time: '60–90 min with diagrams', url: 'https://arxiv.org/abs/2111.06377', lessonIds: [5, 7], why: 'The clearest primary comparison point for learning with masked pixel reconstruction and asymmetric encoders/decoders.', firstAction: 'Read Figure 1, then explain why only visible patches go through the heavier encoder.'
  },
  {
    id: 'mae-code', title: 'MAE PyTorch implementation and demo', provider: 'facebookresearch', format: 'Reference implementation', time: '30 min code tour', url: 'https://github.com/facebookresearch/mae', lessonIds: [5, 7], why: 'A concrete reference implementation with pretraining, fine-tuning, and linear-probe entry points. The repository is archived, so treat it as a reference snapshot rather than a living dependency.', firstAction: 'Read `models_mae.py` alongside the paper; trace tensor shapes through the encoder and decoder before running anything.'
  },
  {
    id: 'ijepa-paper', title: 'I-JEPA paper', provider: 'Assran et al. · CVPR', format: 'Paper', time: '75–100 min with a diagram redraw', url: 'https://arxiv.org/abs/2301.08243', lessonIds: [8, 9], why: 'The primary source for context/target blocks, latent-space prediction, the target encoder, and the evaluation claims behind I-JEPA.', firstAction: 'Redraw Figure 1 from memory after Lesson 9. Mark precisely which module may see target pixels.'
  },
  {
    id: 'ijepa-code', title: 'I-JEPA official codebase', provider: 'facebookresearch', format: 'Reference implementation', time: '45 min code tour', url: 'https://github.com/facebookresearch/ijepa', lessonIds: [8, 9], why: 'The official project includes visualisations and makes the architecture concrete. Read it after—not before—you can explain the information flow.', firstAction: 'Read the README visualisation explanation and map its terms to context encoder, target encoder, predictor, and loss.'
  },
  {
    id: 'world-model-paper', title: 'Recurrent World Models Facilitate Policy Evolution', provider: 'Ha & Schmidhuber', format: 'Paper', time: '60–90 min', url: 'https://arxiv.org/abs/1803.10122', lessonIds: [10], why: 'A compact, influential concrete example of an agent learning a latent dynamics model and using it for control.', firstAction: 'Read the system diagram and list what is represented, predicted, and chosen by the controller.'
  },
  {
    id: 'ros2-tutorials', title: 'ROS 2 learning path', provider: 'Open Robotics', format: 'Official documentation', time: '2 × 60 min starter block', url: 'https://docs.ros.org/en/lyrical/Tutorials.html', lessonIds: [10], why: 'The official sequential route from nodes and topics to a working robot-software workspace; it connects the abstract agent loop to a real system.', firstAction: 'Complete “First steps with ROS” and one Turtlesim tutorial in order. Do not skip the environment setup.'
  },
]

export const resourcesForLesson = (lessonId: number) => learningResources.filter((resource) => resource.lessonIds.includes(lessonId))
