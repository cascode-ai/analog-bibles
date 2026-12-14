# Detailed solution - A010

In [Fig. 1] the input and output halves are coupled only through the controlled source, so the transresistance is the input-node resistance times the output gain. Writing the exact result of [Fig. 2] in the same resistance form shows term by term what the Miller simplification discards.

### Step 1 — Transresistance of the simplified circuit

At the input of [Fig. 1], $i_{in}$ flows into $R_1\parallel R_2'$ with $R_2'=R_2/(1+g_mR_3)$:

$$
R_1\parallel R_2'=\frac{R_1\dfrac{R_2}{1+g_mR_3}}{R_1+\dfrac{R_2}{1+g_mR_3}}
=\frac{R_1R_2}{R_1+R_2+g_mR_1R_3},
\qquad v_1=i_{in}\,(R_1\parallel R_2').
$$

At the output, the source $g_mv_1$ draws current from the output node to ground, so all of it flows up through $R_3$: $v_{out}=-g_mR_3v_1$. Combining,

$$
\left.\frac{v_{out}}{i_{in}}\right|_{\text{Fig. 1}}=-\frac{g_mR_1R_2R_3}{R_1+R_2+g_mR_1R_3}.
$$

### Step 2 — Exact result from the original circuit

In Fig. 2, the bridge $R_2$ connects node A ($v_1$) to node B ($v_{out}$). With $G_k=1/R_k$, KCL gives

$$
i_{in}=(G_1+G_2)v_1-G_2v_{out},
\qquad
(G_2+G_3)v_{out}=(G_2-g_m)v_1.
$$

The second equation follows by writing the current entering node B through $R_2$ as $G_2(v_1-v_{out})$ and equating it to the sum $G_3v_{out}+g_mv_1$ leaving that node. Multiply the first equation by $G_2-g_m$ and use the second equation to eliminate $v_1$. The resulting coefficient of $v_{out}$ is $(G_1+G_2)(G_2+G_3)-G_2(G_2-g_m)$. Expand it and multiply the resulting fraction's numerator and denominator by $R_1R_2R_3$:

$$
\left.\frac{v_{out}}{i_{in}}\right|_{\text{Fig. 2}}=\frac{(G_2-g_m)R_1R_2R_3}{(G_1G_2+G_1G_3+G_2G_3+g_mG_2)R_1R_2R_3}
=\frac{R_1R_3(1-g_mR_2)}{R_1+R_2+R_3+g_mR_1R_3}.
$$

### Step 3 — Compare term by term

The two results differ in two places.

| | Numerator | Denominator |
|---|---|---|
| Exact [Fig. 2] | $R_1R_3(1-g_mR_2)$ | $R_1+R_2+R_3+g_mR_1R_3$ |
| Simplified [Fig. 1] | $R_1R_3(-g_mR_2)$ | $R_1+R_2+g_mR_1R_3$ |

1. The numerator term $1$ comes from the feedforward coefficient $G_2$ in $(G_2-g_m)v_1$. Fig. 1 omits this path. It is negligible compared with the controlled-source term when $g_mR_2\gg1$.
2. In the exact denominator, $R_3$ comes from the term $G_1G_2$ after conversion to resistances. It reflects the extra output conductance $G_2$: the output-node equation has $G_2+G_3$ in Fig. 2 and only $G_3$ in Fig. 1. The $R_3$ term is negligible when $R_3\ll R_1+R_2+g_mR_1R_3$. In particular, $R_3\ll R_2$ ensures this for positive resistances and $g_m\ge0$.

The two results are close when both contributions are small.

### Step 4 — Size and direction of the error

The ratio of the two magnitudes, for $g_mR_2>1$, is

$$
\frac{|\text{simplified}|}{|\text{exact}|}=\frac{g_mR_2}{g_mR_2-1}\cdot\frac{R_1+R_2+R_3+g_mR_1R_3}{R_1+R_2+g_mR_1R_3}>1,
$$

since both factors exceed 1: the simplified circuit always overstates the magnitude. At $g_mR_2=1$ the exact transresistance is zero. For $0<g_mR_2<1$ the exact result is positive because feedforward through $R_2$ dominates. The simplified result is negative throughout this positive-$g_m$ range.

Numerical example with $R_1=10$ kΩ, $R_2=100$ kΩ, $g_m=1$ mS ($g_mR_2=100$):

| $R_3$ | Exact | Simplified | Overstatement |
|---|---|---|---|
| 10 kΩ | −45.0 kΩ | −47.6 kΩ | 5.8 % |
| 1 kΩ | −8.18 kΩ | −8.33 kΩ | 1.9 % |

For $R_3=10$ kΩ, for instance, exact: $(10\ \mathrm{k\Omega})(10\ \mathrm{k\Omega})(1-100)/(10+100+10+100)\ \mathrm{k\Omega}=-45.0$ kΩ; simplified: $-(1\ \mathrm{mS})(10)(100)(10)\ (\mathrm{k\Omega})^3/(10+100+100)\ \mathrm{k\Omega}=-47.6$ kΩ. The error shrinks as $R_3/R_2$ falls, as Step 3 predicts.
