# Golden Solution - A024

## Reference answer

Because a reverse source–bulk bias widens the depletion region under the channel, increasing the fixed depletion charge that the gate must balance before mobile inversion charge can form, which raises $|V_T|$ (illustrated below for an NMOS device with $v_{SB} > 0$ and $\phi_F < 0$, so $|-2\phi_F + v_{SB}| = 2|\phi_F| + v_{SB}$; for a PMOS device all polarities reverse and $|V_T|$ likewise increases with $|v_{SB}|$).

- At threshold, the gate must bend the surface bands to strong inversion and supply, across $C_{ox}$, the charge needed to terminate the fixed depletion charge $Q_b$ under the gate ($-Q_b/C_{ox}$ in $V_T$).
- The inversion layer is tied to the source potential. When the source–bulk junction carries reverse bias $v_{SB} > 0$, the surface potential at strong inversion must sit $|-2\phi_F + v_{SB}| = 2|\phi_F| + v_{SB}$ above the bulk, so the depletion width widens as $x_d \propto \sqrt{2|\phi_F| + v_{SB}}$.
- Consequently $|Q_b| = \sqrt{2q\varepsilon_{Si}N_A(2|\phi_F| + v_{SB})}$ increases, requiring an extra gate voltage $\Delta V_T = \Delta|Q_b|/C_{ox} = \gamma\left(\sqrt{2|\phi_F| + v_{SB}} - \sqrt{2|\phi_F|}\right)$ (sub-linear square-root growth).
- Equivalently, the bulk acts as a "back gate": biasing it further into reverse pulls mobile carriers away and uncovers more fixed bulk charge, which the front gate must compensate.

## Grading notes

+2: the explanation links the reverse bias to a wider depletion region and a larger fixed depletion (bulk) charge that the gate must image before inversion, giving a larger $|V_T|$; mentioning the square-root dependence is a plus. +1: correct mechanism with one imprecise statement (e.g. "the channel needs more voltage to form" with the depletion charge only implied). 0: restates the formula or says "body effect" without a physical mechanism. −2 (asserted as fact): explanations that are wrong, e.g. that the oxide capacitance or the mobility changes with $v_{SB}$, that the source–bulk diode conducts, or that the threshold decreases with reverse bias.
