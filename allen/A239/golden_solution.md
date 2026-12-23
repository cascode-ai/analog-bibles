# Golden Solution - A239

## Reference answer

$v_{OUT} \approx 0.25\ \mathrm{V}$ ($0.2515\ \mathrm{V}$); M2 is off and M1 supplies $\approx 0.50\ \mathrm{mA}$ ($0.503\ \mathrm{mA}$) to the load.

- Gates: $V_{G1} = 0.5 + 0.7 = 1.2\ \mathrm{V}$ and $V_{G2} = 0.5 - 0.7 = -0.2\ \mathrm{V}$. Try M2 off (M2 conducts only if $V_{SG2} = v_{OUT} - (-0.2\ \mathrm{V}) > |V_{TP}| = 0.5\ \mathrm{V}$, i.e., $v_{OUT} > 0.3\ \mathrm{V}$).
- M1 saturated with $\frac{1}{2}K'_N(W_1/L_1) = 2.5\ \mathrm{mA/V^2}$: $(2.5\ \mathrm{mA/V^2})(1.2\ \mathrm{V} - v_{OUT} - 0.5\ \mathrm{V})^2 = v_{OUT}/500\ \Omega$ $\rightarrow$ $1.25(0.7-v)^2 = v$ $\rightarrow$ $1.25v^2 - 2.75v + 0.6125 = 0$ $\rightarrow$ $v = (2.75 - \sqrt{4.5})/2.5 = 0.2515\ \mathrm{V}$ (rejecting $1.95\ \mathrm{V}$, which gives $V_{GS1} < V_{TN}$).
- Checks: $v_{OUT} = 0.2515\ \mathrm{V} < 0.3\ \mathrm{V}$ ($V_{SG2} = 0.4515\ \mathrm{V} < 0.5\ \mathrm{V}$), so M2 is indeed off; $V_{GS1} - V_{TN} = 0.4485\ \mathrm{V} > 0$ and $V_{DS1} = 1.2485\ \mathrm{V} > 0.4485\ \mathrm{V}$, so M1 is saturated. The large-signal gain $v_{OUT}/v_{IN} \approx 0.503$ stays close to the quiescent small-signal gain $A_v = (g_{m1}+g_{m2})R_L/[1+(g_{m1}+g_{m2})R_L] = 0.5$ (at $v_{IN}=0$, $I_{DQ}=100\ \mu\mathrm{A}$, $g_{m1}=g_{m2}=1\ \mathrm{mS}$), because M2 cuts off only at $v_{IN}=0.4\ \mathrm{V}$ ($v_{OUT}=0.2\ \mathrm{V}$).

## Grading notes

+2: $v_{OUT} \approx 0.25\ \mathrm{V}$ ($0.24\text{–}0.26\ \mathrm{V}$, exact $0.2515\ \mathrm{V}$) obtained from the M1-only large-signal KCL equation, with M2 verified to be off ($V_{SG2} < 0.5\ \mathrm{V}$ or $v_{OUT} < 0.3\ \mathrm{V}$; checking M1 saturation $V_{DS1} > V_{GS1}-V_{TN}$ is also good practice). +1: correct M1-only large-signal setup giving $\approx 0.25\ \mathrm{V}$ ($0.2515\ \mathrm{V}$) with the M2 cutoff check missing. 0: correct M1-only setup with an isolated algebra slip (e.g., an arithmetic error when solving the quadratic), or obtaining $0.250\ \mathrm{V}$ by assuming both devices conduct ($I_{D1}-I_{D2}=v_{OUT}/R_L$, where the symmetric quadratic terms cancel despite $V_{SG2}=0.45\ \mathrm{V}<0.5\ \mathrm{V}$) or by linearly extrapolating the quiescent small-signal gain ($0.5 \times 0.5\ \mathrm{V} = 0.25\ \mathrm{V}$) without checking that M2 cuts off. −2 (asserted as fact): $0.5\ \mathrm{V}$ (unity gain assumed), selecting the unphysical root ($1.95\ \mathrm{V}$), assuming both devices conduct with KCL or $V_{TP}$ sign errors yielding a wrong value, or ignoring the $0.7\ \mathrm{V}$ bias batteries (giving $v_{OUT}=0\ \mathrm{V}$).
