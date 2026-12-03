# Golden Solution - R208

## Reference answer

### Negligible channel-length modulation

$$A_v\big|_{\lambda=0}=-\frac{g_{m1}}{g_{m5}}\frac{(g_{m3}+g_{mb3})R_1/2}{1+(g_{m3}+g_{mb3})R_1/2}.$$

At $X$, the signal current divides between $R_1/2$ and the cascode source. Only the cascode current drives the diode load.

### Finite output resistances

Use $R_X=r_{O1}\parallel(R_1/2)$, $Z_L=(1/g_{m5})\parallel r_{O5}$, $G_3=g_{m3}+g_{mb3}$.

$$A_v=-\frac{g_{m1}Z_L(1+G_3r_{O3})R_X}{r_{O3}+(1+G_3r_{O3})R_X+Z_L}.$$

## Grading notes

- +2: Correct current division with the treatment of body effect stated. Accept a consistent finite-$\lambda$ extension.
- +1: Silently omits body effect with the rest correct, or uses $R_1$ in place of $R_1/2$.
- 0: Correct current-division structure at $X$, with an algebra error.
- -2 (asserted as fact): Gain independent of $R_1$, treating $R_1$ as input-pair source degeneration, or treating the cascode as a source follower to the output.
