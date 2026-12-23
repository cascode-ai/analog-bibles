# Detailed solution - A363

Each turn-on voltage is the common-mode level at which the tail device of that stage reaches the edge of saturation. For the n-channel stage the input gate sits $V_{GS}$ above the tail node, so MN5 leaves saturation (and the stage begins turning off) at low $V_{icm}$; for the p-channel stage the input gate sits $V_{SG}$ below its tail node, so MP5 leaves saturation (and the stage begins turning off) at high $V_{icm}$. Compute both from the saturation voltages and thresholds.

### Step 1 — Saturation voltages

With $V_{ON}=\sqrt{2I_D/[K'(W/L)]}$, $W/L=10$, $100\ \mu\mathrm{A}$ in each tail device (MN5, MP5) and $50\ \mu\mathrm{A}$ in each balanced input device (MN1, MN2, MP1, MP2):

$$
V_{DSN5}(\mathrm{sat})=\sqrt{\frac{2(100\ \mu\mathrm A)}{(110\ \mu\mathrm{A/V^2})(10)}}\approx 0.4264\ \mathrm V,\qquad
V_{ON,N1}=\sqrt{\frac{2(50\ \mu\mathrm A)}{(110\ \mu\mathrm{A/V^2})(10)}}\approx 0.3015\ \mathrm V,
$$
$$
V_{SDP5}(\mathrm{sat})=\sqrt{\frac{2(100\ \mu\mathrm A)}{(50\ \mu\mathrm{A/V^2})(10)}}\approx 0.6325\ \mathrm V,\qquad
V_{ON,P1}=\sqrt{\frac{2(50\ \mu\mathrm A)}{(50\ \mu\mathrm{A/V^2})(10)}}\approx 0.4472\ \mathrm V .
$$

### Step 2 — n-channel turn-on voltage

MN5 stays saturated while its drain, the common source of MN1/MN2, is at least $V_{DSN5}(\mathrm{sat})$ above ground. Neglecting the body effect, the gates are one $V_{GSN1}=V_{TN}+V_{ON,N1}$ higher:

$$
V_{onn}=V_{DSN5}(\mathrm{sat})+V_{TN}+V_{ON,N1}\approx 0.4264+0.7+0.3015=1.4279\ \mathrm V\approx 1.43\ \mathrm V .
$$

Below this common-mode level MN5 enters the triode region, so the n-channel stage can no longer keep MN1, MN2 and MN5 saturated (its current falls to zero once $V_{icm}\le V_{TN}=0.7\ \mathrm V$).

### Step 3 — p-channel turn-on voltage

MP5 stays saturated while the common source of MP1/MP2 is at least $V_{SDP5}(\mathrm{sat})$ below $V_{DD}$; neglecting the body effect, the gates are one $V_{SGP1}=|V_{TP}|+V_{ON,P1}$ lower:

$$
V_{onp}=V_{DD}-V_{SDP5}(\mathrm{sat})-|V_{TP}|-V_{ON,P1}\approx V_{DD}-0.6325-0.7-0.4472=V_{DD}-1.7797\ \mathrm V\approx V_{DD}-1.78\ \mathrm V .
$$

Above this common-mode level MP5 enters the triode region, so the p-channel stage can no longer keep MP1, MP2 and MP5 saturated (its current falls to zero once $V_{icm}\ge V_{DD}-|V_{TP}|=V_{DD}-0.7\ \mathrm V$). For example, $V_{onp}\approx 0.72\ \mathrm V$ for $V_{DD}=2.5\ \mathrm V$.

### Step 4 — Overlap or dead zone

With all devices sized at $W/L=10$ and biased from the same M6/M7 mirror lines ($V_{SDN3}(\mathrm{sat})=V_{SDP5}(\mathrm{sat})\approx 0.6325\ \mathrm V < V_{TN}$ and $V_{DSP3}(\mathrm{sat})=V_{DSN5}(\mathrm{sat})\approx 0.4264\ \mathrm V < |V_{TP}|$), the opposite-rail saturation boundaries extend beyond the supply rails ($V_{DD}-V_{SDN3}(\mathrm{sat})+V_{TN}\approx V_{DD}+0.068\ \mathrm V$ for the n-stage and $V_{DSP3}(\mathrm{sat})-|V_{TP}|\approx -0.274\ \mathrm V$ for the p-stage, assuming the following summing stage leaves sufficient drain headroom). Hence the two stages together cover the full $[0,V_{DD}]$ range only if $V_{onp}\ge V_{onn}$, i.e.

$$
V_{DD}\ge V_{onn}+(V_{DD}-V_{onp})\approx 1.4279+1.7797=3.2076\ \mathrm V\approx 3.21\ \mathrm V .
$$

For $V_{DD}>3.21\ \mathrm V$ both stages are on between $V_{onn}$ and $V_{onp}$. For $V_{DD}<3.21\ \mathrm V$ a dead zone appears, $V_{onp}<V_{icm}<V_{onn}$, in which neither stage is fully on; at $V_{DD}=2.5\ \mathrm V$ it extends from $0.72\ \mathrm V$ to $1.43\ \mathrm V$.
