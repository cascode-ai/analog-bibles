# Golden Solution - A275

## Reference answer

$\Phi_M \approx 84^\circ$ ($84.1^\circ$).

- Assuming M6 operates in saturation (neglecting channel-length modulation), $g_{m6} = \sqrt{2K'_P(W/L)_6 I_6} = \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228\ \mu\mathrm{A})} \approx 1.51\ \mathrm{mS}$ ($1.510\ \mathrm{mS}$).
- Output pole and RHP zero (using unrounded $g_{m6}$):
  - $|p_2| = g_{m6}/C_L \approx 7.55\times 10^7\ \mathrm{rad/s} \implies f_{p2} = |p_2|/(2\pi) \approx 12.0\ \mathrm{MHz}$ ($12.02\ \mathrm{MHz}$).
  - $z = g_{m6}/C_c \approx 3.02\times 10^8\ \mathrm{rad/s} \implies f_z = z/(2\pi) \approx 48.1\ \mathrm{MHz}$ ($48.06\ \mathrm{MHz}$).
- With large dc gain, the dominant pole contributes $-90^\circ$ at $f_u = 1\ \mathrm{MHz}$, and the RHP zero contributes phase lag ($-\arctan(f_u/f_z)$):
  $\Phi_M = 90^\circ - \arctan(1/12.02) - \arctan(1/48.06) = 90^\circ - 4.76^\circ - 1.19^\circ \approx 84.1^\circ$ ($\approx 84^\circ$; $84.0^\circ$ if computed from rounded $12.0\ \mathrm{MHz}$ and $48.1\ \mathrm{MHz}$).
- (At the op amp's own nominal $\mathrm{GB} = g_{m1}/(2\pi C_c) \approx 7.1\ \mathrm{MHz}$, evaluating the same phase expression gives $\approx 51^\circ$.)

## Grading notes

+2: 83–85° with $f_{p2} = |p_2|/(2\pi) \approx 12.0\ \mathrm{MHz}$ and the RHP zero $f_z = z/(2\pi) \approx 48.1\ \mathrm{MHz}$ counted as phase lag (additionally noting $\approx 51^\circ$ at the op amp's own $\mathrm{GB} \approx 7.1\ \mathrm{MHz}$ is fine provided the 1-MHz result is clearly stated). +1: RHP zero omitted ($\approx 85.2^\circ$) or a small arithmetic/rounding slip with the right phase-lag signs. 0: correct pole and zero frequencies ($f_{p2} \approx 12\ \mathrm{MHz}$, $f_z \approx 48\ \mathrm{MHz}$) but the margin evaluated only at a different frequency instead of 1 MHz (e.g. $\approx 51^\circ$ at 7.1 MHz), or a non-conceptual error in $g_{m6}$ with the correct phase-margin formula. −2 (asserted as fact): RHP zero counted as phase lead ($\approx 86.4^\circ$), or $2\pi$ rad/s-vs-Hz confusion placing $p_2$ at 75.5 MHz (giving $\approx 89^\circ$).
