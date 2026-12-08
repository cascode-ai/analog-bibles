For the circuit of Fig. 3.13, calculate the small-signal voltage gain if $(W/L)_1 = 50/0.5$, $(W/L)_2 = 10/0.5$, and $I_{D1} = I_{D2} = 0.5$ mA. What is the gain if $M_2$ is implemented as a diode-connected PMOS device (Fig. 3.16)?

Figure 3.13 CS stage with diode-connected load.

Figure 3.16 CS stage with diode-connected PMOS device.

**Textbook defaults**

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD} = 3$ V where necessary. All device dimensions are effective values and in microns.

**Table 2.1** Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS | PMOS | Unit | Meaning |
| --- | --- | --- | --- | --- |
| VTO | 0.7 | −0.8 | V | threshold voltage with zero $V_{SB}$ |
| GAMMA | 0.45 | 0.4 | V¹ᐟ² | body-effect coefficient |
| PHI | 0.9 | 0.8 | V | $2\Phi_F$ |
| TOX | 9e−9 | 9e−9 | m | gate-oxide thickness |
| UO | 350 | 100 | cm²/V/s | channel mobility |
| LAMBDA | 0.1 | 0.2 | V⁻¹ | channel-length modulation coefficient |
