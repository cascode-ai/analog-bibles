# Detailed solution - R248

### 1. Low-supply regions

Let $t_n=0.7$ V, $t_p=0.8$ V, and $\beta_n,\beta_p$ be the square-law parameters of the NMOS and PMOS devices. Define $I_{Di}$ as the nonnegative current magnitude of $M_i$. For $0\le V_{DD}\le t_n$, X follows the supply with zero current in $R_1$. The open Y node has no restoring current at any voltage between 0 and $V_{DD}$, as both the NMOS and PMOS branches at Y are off in this range. The shaded band shows this freedom.

For $t_n<V_{DD}\le t_p$, the PMOS pair is off within the rails. The gate of $M_1$ is above threshold and the Y-node current must be zero. Its triode current is zero at $V_Y=0$. The diode-connected $M_2$ draws the resistor current. Solving $(V_{DD}-V_X)/R_1=\beta_n(V_X-t_n)^2/2$ for the nonnegative overdrive gives

$$
V_X=t_n+\frac{\sqrt{1+2\beta_nR_1(V_{DD}-t_n)}-1}{\beta_nR_1}.
$$

### 2. Which devices can stay saturated?

Above $t_p$, $M_1$ and $M_3$ both conduct.

Once both mirrors conduct, raising $V_X$ makes $M_1$ pull $V_Y$ down. The lower $V_Y$ increases the source-to-gate voltage of $M_4$, which injects more current into X. This is positive feedback. $R_1$ supplies the initial current to X.

If all devices were saturated, the two mirror ratios and Y-node KCL would give $I_{D2}=I_{D1}=I_{D3}=I_{D4}$. X-node KCL would then give $V_X=V_{DD}$, leaving zero $V_{SD4}$ and contradicting $I_{D4}>0$. If just $M_1$ were assumed saturated, the positive $R_1$ current would require $I_{D4}<I_{D3}$, so $M_4$ would be in triode. This requires $V_X-V_Y>t_p$, whereas $M_1$ saturation requires $V_X-V_Y\le t_n$. Hence $M_1$ must be in triode. The diode-connected $M_2$ and $M_3$ remain saturated.

### 3. Solve the conducting branch and plot it

KCL at Y balances the saturated $M_3$ against $M_1$ in triode:
$$
I_{D3}=\frac{\beta_p}{2}(V_{DD}-V_Y-t_p)^2
=I_{D1}=\beta_n\left[(V_X-t_n)V_Y-\frac{V_Y^2}{2}\right].
$$
For $M_4$, use $V_{SG4}=V_{DD}-V_Y$ and $V_{SD4}=V_{DD}-V_X$. The current in each region is
$$
I_{D4}=
\begin{cases}
\beta_p\left[(V_{DD}-V_Y-t_p)(V_{DD}-V_X)-(V_{DD}-V_X)^2/2\right],
 & V_X-V_Y>t_p,\\[2pt]
I_{D3}, & V_X-V_Y\le t_p .
\end{cases}
$$
The saturated $M_2$ has $I_{D2}=\beta_n(V_X-t_n)^2/2$. Subtract the mirror currents from the corresponding saturated diode currents and complete the square. For the PMOS in triode, the squared term is $(V_{SG4}-t_p-V_{SD4})^2=(V_X-V_Y-t_p)^2$. In that region the subtraction is $\beta_p[(V_{SG4}-t_p)^2/2-(V_{SG4}-t_p)V_{SD4}+V_{SD4}^2/2]$. The deficit vanishes in saturation. With $[z]_+=\max(z,0)$, the two differences are
$$
\begin{aligned}
I_{D2}-I_{D1}
&=\frac{\beta_n}{2}\left[(V_X-t_n)^2-2(V_X-t_n)V_Y+V_Y^2\right]
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2,\\
I_{D3}-I_{D4}
&=\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
\end{aligned}
$$
Using $I_{D3}=I_{D1}$, substitute both current differences into KCL at X:
$$
\frac{V_{DD}-V_X}{R_1}=I_{D2}-I_{D4}
=(I_{D2}-I_{D1})+(I_{D3}-I_{D4})
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2
+\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
$$

Let $\delta=V_X-t_n-V_Y$, the difference between the overdrive and drain-to-source voltage of $M_1$. For fixed $V_{DD}>t_p$, the Y equation becomes
$$
\frac{\beta_p}{2}(V_{DD}-t_p-V_Y)^2
=\frac{\beta_n}{2}V_Y^2+\beta_n\delta V_Y .
$$
For each $\delta\ge0$ it has one solution in $0<V_Y<V_{DD}-t_p$, since the left side decreases with $V_Y$ and the right side increases. Differentiating that balance gives $-1<dV_Y/d\delta<0$, so $V_X=t_n+V_Y+\delta$ increases with $\delta$. In the X equation, the resistor current then decreases while the sum of squares increases. At $\delta=0$ the right side is zero and $V_X<V_{DD}$. When $V_X=V_{DD}$, the right side is positive. Bisection gives the unique $\delta>0$.

For $R_1=10\ \mathrm{k}\Omega$, $\beta_n=2.68\ \mathrm{mA/V^2}$ and $\beta_p=0.768\ \mathrm{mA/V^2}$, the PMOS pair turns on at 0.8 V with $(V_X,V_Y)\approx(0.757,0)$ V. $M_4$ enters triode at about 0.957 V, satisfying $V_X-V_Y=t_p$. The curve continues to $(1.607,0.603)$ V at a 3 V supply, where the right branch is still in triode on the NMOS side. With a sufficiently large $R_1$, $M_4$ can remain saturated throughout the conducting part of this sweep.

### 4. Large-resistance limit

At fixed $V_{DD}>t_p$, KCL at X gives $\beta_n\delta^2/2\le(V_{DD}-V_X)/R_1$, so $\delta$ tends to zero as $R_1$ grows. Since $t_p>t_n$, a sufficiently large $R_1$ puts $V_X-V_Y=t_n+\delta$ below $t_p$, and $M_4$ is saturated. Taking the positive square root of the Y equation at $\delta=0$ gives $\sqrt{\beta_p}(V_{DD}-t_p-V_Y)=\sqrt{\beta_n}V_Y$, so
$$
V_Y\ \approx\ V_X-t_n\ \approx\
\frac{V_{DD}-t_p}{1+\sqrt{\beta_n/\beta_p}}.
$$
Both curves have slope $1/(1+\sqrt{\beta_n/\beta_p})$ in this limit. Increasing $\beta_n$ relative to $\beta_p$ reduces that slope.

![Supply sweep of the two node voltages](/q/R248/solution-voltage-sweep.svg)
