# Detailed solution - G072

### Small-signal model

In Fig. 1, $R_L$ joins the two collectors, $R_E$ joins the two emitters, and each collector connects through its own $R_C$ to $+V_{CC}$. Each emitter has its own ideal bias current sink $I_{EE}$ to $-V_{EE}$. For small signals, the supply rails are at ac ground and the current sinks are open because their currents are constant.

Linearize each matched BJT about its forward-active bias point, with $I_C=\alpha_0 I_{EE}$, $g_m=I_C/V_T$, and $r_\pi=\beta_0/g_m$. With $r_o$, $r_\mu$, and $r_b$ neglected as specified, the small-signal relations are
$$
v_{be}=v_b-v_e=r_\pi i_b,\qquad
i_c=g_m v_{be}=\beta_0 i_b,\qquad
i_e=i_b+i_c=(\beta_0+1)i_b.
$$
Here $v_b$ and $v_e$ are the base and emitter voltages, $i_b$ and $i_c$ enter the base and collector, and $i_e$ leaves the emitter. Use $i_b$ of the left transistor in both input-resistance definitions.

### Differential mode

Apply $v_{i1}=v_{id}/2$ and $v_{i2}=-v_{id}/2$. The circuit is symmetric and the excitation is antisymmetric, so the voltages at the two ends of each bridging resistor are equal in magnitude and opposite in sign. The midpoint of each resistor is therefore at ac ground. In the left half circuit the collector sees $R_C\parallel(R_L/2)$ to ground, and the emitter sees $R_E/2$ to ground.

Use the emitter resistor voltage to relate the applied base voltage to $i_b$, and use the collector load to find the output. A positive $i_c$ draws current from the collector node, so the output voltage has a minus sign.
$$
\begin{aligned}
v_{i1}&=v_{be}+v_e
=r_\pi i_b+i_e\frac{R_E}{2}
=i_b\left[r_\pi+(\beta_0+1)\frac{R_E}{2}\right],\\
v_{o1}&=-i_c\left(R_C\parallel\frac{R_L}{2}\right)
=-\beta_0 i_b\left(R_C\parallel\frac{R_L}{2}\right).
\end{aligned}
$$

The right output is $-v_{o1}$, so $v_{od}=2v_{o1}$. Both $v_{od}$ and $v_{id}$ are twice their corresponding half-circuit voltages. Taking the ratio and substituting $r_\pi=\beta_0/g_m$ gives
$$
\begin{aligned}
A_{dm}
&=\frac{2v_{o1}}{2v_{i1}}
=-\frac{\beta_0\left(R_C\parallel\frac{R_L}{2}\right)}
{r_\pi+(\beta_0+1)\frac{R_E}{2}}\\
&=-\frac{g_m\left(R_C\parallel\frac{R_L}{2}\right)}
{1+g_m\frac{R_E}{2}\left(1+\frac{1}{\beta_0}\right)}.
\end{aligned}
$$
For $\beta_0\gg 1$, set $1+1/\beta_0\approx1$ to obtain $A_{dm}\approx-\dfrac{R_C\parallel(R_L/2)}{1/g_m+R_E/2}$.

The input resistance uses the full differential voltage and the base current of one transistor. Dividing the base-voltage equation by $i_b$ and multiplying by two gives
$$
R_{id}=\frac{2v_{i1}}{i_b}
=2\left[r_\pi+(\beta_0+1)\frac{R_E}{2}\right]
=2r_\pi+(\beta_0+1)R_E.
$$

### Common mode

Apply $v_{i1}=v_{i2}=v_{ic}$. The two collectors have equal voltages, and the two emitters have equal voltages. The signal currents through $R_L$ and $R_E$ are zero. With the ideal current sink also open for small signals, emitter KCL in either half gives
$$
i_e=(\beta_0+1)i_b=0
\quad\Rightarrow\quad
i_b=0,\qquad i_c=0,\qquad v_{be}=0.
$$
Thus the emitters follow the inputs. Each collector voltage is $-i_cR_C=0$, so the average output is zero. A nonzero common-mode input draws zero base current. Therefore
$$
A_{cm}=\frac{v_{oc}}{v_{ic}}=0,
\qquad
R_{ic}=\infty.
$$
The common-mode rejection ratio is infinite in this ideal model.
