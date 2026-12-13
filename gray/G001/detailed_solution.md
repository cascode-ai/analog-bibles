# Detailed solution - G001

Use the depletion approximation for an abrupt junction. The p- and n-side depletion depths are $W_1$ and $W_2$, with fixed volume charge densities $-qN_A$ and $+qN_D$, respectively. The neutral regions have zero field. Let $\epsilon=\epsilon_{Si}$ be the silicon permittivity and $V_R$ the applied reverse-bias magnitude. The total voltage across the depletion region is $\psi_0+V_R$.

### Step 1 — Built-in potential

In equilibrium the electrostatic potential difference between the neutral p and n regions follows from the Boltzmann relations for the majority carriers, $p_{p0}=N_A$ and $n_{n0}=N_D$, with $np=n_i^2$:

$$
\psi_0=\frac{kT}{q}\ln\frac{N_AN_D}{n_i^2}.
$$

With the given values,

$$
\frac{N_AN_D}{n_i^2}=\frac{(8\times10^{15})(10^{17})}{(1.5\times10^{10})^2}=3.556\times10^{12},\qquad
\psi_0=(0.026\ \mathrm V)(28.90)=0.751\ \mathrm V.
$$

### Step 2 — Depletion depths at 5 V reverse bias

A reverse bias $V_R$ adds to the built-in potential, so the voltage across the depletion region is $\psi_0+V_R=5.751$ V. Charge neutrality requires equal and opposite depleted charge on the two sides:

$$
N_AW_1=N_DW_2 .
$$

Integrating Poisson's equation $d^2V/dx^2=-\rho/\epsilon$ twice across both regions gives the voltage drop $\psi_0+V_R=\dfrac{qN_AW_1^2}{2\epsilon}+\dfrac{qN_DW_2^2}{2\epsilon}$. Eliminating $W_2$ with the neutrality condition,

$$
W_1=\left[\frac{2\epsilon(\psi_0+V_R)}{qN_A\left(1+N_A/N_D\right)}\right]^{1/2},\qquad W_2=W_1\frac{N_A}{N_D}.
$$

Substituting, with $1+N_A/N_D=1.08$:

$$
\begin{aligned}
W_1&=\left[\frac{2(1.04\times10^{-12}\ \mathrm{F/cm})(5.751\ \mathrm V)}{(1.6\times10^{-19}\ \mathrm C)(8\times10^{15}\ \mathrm{cm^{-3}})(1.08)}\right]^{1/2}
=9.30\times10^{-5}\ \mathrm{cm}=0.930\ \mu\mathrm m,\\
W_2&=(0.930\ \mu\mathrm m)(0.08)=7.44\times10^{-6}\ \mathrm{cm}=0.0744\ \mu\mathrm m .
\end{aligned}
$$

The total depletion width is $W_1+W_2=1.00\ \mu$m. Most of it lies on the lightly doped p side, because the same charge needs a depth inversely proportional to the doping.

### Step 3 — Maximum field

By Gauss’s law, the field magnitude increases linearly from each neutral edge toward the metallurgical junction. Integration from the p-side edge gives

$$
|\mathcal E_{max}|=\frac{qN_AW_1}{\epsilon}=\frac{(1.6\times10^{-19}\ \mathrm C)(8\times10^{15}\ \mathrm{cm^{-3}})(9.30\times10^{-5}\ \mathrm{cm})}{1.04\times10^{-12}\ \mathrm{F/cm}}=1.14\times10^{5}\ \mathrm{V/cm}.
$$

Charge neutrality gives the same peak field from the n side, $qN_DW_2/\epsilon$. The area under the triangular field-magnitude profile recovers the depletion-region voltage when the intermediate values are carried to more digits.

$$
\tfrac12|\mathcal E_{max}|(W_1+W_2)\approx\tfrac12(1.1449\times10^5\ \mathrm{V/cm})(1.00467\times10^{-4}\ \mathrm{cm})\approx5.751\ \mathrm V.
$$

Results: $\psi_0=0.751$ V, $W_1=0.93\ \mu$m (p side), $W_2=0.074\ \mu$m (n side), and $|\mathcal E_{max}|=1.14\times10^5$ V/cm at the junction.
