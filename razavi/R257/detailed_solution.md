# Detailed solution - R257

### Determine which mirror loses saturation

Use positive current magnitudes. KCL gives $I_{D2}=I_{REF}+|I_{D4}|$ and $I_{D1}=|I_{D3}|$. Within the supply rails, positive $I_{REF}$ turns on $M_2$, so $V_X>0.7\ \mathrm V$. At $V_Y=0$, $M_1$ would carry zero current while $M_3$ would conduct. Thus Y must be positive, $M_1$ conducts, and its positive current requires positive overdrive in $M_3$ and $M_4$.

Let $d=V_X-V_Y$. The source of $M_4$ is at $V_{DD}$, its gate is at Y, and its drain is at X. Its terminal voltages and triode condition are
$$
V_{SG4}=V_{DD}-V_Y,\qquad V_{SD4}=V_{DD}-V_X,
$$
$$
V_{SD4}<V_{SG4}-|V_{THp}|
\quad\Longleftrightarrow\quad
V_{DD}-V_X<V_{DD}-V_Y-|V_{THp}|
\quad\Longleftrightarrow\quad
d>0.8\ \mathrm V.
$$
Diode-connected $M_2$ and $M_3$ are saturated when on. If both mirror outputs also saturate, $I_{D1}=I_{D2}$ and $|I_{D4}|=|I_{D3}|$, so KCL forces $I_{REF}=0$. Saturation of $M_1$ requires $V_Y\ge V_X-0.7\ \mathrm V$, or $d\le0.7\ \mathrm V$, which would also keep $M_4$ saturated. Thus $M_1$ must be in triode at positive $I_{REF}$, and $M_4$ reaches the edge of saturation at $d=0.8\ \mathrm V$.

### Solve for the two node voltages

Let $\beta_n,\beta_p$ be the pair coefficients, each equal to $\mu C_{ox}(W/L)$ for its device type. The PMOS diode overdrive is $V_{DD}-V_Y-|V_{THp}|=2.2\ \mathrm V-V_Y$. The square-law currents are
$$
\begin{aligned}
I_{D2}&=\frac{\beta_n}{2}(V_X-0.7\,\mathrm V)^2,\\
I_{D1}&=\beta_n\left[(V_X-0.7\,\mathrm V)V_Y-\frac{V_Y^2}{2}\right],\\
|I_{D3}|&=\frac{\beta_p}{2}(2.2\,\mathrm V-V_Y)^2,\\
|I_{D4}|&=
\begin{cases}
\frac{\beta_p}{2}(V_{SG4}-|V_{THp}|)^2,& d\le0.8\,\mathrm V,\\
\beta_p\left[(V_{SG4}-|V_{THp}|)V_{SD4}-V_{SD4}^2/2\right],&d>0.8\,\mathrm V.
\end{cases}
\end{aligned}
$$
KCL at X, combined with $I_{D1}=|I_{D3}|$ from Y, gives
$$
I_{REF}=I_{D2}-|I_{D4}|=(I_{D2}-I_{D1})+(|I_{D3}|-|I_{D4}|).
$$
At fixed overdrive, subtracting the triode current from the saturation current gives $\beta(V_{ov}-V_{DS})^2/2$, with $V_{SD}$ used for PMOS. The NMOS current difference is therefore $\beta_n(d-0.7\,\mathrm V)^2/2$. The PMOS difference is zero in saturation and $\beta_p(d-0.8\,\mathrm V)^2/2$ in triode. Also, substituting $V_X=d+V_Y$ into the current of $M_1$ gives
$$
\begin{aligned}
I_{D1}
&=\beta_n\left[(d+V_Y-0.7\,\mathrm V)V_Y-\frac{V_Y^2}{2}\right]\\
&=\beta_n\left[(d-0.7\,\mathrm V)V_Y+V_Y^2-\frac{V_Y^2}{2}\right]
=\beta_n\left[(d-0.7\,\mathrm V)V_Y+\frac{V_Y^2}{2}\right].
\end{aligned}
$$
Substituting the current differences into the X balance and equating the simplified $I_{D1}$ to $|I_{D3}|$ yields the two node equations.

$$
\begin{aligned}
I_{REF}&=\tfrac12\beta_n(d-0.7\,\mathrm V)^2+\tfrac12\beta_p\max(d-0.8\,\mathrm V,0)^2,\\
\beta_n[(d-0.7\,\mathrm V)V_Y+V_Y^2/2]&=\tfrac12\beta_p(2.2\,\mathrm V-V_Y)^2,\qquad V_X=d+V_Y.
\end{aligned}
$$
For $d>0.7\ \mathrm V$ the first equation increases monotonically with $d$. The second gives
$$
\frac{dV_Y}{dd}=-\frac{\beta_n V_Y}{\beta_n(d-0.7\,\mathrm V+V_Y)+\beta_p(2.2\,\mathrm V-V_Y)}.
$$
This derivative is between $-1$ and zero, so $V_Y$ falls and $V_X=d+V_Y$ rises. At $d=0.8\ \mathrm V$ the additional squared term begins with zero value and zero derivative, so the voltage curves join smoothly.

### Examine the origin and the plotted range

Taking $d\to0.7\ \mathrm V$ in the second balance gives
$$
V_Y(0^+)=\frac{2.2\,\mathrm V}{1+\sqrt{\beta_n/\beta_p}},\qquad
V_X(0^+)=V_Y(0^+)+0.7\,\mathrm V .
$$
Exactly at $I_{REF}=0$, both mirrors can be saturated with any common current up to this edge value, or both can be off with $V_X\le0.7\ \mathrm V$ and $V_Y\ge2.2\ \mathrm V$. The curve endpoints at zero therefore mark a right-hand limit.

The example uses $\beta_n=2.68\ \mathrm{mA/V^2}$ and $\beta_p=0.768\ \mathrm{mA/V^2}$. The two limits are $1.4671$ and $0.7671\ \mathrm V$. The PMOS boundary is $(2.68\ \mathrm{mA/V^2})(0.1\ \mathrm V)^2/2=0.01340\ \mathrm{mA}$, with $V_X=1.5060\ \mathrm V$, $V_Y=0.7060\ \mathrm V$.

At $I_{REF}=0.100\ \mathrm{mA}$, $M_4$ is already in triode. Let $z=d-0.8\ \mathrm V>0$. Substitute $d-0.7\ \mathrm V=z+0.1\ \mathrm V$ into the current equation and expand:
$$
\frac{\beta_n+\beta_p}{2}z^2+\beta_n(0.1\,\mathrm V)z
+\frac{\beta_n}{2}(0.1\,\mathrm V)^2-I_{REF}=0.
$$
$$
(1.724\ \mathrm{mA/V^2})z^2+(0.268\ \mathrm{mA/V})z-0.08660\ \mathrm{mA}=0.
$$
The quadratic formula gives the positive root $z\simeq0.15949\ \mathrm V$, so $d\simeq0.95949\ \mathrm V$. Substitute this into the Y balance and collect powers of $V_Y$:
$$
\frac{\beta_n-\beta_p}{2}V_Y^2+
[\beta_n(d-0.7\,\mathrm V)+\beta_p(2.2\,\mathrm V)]V_Y
-\frac{\beta_p}{2}(2.2\,\mathrm V)^2=0.
$$
$$
(0.9560\ \mathrm{mA/V^2})V_Y^2+(2.38504\ \mathrm{mA/V})V_Y-1.85856\ \mathrm{mA}=0 .
$$
The positive root is $V_Y\simeq0.62345\ \mathrm V$ and $V_X=d+V_Y\simeq1.58295\ \mathrm V$ ($1.5829\ \mathrm V$ to four decimal places). The solution has $0<V_Y<2.2\ \mathrm V$, $V_X<V_{DD}$, and $d>0.8\ \mathrm V$, consistent with both mirror outputs operating in triode.

The supplied model reaches $V_X=V_{DD}$ at $I_{REF}=\beta_n(V_{DD}-0.7\ \mathrm V)^2/2=7.0886\ \mathrm{mA}$, since $M_4$ then has zero source-drain voltage. The sketch ends there. Above the supply rail, the forward-region model used here does not describe the reference branch and its junctions.

![Formula-based voltage curves with an enlarged view of the PMOS transition](/q/R257/solution-voltages.svg)
