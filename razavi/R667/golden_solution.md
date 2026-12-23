# Golden Solution - R667

## Reference answer

$G_m$ must be scaled up by a factor of 4.
- With $kT/C$ noise only, halving the rms noise voltage requires $C \times 4$ ($v_{n,rms} = \sqrt{kT/C}$, so $\overline{v_n^2} = kT/C$ must drop by 4).
- The small-signal time constant $\tau \propto C/G_m$ stays the same only if $G_m$ rises by the same factor: $G_m \times 4$.

## Grading notes

- +2: $G_m \times 4$, with $C \times 4$ derived from the $kT/C$ noise requirement ($v_{n,rms} \propto \sqrt{kT/C}$).
- +1: $G_m \times 4$ with $C \times 4$ asserted rather than derived.
- 0: $v_{n,rms} = \sqrt{kT/C}$ (or $\overline{v_n^2} = kT/C$) written correctly but solved with an arithmetic slip (e.g., $C \times 2$), with $G_m$ then scaled by the same factor; or $C \times 4$ derived properly from $kT/C$ noise with the $G_m$ scaling left incomplete.
- -2 (asserted as fact): $G_m$ unchanged or reduced; or $C \times 2$ and hence $G_m \times 2$ asserted without the correct $kT/C$ relation (noise voltage treated as $\propto 1/C$, a wrong noise model).
