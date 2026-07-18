export type SourceKind = 'primary paper' | 'official programme' | 'textbook' | 'official documentation' | 'roadmap evidence'

export type Source = {
  id: string
  title: string
  authors: string
  year: string
  kind: SourceKind
  url: string
  use: string
}

// Every source below is either a primary paper, official material, or direct evidence
// from the learner's supplied roadmap. Lesson claims name their supporting source IDs.
export const sources: Source[] = [
  { id: 'bengio-2013', title: 'Representation Learning: A Review and New Perspectives', authors: 'Bengio, Courville & Vincent', year: '2013', kind: 'primary paper', url: 'https://arxiv.org/abs/1206.5538', use: 'What a learned representation is and why useful factors of variation matter.' },
  { id: 'goodfellow-2016', title: 'Deep Learning', authors: 'Goodfellow, Bengio & Courville', year: '2016', kind: 'textbook', url: 'https://www.deeplearningbook.org/', use: 'Backpropagation, optimisation, autoencoders, probability, and neural-network foundations.' },
  { id: 'simclr-2020', title: 'A Simple Framework for Contrastive Learning of Visual Representations', authors: 'Chen et al.', year: '2020', kind: 'primary paper', url: 'https://arxiv.org/abs/2002.05709', use: 'The SimCLR objective, augmentations, projection heads, and contrastive learning trade-offs.' },
  { id: 'mae-2021', title: 'Masked Autoencoders Are Scalable Vision Learners', authors: 'He et al.', year: '2021', kind: 'primary paper', url: 'https://arxiv.org/abs/2111.06377', use: 'Masking and pixel reconstruction with asymmetric encoders and decoders.' },
  { id: 'ijepa-2023', title: 'Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture', authors: 'Assran et al.', year: '2023', kind: 'primary paper', url: 'https://arxiv.org/abs/2301.08243', use: 'I-JEPA context/target blocks, latent prediction, and the non-generative framing.' },
  { id: 'lecun-2022', title: 'A Path Towards Autonomous Machine Intelligence', authors: 'LeCun', year: '2022', kind: 'primary paper', url: 'https://openreview.net/forum?id=BZ5a1r-kVsf', use: 'The proposed world-model, memory, actor, and configurator architecture; it is a research proposal, not a settled blueprint.' },
  { id: 'ha-2018', title: 'Recurrent World Models Facilitate Policy Evolution', authors: 'Ha & Schmidhuber', year: '2018', kind: 'primary paper', url: 'https://arxiv.org/abs/1803.10122', use: 'A compact illustrative world-model agent for planning in a learned latent simulator.' },
  { id: 'edinburgh-msc', title: 'University of Edinburgh MSc Artificial Intelligence', authors: 'University of Edinburgh', year: '2026/27', kind: 'official programme', url: 'https://www.drps.ed.ac.uk/current/dpt/ptmscaintl1f.htm', use: 'Current programme structure and indicative AI options such as Applied Machine Learning, Computer Vision, Advanced Robotics, and Probabilistic Machine Learning.' },
  { id: 'roadmap', title: 'Embodied engineering roadmap', authors: 'TarunTomar122', year: '2026', kind: 'roadmap evidence', url: 'https://github.com/TarunTomar122/embodied-eng-roadmap', use: 'Learner roadmap, stated prior exposure, and completed practice-notebook inventory. These are self-reported learning artefacts, not external research evidence.' },
  { id: 'ros2', title: 'ROS 2 Documentation', authors: 'Open Robotics', year: 'current', kind: 'official documentation', url: 'https://docs.ros.org/en/jazzy/Tutorials.html', use: 'Robot-system concepts and practical ROS 2 learning references.' },
]

export const sourceById = (id: string) => sources.find((source) => source.id === id)
