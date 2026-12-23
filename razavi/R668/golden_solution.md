# Golden Solution - R668

## Reference answer

The tail current doubles ($I_{SS} \times 2$) and the aspect ratio rises by a factor of 8 ($W/L \times 8$, i.e., $W \times 8$ at the same $L$). The op-amp power $V_{DD}I_{SS}$ stays unchanged.
- Halving the rms $kT/C$ noise voltage ($v_{n,\mathrm{rms}} = \sqrt{kT/C}$) requires reducing $\overline{v_n^2} = kT/C$ to $1/4$ of its original value, so $C \times 4$; keeping the small-signal time constant $C/G_m$ unchanged then requires $G_m = g_{m1} \times 4$.
- From the square-law saturation relation $g_m = 2I_D/(V_{GS}-V_{TH})$ with the overdrive voltage $V_{ov} = V_{GS}-V_{TH}$ halved: $I_D = g_m V_{ov}/2$ scales by $4 \times \tfrac{1}{2} = 2$, so the tail current $I_{SS} = 2I_D$ scales as $I_{SS} \times 2$.
- From $g_m = \mu C_{ox}(W/L)V_{ov}$ (fixed $\mu C_{ox}$ and $L$): $W/L = g_m/(\mu C_{ox}V_{ov})$ scales by $4/(1/2) = 8$, so $W \times 8$. Check: $I_D = \tfrac{1}{2}\mu C_{ox}(W/L)V_{ov}^2$ scales by $8 \times \tfrac{1}{4} = 2$. ✓
- Power: $(V_{DD}/2)(2I_{SS}) = V_{DD}I_{SS}$, unchanged (for a single-stage op amp whose supply current scales with $I_{SS}$). The $8\times$ wider input devices also bring $\approx 8\times$ larger gate capacitance, which loads the circuit and slightly reduces the feedback factor.

## Grading notes

- +2: $I_{SS} \times 2$ and $W/L \times 8$ ($W \times 8$ at fixed $L$), derived from $C \times 4$ (halved rms $kT/C$ noise voltage), $G_m \times 4$ (constant $C/G_m$), and the square-law relations with halved overdrive. Noting unchanged power is a plus.
- +1: one of the two scaling factors ($I_{SS}$ or $W/L$) right and the other off by an algebraic/arithmetic slip (while keeping the correct scaling direction); or both final factors right with thin/incomplete derivation (e.g., $C \times 4$ or $G_m \times 4$ asserted rather than derived).
- 0: correct $kT/C$, $C/G_m$, and square-law relations set up (including the halved overdrive), but both final scaling factors wrong through algebraic/arithmetic slips; or $C \times 4$ and $G_m \times 4$ derived properly without completing the $I_{SS}$ and $W/L$ scaling.
- -2 (asserted as fact): $I_{SS} \times 4$ with $W/L \times 4$ (ignoring the halved overdrive); scaling $I_{SS}$ or $W$ downward along with the supply (wrong scaling direction); taking $G_m$ as unchanged; or asserting $C \times 2$ without the $\sqrt{kT/C}$ relation (wrong noise model) and propagating it to both answers.
