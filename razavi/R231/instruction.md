In the circuit of Fig. 5.8, $(W/L)_N = 10/0.5$, $(W/L)_P = 10/0.5$, and $I_{REF} = 100\ \mu\mathrm{A}$. The input CM level applied to the gates of $M_1$ and $M_2$ is equal to $1.3\text{ V}$. Assuming $\lambda = 0$, calculate $V_P$ and the drain voltage of the PMOS diode-connected transistors.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant parameters): Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS | PMOS | Unit | Meaning |
| --- | --- | --- | --- | --- |
| `VTO` | `0.7` | `-0.8` | V | threshold voltage with zero $V_{SB}$ |
| `GAMMA` | `0.45` | `0.4` | $\mathrm{V}^{1/2}$ | body-effect coefficient |
| `PHI` | `0.9` | `0.8` | V | $2\Phi_F$ |
| `UO` | `350` | `100` | $\mathrm{cm}^2/\mathrm{V}/\mathrm{s}$ | channel mobility |
| `TOX` | `9e-9` | `9e-9` | m | gate-oxide thickness |
