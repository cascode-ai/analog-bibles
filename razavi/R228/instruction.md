In Fig. 5.2, assume that $(W/L)_1 = 50/0.5$, $\lambda = 0$, $I_{out} = 0.5\text{ mA}$, and $M_1$ is saturated. If the temperature dependence of $\mu_n$ is expressed as $\mu_n \propto T^{-3/2}$ but $V_{TH}$ is independent of temperature, how much does $I_{out}$ vary if $T$ changes from $300\,^\circ\mathrm{K}$ to $370\,^\circ\mathrm{K}$?

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant NMOS parameters): Level 1 SPICE model.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| `VTO` | `0.7` | V | threshold voltage with zero $V_{SB}$ |
| `UO` | `350` | $\mathrm{cm}^2/\mathrm{V}/\mathrm{s}$ | channel mobility |
| `TOX` | `9e-9` | m | gate-oxide thickness |
