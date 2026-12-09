In Problem 4.11, suppose $M_3$ and $M_4$ have a threshold voltage mismatch of $1\ \mathrm{mV}$. Calculate the CMRR.

**Referenced Problem 4.11:** Suppose the differential pair of Fig. 4.37(a) is designed with $(W/L)_{1,2} = 50/0.5$, $(W/L)_{3,4} = 10/0.5$, and $I_{SS} = 0.5\ \mathrm{mA}$. Also, $I_{SS}$ is implemented with an NMOS device having $(W/L)_{SS} = 50/0.5$.

*Figure 4.37(a): Differential pair with diode-connected loads.*

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. All device dimensions are effective values and in microns.

**Table 2.1** Level 1 SPICE models (NMOS and PMOS):

| Parameter | NMOS | PMOS | Unit | Meaning |
| --- | --- | --- | --- | --- |
| VTO | 0.7 | -0.8 | $\mathrm{V}$ | threshold voltage with zero $V_{SB}$ |
| GAMMA | 0.45 | 0.4 | $\mathrm{V}^{1/2}$ | body-effect coefficient |
| PHI | 0.9 | 0.8 | $\mathrm{V}$ | $2\Phi_F$ |
| UO | 350 | 100 | $\mathrm{cm}^2/\mathrm{V/s}$ | channel mobility |
| TOX | 9e-9 | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
| LAMBDA | 0.1 | 0.2 | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
