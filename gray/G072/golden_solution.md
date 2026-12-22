# Golden Solution - G072

## Reference answer

Use the BJT small-signal model with $i_c=g_m v_{be}=\beta_0 i_b$, $i_e=(\beta_0+1)i_b$, and $r_\pi=\beta_0/g_m$. The supply rails are at ac ground, and the ideal $I_{EE}$ current sources are open in the small-signal circuit.

### Differential mode

The inputs are $\pm v_{id}/2$. The midpoints of $R_L$ and $R_E$ are at ac ground by symmetry, so the half-circuit collector load is $R_C\parallel(R_L/2)$ and its emitter resistance is $R_E/2$. With $i_b$ taken at the left base,
$$
v_{i1}=i_b\left[r_\pi+(\beta_0+1)\frac{R_E}{2}\right],
\qquad
v_{o1}=-\beta_0i_b\left(R_C\parallel\frac{R_L}{2}\right).
$$
Since $v_{od}=2v_{o1}$ and $v_{id}=2v_{i1}$,
$$
A_{dm}=-\frac{g_m\left(R_C\parallel\frac{R_L}{2}\right)}
{1+g_m\frac{R_E}{2}\left(1+\frac{1}{\beta_0}\right)},
\qquad
R_{id}=2r_\pi+(\beta_0+1)R_E.
$$
For $\beta_0\gg 1$, $A_{dm}\approx-\dfrac{R_C\parallel(R_L/2)}{1/g_m+R_E/2}$.

### Common mode

Both inputs equal $v_{ic}$. Each bridging resistor has equal voltages at its ends, so neither carries signal current. With the current source open, emitter KCL gives $i_e=(\beta_0+1)i_b=0$. Thus $i_b=i_c=0$ and $v_{oc}=0$, giving
$$
A_{cm}=0,\qquad R_{ic}=\infty.
$$

## Grading notes

- +2 for all four results with half-circuit reasoning. Use $R_C\parallel(R_L/2)$ and $R_E/2$ for $A_{dm}$. The factor $1+1/\beta_0$ is optional. The other results are $A_{cm}=0$, $R_{id}=2r_\pi+(\beta_0+1)R_E$, and $R_{ic}=\infty$.
- +1 for one minor slip, such as using $\beta_0$ in place of $\beta_0+1$ in $R_{id}$ or omitting a factor in one place.
- 0 for about half correct, for example, correct $A_{dm}$ and $R_{id}$ but a finite $A_{cm}$ of the form $-R_C/R_E$ without justification.
- −2 for asserting that the differential half circuit uses the full $R_L$ or $R_E$, that the common-mode half circuit includes $R_L$ or $R_E$, or that $A_{dm}$ is independent of $R_E$.
