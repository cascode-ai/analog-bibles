# Detailed solution - A024

The threshold voltage is the gate voltage needed to invert the surface, and part of it is the voltage needed to balance the fixed depletion charge under the gate. Follow how a reverse source–bulk bias changes the band bending required for inversion, then the depletion charge, and finally the gate voltage. The derivation below is written for an n-channel device (p-type substrate with Fermi potential $\phi_F < 0$ and reverse bias $v_{SB} > 0$); for a p-channel device (n-type substrate with $\phi_F > 0$, $\gamma < 0$, $V_{T0} < 0$, and reverse bias $v_{SB} < 0$), every polarity reverses and the magnitude $|V_T|$ increases with $|v_{SB}|$ in the exact same way.

### Step 1 — What the gate must supply at threshold

At threshold the gate must (a) bend the bands at the surface enough to create a strong-inversion layer ($2|\phi_F|$ relative to the neutral channel reference), and (b) place on the gate, across the unit-area oxide capacitance $C_{ox}$, a positive charge that terminates the negative ionized-acceptor charge $Q_b$ in the depletion region beneath it. The second requirement contributes a term $-Q_b/C_{ox} = |Q_b|/C_{ox}$ to $V_T$: the larger the depletion charge magnitude, the higher the threshold voltage.

### Step 2 — Why the source–bulk voltage matters

Once an inversion layer begins to form, it is electrically connected to the source, so its quasi-Fermi potential is tied to the source potential. With $v_{SB} > 0$, the bulk sits $v_{SB}$ below the source, so the channel-to-bulk junction carries an extra reverse bias $v_{SB}$. Because $\phi_F < 0$ in the p-type substrate ($-2\phi_F = 2|\phi_F| > 0$), the surface potential relative to the bulk required for strong inversion becomes $|-2\phi_F + v_{SB}| = 2|\phi_F| + v_{SB}$ instead of $|-2\phi_F| = 2|\phi_F|$. Like any reverse-biased pn junction, the depletion region widens with the square root of the total potential drop across it (where $\varepsilon_{Si}$ is the permittivity of silicon and $N_A$ is the substrate acceptor doping):

$$
x_d = \sqrt{\frac{2\varepsilon_{Si}\left(2|\phi_F| + v_{SB}\right)}{qN_A}} .
$$

### Step 3 — More depletion charge, higher threshold

The depletion charge magnitude per unit area grows accordingly:

$$
|Q_b| = qN_Ax_d = \sqrt{2q\varepsilon_{Si}N_A\left(2|\phi_F| + v_{SB}\right)} .
$$

Every extra coulomb of fixed bulk charge requires a matching coulomb on the gate before mobile electrons can collect at the surface, costing an extra gate voltage

$$
\Delta V_T = \frac{\Delta|Q_b|}{C_{ox}}
= \frac{\sqrt{2q\varepsilon_{Si}N_A}}{C_{ox}}\left(\sqrt{2|\phi_F| + v_{SB}} - \sqrt{2|\phi_F|}\right)
= \gamma\left(\sqrt{|-2\phi_F + v_{SB}|} - \sqrt{|-2\phi_F|}\right),
$$

where $\gamma = \sqrt{2q\varepsilon_{Si}N_A}/C_{ox}$ is the body-effect coefficient. This reproduces the body-effect term in Eq. (2.3-19). The increase in $|V_T|$ is sub-linear (square-root dependence) because the depletion width grows as the square root of the total band bending.

### Step 4 — Physical picture

The bulk acts as a second, "back" gate beneath the channel. Driving the bulk more negative relative to the source (for NMOS; more positive for PMOS) pulls majority carriers further away from the surface, uncovering additional fixed ionized dopant charge and opposing channel formation. The front gate must compensate with a larger $|V_{GS}|$, so $|V_T|$ rises with $|v_{SB}|$. Note that the source–bulk pn junction remains reverse biased throughout, so it is the widened depletion charge—not any junction current—that increases $|V_T|$.
