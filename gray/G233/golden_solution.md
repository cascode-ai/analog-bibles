# Golden Solution - G233

## Reference answer

CE: $T_0 = 104$ ns → $f_{-3\mathrm{dB}} \approx 1.53$ MHz ($\approx 1.5$ MHz). Cascode: $T_0 = 26.2$ ns → $f_{-3\mathrm{dB}} \approx 6.08$ MHz ($\approx 6.1$ MHz), $\approx 4$ times wider.

- $g_m = I_C/V_T = 38.46$ mA/V ($\approx 38.5$ mA/V), $r_\pi = \beta/g_m = 2.6\ \mathrm{k\Omega}$, $C_\pi = g_m/\omega_T - C_\mu = 11.84$ pF; $R_{\pi0} = R_S\parallel r_\pi = 1.71\ \mathrm{k\Omega}$.
- CE: $C_\pi$: $1.71\ \mathrm{k\Omega}$ → $20.3$ ns; $C_\mu$: $1.71\ \mathrm{k\Omega} + 3\ \mathrm{k\Omega} + (38.46\ \mathrm{mA/V})(3\ \mathrm{k\Omega})(1.71\ \mathrm{k\Omega}) = 202\ \mathrm{k\Omega}$ → $80.8$ ns; $C_{cs}$: $3\ \mathrm{k\Omega}$ → $3.0$ ns; $T_0 = 104.1$ ns → $1.53$ MHz (exact: $1.54$ MHz).
- Cascode: $Q_1$'s load is the CB input resistance $R_x = r_\pi/(\beta+1) = r_\pi\parallel(1/g_m) = 25.7\ \Omega$. $C_{\pi1}$: $20.26$ ns; $C_{\mu1}$: $1.71\ \mathrm{k\Omega} + 25.7\ \Omega + (38.46\ \mathrm{mA/V})(25.7\ \Omega)(1.71\ \mathrm{k\Omega}) = 3.43\ \mathrm{k\Omega}$ → $1.37$ ns; $C_{cs1}$: $25.7\ \Omega$ → $0.03$ ns; $C_{\pi2}$: $25.7\ \Omega$ → $0.30$ ns; $C_{\mu2}$ and $C_{cs2}$ (output to ac ground): $R_L = 3\ \mathrm{k\Omega}$ → $1.20$ ns and $3.00$ ns; $T_0 = 26.16$ ns ($\approx 26.2$ ns) → $6.08$ MHz (exact: $7.10$ MHz).
- Here $C_{\pi1}$ with $R_S\parallel r_\pi$ limits the cascode, so the improvement ($\approx 4\times$) is a little smaller than in the companion MOS case.

## Grading notes

+2: CE $\approx 1.53$ MHz (1.4–1.65 MHz) and cascode $\approx 6.08$ MHz (5.5–6.7 MHz by ZVTC; $\approx 7.1$ MHz is also acceptable if derived from exact transfer-function analysis), with all relevant capacitors included, the Miller multiplication of $C_{\mu1}$ greatly suppressed in the cascode, and $C_{\pi1}$ (with $R_S\parallel r_\pi$) identified as the new limit. +1: both values within $\pm 20\%$ of ZVTC (or exact) but no comparison/explanation, or one minor time constant omitted (e.g., omitting $C_{cs2}$ or $C_{\mu2}$ in the cascode). 0: only one circuit right. −2 (asserted as fact): cascode claimed slower, or $C_{\mu1}$ in the cascode Miller-multiplied by the full gain $-g_mR_L$.
