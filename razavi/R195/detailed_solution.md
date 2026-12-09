# Detailed solution - R195

### Step 1 — Identify the regenerative load

Let $X$ and $Y$ be the left and right output voltages, $P$ the source-node voltage of the input pair, and $u=V_{in1}$. Adopt the complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-u$ and output polarity $V_{out}=X-Y$ (reversing this polarity mirrors the curve). The gate of $M_3$ is at $Y$, and the gate of $M_4$ is at $X$.

At a conducting symmetric bias, let $v_Y=-v_X$ and keep the inputs fixed. The common source is an AC virtual ground by symmetry. A rise of $X$ makes the gate of $M_3$ fall, increasing its current into $X$ by $g_{m3}v_X$. The output conductances $g_{ds1}$ and $g_{ds3}$ act in the opposite direction. With a node capacitance $C$,

<!-- diagram: diagram-01.cir -->

$$C\frac{dv_X}{dt}=\bigl(g_{m3}-g_{ds1}-g_{ds3}\bigr)v_X.$$

In saturation $g_{dsk}=1/r_{Ok}$. If $g_{m3}>g_{ds1}+g_{ds3}$, the balanced differential mode is unstable. Then a strong-feedback realization can have separate high-left and high-right branches. The device data do not fix the stability condition or the switching thresholds universally.

### Step 2 — Set up one square-law example

Take $V_{DD}=3\ \mathrm V$ (so $V_{in2}=3\ \mathrm V-u$), $\beta_n=2$, $\beta_p=0.2$ and $\beta_5=40/9$, all in $\mathrm{mA/V^2}$, with $V_b=1.0$ V. Neglect channel-length modulation and body effect ($\lambda=\gamma=0$) for this DC example. The fixed tail overdrive is $0.3$ V, giving a nominal saturated current $\beta_5(0.3\ \mathrm V)^2/2=0.20$ mA. Use $T_n=0.7$ V and $T_p=0.8$ V.

For overdrive $a$ and forward drain-source magnitude $z$, the current magnitude is

$$
F(a,z;\beta)=
\begin{cases}
0, & a\le0,\\
\beta(az-z^2/2), & 0\le z<a,\\
\beta a^2/2, & z\ge a>0.
\end{cases}
$$

The three node balances are

$$
\begin{aligned}
I_1&=F(u-P-T_n,X-P;\beta_n)
    =F(3\ \mathrm V-Y-T_p,3\ \mathrm V-X;\beta_p),\\
I_2&=F(3\ \mathrm V-u-P-T_n,Y-P;\beta_n)
    =F(3\ \mathrm V-X-T_p,3\ \mathrm V-Y;\beta_p),\\
I_1+I_2&=F(0.3\ \mathrm V,P;\beta_5).
\end{aligned}
$$

At $u=0$ on the high-left branch, $M_1$ and $M_4$ are off. $M_3$ charges $X$ to 3 V, and $M_2$ and $M_5$ bring $Y=P=0$ as the current collapses. Thus the branch starts at $+3$ V. Interchanging sides gives the opposite end.

### Step 3 — Continue the high-left branch

For $u\le0.7$ V the high-left branch stays at the zero-current endpoint. As $u$ rises, $M_1$ draws current and $M_4$ remains off while $X\ge2.2$ V. In this interval, $M_2$ conducts with zero drain-source voltage, so

$$
Y=P,\quad I_2=0,\quad I_1=F(0.3\ \mathrm V,P;\beta_5)
=F(u-P-T_n,X-P;\beta_n).
$$

Solve for $P$ with the input NMOS saturated. With $a_3=3\ \mathrm V-P-T_p$, the conducting PMOS is in triode and $3\ \mathrm V-X=a_3-\sqrt{a_3^2-2I_1/\beta_p}$. At $u=1.0$ V this gives $P\approx0.05086$ V, $I_1\approx0.06207$ mA and $X\approx2.85039$ V, hence $V_{out}\approx+2.79952$ V. The tail enters saturation at $u=0.3\ \mathrm V+T_n+\sqrt{2I_{SS}/\beta_n}\approx1.44721$ V. At $u=1.5$ V, the output is still $+1.98836$ V.

$M_4$ starts to conduct at $X=2.2$ V. Substitution into the triode law of $M_3$ with $I_1=0.20$ mA gives $P=Y=0.550$ V and $u\approx1.69721$ V. This is a device-region boundary.

### Step 4 — Find the switching point and mirror the branch

Beyond the boundary, continue the same equilibrium with $Y$ as parameter. Here $M_1,M_4,M_5$ are saturated, $M_2,M_3$ are in triode. Define $s=3\ \mathrm V-X$ and $q=Y-P$. By the output-node balances in Step 2, the triode current of $M_3$ equals $I_1$ and the saturation current of $M_4$ equals $I_2$. Add them to use the saturated tail current $I_{SS}$.

$$
\begin{aligned}
I_{SS}=I_1+I_2
&=\beta_p\left[(3\ \mathrm V-Y-T_p)s-\frac{s^2}{2}\right]
  +\frac{\beta_p}{2}(s-T_p)^2\\
&=\beta_p\left[(3\ \mathrm V-Y-2T_p)s+\frac{T_p^2}{2}\right].
\end{aligned}
$$

The expansion cancels the two $s^2/2$ terms. Solving for $s$ gives

$$s=\frac{I_{SS}/\beta_p-T_p^2/2}{3\ \mathrm V-Y-2T_p},\qquad X=3\ \mathrm V-s.$$

At the chosen $Y$, the current of $M_4$ fixes $I_2$. Use $I_1=I_{SS}-I_2$ and the saturation law of $M_1$ to obtain its overdrive $a_1$.

$$I_2=\frac{\beta_p}{2}(s-T_p)^2,\qquad
a_1=\sqrt{\frac{2(I_{SS}-I_2)}{\beta_n}},\qquad P=Y-q,\qquad u=P+T_n+a_1.$$

Substitute $P=Y-q$ and $u=P+T_n+a_1$ into the overdrive $a_2$ of $M_2$, and use its triode current with $V_{DS2}=q$.

$$
\begin{aligned}
a_2&=3\ \mathrm V-u-P-T_n
=3\ \mathrm V-2T_n-2Y-a_1+2q,\\
I_2&=\beta_n(a_2q-q^2/2)
=\beta_n\left[(3\ \mathrm V-2T_n-2Y-a_1)q+\frac{3}{2}q^2\right].
\end{aligned}
$$

The quadratic term comes from $2q\cdot q-q^2/2=3q^2/2$.

Take the positive root for $q$. For increasing input, the stable high-left branch ends at the maximum of $u(Y)$, found by solving $du/dY=0$. This gives $Y=0.57818$ V, $P=0.57188$ V and $X=2.17257$ V. The calculated $q=0.00630$ V is below the $M_2$ overdrive of 0.00912 V. At the same point $s=0.82743$ V is below the $M_3$ overdrive of 1.62182 V. The tail remains saturated. The output jumps to the high-right branch, obtained from the high-left branch by $(u,V_{out})\mapsto(3\ \mathrm V-u,-V_{out})$.

To find the output just after the upward jump, evaluate the Step 3 high-left branch at the mirrored input $u_m=3\ \mathrm V-1.71900\ \mathrm V\approx1.28100$ V. Here $M_5$ is in triode, and $M_1$ is saturated. Their current balance is

$$\frac{\beta_n}{2}(u_m-P-T_n)^2=\beta_5\left[(0.30\ \mathrm V)P-\frac{P^2}{2}\right].$$

The root is $P\approx0.174674$ V, below the 0.30 V tail overdrive. Step 3 then gives $X\approx2.540234$ V and $Y=P$. Reverse the sign for the high-right branch.

$$V_{out,\mathrm{after}}=-(X-P)\approx-(2.540234-0.174674)\ \mathrm V=-2.36556\ \mathrm V.$$

| Event | Increasing sweep | Decreasing sweep |
|---|---:|---:|
| Switching input | 1.71900 V | 1.28100 V |
| Differential output just before | +1.59439 V | −1.59439 V |
| Differential output just after | −2.36556 V | +2.36556 V |

The vertical arrows represent these jumps at fixed input. The two states persist at the same input within the illustrated hysteresis window.

![Calculated differential transfer and switching jumps for one latch example](/q/R195/solution-transfer.svg)
