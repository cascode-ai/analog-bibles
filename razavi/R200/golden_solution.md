# Golden Solution - R200

## Reference answer

$$
A_v=-g_{m1}\left(r_{O1}\parallel r_{O3}\parallel R_1\right).
$$

- The shared PMOS gate voltage is the average of the two outputs because $R_1=R_2$ and the gates draw no current. This average is zero for differential signals.
- Each half therefore sees the full resistor $R_1$ to ac ground in parallel with $r_{O1}$ and $r_{O3}$.

## Grading notes

- +2: Correct expression or equivalent form. The magnitude is accepted.
- +1: Omits one $r_O$.
- 0: Uses $R_1/2$ in place of $R_1$.
- -2 if asserted as fact: Treats $M_3$ or $M_4$ as diode-connected and inserts $1/g_{m3}$ in the differential load, or puts $R_1$ in series.
