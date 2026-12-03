# Golden Solution - R199

## Reference answer

$$
A_v=-g_{m1}\left(r_{O1}\parallel r_{O3}\parallel\frac{R_1}{2}\right).
$$

- The output voltages have opposite small-signal changes. The midpoint of the single resistor between them is at ac ground, so each half sees $R_1/2$.
- The input and PMOS load contribute $r_{O1}$ and $r_{O3}$. The fixed PMOS gate bias makes its controlled-source current zero in the small-signal model.

## Grading notes

- +2: Correct expression or equivalent form. The magnitude is accepted.
- +1: Omits one $r_O$.
- 0: Uses $R_1$ in place of $R_1/2$.
- -2 if asserted as fact: Treats $M_3$ or $M_4$ as diode-connected and inserts $1/g_{m3}$ in the load, or ignores $R_1$ or puts it in series.
