# Golden Solution - A155

## Reference answer

$v_s = \dfrac{g_{ds1}g_{m1}g_{m3}}{(g_{ds1} + g_{ds3})\left[2(g_{m1} + g_{ds1})(g_{m3} + g_{ds3}) + g_{ds5}(g_{m3} + g_{ds1} + g_{ds3})\right]}\,v_{id} \approx \dfrac{g_{ds2}}{2(g_{ds2} + g_{ds4})}\,v_{id}$

This is in phase with $v_{id}$ (equivalently $\dfrac{g_{ds1}}{2(g_{ds1} + g_{ds3})}\,v_{id} = \dfrac{r_{ds4}}{2(r_{ds2} + r_{ds4})}\,v_{id}$ for matched pairs). For illustrative CMOS values $\lambda_N = 0.04\ \mathrm{V^{-1}}$ and $\lambda_P = 0.05\ \mathrm{V^{-1}}$ at equal branch currents, $v_s \approx 0.22\,v_{id}$, not small.

- Node equations: KCL at D1 (diode M3, conductance $g_{m3} + g_{ds3}$), at D2 = D4 (M4 delivers $i_3 = -g_{m4}v_{d1}$ and loads the node with $g_{ds4}$), and at S1 = S2 ($i_{d1} + i_{d2} = g_{ds5}v_s$), with $i_{d1} = g_{m1}(v_{id}/2 - v_s) + g_{ds1}(v_{d1} - v_s)$ and $i_{d2} = g_{m2}(-v_{id}/2 - v_s) + g_{ds2}(v_{out} - v_s)$.
- Leading order ($g_{ds} \ll g_m$): from D1, $-g_{m3}v_{d1} \approx g_{m1}(v_{id}/2 - v_s)$, so $v_{d1}$ is only of order $(g_{m1}/g_{m3})v_{id}$. Substituting $-g_{m4}v_{d1} = -g_{m3}v_{d1}$ into D2 = D4 cancels $-g_{m1}v_s$ on both sides and yields the full output swing $v_{out} \approx g_{m1}v_{id}/(g_{ds2} + g_{ds4})$ even with $v_s \neq 0$. Summing $i_{d1} + i_{d2} = g_{ds5}v_s$ at S1 = S2 cancels $\pm g_{m1}v_{id}/2$ and leaves $-2g_{m1}v_s + g_{ds2}v_{out} \approx 0$, so $v_s \approx g_{ds2}v_{out}/(2g_{m1}) = g_{ds2}v_{id}/[2(g_{ds2} + g_{ds4})]$ (and back-substituting into D1 gives $v_{d1} \approx -\dfrac{g_{ds4}}{g_{ds2} + g_{ds4}}\dfrac{g_{m1}}{2g_{m3}}\,v_{id}$).
- Reason: the drain loads of M1 and M2 are asymmetric. M1's drain sits on the low-impedance diode M3 and moves only on the order of $v_{id}$ (tiny compared with $v_{out}$), whereas M2's drain is the high-impedance output and swings by the full output voltage $v_{out}$. Through $r_{ds2}$ this large swing injects a current $g_{ds2}v_{out}$ into the common source node that has no counterpart on the M1 side. The half circuits are not symmetric, so the source node is not an ac ground. With equal drain loads, or with $r_{ds1} = r_{ds2} \to \infty$, $v_s \to 0$.

## Grading notes

+2: a correct nonzero expression (exact, or the leading-order form $g_{ds2}v_{id}/[2(g_{ds2}+g_{ds4})]$ or an equivalent matched form such as $g_{ds1}v_{id}/[2(g_{ds1}+g_{ds3})]$ or $r_{ds4}v_{id}/[2(r_{ds2}+r_{ds4})]$) and the reason (unequal drain loads: the large output swing coupled through $r_{ds2}$ while M1's drain is held to a small swing by diode-connected M3). +1: the right reason with a slip in the expression (e.g. missing factor $1/2$ or sign error), or a correct expression with a vague reason. 0: the set-up right but not solved, with the right reason; or the expression right and no reason. −2 (asserted as fact): $v_s = 0$, a value of order $v_{id}/2$ explained as a common-mode leak (input polarity misread), or the reason given as device mismatch although matching is assumed.
