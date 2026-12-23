# Detailed solution - G421

A MOSFET in cutoff has no channel, so the only capacitance between its gate and its source/drain diffusions is the overlap capacitance, $C_{ol}$ per unit width at each edge. Choose the device type so that it stays firmly off at the bias voltages of the two nodes it connects, and choose its width so that its overlap capacitance equals $C_{gd1}=C_{ol}W_1$.

### Step 1 — Target capacitance

$$
C_n=C_{gd1}=C_{ol}W_1=(0.35\ \mathrm{fF/\mu m})(77\ \mu\mathrm m)=26.95\ \mathrm{fF}\approx27\ \mathrm{fF}.
$$

Each $C_n$ connects an input gate (dc ≈ 0 V) to the opposite input transistor's drain (dc ≈ −0.55 V).

### Step 2 — Capacitance of a cutoff device

With source and drain shorted together and the body (n-well) tied to ac ground ($V_{DD}$), $C_{gb}$ shunts to ac ground rather than appearing in parallel with $C_n$, so the gate sees only the two overlap capacitances in parallel to the shorted source/drain node:

$$
C_n=C_{gs,\mathrm{ov}}+C_{gd,\mathrm{ov}}=2C_{ol}W_n.
$$

Setting this equal to $C_{ol}W_1$:

$$
W_n=\frac{W_1}{2}=\frac{77\ \mu\mathrm m}{2}=38.5\ \mu\mathrm m.
$$

The overlap capacitance does not depend on $L$; using the same drawn $L=1\ \mu$m and the same device type as $M_1$ makes the overlap regions identical in structure, so $C_n$ tracks $C_{gd1}$ over process variations.

### Step 3 — Device type and cutoff check

Use a PMOS, with its gate on one input ($V_G\approx0\ \mathrm V$), its shorted source/drain on the opposite drain node ($V_S=V_D\approx-0.55\ \mathrm V$), and its body (n-well) tied to $V_{DD}=+1.65\ \mathrm V$:

$$
V_{SG}=V_S-V_G\approx(-0.55\ \mathrm V)-0\ \mathrm V=-0.55\ \mathrm V<|V_{tp}|=0.8\ \mathrm V,
$$

(equivalently, $V_{GS}=V_G-V_S\approx+0.55\ \mathrm V>V_{tp}=-0.8\ \mathrm V$). Thus the gate is above the source/drain and the PMOS is firmly off with no inversion layer; tying the n-well to $V_{DD}$ keeps both source/drain–body junctions reverse-biased ($V_{BS}=V_{BD}\approx+2.2\ \mathrm V$, which further increases $|V_{tp}|$ via body effect) and routes $C_{gb}$ to ac ground.

An NMOS with its gate on the input would have $V_{GS}=V_G-V_S\approx0\ \mathrm V-(-0.55\ \mathrm V)=+0.55$ V, only 50 mV below $V_{tn}=0.6$ V (neglecting body effect), too close to turning on. An NMOS connected the other way (gate on the −0.55-V drain node, source/drain on the 0-V input) would have $V_{GS}\approx-0.55$ V and stay off, but as a different device type its overlap capacitance would not track the PMOS $C_{gd1}$.

### Step 4 — Connection of each device

- $M_{n1}$ (PMOS, $W=38.5\ \mu$m, $L=1\ \mu$m): gate to $V_{i1}$; source and drain together to the drain of $M_2$.
- $M_{n2}$ (PMOS, $W=38.5\ \mu$m, $L=1\ \mu$m): gate to $V_{i2}$; source and drain together to the drain of $M_1$.
- Body: n-well to $V_{DD}$, like $M_1$–$M_2$.

An equivalent alternative is a full replica of $M_1$ ($W=77\ \mu$m, $L=1\ \mu$m, n-well to $V_{DD}$) with gate and source tied to the input and drain to the opposite drain: $C_{gs,\mathrm{ov}}$ is then shorted, leaving one overlap $C_{gd,\mathrm{ov}}=C_{ol}W=C_{gd1}$ between the two nodes, and with $V_{SG}=0\ \mathrm V$ and $V_{DG}=V_D-V_G\approx-0.55\ \mathrm V$ (both below $|V_{tp}|=0.8\ \mathrm V$) the device is firmly off.
