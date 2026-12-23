# Detailed solution - G170

Build the complementary version of the first stage, then find the output limits by requiring the two devices stacked on each side of the output node to stay active, $|V_{DS}|\ge|V_{ov}|$. The lower limit depends on $V_{IC}$, so the swing is maximized by putting $V_{IC}$ as low as the tail device allows.

### Step 1 — The circuit

- Tail: n-channel $M_5$ from $-V_{SS}$ to the common-source node S, biased as a current source sinking $I_{D5}=I_{D1}+I_{D2}+I_C$.
- Input pair: n-channel $M_1$, $M_2$ with sources at S and gates at the two inputs.
- Cascodes: n-channel $M_{1A}$, $M_{2A}$ on the drains of $M_1$, $M_2$. Their common gate GA is the drain of the diode-connected n-channel $M_9$, whose source is at S and which is fed by $I_C$ from $V_{DD}$, so $V_{GA}=V_S+V_{GS9}$. To hold $M_1$, $M_2$ at the edge of the active region ($V_{DS1}=V_{DS2}=V_{ov}$), we need $V_{S,1A}=V_{S,2A}=V_S+V_{ov}$ and thus $V_{GA}=V_S+V_{ov}+(V_t+V_{ov})=V_S+V_t+2V_{ov}$, i.e. $V_{GS9}=V_t+2V_{ov}=1.4\ \mathrm{V}$ ($V_{ov9}=2V_{ov}=0.4\ \mathrm{V}$, which is why $M_9$ is exempt from $|V_{ov}|=0.2\ \mathrm{V}$).
- Load: p-channel high-swing cascode mirror at $V_{DD}$. $M_3$, $M_4$ (sources at $V_{DD}$) have their gates at the mirror input node X (the drain of $M_{3A}$ and $M_{1A}$), so $V_X=V_{DD}-|V_t|-|V_{ov}|=V_{DD}-1.2\ \mathrm{V}$. $M_{3A}$, $M_{4A}$ have their gates at a separate bias $V_{BP}=V_{DD}-|V_t|-2|V_{ov}|=V_{DD}-1.4\ \mathrm{V}$ so that $M_3$, $M_4$ sit at $V_{SD}=|V_{ov}|=0.2\ \mathrm{V}$. On the input side, $V_{SD,3A}=(V_{DD}-0.2\ \mathrm{V})-(V_{DD}-1.2\ \mathrm{V})=|V_t|=1.0\ \mathrm{V}\ge|V_{ov}|$, confirming $M_{3A}$ stays active.
- Output: the node joining the drains of $M_{2A}$ and $M_{4A}$.

![Telescopic-cascode op amp with n-channel input pair, high-swing p-channel cascode mirror, and output swing vs. common-mode input](/q/G170/solution-01.svg)

### Step 2 — Upper output limit

The high-swing bias puts the source of $M_{4A}$ at $V_{D4}=V_{DD}-|V_{ov}|=V_{DD}-0.2\ \mathrm{V}$. $M_{4A}$ stays active while $V_{SD,4A}\ge|V_{ov}|$:

$$
V_O\le V_{DD}-|V_{ov}|-|V_{ov}|=V_{DD}-2|V_{ov}|=V_{DD}-0.4\ \mathrm{V} .
$$

No threshold appears, because the mirror's gate-source drop is not in the output path; this limit is independent of $V_{IC}$.

### Step 3 — Lower output limit as a function of $V_{IC}$

With both inputs at $V_{IC}$ (and body effect ignored), each input device conducts with $V_{GS}=V_t+V_{ov}=1.2\ \mathrm{V}$, so

$$
V_S=V_{IC}-V_t-V_{ov}=V_{IC}-1.2\ \mathrm{V} .
$$

$M_9$ and $I_C$ hold $M_1$ and $M_2$ at the edge of the active region for any $V_{IC}$ (with $V_{GA}=V_S+1.4\ \mathrm{V}=V_{IC}+0.2\ \mathrm{V}$), so the source of $M_{2A}$ is $V_{D2}=V_S+V_{ov}=V_{IC}-V_t=V_{IC}-1.0\ \mathrm{V}$. $M_{2A}$ stays active while $V_{DS,2A}\ge V_{ov}$:

$$
V_O\ge V_{IC}-1.0\ \mathrm{V}+0.2\ \mathrm{V}=V_{IC}-V_t+V_{ov}=V_{IC}-0.8\ \mathrm{V} .
$$

The output range is therefore $V_{IC}-0.8\ \mathrm{V}\le V_O\le V_{DD}-0.4\ \mathrm{V}$, giving a peak-to-peak swing of

$$
\Delta V_O(V_{IC})=(V_{DD}-2|V_{ov}|)-(V_{IC}-V_t+V_{ov})=V_{DD}-V_{IC}+V_t-3|V_{ov}|=V_{DD}-V_{IC}+0.4\ \mathrm{V},
$$

which grows linearly as $V_{IC}$ falls.

### Step 4 — Optimum common-mode input and resulting swing

$V_{IC}$ cannot fall indefinitely: the tail device $M_5$ needs $V_{DS5}=V_S-(-V_{SS})=V_S+V_{SS}\ge V_{ov}$, i.e.

$$
V_{IC}-V_t-V_{ov}+V_{SS}\ge V_{ov}
\;\Rightarrow\;
V_{IC}\ge -V_{SS}+V_t+2V_{ov}=-V_{SS}+1.4\ \mathrm{V} .
$$

For completeness, the upper bound on $V_{IC}$ is set by $M_{1A}$ against node X ($V_X=V_{DD}-1.2\ \mathrm{V}$): $V_{DS,1A}=V_X-V_{D1}=(V_{DD}-1.2\ \mathrm{V})-(V_{IC}-1.0\ \mathrm{V})\ge 0.2\ \mathrm{V}$, giving $V_{IC}\le V_{DD}-2|V_{ov}|=V_{DD}-0.4\ \mathrm{V}$ (which lies above the lower bound whenever $V_{DD}+V_{SS}\ge 1.8\ \mathrm{V}$ and does not restrict the maximum swing).

The optimum is therefore the lowest allowed value, $V_{IC}=-V_{SS}+1.4\ \mathrm{V}$. Then the minimum output is

$$
V_{O,\min}=-V_{SS}+1.4\ \mathrm{V}-0.8\ \mathrm{V}=-V_{SS}+0.6\ \mathrm{V},
$$

which is just one overdrive across each of $M_5$, $M_2$ and $M_{2A}$. The output range is $-V_{SS}+0.6\ \mathrm{V}\le V_O\le V_{DD}-0.4\ \mathrm{V}$, a peak-to-peak swing of

$$
\Delta V_{O,\max}=(V_{DD}-0.4\ \mathrm{V})-(-V_{SS}+0.6\ \mathrm{V})=V_{DD}+V_{SS}-5|V_{ov}|=V_{DD}+V_{SS}-1.0\ \mathrm{V},
$$

five overdrives less than the total supply. For example, ±1.5 V supplies give $V_{IC,\mathrm{opt}}=-0.1\ \mathrm{V}$, $-0.9\ \mathrm{V}\le V_O\le 1.1\ \mathrm{V}$, and 2.0 V peak-to-peak swing.
