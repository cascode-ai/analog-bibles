# Golden Solution - alsim-04-3-07

## Reference answer

Expected: $i_{OUT}$ ≈ 10 µA (within about 1–3%; 10.19 µA at $v_{OUT}$ = 2 V in LEVEL 3) for [Fig. 1], clearly closer to 10 µA than the result for [Fig. 2] (≈ 7.6 µA at $v_{OUT}$ = 2 V in LEVEL 3, about 24% low; 7.4–8.0 µA over $v_{OUT}$ = 0.5–5 V), because M3 and M1 now have matched terminal conditions.

- In [Fig. 1] the extra 4/1 device (gate at $V_T + 2V_{ON}$ ≈ 1.13 V) carries the same 10 µA as M2 and has the same gate voltage, so it holds M3's drain at nearly the same voltage as M1's drain ($V_{DS3} \approx V_{DS1}$ ≈ 0.17–0.21 V in hand/LEVEL-1 estimates; 0.226 V and 0.262 V at $v_{OUT}$ = 2 V in LEVEL 3). The loop through M3's gate sets $V_{GS3}$ to whatever gives exactly 10 µA at that $V_{DS}$ (≈ 0.918 V in a LEVEL-1 estimate with body effect, even if both are at the edge of or slightly in triode; 0.856 V in LEVEL 3), and M1, with identical $V_{GS}$ and nearly identical $V_{DS}$, copies it: $i_{OUT}$ ≈ 10 µA (10.06 µA in LEVEL 1 and 10.19 µA in LEVEL 3 at $v_{OUT}$ = 2 V; exactly 10 µA near $v_{OUT} \approx 0.86$ V where $V_{DS2} = V_{DS5}$), cancelling channel-length modulation and DIBL to first order regardless of the triode/saturation boundary.
- In [Fig. 2], M3 is diode-connected ($V_{DS3}$ ≈ 0.91 V in LEVEL 1, 0.830 V in LEVEL 3) while M1 sits at a much lower drain voltage ($V_{DS1}$ ≈ 0.18–0.21 V in LEVEL 1, 0.282 V in LEVEL 3), so λ, DIBL (ETA, which raises M1's threshold by ≈ 20 mV relative to M3 in LEVEL 3) and the near-triode operation of M1 pull $i_{OUT}$ well below 10 µA (self-consistent LEVEL-1 estimate ≈ 9.5 µA; LEVEL-3 ≈ 7.6 µA at $v_{OUT}$ = 2 V).
- The output resistance and minimum output voltage stay those of the high-swing cascode ($V_{OUT}(\min)$ ≈ $2V_{ON}$ ≈ 0.4 V; hand square-law $r_{out}$ ≈ 0.6–0.7 GΩ assuming saturated M1, and ≈ 6 MΩ at $v_{OUT}$ = 2 V with this LEVEL-3 card).

## Grading notes

A correct result reports a simulated $i_{OUT}$ within about ±3% of 10 µA for [Fig. 1] (e.g. ≈ 10.2 µA at $v_{OUT}$ = 2 V in LEVEL 3, or ≈ 10.1 µA in LEVEL 1) and a noticeably larger error for [Fig. 2] (e.g. ≈ 7.6 µA at $v_{OUT}$ = 2 V in LEVEL 3, or ≈ 9.5 µA in LEVEL 1), and attributes the improvement to equal drain–source voltages of M3 and M1 enforced by the added device. Reporting that [Fig. 1] is less accurate, or attributing the improvement to a higher output resistance alone, is wrong.
