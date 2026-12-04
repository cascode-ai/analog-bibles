# Golden Solution - R223

## Reference answer

With both NMOS devices biased in saturation and finite $r_{O1}$,

$$\frac{V_{out1}}{V_{in}}=-g_{m1}r_{O1},\qquad \frac{V_{out2}}{V_{in}}=0.$$

- Both ideal current sources are small-signal open circuits. With $i_1,i_2$ directed from drain to source, KCL at the drain of $M_1$ gives $i_1=0$, and KCL at the common source node P gives $i_1+i_2=0$. Thus $v_{out2}=-R_1i_2=0$.
- The gate and bulk of $M_2$ are at ac ground. With $v_{out2}=0$, its current equation gives $0=-(g_{m2}+g_{mb2}+1/r_{O2})v_P$, so $v_P=0$.
- The body-effect terms vanish at $v_P=0$. For $M_1$, $0=g_{m1}v_{in}+v_{out1}/r_{O1}$, which gives the first gain.

## Grading notes

The two gains carry equal weight.

- +2: Both gains correct, with the zero-current reasoning.
- +1: Both gains correct with incomplete reasoning, or a slip of the form $-(1+g_{m1}r_{O1})$ for the first gain with zero second output.
- 0: One gain correct, subject to the specific cases above and below.
- -2 if asserted as fact: A nonzero second gain such as $g_mR_1/2$ from a standard differential-pair analysis, an infinite first gain, or a virtual-ground half-circuit result of the form $-g_{m1}r_{O1}/2$ accompanied by a nonzero second output.
