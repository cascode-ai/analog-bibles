Consider the circuit of Fig. 3.23 with $(W/L)_1 = 50/0.5$, $R_D = 2\,\mathrm{k\Omega}$, and $R_S = 200\,\mathrm{\Omega}$.

(b) Assuming $\lambda = \gamma = 0$, calculate the input voltage that places $M_1$ at the edge of the triode region. What is the gain under this condition?

Figure 3.23. CS stage with source degeneration.

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD}=3\,\mathrm V$ where necessary. All device dimensions are effective values and in microns.

Unless otherwise stated, in this book we assume that the bulk of all NFETs is tied to the most negative supply (usually the ground).

Table 2.1. Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS (Table 2.1) | Meaning |
| --- | --- | --- |
| LEVEL | 1 | SPICE model level |
| VTO | $0.7\,\mathrm V$ | Threshold voltage with zero $V_{SB}$ |
| UO | $350\,\mathrm{cm^2/(V\cdot s)}$ | Channel mobility |
| TOX | $9\times10^{-9}\,\mathrm m$ | Gate-oxide thickness |
