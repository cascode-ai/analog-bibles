Plot the small-signal gain of the circuit shown in Fig. 3.17 as $I_S$ goes from 0 to $0.75I_1$. Assume that $M_1$ is always saturated, and neglect channel-length modulation and body effect.

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\,\mathrm V$ where necessary. All device dimensions are effective values and in microns.

Unless otherwise stated, in this book we assume that the bulk of all NFETs is tied to the most negative supply (usually the ground) and that of PFETs to the most positive supply (usually $V_{DD}$).

Table 2.1. Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS (Table 2.1) | PMOS (Table 2.1) | Meaning |
| --- | --- | --- | --- |
| LEVEL | 1 | 1 | SPICE model level |
| UO | $350\,\mathrm{cm^2/(V\cdot s)}$ | $100\,\mathrm{cm^2/(V\cdot s)}$ | Channel mobility |
| TOX | $9\times10^{-9}\,\mathrm m$ | $9\times10^{-9}\,\mathrm m$ | Gate-oxide thickness |
