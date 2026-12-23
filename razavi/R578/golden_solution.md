# Golden Solution - R578

## Reference answer

≈ 0.71 ns (0.7 ns). This is only ≈ 3% faster than the NMOS alone (0.73 ns). The PMOS stops conducting once $V_{out}$ falls to about $|V_{THP}|$ (≈ 1.1 V with body effect, after ≈ 0.12 ns; 0.8 V without). The rest of the discharge, down to 1 mV, is done by the NMOS alone in triode, with time constant $C_H/[\beta_n(V_{DD} - V_{THN})]$ = 81 ps.

- NMOS: the source is the grounded input (no body effect); it is saturated at 14.2 mA while $V_{out}$ > 2.3 V, then in triode with $\beta_n = 5.36$ mA/V².
- PMOS: the source is the $V_{out}$ side (higher terminal), with gate at 0, so $V_{SG} = V_{SD} = V_{out}$ and the device is saturated whenever on: $|I| = \tfrac12(38.4\ \mu\mathrm{A/V^2} \times 120)(V_{out} - |V_{THP}|)^2 = 2.304\ \mathrm{mA/V^2}\,(V_{out} - |V_{THP}|)^2$. Here $|V_{THP}| = 0.8 + 0.4(\sqrt{3.8 - V_{out}} - \sqrt{0.8})$ rises from 0.8 V at $V_{out}$ = 3 V to ≈ 1.10 V, where the PMOS turns off.
- Integrating $C_H\,dV_{out}/dt = -(I_N + I_P)$ numerically: 1.1 V is reached at ≈ 0.12 ns and 1 mV at ≈ 0.709 ns (0.704 ns if the PMOS body effect is ignored). From 1.1 V down the decay is the NMOS-only triode discharge.
- A simple linear estimate with $R_{on,N}$ = 81 Ω alone gives $\tau\ln(3000)$ ≈ 0.65 ns. Using the parallel combination $R_{on,N} \parallel R_{on,P}$ for the whole transient would be wrong, because the PMOS is off near $V_{in} = 0$.

## Grading notes

+2: 0.65–0.75 ns (covering nonlinear integration ≈ 0.71 ns with PMOS body effect, ≈ 0.70 ns without PMOS body effect, or a justified linear estimate ≈ 0.65 ns using $R_{on,N} \approx 81\ \Omega$) together with the key observation that the PMOS turns off below $\approx |V_{THP}|$ (≈ 1.1 V with body effect, 0.8 V without), so the final settling is set by the NMOS alone ($\tau \approx 81\ \mathrm{ps}$). +1: a value in 0.65–0.75 ns from an NMOS-only analysis, with the PMOS ignored or its conduction/turn-off role not explained. 0: right overall method (recognizing PMOS turn-off and NMOS-dominated final settling) with algebra or arithmetic slips (other than the fundamental errors under -2) that take the value outside 0.65–0.75 ns. -2 (asserted as fact): computing the final settling with a parallel $R_{on,N} \parallel R_{on,P}$ (assuming the PMOS stays on down to 0 V), giving well under 0.5 ns (e.g., ≈ 0.36 ns); or a fundamental physical/formula error (such as placing $R_{on,N}$ and $R_{on,P}$ in series, misidentifying the NMOS source as $V_{out}$, or using an incorrect MOSFET current/resistance law) that yields a time above 1 ns.
