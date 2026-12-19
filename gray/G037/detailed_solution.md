# Detailed solution - G037

### 1. Vertical geometry and epi doping

In Fig. 2.36(a), the $p$ emitter injects holes downward into the $n$ epi base and the $p$ substrate collects them. Use the emitter bottom area for this vertical-flow estimate. From the plan view, approximate the outer emitter outline by a $90\ \mu\mathrm m$ by $75\ \mu\mathrm m$ rectangle and subtract the central $n^+$ base-contact region, about $30\ \mu\mathrm m$ by $55\ \mu\mathrm m$. This gives $A\approx5100\ \mu\mathrm m^2=5.1\times10^{-5}\ \mathrm{cm^2}$. With depletion widths neglected and the $p$ diffusion depth $x_j=3\ \mu\mathrm m$, the neutral base width is $W_B=t_{\mathrm{epi}}-x_j$.

Electrons dominate conduction in the uniformly doped epi. With $q=1.6\times10^{-19}\ \mathrm C$ and the specified mobility,

$$
N_D=\frac1{q\mu_n\rho}
=\frac1{(1.6\times10^{-19}\ \mathrm C)(800\ \mathrm{cm^2/(V\,s)})(2\ \Omega\,\mathrm{cm})}
=3.91\times10^{15}\ \mathrm{cm^{-3}}.
$$

### 2. Base width from the measured forward voltage

Write $V_{BE}$ for the magnitude of the forward voltage, $V_E-V_B$ for this $pnp$. Use room-temperature estimates $V_T=kT/q\approx26\ \mathrm{mV}$ and $n_i\approx1.5\times10^{10}\ \mathrm{cm^{-3}}$. In forward-active operation with low injection and negligible base recombination, the excess hole concentration is approximately $(n_i^2/N_D)e^{V_{BE}/V_T}$ at the emitter edge and zero at the collector edge. The linear concentration profile gives $I_C\approx qAD_p(n_i^2/N_D)e^{V_{BE}/V_T}/W_B$. Even at 560 mV, the emitter-edge concentration is about $1.3\times10^{14}\ \mathrm{cm^{-3}}$, about 3% of $N_D$.

Define $Q_B=N_DW_B$, the number of base donors per unit area. Solving the current relation for $Q_B$ gives

$$
Q_B=\frac{qAD_pn_i^2}{I_C}e^{V_{BE}/V_T},\qquad
\frac{qAD_pn_i^2}{I_C}
=\frac{(1.6\times10^{-19}\ \mathrm C)(5.1\times10^{-5}\ \mathrm{cm^2})(10\ \mathrm{cm^2/s})(2.25\times10^{20}\ \mathrm{cm^{-6}})}{10\ \mu\mathrm A}
=1836\ \mathrm{cm^{-2}}.
$$

At 525 mV this gives $Q_B\approx1.08\times10^{12}\ \mathrm{cm^{-2}}$. Thus $W_B=Q_B/N_D\approx2.76\times10^{-4}\ \mathrm{cm}=2.76\ \mu\mathrm m$, and $t_{\mathrm{epi}}=W_B+x_j\approx5.8\ \mu\mathrm m$.

### 3. Pinch-resistor sheet resistance

The $p$ cap removes the top 3 μm of the conducting $n$ epi. With depletion widths neglected, the thickness that conducts is $W_B$. A slab of length $L$ and width $W$ has resistance $\rho L/(WW_B)$, so its sheet resistance is $R_\square=\rho/W_B$. At 525 mV, $(2\ \Omega\,\mathrm{cm})/(2.76\times10^{-4}\ \mathrm{cm})\approx7.2\ \mathrm{k\Omega}/\square$.

| $V_{BE}$ magnitude (mV) | $Q_B$ (cm⁻²) | $W_B$ (μm) | $t_{\mathrm{epi}}$ (μm) | $R_\square$ (kΩ/□) |
|---|---|---|---|---|
| 525 | $1.08\times10^{12}$ | 2.8 | 5.8 | 7.2 |
| 560 | $4.15\times10^{12}$ | 10.6 | 13.6 | 1.9 |

At fixed $I_C$, a larger forward voltage implies a larger $Q_B$ and thicker epi. The thicker conducting slice gives a lower sheet resistance.
