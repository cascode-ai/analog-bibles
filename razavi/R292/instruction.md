A source follower employing an NFET with $W/L = 50/0.5$ and a bias current of $1\ \mathrm{mA}$ is driven by a source impedance of $10\ \mathrm{k\Omega}$. Calculate the equivalent inductance seen at the output.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. Also, assume that all transistors are in saturation. All device dimensions are effective values and in microns.

**Table 2.1 (Level 1 SPICE model — NMOS parameters used in this problem):**

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| GAMMA | 0.45 | $\mathrm{V^{1/2}}$ | body-effect coefficient |
| PHI | 0.9 | $\mathrm{V}$ | $2\Phi_F$ |
| UO | 350 | $\mathrm{cm^2/V/s}$ | channel mobility |
| LAMBDA | 0.1 | $\mathrm{V^{-1}}$ | channel-length modulation coefficient |
| TOX | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
| CGDO | 0.4e-9 | $\mathrm{F/m}$ | gate-drain overlap capacitance per unit width |
