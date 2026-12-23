# Detailed solution - G417

To find the linear output swing limits, we first check the dc operating region of the input stage at $V_{ic} = 0\ \mathrm{V}$ and then determine the maximum and minimum output voltages at which all output-stage transistors remain in saturation. Each output node ($V_{o1}$ and $V_{o2}$) connects only to the drain of a PMOS mirror output transistor above it and the drain of an NMOS current sink below it. Under the constant-overdrive ($|V_{ov}| = 0.2\ \mathrm{V}$) hand-analysis model (neglecting channel-length modulation and small bias shifts), each output can swing until either output transistor reaches the saturation-triode boundary $|V_{DS}| = |V_{ov}|$.

### Step 1 — Quiescent operating-region check for the input stage

With $V_{ic} = 0\ \mathrm{V}$, $V_{tn} = -V_{tp} = 0.6\ \mathrm{V}$, $|V_{ov}| = 0.2\ \mathrm{V}$, and $\gamma = 0$ (no body effect on $M_1$ and $M_2$), the input pair has $V_{GS1} = V_{GS2} = V_{tn} + V_{ov1} = 0.6\ \mathrm{V} + 0.2\ \mathrm{V} = 0.8\ \mathrm{V}$, placing the common source node at

$$
V_{S1,2} = V_{D5} = V_{ic} - V_{GS1} = 0\ \mathrm{V} - 0.8\ \mathrm{V} = -0.8\ \mathrm{V}.
$$

Thus the tail current source $M_5$ has $V_{DS5} = V_{D5} - (-V_{SS}) = -0.8\ \mathrm{V} - (-1.65\ \mathrm{V}) = 0.85\ \mathrm{V} > V_{ov5} = 0.2\ \mathrm{V}$ and is well in saturation.

The diode-connected PMOS loads $M_3$ and $M_4$ (which remain saturated whenever conducting) have $V_{SG3} = V_{SG4} = |V_{tp}| + |V_{ov3}| = 0.6\ \mathrm{V} + 0.2\ \mathrm{V} = 0.8\ \mathrm{V}$, setting their drain/gate nodes to

$$
V_{D3} = V_{G3} = V_{D4} = V_{G4} = V_{DD} - V_{SG3} = 1.65\ \mathrm{V} - 0.8\ \mathrm{V} = +0.85\ \mathrm{V}.
$$

Hence $M_1$ and $M_2$ have $V_{DS1} = V_{DS2} = V_{D3} - V_{S1,2} = 0.85\ \mathrm{V} - (-0.8\ \mathrm{V}) = 1.65\ \mathrm{V} > V_{ov1} = 0.2\ \mathrm{V}$, confirming that the entire input stage is well in saturation. Similarly, the NMOS output current sinks $M_7$ and $M_9$ are biased by $V_{B2} = -V_{SS} + V_{tn} + V_{ov7} = -1.65\ \mathrm{V} + 0.6\ \mathrm{V} + 0.2\ \mathrm{V} = -0.85\ \mathrm{V}$.

### Step 2 — Upper output swing limit

For $V_{o1}$, PMOS $M_6$ has its source at $V_{DD}$ and its gate tied to $V_{G6} = V_{D4} = V_{DD} - |V_{tp}| - |V_{ov4}|$ (with $|V_{ov6}| = |V_{ov4}| = 0.2\ \mathrm{V}$ for the 1:1 mirror); by symmetry, $M_8$ has the same bias for $V_{o2}$. A PMOS transistor stays saturated while $V_{SD} \ge V_{SG} - |V_{tp}| = |V_{ov}|$, equivalently $V_D \le V_G + |V_{tp}|$:

$$
V_{o(\max)} = V_{G6} + |V_{tp}| = \big(V_{DD} - |V_{tp}| - |V_{ov6}|\big) + |V_{tp}| = V_{DD} - |V_{ov6}| = 1.65\ \mathrm{V} - 0.2\ \mathrm{V} = +1.45\ \mathrm{V}.
$$

Note that $|V_{tp}|$ cancels identically: $M_6$ (and $M_8$) remains saturated as long as $V_o$ stays at least one overdrive $|V_{ov}|$ below $V_{DD}$, not one $|V_{GS}|$ below $V_{DD}$.

### Step 3 — Lower output swing limit

For $V_{o1}$, NMOS $M_7$ has its source at $-V_{SS}$ and its gate at $V_{B2} = -V_{SS} + V_{tn} + V_{ov7}$ (and identically for $M_9$ at $V_{o2}$). An NMOS transistor stays saturated while $V_{DS} \ge V_{GS} - V_{tn} = V_{ov}$, equivalently $V_D \ge V_G - V_{tn}$:

$$
V_{o(\min)} = V_{B2} - V_{tn} = \big(-V_{SS} + V_{tn} + V_{ov7}\big) - V_{tn} = -V_{SS} + V_{ov7} = -1.65\ \mathrm{V} + 0.2\ \mathrm{V} = -1.45\ \mathrm{V}.
$$

Again $V_{tn}$ cancels identically, leaving only one overdrive above $-V_{SS}$.

### Step 4 — Why the input stage does not limit the swing

Unlike a simple differential pair where the outputs sit directly at the drains of $M_1$ and $M_2$, here $V_{o1}$ and $V_{o2}$ connect to no terminal (drain, gate, or source) of $M_1$, $M_2$, or $M_5$. Because the op amp has high open-loop voltage gain, driving the outputs across their full linear range requires only a small differential input $v_{id}$; in the constant-$|V_{ov}|$ approximation (neglecting channel-length modulation), the mirror-node voltages $V_{D3}$ and $V_{D4}$ stay near $+0.85\ \mathrm{V}$ and all input-stage devices remain safely in saturation throughout the swing. Thus only the two output transistors set the limits, and each output swings from $-1.45\ \mathrm{V}$ to $+1.45\ \mathrm{V}$.

### Step 5 — DC CM output voltage for maximum symmetric swing

For the largest symmetric swing on both outputs, the dc CM output level $V_{OC}$ must sit midway between the upper and lower limits:

$$
V_{OC} = \frac{V_{o(\max)} + V_{o(\min)}}{2} = \frac{1.45\ \mathrm{V} + (-1.45\ \mathrm{V})}{2} = 0\ \mathrm{V}.
$$

Each output then swings symmetrically by $\pm 1.45\ \mathrm{V}$ about $0\ \mathrm{V}$, giving a peak differential output of

$$
V_{od(\mathrm{peak})} = V_{o1(\max)} - V_{o2(\min)} = 1.45\ \mathrm{V} - (-1.45\ \mathrm{V}) = 2.9\ \mathrm{V}
$$

(i.e., $5.8\ \mathrm{V}$ peak-to-peak differential swing).
