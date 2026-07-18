export type ClaimKind = 'Fact' | 'Intuition' | 'Simplification' | 'Paper claim' | 'Open question'

export type Exercise = { id: string; prompt: string; hint: string; answer: string }
export type Quiz = { question: string; choices: string[]; answer: number; explanation: string }

export type Lesson = {
  id: number
  title: string
  subtitle: string
  minutes: number
  visual: string
  visualPrompt: string
  claims: { kind: ClaimKind; text: string; sourceIds: string[] }[]
  lecture: { heading: string; body: string; sourceIds: string[] }[]
  math: string[]
  geometric: string
  worked: { setup: string; steps: string[]; conclusion: string }
  problems: Exercise[]
  coding: Exercise[]
  misconceptions: string[]
  quiz: Quiz[]
  oral: string
  readings: string[]
}

const commonReadings = ['bengio-2013', 'goodfellow-2016']

export const representationLessons: Lesson[] = [
  {
    id: 1, title: 'Vectors as representations', subtitle: 'The same object can look like a list of numbers or a point with direction.', minutes: 15, visual: 'vectors', visualPrompt: 'Drag the second vector, then change its length. Notice that projection keeps only the component aligned with the chosen direction.',
    claims: [
      { kind: 'Fact', text: 'A vector in R^d is an ordered d-tuple; a model can map an input to such a vector.', sourceIds: ['goodfellow-2016'] },
      { kind: 'Intuition', text: 'A representation is a useful coordinate system for a task, not a mystical “meaning number.”', sourceIds: ['bengio-2013'] },
      { kind: 'Simplification', text: 'A 2D diagram cannot show the capacity or failure modes of a high-dimensional embedding, but it preserves dot products, angles, and projections.', sourceIds: [] },
    ],
    lecture: [
      { heading: 'From raw object to coordinates', body: 'A neural network never receives “a cat” or “a robot state” directly. It receives numbers: pixels, token IDs, joint angles, or sensor values. A representation is another set of numbers produced from those inputs. The goal is not merely to compress. It is to make downstream questions easier: is this object moving left, does this instruction refer to that mug, or which action is safe?', sourceIds: commonReadings },
      { heading: 'Similarity is a modelling decision', body: 'The dot product xᵀy is large when two vectors point in a similar direction and have compatible magnitude. Cosine similarity discards magnitude by dividing by norms. Neither is automatically semantic: it becomes useful only because a learning objective makes some directions or distances matter.', sourceIds: ['goodfellow-2016', 'bengio-2013'] },
      { heading: 'Projection asks one focused question', body: 'Projecting x onto a unit direction u gives (uᵀx)u. The scalar uᵀx says how much x lies along u. PCA will later choose directions that explain variation; attention will later use dot products to choose relevant context. This small operation reappears everywhere.', sourceIds: ['goodfellow-2016'] },
    ],
    math: ['x = [x₁, …, x_d]ᵀ ∈ ℝᵈ', 'xᵀy = Σᵢ xᵢyᵢ = ||x|| ||y|| cos θ', 'projᵤ(x) = (uᵀx / uᵀu)u; if ||u|| = 1, projᵤ(x) = (uᵀx)u'],
    geometric: 'Picture x casting a shadow onto the line spanned by u. The shadow is the projection. The perpendicular leftover is the part of x that this one direction cannot explain.',
    worked: { setup: 'Let x = [3, 1]ᵀ and u = [1, 1]ᵀ.', steps: ['uᵀu = 1² + 1² = 2.', 'uᵀx = 3 + 1 = 4.', 'projᵤ(x) = (4 / 2)[1, 1]ᵀ = [2, 2]ᵀ.', 'The residual is x − projᵤ(x) = [1, −1]ᵀ, which is perpendicular to u because [1, −1]·[1, 1] = 0.'], conclusion: 'Projection preserves the component aligned with u and throws the perpendicular component into the residual.' },
    problems: [
      { id: 'l1p1', prompt: 'For a = [2, −1]ᵀ and b = [1, 3]ᵀ, calculate aᵀb and the cosine similarity.', hint: 'Compute the dot product first, then both Euclidean norms.', answer: 'aᵀb = −1. ||a|| = √5 and ||b|| = √10, so cos θ = −1/√50 ≈ −0.141.' },
      { id: 'l1p2', prompt: 'Project x = [4, 2]ᵀ onto v = [2, 0]ᵀ.', hint: 'v does not need to have unit length.', answer: 'vᵀx = 8 and vᵀv = 4, so projᵥ(x) = 2[2, 0]ᵀ = [4, 0]ᵀ.' },
      { id: 'l1p3', prompt: 'Why could Euclidean distance be a poor similarity measure for two sentence embeddings before normalisation?', hint: 'Ask what magnitude may encode separately from direction.', answer: 'Magnitude can vary with confidence, frequency, or training artefacts. Euclidean distance mixes that with direction; cosine similarity compares angle only after normalisation.' },
    ],
    coding: [
      { id: 'l1c1', prompt: 'Write NumPy functions for cosine_similarity(x, y) and project(x, u). Return a helpful error for a zero vector.', hint: 'Use np.dot and guard the denominator.', answer: 'cos = np.dot(x,y)/(np.linalg.norm(x)*np.linalg.norm(y)); proj = np.dot(u,x)/np.dot(u,u)*u, with zero-norm checks.' },
      { id: 'l1c2', prompt: 'Generate 100 2D points near a tilted line. Plot each point and its projection onto the line direction.', hint: 'Use a unit direction and draw dotted segments from points to projections.', answer: 'Sample t, set X = t*u + small orthogonal noise, then compute X @ u outer-product u for projections.' },
    ],
    misconceptions: ['“Every coordinate has a human-readable meaning.” Usually it does not; meaning can be distributed across coordinates.', '“A short vector is less important.” Length is a learned numerical property, not an intrinsic importance score.', '“Similarity is objective.” It is induced by a representation and a metric.'],
    quiz: [
      { question: 'If r = x − projᵤ(x), which statement is true when u ≠ 0?', choices: ['r is parallel to u', 'r is orthogonal to u', 'r has zero length', 'r always points away from x'], answer: 1, explanation: 'Projection removes exactly the component parallel to u, leaving a residual perpendicular to u.' },
      { question: 'What does cosine similarity intentionally ignore?', choices: ['Vector direction', 'Vector magnitude', 'The dot product', 'Dimensionality'], answer: 1, explanation: 'Normalising by both norms removes magnitude from the comparison.' },
      { question: 'Why are vectors useful in ML?', choices: ['They guarantee interpretability', 'They allow algebraic transformations and comparisons', 'They remove the need for data', 'They only work in two dimensions'], answer: 1, explanation: 'Linear algebra provides composable operations on numerical representations.' },
    ],
    oral: 'Explain to a robotics researcher why projecting a camera feature vector onto one direction may be useful—and what important information it may destroy.', readings: commonReadings,
  },
  {
    id: 2, title: 'Probability, entropy, cross-entropy, and KL divergence', subtitle: 'Learning is often about assigning probability mass where the data says it belongs.', minutes: 18, visual: 'entropy', visualPrompt: 'Move the true and model distributions independently. Watch entropy, cross-entropy, and KL respond differently.',
    claims: [
      { kind: 'Fact', text: 'KL divergence is non-negative and asymmetric; it is not a metric.', sourceIds: ['goodfellow-2016'] },
      { kind: 'Intuition', text: 'Cross-entropy is the penalty for using one probability model to encode outcomes generated by another.', sourceIds: ['goodfellow-2016'] },
      { kind: 'Simplification', text: 'Logarithms are shown in natural units (nats). Using log base 2 changes units to bits, not the preferred model.', sourceIds: [] },
    ],
    lecture: [
      { heading: 'Probability is calibrated uncertainty', body: 'A distribution p assigns non-negative mass to mutually exclusive outcomes whose total is one. For a model, pθ(y|x) is a conditional belief: given x, how much probability does the model allocate to y? Training with labelled data usually pushes probability toward the observed target.', sourceIds: ['goodfellow-2016'] },
      { heading: 'Entropy measures spread, not difficulty', body: 'H(P) = −Σ p(x) log p(x) is high when mass is spread across outcomes. It is low when one outcome is nearly certain. Entropy belongs to P alone; it says nothing about whether another model agrees with P.', sourceIds: ['goodfellow-2016'] },
      { heading: 'Cross-entropy separates unavoidable uncertainty from model mismatch', body: 'H(P,Q) = −Σ P(x) log Q(x) uses Q’s coding scheme on outcomes drawn from P. The identity H(P,Q) = H(P) + DKL(P||Q) shows why minimising cross-entropy with fixed data P also minimises the mismatch term.', sourceIds: ['goodfellow-2016'] },
    ],
    math: ['H(P) = −Σₓ P(x) log P(x)', 'H(P,Q) = −Σₓ P(x) log Q(x)', 'D_KL(P || Q) = Σₓ P(x) log(P(x)/Q(x)) = H(P,Q) − H(P)', 'For a one-hot target y, CE(y, q) = −log q_y'],
    geometric: 'Imagine the probability simplex: every categorical distribution is a point inside a triangle (three classes) or higher-dimensional simplex. Entropy is largest near its centre; KL asks how costly it is to stand at Q when the data-generating point is P.',
    worked: { setup: 'Let P = (0.5, 0.5) and Q = (0.9, 0.1). Use natural logs.', steps: ['H(P) = −2(0.5 log 0.5) = log 2 ≈ 0.693.', 'H(P,Q) = −0.5 log 0.9 − 0.5 log 0.1 ≈ 1.204.', 'D_KL(P||Q) = 1.204 − 0.693 ≈ 0.511.', 'The high penalty comes from Q giving only 0.1 probability to an event that occurs half the time under P.'], conclusion: 'The uncertainty in P did not change; the extra 0.511 nats are Q’s mismatch.' },
    problems: [
      { id: 'l2p1', prompt: 'For P=(0.8,0.2) and Q=(0.5,0.5), calculate DKL(P||Q) to three decimals.', hint: 'Evaluate 0.8 log(0.8/0.5) + 0.2 log(0.2/0.5).', answer: 'Approximately 0.193 nats.' },
      { id: 'l2p2', prompt: 'A classifier gives the correct class probability 0.01. What is its one-example cross-entropy?', hint: 'For a one-hot target, use −log q_correct.', answer: '−log(0.01) ≈ 4.605 nats.' },
      { id: 'l2p3', prompt: 'Can DKL(P||Q) equal DKL(Q||P)? When?', hint: 'It can happen, but is not guaranteed by the definition.', answer: 'Yes in special cases (including P=Q); in general it is asymmetric because the expectation is weighted by a different distribution.' },
    ],
    coding: [
      { id: 'l2c1', prompt: 'Implement entropy, cross_entropy, and kl for categorical NumPy arrays with a stable epsilon policy.', hint: 'Decide how to handle p=0 and q=0 before coding.', answer: 'Mask p==0 terms; return infinity if any p>0 where q==0 (or clip q consistently and document the approximation).' },
      { id: 'l2c2', prompt: 'Plot KL(P||Q) as Q=(q,1−q) moves from 0.01 to 0.99 for fixed P=(0.7,0.3).', hint: 'Use a dense q grid and avoid endpoints.', answer: 'The curve is minimised at q=0.7 and grows sharply when Q assigns near-zero mass to an event P considers likely.' },
    ],
    misconceptions: ['“KL is a distance.” It lacks symmetry and the triangle inequality.', '“High entropy means a bad model.” It may mean the world itself is uncertain.', '“Cross-entropy is only for classifiers.” It is a broad negative log-likelihood objective.'],
    quiz: [
      { question: 'With P fixed, minimising H(P,Q) is equivalent to minimising:', choices: ['H(P)', 'H(Q)', 'DKL(P||Q)', 'DKL(Q||P)'], answer: 2, explanation: 'H(P,Q)=H(P)+DKL(P||Q), and H(P) does not depend on Q.' },
      { question: 'Why does q=0 for an event with p>0 cause infinite discrete KL?', choices: ['The model is overconfident about an impossible event', 'log(p/0) diverges', 'Entropy becomes negative', 'The simplex has no boundary'], answer: 1, explanation: 'Using zero probability to encode an event that happens incurs unbounded surprise.' },
      { question: 'A one-hot cross-entropy primarily depends on:', choices: ['Probability assigned to the correct class', 'Number of hidden layers', 'Class index order', 'Batch size alone'], answer: 0, explanation: 'It is −log of the probability given to the observed class.' },
    ],
    oral: 'Explain the difference between entropy, cross-entropy, and KL without using the word “distance.”', readings: ['goodfellow-2016', 'roadmap'],
  },
  {
    id: 3, title: 'How neural networks learn features', subtitle: 'Backpropagation is a precise bookkeeping rule for changing a composition of functions.', minutes: 18, visual: 'gradient', visualPrompt: 'Choose a starting point and step size. Notice the difference between moving downhill and choosing a step that is too large.',
    claims: [
      { kind: 'Fact', text: 'Reverse-mode automatic differentiation efficiently computes gradients of one scalar loss with respect to many parameters.', sourceIds: ['goodfellow-2016'] },
      { kind: 'Intuition', text: 'A feature is useful when changing it reliably helps reduce the loss after later layers use it.', sourceIds: ['bengio-2013'] },
      { kind: 'Simplification', text: 'The toy landscape is two-dimensional and deterministic; deep-network loss surfaces are high-dimensional and minibatch gradients are noisy.', sourceIds: [] },
    ],
    lecture: [
      { heading: 'A feature is an intermediate answer', body: 'A network composes maps: x → h₁ → h₂ → ŷ. Early layers transform raw inputs into intermediate coordinates. Calling h a “feature” does not guarantee a clean concept detector. It only means a value made available to later computation. The loss decides whether a change in that value helps.', sourceIds: ['bengio-2013', 'goodfellow-2016'] },
      { heading: 'The chain rule routes responsibility', body: 'For z = Wx + b, h = σ(z), and a scalar loss L, the gradient ∂L/∂W is formed by multiplying a downstream signal ∂L/∂z with the input x. Backpropagation reuses intermediate derivatives instead of enumerating paths from each weight separately.', sourceIds: ['goodfellow-2016'] },
      { heading: 'Gradient descent is local and conditional', body: 'The update θ ← θ − η∇θL moves in the direction of steepest local decrease under the Euclidean metric. It is not a guarantee of reaching a global optimum; learning rate, curvature, parameterisation, data, and stochasticity all matter.', sourceIds: ['goodfellow-2016'] },
    ],
    math: ['z = Wx + b; h = σ(z); ŷ = softmax(Vh + c)', '∂L/∂W = (∂L/∂z)xᵀ', 'θ_{t+1} = θ_t − η∇_θ L(θ_t)', 'For ReLU, σ(z)=max(0,z), so σ′(z)=1 when z>0 and 0 when z<0 (undefined at 0; implementations choose a subgradient).'],
    geometric: 'Each gradient is an arrow perpendicular to a local contour line. A feature-learning layer rotates, stretches, and bends the input space so that a simple later boundary can separate cases.',
    worked: { setup: 'One datum: x=2, target y=1, prediction ŷ=wx, squared loss L=½(ŷ−y)². Start w=0.', steps: ['ŷ=0·2=0, so L=½(−1)²=0.5.', '∂L/∂ŷ = ŷ−y = −1 and ∂ŷ/∂w=x=2.', 'By chain rule ∂L/∂w = −1·2 = −2.', 'With η=0.1, w_new = 0 − 0.1(−2) = 0.2. The new prediction is 0.4, closer to 1.'], conclusion: 'The update direction follows from the loss and the path from weight to prediction, not from an intuitive guess about w.' },
    problems: [
      { id: 'l3p1', prompt: 'For L=½(wx−y)², derive ∂L/∂w for general scalar x, y, w.', hint: 'Name ŷ=wx, then chain three derivatives.', answer: '∂L/∂w = (wx−y)x.' },
      { id: 'l3p2', prompt: 'Why can a ReLU unit stop learning for a datum when its preactivation stays negative?', hint: 'Examine σ′(z).', answer: 'For z<0, the usual ReLU derivative is 0, so no gradient from that datum flows through the unit to earlier weights.' },
      { id: 'l3p3', prompt: 'Give one reason a large learning rate may increase loss even when the gradient is correct.', hint: 'The gradient describes only the immediate neighbourhood.', answer: 'A large step can overshoot a valley or move into a region where the local linear approximation is inaccurate.' },
    ],
    coding: [
      { id: 'l3c1', prompt: 'Implement a two-layer ReLU network in NumPy and hand-code backward passes for mean squared error.', hint: 'Cache each preactivation and activation during forward propagation.', answer: 'Cache z1, h, yhat; backpropagate dYhat, dV, dh, dz1, dW, db. Verify each gradient with finite differences.' },
      { id: 'l3c2', prompt: 'Train the network on XOR and plot loss plus hidden activations at several epochs.', hint: 'A linear classifier cannot solve XOR; two nonlinear hidden units can.', answer: 'With a hidden layer and careful learning rate, the hidden representation bends the four points into a linearly separable arrangement.' },
    ],
    misconceptions: ['“Backpropagation is the learning algorithm.” It computes gradients; an optimiser uses them to update parameters.', '“A low loss proves meaningful features.” A model can exploit shortcuts or overfit.', '“The gradient points to the global solution.” It is only local information.'],
    quiz: [
      { question: 'What is the main computational advantage of reverse-mode autodiff for a scalar loss?', choices: ['It avoids all derivatives', 'It gives all parameter gradients in roughly one backward pass', 'It makes losses convex', 'It removes the learning rate'], answer: 1, explanation: 'It reuses intermediate derivatives to obtain many derivatives of one scalar output efficiently.' },
      { question: 'For θ ← θ−η∇L, what does η control?', choices: ['Model depth', 'Step size', 'Dataset entropy', 'Number of features'], answer: 1, explanation: 'η is the learning rate, scaling the gradient step.' },
      { question: 'What does a zero derivative through a ReLU imply for that path on this example?', choices: ['Infinite update', 'No gradient contribution through that path', 'Automatic regularisation', 'A correct prediction'], answer: 1, explanation: 'Multiplying by zero blocks the downstream signal along that path.' },
    ],
    oral: 'Derive the gradient of a single affine neuron aloud, then tell me why that derivation does not explain generalisation.', readings: commonReadings,
  },
  {
    id: 4, title: 'Embeddings and representation geometry', subtitle: 'Learning changes a space so that the questions we care about become simpler.', minutes: 16, visual: 'embeddings', visualPrompt: 'Adjust the separation control and inspect which points become nearest neighbours. Similarity depends on the learned geometry, not the colour labels.',
    claims: [
      { kind: 'Fact', text: 'An embedding is a learned vector representation; its geometry is shaped by its objective and data.', sourceIds: ['bengio-2013', 'simclr-2020'] },
      { kind: 'Intuition', text: 'Good geometry puts task-relevant variation along directions a simple downstream method can use.', sourceIds: ['bengio-2013'] },
      { kind: 'Open question', text: 'Which geometric properties make a representation reliably transferable across tasks remains an active research question.', sourceIds: ['bengio-2013'] },
    ],
    lecture: [
      { heading: 'Coordinates inherit an objective', body: 'If we train an encoder to classify species, it may cluster visually different dogs together and separate visually similar animals from different species. If we train it to predict camera motion, it may devote coordinates to viewpoint. Neither geometry is universally “right”; it answers the pressure applied during training.', sourceIds: ['bengio-2013'] },
      { heading: 'Linear probes test accessibility', body: 'A common diagnostic freezes an encoder and trains a simple linear classifier on its embeddings. Strong probe performance suggests the label is accessible by a simple boundary. It does not prove the representation is causal, complete, or robust.', sourceIds: ['simclr-2020'] },
      { heading: 'PCA is the first geometric bridge', body: 'Your completed PCA notebook finds directions of maximum variance. It demonstrates that a representation can be rotated and reduced. Deep embeddings generalise this: nonlinear encoders learn a task-dependent coordinate system rather than selecting only global linear directions.', sourceIds: ['roadmap', 'goodfellow-2016'] },
    ],
    math: ['z = f_θ(x) ∈ ℝᵈ', 'cos(zᵢ,zⱼ)=zᵢᵀzⱼ/(||zᵢ||||zⱼ||)', 'Σ = (1/n)X_centeredᵀX_centered; PCA chooses eigenvectors of Σ with largest eigenvalues', 'A linear probe predicts p(y|z)=softmax(Wz+b)'],
    geometric: 'PCA rotates axes to align with broad variation. A nonlinear encoder can also fold or untangle a manifold so categories or future-relevant states become easier to separate.',
    worked: { setup: 'Three normalised embeddings: z_cat=[1,0], z_kitten=[0.9,0.1]/||·||, z_car=[0,1].', steps: ['cos(cat, kitten) ≈ 0.994 because their angle is small.', 'cos(cat, car) = 0 because they are orthogonal.', 'A nearest-neighbour retrieval with cosine similarity would retrieve kitten for cat.', 'This only says the encoder has made those two vectors close; it does not explain why.'], conclusion: 'Geometry gives a testable behaviour—neighbourhood—but not a guaranteed semantic explanation.' },
    problems: [
      { id: 'l4p1', prompt: 'Why can a 2D UMAP or t-SNE picture mislead you about an embedding’s global geometry?', hint: 'Think about dimensionality reduction and what it optimises.', answer: 'It distorts some relationships to fit high-dimensional data in 2D, often prioritising local neighbourhoods over globally faithful distance or density.' },
      { id: 'l4p2', prompt: 'A linear probe succeeds while a nearest-neighbour classifier fails. Is that contradictory?', hint: 'Compare a global boundary with local neighbourhood voting.', answer: 'No. Label information may be linearly accessible globally even if local clusters overlap or density varies.' },
      { id: 'l4p3', prompt: 'For centred data with covariance eigenvalues 9 and 1, what fraction of variance does the first principal component explain?', hint: 'Divide the largest eigenvalue by their sum.', answer: '9/(9+1)=0.9, so 90%.' },
    ],
    coding: [
      { id: 'l4c1', prompt: 'Implement PCA from scratch with np.linalg.eigh, then compare with sklearn PCA on the same centred matrix.', hint: 'Covariance is symmetric; order eigenpairs descending.', answer: 'The principal directions can differ by sign but span the same subspace; explained variance should agree within numerical tolerance.' },
      { id: 'l4c2', prompt: 'Train a small classifier and extract its penultimate-layer embeddings. Compare linear-probe accuracy and k-NN accuracy.', hint: 'Freeze embeddings for the probe; avoid evaluating on training data only.', answer: 'Report both metrics and inspect errors instead of concluding a single score proves representation quality.' },
    ],
    misconceptions: ['“Clusters in a 2D plot prove semantic understanding.” They are a projection and diagnostic, not proof.', '“PCA finds concepts.” It finds maximum variance directions, which can be nuisance variation.', '“A good embedding has to be low-dimensional.” Dimension is a task and capacity trade-off.'],
    quiz: [
      { question: 'What does a successful linear probe most directly show?', choices: ['The representation is causal', 'The target is linearly accessible from frozen features', 'The model is calibrated', 'All nearest neighbours are correct'], answer: 1, explanation: 'It is an accessibility test for information in the frozen representation.' },
      { question: 'PCA’s first component maximises:', choices: ['Classification accuracy', 'Variance of projected data', 'Entropy of labels', 'Number of clusters'], answer: 1, explanation: 'It chooses the unit direction with maximum projected variance.' },
      { question: 'Can two equivalent PCA eigenvectors have opposite signs?', choices: ['No', 'Yes; direction sign does not change the one-dimensional subspace', 'Only in 2D', 'Only after normalisation'], answer: 1, explanation: 'v and −v span the same direction for projection purposes.' },
    ],
    oral: 'What evidence would convince you that an image encoder represents object identity rather than merely background colour?', readings: ['bengio-2013', 'simclr-2020', 'roadmap'],
  },
  {
    id: 5, title: 'Autoencoders and pixel reconstruction', subtitle: 'A compressed code can reconstruct pixels and still miss the features an agent needs.', minutes: 17, visual: 'reconstruction', visualPrompt: 'Change bottleneck width and reconstruction emphasis. Compare the sharp-looking reconstruction with the information a classifier could use.',
    claims: [
      { kind: 'Fact', text: 'An autoencoder maps x to z=fθ(x) and reconstructs x̂=gφ(z), often minimising a reconstruction loss.', sourceIds: ['goodfellow-2016'] },
      { kind: 'Intuition', text: 'Reconstructing every visible detail rewards fidelity, not necessarily invariance or action relevance.', sourceIds: ['bengio-2013', 'ijepa-2023'] },
      { kind: 'Paper claim', text: 'MAE reports that high masking and an asymmetric encoder-decoder can produce scalable visual representations through pixel reconstruction.', sourceIds: ['mae-2021'] },
    ],
    lecture: [
      { heading: 'The bottleneck creates pressure', body: 'With enough capacity, an encoder-decoder can learn an almost direct copy. A bottleneck, noise, masking, or regularisation makes copying harder and pressures z to retain predictable structure. But the precise pressure depends on the loss and architecture.', sourceIds: ['goodfellow-2016'] },
      { heading: 'MSE cares about average pixels', body: 'For squared error, the optimal prediction under uncertainty is a conditional mean. If several futures or textures are possible, that mean can be blurry. A low pixel loss is therefore not synonymous with a crisp visual image or a useful state representation.', sourceIds: ['goodfellow-2016'] },
      { heading: 'Reconstruction has a role, not a monopoly', body: 'Masked Autoencoders reconstruct missing pixels and can learn strong features. JEPA-style work asks whether predicting an abstract target embedding can avoid spending capacity on unpredictable or irrelevant pixel details. These are different design bets, not a universal winner/loser verdict.', sourceIds: ['mae-2021', 'ijepa-2023'] },
    ],
    math: ['z = f_θ(x), x̂ = g_φ(z)', 'L_recon = (1/n)Σᵢ ||xᵢ − x̂ᵢ||²₂', 'For a Bernoulli pixel model: L_BCE = −Σⱼ[xⱼ log x̂ⱼ + (1−xⱼ)log(1−x̂ⱼ)]', 'A bottleneck does not automatically guarantee disentanglement or task relevance.'],
    geometric: 'The encoder folds a large input space into a smaller latent region; the decoder unfolds it. Reconstruction only requires the round trip to preserve what the loss scores.',
    worked: { setup: 'An ambiguous one-pixel target is 0 with probability 0.5 and 1 with probability 0.5. A model predicts a constant a under MSE.', steps: ['Expected squared error is 0.5(0−a)² + 0.5(1−a)².', 'Differentiate: (a) + (a−1) = 2a−1.', 'Set to zero: a=0.5.', 'The MSE-optimal reconstruction is a grey pixel, even though no observed target was grey.'], conclusion: 'Averaging is a mathematical consequence of the loss under uncertainty, not necessarily a bug in optimisation.' },
    problems: [
      { id: 'l5p1', prompt: 'Why can an autoencoder with latent dimension at least the input dimension learn an identity-like mapping?', hint: 'Ask what prevents copying when capacity is ample.', answer: 'Nothing in the basic reconstruction objective forces abstraction; encoder and decoder can preserve input detail directly.' },
      { id: 'l5p2', prompt: 'Name one detail that may help pixel reconstruction but harm invariance for robot grasping.', hint: 'Consider illumination or background changes.', answer: 'Lighting, texture, background, or camera noise may consume capacity despite being irrelevant to the grasp action.' },
      { id: 'l5p3', prompt: 'For x=[1,0] and x̂=[0.8,0.3], compute squared reconstruction error ||x−x̂||².', hint: 'Square each coordinate difference and sum.', answer: '(0.2)²+(−0.3)²=0.13.' },
    ],
    coding: [
      { id: 'l5c1', prompt: 'Train a tiny autoencoder on MNIST or Fashion-MNIST at two bottleneck widths. Save reconstructions and latent scatterplots.', hint: 'Use a fixed test subset and compare like for like.', answer: 'Document reconstruction quality, classifier/probe behaviour, and which errors change as capacity shrinks.' },
      { id: 'l5c2', prompt: 'Mask 50% of an image grid and train an encoder-decoder to reconstruct the missing cells.', hint: 'Keep a separate binary mask; do not let loss reward copying visible values only.', answer: 'Compute reconstruction loss on the masked positions and compare with loss over all positions.' },
    ],
    misconceptions: ['“A good reconstruction means a good representation for every task.” It only establishes performance on the reconstruction objective.', '“Blur proves a weak network.” Under MSE it can be the conditional mean.', '“Autoencoders always compress.” An overcomplete autoencoder can expand dimension.'],
    quiz: [
      { question: 'What does an MSE reconstruction loss most directly reward?', choices: ['Task invariance', 'Pixel-wise numerical closeness', 'Semantic labels', 'Causal dynamics'], answer: 1, explanation: 'MSE scores coordinate-wise squared difference between target and reconstruction.' },
      { question: 'Why add a bottleneck, mask, or noise to an autoencoder?', choices: ['To guarantee causality', 'To make trivial copying harder', 'To remove the decoder', 'To eliminate optimisation'], answer: 1, explanation: 'These constraints introduce pressure to represent predictable structure instead of a direct copy.' },
      { question: 'In the ambiguous binary-pixel example under MSE, the optimum is:', choices: ['0', '0.5', '1', 'Undefined'], answer: 1, explanation: 'The conditional mean minimises expected squared error.' },
    ],
    oral: 'Defend or criticise pixel reconstruction as pretraining for a driving agent that must anticipate a pedestrian’s motion.', readings: ['goodfellow-2016', 'mae-2021', 'ijepa-2023'],
  },
  {
    id: 6, title: 'Contrastive learning', subtitle: 'Choose which views should agree, then make their representations recognise one another.', minutes: 19, visual: 'contrastive', visualPrompt: 'Adjust temperature and inspect positive/negative pair pull. Temperature sharpens which comparisons dominate the loss.',
    claims: [
      { kind: 'Fact', text: 'Contrastive objectives increase agreement between designated positive pairs relative to other candidates.', sourceIds: ['simclr-2020'] },
      { kind: 'Paper claim', text: 'SimCLR found augmentation composition, a nonlinear projection head, and larger batch/training budgets important in its visual setting.', sourceIds: ['simclr-2020'] },
      { kind: 'Open question', text: 'Defining positives that preserve the right factors while avoiding false invariances is task-dependent and remains difficult for embodied data.', sourceIds: ['simclr-2020'] },
    ],
    lecture: [
      { heading: 'The supervision comes from two views', body: 'Take one image, produce two augmentations, and encode them. They become a positive pair. Other encoded examples in the batch are treated as negatives in the standard SimCLR formulation. The method assumes the chosen augmentations preserve something worth representing.', sourceIds: ['simclr-2020'] },
      { heading: 'InfoNCE is a relative choice', body: 'For an anchor i, the objective makes its paired view j score higher than alternatives k. This differs from simply maximising cosine similarity: without a balancing force, representations can collapse to the same vector. Contrast changes the geometry by making other samples compete.', sourceIds: ['simclr-2020'] },
      { heading: 'Augmentations state an invariance hypothesis', body: 'A crop, colour jitter, or blur says “the identity relevant to this task persists under this change.” That is powerful and dangerous. For a traffic-light detector, colour is not a nuisance. For a robot, cropping away the gripper may destroy action-relevant information.', sourceIds: ['simclr-2020'] },
    ],
    math: ['zᵢ = normalize(g(f(xᵢ)))', 'sim(u,v)=uᵀv for normalised u,v', 'ℓᵢⱼ = −log [ exp(sim(zᵢ,zⱼ)/τ) / Σ_{k≠i} exp(sim(zᵢ,z_k)/τ) ]', 'τ>0 is temperature; lower τ makes relative score differences sharper.'],
    geometric: 'Imagine every anchor pulling its designated twin closer while the denominator asks it to distinguish that twin from all other candidates. The exact shape depends on sampling, augmentations, normalisation, and temperature.',
    worked: { setup: 'An anchor has positive similarity 0.8 and two negative similarities 0.2 and 0.0. Let τ=1.', steps: ['Exponentiated scores are e^0.8≈2.226, e^0.2≈1.221, e^0=1.', 'The positive softmax probability is 2.226/(2.226+1.221+1)≈0.502.', 'Loss is −log(0.502)≈0.689.', 'Making a negative more similar increases the denominator and raises loss; increasing the positive score lowers loss.'], conclusion: 'The loss judges an anchor’s positive against competing alternatives, not in isolation.' },
    problems: [
      { id: 'l6p1', prompt: 'What happens to the InfoNCE loss if every embedding becomes exactly the same unit vector?', hint: 'Then every similarity in a row is equal.', answer: 'The positive is no more likely than any other candidate, so loss is high (roughly log of the number of candidates) rather than a successful solution.' },
      { id: 'l6p2', prompt: 'Why might treating two different frames as negatives be harmful in a robot video?', hint: 'They may show the same object/state under small motion.', answer: 'They can be semantically or physically related; forcing them apart creates a false-negative pressure that conflicts with the desired representation.' },
      { id: 'l6p3', prompt: 'For fixed similarities, does lowering τ make softmax more or less peaked?', hint: 'Divide positive and negative scores by a smaller number.', answer: 'More peaked: relative score gaps are amplified.' },
    ],
    coding: [
      { id: 'l6c1', prompt: 'Implement a batch InfoNCE loss for two views per sample using a similarity matrix.', hint: 'Mask self-similarity and identify each row’s paired positive index.', answer: 'Normalise embeddings, form Z@Z.T/τ, mask diagonal, and use cross-entropy targets pointing to paired views.' },
      { id: 'l6c2', prompt: 'Train a contrastive encoder on simple coloured shapes. Evaluate whether it becomes invariant to colour under your chosen augmentations.', hint: 'Use an explicit colour-changing augmentation only in one condition.', answer: 'Compare a linear probe for shape and colour across conditions; report the intended invariance and its cost.' },
    ],
    misconceptions: ['“Contrastive learning needs labels.” Standard instance discrimination makes positives from augmentations of the same input.', '“All other samples are truly negative.” In a batch they are treated as negatives, but false negatives can exist.', '“Temperature is a cosmetic hyperparameter.” It changes the sharpness and gradient allocation of the softmax.'],
    quiz: [
      { question: 'In SimCLR, a positive pair is commonly:', choices: ['Two random images', 'Two augmented views of one image', 'Two labels with same class name', 'An image and its decoder output'], answer: 1, explanation: 'Two stochastically augmented views of the same example form the self-supervised positive pair.' },
      { question: 'What does an augmentation encode?', choices: ['A guaranteed fact about reality', 'An invariance hypothesis', 'A label', 'A gradient update'], answer: 1, explanation: 'It proposes a transformation under which selected identity should remain stable.' },
      { question: 'Why normalise embeddings before cosine-style contrast?', choices: ['To make dimensions equal', 'To compare angle without norm dominating scores', 'To avoid batches', 'To eliminate negatives'], answer: 1, explanation: 'Normalisation gives the dot product the cosine-similarity interpretation.' },
    ],
    oral: 'Design positive and negative pairs for a robot that must recognise whether a cup is graspable. Which augmentations would you reject, and why?', readings: ['simclr-2020', 'bengio-2013'],
  },
  {
    id: 7, title: 'Masked prediction', subtitle: 'Hide part of the world; learn to use context to infer what belongs there.', minutes: 16, visual: 'masking', visualPrompt: 'Raise the mask ratio and switch target blocks. Observe that the target is never shown to the context encoder.',
    claims: [
      { kind: 'Fact', text: 'Masked autoencoders encode visible patches and reconstruct masked patches with a lightweight decoder.', sourceIds: ['mae-2021'] },
      { kind: 'Intuition', text: 'Masking asks a conditional question: given context, what is predictable about the missing part?', sourceIds: ['mae-2021', 'ijepa-2023'] },
      { kind: 'Paper claim', text: 'MAE reports strong results with a high random mask ratio (for example 75%) and an asymmetric architecture.', sourceIds: ['mae-2021'] },
    ],
    lecture: [
      { heading: 'A mask defines the pretext task', body: 'If M marks hidden positions and V visible positions, the encoder sees x_V. The target can be pixels x_M, discrete tokens, or a latent representation. This lets unlabelled data create an input-target relation, but the mask policy determines what relation the model must learn.', sourceIds: ['mae-2021', 'ijepa-2023'] },
      { heading: 'High masking can prevent shortcuts', body: 'With only a little information missing, a local texture copy may suffice. Higher masking can require broader context. MAE’s asymmetric design also avoids spending expensive encoder computation on masked patches, while a smaller decoder handles reconstruction.', sourceIds: ['mae-2021'] },
      { heading: 'Masking does not remove ambiguity', body: 'Several completions may be plausible. Pixel reconstruction often averages or models a detailed output distribution. A latent target can choose to predict a higher-level representation whose unpredictable details are intentionally absent—an idea we will examine next.', sourceIds: ['mae-2021', 'ijepa-2023'] },
    ],
    math: ['V ∪ M = {1,…,N}; V ∩ M = ∅', 'z_context=fθ(x_V)', 'Pixel target: L=Σ_{m∈M} ||x_m − x̂_m||²', 'Latent target: L=Σ_{m∈M} ||stopgrad(f̄θ(x_m)) − pφ(z_context,m)||²'],
    geometric: 'The visible patches form islands of context around a blank region. A good solution must use their relationships—not merely repeat a neighbour—to infer a compatible missing structure.',
    worked: { setup: 'A 4×4 patch grid hides its central 2×2 block. Visible top patches show sky, bottom patches show water, and side patches show the edges of a boat.', steps: ['A local pixel copier sees no central pixels to copy.', 'The model can use the boat edges on both sides plus sky/water layout to infer a boat continuation.', 'There may still be several plausible textures or exact hull shapes.', 'A pixel objective scores exact appearance; a latent objective can score agreement with a target representation that abstracts some texture.'], conclusion: 'Masking creates a prediction problem; the target representation determines which uncertainty is costly.' },
    problems: [
      { id: 'l7p1', prompt: 'Why must the target region be excluded from the context encoder for a masked-prediction task?', hint: 'What shortcut becomes available otherwise?', answer: 'Otherwise the encoder can directly copy the target information, defeating the conditional prediction objective.' },
      { id: 'l7p2', prompt: 'How can contiguous block masks differ from independently random patch masks?', hint: 'Consider local texture versus global shape.', answer: 'Contiguous blocks can require longer-range or object-level context; random masks may leave nearby clues and create a different difficulty profile.' },
      { id: 'l7p3', prompt: 'Does a 75% mask ratio mean 75% of an image’s semantic content is unavailable?', hint: 'Pixels and semantic redundancy differ.', answer: 'No. Image structure is redundant; visible patches can still provide strong semantic and spatial cues.' },
    ],
    coding: [
      { id: 'l7c1', prompt: 'Write a deterministic patch-mask generator that takes grid size, ratio, and seed.', hint: 'Sample exactly round(ratio*N) unique indices with a seeded generator.', answer: 'Use numpy.random.default_rng(seed).choice(N, size=k, replace=False), then reshape the boolean mask.' },
      { id: 'l7c2', prompt: 'Train or simulate a masked grid predictor. Compare random-patch and contiguous-block masks at equal ratios.', hint: 'Keep training budget and evaluation masks matched.', answer: 'Measure reconstruction/prediction error by mask type and inspect qualitative failures, especially long-range structure.' },
    ],
    misconceptions: ['“A mask has to be random.” Random is common, but structured masks are valid design choices.', '“Masked learning means the model sees blank tokens only.” The implementation and target can vary.', '“More masking is always better.” It changes difficulty and information; the effective ratio is empirical.'],
    quiz: [
      { question: 'What is the central anti-shortcut rule in masked prediction?', choices: ['Use labelled targets', 'Keep target content out of the context encoder', 'Always use 75% masks', 'Never use a decoder'], answer: 1, explanation: 'If target data is visible to the encoder, direct copying can solve the task.' },
      { question: 'MAE’s encoder processes primarily:', choices: ['All patches plus labels', 'Visible patches', 'Only masked patches', 'Only class tokens'], answer: 1, explanation: 'The asymmetric design uses the heavier encoder on visible patches only.' },
      { question: 'A mask policy principally determines:', choices: ['Which conditional prediction task is created', 'The final robot action', 'The optimizer type', 'The source citation'], answer: 0, explanation: 'It specifies what is context and what must be inferred.' },
    ],
    oral: 'Would you mask camera frames, image patches, robot proprioception, or actions when learning an embodied predictive model? Defend one choice.', readings: ['mae-2021', 'ijepa-2023'],
  },
  {
    id: 8, title: 'Why predict in latent space?', subtitle: 'A predictive target can deliberately ignore details that are impossible or irrelevant to forecast.', minutes: 18, visual: 'latent', visualPrompt: 'Turn up pixel noise. The pixel target becomes unstable while the abstract latent target stays focused on the object/state signal.',
    claims: [
      { kind: 'Fact', text: 'I-JEPA predicts target representations from context representations rather than reconstructing target pixels.', sourceIds: ['ijepa-2023'] },
      { kind: 'Intuition', text: 'A latent target is a choice about what counts as a successful prediction; it can omit nuisance detail if its encoder omits it.', sourceIds: ['ijepa-2023', 'bengio-2013'] },
      { kind: 'Open question', text: 'Whether a learned latent is sufficient for planning, robust under shift, and free from harmful shortcuts must be demonstrated empirically, not assumed.', sourceIds: ['lecun-2022', 'ijepa-2023'] },
    ],
    lecture: [
      { heading: 'The target need not be pixels', body: 'When a masked region includes random sensor noise, small texture, or multiple possible fine details, exact pixel prediction can devote capacity to those details. A target encoder can map the target block to an embedding that retains more abstract structure. The predictor then aims to match that embedding from context.', sourceIds: ['ijepa-2023'] },
      { heading: 'Stop-gradient makes the target a moving teacher', body: 'In JEPA-style training, the target encoder is not updated by the prediction loss through the target branch. I-JEPA uses an exponential moving average update for the target encoder. This is a design to stabilise a non-collapsed target, not a proof that collapse is impossible in every variant.', sourceIds: ['ijepa-2023'] },
      { heading: 'Abstraction trades information for utility', body: 'If z discards exact texture but preserves object shape and location, it may be better for tracking or planning and worse for rendering. The right target depends on the downstream question. “Predict in latent space” is therefore a modelling decision about relevance, not an escape from uncertainty.', sourceIds: ['bengio-2013', 'ijepa-2023'] },
    ],
    math: ['z_c=f_θ(x_context); z_t=stopgrad(f̄_θ(x_target))', 'ẑ_t=p_φ(z_c, position)', 'L_pred=||ẑ_t−z_t||²₂ (one common form)', 'θ̄ ← mθ̄+(1−m)θ is an exponential moving-average update for a target encoder.'],
    geometric: 'Pixel space contains every tiny visual fluctuation. A latent space can collapse many visually different but task-equivalent inputs into one region. Prediction becomes easier only if the target encoder has retained the structure context can support.',
    worked: { setup: 'Two frames contain the same red ball at the same position, but camera sensor noise flips several background pixels differently in each frame.', steps: ['A pixel target demands prediction of the exact noise pattern, which is unrelated to the ball state.', 'Suppose an encoder maps both frames to a latent z that encodes ball position and coarse colour but ignores background noise.', 'A context predictor that estimates the ball’s position can match z even though it cannot know the noise.', 'If the latent accidentally drops the ball position too, the easy loss would be useless for planning.'], conclusion: 'Latent prediction only helps when the chosen latent removes nuisance variation while preserving a useful predictive state.' },
    problems: [
      { id: 'l8p1', prompt: 'Give one reason pixel prediction could be preferable to latent prediction.', hint: 'Some tasks care about detailed appearance or uncertainty.', answer: 'If the downstream task requires high-fidelity generation, detailed anomaly detection, or information the latent discards, pixel targets may be necessary.' },
      { id: 'l8p2', prompt: 'What is representation collapse in the context of a prediction loss?', hint: 'Imagine all inputs map to one constant vector.', answer: 'The encoder produces identical or near-identical representations, allowing trivial prediction but conveying no useful information about inputs.' },
      { id: 'l8p3', prompt: 'Why is a target encoder’s stop-gradient relevant?', hint: 'Ask whether both branches can cooperate by changing target values directly.', answer: 'It prevents the prediction loss from directly moving target representations to meet the predictor, helping define a fixed target for each update.' },
    ],
    coding: [
      { id: 'l8c1', prompt: 'Simulate a video of a moving shape with random pixel noise. Train one small model to predict pixels and one to predict noiseless shape position.', hint: 'Keep the context capacity comparable.', answer: 'Compare loss and position-probe accuracy; describe which target concentrates learning on the controllable state.' },
      { id: 'l8c2', prompt: 'Implement an EMA parameter update for a PyTorch target network and test that target parameters receive no optimiser gradients.', hint: 'Use no_grad and zip(target.parameters(), online.parameters()).', answer: 'For each target param: target.mul_(m).add_(online, alpha=1-m); set requires_grad=False and verify .grad stays None.' },
    ],
    misconceptions: ['“Latent-space prediction means the model understands concepts.” It may still learn shortcuts.', '“Latents always discard less useful information.” That depends on the objective and data.', '“Stop-gradient alone solves collapse.” It is one part of a particular training design.'],
    quiz: [
      { question: 'What is I-JEPA’s prediction target?', choices: ['Raw pixels only', 'A target-block embedding', 'Human labels', 'Robot torque'], answer: 1, explanation: 'I-JEPA predicts representations of target blocks from context rather than reconstructing target pixels.' },
      { question: 'What capability can a good latent target avoid demanding?', choices: ['Any geometry', 'Prediction of unpredictable nuisance details', 'Any training data', 'A loss function'], answer: 1, explanation: 'The target encoder can abstract away variation that context cannot predict or the task does not need.' },
      { question: 'What would collapse look like?', choices: ['Every input has a distinct vector', 'All inputs map to the same vector', 'The loss is differentiable', 'The mask is random'], answer: 1, explanation: 'A constant representation makes prediction trivial but destroys information.' },
    ],
    oral: 'Propose a latent state for a table-top manipulation robot. What would you preserve, what would you discard, and how could you test whether that was a mistake?', readings: ['ijepa-2023', 'lecun-2022', 'bengio-2013'],
  },
  {
    id: 9, title: 'JEPA intuition and architecture', subtitle: 'A context encoder, target encoder, and predictor meet at an abstract target—not a pixel decoder.', minutes: 20, visual: 'jepa', visualPrompt: 'Select a target block and examine the flow. The target encoder sees the target; the context encoder does not; the predictor bridges them.',
    claims: [
      { kind: 'Fact', text: 'I-JEPA samples one context block and target blocks from the same image, encodes them separately, and predicts target embeddings from context.', sourceIds: ['ijepa-2023'] },
      { kind: 'Paper claim', text: 'The I-JEPA paper presents a non-generative approach for self-supervised visual representation learning and reports strong downstream results in its evaluated settings.', sourceIds: ['ijepa-2023'] },
      { kind: 'Simplification', text: 'The diagram uses a single target block and square patches. Real I-JEPA uses multiple sampled target blocks and a ViT-based implementation.', sourceIds: ['ijepa-2023'] },
    ],
    lecture: [
      { heading: 'Three roles, one prediction objective', body: 'The context encoder converts visible context patches into z_c. The target encoder converts a target block into z_t. The predictor receives z_c and a positional description of the target and outputs ẑ_t. Training reduces disagreement between ẑ_t and z_t. There is no requirement to decode ẑ_t into pixels.', sourceIds: ['ijepa-2023'] },
      { heading: 'Why position enters the predictor', body: 'The same context can imply different target embeddings at different locations. A predictor needs to know which block it is asked about; I-JEPA provides a positional embedding for each target block. This makes the task conditional on both visible context and target location.', sourceIds: ['ijepa-2023'] },
      { heading: 'Architecture is not agency', body: 'I-JEPA is an image representation-learning method. It is not itself an action-conditioned world model, planner, or robot policy. Its key conceptual contribution here is the joint-embedding predictive objective. Extending that idea to agents requires additional temporal, action, uncertainty, and control machinery.', sourceIds: ['ijepa-2023', 'lecun-2022'] },
    ],
    math: ['z_c=f_θ(x_context)', 'z_t=f̄_θ(x_target)', 'ẑ_t=p_φ(z_c, e(position_target))', 'min_{θ,φ} E[||ẑ_t−stopgrad(z_t)||²₂] with a separately updated target encoder in I-JEPA'],
    geometric: 'The diagram is a rendezvous: two encoders place context and target information into compatible representation space; the predictor learns the arrow from “what I see here” to “what that missing region should mean.”',
    worked: { setup: 'A photo has a visible bicycle wheel and handlebar, while the target block covers the frame centre.', steps: ['The context encoder sees the wheel and handlebar but not the target block.', 'The target encoder sees the hidden centre and creates its embedding z_t.', 'The predictor receives z_c plus the target location and produces ẑ_t.', 'Loss encourages ẑ_t to match z_t, rewarding context that predicts the central bicycle structure without requiring a pixel-perfect frame texture.'], conclusion: 'The system learns by agreement in a representation space chosen by the target encoder.' },
    problems: [
      { id: 'l9p1', prompt: 'Why would it be invalid for the context encoder to receive the target block in a JEPA task?', hint: 'Apply the anti-shortcut rule from masked prediction.', answer: 'It could directly encode target content, allowing a copy-like prediction instead of contextual inference.' },
      { id: 'l9p2', prompt: 'What extra input distinguishes “predict this target block” from “summarise the context”?', hint: 'The target is at a particular location.', answer: 'A positional embedding or target location descriptor tells the predictor which missing region it must predict.' },
      { id: 'l9p3', prompt: 'Name two additions needed before turning image I-JEPA into a robot planner.', hint: 'Think time, actions, uncertainty, and decision-making.', answer: 'Examples: temporal state/dynamics, action conditioning, uncertainty modelling, reward/goal evaluation, or a planning/actor module.' },
    ],
    coding: [
      { id: 'l9c1', prompt: 'Draw a minimal PyTorch module API for context_encoder, target_encoder, and predictor(target_positions). Do not train yet.', hint: 'Write tensor shapes beside every method signature.', answer: 'For example context: [B,V,D], target: [B,T,D], predictor(context_tokens, positions)->[B,T,D]; target output is detached from prediction gradients.' },
      { id: 'l9c2', prompt: 'Make a synthetic 2D grid dataset of simple objects. Train a small contextual encoder to predict a held-out cell’s learned embedding.', hint: 'Start with fixed or EMA target embeddings and log representation variance.', answer: 'Track prediction loss plus target/online embedding variance; a falling loss with near-zero variance is a collapse warning, not success.' },
    ],
    misconceptions: ['“JEPA reconstructs hidden pixels.” I-JEPA’s target is an embedding, not pixels.', '“JEPA is a single canonical architecture.” It is an architectural principle; variants differ.', '“An I-JEPA visual encoder is already a world model.” It lacks action-conditioned temporal prediction and planning.'],
    quiz: [
      { question: 'Which component sees target-block content?', choices: ['Context encoder only', 'Target encoder', 'Predictor only', 'The optimiser'], answer: 1, explanation: 'The target encoder embeds target blocks; the context encoder is deliberately masked from them.' },
      { question: 'What does the JEPA predictor need besides context representation?', choices: ['The raw target pixels', 'Target position information', 'Human label', 'A pixel decoder'], answer: 1, explanation: 'It needs to know which target block it should predict from context.' },
      { question: 'What is I-JEPA not, by itself?', choices: ['A self-supervised method', 'An image representation learner', 'A complete robot policy', 'A latent-prediction system'], answer: 2, explanation: 'Action selection, dynamics over time, and planning are outside I-JEPA itself.' },
    ],
    oral: 'Draw I-JEPA on a whiteboard. For every arrow, say what information may flow through it and what information must not.', readings: ['ijepa-2023', 'lecun-2022'],
  },
  {
    id: 10, title: 'World models and the bridge to embodied agents', subtitle: 'To choose actions by imagination, an agent needs a predictive state that changes with action.', minutes: 20, visual: 'world-model', visualPrompt: 'Choose an action and step forward. The planner compares imagined next states before committing an action in the environment.',
    claims: [
      { kind: 'Fact', text: 'A model-based agent uses a model of environment dynamics to evaluate or plan possible actions.', sourceIds: ['ha-2018'] },
      { kind: 'Paper claim', text: 'LeCun’s AMI proposal describes a predictive world model alongside memory, actor, and configurator modules; it is a proposal for a route toward autonomous intelligence.', sourceIds: ['lecun-2022'] },
      { kind: 'Open question', text: 'How to learn action-relevant, robust, calibrated world models that safely support long-horizon planning in the physical world remains unresolved.', sourceIds: ['lecun-2022', 'ha-2018'] },
    ],
    lecture: [
      { heading: 'A world model predicts consequences', body: 'For an agent, a state representation z_t should make future-relevant information available. A dynamics model predicts a next state from current state and action: ẑ_{t+1}=F(z_t,a_t). It may also predict rewards, constraints, or observations. This is the action-conditioned bridge absent from static image JEPAs.', sourceIds: ['ha-2018', 'lecun-2022'] },
      { heading: 'Planning is counterfactual evaluation', body: 'A planner rolls candidate action sequences through the model: “if I turn left, then what?” It scores imagined trajectories against a goal, reward, or constraint and selects an action. This can reduce real-world trial and error, but only if model errors and uncertainty are handled carefully.', sourceIds: ['ha-2018', 'lecun-2022'] },
      { heading: 'Synthetic Childhood is a deliberately scoped test', body: 'The future capstone trains a small JEPA-style model on synthetic physics videos. Its aim is not a general robot. It is to test whether the learner can formulate masks, a representation target, a temporal/action-conditioned prediction task, and diagnostics for collapse and planning relevance in a controlled setting.', sourceIds: ['ijepa-2023', 'lecun-2022'] },
    ],
    math: ['z_t=e(o_t)', 'ẑ_{t+1}=F_ψ(z_t,a_t)', 'a*_{t:t+H−1}=argmax_a Σ_{k=0}^{H−1} r̂(ẑ_{t+k},a_{t+k}) subject to ẑ_{t+k+1}=F_ψ(ẑ_{t+k},a_{t+k})', 'A model should represent uncertainty when multiple futures are plausible; a single point prediction can be overconfident.'],
    geometric: 'The agent starts at a point in latent state space. Each possible action traces a different imagined curve. Planning compares curves against a goal region, but a wrong dynamics model bends those imagined curves away from reality.',
    worked: { setup: 'A gridworld agent is one cell left of a goal. Action Right moves right with 0.9 probability and stays with 0.1; action Up hits a wall and stays.', steps: ['The model predicts that Right has high probability of moving into the goal state.', 'A one-step planner assigns high expected reward to Right and low reward to Up.', 'If the model’s map is wrong and there is actually a barrier, planning fails despite a correct algorithm.', 'A robust agent would seek new evidence, account for uncertainty, or replan after observing the mismatch.'], conclusion: 'Planning quality is limited by the representation, dynamics model, objectives, and uncertainty—not only the planner.' },
    problems: [
      { id: 'l10p1', prompt: 'What distinguishes an action-conditioned predictor from a next-frame predictor?', hint: 'Can the same state produce different futures?', answer: 'It conditions on the chosen action, allowing different predicted futures from the same current state.' },
      { id: 'l10p2', prompt: 'Why is a low one-step prediction error insufficient evidence that a model will plan well over 100 steps?', hint: 'Think about compounded error and reward-relevant details.', answer: 'Small errors can compound across rollouts, and the model may ignore rare or reward-critical features that matter for decisions.' },
      { id: 'l10p3', prompt: 'List three prerequisites Synthetic Childhood should require before implementation.', hint: 'Refer to the locked capstone preview.', answer: 'At minimum: representation geometry, self-supervised masking/contrast, latent prediction/JEPA, and neural-network/optimisation fluency; temporal/action conditioning and evaluation are also required.' },
    ],
    coding: [
      { id: 'l10c1', prompt: 'Build a deterministic toy physics environment (a ball with position and velocity). Train a model to predict next state from current state and action.', hint: 'Start with a known simulator so you can generate ground-truth rollouts.', answer: 'Use state [x,v], action acceleration, log one-step and multi-step error, and compare learned rollouts with simulator rollouts.' },
      { id: 'l10c2', prompt: 'Implement random-shooting planning: sample action sequences, roll them out in the learned model, pick the best first action, then replan.', hint: 'Use a short horizon and an explicit goal-distance score.', answer: 'At each environment step, evaluate sampled sequences by predicted terminal distance/reward, execute only first action, observe, and repeat (model-predictive control).' },
    ],
    misconceptions: ['“A world model must render pixels.” It can operate in latent state space.', '“Planning replaces learning.” It depends on learned or designed dynamics, goals, and uncertainty estimates.', '“A synthetic physics capstone proves robotics competence.” It is a constrained diagnostic bridge, not full real-world validation.'],
    quiz: [
      { question: 'What additional variable is essential for predicting consequences of a chosen intervention?', choices: ['Action a_t', 'Only pixel colour', 'A class label', 'Batch index'], answer: 0, explanation: 'Action conditioning distinguishes what the agent does from what passively happens.' },
      { question: 'Why replan after each observed step?', choices: ['To hide model errors', 'To correct rollout error using new real observations', 'To avoid goals', 'To make the model static'], answer: 1, explanation: 'Model-predictive control repeatedly grounds planning in the latest observation.' },
      { question: 'Synthetic Childhood is intentionally:', choices: ['A full robot deployment', 'A controlled JEPA/world-model capstone preview', 'A replacement for the MSc', 'A pixel-only benchmark'], answer: 1, explanation: 'It tests prerequisite understanding in a small, controlled synthetic-physics setting.' },
    ],
    oral: 'Explain how you would tell whether a learned world model is useful for planning rather than merely good at predicting average next frames.', readings: ['lecun-2022', 'ha-2018', 'ijepa-2023'],
  },
]

export const lessonById = (id: number) => representationLessons.find((lesson) => lesson.id === id)
