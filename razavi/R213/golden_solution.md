# Golden Solution - R213

## Reference answer

$$A_v=-g_{m1}(r_{O1}\parallel r_{O3})\approx-24.4\ \mathrm{V/V}.$$

Use a left-minus-right output for the sign, assuming $V_b$ and the input bias keep $M_1$–$M_4$ in saturation. At $I_D=I_{SS}/2$ and $k_n=\mu_n C_{ox}(W/L)$,

$$
g_{m1}=\sqrt{2k_nI_D}\approx3.66\ \mathrm{mS},\qquad
r_{O1}\approx20\ \mathrm{k}\Omega,\quad r_{O3}\approx10\ \mathrm{k}\Omega.
$$

Each $r_O$ is estimated with $1/(\lambda |I_D|)$. The gate and source of the PMOS load are at AC ground.

## Grading notes

- +2: Gain magnitude 24.4 (±5%). Allow small differences from including $1+\lambda V_{DS}$.
- +1: One output-resistance slip, with the result within ±25%.
- 0: Correct formula with a large arithmetic error.
- -2 (asserted as fact): Diode-load gain $g_{m1}/g_{m3}$, using the full 1 mA in $r_O$, or presenting the single-ended half-gain as the differential gain.
