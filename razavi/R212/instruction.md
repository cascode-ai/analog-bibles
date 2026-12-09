In the circuit of Fig. 4.51, all of the transistors have a $W/L$ of $50/0.5$, and $M_3$ and $M_4$ are to operate in the deep triode region with an on-resistance of $2\ \mathrm{k}\Omega$. Assuming that $I_{D5} = 20\ \mu\mathrm{A}$ and $\lambda = \gamma = 0$, calculate the input common-mode level that yields such resistance. Sketch $V_{out1}$ and $V_{out2}$ as $V_{in1}$ and $V_{in2}$ vary differentially from $0$ to $V_{DD}$.

*Figure 4.51*

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. All device dimensions are effective values and in microns.

**Table 2.1** Level 1 SPICE models (NMOS and PMOS):

| Parameter | NMOS | PMOS | Unit | Meaning |
| --- | --- | --- | --- | --- |
| VTO | 0.7 | -0.8 | $\mathrm{V}$ | threshold voltage with zero $V_{SB}$ |
| UO | 350 | 100 | $\mathrm{cm}^2/\mathrm{V/s}$ | channel mobility |
| TOX | 9e-9 | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
