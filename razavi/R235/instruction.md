Consider the circuit of Fig. 5.12(a), assuming $(W/L)_{1-3} = 40/0.5$, $I_{REF} = 0.3\text{ mA}$, and $\gamma = 0$. In part (a), $V_b$ is determined such that $V_X = V_Y$. If $V_b$ deviates from the value calculated in part (a) by $100\text{ mV}$, what is the mismatch between $I_{out}$ and $I_{REF}$?

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant NMOS parameters): Level 1 SPICE model.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| `VTO` | `0.7` | V | threshold voltage with zero $V_{SB}$ |
| `UO` | `350` | $\mathrm{cm}^2/\mathrm{V}/\mathrm{s}$ | channel mobility |
| `LAMBDA` | `0.1` | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
| `TOX` | `9e-9` | m | gate-oxide thickness |
