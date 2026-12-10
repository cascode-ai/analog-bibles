The circuit of Fig. 5.18(b) is designed with $(W/L)_{1,2} = 20/0.5$, $(W/L)_{3,0} = 60/0.5$, and $I_{REF} = 100\ \mu\mathrm{A}$. Estimate the deviation of $I_{out}$ from $300\ \mu\mathrm{A}$ if the drain voltage of $M_3$ is higher than $V_X$ by $1\text{ V}$.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant NMOS parameters): Level 1 SPICE model.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| `VTO` | `0.7` | V | threshold voltage with zero $V_{SB}$ |
| `GAMMA` | `0.45` | $\mathrm{V}^{1/2}$ | body-effect coefficient |
| `PHI` | `0.9` | V | $2\Phi_F$ |
| `UO` | `350` | $\mathrm{cm}^2/\mathrm{V}/\mathrm{s}$ | channel mobility |
| `LAMBDA` | `0.1` | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
| `TOX` | `9e-9` | m | gate-oxide thickness |
