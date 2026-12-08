Consider the circuit of Fig. 3.23 with $(W/L)_1=50/0.5$, $R_D=2\ \mathrm{k\Omega}$, and $R_S=200\ \mathrm{\Omega}$.

(a) Calculate the small-signal voltage gain if $I_D=0.5\ \mathrm{mA}$.

Figure 3.23(a). CS stage with source degeneration.

### Textbook defaults

Unless otherwise stated, in the following problems, use the device data shown in Table 2.1 and assume that $V_{DD}=3\ \mathrm V$ where necessary. All device dimensions are effective values and in microns.

Unless otherwise stated, in this book we assume that the bulk of all NFETs is tied to the most negative supply (usually the ground).

Table 2.1. Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| VTO | 0.7 | V | threshold voltage with zero $V_{SB}$ |
| GAMMA | 0.45 | V¹ᐟ² | body-effect coefficient |
| PHI | 0.9 | V | $2\Phi_F$ |
| TOX | 9e−9 | m | gate-oxide thickness |
| UO | 350 | cm²/V/s | channel mobility |
| LAMBDA | 0.1 | V⁻¹ | channel-length modulation coefficient |
