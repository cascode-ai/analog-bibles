# Golden Solution - G063

## Reference answer

### DC output voltage

In Fig. 1 the gate is biased at $V_G=3\,\mathrm V$, the drain is at $V_{DD}=5\,\mathrm V$, and the grounded body gives $V_{SB}=V_O$. With $R\to\infty$, the $200\,\mu\mathrm A$ sink sets $I_D=200\,\mu\mathrm A$. The saturation square law gives the overdrive

$$
V_{\mathrm{OV}}\equiv V_{GS}-V_t
=\sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}}
=\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=0.6667\,\mathrm V.
$$

Solve the bias equation

$$
V_O=V_G-V_{\mathrm{OV}}-V_t(V_O),\qquad
V_t(V_O)=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\right).
$$

Using the given body-effect parameters yields $V_O\approx 1.505\,\mathrm V$ and $V_t\approx0.828\,\mathrm V$. The saturation check is $V_{DS}=V_{DD}-V_O\approx3.495\,\mathrm V>V_{\mathrm{OV}}$.

### Small-signal gain

At the bias point,

$$
g_m=\mu_nC_{ox}(W/L)V_{\mathrm{OV}}=0.600\,\mathrm{mA/V},\qquad
\frac{g_{mb}}{g_m}
=\frac{\gamma}{2\sqrt{2\phi_f+V_O}}
=\frac{0.19\,\mathrm{V}^{1/2}}{2\sqrt{2.1154\,\mathrm V}}
\approx0.0653.
$$

With the ideal current sink, $R\to\infty$, and $\lambda=0$, the small-signal source-node equation is $g_m(v_i-v_o)-g_{mb}v_o=0$. Thus

$$
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}}
=\frac{1}{1+g_{mb}/g_m}\approx0.939.
$$

## Grading notes

- +2 points for $V_O$ in the range $1.47$–$1.53\,\mathrm V$ and a gain in the range $0.93$–$0.95$, obtained from $1/(1+\chi)$ with $\chi=g_{mb}/g_m$ evaluated at the operating point.
- +1 point for a correct method with a small error in one value, or for evaluating $\chi$ at a slightly different $V_{SB}$.
- 0 points for a correct $V_O$ with a gain of 1 from omitting body effect in the small-signal calculation, or a correct gain with body effect omitted in the DC calculation.
- −2 points for asserting that body effect lowers the threshold or that the gain exceeds 1, using $g_m/(g_m+g_{mb})$ with an incorrect $g_{mb}$ formula that gives an error greater than 10%, or calculating $V_O$ with $V_{SB}=0$ while claiming to include body effect.
