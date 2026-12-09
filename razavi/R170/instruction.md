Repeat Problem 4.9(a) if $\Delta R = 0$, but $M_1$ and $M_2$ suffer from a threshold voltage mismatch of $1\ \mathrm{mV}$.

**Referenced Problem 4.9(a):** Consider the circuit of Fig. 4.32, assuming $(W/L)_{1,2} = 50/0.5$ and $R_D = 2\ \mathrm{k}\Omega$. Suppose $R_{SS}$ represents the output impedance of an NMOS current source with $(W/L)_{SS} = 50/0.5$ and a drain current of $1\ \mathrm{mA}$. The input signal consists of $V_{in,DM} = 10\ \mathrm{mV}_{pp}$ and $V_{in,CM} = 1.5\ \mathrm{V} + V_n(t)$, where $V_n(t)$ denotes noise with a peak-to-peak amplitude of $100\ \mathrm{mV}$. Assume that $\Delta R/R = 0.5\%$. Calculate the output differential signal-to-noise ratio, defined as the signal amplitude divided by the noise amplitude.

*Figure 4.32: Effect of CM noise in the presence of resistor mismatch.*

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\ \mathrm{V}$ where necessary. All device dimensions are effective values and in microns.

**Table 2.1** Level 1 SPICE model (NMOS):

| Parameter | Value | Unit | Meaning |
| --- | --- | --- | --- |
| VTO | 0.7 | $\mathrm{V}$ | threshold voltage with zero $V_{SB}$ |
| GAMMA | 0.45 | $\mathrm{V}^{1/2}$ | body-effect coefficient |
| PHI | 0.9 | $\mathrm{V}$ | $2\Phi_F$ |
| UO | 350 | $\mathrm{cm}^2/\mathrm{V/s}$ | channel mobility |
| TOX | 9e-9 | $\mathrm{m}$ | gate-oxide thickness |
| LAMBDA | 0.1 | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
