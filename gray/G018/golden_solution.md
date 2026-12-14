# Golden Solution - G018

## Reference answer

Using the room-temperature thermal voltage $V_T = 26\,\mathrm{mV}$ and the hybrid-$\pi$ model at $I_C = 2\,\mathrm{mA}$ (with controlling voltage $v_1 = v_{B'} - v_E$, dependent current $g_m v_1$ from C′ to E, $r_\mu$ treated as open circuit, and $r_{ex} = 0$):

| Element | Relation | Value at $I_C = 2\,\mathrm{mA}$ |
|---|---|---|
| $g_m$ | $I_C / V_T$ | $76.9\,\mathrm{mA/V}$ ($76.9\,\mathrm{mS}$) |
| $r_\pi$ | $\beta_0 / g_m$ | $1.30\,\mathrm{k\Omega}$ |
| $r_o$ | $V_A / I_C$ | $20.0\,\mathrm{k\Omega}$ |
| $C_\pi$ | $\tau_F g_m + C_{je}$ ($C_b = 19.2\,\mathrm{pF}$, $C_{je} \approx 3.4\,\mathrm{pF}$) | $22.6\,\mathrm{pF}$ |
| $C_\mu$, $C_{cs}$ | Given at bias voltage | $0.6\,\mathrm{pF}$, $2\,\mathrm{pF}$ |
| $r_b$, $r_c$ | Given parasitic resistances | $150\,\Omega$, $150\,\Omega$ |

- From the 1-mA measurement ($|\beta| = 9$ at $f = 50\,\mathrm{MHz}$, well below $\beta_0 = 100$): $f_T \approx |\beta|f = 450\,\mathrm{MHz}$ (exact single-pole: $452\,\mathrm{MHz}$).
- From $\tau_T = \dfrac{1}{2\pi f_T} = \tau_F + \dfrac{C_{je}+C_\mu}{g_{m1}}$ with $1/g_{m1} = 26\,\Omega$ at $1\,\mathrm{mA}$: $C_{je}+C_\mu = (353.7 - 250)\,\mathrm{ps}/26\,\Omega = 3.99\,\mathrm{pF}$, so $C_{je} = 3.39\,\mathrm{pF}$ (treated as unchanged at $2\,\mathrm{mA}$).
- At $2\,\mathrm{mA}$: $C_b = \tau_F g_m = 19.2\,\mathrm{pF}$ and $C_\pi = C_b + C_{je} = 22.6\,\mathrm{pF}$ (giving $f_T \approx 527\,\mathrm{MHz}$).

![Small-signal hybrid-π equivalent circuit at IC = 2 mA](/q/G018/solution-hybrid-pi.svg)

## Grading notes

- +2: $C_\pi$ in 22.0–23.2 pF (from $C_{je} \approx 3.3$–3.4 pF extracted via $f_T \approx 450$ MHz, with $C_\mu$ subtracted), $g_m$, $r_\pi$, $r_o$ correct, and the given $r_b$, $r_c$, $C_\mu$, $C_{cs}$ placed correctly.
- +1: one slip; or $C_\mu$ neglected in the extraction (taking $C_\pi$ at 1 mA as $g_m/(2\pi f_T)$, giving $C_{je} \approx 3.9$–4.0 pF and $C_\pi \approx 23.2$ pF), a minor imprecision even where the value falls inside the +2 band; or $C_{cs}$ drawn from the external collector C (outside $r_c$) instead of from C′, a minor modelling variant (the collector–substrate junction is distributed along $r_c$), not a wrong topology. Both of the last two deviations in one answer still score +1, never −2.
- 0: $C_{je}$ neglected (taking $C_\pi = C_b = 19.2$ pF, i.e. the 50-MHz measurement not used) with the omission stated, or $C_\pi$ wrong because $f_T$ was misextracted (e.g. $f_T = 50$ MHz or $4.5$ GHz) while the other elements are right.
- −2 (asserted as fact): $C_\pi$ kept at its 1-mA value, $r_o$ or $r_\pi$ not scaled with current, a wrong topology (e.g. $C_\mu$ not between B′ and C′, $g_m v_1$ or $r_o$ missing or misplaced, $r_b$/$r_c$ in the wrong lead), or invented values for $r_\mu$/$r_{ex}$ presented as given.
