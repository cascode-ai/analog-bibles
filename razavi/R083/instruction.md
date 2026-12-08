Repeat Problem 3.10 if body effect is not neglected.

Consider the circuit of Fig. 3.13 with $(W/L)_1 = 50/0.5$ and $(W/L)_2 = 10/0.5$. Assume that $\lambda = 0$.

(a) At what input voltage is $M_1$ at the edge of the triode region? What is the small-signal gain under this condition?

Figure 3.13. CS stage with diode-connected load.

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\,\mathrm V$ where necessary. All device dimensions are effective values and in microns.

Unless otherwise stated, in this book we assume that the bulk of all NFETs is tied to the most negative supply (usually the ground).

Table 2.1. Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS (Table 2.1) | Meaning |
| --- | --- | --- |
| LEVEL | 1 | SPICE model level |
| VTO | $0.7\,\mathrm V$ | Threshold voltage with zero $V_{SB}$ |
| GAMMA | $0.45\,\mathrm{V^{1/2}}$ | Body-effect coefficient |
| PHI | $0.9\,\mathrm V$ | $2\Phi_F$ |
| UO | $350\,\mathrm{cm^2/(V\cdot s)}$ | Channel mobility |
| TOX | $9\times10^{-9}\,\mathrm m$ | Gate-oxide thickness |
