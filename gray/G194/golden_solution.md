# Golden Solution - G194

## Reference answer

With $\beta_0 = \beta = 100$, $g_m = I_C/V_T = 0.5\ \mathrm{mA}/26\ \mathrm{mV} = 19.23\ \mathrm{mA/V}$ ($\approx 19.2\ \mathrm{mA/V}$), $1/g_m = 52\ \Omega$, and $r_\pi = \beta_0/g_m = 5.2\ \mathrm{k\Omega}$.

Input impedance (neglecting $C_\mu$): $z_i = \dfrac{z_\pi + r_b}{1 + g_mz_\pi}$, the same as the output impedance of an emitter follower driven from a source resistance $r_b$. Inductive equivalent circuit: $R_2$ in parallel with ($R_1$ in series with $L$):
- Simple formulas (assuming $r_b \gg R_1$, i.e. $g_mr_b \gg 1$): $R_1 = 1/g_m + r_b/\beta_0 = 52 + 2 = 54\ \Omega$, $R_2 = r_b = 200\ \Omega$, $L = C_\pi r_\pi r_b/\beta_0 = 104$ nH.
- Exact fit for this model: $z_i(0) = (r_\pi + r_b)/(\beta_0 + 1) = 53.5\ \Omega$, $R_2 = 200\ \Omega$, $R_1 = 73.0\ \Omega$, $L = 141$ nH; zero at 82.6 MHz, pole at 309 MHz. (Including $C_\mu = 0.3$ pF shifts the zero to 80.2 MHz and raises $|z_i(100\ \mathrm{MHz})|$ by only 1.7% to 81.2 Ω.)
- Sketch: $|z_i| \approx 53.5\ \Omega$ flat from 100 kHz to ≈ 20 MHz (53.8 Ω at 10 MHz, 56.6 Ω at 30 MHz), then rising (inductive) to 73.0 Ω at 82.6 MHz and 79.9 Ω (≈ 80 Ω) at 100 MHz (with the simple-formula elements plugged directly into the parallel network, $|z_i|$ rises from $R_1\parallel R_2 = 42.5\ \Omega$ at dc to ≈ 65 Ω at 100 MHz); it would level off at $r_b = 200\ \Omega$ well above 300 MHz.

![Input impedance magnitude: flat at 53.5 Ω, rising inductively above about 20 MHz to 80 Ω at 100 MHz, toward the 200-Ω limit](/q/G194/solution-curves.svg)

Output impedance: with the emitter driven by an ideal current source (ac open), KCL at the emitter forces $v_1 = v_{b'} - v_e = 0$, so neither the $g_m$ generator nor $z_\pi$ carries signal current and $z_o = r_b + 1/(sC_\mu)$: $C_\mu = 0.3$ pF in series with $r_b = 200\ \Omega$ (infinite resistance at dc since $r_o = \infty$). Sketch: $|z_o|$ falls at −20 dB/decade from 5.31 MΩ (≈ 5.3 MΩ) at 100 kHz to 5.31 kΩ (≈ 5.3 kΩ) at 100 MHz ($r_b$ matters only above $1/(2\pi r_bC_\mu) \approx 2.7$ GHz).

![Output impedance magnitude: a −20 dB/decade line from 5.3 MΩ at 100 kHz to 5.3 kΩ at 100 MHz](/q/G194/solution-output.svg)

## Grading notes

Two parts, equal weight. Input: +2-level content is a low-frequency value ≈ 50–55 Ω ($\approx 1/g_m$), an inductive rise starting in the tens of MHz (zero ≈ 80 MHz), $R_2 = r_b = 200$ Ω, and element values consistent with either the simple formulas ($R_1 \approx 54$ Ω, $L \approx 104$ nH) or the exact fit ($R_1 \approx 73$ Ω, $L \approx 141$ nH). Output: capacitive, $C_\mu = 0.3$ pF (in series with $r_b$), 5.3 MΩ at 100 kHz to 5.3 kΩ at 100 MHz. Both right: +2; one right and the other with a minor slip: +1; one right and the other wrong: 0. −2 (asserted as fact): input impedance capacitive (falling) in this range, output impedance taken as $\beta r_o$ or as resistive, or a Miller-multiplied $C_\mu$. Giving $z_i(s)$ with the correct low-frequency level, zero, pole and high-frequency limit but not the requested element values ($R_1$, $R_2$, $L$) is a minor omission (+1 if everything else is right). A unit or exponent slip that puts the sketched $|z_o|$ off by orders of magnitude over most of the range is a computational slip, not −2, but it leaves that part incomplete; together with a flaw in the other part (such as the missing input element values) the score is 0.
