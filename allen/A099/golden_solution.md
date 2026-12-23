# Golden Solution - A099

## Reference answer

$I_{REF}$ ranges from ≈ 3.9 µA to ≈ 20.1 µA (nominal ≈ 8.5 µA at 25 °C, 5 V): about −54% to +136% of nominal.

- $I_{REF} = I_1 = (V_{DD} - V_{GS1})/R$ with $V_{GS1} = V_T + \sqrt{2I_1/(K'\cdot100)}$ (the overdrive is only 30–60 mV here). Nominal: $(5 - 0.7 - 0.039)\ \mathrm{V}/500\ \mathrm{k\Omega} = 8.52\ \mu\mathrm{A}$.
- $R(T) = R_{25}\big[1 + 0.008\ ^\circ\mathrm{C}^{-1}(T - 25\ ^\circ\mathrm{C})\big]$ with $R_{25}$ = 300–700 kΩ; $V_T(T) = V_{T,25} - (2.3\ \mathrm{mV}/^\circ\mathrm{C})(T - 25\ ^\circ\mathrm{C})$.
- Minimum current (70 °C, $V_{DD}$ = 4.5 V, $R_{25}$ = 700 kΩ → $R$ = 952 kΩ, $V_{T,25}$ = 0.85 V → $V_T$ = 0.747 V, $K'$ = 99 µA/V²): $I = (4.5 - 0.747 - 0.028)\ \mathrm{V}/952\ \mathrm{k\Omega} = 3.91\ \mu\mathrm{A}$.
- Maximum current (0 °C, $V_{DD}$ = 5.5 V, $R_{25}$ = 300 kΩ → $R$ = 240 kΩ, $V_{T,25}$ = 0.55 V → $V_T$ = 0.608 V, $K'$ = 121 µA/V²): $I = (5.5 - 0.608 - 0.058)\ \mathrm{V}/240\ \mathrm{k\Omega} = 20.1\ \mu\mathrm{A}$.
- The resistor dominates: ±40% from process and +36%/−20% over temperature, plus ±10% from the supply. The threshold variation contributes only a few percent.

## Grading notes

+2: a consistent worst-case analysis including the resistor's process (±40%) and temperature (8000 ppm/°C) variations and the ±10% supply variation, giving a minimum of 3.7–4.0 µA and a maximum of 19.6–21.5 µA (or the equivalent total spread of about 15.9–17.5 µA); reporting the nominal current (≈ 8.5 µA) and percentage spread (−54% to +136%) is helpful but not required when both bounds or the total spread are given. +1: right method with all three dominant variations (resistor process, resistor temperature, and supply) included, but with a minor slip: a secondary corner mis-chosen (e.g. $V_T$ process corner swapped, giving ≈ 4.2–18.9 µA), a small arithmetic or temperature-reference slip (bounds within about 15% of the exact values), additive rather than multiplicative combination of resistor process and temperature tolerances (giving ≈ 4.2–24.1 µA), or reporting only one bound or only relative percentages without the current bounds. 0: correct expression $I_{REF} = (V_{DD} - V_{GS1})/R$, but one or more of the main specified variations omitted while still including at least one resistor variation (e.g. omitting the resistor temperature coefficient gives ≈ 5.1–16.7 µA with $V_T(T)$ retained, or ≈ 5.2–16.3 µA if all temperature dependence is dropped; omitting the ±40% resistor process tolerance gives ≈ 5.5–12.1 µA; omitting the ±10% supply variation gives ≈ 4.4–18.1 µA). −2 (asserted as fact): $I_{REF}$ claimed to be independent of $V_{DD}$ or $R$, both resistor variations (±40% process and 8000 ppm/°C temperature) ignored altogether so that $I_{REF}$ is reported as nearly constant (e.g. ≈ 7.1–10.0 µA), or currents in the milliampere or nanoampere range from a unit error.
