# Golden Solution - R204

## Reference answer

$$
G_{\rm net}=\frac1{r_{O1}}+\frac1{r_{O3}}-g_{m3},\qquad
A_v=-\frac{g_{m1}}{G_{\rm net}}.
$$

- The opposite output drives the gate of $M_3$ with $-v_X$, giving the per-side differential conductance $-g_{m3}$ in parallel with $1/r_{O1}$ and $1/r_{O3}$.
- $G_{\rm net}>0$ gives a locally stable differential mode. At $G_{\rm net}=0$ the linear DC equations are singular. For $G_{\rm net}<0$ the symmetric bias is unstable and the formal positive ratio describes an unstable equilibrium.

## Grading notes

- +2: Correct individual-device expression or an equivalent form (magnitude accepted), with the negative-resistance interpretation. Mentioning instability is a plus. A labeled equal-parameter special case may accompany it.
- +1: Correct result without interpretation, correct sign of the $g_{m3}$ term with one $r_O$ missing, or an equal-parameter-only result such as $g_mr_O/(g_mr_O-2)$ accompanied by the negative-resistance interpretation.
- 0: Correctly identifies positive feedback but makes an algebra error, or gives only the equal-parameter result without interpretation.
- -2 if asserted as fact: Models the cross-coupled pair as diodes or as fixed-gate current sources, giving $-g_{m1}(r_{O1}\parallel r_{O3}\parallel 1/g_{m3})$ or $-g_{m1}(r_{O1}\parallel r_{O3})$, respectively.
