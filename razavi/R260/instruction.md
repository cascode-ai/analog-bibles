In the circuit shown in Fig. 5.58, a source follower using a wide transistor and a small bias current is inserted in series with the gate of $M_3$ so as to bias $M_2$ at the edge of saturation. Assuming $M_0$–$M_3$ are identical and $\lambda \neq 0$, estimate the mismatch between $I_{out}$ and $I_{REF}$ if $\gamma = 0$.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant NMOS parameters): Level 1 SPICE model.

| Parameter | NMOS | Unit | Meaning |
| --- | --- | --- | --- |
| `VTO` | `0.7` | V | threshold voltage with zero $V_{SB}$ |
| `LAMBDA` | `0.1` | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
