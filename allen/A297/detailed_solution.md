# Detailed solution - A297

The second stage is an ordinary common-source stage, so its gain and the low-frequency output resistance follow at once. The first stage needs care: the gate of M8 (node A, the M6 drain and M4 source) is not a high-impedance node, because it looks into the source of the cascode M4. The high-impedance node is the M4 drain (node B), which drives only $C_c$. Find the large swing at B, then the much smaller voltage it produces at A. Take low frequency ($C_c$ and $C_L$ open), $v_{in}=v_+-v_-$ (+ input at M2, so $v_+ = v_{in}/2$ and $v_- = -v_{in}/2$), matched differential pair and current mirror ($g_{m1}=g_{m2}$, $g_{m5}=g_{m6}$), an ideal tail current source ($g_{ds7}=0$), all devices saturated, and $g_{ds}\ll g_m$.

### Step 1 — Second stage and output resistance

At low frequency (dc), $C_c$ and $C_L$ are open circuits, so there is no feedback from $v_{out}$ back to the first stage. M8 is a common-source stage loaded by the current sink M9, and the output node sees $r_{ds8}\parallel r_{ds9}$:

$$
R_{out}=\frac{1}{g_{ds8}+g_{ds9}},\qquad v_{out}=-\frac{g_{m8}}{g_{ds8}+g_{ds9}}\,v_A .
$$

### Step 2 — Why node A has low impedance

Looking into node A from M8's gate one sees the drain of M6 ($r_{ds6}$) in parallel with the source of the cascode M4, whose drain is loaded only by the current source M2 ($\approx r_{ds2}$). The source resistance of a cascode is

$$
R_A\approx\frac{r_{ds4}+r_{ds2}}{1+g_{m4}r_{ds4}}\sim\frac{1}{g_{m4}}\ll r_{ds6},
$$

so a signal current into node A produces only a small voltage there.

### Step 3 — Signal currents and the swing at node B

Measure all small-signal branch currents ($i_{d1}, i_{d2}, i_{sd3}, i_{sd4}, i_{sd5}, i_{sd6}$) downward from $V_{DD}$ toward $V_{SS}$, and denote the common drain of M1 and M3 by node $D_1$ and the diode-connected M5 gate/drain (also M3's source) by $v_{g5}$.

With an ideal tail current source, $i_{d1}=-i_{d2}$. Because M1, M3, and M5 are in series (the gates of M5 and M6 draw zero low-frequency current), KCL gives $i_{sd5}=i_{sd3}=i_{d1}$ identically, so $v_{g5}=-i_{d1}/(g_{m5}+g_{ds5})$. Mirroring to M6 (with $g_{m6}=g_{m5}$ and $g_{ds}\ll g_m$) yields

$$
i_{sd6}=-g_{m6}v_{g5}-g_{ds6}v_A\approx i_{d1}-g_{ds6}v_A=-i_{d2}-g_{ds6}v_A .
$$

Meanwhile, KCL at node A (M8's gate draws no current) requires $i_{sd4}=i_{sd6}$, while KCL at node B ($C_c$ open) requires $i_{sd4}=i_{d2}$. Equating these gives

$$
i_{d2}\approx -\frac{1}{2}\,g_{ds6}v_A,\qquad i_{d1}=-i_{d2}\approx \frac{1}{2}\,g_{ds6}v_A ,
$$

so both currents are $O(g_{ds})v_{in}\ll g_{m1}v_{in}$ — to leading order, the differential pair's signal currents vanish:

$$
i_{d1}\approx i_{d2}\approx 0 .
$$

Consequently, the M5 gate barely moves ($v_{g5}\approx -i_{d1}/g_{m5}=O(g_{ds}/g_m)\,v_{in}$). From M3's current equation $i_{sd3}=g_{m3}v_{g5}+g_{ds3}(v_{g5}-v_{D1})=i_{d1}$, both $g_{m3}v_{g5}$ and $i_{d1}$ are $O(g_{ds})\,v_{in}$, so node $D_1$ stays $O(1)\,v_{in}$ (specifically $v_{D1}\approx -(g_{ds6}/g_{ds3})\frac{g_{m3}+g_{m5}}{2g_{m5}}v_A$, comparable to $|v_A|$ rather than swinging by $O(g_m/g_{ds})$). Therefore, in M1's current equation

$$
i_{d1}=g_{m1}(v_--v_S)+g_{ds1}(v_{D1}-v_S)=O(g_{ds})\,v_{in},
$$

the $g_{ds1}(v_{D1}-v_S)$ term is also $O(g_{ds})\,v_{in}\ll g_{m1}v_{in}$, forcing the common source to track M1's gate: $v_S\approx v_-=-v_{in}/2$. Thus M2 sees $v_{gs2}=v_+-v_S\approx v_{in}$. Since $|v_B|\gg |v_S|$, M2's drain current is held near zero only by a large swing of its drain, node B:

$$
g_{m2}v_{in}+g_{ds2}v_B\approx 0\;\Rightarrow\;v_B\approx -\frac{g_{m1}}{g_{ds2}}\,v_{in}\qquad(g_{m2}=g_{m1}).
$$

### Step 4 — Voltage at node A and overall gain

M4 must also carry only $i_{sd4}=i_{d2}=O(g_{ds})\,v_{in}\ll |g_{ds4}v_B|$, so $g_{m4}v_A+g_{ds4}(v_A-v_B)\approx 0$, and the swing at B is transferred to A divided by M4's intrinsic gain:

$$
v_A\approx\frac{g_{ds4}}{g_{m4}}v_B=-\frac{g_{m1}}{g_{m4}}\cdot\frac{g_{ds4}}{g_{ds2}}\,v_{in} .
$$

Combining with Step 1:

$$
\frac{v_{out}}{v_{in}}\approx\frac{g_{m1}}{g_{m4}}\cdot\frac{r_{ds2}}{r_{ds4}}\cdot\frac{g_{m8}}{g_{ds8}+g_{ds9}},
$$

which is positive. A numerical solution of the full nodal equations agrees with this leading-order term (for example $-0.97$ against $-1$ for $v_A/v_{in}$ with all $g_m$ equal and all $g_{ds}=0.01g_m$). Including a realistic finite tail conductance $g_{ds7}=O(g_{ds})$ leaves the leading term unchanged. Treating the tail node as an ac ground instead causes M3's looking-up drain resistance $r_{ds3}+(1+g_{m3}r_{ds3})/(g_{m5}+g_{ds5})$ to shunt part of M1's transconductance current $g_{m1}v_{gs1}$ through $r_{ds1}$, changing the first-stage factor only by a factor of order one.

### Step 5 — Design form

Let $S_i=W_i/L_i$. With dc drain current $I_7/2$ in M1, M2, and M4, we have $g_{m1}=\sqrt{K'_NS_1I_7}$, $g_{m4}=\sqrt{K'_PS_4I_7}$, $r_{ds2}/r_{ds4}=\lambda_P/\lambda_N$, $g_{m8}=\sqrt{2K'_PS_8I_9}$, and $g_{ds8}+g_{ds9}=(\lambda_N+\lambda_P)I_9$:

$$
\frac{v_{out}}{v_{in}}\approx\frac{\lambda_P}{\lambda_N}\cdot\frac{\sqrt{2K'_NS_1S_8/(S_4I_9)}}{\lambda_N+\lambda_P} .
$$

The first stage contributes only a gain of order $g_{m1}/g_{m4}$ (a few), so the overall gain of the circuit as drawn is of order $10^2$, not $(g_mr_{ds})^2$.
