# Detailed solution - G063

In Fig. 1 the drain is tied to $V_{DD}=5\,\mathrm V$, the gate is driven by $v_i$ on top of a $3\,\mathrm V$ bias, and the source is the output node. The $200\,\mu\mathrm A$ current sink and $R$ both connect from the output node to ground. The problem specifies a grounded body, so the threshold depends on the output through $V_{SB}=V_O$.

### Step 1 — Find the overdrive from the bias current

With $R\to\infty$, the resistor carries no current. Kirchhoff's current law at the source gives $I_D=200\,\mu\mathrm A$. Assume saturation and use the given square law with $\lambda=0$. Defining the overdrive as $V_{\mathrm{OV}}\equiv V_{GS}-V_t$ gives

$$
I_D=\frac{\mu_n C_{ox}}{2}\frac WL V_{\mathrm{OV}}^2,\qquad
V_{\mathrm{OV}}=\sqrt{\frac{2I_D}{\mu_n C_{ox}(W/L)}}
=\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=0.6667\,\mathrm V.
$$

The conducting transistor requires the positive root. The fixed current sets the overdrive. The body effect sets the threshold that must be added to this overdrive to obtain $V_{GS}$.

### Step 2 — Solve for the output bias and check saturation

The DC gate voltage is $V_G=3\,\mathrm V$, so $V_{GS}=V_G-V_O$. With the body grounded, the bias equation is

$$
V_O=V_G-V_{\mathrm{OV}}-V_t,\qquad
V_t=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\right).
$$

To eliminate the square root, let $w=\sqrt{2\phi_f+V_O}$, so $V_O=w^2-2\phi_f$. Substitution gives

$$
w^2+\gamma w-\left(V_G-V_{\mathrm{OV}}-V_{t0}+2\phi_f+\gamma\sqrt{2\phi_f}\right)=0.
$$

With the given parameters this becomes $w^2+(0.19\,\mathrm{V}^{1/2})w-2.39173\,\mathrm V=0$. Since $w$ is a square root, the quadratic formula gives $w\approx1.45444\,\mathrm{V}^{1/2}$ from the positive root. Substituting back,

$$
\begin{aligned}
V_O&=w^2-2\phi_f\approx1.505\,\mathrm V,\\
V_t&=V_{t0}+\gamma(w-\sqrt{2\phi_f})\approx0.828\,\mathrm V.
\end{aligned}
$$

The body effect raises the threshold by about $0.128\,\mathrm V$. Since the overdrive is fixed, it lowers the output bias by the same amount. The calculated $V_{\mathrm{OV}}$ is positive, and $V_{DS}=V_{DD}-V_O\approx 3.495\,\mathrm V>V_{\mathrm{OV}}$, which confirms saturation.

### Step 3 — Evaluate the small-signal transconductances

The slope of the square-law current with respect to $V_{GS}$ at fixed $V_{SB}$ gives

$$
g_m=\mu_n C_{ox}\frac WL V_{\mathrm{OV}}
=(90\,\mu\mathrm{A/V^2})(10)(0.6667\,\mathrm V)
\approx0.600\,\mathrm{mA/V}.
$$

A threshold increase reduces the overdrive by the same amount at fixed $V_{GS}$. Since $V_{BS}=-V_{SB}$, the two sign changes give $g_{mb}=g_m\,dV_t/dV_{SB}$. Differentiating the threshold law and using the bias point from Step 2,

$$
\chi\equiv\frac{g_{mb}}{g_m}
=\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}
=\frac{0.19\,\mathrm{V}^{1/2}}{2(1.45444\,\mathrm{V}^{1/2})}
\approx0.0653,\qquad
g_{mb}=\chi g_m\approx39.2\,\mu\mathrm{A/V}.
$$

### Step 4 — Apply the small-signal source-node equation

The gate voltage increment is $v_i$, the source voltage increment is $v_o$, and the body is at AC ground. Hence $v_{gs}=v_i-v_o$ and $v_{bs}=-v_o$. The ideal sink carries no incremental current, and the resistor branch is open as $R\to\infty$. By Kirchhoff's current law the incremental transistor current $i_d$ is zero. With $\lambda=0$, the current has no drain-source conductance term, so

$$
i_d=g_m v_{gs}+g_{mb}v_{bs}=g_m(v_i-v_o)-g_{mb}v_o=0.
$$

Solving for the gain gives

$$
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}}
=\frac{1}{1+\chi}\approx0.939.
$$

As the source voltage rises, the threshold rises with it. To maintain the same current, $v_{gs}$ must increase, so the output rises by less than the input. The DC output is $V_O\approx1.505\,\mathrm V$, and the small-signal gain is $v_o/v_i\approx0.939$.
