# Golden Solution - G070

## Reference answer

### DC bias

Each NPN emitter connects through its own $R_E$ to the common tail node $V_X$. The ideal current sink and $R_{\text{TAIL}}$ both connect that node to $-V_{EE}$. With the bases at 0 V, the forward-active model gives

$$
\begin{aligned}
V_{BE}&\simeq V_T\ln(I_C/I_S), & I_C&=\frac{\beta_F}{\beta_F+1}I_E,\\
V_X&=-V_{BE}-I_ER_E, & 2I_E&=I_{\text{TAIL}}+\frac{V_X+V_{EE}}{R_{\text{TAIL}}}.
\end{aligned}
$$

At $V_X\simeq-0.598\,\mathrm{V}$, the tail resistor carries $0.440\,\mu\mathrm{A}$ toward $-V_{EE}$. Thus $I_E\simeq10.220\,\mu\mathrm{A}$ and $I_C\simeq10.169\,\mu\mathrm{A}$ per transistor. The collector voltage $V_{CC}-I_CR_C\simeq3.98\,\mathrm{V}$ is above the base voltage, consistent with forward-active operation.

### Differential and common modes

With $r_b$, $r_o$, and $r_\mu$ omitted as specified, $g_m=I_C/V_T\simeq0.3911\,\mathrm{mS}$ and $r_\pi=\beta_0/g_m\simeq511.3\,\mathrm{k\Omega}$. For a half circuit with emitter resistance $R_{E,\mathrm{tot}}$ to ac ground, $i_e=(g_m+1/r_\pi)v_{be}$ and $v_o=-g_mR_Cv_{be}$. Hence

$$
\frac{v_o}{v_i}=-\frac{g_mR_C}{1+g_mR_{E,\mathrm{tot}}(1+1/\beta_0)},\qquad
\frac{v_i}{i_b}=r_\pi+(\beta_0+1)R_{E,\mathrm{tot}}.
$$

In differential mode the tail node is at ac ground, so $R_{E,\mathrm{tot}}=R_E$. The two outputs are opposite, and $v_{i1}=v_{id}/2$. In the resistance definition take $i_b$ at the first base.

$$
A_{dm}\simeq-\frac{39.11}{2.572}=-15.2\,\mathrm{V/V},\qquad
R_{id}=2[r_\pi+(\beta_0+1)R_E]\simeq2.63\,\mathrm{M\Omega}.
$$

In common mode the current through $R_{\text{TAIL}}$ is twice one emitter's signal current. Each half therefore sees $R_{E,\mathrm{tot}}=R_E+2R_{\text{TAIL}}=20.004\,\mathrm{M\Omega}$. The two outputs are equal, and each base sees $v_{ic}$.

$$
\begin{aligned}
A_{cm}&\simeq-\frac{39.11}{7.864\times10^3}=-4.97\times10^{-3}\,\mathrm{V/V},\\
R_{ic}&=r_\pi+(\beta_0+1)(R_E+2R_{\text{TAIL}})\simeq4.02\,\mathrm{G\Omega}.
\end{aligned}
$$

### CMRR

$$
\mathrm{CMRR}=\left|\frac{A_{dm}}{A_{cm}}\right|
\simeq\frac{7.864\times10^3}{2.572}
\simeq3.06\times10^3,\qquad
20\log_{10}(\mathrm{CMRR})\simeq69.7\,\mathrm{dB}.
$$

## Grading notes

The five requested results carry equal weight. Using $I_C\simeq10\,\mu\mathrm{A}$ for the small-signal calculation changes the results by less than 2% and is acceptable. Gain signs may be omitted if the answers are clearly identified as magnitudes.

- +2 for all five results within ±5%. Check $A_{dm}\simeq-15.2\,\mathrm{V/V}$ (about −15.9 to −14.5), $A_{cm}\simeq-0.0050\,\mathrm{V/V}$, $R_{id}\simeq2.6\,\mathrm{M\Omega}$, $R_{ic}\simeq4.0\,\mathrm{G\Omega}$, and $\mathrm{CMRR}\simeq3000$ (about 2900–3200, or 69–70 dB).
- +1 for a slip affecting one result, or for using the undegenerated CMRR formula $1+2g_mR_{\text{TAIL}}\simeq7900$ with both gains correct.
- 0 for about half the results correct.
- −2 if the answer asserts that $A_{dm}\simeq-39\,\mathrm{V/V}$ by ignoring $R_E$, gives $R_{id}=2r_\pi$ by omitting $R_E$, places $R_E$ in the common tail so it affects only common mode, or gives an $R_{ic}$ wrong by orders of magnitude.
