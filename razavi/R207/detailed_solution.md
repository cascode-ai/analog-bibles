# Detailed solution - R207

### Step 1 — Find the input-pair currents

Assume a symmetric circuit, output polarity $V_{out}=V_L-V_R$, and the square-law model with $\lambda=\gamma=0$ (a large-signal sketch simplification neglecting channel-length modulation and cascode body effect $g_{mb3}$). Take a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ so the input common mode stays at $V_{DD}/2$, and set $d=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$. Let $\beta_n$, $\beta_3$, and $\beta_5$ denote $\mu C_{ox}W/L$ for the input, cascode, and diode-load pairs, respectively. Assume the tail maintains $I_{SS}$ and both input devices are saturated while both conduct.

The input overdrive difference is $d$ and the sum of their squares is $2I_{SS}/\beta_n$. Hence the overdrive sum is $\sqrt{4I_{SS}/\beta_n-d^2}$. Multiplying this sum by $d$ gives $2J/\beta_n$.

$$
d=2V_{in1}-V_{DD},\qquad d_s=\sqrt{2I_{SS}/\beta_n},\qquad
J=I_{D1}-I_{D2}=
\begin{cases}
(\beta_n/2)d\sqrt{4I_{SS}/\beta_n-d^2},& |d|\le d_s,\\
\operatorname{sgn}(d)I_{SS},& |d|>d_s .
\end{cases}
$$

Outside the steering interval one input device is off. The other can enter triode and still carry the full current if the tail remains saturated.

### Step 2 — Solve the cascode current sharing

Let $I_3$ and $I_4$ flow down through the cascodes, and $V_L,V_R$ be the diode-load drain voltages. The current from $X$ to $Y$ is $(V_X-V_Y)/R_1$. KCL gives

$$I_3=I_{D1}+\frac{V_X-V_Y}{R_1},\qquad
I_4=I_{D2}-\frac{V_X-V_Y}{R_1},\qquad I_3+I_4=I_{SS}.$$

For saturated cascodes and conducting diode loads, the square law and branch currents give

$$
\begin{aligned}
V_X&=V_{b1}-V_{THN}-\sqrt{2I_3/\beta_3},&
V_Y&=V_{b1}-V_{THN}-\sqrt{2I_4/\beta_3},\\
V_L&=V_{DD}-|V_{THP}|-\sqrt{2I_3/\beta_5},&
V_R&=V_{DD}-|V_{THP}|-\sqrt{2I_4/\beta_5}.
\end{aligned}
$$

Set $z=\sqrt{2I_3/\beta_3}-\sqrt{2I_4/\beta_3}=V_Y-V_X$. The sum of the cascode overdrives is $\sqrt{4I_{SS}/\beta_3-z^2}$. Subtract the two KCL equations to get

$$
J=\frac{\beta_3}{2}z\sqrt{\frac{4I_{SS}}{\beta_3}-z^2}+\frac{2z}{R_1},
\qquad V_{out}=-\sqrt{\frac{\beta_3}{\beta_5}}\,z.
$$

Over the physical range $|z|\le\sqrt{2I_{SS}/\beta_3}$ the right side of the current equation increases strictly with $z$ for finite positive $R_1$. Bisection gives one root. As $J$ rises, $I_3$ rises and $I_4$ falls, so $V_X$ falls while $V_Y$ rises. Swapping the inputs exchanges the two source voltages and reverses $V_{out}$.

### Step 3 — Read the balance point, slope and plateaus

At balance, $I_3=I_4=I_{SS}/2$. Then $V_X=V_Y=V_{b1}-V_{THN}-\sqrt{I_{SS}/\beta_3}$ and $V_{out}=0$. Differentiating Step 2 at $z=0$ gives $dJ/dz=g_{m3}+2/R_1$. Since $dJ/dd=g_{m1}$ there, the central slope is

$$
\left.\frac{dV_{out}}{dd}\right|_{0}
=-\frac{g_{m1}}{g_{m5}}\frac{g_{m3}R_1/2}{1+g_{m3}R_1/2},
\qquad
g_{m1}=\sqrt{\beta_n I_{SS}},\quad
g_{m3}=\sqrt{\beta_3 I_{SS}},\quad g_{m5}=\sqrt{\beta_5 I_{SS}}.
$$

On the horizontal axis of the sketch, $V_{in1}$, the slope is twice this value. When $|d|$ reaches $d_s$, $dJ/dd$ goes to zero, so the three curves meet their plateaus with zero slope.

At the low-input end $I_{D1}=0$, so $I_3=(V_X-V_Y)/R_1$ remains positive. The left cascode supplies some of the right input transistor's current through $R_1$. In the open-resistor limit $|V_{out}|\to\sqrt{2I_{SS}/\beta_5}$ under the same operating assumptions. As $R_1$ approaches zero, the two source voltages and the two outputs approach equality.

### Step 4 — Check the example and draw

Choose illustrative parameters $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $V_{THP}=-0.8\ \mathrm{V}$ ($\lambda=\gamma=0$), $\beta_n=\beta_3=2\ \mathrm{mA/V^2}$, $\beta_5=1\ \mathrm{mA/V^2}$, $I_{SS}=0.20$ mA, $V_{b1}=2.20$ V and $R_1=5.0$ kΩ. A tail overdrive of 0.30 V is compatible with this bias. In dual conduction the common NMOS source voltage is at least $1.5\ \mathrm V-V_{THN}-\sqrt{I_{SS}/\beta_n}\approx0.484$ V. The minimum cascode-source voltage is 1.10 V, above the maximum input-NMOS saturation boundary $V_{in,k}-V_{THN}\approx1.024$ V in this interval. The minimum diode-load voltage is $V_{DD}-|V_{THP}|-\sqrt{2(0.16\ \mathrm{mA})/\beta_5}=2.2\ \mathrm V-\sqrt{2(0.16\ \mathrm{mA})/\beta_5}\approx1.634$ V, above the cascode saturation limit $V_{b1}-V_{THN}=1.50$ V. Beyond full steering the conducting input gate rises with fixed drain voltage, so it can maintain $I_{SS}$ with the source still above the tail's saturation limit.

Here $d_s=0.44721$ V. For example, at $V_{in1}=1.40$ V, $d=-0.20$ V gives $J=-0.120$ mA from Step 1. Solving Step 2 gives $z=-0.11748$ V and $I_3=0.06350$ mA. Then $V_{out}=+0.16614$ V. At full steering on the left end, $I_3=0.040$ mA and $I_4=0.160$ mA satisfy KCL with $V_X-V_Y=0.200$ V.

| $V_{in1}$ (V) | $V_X$ (V) | $V_Y$ (V) | $V_{out}$ (V) |
|---|---:|---:|---:|
| 0 to 1.27639 | 1.300 | 1.100 | +0.283 |
| 1.40 | 1.248 | 1.131 | +0.166 |
| 1.50 | 1.184 | 1.184 | 0 |
| 1.60 | 1.131 | 1.248 | −0.166 |
| 1.72361 to 3.00 | 1.100 | 1.300 | −0.283 |

![Differential output and the two cascode-source voltages](/q/R207/solution-transfer.svg)
