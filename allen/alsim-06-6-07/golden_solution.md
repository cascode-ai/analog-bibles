# Golden Solution - alsim-06-6-07

## Reference answer

Form $\mathrm{PSRR} = A_v/A_{dd}$ (or $A_v/A_{ss}$) as the ratio of two outputs driven by the same ac source:
- Op amp 1 (differential gain $A_v$): differential ac input $v$, quiet supplies, dc operating point stabilized by an ac-open feedback path (large $L_F$/$C_F$ or $R_F$/$C_F$), giving $v_{o1} = A_v(j\omega)\,v$.
- Op amp 2 (identical, same load and dc stabilization): inputs at ac ground, ac source $v$ in series with $V_{DD}$ (for PSRR⁺) or $V_{SS}$ (for PSRR⁻), giving $v_{o2} = A_{dd}(j\omega)\,v$ (or $A_{ss}(j\omega)\,v$).
- $\mathrm{PSRR}^+(j\omega) = v_{o1}/v_{o2}$ (plot `V(o1)/V(o2)` or `VDB(o1) - VDB(o2)`); repeat with the source in series with $V_{SS}$ for PSRR⁻. The dc-stabilizing networks must be identical so that they do not bias the comparison.
- Expected result for a Miller-compensated two-stage op amp: which rail degrades early depends on the polarity of the second stage, because once $C_c$ becomes effective it shorts the gate and drain of the second-stage amplifying transistor, making the output track that transistor's reference rail at 20 dB/decade toward $\approx 0$ dB near $GB$, while the opposite rail's PSRR stays flat to a much higher frequency (typically tens of kHz):
  - For an n-channel-input op amp with a **p-channel second stage** (referenced to $V_{DD}$): PSRR⁺ falls from a few hundred Hz at 20 dB/decade toward $\approx 0$ dB near $GB$, while PSRR⁻ stays flat to tens of kHz.
  - For a p-channel-input op amp with an **n-channel second stage** (referenced to $V_{SS}$), the roles reverse: in the two-stage op amp simulated in the detailed solution ($C_c = 6$ pF, $C_L = 20$ pF, $GB \approx 1.5$ MHz), PSRR⁺ starts at $\approx 70$ dB (69.9 dB at dc), stays flat to $\approx 11.4$ kHz (−3 dB), and is still $\approx 28$ dB (27.6 dB) at $GB$ (crossing 0 dB near 43 MHz), whereas PSRR⁻ starts higher at $\approx 81$ dB (81.4 dB at dc), falls from $\approx 150$ Hz at 20 dB/decade, and reaches $\approx 1.4$ dB at $GB$ (0 dB near 1.7 MHz).

## Grading notes

A correct answer configures one op amp for $A_v$ and an identical one for the supply gain (ripple in series with $V_{DD}$, then $V_{SS}$), both biased in the linear region with the same load and identical ac-open dc-stabilizing networks, and forms the ratio $v_{o1}/v_{o2} = A_v/A_{dd}$ (or $A_v/A_{ss}$). A correct simulation agrees within a few dB with the reciprocal of the direct (follower) configuration below $GB$ (above $GB$, the direct follower method breaks down because $|A_v| \gg 1$ no longer holds, while the ratio method stays valid). For a Miller-compensated two-stage op amp, the early 20-dB/decade roll-off belongs to the rail referenced by the second-stage amplifying transistor (PSRR⁺ for a p-channel second stage; PSRR⁻ for an n-channel second stage). Treating PSRR as $A_{dd}/A_v$, or using a configuration whose output saturates, is wrong.
