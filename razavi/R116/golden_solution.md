# Golden Solution - R116

## Reference answer

The exact small-signal gain of the common-source stage $M_2$ is

$$
A_v=\frac{v_{out}}{v_{in}}=-\frac{g_{m2}r_{O2}R_D}{R_D+r_{O2}+R_S+g_{m2}r_{O2}R_S}.
$$

The diode-connected load $M_3$ and source degeneration $M_1$ give

$$
R_D=\frac{1}{g_{m3}}\parallel r_{O3},\qquad R_S=\frac{1}{g_{m1}}\parallel r_{O1}.
$$

If $R_D+R_S\ll r_{O2}(1+g_{m2}R_S)$, $g_{m1}r_{O1}\gg1$, and $g_{m3}r_{O3}\gg1$, then

$$
A_v\approx -\frac{g_{m1}g_{m2}}{g_{m3}(g_{m1}+g_{m2})}.
$$

## Grading notes

- +2 points for the exact degenerated common-source gain using $R_D=(1/g_{m3})\parallel r_{O3}$ and $R_S=(1/g_{m1})\parallel r_{O1}$, or an equivalent form.
- +1 point for stating the large-$r_O$ gain as an approximation, or for one algebra slip.
- 0 points for a correct method with an incorrect final expression due to an algebra error.
- −2 points for explicitly ignoring the degeneration by $M_1$ and giving a gain of the form $-g_{m2}/g_{m3}$, taking the output at the source of $M_2$, asserting positive gain, or replacing a diode-connected device with $r_O$ alone.
