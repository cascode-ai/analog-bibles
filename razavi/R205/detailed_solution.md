# Detailed solution - R205

**Approach:** Use the input pair to find the current demanded at each output. Solve the PMOS load equations in each operating region. Device strengths and tail bias determine the shape and which branches the sweep can reach.

### 1. Input current steering

Assume a symmetric circuit and use the square-law model with $\lambda=\gamma=0$. Take a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ (input common mode $V_{DD}/2$). Let $X$ and $Y$ be the left and right outputs, $V_{out}=V_X-V_Y$, $P$ the NMOS common source, $\beta_n=\mu_nC_{ox}(W/L)_1=\mu_nC_{ox}(W/L)_2$, $\beta_5=\mu_pC_{ox}(W/L)_{5,6}$, $\beta_3=\mu_pC_{ox}(W/L)_{3,4}$, and $\Delta I=I_{D1}-I_{D2}$. Treat $I_{SS}$ as fixed while $M_7$ remains saturated. While both inputs are conducting in saturation, write $u_k=V_{ink}-V_P-V_{THN}$ and $I_{Dk}=\beta_nu_k^2/2$. Then $u_1-u_2=d$ and $u_1^2+u_2^2=2I_{SS}/\beta_n$. Hence $u_1+u_2=\sqrt{4I_{SS}/\beta_n-d^2}$, and the current difference follows by factoring $u_1^2-u_2^2$.

$$
d=V_{in1}-V_{in2}=2V_{in1}-V_{DD},\qquad
I_{D1,2}=\frac{I_{SS}\pm\Delta I}{2}.
$$

$$
\Delta I=\frac{\beta_n}{2}d\sqrt{\frac{4I_{SS}}{\beta_n}-d^2},
\qquad
|d|\le d_{\rm FS}=\sqrt{\frac{2I_{SS}}{\beta_n}} .
$$

At $|d|=d_{\rm FS}$ the lower-gate device just cuts off. Further drive in the same direction leaves the branch currents at $0$ and $I_{SS}$ as long as the conducting branch can carry the tail current. It may enter triode within this plateau.

### 2. Central branch with all four PMOS devices conducting in saturation

Let $a=V_{DD}-V_X-|V_{THP}|$ and $b=V_{DD}-V_Y-|V_{THP}|$, so $V_{out}=b-a$. $M_5$ and $M_4$ share overdrive $a$, and $M_6$ and $M_3$ share $b$. Applying the saturation square law to the four load currents gives

$$
\begin{aligned}
I_{D1}&=\tfrac12\beta_5 a^2+\tfrac12\beta_3 b^2,\\
I_{D2}&=\tfrac12\beta_5 b^2+\tfrac12\beta_3 a^2,\\
I_{SS}&=\tfrac12(\beta_5+\beta_3)(a^2+b^2),\\
\Delta I&=\tfrac12(\beta_5-\beta_3)(a^2-b^2).
\end{aligned}
$$

$$
a^2=\frac{I_{SS}}{\beta_5+\beta_3}+\frac{\Delta I}{\beta_5-\beta_3},
\qquad
b^2=\frac{I_{SS}}{\beta_5+\beta_3}-\frac{\Delta I}{\beta_5-\beta_3}.
$$

Use the nonnegative roots for $a$ and $b$. Check $|V_{out}|\le|V_{THP}|$ for the cross-coupled devices to remain saturated. This follows from $V_{SD3}=|V_{THP}|+a\ge b$ and the corresponding condition for $M_4$. The entire central branch satisfies this check when $\sqrt{2I_{SS}/(\beta_5+\beta_3)}\le|V_{THP}|$.

At balance $a=b=a_0=\sqrt{I_{SS}/(\beta_5+\beta_3)}$. The central PMOS equations give $dV_{out}/d\Delta I=-1/[(\beta_5-\beta_3)a_0]$. The steering law gives $d\Delta I/dd=g_{m1}=\sqrt{\beta_nI_{SS}}$ there. Using $g_{m5}=\beta_5a_0$ and $g_{m3}=\beta_3a_0$ yields $dV_{out}/dd=-g_{m1}/(g_{m5}-g_{m3})$. Since $dd/dV_{in1}=2$, the slope on the plotted axis is twice this value. At nonzero $a,b$, the product of the two cross-coupled transconductances divided by the two diode transconductances is $(\beta_3/\beta_5)^2$. For $\beta_3<\beta_5$ the central branch is locally stable in this quasistatic model with saturated inputs.

### 3. Cutoff boundary and outer branch

For the left output high, $a$ reaches zero at $I_{D1}/I_{D2}=\beta_3/\beta_5$. At that current ratio $V_X=V_{DD}-|V_{THP}|$ at the end of the central branch. Once $a=0$, $M_5$ and $M_4$ can be off for any higher $V_X$. While $M_3$ still has $V_{SD3}\ge b$, its current is independent of $V_X$. At this one input the load model therefore permits $V_{out}$ to range from $b=\sqrt{2I_{SS}/(\beta_5+\beta_3)}$ to $|V_{THP}|$. At the latter endpoint $M_3$ is just at the saturation boundary. The span shrinks to zero if these two voltages coincide.

For smaller $I_{D1}/I_{D2}$, $M_6$ alone supplies $I_{D2}$. $M_3$ must operate in triode and supply $I_{D1}$. Use the root with $0\le V_{SD3}\le b$.

$$
\begin{aligned}
b&=\sqrt{2I_{D2}/\beta_5},\\
I_{D1}&=\beta_3(bV_{SD3}-V_{SD3}^2/2),\\
V_{SD3}&=b-\sqrt{b^2-2I_{D1}/\beta_3}.
\end{aligned}
$$

$$
V_{out}=V_X-V_Y
=|V_{THP}|+\sqrt{\frac{2I_{D2}}{\beta_5}-\frac{2I_{D1}}{\beta_3}} .
$$

This outer branch has positive restoring conductance at the two outputs: the diode sets $Y$, and the triode output conductance of $M_3$ restores $X$. At full steering $I_{D1}=0$ and $I_{D2}=I_{SS}$. Then $V_{SD3}=0$, so $X$ reaches $V_{DD}$ and $V_{out}=|V_{THP}|+\sqrt{2I_{SS}/\beta_5}$. Exchanging sides gives the other outer branch and the negative plateau.

### 4. Stronger or critical cross-coupling

For $\beta_3>\beta_5$, the central branch has regenerative positive feedback. With the voltage headroom checks above, two outer equilibria coexist around balance. Define $\Delta I_c=I_{SS}(\beta_3-\beta_5)/(\beta_5+\beta_3)>0$. On the increasing sweep the positive-output branch ends at $\Delta I=+\Delta I_c$, where $I_{D1}/I_{D2}=\beta_3/\beta_5$. The output then switches to the negative branch. The decreasing sweep exchanges the sides and switches at $\Delta I=-\Delta I_c$. At $\beta_3=\beta_5$, the all-saturated load equations require $\Delta I=0$ and fix $a^2+b^2$, leaving the ideal central gain singular.

If a cross-coupled PMOS enters triode before a diode reaches cutoff, use its triode current in KCL at that earlier boundary. A different tail bias can also invalidate the constant-current assumption. The example plot uses the conditions in Steps 1–3.

### 5. Numerical check and sketch

Use illustrative values $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $V_{THP}=-0.8\ \mathrm{V}$ ($\lambda=\gamma=0$), $\beta_n=2$, $\beta_5=1$ and $\beta_3=0.8$ or $1.2$, all in $\mathrm{mA/V^2}$, with $I_{SS}=0.200\ \mathrm{mA}$. Take an illustrative tail overdrive of $0.25\ \mathrm V$ so that its saturation can be checked.

- The steering law gives $d_{\rm FS}=0.44721\ \mathrm V$. The plateaus begin at $V_{in1}=1.27639$ and $1.72361\ \mathrm V$, with $V_{out}=\pm1.43246\ \mathrm V$.
- For $\beta_3=0.8\ \mathrm{mA/V^2}$, $a_0=0.33333\ \mathrm V$ and the central slope versus $V_{in1}$ is $-18.97\ \mathrm{V/V}$. The cutoff boundary occurs at $|\Delta I|=22.22\ \mu\mathrm A$, or $V_{in1}\approx1.48240$ and $1.51760\ \mathrm V$. Its neutral interval spans $|V_{out}|=0.47140$ to $0.80000\ \mathrm V$. At $V_{in1}=1.490\ \mathrm V$, the steering law gives $\Delta I\approx-12.64\ \mu\mathrm A$, and Step 2 gives $V_{out}\approx+0.199\ \mathrm V$. At $1.400\ \mathrm V$, $I_{D1}=0.040\ \mathrm{mA}$ and $I_{D2}=0.160\ \mathrm{mA}$, so Step 3 gives $V_{out}=0.8\ \mathrm V+\sqrt{0.22\ \mathrm{V^2}}\approx1.269\ \mathrm V$.
- For $\beta_3=1.2\ \mathrm{mA/V^2}$, $|\Delta I_c|\approx18.18\ \mu\mathrm A$. This gives $V_{in1}\approx1.51439\ \mathrm V$ on the increasing sweep and $1.48561\ \mathrm V$ on the decreasing sweep. The center zoom shows the two outer branches and the unstable central equilibrium.
- At balance $V_P=1.5-0.7-\sqrt{I_{SS}/\beta_n}=0.484\ \mathrm V$ and it rises as current steers. Before full steering, the NMOS saturation requirement is $V_D\ge V_{in,k}-V_{THN}\le1.024\ \mathrm V$, while the loads keep both drains at or above $1.568\ \mathrm V$. On a plateau the conducting drain is $V_D=1.568\ \mathrm V$. When the higher gate exceeds $V_D+V_{THN}$, use $I_{SS}=\tfrac12\beta_n[(V_{in,k}-V_{THN}-V_P)^2-(V_{in,k}-V_{THN}-V_D)^2]$ for that NMOS in triode. The resulting $V_P$ keeps rising with the higher gate and stays above the assumed tail overdrive.

![Example differential output versus input 1, showing the ideal transitions and hysteresis branches](/q/R205/solution-transfer.svg)

**Common mistake:** Adding $g_{m3}$ to $g_{m5}$ in the differential gain. The gate of $M_3$ sees the opposite output, which gives a negative differential conductance.

**Common mistake:** Treating the vertical interval for weaker cross-coupling as hysteresis. Both sweeps reach it at the same input in the ideal model.
