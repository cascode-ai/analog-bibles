# Golden Solution - R318

## Reference answer

For matched halves use $R=R_1=R_2$ and $C=C_1=C_2$. The load gate gets $v_G=v_o/(1+sRC)$ and the output supplies $(g_{m3}+sC)v_G$. With the other capacitances and output conductances neglected,

$$
Z_L(s)=\frac{1+sRC}{g_{m3}+sC},\qquad
H(s)=-g_{m1}Z_L(s).
$$

The zero is at $-1/(RC)$ and the pole at $-g_{m3}/C$. The load is inductive for $R>1/g_{m3}$, when the zero comes first and the gain rises. The gain can fall through unity only for $g_{m1}R<1<g_{m1}/g_{m3}$. In that case the phase lag relative to dc is $\arctan(\omega C/g_{m3})-\arctan(\omega RC)<90^\circ$. The circuit therefore cannot provide 135° of lag at a falling unity crossing with the stated capacitances.

## Grading notes

- Approximate credit split is 50% for the transfer function, 30% for the inductive condition and 20% for the phase argument.
- +2: Correct transfer function, inductive condition and reasoned conclusion about the falling unity crossing. Finite $r_O$ is accepted if used consistently. A phase analysis that counts dc inversion should also account for the gain rising when the load supplies phase lead.
- +1: Correct transfer function and inductive condition, with the last part unsupported by a phase argument.
- 0: Correct transfer function, with the inductive condition wrong or missing.
- -2 (asserted as fact): Swap the pole and zero, treat $M_3$ as a fixed-gate current source at all frequencies, or infer a second-order differential response from the two matched gate capacitors alone.
