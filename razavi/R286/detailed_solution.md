# Detailed solution - R286

### Output-node equation and transfer function

The ideal input voltage source fixes $V_X=V_{in}$. An ideal controlled source $-AV_{in}$ ($A>0$) drives Y through $R_{out}>0$. The feedback capacitor $C_F$ connects X to Y. Voltages are changes from the initial operating point.

<!-- diagram: diagram-01.cir -->

Write KCL for the currents leaving Y and use zero initial changes in the Laplace transform.

$$
\frac{V_Y+AV_{in}}{R_{out}}+sC_F(V_Y-V_{in})=0,
\qquad
V_Y(1+s\tau)=V_{in}(sR_{out}C_F-A),
\qquad
\tau=R_{out}C_F.
$$

The voltage ratio is $H(s)=(sR_{out}C_F-A)/(1+s\tau)$. The pole is at $-1/\tau$, and the feedback capacitor contributes a numerator term that cancels the amplifier term at the right-half-plane zero $s_z=+A/(R_{out}C_F)$. The DC gain is $-A$, and the high-frequency gain is $1$.

### Step response

For the ideal step $V_{in}(s)=\Delta V/s$, multiply $H(s)$ by $\Delta V/s$. In the partial-fraction expansion the coefficient of $1/s$ is $-A$ after factoring out $\Delta V$. Matching the coefficient of $s$ in the combined numerator gives the other coefficient $R_{out}C_F+A\tau$.

$$
\begin{aligned}
V_Y(s)
&=\Delta V\frac{sR_{out}C_F-A}{s(1+s\tau)}\\
&=\Delta V\left[-\frac{A}{s}+\frac{R_{out}C_F+A\tau}{1+s\tau}\right]\\
&=\Delta V\left[-\frac{A}{s}+\frac{A+1}{s+1/\tau}\right].
\end{aligned}
$$

The inverse transform of $1/(s+1/\tau)$ is $e^{-t/\tau}$ for $t\ge 0$. Thus

$$
V_Y(t)=\Delta V\left[-A+\left(A+1\right)e^{-t/\tau}\right],
\qquad t\ge0 .
$$

At $t=0^+$ the output is $\Delta V$ and at $t\to\infty$ it is $-A\Delta V$. The initial value also follows by integrating KCL across the step. The resistor supplies no impulse, so $V_X-V_Y$ remains continuous and Y jumps with X.
