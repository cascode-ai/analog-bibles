# Detailed solution - G006

First find $BV_{CBO}$ from the plane-junction breakdown of the one-sided collector–base junction. Then use the fact that, with the base open, avalanche-generated holes act as base current and are amplified by the transistor; this regenerative loop sets the breakdown at $M\alpha_F=1$, well below $BV_{CBO}$.

### Step 1 — $BV_{CBO}$ of the collector–base junction

The base is much more heavily doped, so the depletion region lies in the collector, with doping $N_D=6\times10^{15}\ \mathrm{cm^{-3}}$. For a one-sided abrupt junction the peak field is $|\mathcal E_{max}|=\sqrt{2qN_DV_R/\epsilon}$ from Poisson’s equation, with reverse bias $V_R$ much larger than the built-in potential $\psi_0$. Use the silicon permittivity $\epsilon$ and the elementary charge $q$. The following expression comes from setting the peak field equal to $\mathcal E_{crit}$.

$$
BV_{CBO}=\frac{\epsilon\,\mathcal E_{crit}^2}{2qN_D}
=\frac{(1.04\times10^{-12}\ \mathrm{F/cm})(3\times10^5\ \mathrm{V/cm})^2}{2(1.6\times10^{-19}\ \mathrm C)(6\times10^{15}\ \mathrm{cm^{-3}})}=48.75\ \mathrm V.
$$

### Step 2 — Open-base breakdown

Let $\alpha_F=\beta_F/(\beta_F+1)$ be the forward common-base current gain and $I_{CBO,0}$ the collector-junction leakage before multiplication. Avalanche multiplication gives $I_C=M(\alpha_F I_E+I_{CBO,0})$. Substitute $I_E=I_C+I_B$ to obtain

$$
(1-M\alpha_F)I_C=M\alpha_F I_B+M I_{CBO,0}.
$$

With the base open, $I_B=0$ and the junction leakage seeds the avalanche. The modeled collector current rises sharply as $M\alpha_F\to1$. Apply the unity loop-gain condition to $M^{-1}=1-(V_{CB}/BV_{CBO})^n$. Use $V_{CB}=V_{CE}-V_{BE}\approx V_{CE}$ because $V_{BE}$ is small on the breakdown voltage scale. This gives

$$
BV_{CEO}=BV_{CBO}(1-\alpha_F)^{1/n}
=BV_{CBO}(\beta_F+1)^{-1/n}
\approx \frac{BV_{CBO}}{\beta_F^{1/n}}.
$$

### Step 3 — Numerical value

With $\beta_F=200$ and $n=4$, $200^{1/4}=3.761$:

$$
BV_{CEO}\approx\frac{48.75\ \mathrm V}{3.761}=12.96\ \mathrm V\approx13\ \mathrm V.
$$

Retaining $\beta_F+1$ gives 12.95 V, and the large-$\beta_F$ approximation gives 12.96 V. To the precision of the exercise, $BV_{CEO}\approx 13.0\,\mathrm V$.
