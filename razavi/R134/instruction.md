Suppose the circuit of Fig. 3.22 is designed for a voltage gain of 5. If $(W/L)_1 = 20/0.5$, $I_{D1} = 0.5\,\mathrm{mA}$, and $V_b = 0\,\mathrm V$:

(c) What input level places $M_2$ at the edge of the saturation region? What is the small-signal gain under this condition?

Figure 3.22. CS stage with triode load.

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD}=3\,\mathrm V$ where necessary. All device dimensions are effective values and in microns.

Unless otherwise stated, in this book we assume that the bulk of all NFETs is tied to the most negative supply (usually the ground) and that of PFETs to the most positive supply (usually $V_{DD}$).

Table 2.1. Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS (Table 2.1) | PMOS (Table 2.1) | Meaning |
| --- | --- | --- | --- |
| LEVEL | 1 | 1 | SPICE model level |
| VTO | $0.7\,\mathrm V$ | $-0.8\,\mathrm V$ | Threshold voltage with zero $V_{SB}$ |
| UO | $350\,\mathrm{cm^2/(V\cdot s)}$ | $100\,\mathrm{cm^2/(V\cdot s)}$ | Channel mobility |
| TOX | $9\times10^{-9}\,\mathrm m$ | $9\times10^{-9}\,\mathrm m$ | Gate-oxide thickness |
| LAMBDA | $0.1\,\mathrm{V^{-1}}$ | $0.2\,\mathrm{V^{-1}}$ | Channel-length modulation coefficient |
