# Golden Solution - G062

## Reference answer

### DC output voltage

With $R\to\infty$, the resistor branch is open and the $200\,\mu\mathrm A$ current sink sets $I_D=200\,\mu\mathrm A$. The gate is biased at $V_G=3\,\mathrm V$. With body effect ignored, the saturation square law gives

$$
V_{GS}=V_{t0}+\sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}}
=0.700\,\mathrm V+\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=1.367\,\mathrm V.
$$

The output is at the source, so $V_O=V_G-V_{GS}\approx1.63\,\mathrm V$. With the drain at $5\,\mathrm V$, $V_{DS}=5\,\mathrm V-V_O\approx3.37\,\mathrm V>V_{GS}-V_{t0}\approx0.667\,\mathrm V$, confirming saturation.

### Small-signal gain

Let $R_{\mathrm{eff}}$ be the parallel combination of $R$, the current sink's output resistance and the transistor's output resistance $r_o$. With body effect ignored, source-node KCL gives

$$
g_m(v_i-v_o)=\frac{v_o}{R_{\mathrm{eff}}}
\quad\Rightarrow\quad
\frac{v_o}{v_i}=\frac{g_mR_{\mathrm{eff}}}{1+g_mR_{\mathrm{eff}}}.
$$

For $R\to\infty$, an ideal current sink and $\lambda=0$, $R_{\mathrm{eff}}\to\infty$ and $v_o/v_i=+1$.

## Grading notes

- +2 for $V_O$ in the range $1.60$–$1.66\,\mathrm V$ and a gain of 1, with the gain justified by the infinite small-signal load resistance at the source, negligible body effect as specified, and $\lambda=0$.
- +1 for the correct gain with a small error in $V_O$.
- 0 if only one result is correct and the +1 criterion does not apply.
- −2 if an incorrect result is asserted as fact, such as a gain below 1 based on an assumed finite load or body effect, $V_O$ from an incorrect formula such as $V_O=3\,\mathrm V-V_t$ (omitting the overdrive), or a gain of $-g_mR$.
