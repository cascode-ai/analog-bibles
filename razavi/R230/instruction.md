Consider the circuit of Fig. 5.7. Assuming $I_{REF}$ is ideal, sketch $I_{out}$ versus $V_{DD}$ as $V_{DD}$ varies from $0$ to $3\text{ V}$.

**Textbook defaults:** Unless otherwise stated, use the device data shown in Table 2.1 and assume that $V_{DD} = 3\text{ V}$ where necessary. All device dimensions are effective values and in microns.

Table 2.1 (relevant parameters): Level 1 SPICE models for NMOS and PMOS devices.

| Parameter | NMOS | PMOS | Unit | Meaning |
| --- | --- | --- | --- | --- |
| `VTO` | `0.7` | `-0.8` | V | threshold voltage with zero $V_{SB}$ |
| `LAMBDA` | `0.1` | `0.2` | $\mathrm{V}^{-1}$ | channel-length modulation coefficient |
