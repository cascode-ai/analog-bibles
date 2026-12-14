The CS stage of Fig. 6.13 is designed with $(W/L)_1 = 50/0.5$, $R_S = 1\ \mathrm{k\Omega}$, and $R_D = 2\ \mathrm{k\Omega}$. If $I_{D1} = 1\ \mathrm{mA}$, determine the poles and the zero of the circuit.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. Also, assume that all transistors are in saturation. All device dimensions are effective values and in microns.

**Table 2.1 (Level 1 SPICE model — NMOS parameters used in this problem):**

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| UO | 350 | $\mathrm{cm^2/V/s}$ | channel mobility |
| LAMBDA | 0.1 | $\mathrm{V^{-1}}$ | channel-length modulation coefficient |
| TOX | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
| PB | 0.9 | $\mathrm{V}$ | source/drain junction built-in potential |
| CJ | 0.56e-3 | $\mathrm{F/m^2}$ | source/drain bottom-plate junction capacitance per unit area |
| CJSW | 0.35e-11 | $\mathrm{F/m}$ | source/drain sidewall junction capacitance per unit length |
| MJ | 0.45 | unitless | exponent in CJ equation |
| MJSW | 0.2 | unitless | exponent in CJSW equation |
| CGDO | 0.4e-9 | $\mathrm{F/m}$ | gate-drain overlap capacitance per unit width |
