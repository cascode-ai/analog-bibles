# Detailed solution - G005

The depletion region of a one-sided abrupt junction lies almost entirely on the lightly doped side. Let $N$ be the light-side doping, $W$ the depletion width, and $\epsilon=\epsilon_{Si}$ the silicon permittivity. The specified curvature factor multiplies the planar peak field by 1.5.

### Step 1 — Plane-junction peak field of a one-sided junction

Neglect the heavy-side depletion width. Poisson’s equation gives the planar peak field magnitude $|\mathcal E_{max}|=qNW/\epsilon$. The area under the triangular field profile is $\psi_0+V_R=\tfrac12|\mathcal E_{max}|W$, where $\psi_0$ is the built-in potential and $V_R$ is the applied reverse-bias magnitude. Eliminating $W$ gives

$$
|\mathcal E_{max}|=\sqrt{\frac{2qN(\psi_0+V_R)}{\epsilon}} .
$$

### Step 2 — Breakdown condition with curvature

At breakdown the practical peak field $1.5|\mathcal E_{max}|$ reaches $\mathcal E_{crit}$, and the applied reverse-bias magnitude is $V_R=BV$.

$$
1.5\sqrt{\frac{2qN(\psi_0+BV)}{\epsilon}}=\mathcal E_{crit}
\quad\Rightarrow\quad
N=\frac{\epsilon\left(\mathcal E_{crit}/1.5\right)^2}{2q(\psi_0+BV)}.
$$

At high reverse bias, $BV\gg\psi_0$, so use $BV$ for $\psi_0+BV$ in the denominator.

### Step 3 — Required doping

With $\mathcal E_{crit}/1.5=2\times10^5$ V/cm and $BV=150$ V:

$$
N\approx\frac{(1.04\times10^{-12}\ \mathrm{F/cm})(2\times10^5\ \mathrm{V/cm})^2}{2(1.6\times10^{-19}\ \mathrm C)(150\ \mathrm V)}=\frac{4.16\times10^{-2}\ \mathrm{C\cdot V/cm^3}}{4.8\times10^{-17}\ \mathrm{C\cdot V}}=8.67\times10^{14}\ \mathrm{cm^{-3}}.
$$

Substitution gives a planar peak field of about $2\times10^5$ V/cm, which reaches the critical field of $3\times10^5$ V/cm after multiplication by 1.5. At the same doping, the planar junction would break down at about $1.5^2(150\ \mathrm V)=337.5\ \mathrm V$ in the high-reverse-bias approximation.

The light-side concentration $N\approx8.67\times10^{14}\ \mathrm{cm^{-3}}$ gives breakdown at about 150 V. For a breakdown voltage of at least 150 V, this is the upper concentration limit in the model.
