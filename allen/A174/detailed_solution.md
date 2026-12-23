# Detailed solution - A174

With the small-signal input set to zero ($v_{\text{in}} = 0$), the output resistance of each circuit is the parallel combination of the resistance looking up from $v_{\text{out}}$ toward $V_{DD}$ ($R_{up}$) and the resistance looking down toward ground ($R_{dn}$):

$$
R_{out} = R_{up} \parallel R_{dn}.
$$

We first normalize all small-signal device parameters to a single reference and establish the cascode branch resistance formula, then evaluate $R_{up}$, $R_{dn}$, and $R_{out}$ for all six circuits and compare them.

### Step 1 — Normalized device parameters and cascode resistance

Under the square-law model in saturation with equal $W/L$, $K'_N = 2K'_P$, and $\lambda_P = 2\lambda_N$, the small-signal parameters $g_m = \sqrt{2K'(W/L)I_D}$ and $r_{ds} = 1/(\lambda I_D)$ satisfy, in terms of the current-$I$ reference values $g_{mP}$ and $r_{dsN} = 1/(\lambda_N I)$:

$$
g_{mN} = \sqrt{2}\,g_{mP}, \qquad r_{dsP} = \frac{r_{dsN}}{2}.
$$

For a device biased at $2I$ (the input transistors of Circuits 5 and 6), $g_m$ scales by $\sqrt{2}$ while $r_{ds}$ halves:

$$
r_{dsN}(2I) = \frac{r_{dsN}}{2}, \qquad r_{dsP}(2I) = \frac{r_{dsP}}{2} = \frac{r_{dsN}}{4}.
$$

Next, consider a cascode transistor (either n-channel or p-channel) with parameters $(g_{m,\text{cas}}, r_{ds,\text{cas}})$, its gate at ac ground ($v_g = 0$), and a small-signal resistance $R_S$ from its source to ac ground. Neglecting the body effect and injecting a test current $i_t$ into the drain gives $v_s = i_t R_S$ and KCL at the drain gives

$$
i_t = -g_{m,\text{cas}} v_s + \frac{v_d - v_s}{r_{ds,\text{cas}}}
\implies
R_{\text{cas}} = \frac{v_d}{i_t} = r_{ds,\text{cas}} + (1 + g_{m,\text{cas}}r_{ds,\text{cas}})R_S \approx g_{m,\text{cas}}r_{ds,\text{cas}}R_S,
$$

where the approximation uses $g_mr_{ds} \gg 1$. Whenever $R_S$ is of order $r_{ds}$, a cascoded branch has resistance of order $g_mr_{ds}^2$, larger than any single $r_{ds}$ by a factor of order $g_mr_{ds} \gg 1$.

### Step 2 — Upward, downward, and total output resistance of each circuit

Reading the six topologies from [Fig. 1] with $v_{\text{in}} = 0$ (all gates at ac ground):

- **Circuit 1:** Simple p-channel current-source load above ($R_{up,1} = r_{dsP} = 0.5\,r_{dsN}$); n-channel input + n-channel cascode below ($R_{S,1} = r_{dsN}$, so $R_{dn,1} = 2r_{dsN} + g_{mN}r_{dsN}^2 \approx g_{mN}r_{dsN}^2 = \sqrt{2}\,g_{mP}r_{dsN}^2 \approx 1.414\,g_{mP}r_{dsN}^2$). Since $R_{dn,1} \gg R_{up,1}$, $R_{out,1} \approx r_{dsP} = 0.5\,r_{dsN}$.
- **Circuit 2:** p-channel input + p-channel cascode above ($R_{S,2} = r_{dsP}$, so $R_{up,2} = 2r_{dsP} + g_{mP}r_{dsP}^2 \approx g_{mP}r_{dsP}^2 = 0.25\,g_{mP}r_{dsN}^2$); simple n-channel current-sink load below ($R_{dn,2} = r_{dsN}$). Since $R_{up,2} / R_{dn,2} \approx 0.25\,g_{mP}r_{dsN} = 0.5\,g_{mP}r_{dsP} \gg 1$, $R_{out,2} \approx r_{dsN}$.
- **Circuit 3:** p-channel cascode load above ($R_{up,3} = 2r_{dsP} + g_{mP}r_{dsP}^2 \approx 0.25\,g_{mP}r_{dsN}^2$); n-channel input + n-channel cascode below ($R_{dn,3} = 2r_{dsN} + g_{mN}r_{dsN}^2 \approx \sqrt{2}\,g_{mP}r_{dsN}^2$). Both sides are cascoded:

$$
R_{out,3} = R_{up,3} \parallel R_{dn,3}
\approx (g_{mP}r_{dsP}^2) \parallel (g_{mN}r_{dsN}^2)
= \frac{\tfrac{1}{4}\sqrt{2}}{\tfrac{1}{4} + \sqrt{2}}\,g_{mP}r_{dsN}^2
= \frac{8 - \sqrt{2}}{31}\,g_{mP}r_{dsN}^2
\approx 0.212\,g_{mP}r_{dsN}^2.
$$

- **Circuit 4:** p-channel input + p-channel cascode above ($R_{up,4} = 2r_{dsP} + g_{mP}r_{dsP}^2 \approx 0.25\,g_{mP}r_{dsN}^2$); n-channel cascode load below ($R_{dn,4} = 2r_{dsN} + g_{mN}r_{dsN}^2 \approx \sqrt{2}\,g_{mP}r_{dsN}^2$). With $v_{\text{in}} = 0$, both branches are identical to Circuit 3, so $R_{out,4} = R_{out,3} \approx 0.212\,g_{mP}r_{dsN}^2$.
- **Circuit 5:** Simple p-channel current-source load above ($R_{up,5} = r_{dsP} = 0.5\,r_{dsN}$). Below, an auxiliary p-channel current source ($I$) injects current into the n-cascode source, so the n-channel input transistor carries $2I$. The resistance at the n-cascode source is

$$
R_{S,5} = r_{dsN}(2I) \parallel r_{dsP} = \frac{r_{dsN}}{2} \parallel \frac{r_{dsN}}{2} = \frac{r_{dsN}}{4},
$$

giving $R_{dn,5} = r_{dsN} + (1 + g_{mN}r_{dsN})\frac{r_{dsN}}{4} \approx \frac{1}{4}g_{mN}r_{dsN}^2 = \frac{\sqrt{2}}{4}\,g_{mP}r_{dsN}^2 \approx 0.354\,g_{mP}r_{dsN}^2$. Because $R_{dn,5} / R_{up,5} \approx \frac{1}{2}g_{mN}r_{dsN} \gg 1$, the simple load still dominates: $R_{out,5} \approx r_{dsP} = 0.5\,r_{dsN}$.
- **Circuit 6:** Simple n-channel current-sink load below ($R_{dn,6} = r_{dsN}$). Above, an auxiliary n-channel sink ($I$) draws current from the p-cascode source, so the p-channel input transistor carries $2I$. The resistance at the p-cascode source is

$$
R_{S,6} = r_{dsP}(2I) \parallel r_{dsN} = \frac{r_{dsN}}{4} \parallel r_{dsN} = \frac{r_{dsN}}{5},
$$

giving $R_{up,6} = r_{dsP} + (1 + g_{mP}r_{dsP})\frac{r_{dsN}}{5} \approx g_{mP}r_{dsP}\frac{r_{dsN}}{5} = \frac{1}{10}\,g_{mP}r_{dsN}^2 = 0.100\,g_{mP}r_{dsN}^2$. Because $R_{up,6} / R_{dn,6} \approx \frac{1}{5}g_{mP}r_{dsP} \gg 1$ under $g_mr_{ds} \gg 1$, the simple load dominates: $R_{out,6} \approx r_{dsN}$.

Summarizing the leading-order expressions for all six circuits:

| Circuit | $R_{up}$ | $R_{dn}$ | $R_{out} = R_{up} \parallel R_{dn}$ |
|---|---|---|---|
| 1 | $0.5\,r_{dsN}$ | $\sqrt{2}\,g_{mP}r_{dsN}^2$ | $0.5\,r_{dsN}$ |
| 2 | $0.25\,g_{mP}r_{dsN}^2$ | $r_{dsN}$ | $r_{dsN}$ |
| 3 | $0.25\,g_{mP}r_{dsN}^2$ | $\sqrt{2}\,g_{mP}r_{dsN}^2$ | $0.212\,g_{mP}r_{dsN}^2$ |
| 4 | $0.25\,g_{mP}r_{dsN}^2$ | $\sqrt{2}\,g_{mP}r_{dsN}^2$ | $0.212\,g_{mP}r_{dsN}^2$ |
| 5 | $0.5\,r_{dsN}$ | $0.354\,g_{mP}r_{dsN}^2$ | $0.5\,r_{dsN}$ |
| 6 | $0.100\,g_{mP}r_{dsN}^2$ | $r_{dsN}$ | $r_{dsN}$ |

### Step 3 — Comparison and conclusion

Circuits 1, 2, 5, and 6 each have a simple (uncascoded) current source or sink on one side of $v_{\text{out}}$, which shunts the output node and limits $R_{out}$ to a single $r_{ds}$ ($0.5\,r_{dsN}$ or $r_{dsN}$). Only Circuits 3 and 4 are cascoded on both sides:

$$
R_{out,3} = R_{out,4} = \big(2r_{dsP} + g_{mP}r_{dsP}^2\big) \parallel \big(2r_{dsN} + g_{mN}r_{dsN}^2\big) \approx (g_{mP}r_{dsP}^2) \parallel (g_{mN}r_{dsN}^2) \approx 0.212\,g_{mP}r_{dsN}^2.
$$

Because $g_{mP}r_{dsN} = 2/(\lambda_N V_{ov,P}) \gg 1$, this exceeds the output resistance of Circuits 1, 2, 5, and 6 by a factor of order $g_mr_{ds} \gg 1$. Moreover, $R_{out,3}$ and $R_{out,4}$ are strictly identical even without invoking $g_mr_{ds} \gg 1$: when $v_{\text{in}} = 0$, the input gate is grounded just like a bias gate, so each circuit consists of the same p-channel cascode branch above and the same n-channel cascode branch below at current $I$ (swapping which side carries the input signal changes the voltage gain by $\sqrt{2}$, not the output resistance). **Circuits 3 and 4 have the highest output resistance, and it is equal for both.**
