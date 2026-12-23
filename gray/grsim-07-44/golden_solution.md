# Golden Solution - grsim-07-44

## Reference answer

$g_m = I_C/V_T = 19.23$ mA/V ($\approx 19.2$ mA/V), $r_\pi = \beta/g_m = 10.4\ \mathrm{k\Omega}$, $C_\pi = g_m/(2\pi f_T) - C_\mu = 5.821$ pF ($\approx 5.82$ pF).

(a) Zero-value time constants: $R_{\pi0} = (R_S + r_b)\parallel r_\pi = 3.511\ \mathrm{k\Omega} \to R_{\pi0}C_\pi = 20.44$ ns; $R_{\mu0} = R_{\pi0} + R_L + g_m R_L R_{\pi0} = 209.1\ \mathrm{k\Omega} \to R_{\mu0}C_\mu = 62.72$ ns; $T_0 = 83.16$ ns $\to |p_1| \approx 1/T_0 = 1.203\times10^7$ rad/s (1.914 MHz, $\approx 1.91$ MHz).
Short-circuit time constants: $C_\mu$ with $C_\pi$ shorted sees $R_{\mu s} = R_L = 3\ \mathrm{k\Omega} \to R_L C_\mu = 0.900$ ns; $C_\pi$ with $C_\mu$ shorted sees $R_{\pi s} = (R_S + r_b)\parallel r_\pi\parallel R_L\parallel (1/g_m) = 50.38\ \Omega \to R_{\pi s}C_\pi = 0.2933$ ns; $|p_2| \approx 1/(0.900\ \mathrm{ns}) + 1/(0.2933\ \mathrm{ns}) = 4.521\times10^9$ rad/s (719.5 MHz, $\approx 720$ MHz).

(b) Simulation of the linear hybrid-π model: $p_1 = -1.206\times10^7$ rad/s (1.919 MHz; half-power $-3$-dB frequency 1.919 MHz) and $p_2 = -4.509\times10^9$ rad/s (717.6 MHz), plus a right-half-plane zero at $z_1 = +g_m/C_\mu = +6.410\times10^{10}$ rad/s ($g_m/(2\pi C_\mu) = 10.20$ GHz). Both hand estimates agree with the exact simulated poles to within $\approx 0.3\%$ (within $\approx 0.5\%$ when rounded to three significant figures).

## Grading notes

+2: both (a) hand estimates and (b) SPICE verification are correct — the hand part includes $r_b$ and gives $|p_1| \approx 1.20\times10^7$ rad/s (1.91 MHz, $\pm 5\%$), includes $1/g_m$ ($\approx 50\ \Omega$) in $R_{\pi s}$ and gives $|p_2| \approx 4.52\times10^9$ rad/s (720 MHz, $\pm 5\%$), and SPICE reproduces $p_1 \approx -1.21\times10^7$ rad/s (1.92 MHz) and $p_2 \approx -4.51\times10^9$ rad/s (718 MHz) (a nonlinear BJT simulation at default $27^\circ\mathrm{C}$, $V_T \approx 25.9$ mV, shifts $p_1$ by $\approx -0.3\%$ to 1.91 MHz and is acceptable). +1: hand part completely correct within tolerance but SPICE comparison missing or incomplete; or both parts completed with one isolated minor slip (such as omitting $r_b = 300\ \Omega$, giving $|p_1| \approx 1.99$ MHz, or a minor arithmetic/rounding slip). 0: sound zero-value and short-circuit methodology with only one of the two pole estimates right (or a major arithmetic slip in one part without the conceptual errors below). −2 (asserted as fact): $C_\pi$'s short-circuit resistance omits $1/g_m$ — e.g., taken as $R_{\pi0}$ or $R_{\pi0}\parallel R_L$ (giving $|p_2| \approx 1.2\times10^9$ rad/s, $\approx 190$ MHz) — or the dominant pole is computed without Miller multiplication of $C_\mu$.
