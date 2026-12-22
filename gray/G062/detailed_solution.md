# Detailed solution - G062

### Step 1 — Drain current and gate-source voltage

In Fig. 1, the NMOS drain is tied to $V_{DD}=5\,\mathrm V$, and the output is taken at the source relative to ground. The resistor $R$ and the ideal $200\,\mu\mathrm A$ current sink both connect from the output node to ground. The sink draws current downward from that node, so DC Kirchhoff's current law (KCL) gives

$$
I_D=200\,\mu\mathrm A+\frac{V_O}{R}.
$$

As $R\to\infty$, the resistor branch is open and $I_D=200\,\mu\mathrm A$. Ignoring body effect gives $V_t=V_{t0}=0.7\,\mathrm V$. Assume saturation and use the given square law with $\lambda=0$,

$$
I_D=\frac{\mu_nC_{ox}}{2}\frac WL(V_{GS}-V_t)^2.
$$

For an on transistor, the overdrive $V_{GS}-V_t$ is positive, so take the positive square root:

$$
V_{GS}=V_t+\sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}}
=0.700\,\mathrm V+\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=1.367\,\mathrm V.
$$

### Step 2 — DC output voltage and region check

At the DC operating point, set the small-signal input $v_i$ to zero. The gate then sits at the $3\,\mathrm V$ bias. Since $V_{GS}=V_G-V_O$,

$$
V_O=V_G-V_{GS}=3\,\mathrm V-1.367\,\mathrm V=1.633\,\mathrm V.
$$

The saturation criterion for an on NMOS is $V_{DS}\ge V_{GS}-V_t$. Here $V_{DS}=V_{DD}-V_O\approx3.37\,\mathrm V$, and the positive overdrive is $V_{GS}-V_t\approx0.667\,\mathrm V$. The bias therefore satisfies the saturation assumption.

### Step 3 — Small-signal gain

The transconductance $g_m$ is the derivative of the drain current with respect to $V_{GS}$ at the bias point. Differentiating the saturation square law and using the bias relation from Step 1 gives

$$
g_m=\mu_nC_{ox}\frac WL(V_{GS}-V_t)
=\sqrt{2\mu_nC_{ox}\frac WL I_D}
=\sqrt{2(90\,\mu\mathrm{A/V^2})(10)(200\,\mu\mathrm A)}
=0.60\,\mathrm{mA/V}.
$$

The drain is at AC ground because the supply voltage is fixed, and $v_{gs}=v_i-v_o$. With body effect ignored, the transistor's controlled current into the source node is $g_m(v_i-v_o)$. Let $R_{\mathrm{eff}}$ be the parallel combination of $R$, the current sink's output resistance and the transistor's output resistance $r_o$. KCL equates the controlled current entering the source node to the current leaving through this equivalent resistance:

$$
g_m(v_i-v_o)=\frac{v_o}{R_{\mathrm{eff}}}
\quad\Rightarrow\quad
\frac{v_o}{v_i}=\frac{g_mR_{\mathrm{eff}}}{1+g_mR_{\mathrm{eff}}}.
$$

The resistor is open, the ideal current sink draws no small-signal current, and $\lambda=0$ makes $r_o$ infinite. Thus $R_{\mathrm{eff}}\to\infty$. The KCL equation reduces to $g_m(v_i-v_o)=0$. Because $g_m>0$ at the bias point, $v_o=v_i$.

$$
V_O\approx1.63\,\mathrm V,\qquad \frac{v_o}{v_i}=+1.
$$
