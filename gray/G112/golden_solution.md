# Golden Solution - G112

## Reference answer

$\eta = 9.5\%$ for $R_L = 2\ \mathrm{k\Omega}$ and $\eta = 12.8\%$ for $R_L = 10\ \mathrm{k\Omega}$.
- $I_Q = 2.86$ mA; the supply power is constant (class A): $P_{supply} = 2V_{CC}I_Q = 30\ \mathrm{V} \times 2.86\ \mathrm{mA} = 85.8$ mW.
- 2 kΩ: clipping at $\hat V_{om} = I_QR_L = 5.72$ V, $P_L = 8.18$ mW, $\eta = 8.18/85.8 = 0.095$.
- 10 kΩ: $\hat V_{om} = V_{CC} - V_{CE(\text{sat})} = 14.8$ V, $P_L = 10.95$ mW, $\eta = 10.95/85.8 = 0.128$.

## Grading notes

+2: both efficiencies within ±0.5 percentage point of 9.5% and 12.8% (i.e., 9.0%–10.0% and 12.3%–13.3%), using constant class-A supply power $P_{supply} = 2V_{CC}I_Q = 85.8$ mW (excluding $Q_3$ and $R_3$) and the correct clipping limits ($\hat V_{om} = I_QR_L = 5.72$ V for 2 kΩ; $\hat V_{om} = V_{CC} - V_{CE(\text{sat})} = 14.8$ V for 10 kΩ). +1: correct class-A method and clipping limits with a single minor slip (e.g., forgetting to exclude $Q_3$ and $R_3$ so $P_{supply} = 3V_{CC}I_Q$, neglecting $V_{BE(\text{on})}$ so $I_Q = 3.0$ mA, or getting one efficiency right and the other off through a small arithmetic error). 0: only one of the two load cases solved correctly (e.g., the other case omitted or off by a larger calculation error beyond a single small arithmetic slip), while still using constant class-A supply power and without asserting any −2 conceptual error. −2 (asserted as fact): supply power taken as varying with signal (class B formula), the 2 kΩ case computed with a 14.8 V amplitude (missing $Q_1$ cutoff), or efficiencies asserted above the 25% ideal class-A limit (even if the other load case is correct).
