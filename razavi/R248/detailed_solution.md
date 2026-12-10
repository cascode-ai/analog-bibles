# Detailed solution - R248

### 1. Modeling assumptions and low-supply regions

Take $M_1,M_2$ to be identical NMOS transistors with sources and bulks grounded ($V_{SB}=0$, $t_n=V_{THN}=0.7\ \mathrm{V}$, $\beta_n=\mu_nC_{ox}(W/L)_n$) and $M_3,M_4$ to be identical PMOS transistors with sources and bulks tied to $V_{DD}$ ($V_{BS}=0$, $t_p=|V_{THP}|=0.8\ \mathrm{V}$, $\beta_p=\mu_pC_{ox}(W/L)_p$). Define $I_{Di}$ as the nonnegative current magnitude of $M_i$. Sections 1–4 first develop the closed-form solution neglecting channel-length modulation ($\lambda=0$); Section 5 evaluates the substantive change when Table 2.1 $\lambda_n=0.1\ \mathrm{V}^{-1}$ and $\lambda_p=0.2\ \mathrm{V}^{-1}$ are included.

For $0\le V_{DD}\le t_n$, X follows the supply with zero current in $R_1$. The open Y node has no restoring current at any voltage between $0$ and $V_{DD}$, as both the NMOS and PMOS branches at Y are off in this range. The shaded band in the plot shows this freedom.

For $t_n<V_{DD}\le t_p$, the PMOS pair is off within the rails. The gate of $M_1$ is above threshold and the Y-node current must be zero, so $M_1$ operates in deep triode at $V_Y=0$. The diode-connected $M_2$ draws the resistor current. Under $\lambda=0$, solving $(V_{DD}-V_X)/R_1=\beta_n(V_X-t_n)^2/2$ for the nonnegative overdrive gives

$$
V_X=t_n+\frac{\sqrt{1+2\beta_nR_1(V_{DD}-t_n)}-1}{\beta_nR_1}.
$$

### 2. Which devices can stay saturated under $\lambda=0$?

Above $t_p=0.8\ \mathrm{V}$, $M_1$ and $M_3$ both conduct. Raising $V_X$ makes $M_1$ pull $V_Y$ down; the lower $V_Y$ increases the source-to-gate voltage of $M_4$, which injects more current into X. This is positive feedback, initiated by the current from $R_1$ into X.

Under $\lambda=0$, if all four devices were saturated, the two unity-ratio mirrors and Y-node KCL would force $I_{D2}=I_{D1}=I_{D3}=I_{D4}$. X-node KCL would then require $(V_{DD}-V_X)/R_1=0\implies V_X=V_{DD}$, leaving $V_{SD4}=0$ and contradicting $I_{D4}>0$. If only $M_1$ were assumed saturated, the positive $R_1$ current would require $I_{D4}<I_{D3}$, forcing $M_4$ into triode ($V_X-V_Y>t_p=0.8\ \mathrm{V}$), whereas $M_1$ saturation requires $V_X-V_Y\le t_n=0.7\ \mathrm{V}$—a contradiction. Hence, under $\lambda=0$, $M_1$ must be in triode whenever $V_{DD}>t_p$, while diode-connected $M_2$ and $M_3$ remain saturated.

### 3. Solve the $\lambda=0$ conducting branch

KCL at Y balances the saturated $M_3$ against $M_1$ in triode:
$$
I_{D3}=\frac{\beta_p}{2}(V_{DD}-V_Y-t_p)^2
=I_{D1}=\beta_n\left[(V_X-t_n)V_Y-\frac{V_Y^2}{2}\right].
$$
For $M_4$, $V_{SG4}=V_{DD}-V_Y$ and $V_{SD4}=V_{DD}-V_X$, so
$$
I_{D4}=
\begin{cases}
\beta_p\left[(V_{DD}-V_Y-t_p)(V_{DD}-V_X)-(V_{DD}-V_X)^2/2\right],
 & V_X-V_Y>t_p,\\[2pt]
I_{D3}, & V_X-V_Y\le t_p .
\end{cases}
$$
The saturated $M_2$ has $I_{D2}=\beta_n(V_X-t_n)^2/2$. Subtracting each mirror current from its diode-connected counterpart and completing the square gives, with $[z]_+=\max(z,0)$,
$$
\begin{aligned}
I_{D2}-I_{D1}
&=\frac{\beta_n}{2}\left[(V_X-t_n)^2-2(V_X-t_n)V_Y+V_Y^2\right]
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2,\\
I_{D3}-I_{D4}
&=\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
\end{aligned}
$$
Using $I_{D3}=I_{D1}$, substitute both differences into KCL at X:
$$
\frac{V_{DD}-V_X}{R_1}=I_{D2}-I_{D4}
=(I_{D2}-I_{D1})+(I_{D3}-I_{D4})
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2
+\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
$$

Let $\delta=V_X-t_n-V_Y>0$. For fixed $V_{DD}>t_p$, the Y equation becomes
$$
\frac{\beta_p}{2}(V_{DD}-t_p-V_Y)^2
=\frac{\beta_n}{2}V_Y^2+\beta_n\delta V_Y .
$$
For each $\delta\ge0$ it has a unique solution in $0<V_Y<V_{DD}-t_p$ with $-1<dV_Y/d\delta<0$, so $V_X=t_n+V_Y+\delta$ rises with $\delta$. In the X equation, $(V_{DD}-V_X)/R_1$ decreases while the right-hand side increases from $0$ at $\delta=0$, so bisection yields the unique solution.

For an illustrative sweep up to the textbook default $V_{DD}=3\ \mathrm{V}$ with $R_1=10\ \mathrm{k}\Omega$, $\beta_n=2.68\ \mathrm{mA/V^2}$, and $\beta_p=0.768\ \mathrm{mA/V^2}$ (corresponding to $W/L=20$ with standard Table 2.1 $\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$), the $\lambda=0$ model gives $(V_X,V_Y)\approx(0.757,0)\ \mathrm{V}$ at $V_{DD}=0.8\ \mathrm{V}$; $M_4$ enters triode ($V_X-V_Y=t_p$) at $V_{DD}\approx0.957\ \mathrm{V}$; and at $V_{DD}=3\ \mathrm{V}$ the nodes reach $(1.607,0.603)\ \mathrm{V}$ with both $M_1$ and $M_4$ in triode. With a sufficiently large $R_1$, $M_4$ remains saturated across the plotted range.

### 4. Large-resistance limit ($\lambda=0$)

At fixed $V_{DD}>t_p$ under $\lambda=0$, KCL at X gives $\beta_n\delta^2/2\le(V_{DD}-V_X)/R_1$, so $\delta\to0$ as $R_1\to\infty$. Since $t_p>t_n$, large $R_1$ puts $V_X-V_Y=t_n+\delta<t_p$ ($M_4$ saturated). Setting $\delta=0$ in the Y balance gives $\sqrt{\beta_p}(V_{DD}-t_p-V_Y)=\sqrt{\beta_n}V_Y$, hence
$$
V_Y\ \approx\ V_X-t_n\ \approx\
\frac{V_{DD}-t_p}{1+\sqrt{\beta_n/\beta_p}}.
$$
Both curves approach slope $1/(1+\sqrt{\beta_n/\beta_p})$ in this limit.

### 5. Effect of Table 2.1 channel-length modulation ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$)

When Table 2.1 channel-length modulation is included, the saturation loop-current ratio becomes
$$
\frac{I_{D4}}{I_{D2}}=\frac{I_{D1}}{I_{D2}}\cdot\frac{I_{D4}}{I_{D3}}
=\frac{1+\lambda_n V_Y}{1+\lambda_n V_X}\cdot\frac{1+\lambda_p(V_{DD}-V_X)}{1+\lambda_p(V_{DD}-V_Y)}.
$$
Whenever $V_Y<V_X$, both factors are strictly less than $1$, so $I_{D4}<I_{D2}$ can balance the positive $R_1$ current even when all four transistors are saturated ($V_X-t_n\le V_Y<V_X$). Consequently, the $\lambda=0$ exclusion of an all-saturated solution no longer holds at higher supplies (or larger $R_1$).

Solving the Level 1 SPICE equations with $\lambda_n=0.1\ \mathrm{V}^{-1}$ and $\lambda_p=0.2\ \mathrm{V}^{-1}$ for the same example parameters ($R_1=10\ \mathrm{k}\Omega$, $\beta_n=2.68\ \mathrm{mA/V^2}$, $\beta_p=0.768\ \mathrm{mA/V^2}$):
- $M_4$ enters triode at $V_{DD}\approx1.019\ \mathrm{V}$ ($V_X\approx0.843\ \mathrm{V}$, $V_Y\approx0.043\ \mathrm{V}$),
- $M_4$ re-enters saturation at $V_{DD}\approx2.011\ \mathrm{V}$ ($V_X\approx1.200\ \mathrm{V}$, $V_Y\approx0.400\ \mathrm{V}$),
- $M_1$ exits triode into all-saturation at $V_{DD}\approx2.763\ \mathrm{V}$ ($V_X\approx1.445\ \mathrm{V}$, $V_Y\approx0.745\ \mathrm{V}$),
- at $V_{DD}=3.0\ \mathrm{V}$, $(V_X,V_Y)\approx(1.519,0.865)\ \mathrm{V}$ ($V_Y>V_X-0.7\ \mathrm{V}=0.819\ \mathrm{V}$), with all four devices saturated ($V_Y$ is $+43\%$ higher than the $\lambda=0$ value of $0.603\ \mathrm{V}$).

Both the $\lambda=0$ baseline and the Table 2.1 $\lambda\ne0$ curves are plotted below.

![Supply sweep of the two node voltages](/q/R248/solution-voltage-sweep.svg)
