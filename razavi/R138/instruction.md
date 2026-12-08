A source follower can operate as a level shifter. Suppose the circuit of Fig. 3.37(b) is designed to shift the voltage level by 1 V, i.e., $V_{in} - V_{out} = 1$ V.

(b) Repeat part (a) if $\gamma = 0.45\ \mathrm{V}^{-1}$ and $V_{in} = 2.5$ V. What is the minimum input voltage for which $M_2$ remains saturated?

Figure 3.37(b) Source follower using an NMOS transistor as a current source.

**Textbook defaults**

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD} = 3$ V where necessary. All device dimensions are effective values and in microns.

**Table 2.1** Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| VTO | 0.7 | V | threshold voltage with zero $V_{SB}$ |
| PHI | 0.9 | V | $2\Phi_F$ |
| TOX | 9e−9 | m | gate-oxide thickness |
| UO | 350 | cm²/V/s | channel mobility |
