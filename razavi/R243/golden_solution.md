# Golden Solution - R243

## Reference answer

The two curves coincide. Let $\beta=\mu_n C_{ox}(W/L)$ for the identical grounded-source/bulk NMOS devices, and use the first-order square-law model neglecting channel-length modulation ($\lambda=0$). Both devices are off at and below threshold. Above threshold, the diode-connected $M_2$ satisfies $(V_{DD}-V_X)/R_1=\beta(V_X-V_{TH})^2/2$. With the same gate voltage, $M_1$ carries the same current in saturation and its equal resistor gives $V_Y=V_X$. That voltage satisfies $V_Y\ge V_X-V_{TH}$.

$$
V_X=V_Y=
\begin{cases}
V_{DD},&0\le V_{DD}\le V_{TH},\\[2pt]
V_{TH}+\dfrac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH})}-1}{\beta R_1},&V_{DD}>V_{TH},
\end{cases}
\qquad V_{TH}=0.7\ \mathrm{V}.
$$

The curve is continuous with slope 1 at 0.7 V; above 0.7 V its slope decreases while remaining positive (the sketch is plotted up to the textbook default $V_{DD}=3\ \mathrm{V}$). Retaining Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ preserves $V_X=V_Y$ strictly by symmetry and shifts the conducting curve slightly downward without changing its qualitative shape.

![Both node voltages versus supply voltage, with coincident curves](/q/R243/solution-node-voltages.svg)

## Grading notes

- +2: Shows both curves coinciding, at $V_{DD}$ up to 0.7 V and rising sublinearly on the diode curve above it.
- +1: Correct shapes with a small graphical separation and no conflicting reasoning, or omission of the region below 0.7 V.
- 0: Correct $V_X$ with $V_Y$ undetermined.
- -2 (if asserted as fact): $M_1$ in triode, $V_Y$ falling toward zero, $V_X$ clamped exactly to $V_{TH}$ above threshold, or unit slope throughout. Interpreting the circuit as a cross-coupled latch and claiming a falling branch or bifurcation also earns -2, even if a coincident curve is offered as another reading.
