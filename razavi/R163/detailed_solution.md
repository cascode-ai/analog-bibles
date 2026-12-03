# Detailed solution - R163

### Step 1 — Find the equilibrium branch current

The devices are matched and the inputs are equal. With a common source, the two gate-source voltages are equal. Under the saturation square law with $\lambda=0$, the branch currents are equal. The ideal tail source fixes their sum.

$$I_{D1}+I_{D2}=I_{SS},\qquad I_{D1}=I_{D2}=\frac{I_{SS}}{2}.$$

### Step 2 — Convert branch current to overdrive

Define $V_{ov}=V_{GS}-V_{TH}$ and $\beta=\mu_nC_{ox}(W/L)$. At equilibrium each device conducts, so take the positive solution of its square-law relation.

$$
\begin{aligned}
I_D&=\frac{\beta}{2}V_{ov}^{\,2}=\frac{I_{SS}}{2},\\
V_{ov}&=\sqrt{\frac{I_{SS}}{\beta}},\\
\beta&=(134\ \mu\mathrm{A/V^2})\left(\frac{50}{0.5}\right)
=13.4\ \mathrm{mA/V^2}.
\end{aligned}
$$

### Step 3 — Compare the two tail currents

$$
\begin{aligned}
V_{ov}(2\ \mathrm{mA})&=\sqrt{\frac{2\ \mathrm{mA}}{13.4\ \mathrm{mA/V^2}}}\approx0.386\ \mathrm{V},\\
V_{ov}(1\ \mathrm{mA})&=\sqrt{\frac{1\ \mathrm{mA}}{13.4\ \mathrm{mA/V^2}}}\approx0.273\ \mathrm{V}.
\end{aligned}
$$

The corresponding branch currents are 1 mA and 0.5 mA. Since $\beta$ is fixed, the ratio of equilibrium overdrives is $\sqrt{(2\ \mathrm{mA})/(1\ \mathrm{mA})}=\sqrt{2}$.

**Common mistake:** Substituting $I_D=I_{SS}=2$ mA into the device law gives 0.546 V. At equilibrium each device carries half the tail current and its overdrive scales with the square root of that current.
