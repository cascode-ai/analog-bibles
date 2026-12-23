# Golden Solution - G413

## Reference answer

DM load $C_{Ld} = C_1 + C_2 = 0.6$ pF; CM load $C_{Lc} = 0$.

- With $\phi_2$ on, $S_4$ and $S_6$ connect the outer plates of the two $C_1$ capacitors to $V_{o1}$ and $V_{o2}$, and $S_5$ connects their common node to $V_{cmc}$ (while $S_1$–$S_3$ are open). So each $C_1$ is in parallel with the corresponding $C_2$ between an output and the $V_{cmc}$ node.
- DM: $V_{cmc}$ node is an ac ground → each output sees $C_1 + C_2 = 0.6$ pF.
- CM: the $V_{cmc}$ node floats with $v_{oc}$ (no other connection), so no CM current flows: $C_{Lc} = 0$.
- The larger DM load in $\phi_2$ is why increasing $C_1$ (to reduce switch charge-injection offset) costs extra output loading.

## Grading notes

+2: DM $C_{Ld} = 0.6$ pF and CM $C_{Lc} = 0$, with clear reasoning ($S_4$–$S_6$ closed and $S_1$–$S_3$ open place each $C_1$ in parallel with $C_2$; $V_{cmc}$ is an ac ground in DM and floating with zero current in CM). +1: both values right with sketchy or incomplete reasoning; or one mode right under the stated passive half-circuit definition and the other differing only by an explicitly stated alternative convention/assumption (specifically, DM 0.6 pF with CM $\approx C_1 + C_2 = 0.6$ pF via an explicitly explained Miller / driven-$V_{cmc}$ argument with $|a_{cmc}| \gg 1$, or CM 0 with DM given as $(C_1 + C_2)/2 = 0.3$ pF explicitly identified as the differential output-to-output capacitance rather than the half-circuit capacitance to ground). 0: only one mode right (the other mode omitted, hedged, or wrong from a minor slip, without falling into the alternative-convention cases in +1 or the fundamental errors in −2). −2 (asserted as fact): DM 0.5 pF ($C_1$ omitted although connected), $C_1$ placed in series with $C_2$ (e.g., $\approx 0.083$ pF), DM half-circuit load asserted as 0.3 pF (two $C_1 + C_2$ branches in series treated as the DM half-circuit load), or CM load 0.6 pF claimed from the passive network (e.g., treating $V_{cmc}$ as an ac ground in CM).
