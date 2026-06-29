# MSc Prep Chat Study Companion

This is a consolidated reference from our chat so you can revise quickly later.

---

## 1) What You Built (Big Win)

You implemented **Gaussian Naive Bayes from scratch** and made it work end-to-end:

- estimated class priors
- estimated class-feature means and variances
- computed Gaussian log-likelihoods
- built class scores
- predicted labels
- visualized decision regions with Matplotlib
- debugged a real error in plotting logic

This is exactly the kind of PMR/ANLP mathematical + coding bridge you want.

---

## 2) Naive Bayes Core Intuition

Classification means:

- compare `P(class | observed features)` for each class
- choose the larger one

Bayes form:

\[
P(y \mid x) = \frac{P(x \mid y)P(y)}{P(x)}
\]

For comparison across classes, `P(x)` is the same constant, so:

\[
P(y \mid x) \propto P(x \mid y)P(y)
\]

In log space:

\[
\log P(y \mid x) \propto \log P(x \mid y) + \log P(y)
\]

We use logs because products of many small probabilities can underflow.

---

## 3) Why “Naive”

Chain rule (always true):

\[
P(x_1, x_2 \mid y)=P(x_1 \mid x_2,y)P(x_2 \mid y)
\]

Naive Bayes assumption:

\[
x_1 \perp x_2 \mid y \quad \Rightarrow \quad P(x_1 \mid x_2,y)=P(x_1 \mid y)
\]

So:

\[
P(x_1,x_2 \mid y)=P(x_1 \mid y)P(x_2 \mid y)
\]

General form:

\[
P(x_1,\dots,x_d \mid y)=\prod_{j=1}^d P(x_j \mid y)
\]

---

## 4) Where Gaussian Comes From

Key confusion resolved in chat:

- Naive Bayes framework needs `P(x_j | y=c)`.
- If features are discrete -> count-based models can work.
- If features are numeric continuous -> exact counts are useless.

So for Gaussian NB, we **assume**:

\[
x_j \mid y=c \sim \mathcal{N}(\mu_{c,j}, \sigma^2_{c,j})
\]

Read aloud:

“Feature `j`, given class `c`, follows a normal distribution with mean `mu_{c,j}` and variance `sigma^2_{c,j}`.”

This is a modeling assumption, not derived from Bayes theorem itself.

---

## 5) Why Mean and Variance?

A 1D Gaussian is fully described by:

- mean = center
- variance = spread

So for each class `c` and feature `j`, estimate:

- `mean[c, j]`
- `var[c, j]`

Then evaluate likelihood for an observed feature value.

---

## 6) Gaussian Likelihood and Score

Per feature:

\[
\log P(x_j \mid c)= -\frac{1}{2}\log(2\pi\sigma^2_{c,j}) - \frac{(x_j-\mu_{c,j})^2}{2\sigma^2_{c,j}}
\]

Full class score:

\[
\text{score}(c)=\log P(c)+\sum_j \log P(x_j \mid c)
\]

Prediction:

- compute score for each class
- return `argmax(score)`

---

## 7) Step-by-Step Coding Flow You Followed

### Step A: Priors
- `priors[c] = count(y==c)/len(y)`

### Step B: Means
- `means[c] = X[y==c].mean(axis=0)`

### Step C: Variances
- `vars_[c] = X[y==c].var(axis=0) + 1e-9`
- `+1e-9` avoids division-by-zero instability

### Step D: Log Gaussian helper
- compute feature-wise log-likelihood

### Step E: Score one sample for one class
- `log_prior + sum(log_likelihood_per_feature)`

### Step F: Predict
- score all classes
- choose max score

---

## 8) Bug You Hit + Fix

Error:

`TypeError: unhashable type: 'numpy.ndarray'`

Cause:

- In decision-grid code you passed `classes` (array) where function expected a single class `c`.

Wrong:

```python
score_one_class(p, classes, priors, means, vars)
```

Right pattern:

```python
scores = [score_one_class(p, c, priors, means, vars_) for c in classes]
pred = classes[np.argmax(scores)]
```

Also cleaner naming:

- prefer `vars_` over `vars` (to avoid shadowing Python built-in `vars()`).

---

## 9) Matplotlib Visualizations You Did

### A) Scatter plot
- class-colored points
- quick sanity check of separability

### B) Decision regions
- create dense mesh grid
- predict class for each grid point
- color background by predicted class
- overlay original points

This is a great intuition bridge between formulas and behavior.

---

## 10) Entropy -> Cross-Entropy -> KL (Your KL Prep)

### Entropy
\[
H(P)=-\sum_x P(x)\log P(x)
\]
Intrinsic uncertainty of `P`.

### Cross-entropy
\[
H(P,Q)=-\sum_x P(x)\log Q(x)
\]
Expected coding surprise when truth is `P` but model is `Q`.

### KL divergence
\[
D_{KL}(P\|Q)=\sum_x P(x)\log\frac{P(x)}{Q(x)}
\]
Mismatch penalty.

Identity:

\[
D_{KL}(P\|Q)=H(P,Q)-H(P)
\]

Interpretation:

- entropy = unavoidable uncertainty
- KL = extra cost from wrong model

---

## 11) Discrete KL Example (from notebook)

\[
P=(0.5,0.3,0.2),\quad Q=(0.4,0.4,0.2)
\]

Results:

- `KL(P||Q) ≈ 0.025267...`
- `KL(Q||P) ≈ 0.025815...`

Takeaway:

- KL is asymmetric.

---

## 12) Gaussian KL (1D)

For \(P=\mathcal N(\mu_p,\sigma_p^2)\), \(Q=\mathcal N(\mu_q,\sigma_q^2)\):

\[
D_{KL}(P\|Q)=\log\frac{\sigma_q}{\sigma_p}+\frac{\sigma_p^2+(\mu_p-\mu_q)^2}{2\sigma_q^2}-\frac{1}{2}
\]

For `(mu_p,var_p,mu_q,var_q)=(0,1,1,4)`:

- `KL ≈ 0.443147...`

---

## 13) KL Coding Checklist

### `kl_discrete(p, q)`
- if any `p[i]>0` and `q[i]==0` -> `np.inf`
- otherwise sum `p[i] * (log p[i] - log q[i])` over `p[i]>0`

### `kl_gaussian_1d(...)`
- use closed form above
- remember `sigma = sqrt(var)`

Sanity checks:

- `KL(p||p)=0`
- `KL(p||q) != KL(q||p)`
- compare discrete KL with `scipy.stats.entropy(p, q)`

---

## 14) KL Visualizations You Set Up

### Heatmap 1
- Fix `P = N(0,1)`
- sweep `mu_q`, `var_q`
- plot `KL(P||Q)`

### Heatmap 2 (asymmetry)
- side-by-side `KL(P||Q)` vs `KL(Q||P)`
- shows asymmetry visually

---

## 15) Practical Memory Anchors

- **Naive Bayes**: “Prior + evidence, compare classes.”
- **Gaussian NB**: “For numeric features, each class-feature gets its own bell curve.”
- **Mean/Variance**: “Center + spread define that bell curve.”
- **KL**: “Extra surprise from using Q when truth is P.”
- **Cross-entropy = Entropy + KL**.

---

## 16) Suggested Next Progression

1. Finish KL notebook exercises + code checks.
2. Keep your visualization cells (great revision anchors).
3. Move to `03_pca.ipynb` with same flow:
   - pen-paper covariance/eigen
   - code PCA
   - visualize principal directions and projections.

---

## 17) Quick Confidence Check (self-test)

If you can answer these without notes, you are in strong shape:

1. Why does Bayes comparison drop `P(x)`?
2. Why does Gaussian NB need mean/variance per class-feature?
3. Why does bigger variance soften distance penalties?
4. Why is KL asymmetric?
5. What does `KL=0` mean?

---

You’ve made excellent progress. The jump from “formula confusion” to “implemented + visualized + debugged” is exactly the kind of mastery build-up that compounds fast.
