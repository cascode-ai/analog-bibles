The common-gate stage of Fig. 6.31 is designed with $(W/L)_1 = 50/0.5$, $I_{D1} = 1\ \mathrm{mA}$, $R_D = 2\ \mathrm{k\Omega}$, and $R_S = 1\ \mathrm{k\Omega}$. Assuming $\lambda = 0$, determine the poles and the low-frequency gain. How do these results compare with those obtained in Problem 6.3 (1st-ed. Problem 6.9)?

**Referenced Problem 6.3 (1st-ed. Problem 6.9):** The CS stage of Fig. 6.13 (grounded source, input $V_{in}$ driving the gate through $R_S$, drain loaded by $R_D$ to $V_{DD}$, with $C_{GS}$ from gate to ground, $C_{GD}$ between gate and drain, and $C_{DB}$ from drain to ground) is designed with $(W/L)_1 = 50/0.5$, $R_S = 1\ \mathrm{k\Omega}$, and $R_D = 2\ \mathrm{k\Omega}$. If $I_{D1} = 1\ \mathrm{mA}$, determine the poles and the zero of the circuit.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. Also, assume that all transistors are in saturation. All device dimensions are effective values and in microns.

**Table 2.1 (Level 1 SPICE model — NMOS excerpt):**

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| GAMMA | 0.45 | $\mathrm{V}^{1/2}$ | body-effect coefficient |
| PHI | 0.9 | $\mathrm{V}$ | $2\Phi_F$ |
| UO | 350 | $\mathrm{cm}^2/\mathrm{V/s}$ | channel mobility |
| TOX | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
| PB | 0.9 | $\mathrm{V}$ | source/drain junction built-in potential |
| CJ | 0.56e-3 | $\mathrm{F/m}^2$ | source/drain bottom-plate junction capacitance per unit area |
| CJSW | 0.35e-11 | $\mathrm{F/m}$ | source/drain sidewall junction capacitance per unit length |
| MJ | 0.45 | unitless | exponent in CJ equation |
| MJSW | 0.2 | unitless | exponent in CJSW equation |
| CGDO | 0.4e-9 | $\mathrm{F/m}$ | gate-drain overlap capacitance per unit width |
