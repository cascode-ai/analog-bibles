# Golden Solution - R247

## Reference answer

Both nodes follow the supply for $0\le V_{DD}\le V_{TH0}=0.7\ \mathrm V$. In conduction, $V_X$ follows the resistor-loaded diode curve and $V_Y$ rises faster, with $V_X<V_Y<V_{DD}$. The source-to-bulk voltage and body-effect threshold of $M_1$ are $V_{SB1}$ and $V_{TH1}$.

$$
V_{SB1}=R_2I_1,\qquad
V_{TH1}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{TH0}+\frac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH0})}-1}{\beta R_1},
\qquad V_{DD}>V_{TH0}=0.7\ \mathrm V .
$$
$$
V_X=V_{SB1}+V_{TH1}+\sqrt{2I_1/\beta},\qquad V_Y=V_{DD}-R_1I_1.
$$

![Supply sweep of the two node voltages](/q/R247/solution-voltage-sweep.svg)

## Grading notes

- +2: Both nodes follow the supply to 0.7 V. Above it, $V_X$ follows the resistor-loaded diode and rises slowly. $V_Y>V_X$ and keeps rising, approximately linearly in the illustrated case, because degeneration and body effect reduce the $M_1$ current. $M_1$ is saturated.
- +1: Correct ordering $V_Y>V_X$ but the slope of $V_Y$ is wrong, for example drawn flat.
- 0: $V_X$ correct, with $V_Y=V_X$.
- -2 (asserted as fact): $V_Y<V_X$, $M_1$ in triode, or $V_Y$ falling with increasing supply.
