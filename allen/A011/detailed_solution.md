# Detailed solution - A011

With $v_{in}=0$ the left end of $R_1$ is grounded, so $R_1$ and $R_3$ are in parallel from node $v_1$ to ground; write $R_{13}=R_1\parallel R_3=R_1R_3/(R_1+R_3)$. Drive the output with a test voltage $v_o$ and find the current $i_o$ it supplies. The Miller route reflects the bridging resistor $R_2$ to the output; the direct route writes KCL at the two nodes.

### Step 1 — Node-to-node gain $K$

Node $v_1$ is connected only to $R_{13}$ (to ground) and to $R_2$ (to the output). It is therefore a plain divider of the test voltage:

$$
v_1=v_o\,\frac{R_{13}}{R_2+R_{13}},
\qquad
K\equiv\frac{v_o}{v_1}=1+\frac{R_2}{R_{13}}.
$$

This $K$ is exact for the test excitation, so Miller's theorem will introduce no approximation.

### Step 2 — Output resistance by Miller's theorem

The original current in $R_2$ directed from the output toward $v_1$ is $(v_o-v_1)/R_2$. With $v_1=v_o/K$, the same current is drawn from the output by a grounded Miller resistance

$$
\frac{v_o}{(v_o-v_1)/R_2}
=\frac{R_2K}{K-1}
=R_2+R_{13}.
$$

The companion element at $v_1$ has value $R_2/(1-K)=-R_{13}$. The two shunts at $v_1$ cancel, so use the original divider relation from Step 1 to evaluate the controlled-source current after the replacement:

$$
g_mv_1=\frac{g_m}{K}v_o
=\frac{g_mR_{13}}{R_2+R_{13}}v_o .
$$

The test source supplies the $R_4$ current, the output Miller current and the controlled-source current. Adding their contributions gives

$$
\frac{i_o}{v_o}
=\frac{1}{R_4}+\frac{1}{R_2+R_{13}}+\frac{g_mR_{13}}{R_2+R_{13}},
\qquad
R_{out}=R_4\parallel\frac{R_2+R_{13}}{1+g_mR_{13}}.
$$

### Step 3 — Output resistance by direct nodal analysis

KCL at node $v_1$ with $G_k=1/R_k$:

$$
(G_1+G_2+G_3)\,v_1=G_2v_o .
$$

The test current leaving the source splits into $R_4$, the controlled source and $R_2$:

$$
i_o=G_4v_o+g_mv_1+G_2(v_o-v_1).
$$

Substituting $v_1$:

$$
\frac{i_o}{v_o}=G_4+\frac{G_2(G_1+G_3+g_m)}{G_1+G_2+G_3}.
$$

Multiplying through by $R_1R_2R_3R_4$ and inverting:

$$
R_{out}=\frac{v_o}{i_o}=\frac{R_4(R_1R_2+R_1R_3+R_2R_3)}{R_1R_2+R_1R_3+R_1R_4+R_2R_3+R_3R_4+g_mR_1R_3R_4}.
$$

### Step 4 — Comparison

Expanding the Miller form, with $R_{13}=R_1R_3/(R_1+R_3)$,

$$
\frac{R_2+R_{13}}{1+g_mR_{13}}=\frac{R_1R_2+R_1R_3+R_2R_3}{R_1+R_3+g_mR_1R_3},
$$

and its parallel combination with $R_4$ is exactly the nodal result. The two methods agree exactly because Step 1 uses the true ratio of the two node voltages under the output test excitation with the input grounded.
