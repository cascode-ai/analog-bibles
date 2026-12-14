# Detailed solution - R297

### Group the capacitances

$M_1$ has a fixed gate bias, an input at its source S and a grounded bulk. Its small-signal current from drain X into S is $-GV_S$ because $v_{gs1}=v_{bs1}=-V_S$. $M_2$ has its source and bulk grounded, so $C_{SB2}$ has zero signal voltage. Both ideal current sources are open for small signals. The following definitions group the remaining capacitances:

$$
G=g_{m1}+g_{mb1},\quad C_S=C_{GS1}+C_{SB1},\quad
C_X=C_{GD1}+C_{DB1}+C_{GS2},\quad F=C_{GD2},\quad C_Y=C_{DB2}.
$$

<!-- diagram: diagram-01.cir -->

### Write the current balances

The three equations are KCL at S, X and the output:

$$
\begin{aligned}
(V_{in}-V_S)/R_S&=(G+sC_S)V_S,\\
s(C_X+F)V_X-sFV_{out}&=GV_S,\\
(g_{m2}-sF)V_X+s(C_Y+F)V_{out}&=0.
\end{aligned}
$$

The first equation already gives $V_S/V_{in}=1/(1+GR_S+sR_SC_S)$ because $r_{O1}$ is infinite. In the last two equations, eliminating $V_X$ uses the determinant

$$
s^2(C_X+F)(C_Y+F)+sF(g_{m2}-sF)
=s[g_{m2}F+s\Xi],
\qquad
\Xi=C_XC_Y+(C_X+C_Y)F.
$$

Combining the two stages gives

$$
\frac{V_{out}}{V_{in}}
=\frac{G(sF-g_{m2})}
{[1+GR_S+sR_SC_S]\,s(g_{m2}F+s\Xi)} .
$$

### Read the poles

With positive capacitances and $F>0$, the denominator factors give

$$
s_{\rm in}=-\frac{1/R_S+G}{C_S},\qquad
s_0=0,\qquad
s_2=-\frac{g_{m2}F}{\Xi},\quad \Xi=C_XC_Y+(C_X+C_Y)F .
$$

At the source, with the input drive set to zero, $C_S$ sees $R_S\parallel 1/G$, which also gives $s_{\rm in}$. The transfer numerator gives a right-half-plane zero at $s=g_{m2}/F$. The two-node pair integrates only once because the gate–drain branch is driven by the transconductance of $M_2$. For comparison, if finite shunt conductances are included at X and the output, the constant term of the two-node determinant is their product. Adding only one shunt therefore leaves an origin pole in that modified model as well.
