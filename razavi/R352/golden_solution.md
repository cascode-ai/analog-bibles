# Golden Solution - R352

## Reference answer

$$\overline{V_{n,in}^2}\Big|_{1/f} = \frac{1}{C_{ox}f}\left[\frac{K_N}{(WL)_1} + \frac{g_{m3}^2}{g_{m1}^2}K_P\left(\frac{1}{(WL)_3} + \frac{1}{(WL)_4}\right)\right]$$
$$\overline{I_{n,in}^2}\Big|_{1/f} = \frac{1}{C_{ox}f}\left[g_{m2}^2K_N\left(\frac{1}{(WL)_2} + \frac{1}{(WL)_0}\right) + g_{m3}^2K_P\left(\frac{1}{(WL)_3} + \frac{1}{(WL)_4}\right)\right]$$

- Without the capacitors, the diode-connected devices pass their noise to the mirror gates: $M_4$ carries the fixed current $I_2$, so its gate-referred noise $V_{n4}$ appears unchanged at the gate of $M_3$; $M_3$'s current noise becomes $g_{m3}(V_{n4} - V_{n3})$. Likewise $M_2$'s becomes $g_{m2}(V_{n2} - V_{n0})$.
- Voltage (input shorted, output short-circuit currents): $M_1$ gives $g_{m1}V_{n1}$, $M_3$/$M_4$ give $g_{m3}(V_{n4} - V_{n3})$; $M_2$'s noise goes into the input source. Transconductance $g_{m1}$.
- Current (input open): with $\lambda = 0$, $M_1$ carries exactly $M_2$'s current, so $M_2$/$M_0$ noise $g_{m2}(V_{n2} - V_{n0})$ flows to the output; $M_3$/$M_4$ noise adds at the output; $M_1$'s own noise has no effect. Current gain 1.
- (If $g_{mb1}$ is kept, the output short-circuit noise current PSD is divided by $(g_{m1}+g_{mb1})^2$ instead of $g_{m1}^2$, multiplying both terms of $\overline{V_{n,in}^2}$ by $g_{m1}^2/(g_{m1}+g_{mb1})^2$.)
- Compared with the capacitor-bypassed case, the diode devices double the mirror contributions for equal sizes; the input-referred current now contains $M_0$'s noise.

## Grading notes

+2: both expressions equivalent to the reference, with the $M_4$ noise added to $M_3$'s and the $M_0$ noise added to $M_2$'s.

+1: a single diode-device or mirror contribution omitted from one of the two quantities (e.g., $M_0$ omitted from $\overline{I_{n,in}^2}$, or the $M_3$/$M_4$ load noise omitted from $\overline{I_{n,in}^2}$) with everything else right; or body effect $(g_{m1}+g_{mb1})$ retained consistently in $\overline{V_{n,in}^2}$ (both terms carrying $(g_{m1}+g_{mb1})^2$ in the denominator, i.e., $g_{m1}^2/(g_{m1}+g_{mb1})^2$ on $M_1$'s term and $g_{m3}^2/(g_{m1}+g_{mb1})^2$ on $M_3$/$M_4$'s term).

0: the capacitor-bypassed result ($M_0$ and $M_4$ both ignored) given with otherwise correct analysis; or one quantity fully right while the other has a conceptual/structural error (e.g., $M_2$'s noise included in $\overline{V_{n,in}^2}$ with $\overline{I_{n,in}^2}$ right, or $M_1$'s noise included in $\overline{I_{n,in}^2}$ with $\overline{V_{n,in}^2}$ right).

-2 (asserted as fact): both quantities wrong (e.g., $M_2$'s noise in $\overline{V_{n,in}^2}$ and $M_1$'s noise in $\overline{I_{n,in}^2}$), the diode-device noise claimed to be strongly attenuated, or flicker noise treated as white.
