# Detailed solution - G424

The CM input range is bounded below by the tail transistors leaving the active (saturation) region and above by the input transistors leaving saturation. Compute the overdrives from the square law, find the tail-node voltage for the lower limit, and find the folding-node voltage (the drain of $M_1$), set by the cascode $M_{1A}$ (while verifying that $M_{11}$ and $M_{12}$ remain active), for the upper limit. Only $V_{t1}=V_{t2}$ changes; all other device parameters and bias currents remain as in the original design.

### Step 1 — Overdrive voltages

In the active (saturation) region with square-law behavior and no body effect, $|I_D|=\tfrac12k'(W/L_{\text{eff}})|V_{ov}|^2$, where each transistor consists of $m$ parallel unit devices with $W/L_{\text{eff}}=m\cdot(40\ \mu\mathrm m/0.3\ \mu\mathrm m)=(400/3)m\approx133.3m$. Hence $|V_{ov}|=\sqrt{2|I_D|/[k'(400/3)m]}$:

$$
V_{ov1}=\sqrt{\frac{2(2.0\ \mathrm{mA})}{(170\ \mu\mathrm{A/V^2})(10)(400/3)}}=\sqrt{\frac{3}{170}}\ \mathrm V\approx 0.1328\ \mathrm V\quad(\approx 0.133\ \mathrm V),
$$

$$
|V_{ov1A}|=\sqrt{\frac{2(2.4\ \mathrm{mA})}{(45\ \mu\mathrm{A/V^2})(24)(400/3)}}=\sqrt{\frac{1}{30}}\ \mathrm V\approx 0.1826\ \mathrm V\quad(\approx 0.183\ \mathrm V).
$$

Keeping unrounded intermediate values for subsequent sums gives the following overdrives:

| Device | $m$ | $\lvert I_D\rvert$ | $k'$ | $\lvert V_{ov}\rvert$ |
|---|---|---|---|---|
| $M_1$, $M_2$ | 10 | 2.0 mA | 170 μA/V² | 0.1328 V (≈ 0.133 V) |
| $M_5$, $M_6$ | 10 | 2.0 mA | 170 μA/V² | 0.1328 V (≈ 0.133 V) |
| $M_{1A}$, $M_{2A}$ | 24 | 2.4 mA | 45 μA/V² | 0.1826 V (≈ 0.183 V) |
| $M_{11}$, $M_{12}$ | 44 | 4.4 mA | 45 μA/V² | 0.1826 V (≈ 0.183 V) |

### Step 2 — Lower limit: tail devices at the edge of saturation

Under a common-mode input $V_{i1}=V_{i2}=V_{IC}$, the tail node sits one $V_{GS1}$ below the input: $V_{\text{tail}}=V_{IC}-V_{t1}-V_{ov1}$. The two parallel tail transistors $M_5$ and $M_6$ (sources at ground) have identical $m=10$ and $I_D=2.0\ \text{mA}$, so they share the same overdrive $V_{ov5}=V_{ov6}=0.1328\ \text{V}$ and remain active while $V_{\text{tail}}\ge V_{ov5}$:

$$
V_{IC(\min)}=V_{t1}+V_{ov1}+V_{ov5}=0.3\ \mathrm V+0.1328\ \mathrm V+0.1328\ \mathrm V\approx 0.566\ \mathrm V\approx 0.57\ \mathrm V.
$$

### Step 3 — Upper limit: input transistors at the edge of saturation

The drain of $M_1$ is the folding node, connected to the drain of $M_{11}$ and the source of the PMOS cascode $M_{1A}$ (KCL: $I_{D11}=4.4\ \text{mA}=I_{D1}+I_{D1A}=2.0\ \text{mA}+2.4\ \text{mA}$). With $M_{1A}$ active, its source sits one $|V_{GS1A}|$ above its gate $V_{BiasC}=1.0\ \text{V}$:

$$
V_{D1}=V_{S1A}=V_{BiasC}+|V_{t1A}|+|V_{ov1A}|=1.0\ \mathrm V+0.50\ \mathrm V+0.1826\ \mathrm V\approx 1.683\ \mathrm V.
$$

Check that the upper PMOS current sources $M_{11}$ and $M_{12}$ remain active at this folding-node voltage:

$$
V_{SD11}=V_{DD}-V_{S1A}=2.0\ \mathrm V-1.6826\ \mathrm V\approx 0.317\ \mathrm V>|V_{ov11}|\approx 0.183\ \mathrm V,
$$

so $M_{11}$ and $M_{12}$ stay well inside saturation and hold $V_{D1}$ fixed while $M_1$ and $M_2$ remain active. $M_1$ stays active while $V_{DS1}\ge V_{ov1}=V_{GS1}-V_{t1}$, i.e., while $V_{G1}\le V_{D1}+V_{t1}$:

$$
V_{IC(\max)}=V_{D1}+V_{t1}=1.6826\ \mathrm V+0.3\ \mathrm V\approx 1.983\ \mathrm V\approx 1.98\ \mathrm V.
$$

### Step 4 — Result and comparison

$$
0.57\ \mathrm V\le V_{IC}\le 1.98\ \mathrm V\qquad(0.566\ \mathrm V\le V_{IC}\le 1.983\ \mathrm V).
$$

With the original $V_{t1}=0.50\ \text{V}$ the same expressions give $0.766\ \text{V}\approx 0.77\ \text{V}$ to $2.183\ \text{V}\approx 2.18\ \text{V}$. Lowering the input-pair threshold by $0.2\ \text{V}$ shifts the whole range down by $0.2\ \text{V}$ without changing its width ($1.9826-0.5657\approx 1.417\ \text{V}\approx 1.42\ \text{V}$); the upper end now drops from above $V_{DD}$ to just below $V_{DD}=2\ \text{V}$, while the lower end moves closer to ground.
