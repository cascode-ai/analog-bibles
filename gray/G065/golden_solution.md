# Reference answer — G065

## Reference answer

The dc output voltage is $V_O\approx 1.325\ \mathrm V$, and the small-signal gain is $v_o/v_i\approx +0.835\ \mathrm{V/V}$.

### DC output voltage

The gate is at $3\ \mathrm V$, the drain is at $5\ \mathrm V$, and the body is grounded. The source feeds the $200\ \mu\mathrm A$ current sink and $R=10\ \mathrm{k\Omega}$ in parallel. With $V_{SB}=V_O$ and $\beta=\mu_n C_{ox}(W/L)=900\ \mu\mathrm{A/V^2}$, source-node KCL and the saturation square law give

$$
200\ \mu\mathrm A+\frac{V_O}{R}
=\frac{\beta}{2}\bigl[3\ \mathrm V-V_O-V_t(V_O)\bigr]^2,
\qquad
V_t(V_O)=V_{t0}+\gamma\bigl(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\bigr).
$$

On the positive-overdrive branch, $V_O\approx 1.32459\ \mathrm V$ and $V_t\approx 0.816\ \mathrm V$. Thus $I_D\approx (200+132.46)\ \mu\mathrm A=332.46\ \mu\mathrm A$, and $V_{DS}=5\ \mathrm V-V_O\approx 3.675\ \mathrm V$ exceeds $V_{GS}-V_t\approx 0.860\ \mathrm V$, confirming saturation.

### Small-signal gain

At this bias,

$$
g_m=\sqrt{2\beta I_D}\approx 0.7736\ \mathrm{mS},
\qquad
g_{mb}=g_m\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}\approx 0.05284\ \mathrm{mS}.
$$

The ideal current sink is open for small signals, and $\lambda=0$ gives zero drain output conductance. Source-node KCL with $v_{gs}=v_i-v_o$ and $v_{bs}=-v_o$ gives

$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R},
\qquad
\frac{v_o}{v_i}
=\frac{g_m}{g_m+g_{mb}+1/R}
\approx \frac{0.7736}{0.7736+0.05284+0.1000}=0.835.
$$

## Grading notes

- +2 for $V_O$ from $1.29$ to $1.35\ \mathrm V$ and gain from $0.82$ to $0.85$, with body effect and $R$ included.
- +1 if one result is correct and the other has a small slip, or if the dc bias is computed using only $I_D=200\ \mu\mathrm A$ ($V_O$ about $1.50\ \mathrm V$) and the correct gain formula is evaluated at that bias.
- 0 if the gain formula is otherwise correct but omits body effect ($g_m/(g_m+1/R)\approx 0.886$ at the correct bias), or if only one result is correct and the other falls outside the +1 allowance.
- −2 if a gain greater than 1 or negative, a series connection for $R$ at the source, or an output above $1.63\ \mathrm V$ is asserted as correct. The $1.63\ \mathrm V$ benchmark is $3\ \mathrm V-V_{t0}-\sqrt{2(200\ \mu\mathrm A)/\beta}$, obtained with the parallel resistor disconnected and body effect omitted.
