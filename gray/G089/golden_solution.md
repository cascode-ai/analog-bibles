# Golden Solution - G089

## Reference answer

$I_{IN} \approx 0.977$ mA, $R_2 \approx 27.4$ kΩ, $R_o \approx 160$ MΩ.

- Starting from $V_{BE1} \approx 0.7$ V gives $I_{IN} = (30\ \mathrm{V} - 0.7\ \mathrm{V})/30\ \mathrm{k\Omega} = 0.9767$ mA; iterating once gives $V_{BE1} = V_T\ln(I_{IN}/I_S) \approx 0.676$ V and $I_{IN} = (30\ \mathrm{V} - 0.676\ \mathrm{V})/30\ \mathrm{k\Omega} = 0.9775\ \mathrm{mA} \approx 0.977$ mA (0.977 mA also with $V_{BE} = 0.7$ V).
- KVL around the base-emitter loop (neglecting base currents and dc Early effect, as $V_{CE2}$ is unspecified): $V_{BE1} - V_{BE2} = I_{OUT}R_2$, so $R_2 = \dfrac{V_T}{I_{OUT}}\ln\dfrac{I_{IN}}{I_{OUT}} = \dfrac{26\ \mathrm{mV}}{5\ \mu\mathrm{A}}\ln(195.5) = (5.2\ \mathrm{k\Omega})(5.2755) = 27.43\ \mathrm{k\Omega} \approx 27.4$ kΩ (including finite $\beta_F = 200$ via $I_{C1} \approx 0.973$ mA and emitter current $I_{E2} = I_{OUT}(\beta_F+1)/\beta_F$ gives $27.27\ \mathrm{k\Omega} \approx 27.3$ kΩ; applying $(\beta_F+1)/\beta_F$ to $I_{E2}$ alone also rounds to $27.3$ kΩ).
- Output resistance (degenerated common-emitter output, base driven from the low small-signal resistance $\approx 1/g_{m1} \approx 27\ \Omega \ll r_{\pi2}$ of diode-connected $Q_1$): $R_o \approx r_{o2}[1 + g_{m2}(R_2\|r_{\pi2})]$ with $g_{m2} = 5\ \mu\mathrm{A}/26\ \mathrm{mV} = 0.1923$ mA/V, $r_{\pi2} = \beta_0/g_{m2} = 1.04$ MΩ, $R_2\|r_{\pi2} = 26.73$ kΩ, $r_{o2} = V_A/I_{OUT} = 26$ MΩ: $R_o \approx (26\ \mathrm{M\Omega})(6.140) = 159.6\ \mathrm{M\Omega} \approx 160$ MΩ (neglecting $r_{\pi2}$ gives $163$ MΩ; using $R_2 = 27.27$ kΩ gives $159$ MΩ).

## Grading notes

+2: $R_2$ in 26.5–28.3 kΩ and $R_o$ in 150–170 MΩ with valid Widlar KVL and degenerated-output derivations (including finite-$\beta_F$ corrections giving $R_2 \approx 27.3$ kΩ and $R_o \approx 159$ MΩ, taking $I_{IN} \approx V_{CC}/R_1 = 1$ mA giving $R_2 \approx 27.6$ kΩ and $R_o \approx 160$ MΩ, or neglecting $r_{\pi2}$ giving $R_o \approx 163$ MΩ). +1: correct method for both $R_2$ and $R_o$, with one minor arithmetic or rounding slip pushing one result outside the +2 range. 0: only one of the two parts essentially right (e.g., $R_2$ correct — including with $I_{IN} \approx 1$ mA — while $R_o$ is missing or derived from an incorrect formula, or $R_o$ method and value right while $R_2$ is wrong). -2 (asserted as fact): $R_2$ from $V_{BE}/I_{OUT}$ (≈ 135–140 kΩ) or from treating the circuit as a simple mirror, the logarithm inverted, or $R_o$ taken as $r_{o2}$ (26 MΩ) or as $\beta_0 r_{o2}$ (5.2 GΩ).
