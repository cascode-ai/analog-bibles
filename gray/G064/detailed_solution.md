# Detailed solution - G064

### 1. Set up the DC bias equation

The gate voltage is $3\ \mathrm V+v_i$, and the drain is connected to the $5\ \mathrm V$ supply. The source is the output node. Both $R$ and the ideal $200\ \mu\mathrm A$ current sink draw current from this node to ground. The body is grounded, so at DC $V_{GS}=3\ \mathrm V-V_O$ and $V_{SB}=V_O$.

The drain current enters the output node through the source terminal. Applying Kirchhoff's current law gives
$$
I_D=200\ \mu\mathrm A+\frac{V_O}{R}.
$$

Let $\beta=\mu_n C_{ox}(W/L)=(90\ \mu\mathrm{A/V^2})(10)=900\ \mu\mathrm{A/V^2}$ and let $V_{OV}=V_{GS}-V_t$ be the overdrive voltage. Assume the NMOS is on and in saturation, so $V_{OV}>0$ and $V_{DS}\ge V_{OV}$. With $\lambda=0$, the saturated square law and the body-effect relation give
$$
I_D=\frac{\beta}{2}V_{OV}^2,\qquad
V_t(V_O)=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\right).
$$
Taking the positive square root for $V_{OV}$ and using $V_{GS}=3\ \mathrm V-V_O$ yields
$$
V_O=3\ \mathrm V - V_t(V_O)-\sqrt{\frac{2(200\ \mu\mathrm A+V_O/R)}{\beta}}.
$$
Both the threshold and overdrive depend on $V_O$, so solve this equation for the bias point before calculating the gain.

### 2. Solve for $V_O$ and check saturation

Start with a trial value of $1.500\ \mathrm V$. Substitute each trial voltage on the right-hand side of the bias equation to obtain the next voltage. The first pass uses
$$
\begin{aligned}
I_D&=200\ \mu\mathrm A+\frac{1.500\ \mathrm V}{100\ \mathrm{k\Omega}}
=215.00\ \mu\mathrm A,\\
V_t&=0.7\ \mathrm V+(0.19\ \mathrm{V^{1/2}})
\left(\sqrt{0.61\ \mathrm V+1.500\ \mathrm V}-\sqrt{0.61\ \mathrm V}\right)
\approx0.82760\ \mathrm V,\\
V_{OV}&=\sqrt{\frac{2(215.00\ \mu\mathrm A)}{900\ \mu\mathrm{A/V^2}}}
\approx 0.69121\ \mathrm V.
\end{aligned}
$$
The next estimate is $3\ \mathrm V-0.82760\ \mathrm V-0.69121\ \mathrm V\approx1.48119\ \mathrm V$. Three more passes give $1.48272\ \mathrm V$, $1.48260\ \mathrm V$, and $1.48261\ \mathrm V$. Evaluating the same current and voltage relations at $V_O\approx1.48261\ \mathrm V$ gives $I_D\approx214.83\ \mu\mathrm A$, $V_t\approx0.82646\ \mathrm V$, and $V_{OV}\approx0.69094\ \mathrm V$. The resistor draws $V_O/R\approx14.83\ \mu\mathrm A$ of the drain current.

The overdrive is positive, so the NMOS is on. Its drain-to-source voltage is $V_{DS}=5\ \mathrm V-V_O\approx3.5174\ \mathrm V$, which exceeds $V_{OV}$ and confirms saturation.

### 3. Linearize the drain current at the bias point

Differentiate the square law with respect to $V_{GS}$ at fixed $V_{SB}$ to obtain the gate transconductance
$$
g_m=\beta V_{OV}=\sqrt{2\beta I_D}
\approx(900\ \mu\mathrm{A/V^2})(0.69094\ \mathrm V)=621.84\ \mu\mathrm S.
$$
At fixed $V_{GS}$, a rise in $V_{SB}$ increases $V_t$ and reduces $I_D$. Since $V_{BS}=-V_{SB}$, the coefficient of $v_{bs}$ in the small-signal drain current is positive. The threshold slope and the resulting body transconductance are
$$
\begin{aligned}
\frac{\partial V_t}{\partial V_{SB}}
&=\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}
=\frac{0.19\ \mathrm{V^{1/2}}}{2\sqrt{0.61\ \mathrm V+1.48261\ \mathrm V}}
\approx0.06567,\\
g_{mb}
&=\frac{\partial I_D}{\partial V_{BS}}
=g_m\frac{\partial V_t}{\partial V_{SB}}
\approx40.84\ \mu\mathrm S.
\end{aligned}
$$

### 4. Apply small-signal KCL and find the gain

The ideal current sink has zero incremental current, and $\lambda=0$ makes the transistor output conductance zero. Thus the small-signal transistor current into the source node flows through $R$. The gate signal is $v_i$, the source signal is $v_o$, and the body is at ground. Substituting $v_{gs}=v_i-v_o$ and $v_{bs}=-v_o$ into the source-node equation gives
$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R}
\quad\Longrightarrow\quad
g_m v_i=\left(g_m+g_{mb}+\frac{1}{R}\right)v_o.
$$
Both the body transconductance and the load conductance add to the denominator, reducing the gain below unity. With $1/R=10.00\ \mu\mathrm S$,
$$
\frac{v_o}{v_i}
=\frac{g_m}{g_m+g_{mb}+1/R}
\approx\frac{621.84\ \mu\mathrm S}{(621.84+40.84+10.00)\ \mu\mathrm S}
\approx0.924.
$$
The DC output voltage is $V_O\approx1.48\ \mathrm V$, and the small-signal gain is $v_o/v_i\approx0.924$.
