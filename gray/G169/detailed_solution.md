# Detailed solution - G169

Express every node voltage along the input path in terms of the input common-mode voltage $V_{IC}$ (with $V_{tn} = |V_{tp}| = |V_t| = 1$ V, $|V_{ov}| = 0.2$ V for every transistor except $M_9$, and body effect neglected), then require each device in the signal and bias paths to stay in the active (saturation) region, $|V_{DS}|\ge|V_{ov}|$. We analyze the left half ($M_1$, $M_{1A}$, $M_3$, $M_{3A}$) first and then verify that the right half ($M_2$, $M_{2A}$, $M_4$, $M_{4A}$, $M_{10}$, $M_{11}$, $M_6$) and the cascode bias branch ($M_9$, $I_C$) impose no tighter constraint.

### Step 1 — Node voltages of the input stage

With both inputs at $V_{IC}$, each p-channel input device carries half of the net input-pair tail current ($I_{D5}-I_C$) with $|V_{ov}|=0.2$ V, so its source-gate voltage is $V_{SG}=|V_{tp}|+|V_{ov}|=1.2$ V. The common source node of $M_1$, $M_2$, and $M_9$ is therefore

$$
V_S=V_{IC}+|V_{tp}|+|V_{ov}|=V_{IC}+1.2\ \mathrm V.
$$

$M_9$ has its source at $V_S$ and is diode-connected, so the cascode gate voltage $V_{G,A}=V_S-|V_{GS9}|$ moves with $V_S$. $I_C$ and the size of $M_9$ are chosen so that $M_1$ and $M_2$ sit at the edge of the active region, $V_{SD1}=V_{SD2}=|V_{ov}|=0.2$ V. The drains of $M_1$ and $M_2$ (the sources of $M_{1A}$ and $M_{2A}$) are then

$$
V_{D1}=V_{D2}=V_S-|V_{ov}|=V_{IC}+|V_{tp}|=V_{IC}+1.0\ \mathrm V .
$$

Because $V_{SG,1A}=|V_{tp}|+|V_{ov}|=1.2$ V, the cascode gate node sits at

$$
V_{G,A}=V_{D1}-V_{SG,1A}=V_{IC}-|V_{ov}|=V_{IC}-0.2\ \mathrm V = V_S - 1.4\ \mathrm V,
$$

so $M_9$ runs at $|V_{GS9}|=|V_{tp}|+2|V_{ov}|=1.4$ V, i.e., its own overdrive is $|V_{ov9}|=0.4$ V (explicitly allowed by the problem), and being diode-connected it is always active. As long as $M_5$ and $M_{1A}$/$M_{2A}$ remain active, $V_{G,A}$ and hence $V_{D1}$, $V_{D2}$ track $V_S$, so $M_1$ and $M_2$ never limit the range by themselves.

On the left side, the drain of $M_{1A}$ is the top of the diode-connected stack $M_3$–$M_{3A}$. Each n-channel diode carries the same current with $V_{GS}=V_{tn}+V_{ov}=1.2$ V, so

$$
V_{D1A}=-V_{SS}+V_{GS3}+V_{GS3A}=-V_{SS}+2(V_{tn}+V_{ov})=-V_{SS}+2.4\ \mathrm V .
$$

On the right side, the drain of $M_{2A}$ is the first-stage output node $V_{o1}$, which drives the source-follower level shifter $M_{10}$ (biased by $M_{11}$) and second-stage input device $M_6$. With the second stage in its linear active region ($M_6$ carrying $I_{D7}$ with $V_{ov}=0.2$ V and $M_{10}$ carrying $I_{D11}$ with $V_{ov}=0.2$ V, neglecting body effect), $V_{G6}=-V_{SS}+V_{GS6}=-V_{SS}+1.2$ V and

$$
V_{D2A}=V_{o1}=-V_{SS}+V_{GS6}+V_{GS10}=-V_{SS}+2(V_{tn}+V_{ov})=-V_{SS}+2.4\ \mathrm V = V_{D1A}.
$$

Both $V_{D1A}$ and $V_{D2A}$ are fixed at $-V_{SS}+2.4$ V, independent of $V_{IC}$.

### Step 2 — Upper limit set by the tail device $M_5$

$M_5$ has its source at $V_{DD}$ and its drain at $V_S$ (with $V_{G5}=V_{DD}-|V_{GS8}|=V_{DD}-1.2$ V). It stays active while $V_{SD5}\ge|V_{ov}|$:

$$
V_{DD}-(V_{IC}+|V_{tp}|+|V_{ov}|)\ge|V_{ov}|
\;\Rightarrow\;
V_{IC}\le V_{DD}-|V_t|-2|V_{ov}|=V_{DD}-1.4\ \mathrm V .
$$

### Step 3 — Lower limit set by $M_{1A}$/$M_{2A}$ and check of remaining devices

As $V_{IC}$ falls, the source of $M_{1A}$ ($V_{D1}=V_{IC}+1.0$ V) falls toward its fixed drain voltage $V_{D1A}=-V_{SS}+2.4$ V. $M_{1A}$ stays active while $V_{SD,1A}\ge|V_{ov}|$:

$$
(V_{IC}+1.0\ \mathrm V)-(-V_{SS}+2.4\ \mathrm V)\ge0.2\ \mathrm V
\;\Rightarrow\;
V_{IC}\ge -V_{SS}+1.6\ \mathrm V .
$$

Symbolically, with $V_{tn}=|V_{tp}|=|V_t|$ and $V_{ov}=|V_{ov}|$,

$$
V_{IC}\ge -V_{SS}+2(V_{tn}+V_{ov})+|V_{ov}|-|V_{tp}|=-V_{SS}+|V_t|+3|V_{ov}|.
$$

Because $V_{D2}=V_{D1}$ and $V_{D2A}=V_{o1}=V_{D1A}=-V_{SS}+2.4$ V, the right-side cascode $M_{2A}$ enters triode at the exact same lower limit $V_{IC}=-V_{SS}+1.6$ V. Checking the other devices across this range:

- $M_3$ and $M_{3A}$ are diode-connected and always active.
- On the right side, $V_{D4A}=V_{o1}=V_{G4A}=-V_{SS}+2.4$ V and $V_{D4}=V_{S4A}=V_{G4A}-V_{GS4A}=-V_{SS}+1.2$ V $=V_{G4}$, so $M_4$ and $M_{4A}$ remain active; $M_{11}$ has $V_{DS11}=V_{G6}-(-V_{SS})=1.2\ \mathrm V > 0.2$ V and also stays active.
- At the lower limit $V_{IC}=-V_{SS}+1.6$ V, the voltage across $I_C$ is $V_{G,A}-(-V_{SS})=(-V_{SS}+1.4\ \mathrm V)-(-V_{SS})=1.4$ V, well above the compliance voltage even if $I_C$ is realized with a transistor current sink.
- Whenever the supply rails allow a non-empty input range ($V_{DD}+V_{SS}\ge 3.0$ V), $M_{10}$ has $V_{DS10}=V_{DD}-(-V_{SS}+1.2\ \mathrm V)=V_{DD}+V_{SS}-1.2\ \mathrm V\ge 1.8\ \mathrm V > 0.2$ V and stays active.

### Step 4 — Common-mode input range

Combining the two limits:

$$
-V_{SS}+1.6\ \mathrm V\le V_{IC}\le V_{DD}-1.4\ \mathrm V,
$$

or $-V_{SS}+|V_t|+3|V_{ov}|\le V_{IC}\le V_{DD}-|V_t|-2|V_{ov}|$ (requiring $V_{DD}+V_{SS}\ge 3.0$ V). The range is $V_{DD}+V_{SS}-3.0$ V wide. For comparison, in the uncascoded two-stage op amp the drain of $M_1$ sits one diode drop above $-V_{SS}$ ($V_{D1}=-V_{SS}+V_{tn}+V_{ov}=-V_{SS}+1.2$ V), and $V_{SD1}\ge|V_{ov}|$ gives $V_{IC}\ge -V_{SS}+V_{tn}-|V_{tp}|+V_{ov}=-V_{SS}+0.2$ V. The cascode in series with the input pair raises the lower limit by $1.4$ V ($|V_t|+2|V_{ov}|$), because the drains of $M_{1A}$ and $M_{2A}$ sit one extra $V_{GS}$ drop ($1.2$ V) higher above $-V_{SS}$ while $M_{1A}$ requires an extra $|V_{ov}|$ ($0.2$ V) in series with $M_1$.
