# Golden Solution - G412

## Reference answer

DM load $C_{Ld} = C_2 = 0.5$ pF; CM load $C_{Lc} = 0$.

- With $\phi_1$ on, $C_1$ is connected between $V_{CM}$ and $V_{CSBIAS}$ and is disconnected from the outputs (switches $S_4$–$S_6$ open), so only the two $C_2$ capacitors load the outputs: $V_{o1}$–$C_2$–node $V_{cmc}$–$C_2$–$V_{o2}$.
- DM: node $V_{cmc}$ lies on the axis of symmetry and is an ac ground, so each output sees $C_2 = 0.5$ pF.
- CM: node $V_{cmc}$ has no other path (the CMC input draws no current), so it simply follows $v_{oc}$ and $C_2$ carries no CM current: $C_{Lc} = 0$.

## Grading notes

+2: DM $C_{Ld} = 0.5$ pF and CM $C_{Lc} = 0$, with clear reasoning ($C_1$ disconnected because $S_4$–$S_6$ are open; $V_{cmc}$ is an ac ground in DM and floating with zero current in CM). +1: both values right with sketchy or incomplete reasoning; or one mode right under the stated passive half-circuit definition and the other differing only by an explicitly stated alternative convention/assumption (specifically, DM 0.5 pF with CM $\approx C_2 = 0.5$ pF via an explicitly explained Miller / driven-$V_{cmc}$ argument with $|a_{cmc}| \gg 1$, or CM 0 with DM given as $C_2/2 = 0.25$ pF explicitly identified as the differential output-to-output capacitance rather than the half-circuit capacitance to ground). 0: only one mode right (the other mode omitted, hedged, or wrong from a minor slip, without falling into the alternative-convention cases in +1 or the fundamental errors in −2). −2 (asserted as fact): $C_1$ included in the $\phi_1$ load (0.6 pF), DM half-circuit load asserted as 0.25 pF (two $C_2$ in series treated as the DM half-circuit load), or CM load 0.5 pF claimed from the passive network (e.g., treating $V_{cmc}$ as an ac ground in CM).
