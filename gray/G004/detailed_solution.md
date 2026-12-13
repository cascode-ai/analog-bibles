# Detailed solution - G004

Use the critical-field model for avalanche breakdown. In the depletion approximation for a planar abrupt junction, $W_1$ and $W_2$ are the p- and n-side depletion widths, and $\epsilon=\epsilon_{Si}$ is the silicon permittivity. Relate the peak field to the total depletion-region voltage and set it equal to $\mathcal E_{crit}$ at breakdown.

### Step 1 — Peak field versus junction voltage

With charge neutrality $N_AW_1=N_DW_2$ and Poisson's equation, the voltage across the depletion region is $V_j=\tfrac12|\mathcal E_{max}|(W_1+W_2)$, and the peak field at the junction is $|\mathcal E_{max}|=qN_AW_1/\epsilon=qN_DW_2/\epsilon$. Eliminating the widths:

$$
W_1+W_2=\frac{\epsilon|\mathcal E_{max}|}{q}\left(\frac1{N_A}+\frac1{N_D}\right)
\quad\Rightarrow\quad
|\mathcal E_{max}|=\left[\frac{2qN_AN_DV_j}{\epsilon(N_A+N_D)}\right]^{1/2}.
$$

Here $V_j=\psi_0+V_R$, where $\psi_0$ is the built-in potential and $V_R$ is the applied reverse-voltage magnitude. At breakdown, the total depletion-region voltage is $V_{j,\mathrm{BR}}$ and the applied reverse-voltage magnitude is $BV$.

### Step 2 — Breakdown voltage

Setting $|\mathcal E_{max}|=\mathcal E_{crit}$ and solving for the voltage:

$$
V_{j,\mathrm{BR}}=\frac{\epsilon\,\mathcal E_{crit}^2}{2q}\left(\frac1{N_A}+\frac1{N_D}\right).
$$

Substituting:

$$
\begin{aligned}
\frac{\epsilon\,\mathcal E_{crit}^2}{2q}&=\frac{(1.04\times10^{-12}\ \mathrm{F/cm})(4\times10^5\ \mathrm{V/cm})^2}{2(1.6\times10^{-19}\ \mathrm C)}=5.2\times10^{17}\ \mathrm{V\,cm^{-3}},\\
V_{j,\mathrm{BR}}&=(5.2\times10^{17}\ \mathrm{V\,cm^{-3}})\left(1.25\times10^{-16}+10^{-17}\right)\mathrm{cm^3}=70.2\ \mathrm V.
\end{aligned}
$$

The applied reverse breakdown voltage is $BV=V_{j,\mathrm{BR}}-\psi_0$. The data do not specify $\psi_0$. Under the high-reverse-bias approximation $BV\gg\psi_0$, the estimate is $BV\approx70\ \mathrm V$.

### Step 3 — Which side controls

The term $1/N_A$ contributes 92.6% of the sum: the lightly doped p side carries most of the depletion width and sets the breakdown. Keeping only $N_A$ (the one-sided approximation) would give $(5.2\times10^{17}\ \mathrm{V\,cm^{-3}})/(8\times10^{15}\ \mathrm{cm^{-3}})=65$ V for $V_{j,\mathrm{BR}}$, about 7% below the two-sided result.

Result: $BV\approx70$ V.
