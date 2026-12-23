# Golden Solution - A353

## Reference answer

$W_2/L_2 = 100$; $V_{DS2} \approx 6.92$ mV ($\approx 6.9$ mV) for $i_2 = 10$ µA.

- M1 (diode-connected, saturated since $V_{DS1} = V_{GS1} > V_{GS1} - V_{TN}$ with $V_{TN} = 0.7\ \mathrm{V} > 0$): $V_{GS} - V_{TN} = \sqrt{2i_1/[K'_N(W_1/L_1)]} = \sqrt{20/(110\cdot10)} = 0.13484$ V $\approx 0.135$ V (shared by M2).
- M2 saturated ($V_{DS2} \ge V_{GS} - V_{TN}$): $i_2/i_1 = (W_2/L_2)/(W_1/L_1)$ → $W_2/L_2 = 10\times(100/10) = 100$.
- Active (triode) region ($V_{DS2} < V_{GS} - V_{TN}$): $10\ \mu\mathrm{A} = (110\ \mu\mathrm{A/V^2})(100)\,[0.13484\,V_{DS2} - V_{DS2}^2/2]$ → $V_{DS2}^2 - 0.26968\,V_{DS2} + 1.8182\times10^{-3} = 0$ → $V_{DS2} = 0.13484 - \sqrt{0.13484^2 - 1.8182\times10^{-3}} = 0.13484 - 0.12792 = 6.92$ mV $\approx 6.9$ mV (equivalently $(V_{GS}-V_{TN})(1-\sqrt{1 - 10/100}) = 6.92$ mV; the other root, $0.263$ V, exceeds $V_{GS} - V_{TN}$ and is invalid).
- Sanity check: since $V_{DS2} \ll 2(V_{GS}-V_{TN})$, the deep-triode linear resistor approximation gives $V_{DS2} \approx i_2/[K'_N(W_2/L_2)(V_{GS}-V_{TN})] = 6.74$ mV (within 2.6% of exact). Thus with $V_{DS2} \approx 7$ mV the mirror is 1:1, and once $V_{DS2}$ rises above $\approx 0.135$ V the output becomes 100 µA (boost factor 10).

## Grading notes

+2: $W_2/L_2 = 100$ and $V_{DS2}$ = 6.5–7.5 mV from the active (triode) equation (exact quadratic root $6.92$ mV $\approx 6.9$ mV; the linearized deep-triode approximation $i_2 \approx K'_N(W_2/L_2)(V_{GS}-V_{TN})V_{DS2}$ gives $6.74$ mV, within 2.6% and inside this window), with the shared overdrive $V_{GS} - V_{TN} \approx 0.135$ V ($0.1348$ V). +1: one of the two quantities correct and the other off through a minor arithmetic or rounding slip (or the quadratic's smaller root chosen correctly but slightly miscomputed outside 6.5–7.5 mV). 0: correct $W_2/L_2 = 100$ only, with $V_{DS2}$ missing or unsolved. −2 (asserted as fact): $W_2/L_2 = 10$ (ignoring the required 10× gain), $V_{DS2}$ computed from the saturation equation, the larger quadratic root ($\approx 0.263$ V, violating $V_{DS2} < V_{GS} - V_{TN}$) chosen, or a wrong triode/resistor equation used (e.g., carrying over the $1/2$ factor from saturation to obtain $V_{DS2} \approx 13.5$ mV, off by more than ±20%).
