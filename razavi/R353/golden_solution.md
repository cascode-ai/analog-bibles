# Golden Solution - R353

## Reference answer

$$\overline{V_{n,in}^2}\Big|_{1/f} = \frac{K_N}{C_{ox}f}\left[\frac{1}{(WL)_1} + \frac{g_{m2}^2}{g_{m1}^2}\cdot\frac{1}{(WL)_2}\right]$$

- $M_1$'s gate-referred flicker noise is directly in series with the input.
- $M_2$'s flicker noise is a current $g_{m2}V_{n2}$ into the output node, whose impedance is $1/(g_{m1}+g_{mb1})$: output noise $g_{m2}V_{n2}/(g_{m1}+g_{mb1})$. The gain is $g_{m1}/(g_{m1}+g_{mb1})$, so the referred value is $g_{m2}V_{n2}/g_{m1}$: the body effect cancels (and still cancels even if finite $r_{O1}, r_{O2}$ are retained, since both the gain and output impedance share the denominator $g_{m1}+g_{mb1}+r_{O1}^{-1}+r_{O2}^{-1}$).
- Same form as the thermal result $4kT\gamma(1/g_{m1} + g_{m2}/g_{m1}^2)$; to reduce it, make $M_1$ large in area and $g_{m2}$ small (large overdrive) and large in area.

## Grading notes

+2: expression equivalent to the reference, with the $(g_{m2}/g_{m1})^2$ weight on $M_2$, and an explicit derivation showing that $M_1$'s body effect cancels in the input-referred noise. +1: correct final expression obtained by only stating that $g_{mb1}$ is neglected without analyzing whether $M_1$'s body effect changes the result; or a sound derivation that treats the body effect inconsistently so that $(g_{m1}+g_{mb1})^2$ remains in the denominator of the $M_2$ term (whether or not noted as approximate). 0: only $M_1$'s term. -2 (asserted as fact): $M_2$'s noise said not to reach the output, $M_2$'s term weighted by $g_{m2}/g_{m1}$ to the first power or by $g_{m2}^2$ without division, or PMOS coefficients used for these NMOS devices.
