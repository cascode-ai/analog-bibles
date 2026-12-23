# Golden Solution - G169

## Reference answer

$-V_{SS} + 1.6\ \mathrm{V} \le V_{IC} \le V_{DD} - 1.4\ \mathrm{V}$ (symbolically $-V_{SS} + |V_t| + 3|V_{ov}| \le V_{IC} \le V_{DD} - |V_t| - 2|V_{ov}|$, requiring $V_{DD} + V_{SS} \ge 3.0\ \mathrm{V}$). The range is $V_{DD}+V_{SS} - 3.0$ V wide, much narrower than for the uncascoded two-stage op amp.

- Common source of $M_1$–$M_2$: $V_S = V_{IC} + |V_t| + |V_{ov}| = V_{IC} + 1.2$ V.
- Upper limit, $M_5$ active: $V_{DD} - V_S \ge |V_{ov}|$, so $V_{IC} \le V_{DD} - |V_t| - 2|V_{ov}| = V_{DD} - 1.4$ V.
- Lower limit, $M_{1A}$ active. $M_9$ ties the cascode gates to $V_S$ (with $|V_{GS9}| = |V_t| + 2|V_{ov}| = 1.4$ V, i.e. $|V_{ov9}| = 0.4$ V), so $M_1$ stays at the edge of saturation for every $V_{IC}$: its drain (the source of $M_{1A}$) is at $V_S - |V_{ov}| = V_{IC} + 1.0$ V. The drain of $M_{1A}$ is the top of the diode-connected cascode mirror $M_3$–$M_{3A}$: $-V_{SS} + 2(V_{tn} + V_{ov}) = -V_{SS} + 2.4$ V. $M_{1A}$ needs $V_{SD,1A} \ge 0.2$ V: $V_{IC} + 1.0 - (-V_{SS} + 2.4) \ge 0.2$, so $V_{IC} \ge -V_{SS} + 1.6$ V. (At this limit, $V_{G,A} = -V_{SS} + 1.4$ V, leaving ample headroom across $I_C$.)
- Right-hand branch ($M_2$/$M_{2A}$): with the second stage in its linear active region, the level shifter $M_{10}$ and output device $M_6$ set the quiescent first-stage output to $V_{o1} = -V_{SS} + V_{GS6} + V_{GS10} = -V_{SS} + 2.4$ V $= V_{D1A}$, so $M_2$/$M_{2A}$ impose the exact same limits (and $M_4$, $M_{4A}$ stay active). The cascode in series with the input pair costs the lower end of the range: the drains of $M_{1A}$ and $M_{2A}$ sit two $V_{GS}$ drops above $-V_{SS}$ while $M_1$ and $M_{1A}$ each need $|V_{ov}|$ across them.

## Grading notes

+2: both limits within ±0.05 V ($V_{DD} - 1.4$ V and $-V_{SS} + 1.6$ V), with the upper limit traced to $M_5$ staying active and the lower limit traced to $M_{1A}$ against the two diode drops ($2V_{tn} + 2V_{ov}$) of $M_3$–$M_{3A}$ (or equivalently $M_{2A}$ against $V_{o1} = -V_{SS} + V_{GS6} + V_{GS10}$) while $M_1$/$M_2$ are held at the edge of saturation by $M_9$. +1: correct upper limit and a lower limit off by one overdrive through a stated (but different) assumption, e.g. taking $V_{SD,1A} = 0$ (giving $-V_{SS} + 1.4$ V), or both limits numerically right with weak/incomplete justification of $M_9$ tracking. 0: only one of the two limits correct (e.g. upper limit right and lower limit wrong, or lower limit right and upper limit wrong). −2 (asserted as fact): giving the uncascoded circuit's lower limit ($-V_{SS} + V_{tn} - |V_{tp}| + V_{ov} = -V_{SS} + 0.2$ V), treating the load as a simple (non-cascode) mirror, or claiming the limits are independent of the cascodes.
