# Detailed solution - G003

Use the depletion approximation for an abrupt junction. Let $V_D=V_p-V_n$ denote the applied bias, positive in forward bias. The junction area is $A$, the silicon permittivity is $\epsilon=\epsilon_{Si}$, and the p- and n-side depletion depths are $W_1$ and $W_2$, with $W_{\rm tot}=W_1+W_2$. The depletion-region voltage is $\psi_0-V_D$, where $\psi_0$ is the built-in potential.

### Step 1 — Built-in potential

$$
\psi_0=\frac{kT}{q}\ln\frac{N_AN_D}{n_i^2}=(0.026\ \mathrm V)\ln\frac{(8\times10^{15})(10^{17})}{(1.5\times10^{10})^2}=0.751\ \mathrm V .
$$

### Step 2 — Zero-bias capacitance

The signed depletion charge on the p side is $Q_p=-qAN_AW_1$. The small-signal depletion capacitance is $dQ_p/dV_D$. Use charge neutrality, $N_AW_1=N_DW_2$, and Poisson’s equation for $W_1$, then differentiate with respect to $V_D$.

$$
W_1=\sqrt{\frac{2\epsilon(\psi_0-V_D)}{qN_A(1+N_A/N_D)}},\qquad
\frac{dW_1}{dV_D}=-\frac{W_1}{2(\psi_0-V_D)}.
$$

$$
C_j=\frac{dQ_p}{dV_D}=\frac{qAN_AW_1}{2(\psi_0-V_D)}=\frac{\epsilon A}{W_1+W_2}.
$$

Substitute the depths and define the zero-bias capacitance as $C_{j0}=C_j(0)$.

$$
C_j=A\left[\frac{q\epsilon N_AN_D}{2(N_A+N_D)(\psi_0-V_D)}\right]^{1/2}=\frac{C_{j0}}{\sqrt{1-V_D/\psi_0}},\qquad
C_{j0}=A\left[\frac{q\epsilon N_AN_D}{2(N_A+N_D)\psi_0}\right]^{1/2}.
$$

Substituting, with $N_AN_D/(N_A+N_D)=7.41\times10^{15}\ \mathrm{cm^{-3}}$:

$$
\begin{aligned}
C_{j0}&=(2\times10^{-5}\ \mathrm{cm^2})\left[\frac{(1.6\times10^{-19}\ \mathrm C)(1.04\times10^{-12}\ \mathrm{F/cm})(7.41\times10^{15}\ \mathrm{cm^{-3}})}{2(0.751\ \mathrm V)}\right]^{1/2}\\
&=(2\times10^{-5}\ \mathrm{cm^2})(2.864\times10^{-8}\ \mathrm{F/cm^2})=5.73\times10^{-13}\ \mathrm F=0.573\ \mathrm{pF}.
\end{aligned}
$$

Equivalently, the zero-bias total width is $W_{\rm tot}=0.363\ \mu$m, and $\epsilon A/W_{\rm tot}=(1.04\times10^{-12}\ \mathrm{F/cm})(2\times10^{-5}\ \mathrm{cm^2})/(3.63\times10^{-5}\ \mathrm{cm})=0.573$ pF.

### Step 3 — 5 V reverse and 0.3 V forward bias

For reverse bias $V_D=-5$ V, the junction voltage rises and the depletion region widens:

$$
C_j=\frac{0.573\ \mathrm{pF}}{\sqrt{1+5\ \mathrm V/0.751\ \mathrm V}}=0.207\ \mathrm{pF}.
$$

For forward bias $V_D=+0.3$ V, the depletion region narrows:

$$
C_j=\frac{0.573\ \mathrm{pF}}{\sqrt{1-0.3\ \mathrm V/0.751\ \mathrm V}}=0.739\ \mathrm{pF}.
$$

At forward bias the depletion-region voltage is $\psi_0-V_D\approx0.451\ \mathrm V$. The expression above gives the depletion capacitance within the depletion approximation. Minority-carrier injection under forward bias also contributes a small-signal diffusion capacitance.

Results: $C_{j0}=0.573$ pF, $C_j=0.207$ pF at 5 V reverse bias and $C_j=0.739$ pF at 0.3 V forward bias.
