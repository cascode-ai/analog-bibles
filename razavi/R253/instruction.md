For the circuit in Fig. 5.55(a), sketch $V_X$ and $V_Y$ as a function of $V_1$ for $0 < V_1 < V_{DD}$. Assume the transistors in the circuit are identical.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant NMOS parameters): Level 1 SPICE model.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| `VTO` | `0.7` | V | threshold voltage with zero $V_{SB}$ |
| `GAMMA` | `0.45` | $\mathrm{V}^{1/2}$ | body-effect coefficient |
| `PHI` | `0.9` | V | $2\Phi_F$ |
| `LAMBDA` | `0.1` | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
