# Golden Solution - G042

## Reference answer

With the well as the bulk reference, the inversion band bending has magnitude $\psi_T=2(kT/q)\ln(N_D/n_i)=0.697\ \mathrm V$. Use $V_t=\phi_{ms}-\psi_T-(|Q_b|+Q_{ss})/C_{ox}$, where $C_{ox}=\epsilon_{ox}/t_{ox}=8.64\times10^{-8}\ \mathrm{F/cm^2}$.

- Unimplanted: $|Q_b|=\sqrt{2q\epsilon_{Si}N_D\psi_T}\approx4.79\times10^{-8}\ \mathrm{C/cm^2}$, giving $V_t\approx-1.54\ \mathrm V$.
- Implanted: The net donor concentration is $N_1=10^{15}\ \mathrm{cm^{-3}}$ to $x_i=0.30\ \mu\mathrm m$ and $N_2=10^{16}\ \mathrm{cm^{-3}}$ below it. A uniform layer at $N_1$ would deplete to about 0.95 μm, so use $\psi_T=q[N_1x_i^2+N_2(W^2-x_i^2)]/(2\epsilon_{Si})$, where $W$ is depletion depth. It gives $W=0.413\ \mu\mathrm m$ and $|Q_b|=q[N_1x_i+N_2(W-x_i)]\approx2.29\times10^{-8}\ \mathrm{C/cm^2}$. Thus $V_t\approx-1.25\ \mathrm V$.

## Grading notes

Two results, half the credit each. +2: unimplanted $-1.5$ to $-1.6$ V with all four terms of correct sign, and implanted in $-1.0$ to $-1.3$ V with the implant making $V_t$ less negative via the reduced net surface doping (any of the box, two-layer or charge-sheet treatments, stated). +1: both right in method with an arithmetic slip that moves one result just outside its range (e.g. $C_{ox}$ or $|\phi_f|$ slightly off). 0: one of the two right (e.g. the unimplanted value right and the implanted one wrong). −2 (asserted as fact): positive threshold for the unimplanted PMOS, the implant claimed to make $V_t$ more negative, the depletion-charge or surface-state term with the wrong sign, or implant concentration added to the well doping (giving ≈ −1.9 V) as fact. The choice of $2|\phi_f|$ for the inversion condition (the well's 0.70 V or the implanted layer's 0.58 V) is a convention; do not count either as a false claim.
