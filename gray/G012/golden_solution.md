# Golden Solution - G012

## Reference answer

The approximate unity-gain frequencies are 7.68 GHz at 0.2 mA and 9.83 GHz at 1 mA. Use the forward-active, short-circuit hybrid-π approximation with $V_T=26$ mV, $C_{je}\approx2C_{je0}=40$ fF, and negligible terminal parasitic corrections.

$$
g_m=\frac{I_C}{V_T},\quad C_\pi=\tau_Fg_m+C_{je},\quad C_\mu=\frac{C_{\mu0}}{\sqrt{1+V_{CB}/\psi_0}},\quad
f_T\approx\frac{g_m}{2\pi(C_\pi+C_\mu)},\quad
f_\beta\approx\frac{f_T}{\beta_0}.
$$

| Bias point | $g_m$ (mA/V) | $C_\pi+C_\mu$ (pF) | $f_T$ (GHz) | $f_\beta$ (MHz) | Gain at 1000 MHz |
|---|---|---|---|---|---|
| (1) 0.2 mA, 3 V | 7.69 | 0.159 | 7.68 | 76.8 | 7.66 |
| (2) 1 mA, 1 V | 38.5 | 0.623 | 9.83 | 98.3 | 9.78 |

On log–log axes, $|\beta|=\beta_0/\sqrt{1+(f/f_\beta)^2}$ starts near 100 at 0.1 MHz, passes through 70.7 at each pole, and approaches slope −1 (−20 dB/decade). Both unity crossings lie beyond 1000 MHz.

![Log–log current-gain curves for the two bias points](/q/G012/solution-curves.svg)

## Grading notes

+2: $f_T$ ≈ 7.3–8.1 GHz and 9.3–10.3 GHz, with curves flat at 100 up to $f_\beta = f_T/100$ (≈ 77 and 98 MHz) and falling at −20 dB/decade to ≈ 8 and ≈ 10 at 1000 MHz. +1: both $f_T$ right but the sketch only described loosely (e.g. corner frequencies not given), or one $f_T$ with a small slip. 0: one bias point right and the other wrong, or correct sketch shape with $f_T$ values off by a slip in both. -2 (asserted as fact): $f_T$ claimed lower at the higher current, $f_T$ computed as $f_\beta$ or as $\beta_0f_T$ confusion (off by 100×), or the curve drawn rolling off at $f_T$ instead of $f_\beta$.
