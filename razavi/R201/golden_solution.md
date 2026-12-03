# Golden Solution - R201

## Reference answer

$$
A_v=-\frac{g_{m1}r_{O1}r_{O3}(1-g_{m3}R_1)}
{R_1+r_{O1}+r_{O3}+g_{m3}r_{O1}r_{O3}}.
$$

In the left half circuit, $A$ is the drain of $M_3$ and $B$ is the drain of $M_1$ and gate of $M_3$. With the tail at ac ground and $v_d=v_{in1}-v_{in2}$, the node equations are

$$
-g_{m3}v_B-\frac{v_A}{r_{O3}}
=\frac{v_A-v_B}{R_1}
=g_{m1}\frac{v_d}{2}+\frac{v_B}{r_{O1}}.
$$

The gain crosses zero at $R_1=1/g_{m3}$. As both output resistances tend to infinity, $A_v\to-g_{m1}(1/g_{m3}-R_1)$.

## Grading notes

- +2: Exact expression or an equivalent form. The $\lambda=0$ limit accompanied by a correct finite-$r_O$ treatment also qualifies. Use a consistent sign convention for gain or magnitude.
- +2 also applies to a stated or evident equal-parameter assumption with the exact result $g_m r_O^2(g_mR_1-1)/(g_m r_O^2+2r_O+R_1)$.
- +1: Gives only the $\lambda=0$ result, with the difference $1/g_{m3}-R_1$.
- 0: Correct node equations with an algebra error.
- -2 if asserted as fact: Uses $-g_{m1}(1/g_{m3}+R_1)$ or $-g_{m1}/g_{m3}$, or takes the output at the drain of $M_1$.
