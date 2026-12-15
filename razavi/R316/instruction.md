The circuit of Fig. 6.42(a) is designed with $(W/L)_{1,2} = 50/0.5$ and $(W/L)_{3,4} = 10/0.5$. If $I_{SS} = 100\ \mu\mathrm{A}$, $K = 2$, $C_L = 0$, and $R_D$ is implemented by an NFET having $W/L = 50/0.5$, estimate the poles and zeros of the circuit. Assume the amplifier is driven by an ideal voltage source.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. Also, assume that all transistors are in saturation. All device dimensions are effective values and in microns.

**Table 2.1 (Level 1 SPICE models — NMOS and PMOS excerpt):**

| Parameter | NMOS | PMOS | Unit | Meaning |
| --- | --- | --- | --- | --- |
| VTO | 0.7 | -0.8 | $\mathrm{V}$ | threshold voltage with zero $V_{SB}$ |
| UO | 350 | 100 | $\mathrm{cm}^2/\mathrm{V/s}$ | channel mobility |
| LAMBDA | 0.1 | 0.2 | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
| TOX | 9e-9 | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
| PB | 0.9 | 0.9 | $\mathrm{V}$ | source/drain junction built-in potential |
| CJ | 0.56e-3 | 0.94e-3 | $\mathrm{F/m}^2$ | source/drain bottom-plate junction capacitance per unit area |
| CJSW | 0.35e-11 | 0.32e-11 | $\mathrm{F/m}$ | source/drain sidewall junction capacitance per unit length |
| MJ | 0.45 | 0.5 | unitless | exponent in CJ equation |
| MJSW | 0.2 | 0.3 | unitless | exponent in CJSW equation |
| CGDO | 0.4e-9 | 0.3e-9 | $\mathrm{F/m}$ | gate-drain overlap capacitance per unit width |
