# Golden Solution - R060

## Reference answer

### Negative $V_D$

The labeled drain becomes the effective source. The triode channel current reverses and grows as the gate drive $1.5\,\mathrm V-V_D$ increases and weak forward body bias lowers $V_{TH}$.

The drain–bulk junction is forward-biased for $V_D<0$. Its current grows exponentially, and whether it dominates depends on geometry and temperature. Strong injection can trigger CMOS latch-up if a parasitic path exists.

### Positive $V_{sub}$

For ordinary fixed $V_D>0$, weak forward body bias lowers $V_{TH}$ and increases channel current. If $0.8\,\mathrm V<V_D<1.5\,\mathrm V-V_{TH}(V_{sub})$, saturation gives way to triode. At $V_D=0$, channel current stays zero. For $V_D<0$, the labeled drain remains the effective source.

The source–bulk junction is forward-biased for $V_{sub}>0$, and the drain–bulk junction is forward-biased for $V_{sub}>V_D$. When $V_D=0$, both become forward-biased together. With suitable bias, injected carriers can add a lateral bipolar current.

## Grading notes

The two cases have equal weight.

- +2: Explains effective source–drain reversal, the direction and growth of reverse channel current, the threshold trend under weak forward body bias, and the exact junction-polarity conditions. Distinguishes junction current from channel current and describes bipolar collection/latch-up conditionally. No particular empirical turn-on voltage is required.
- +1: Both experiments substantially correct with one junction or current-direction effect missing.
- 0: Only one experiment is correct.
- −2 (asserted as fact): Negative $V_D$ necessarily cuts the channel off, positive body bias increases threshold, or the relevant junction remains reverse biased. A justified $\lambda=0$ illustration is acceptable; do not treat an empirical 0.6 V as exact or mandatory.
