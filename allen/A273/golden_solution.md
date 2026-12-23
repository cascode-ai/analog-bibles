# Golden Solution - A273

## Reference answer

$SR^- \approx 9.1$ V/µs.

- Internal limit: on a falling output, M2 turns off and the M3–M4 mirror drives M4 to source at most $I_5$ into $C_c$: $I_5/C_c = 45.7\ \mu\mathrm{A}/5\ \mathrm{pF} = 9.14\ \mathrm{V/\mu s} \approx 9.1$ V/µs.
- Output limit: when M6 is cut off, the current sink M7 must sink both the load-capacitor discharge current and the current flowing through $C_c$ from the first stage ($-C_L\,dv_{\mathrm{out}}/dt + i_c = I_7$). Taking $i_c = I_5$ (M4 in saturation) gives $-C_L\,dv_{\mathrm{out}}/dt = I_7 - I_5 \Rightarrow (I_7 - I_5)/C_L = (228 - 45.7)\ \mu\mathrm{A}/20\ \mathrm{pF} = 9.115\ \mathrm{V/\mu s} \approx 9.1$ V/µs. Alternatively, if output-limited slewing clamps the first-stage node near $+1.5$ V (M4 in triode, $dv_1/dt \approx 0$), M7 discharges $C_L + C_c$ in parallel: $I_7/(C_L + C_c) = 228\ \mu\mathrm{A}/25\ \mathrm{pF} = 9.12\ \mathrm{V/\mu s} \approx 9.1$ V/µs. Although the two output-limit expressions differ when $I_7 < I_5(1 + C_L/C_c)$, both share the same crossover condition $I_7 = I_5(1 + C_L/C_c)$ with $I_5/C_c$.
- Here the mirror ratio $(W/L)_7/(W/L)_5 = 10/2 = 5$ gives $I_7 \approx 5I_5$ ($228\ \mu\mathrm{A}$ vs. $5I_5 = 228.5\ \mu\mathrm{A}$, matching within rounding) and $C_L = 4C_c$, so the two limits coincide: $SR^- = \min[I_5/C_c,\ (I_7 - I_5)/C_L] = 9.115\ \mathrm{V/\mu s} \approx 9.1$ V/µs (or $\min[I_5/C_c,\ I_7/(C_L + C_c)] = 9.12\ \mathrm{V/\mu s} \approx 9.1$ V/µs).

## Grading notes

+2: ≈ 9.1 V/µs (8.7–9.5) with both the internal limit $I_5/C_c$ and an output-stage limit ($(I_7 - I_5)/C_L$ or $I_7/(C_L + C_c)$, equivalent criteria here) considered and the smaller taken. +1: ≈ 9.1 V/µs from one correct mechanism alone ($I_5/C_c$, $(I_7 - I_5)/C_L$ or $I_7/(C_L + C_c)$) without checking the other limit; or ≈ 9.1 V/µs as the minimum of $I_5/C_c$ and an output limit written as $I_7/C_L$ = 11.4 V/µs (the $C_c$ current ignored). 0: the right mechanisms with a computational slip in the final value. −2 (asserted as fact): $I_7/C_L$ = 11.4 V/µs as the slew rate, or a value based on $I_5/2$.
