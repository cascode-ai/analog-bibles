# Detailed solution — G065

### 1. Set up the dc bias equations

In Fig. 1, the drain connects to the $5\ \mathrm V$ supply. The gate has a $3\ \mathrm V$ dc bias with the input signal $v_i$ superimposed. The source is the output node. The $200\ \mu\mathrm A$ ideal current sink points from that node toward ground, and $R=10\ \mathrm{k\Omega}$ connects across the same two nodes. The body is grounded as specified in the problem.

At dc, $V_{SB}=V_O$ and $V_{GS}=3\ \mathrm V-V_O$. The drain current enters the source node and supplies both parallel branches. Kirchhoff’s current law (KCL) therefore gives

$$
I_D=200\ \mu\mathrm A+\frac{V_O}{R}.
$$

Assume saturation and check it after solving. Define $\beta=\mu_n C_{ox}(W/L)=900\ \mu\mathrm{A/V^2}$ and the overdrive $V_{\mathrm{OV}}=V_{GS}-V_t$. The given device model is

$$
I_D=\frac{\beta}{2}V_{\mathrm{OV}}^2,\qquad
V_t(V_O)=V_{t0}+\gamma\bigl(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\bigr).
$$

Since the transistor must conduct to supply the load, take the positive root $V_{\mathrm{OV}}=\sqrt{2I_D/\beta}$. Using $V_O=3\ \mathrm V-V_t-V_{\mathrm{OV}}$ then gives an equation for $V_O$ alone.

$$
V_O=3\ \mathrm V-V_t(V_O)
-\sqrt{\frac{2}{\beta}\left(200\ \mu\mathrm A+\frac{V_O}{R}\right)}.
$$

### 2. Solve for the bias and verify saturation

Use a trial $V_O$ on the right-hand side to obtain the next estimate. For a trial value of $1.30\ \mathrm V$, the branch currents give $I_D=200\ \mu\mathrm A+1.30\ \mathrm V/(10\ \mathrm{k\Omega})=330\ \mu\mathrm A$. The threshold and overdrive for this step are

$$
\begin{aligned}
V_t&=0.7\ \mathrm V+
(0.19\ \mathrm{V^{1/2}})
\bigl(\sqrt{0.61\ \mathrm V+1.30\ \mathrm V}-\sqrt{0.61\ \mathrm V}\bigr)
\approx 0.8142\ \mathrm V,\\
V_{\mathrm{OV}}&=\sqrt{\frac{2(330\ \mu\mathrm A)}{900\ \mu\mathrm{A/V^2}}}
\approx 0.8563\ \mathrm V.
\end{aligned}
$$

The next estimate is $3\ \mathrm V-0.8142\ \mathrm V-0.8563\ \mathrm V=1.3295\ \mathrm V$ to the displayed precision. Repeating with unrounded intermediate values gives the estimates $1.3236$, $1.3248$, and $1.3246\ \mathrm V$, converging to $V_O\approx 1.32459\ \mathrm V$. At this voltage the equations above give $I_D\approx 332.46\ \mu\mathrm A$ (including $132.46\ \mu\mathrm A$ through $R$), $V_t\approx 0.8159\ \mathrm V$, and $V_{\mathrm{OV}}\approx 0.8595\ \mathrm V$.

The device is on because $V_{\mathrm{OV}}>0$. Its drain-to-source voltage is $V_{DS}=5\ \mathrm V-V_O\approx 3.675\ \mathrm V$. Since $V_{DS}\ge V_{\mathrm{OV}}$, the saturation model applies at the computed bias.

### 3. Linearize the drain current at the bias point

Differentiating the square law with respect to $V_{GS}$ at fixed body bias gives

$$
g_m=\beta V_{\mathrm{OV}}=\sqrt{2\beta I_D}
\approx \sqrt{2(900\ \mu\mathrm{A/V^2})(332.46\ \mu\mathrm A)}
\approx 0.7736\ \mathrm{mS}.
$$

The body transconductance $g_{mb}$ is the derivative of $I_D$ with respect to $V_{BS}$ at fixed $V_{GS}$. Since $V_{BS}=-V_{SB}$, differentiating the threshold relation gives

$$
\begin{aligned}
g_{mb}&=g_m\frac{dV_t}{dV_{SB}}
=g_m\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}\\
&\approx (0.7736\ \mathrm{mS})
\frac{0.19\ \mathrm{V^{1/2}}}{2\sqrt{0.61\ \mathrm V+1.32459\ \mathrm V}}
\approx 0.05284\ \mathrm{mS}.
\end{aligned}
$$

### 4. Find the small-signal gain

The dc supplies and the body are at small-signal ground. The ideal current sink has zero incremental current, and $\lambda=0$ removes the drain-to-source output conductance from the small-signal model. The resistor carries the incremental current $v_o/R$ to ground.

The controlling voltages are $v_{gs}=v_i-v_o$ and $v_{bs}=-v_o$. Equating the transistor’s incremental current into the source node to the resistor current gives

$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R}
\quad\Rightarrow\quad
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}+1/R}.
$$

With $1/R=0.1000\ \mathrm{mS}$,

$$
\frac{v_o}{v_i}\approx
\frac{0.7736\ \mathrm{mS}}
{0.7736\ \mathrm{mS}+0.05284\ \mathrm{mS}+0.1000\ \mathrm{mS}}
=+0.835\ \mathrm{V/V}.
$$

The dc output is $V_O\approx 1.325\ \mathrm V$.
