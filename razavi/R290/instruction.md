Consider the CS stage of Fig. 6.16, where $I_1$ is realized by a PMOS device operating in saturation. Assume that $(W/L)_1 = 50/0.5$, $I_{D1} = 1\ \mathrm{mA}$, and $R_S = 1\ \mathrm{k\Omega}$.

Determine the aspect ratio of the PMOS transistor such that the maximum allowable output level is $2.6\ \mathrm{V}$. What is the maximum peak-to-peak swing?

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. Also, assume that all transistors are in saturation. All device dimensions are effective values and in microns.

**Table 2.1 (Level 1 SPICE models — parameters used in this problem):**

| Parameter | NMOS | PMOS | Unit | Meaning |
| --- | --- | --- | --- | --- |
| VTO | 0.7 | -0.8 | $\mathrm{V}$ | threshold voltage with zero $V_{SB}$ |
| UO | 350 | 100 | $\mathrm{cm^2/V/s}$ | channel mobility |
| LAMBDA | 0.1 | 0.2 | $\mathrm{V^{-1}}$ | channel-length modulation coefficient |
| TOX | 9e-9 | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
