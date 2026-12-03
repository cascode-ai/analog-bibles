# Golden Solution - R203

## Reference answer

$$
R_S=r_{O1}\parallel r_{O3},\qquad
R_{cas}=r_{O5}+[1+(g_{m5}+g_{mb5})r_{O5}]R_S.
$$

$$
A_v=g_{m1}\left(1-\frac{r_{O5}}{R_{cas}}\right)
(R_D\parallel R_{cas})>0.
$$

- $M_1$ drives the right cascode $M_6$. Raising $V_{in1}$ lowers the right output and raises the left output under differential drive.
- If $[g_{m5}+g_{mb5}+1/r_{O5}]R_S\gg1$, then $A_v\approx+g_{m1}(R_D\parallel R_{cas})$.

## Grading notes

- +2: Correct gain magnitude $g_{m1}(R_D\parallel R_{cas})$ under the stated approximation or the exact form, with $r_{O1}\parallel r_{O3}$ at the cascode source and a positive sign or correct non-inverting interpretation.
- +1: Omits $g_{mb5}$, leaves the sign unaddressed, or approximates $R_{cas}$ by $g_{m5}r_{O5}(r_{O1}\parallel r_{O3})$ when $R_D$ dominates.
- 0: Correct structure but omits $r_{O3}$ or $r_{O1}$ from $R_{cas}$.
- -2 if asserted as fact: Gives an inverting gain of magnitude $g_{m1}R_D$ by overlooking the crossed connections and cascode, treats $M_3$ or $M_4$ as diode-connected signal-path devices, or treats the input PMOS as NMOS and concludes the gain is inverting.
