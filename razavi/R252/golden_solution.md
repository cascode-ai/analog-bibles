# Golden solution - R252

## Reference answer

Raising the source of $M_1$ weakens it, so both $V_X$ and $V_Y$ rise until $M_1$ cuts off. The diode-connected $M_2$ limits the change of X when its incremental conductance is large. The flat voltages $V_{Xf},V_{Yf}$ are set by the diode and the divider:
$$f(V_{Xf})=I_{REF}+\frac{V_{DD}-V_{Xf}}{R_1+R_2},\qquad
V_{Yf}=V_{Xf}+\frac{R_2}{R_1+R_2}(V_{DD}-V_{Xf}).$$
Here $f$ is the grounded-source diode current of $M_2$. Cutoff is reached when $V_1+V_{TH1}(V_1)=V_{Xf}$ with $V_{SB1}=V_1$. If this boundary lies beyond the sweep, the rising branch continues through the sweep.

![Example node voltages with the output-device source swept](/q/R252/solution-voltages.svg)

## Grading notes

- +2: Gives rising $V_Y$ and rising $V_X$ before cutoff, the cutoff condition, and constant voltages afterward with $V_Y$ at the $R_1$–$R_2$ divider between $V_{DD}$ and $V_X$.
- +1: Correct cutoff and plateau with $V_X$ taken exactly constant or the flat $V_Y$ unspecified. Also give +1 when the only error is in the body-effect formula, which changes the cutoff voltage and leaves the plateau levels intact.
- 0: Gives rising $V_Y$ but misses an applicable cutoff.
- -2 (asserted as fact): Gives falling $V_Y$, makes $V_X$ track $V_1$, or puts the flat $V_Y$ at $V_{DD}$ or $V_X$ in disregard of the divider.
