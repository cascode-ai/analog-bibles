In Fig. 5.2, assume that $(W/L)_1 = 50/0.5$, $\lambda = 0$, $I_{out} = 0.5\text{ mA}$, and $M_1$ is saturated. Calculate the sensitivity of $I_{out}$ to $V_{DD}$, defined as $\partial I_{out}/\partial V_{DD}$ and normalized to $I_{out}$.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant NMOS parameters): Level 1 SPICE model.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| `VTO` | `0.7` | V | threshold voltage with zero $V_{SB}$ |
| `UO` | `350` | $\mathrm{cm}^2/\mathrm{V}/\mathrm{s}$ | channel mobility |
| `TOX` | `9e-9` | m | gate-oxide thickness |
