# Golden Solution - R165

## Reference answer

At $\Delta V=V_{in1}-V_{in2}=50$ mV, $G_m$ is 5.14 mS with a 2 mA tail current and 3.61 mS with a 1 mA tail current. The ratio is about 1.42, close to $\sqrt{2}$.

In the two-device saturation region, differentiate the current difference with $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$ and $K=4I_{SS}/\beta$.

$$G_m=\frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}}.$$

The reductions relative to $G_{m0}=\sqrt{\beta I_{SS}}$ are 0.63% at 2 mA and 1.26% at 1 mA.

## Grading notes

- +2: About 5.14 mS (±0.4%, i.e. 5.12–5.16 mS) with the comparison (about $\sqrt{2}$ times 3.61 mS), using the finite-$\Delta V$ expression.
- +1: Equilibrium values 5.18/3.66 mS with the comparison, even though they are within 1.3% of the exact values, or the comparison is missing.
- 0: One case right.
- -2 (asserted as fact): $G_m$ doubles (to 7.3 mS) with the current, or decreases with increasing current.
