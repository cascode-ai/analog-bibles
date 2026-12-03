# Golden Solution - R202

## Reference answer

$$
A_v=-\frac{g_{m1}}{g_{m3}+1/r_{O1}+1/r_{O3}+1/r_{O5}}
=-g_{m1}\left(1/g_{m3}\parallel r_{O1}\parallel r_{O3}\parallel r_{O5}\right).
$$

- The common source node is an ac ground in differential mode. The diode-connected $M_3$ contributes $g_{m3}+1/r_{O3}$.
- The fixed-bias $M_5$ contributes only $1/r_{O5}$. The input device contributes the signal current and $1/r_{O1}$.

## Grading notes

- +2: Correct individual-device expression or equivalent form. The magnitude is accepted. A clearly labeled equal-parameter special case may accompany it.
- +1: Omits $r_{O5}$ or another $r_O$.
- 0: Uses $g_{m1}/(g_{m3}+g_{m5})$ with otherwise correct reasoning, or correctly identifies the circuit and parallel load but gives only an equal-parameter result such as $-g_m/(g_m+3/r_O)$.
- -2 if asserted as fact: Treats $M_5$ as diode-connected or assigns it a $g_{m5}$ load term, treats $M_3$ as a fixed-gate current source, or gives $g_{m1}(r_{O1}\parallel r_{O5})$.
