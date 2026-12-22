# Golden Solution - R059

## Reference answer

$\Delta V_{GS} \approx 90$ mV per decade; $g_m \approx 0.26$ mS (256 µS).
- $I_2/I_1 = \exp(\Delta V_{GS}/\zeta V_T) = 10$, so $\Delta V_{GS} = \zeta V_T\ln 10 = 1.5 \times 26\ \mathrm{mV} \times 2.303 \approx 89.8$ mV (86 mV with $V_T$ = 25 mV).
- $g_m = \partial I_D/\partial V_{GS} = I_D/(\zeta V_T) = 10\ \mu\mathrm{A}/(1.5 \times 26\ \mathrm{mV}) \approx 256\ \mu$S (≈ 1/3.9 kΩ; 267 µS with $V_T$ = 25 mV).

## Grading notes

The two parts have equal weight on the −2 to +2 scale. Accept $V_T$ between 25 and 26 mV: $\Delta V_{GS}$ in 86–90 mV and $g_m$ in 256–267 µS (±3% beyond that range).

- +2: Both parts correct within tolerance using valid subthreshold relations (whether written with $\zeta V_T$ and $\ln 10$ or an equivalent form such as $\zeta \times 60$ mV/decade).
- +1: Both parts use the correct subthreshold relations, with one result within tolerance and a minor arithmetic, rounding, or unit-conversion slip in the other.
- 0: One part correct and the other missing or wrong (outside the +1 and −2 cases), or both parts use the correct subthreshold relations with arithmetic or unit-conversion slips in both.
- −2 (asserted as fact): $\zeta$ omitted or inverted (e.g., 60 mV/decade, 40 mV/decade, or $g_m = I_D/V_T \approx 385\ \mu\mathrm{S}$), $\ln 10$ omitted (39 mV), or a square-law $g_m$ formula used in subthreshold.
