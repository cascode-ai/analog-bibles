For the differential pair of Fig. 4.37(a), calculate the differential voltage gain if $I_{SS} = 1\ \mathrm{mA}$, $(W/L)_{1,2} = 50/0.5$, and $(W/L)_{3,4} = 50/1$. What is the minimum allowable input CM level if $I_{SS}$ requires at least $0.4\ \mathrm{V}$ across it? Using this value for $V_{in,CM}$, calculate the maximum output voltage swing.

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
