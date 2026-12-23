# Golden Solution - grsim-06-24

## Reference answer

(a) Common-mode input range:
$$-V_{SS} + V_{t1} + 2V_{ovn} \le V_{IC} \le -V_{SS} + V_{t1} + V_{t3} + V_{ovn} + V,$$
where $V_{t1}$ is the input-transistor threshold and $V_{t3}$ is the threshold of the diode-connected mirror device (equal to the second-stage n-channel threshold since both have their sources at $-V_{SS}$). Here $V_{ovp} = |V_{ovp}| \ge 0$ denotes the p-channel overdrive magnitude.
- Lower limit: the $I_1$ tail transistor needs $V_{DS} \ge V_{ovn}$, with the common source at $V_{IC} - V_{t1} - V_{ovn}$.
- Upper limit: both mirror drains sit at $-V_{SS} + V_{t3} + V_{ovn}$ (leaving the right mirror transistor active with $V_{DS} = V_{t3} + V_{ovn} \ge V_{ovn}$), so the input drains sit at $-V_{SS} + V_{t3} + V_{ovn} + V$, and the input transistors need $V_{GD} \le V_{t1}$.
- Headroom condition on $V$: the p-channel $I_3$ sources must stay active, requiring $V \le V_{DD} + V_{SS} - V_{t3} - V_{ovn} - |V_{ovp}|$. At that largest $V$, the upper limit becomes $V_{DD} - |V_{ovp}| + V_{t1}$, which exceeds $V_{DD}$ for typical CMOS ($V_{t1} > |V_{ovp}|$) and therefore can include $V_{DD}$.

Output swing: $-V_{SS} + V_{ovn} \le V_O \le V_{DD} - |V_{ovp}|$ (maximum peak-to-peak $V_{DD} + V_{SS} - V_{ovn} - |V_{ovp}|$). Only the second-stage n-channel driver and the p-channel $I_2$ source limit it, and it does not depend on $V$. The level shift lets the first stage's drains sit high (wide common-mode range) while the mirror and second-stage gate sit one $V_{GS}$ above $-V_{SS}$.

(b) Design and $I$–$V$ characteristic:
- Battery voltage: $V = V_{GS1} + V_{GS2}$, where $M_1$ (gate at `+`, drain at $V_{DD}$) carries $I_B = 100\ \mu\mathrm{A}$, and $M_2$ (gate at $M_1$'s source, drain at `+`, source at `−`) carries $I$. Ignoring body effect ($V_{t1} = V_{t2} = V_t = 0.6\ \mathrm{V}$), $V = 2V_t + V_{ov1} + V_{ov2} = 1.5\ \mathrm{V}$, giving $V_{ov1} + V_{ov2} = 0.3\ \mathrm{V}$.
- Small-signal resistance: with ideal $I_B$, $\lambda = 0$, and $\gamma = 0$, $M_1$'s current is fixed ($v_{gs1} = 0$), so $v_{gs2} = v$ and $r = 1/g_{m2} = V_{ov2}/(2I)$. Meeting $r < 1\ \mathrm{k\Omega}$ at $I = 100\ \mu\mathrm{A}$ requires $V_{ov2} < 0.2\ \mathrm{V}$.
- Design choice: $V_{ov1} = V_{ov2} = 0.15\ \mathrm{V}$, giving $(W/L)_1 = (W/L)_2 = \dfrac{2(100\ \mu\mathrm{A})}{(194\ \mu\mathrm{A/V^2})(0.15\ \mathrm{V})^2} = 45.8$ ($\approx 46$) and $r = 750\ \Omega < 1\ \mathrm{k\Omega}$. Another valid choice is $V_{ov2} = 0.1\ \mathrm{V}$, $V_{ov1} = 0.2\ \mathrm{V}$, giving $(W/L)_2 = 103$, $(W/L)_1 = 25.8$ ($\approx 26$), and $r = 500\ \Omega$.
- Large-signal $I$–$V$ (lower end at $-V_{SS} = -1.65\ \mathrm{V}$, $\lambda = 0$, $\gamma = 0$):
  - $M_1$ stays active across the sweep ($V_+ = -V_{SS} + V \le 0 < V_{DD} + V_t = 2.25\ \mathrm{V}$).
  - $I = 0$ for $V \le V_{GS1} + V_t = 1.35\ \mathrm{V}$ ($M_2$ cut off).
  - For $V > 1.35\ \mathrm{V}$, $M_2$ is saturated ($V_{DS2} = V > V_{GS2} - V_t = V - 1.35\ \mathrm{V}$), so $I = \tfrac{1}{2}\mu_nC_{ox}(W/L)_2(V - 1.35\ \mathrm{V})^2 = 100\ \mu\mathrm{A}\,[(V - 1.35\ \mathrm{V})/(0.15\ \mathrm{V})]^2$: $100\ \mu\mathrm{A}$ at $1.50\ \mathrm{V}$ ($1.5001\ \mathrm{V}$ and $r = 750\ \Omega$ in ngspice with $W/L = 45.8$) and $400\ \mu\mathrm{A}$ at $1.65\ \mathrm{V}$ ($399.8\ \mu\mathrm{A}$ in ngspice).
  - For $V$ below $V_{GS1} = 0.75\ \mathrm{V}$, an ideal $I_B$ pulls $M_1$'s source below $-V_{SS}$ (clamped around $-V_{SS} - 0.6\ \mathrm{V} \approx -2.25\ \mathrm{V}$ by $M_1$'s source–bulk diode in SPICE); a transistor current source would instead collapse there, which does not affect $I$ since $I$ is already zero.

![Simulated and hand-calculated I–V characteristic of the active level shift: zero for V ≤ 1.35 V, then a parabola through (1.50 V, 100 μA) to (1.65 V, 400 μA)](/q/grsim-06-24/solution-iv.svg)

## Grading notes

(a) Both CMR limits and the output-swing limits as above (equivalent forms using $V_{ovp}$ or $|V_{ovp}|$ accepted), with the $I_3$-headroom condition $V \le V_{DD} + V_{SS} - V_{t3} - V_{ovn} - |V_{ovp}|$ noted. (b) $V = V_{GS1} + V_{GS2}$, $r = 1/g_{m2} = V_{ov2}/(2I)$, $V_{ov2} < 0.2\ \mathrm{V}$, a consistent $W/L$ choice meeting $1.5\ \mathrm{V}$ and $r < 1\ \mathrm{k\Omega}$ at $100\ \mu\mathrm{A}$, and a simulated $I$–$V$ curve that is zero below $V_{\text{on}} = V_{GS1} + V_t = 2V_t + V_{ov1}$ ($\approx 1.35\ \mathrm{V}$ for the $0.15/0.15\ \mathrm{V}$ choice) and rises quadratically through $100\ \mu\mathrm{A}$ at $1.5\ \mathrm{V}$. Simulation tolerance: battery voltage at $100\ \mu\mathrm{A}$ within $\pm 20\ \mathrm{mV}$ of $1.5\ \mathrm{V}$ after refinement, slope resistance below $1\ \mathrm{k\Omega}$. +2: both parts right. +1: one part fully right and the other with a minor error (e.g. swing limits stated with an extra threshold, or $r$ given as $1/g_{m1}$ with a design that still meets the spec). 0: only one part right. −1: partial progress in one part or significant errors in both without a fundamental topology/supply mistake. −2: wrong topology reading (e.g. $V = V_{GS2}$ only, or $r = 1/(g_{m1} + g_{m2})$ driving a design that violates the spec), or CMR limits referenced to the wrong supply.
