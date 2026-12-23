# Golden Solution - G115

## Reference answer

About 53.7 mW for $R_L = 2\ \mathrm{k\Omega}$ and 47.5 mW for $R_L = 10\ \mathrm{k\Omega}$.
- $I_Q = I_R = (V_{CC} - V_{BE(\text{on})})/R_3 = 14.3\ \mathrm{V}/5\ \mathrm{k\Omega} = 2.86$ mA. Load line: $V_{ce1} = V_{CC} - (I_{c1} - I_Q)R_L$, with axis intercepts $V_0 = V_{CC} + I_QR_L$ and $I_0 = I_Q + V_{CC}/R_L$. The maximum instantaneous dissipation is at the midpoint of the load line: $P_{\max} = V_0I_0/4$.
- 2 kΩ: $V_0 = 20.72$ V, $I_0 = 10.36$ mA; midpoint $V_{ce1} = 10.36$ V, $I_{c1} = 5.18$ mA ($V_o = +4.64$ V, inside the allowed range $-5.72$ V to $+14.8$ V) → $P_{\max} = 53.66\ \mathrm{mW} \approx 53.7$ mW.
- 10 kΩ: $V_0 = 43.6$ V, $I_0 = 4.36$ mA; midpoint $V_{ce1} = 21.8$ V, $I_{c1} = 2.18$ mA ($V_o = -6.8$ V, reachable since $Q_2$ saturates only at $-14.8$ V) → $P_{\max} = 47.52\ \mathrm{mW} \approx 47.5$ mW.

## Grading notes

+2: both values within ±3% (53.7 mW and 47.5 mW) using the midpoint of the load line (or equivalent algebraic maximization of $I_{c1}V_{ce1}$), with the check that both midpoints are reachable. +1: correct method with a single minor arithmetic slip putting one value outside ±3%, or both values correct while omitting the reachability check, or values from neglecting $I_Q$ in one place when stated clearly. 0: only one of the two load cases answered correctly (the other missing or lacking a valid method), or correct method with both values off through arithmetic slips (without asserting a −2 conceptual error). −2 (asserted as fact): quiescent dissipation $V_{CC}I_Q = 42.9$ mW given as the maximum, or the maximum taken at a swing extreme (e.g. $2V_{CC}I_Q = 85.8$ mW for $10\ \mathrm{k\Omega}$, or $53.1$ mW at the symmetric positive peak $V_o = +5.72$ V for $2\ \mathrm{k\Omega}$ without optimization), or midpoint taken on the wrong load line.
