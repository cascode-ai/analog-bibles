# Golden solution - G078

## Reference answer

Use the stated small-signal model with equal $g_m=1\ \mathrm{mA/V}$, infinite transistor output resistances, and no body effect. The supply is at AC ground, so $v_{o1}=-R_1i_{d1}$ and $v_{o2}=-R_2i_{d2}$. The average load is $\bar R=(R_1+R_2)/2=10\ \mathrm{k\Omega}$, and the load difference is $\Delta R=R_1-R_2=0.2\ \mathrm{k\Omega}$. All gains are in V/V.

### Differential input

The opposite gate voltages $\pm v_{id}/2$ make the tail node a virtual AC ground. The half-circuit currents are $i_{d1}=-i_{d2}=g_mv_{id}/2$. Taking the difference and average of the drain voltages gives

$$
\begin{aligned}
A_{dm}&=\frac{v_{o1}-v_{o2}}{v_{id}}=-g_m\bar R=-10,\\
A_{dm-cm}&=\frac{(v_{o1}+v_{o2})/2}{v_{id}}=-\frac{g_m\Delta R}{4}=-0.05.
\end{aligned}
$$

### Common-mode input

The two equal currents add in $r_{\text{tail}}$, so the source resistance in each half-circuit is $2r_{\text{tail}}$. The drain currents are $i_{d1}=i_{d2}=g_mv_{ic}/(1+2g_mr_{\text{tail}})$, with $1+2g_mr_{\text{tail}}=1+2(1\ \mathrm{mA/V})(1\ \mathrm{M\Omega})=2001$.

$$
\begin{aligned}
A_{cm}&=\frac{(v_{o1}+v_{o2})/2}{v_{ic}}=-\frac{g_m\bar R}{1+2g_mr_{\text{tail}}}=-\frac{10}{2001}\approx-5.0\times10^{-3},\\
A_{cm-dm}&=\frac{v_{o1}-v_{o2}}{v_{ic}}=-\frac{g_m\Delta R}{1+2g_mr_{\text{tail}}}=-\frac{0.2}{2001}\approx-1.0\times10^{-4}.
\end{aligned}
$$

## Grading notes

The four gains carry equal weight.

- +2 points for all four magnitudes within ±3% of $10$, $0.0050$, $1.0\times10^{-4}$, and $0.05$, respectively in the order $A_{dm}$, $A_{cm}$, $A_{cm-dm}$, $A_{dm-cm}$, with all signs negative as required by the stated definitions.
- +1 point for correct magnitudes with a sign error in one cross gain, or for one slip.
- 0 points when $A_{dm}$ and $A_{cm}$ are correct and the cross gains are wrong or missing.
- −2 points for asserting any of these results as fact. Either cross gain is zero, $A_{dm-cm}$ includes the factor $1/(1+2g_mr_{\text{tail}})$ (giving a magnitude of about $2.5\times10^{-5}$), $A_{dm}=-g_m\bar R/2$, or $A_{cm}$ omits the $2r_{\text{tail}}$ source degeneration.
