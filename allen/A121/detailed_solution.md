# Detailed solution - A121

The input device is the p-channel M1; the n-channel M2, with its gate at a dc voltage, is a current sink that contributes only its output conductance. The gain is therefore $A_v = -g_{m1}/(g_{ds1} + g_{ds2})$ in every region. What changes with current is how $g_{m1}$ depends on $I_D$: square-root in strong inversion, linear in weak inversion. Derive $g_m$ and $g_{ds}$ from each large-signal model, then evaluate the three currents.

### Step 1 — Gain expression

M1 has its source at $V_{DD}$ (ac ground), so $v_{sg1} = -v_{in}$ and $v_{sd1} = -v_{out}$; its small-signal drain current entering the output node is $i_{d1} = g_{m1}v_{sg1} + g_{ds1}v_{sd1} = -g_{m1}v_{in} - g_{ds1}v_{out}$. M2 has its source at ground and its gate at dc $V_{GG1}$, so $v_{gs2} = 0$ and its small-signal drain current leaving the output node is $i_{d2} = g_{ds2}v_{out}$. By KCL ($i_{d1} = i_{d2}$),

$$
-g_{m1}v_{in} = (g_{ds1} + g_{ds2})v_{out}
\quad\Rightarrow\quad
A_v = -\frac{g_{m1}}{g_{ds1} + g_{ds2}} .
$$

### Step 2 — Output conductances

Both the strong-inversion and weak-inversion models contain the channel-length modulation factor $(1 + \lambda v_{DS})$ (with $v_{SD}$ and $\lambda_P$ for p-channel M1, and $v_{DS}$ and $\lambda_N$ for n-channel M2). Differentiating with respect to the drain-source voltage at a fixed gate-source voltage yields, in either region,

$$
g_{ds} = \frac{\partial i_D}{\partial v_{DS}} = \frac{\lambda I_D}{1 + \lambda V_{DS}} \approx \lambda I_D ,
$$

where we take $\lambda V_{DS} \ll 1$ since the dc drain-source voltages ($V_{SD1}$, $V_{DS2}$) are not specified. Summing both devices gives

$$
g_{ds1} + g_{ds2} \approx (\lambda_P + \lambda_N)I_D = (0.05 + 0.04)\ \mathrm{V^{-1}}\,I_D = (0.09\ \mathrm{V^{-1}})\,I_D .
$$

### Step 3 — Strong inversion: $5\ \mu\mathrm{A}$ and $100\ \mu\mathrm{A}$

For p-channel M1 in strong-inversion saturation, $i_{D1} = \frac{K'_P W_1}{2L_1}(v_{SG1} - |V_{TP}|)^2(1 + \lambda_P v_{SD1})$. Differentiating with respect to $v_{SG1}$ and applying $\lambda_P V_{SD1} \ll 1$,

$$
g_{m1} = \frac{\partial i_{D1}}{\partial v_{SG1}}
= K'_P\frac{W_1}{L_1}(V_{SG1} - |V_{TP}|)(1 + \lambda_P V_{SD1})
= \sqrt{2K'_P\frac{W_1}{L_1}I_D(1 + \lambda_P V_{SD1})}
\approx \sqrt{2K'_P\frac{W_1}{L_1}I_D} .
$$

With $K'_P(W_1/L_1) = (50\ \mu\mathrm{A/V^2})(2) = 100\ \mu\mathrm{A/V^2}$, at $I_D = 5\ \mu\mathrm{A}$:

$$
g_{m1} = \sqrt{2(100\ \mu\mathrm{A/V^2})(5\ \mu\mathrm{A})} = \sqrt{1000}\ \mu\mathrm{S} \approx 31.62\ \mu\mathrm{S},
\qquad
g_{ds1} + g_{ds2} = (0.09\ \mathrm{V^{-1}})(5\ \mu\mathrm{A}) = 0.45\ \mu\mathrm{S},
$$

$$
A_v = -\frac{31.62\ \mu\mathrm{S}}{0.45\ \mu\mathrm{S}} \approx -70.3\ \mathrm{V/V}.
$$

In general, $A_v = -\sqrt{2K'_P(W_1/L_1)}\,/\left[(\lambda_P + \lambda_N)\sqrt{I_D}\right] \propto 1/\sqrt{I_D}$. At $I_D = 100\ \mu\mathrm{A}$:

$$
g_{m1} = \sqrt{2(100\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})} = 100\sqrt{2}\ \mu\mathrm{S} \approx 141.4\ \mu\mathrm{S},
\qquad
g_{ds1} + g_{ds2} = (0.09\ \mathrm{V^{-1}})(100\ \mu\mathrm{A}) = 9\ \mu\mathrm{S},
$$

$$
A_v = -\frac{141.4\ \mu\mathrm{S}}{9\ \mu\mathrm{S}} \approx -15.7\ \mathrm{V/V}.
$$

### Step 4 — Weak inversion: $0.1\ \mu\mathrm{A}$

For p-channel M1 in weak inversion, $i_{D1} = \frac{W_1}{L_1}I_{D0}\exp\!\left(\frac{v_{SG1}}{n_p\,kT/q}\right)(1 + \lambda_P v_{SD1})$. Differentiating with respect to $v_{SG1}$ and $v_{SD1}$:

$$
g_{m1} = \frac{\partial i_{D1}}{\partial v_{SG1}}
= \frac{1}{n_p\,kT/q}\cdot\frac{W_1}{L_1}I_{D0}\exp\!\left(\frac{V_{SG1}}{n_p\,kT/q}\right)(1 + \lambda_P V_{SD1})
= \frac{I_D}{n_p\,kT/q}
= \frac{0.1\ \mu\mathrm{A}}{2.5(26\ \mathrm{mV})} \approx 1.54\ \mu\mathrm{S},
$$

$$
g_{ds1} = \frac{\partial i_{D1}}{\partial v_{SD1}}
= \frac{W_1}{L_1}I_{D0}\exp\!\left(\frac{V_{SG1}}{n_p\,kT/q}\right)\lambda_P
= \frac{\lambda_P I_D}{1 + \lambda_P V_{SD1}} \approx \lambda_P I_D .
$$

Similarly for n-channel M2, $g_{ds2} = \partial i_{D2}/\partial v_{DS2} \approx \lambda_N I_D$, so $g_{ds1} + g_{ds2} \approx (0.09\ \mathrm{V^{-1}})(0.1\ \mu\mathrm{A}) = 9\ \mathrm{nS}$. Therefore,

$$
A_v = -\frac{I_D/[n_p(kT/q)]}{(\lambda_P + \lambda_N)I_D}
= -\frac{1}{n_p(kT/q)(\lambda_P + \lambda_N)}
= -\frac{1}{(2.5)(0.026\ \mathrm{V})(0.09\ \mathrm{V^{-1}})} \approx -171\ \mathrm{V/V}.
$$

The current cancels: in weak inversion the gain no longer rises as the current falls. Applying the strong-inversion square-law formula at $0.1\ \mu\mathrm{A}$ would wrongly give about $-497\ \mathrm{V/V}$.

### Step 5 — Summary

| $I_D$ | Region | $g_{m1}$ | $g_{ds1} + g_{ds2}$ | $A_v$ |
|---|---|---|---|---|
| $0.1\ \mu\mathrm{A}$ | weak inversion | $1.54\ \mu\mathrm{S}$ | $9\ \mathrm{nS}$ | $-171\ \mathrm{V/V}$ |
| $5\ \mu\mathrm{A}$ | strong inversion | $31.62\ \mu\mathrm{S}$ | $0.45\ \mu\mathrm{S}$ | $-70.3\ \mathrm{V/V}$ |
| $100\ \mu\mathrm{A}$ | strong inversion | $141.4\ \mu\mathrm{S}$ | $9\ \mu\mathrm{S}$ | $-15.7\ \mathrm{V/V}$ |

The gain magnitude $|A_v|$ grows as $1/\sqrt{I_D}$ as $I_D$ decreases while the devices are in strong inversion, and levels off at $171\ \mathrm{V/V}$ ($A_v \approx -171\ \mathrm{V/V}$) once they enter weak inversion, where $g_m/I_D$ reaches its maximum $1/[n_p(kT/q)]$.
