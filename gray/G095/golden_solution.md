# Golden Solution - G095

## Reference answer

$I_{OUT} \approx 0.97\ \mathrm{mA}$ ($\approx 1.0\ \mathrm{mA}$ if every $V_{BE}$ is taken as $0.7\ \mathrm{V}$); $R_o \approx 3.2\ \mathrm{M\Omega}$.

- The base of $Q_3$ sits two diode drops above ground: $V_{B3} = V_{BE1} + V_{BE2} = 2V_{BE}(I_{IN})$. Neglecting base currents, $I_{IN} = (15\ \mathrm{V} - 2V_{BE})/13.7\ \mathrm{k\Omega}$ with $V_{BE} = V_T\ln(I_{IN}/I_S)$; iteration gives $V_{BE} \approx 0.6765\ \mathrm{V}$ ($\approx 0.676\ \mathrm{V}$) and $I_{IN} \approx 0.996\ \mathrm{mA}$.
- Output-loop KVL: $2V_{BE}(I_{IN}) = V_{BE3}(I_{OUT}) + I_{OUT}R_E \Rightarrow I_{OUT}(700\ \Omega) = V_{BE}(I_{IN}) + V_T\ln(I_{IN}/I_{OUT})$. Iteration converges to $I_{OUT} \approx 0.9675\ \mathrm{mA} \approx 0.967\ \mathrm{mA}$ ($0.963\ \mathrm{mA}$ if the emitter current $(\beta_F+1)I_{OUT}/\beta_F$ is used in $R_E$). If every transistor ($Q_1$, $Q_2$, and $Q_3$) is approximated with $V_{BE} = 0.7\ \mathrm{V}$, then $I_{IN} \approx 0.993\ \mathrm{mA}$ and $I_{OUT} = 0.7\ \mathrm{V}/700\ \Omega = 1.00\ \mathrm{mA}$.
- Small-signal output resistance: at $I_{OUT} = 0.9675\ \mathrm{mA}$, $g_{m3} = 37.21\ \mathrm{mS}$ ($\approx 37.2\ \mathrm{mS}$), $r_{\pi3} = 5.375\ \mathrm{k\Omega}$ ($\approx 5.37\ \mathrm{k\Omega}$), and $r_{o3} = 130\ \mathrm{V}/0.9675\ \mathrm{mA} = 134.4\ \mathrm{k\Omega}$ ($\approx 134\ \mathrm{k\Omega}$). The base of $Q_3$ sees the diode stack in parallel with $13.7\ \mathrm{k\Omega}$: $g_{m1} = g_{m2} = I_{IN}/V_T = 38.31\ \mathrm{mS}$, so $R_B = (2r_d)\|13.7\ \mathrm{k\Omega} \approx (2/g_{m1})\|13.7\ \mathrm{k\Omega} \approx 52\ \Omega$ (exact $51.7\ \Omega$). For the degenerated common-emitter stage,
  $$R_o = R_E\|(r_{\pi3}+R_B) + r_{o3}\left[1 + \frac{g_{m3}R_E\,r_{\pi3}}{r_{\pi3} + R_E + R_B}\right] \approx r_{o3}\left[1 + g_{m3}\left(R_E\|r_{\pi3}\right)\right].$$
  With $R_B = 51.7\ \Omega$, $R_o \approx 620\ \Omega + (134.4\ \mathrm{k\Omega})(23.85) \approx 3.21\ \mathrm{M\Omega} \approx 3.2\ \mathrm{M\Omega}$; neglecting $R_B$ gives $(134.4\ \mathrm{k\Omega})(24.05) \approx 3.23\ \mathrm{M\Omega} \approx 3.2\ \mathrm{M\Omega}$.

## Grading notes

+2: $I_{OUT}$ in 0.95–1.01 mA and $R_o$ in 2.9–3.5 MΩ, with the degenerated-output formula. A slip in a negligible term of the $R_o$ expression that leaves the value unchanged (e.g. $1/r_o$ written for $K/r_o$, $K = 1 + R_B/r_\pi$) is trivial and does not lower +2. +1: one slip, or $R_o$ computed with $R_E$ instead of $R_E\|r_\pi$ ($\approx 3.6$ MΩ). 0: correct current but $R_o$ wrong or missing. −2 (asserted as fact): $Q_3$'s base taken as one $V_{BE}$ above ground, $I_{OUT}$ equated to $I_{IN}$ by mirror action without accounting for the 700-Ω drop, or $R_o = r_{o3}$ or $\beta_0 r_{o3}$.
