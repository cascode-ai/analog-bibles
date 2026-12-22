# Detailed solution - G068

### 1. Circuit and small-signal model

In Fig. 1, node $X$ joins the drain of $M_1$ to the source of $M_2$. The input voltage $v_i$ drives the gate of $M_1$, whose source is grounded. The output voltage $v_o$ is at the drain of $M_2$ relative to AC ground. The ideal DC sources $V_{\mathrm{BIAS}}$ and $V_{DD}$ are AC grounds, so the gate of $M_2$ is at AC ground and $R$ is a load from the output to AC ground.

Use the low-frequency model with both MOSFETs biased in saturation. Compute $g_m$ from the saturation square law and include channel-length modulation through $r_o$. For either device, with overdrive $V_{\mathrm{OV}}=V_{GS}-V_T$ at its bias point,
$$
I_D\simeq \frac12\mu_n C_{ox}\frac WL V_{\mathrm{OV}}^2,\qquad
g_m=\frac{\partial I_D}{\partial V_{GS}}\simeq\sqrt{2\mu_n C_{ox}\frac WL I_D},
\qquad
r_o\simeq\frac{1}{\lambda I_D}.
$$
Both devices have the same $W/L$, $\lambda$ and bias current. Thus
$$
\begin{aligned}
g_{m1}=g_{m2}
  &=\sqrt{2(90\ \mu\mathrm{A/V^2})(100)(250\ \mu\mathrm A)}
    \approx 2.1213\ \mathrm{mA/V},\\
r_{o1}=r_{o2}
  &=\frac{1}{(0.1\ \mathrm{V^{-1}})(250\ \mu\mathrm A)}
    =40\ \mathrm{k\Omega},\\
g_{mb2}
  &=\chi g_{m2}\approx(0.1)(2.1213\ \mathrm{mA/V})
    \approx 0.2121\ \mathrm{mA/V}.
\end{aligned}
$$

The small-signal drain current, positive into the drain, is $i_d=g_mv_{gs}+g_{mb}v_{bs}+v_{ds}/r_o$. The source and body of $M_1$ are both grounded, so $v_{bs1}=0$. For $M_2$, the gate and body are both at AC ground. Writing $v_x$ for the small-signal voltage at $X$, we have $v_{gs2}=v_{bs2}=-v_x$ and $v_{ds2}=v_o-v_x$. The drain currents are therefore
$$
i_{d1}=g_{m1}v_i+\frac{v_x}{r_{o1}},\qquad
i_{d2}=-(g_{m2}+g_{mb2})v_x+\frac{v_o-v_x}{r_{o2}}.
$$
At node $X$, $i_{d2}$ enters and $i_{d1}$ leaves, so $i_{d2}=i_{d1}$.

### 2. Input resistance

The input is connected to the insulated gate of $M_1$. The model neglects gate leakage and capacitive current, so the input current is zero and $R_i=\infty$.

### 3. Short-circuit transconductance

Short the output for the small signal, setting $v_o=0$ while retaining the DC bias. Define $G_m=i_{d2}/v_i$ under this condition. The load current is zero, so the short-circuit measurement gives the current into the drain of $M_2$. The node equation from Step 1 gives
$$
-(g_{m2}+g_{mb2}+1/r_{o2})v_x=g_{m1}v_i+\frac{v_x}{r_{o1}},
\qquad
v_x=-\frac{g_{m1}v_i}{g_{m2}+g_{mb2}+1/r_{o1}+1/r_{o2}}.
$$
Substitute $v_x$ into $i_{d2}$ and divide by $v_i$:
$$
G_m=g_{m1}\frac{g_{m2}+g_{mb2}+1/r_{o2}}
                     {g_{m2}+g_{mb2}+1/r_{o1}+1/r_{o2}}
    =g_{m1}\left[1-\frac{1}{1+(g_{m2}+g_{mb2})r_{o1}+r_{o1}/r_{o2}}\right].
$$
Here $(g_{m2}+g_{mb2})r_{o1}\approx(2.33345\ \mathrm{mA/V})(40\ \mathrm{k\Omega})\approx93.338$ and $r_{o1}/r_{o2}=1$. Hence
$$
G_m\approx (2.12132\ \mathrm{mA/V})\left(1-\frac{1}{95.338}\right)
    \approx 2.09907\ \mathrm{mA/V}\approx 2.10\ \mathrm{mA/V}.
$$

### 4. Output resistance looking into the drain of $M_2$

Exclude $R$ from the measurement, set $v_i=0$, and apply a test voltage $v_t$ at the drain of $M_2$. Let $i_t$ be the test current entering that drain. With $v_i=0$, $M_1$ carries only the current through $r_{o1}$. The node equation gives $i_t=i_{d1}=v_x/r_{o1}$. Use $v_x=i_tr_{o1}$ in the equation for $i_{d2}$:
$$
i_t=-(g_{m2}+g_{mb2})i_tr_{o1}+\frac{v_t-i_tr_{o1}}{r_{o2}},
\qquad
R_o=\frac{v_t}{i_t}=r_{o1}+r_{o2}+(g_{m2}+g_{mb2})r_{o1}r_{o2}.
$$
Using the dimensionless factor computed in Step 3,
$$
R_o\approx (40+40+93.338\times40)\ \mathrm{k\Omega}
    \approx 3.81352\ \mathrm{M\Omega}
    \approx 3.81\ \mathrm{M\Omega}.
$$
A rise in $v_x$ lowers both $v_{gs2}$ and $v_{bs2}$. Both changes oppose the rise in drain current from the test voltage, so the term $g_{mb2}$ increases the output resistance.

### 5. Maximum open-circuit voltage gain

By linearity, the current into the drain is $i_{d2}=G_mv_i+v_o/R_o$. The first term is the current with the output shorted. The second is the current that $v_o$ alone would drive into the circuit with the input AC-grounded. The current from the output node through the load is $v_o/R$, so the node equation with the load attached is
$$
G_mv_i+\frac{v_o}{R_o}+\frac{v_o}{R}=0,
\qquad
A_v=\frac{v_o}{v_i}=-G_m(R_o\parallel R).
$$
Taking the infinite-load-resistance limit at the stated bias point and using Steps 3 and 4 gives
$$
A_{v,\mathrm{oc}}=-G_mR_o
    \approx -(2.09907\ \mathrm{mA/V})(3.81352\ \mathrm{M\Omega})
    \approx -8.00\times10^3\ \mathrm{V/V}.
$$
The minus sign means that a positive input raises the current drawn by the cascode and lowers the output voltage.
