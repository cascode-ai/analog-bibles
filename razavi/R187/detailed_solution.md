# Detailed solution - R187

### Step 1 — Relate the outputs to the input-pair currents

Let $X,Y$ be the left and right outputs, $V_{out}=V_X-V_Y$, $N$ the resistor midpoint and common PMOS gate, $P$ the common NMOS source, $R=R_1=R_2$, and $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$. Use the square-law model with $\lambda=0$ and $\gamma=0$, and take a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ so the common input level is fixed at $V_{DD}/2$ and $d=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$. Zero gate current gives $V_N=(V_X+V_Y)/2$.

Assume $M_5$ maintains $I_{SS}$ and the NMOS devices are saturated while both conduct. If $J_s=I_{D1}-I_{D2}$, its formula follows by using the difference of overdrives $\sqrt{2I_{D1}/\beta_n}-\sqrt{2I_{D2}/\beta_n}=d$ and $I_{D1}+I_{D2}=I_{SS}$. Squaring the overdrive sum gives $\left(\sqrt{2I_{D1}/\beta_n}+\sqrt{2I_{D2}/\beta_n}\right)^2=4I_{SS}/\beta_n-d^2$. The product of the overdrive sum and difference is $2(I_{D1}-I_{D2})/\beta_n$.

$$
J_s(d)=\frac{\beta_n}{2}d\sqrt{\frac{4I_{SS}}{\beta_n}-d^2},
\qquad
d_s=\sqrt{\frac{2I_{SS}}{\beta_n}}.
$$

For $|d|\le d_s$ use this expression. For $|d|\ge d_s$ use $J_s=\operatorname{sgn}(d)I_{SS}$. A plateau occurs within the sweep only if the full-steering boundary is reached with sufficient bias headroom.

### Step 2 — Midpoint bias and saturated PMOS loads

Let $T=|V_{THP}|$ and $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$. With both PMOS in saturation they supply equal currents, because they have a common gate and source. Summing the output KCL equations gives $I_{D3}+I_{D4}=I_{SS}$, so each supplies $I_{SS}/2$. By the square law,

$$V_N=V_{DD}-T-\sqrt{I_{SS}/\beta_p}.$$

At $X$, KCL gives $V_X-V_N=R(I_{SS}/2-I_{D1})$. Thus

$$V_{out}=2(V_X-V_N)=-RJ_s.$$

Differentiating Step 1 at $d=0$ gives $dJ_s/dd=\sqrt{\beta_n I_{SS}}=g_{m1}$ at balance. The central slope is $-g_{m1}R$ against $d$, or $-2g_{m1}R$ against $V_{in1}$. The half-circuit check uses $N$ as an AC virtual ground, giving a load of $R$ per side when $\lambda=0$.

<!-- diagram: diagram-01.cir -->

### Step 3 — Apply the PMOS saturation limit

Let $s=|V_{out}|/2$ and $J=|J_s|$. The PMOS at the higher output is saturated while $s\le T$, since its $V_{SD}=V_{DD}-V_N-s$ and $V_{SG}=V_{DD}-V_N$. If $I_{SS}R/2\le T$, the plateau magnitudes are $I_{SS}R$ with positive output at low $V_{in1}$.

For $s>T$, the higher-output load enters triode. With $u_p=V_{DD}-V_N-T$, its current is $\beta_p[u_p^2-(s-T)^2]/2$, and the other load's current is $\beta_p u_p^2/2$. The current through the two resistors is $s/R$. Subtract the two output current balances, with $(s-T)_+=\max(s-T,0)$.

$$
J=\frac{2s}{R}+\frac{\beta_p}{2}(s-T)_+^2,\qquad
V_{out}=-\operatorname{sgn}(d)\,2s.
$$

Adding the balances instead gives $u_p^2=I_{SS}/\beta_p+(s-T)_+^2/2$. Thus the midpoint is constant while both PMOS remain saturated, and moves when one is in triode. At $s=T$ the extra term and its first derivative vanish. Full steering gives a constant $J=I_{SS}$, so the roots give flat end levels.

### Step 4 — Sketch with illustrative parameters

Choose illustrative parameters $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $T=|V_{THP}|=0.8\ \mathrm{V}$ ($\lambda=0$, $\gamma=0$), $I_{SS}=0.20$ mA, $\beta_n=2$ and $\beta_p=8\ \mathrm{mA/V^2}$. The plotted values of $R$ are 5 kΩ and 10 kΩ. Here $d_s=0.44721$ V, so the steering window $V_{DD}/2\pm d_s/2$ on the horizontal axis is 1.27639–1.72361 V. At $V_{in1}=1.40$ V, $d=-0.20$ V and $J_s=-0.120$ mA, giving +0.600 V and +1.200 V.

For 10 kΩ the PMOS reaches the boundary at $J=2T/R=0.160$ mA, or at $V_{in1}=1.35858$ and 1.64142 V. Solving Step 3 at full steering gives $s\approx0.87808$ V. The low output is then about 1.154 V, above the maximum needed saturation-boundary voltage $V_{in1}-V_{THN}\approx1.024$ V within the two-device steering interval. A tail overdrive of 0.30 V is compatible with this example: in that interval $V_P\ge 1.5-0.7-\sqrt{I_{SS}/\beta_n}\approx0.484$ V. After full steering the conducting NMOS can enter triode while the tail maintains its current.

| $V_{in1}$ (V) | 0 | 1.40 | 1.50 | 1.60 | 3.00 |
|---|---:|---:|---:|---:|---:|
| $V_{out}$, $R=5$ kΩ (V) | +1.000 | +0.600 | 0 | −0.600 | −1.000 |
| $V_{out}$, $R=10$ kΩ (V) | +1.756 | +1.200 | 0 | −1.200 | −1.756 |

![Inverting transfer curves for two midpoint-load resistance examples](/q/R187/solution-transfer.svg)
