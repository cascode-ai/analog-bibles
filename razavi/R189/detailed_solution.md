# Detailed solution - R189

### Step 1 — Write each output as a function of branch current

Let $A$ be the left output (the drain of $M_3$) and $B$ the drain of $M_1$, below $R_1$ and connected to the gate of $M_3$. Let $A',B'$ denote the right-side nodes, $V_{out}=V_A-V_{A'}$, $R=R_1=R_2$, $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$, and $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$. Use the square-law model with $\lambda=0$ and $\gamma=0$. The same branch current $I$ flows through all three elements, so $V_A=V_B+IR$. Define $T=|V_{THP}|$ and PMOS overdrive $u=V_{DD}-V_B-T$. Then $V_{SD3}=u+T-IR$.

For $IR\le T$ the PMOS is saturated and $I=\beta_p u^2/2$. For $IR>T$ it is in triode. Substituting $V_{SD3}$ into $I=\beta_p(uV_{SD3}-V_{SD3}^2/2)$ gives $I=\beta_p[u^2-(IR-T)^2]/2$. Thus with $(z)_+=\max(z,0)$, both cases give $V_A=V_{DD}-T+f(I)$.

$$
\begin{aligned}
f(I)&=IR-\sqrt{2I/\beta_p+\big[(IR-T)_+\big]^2},\\
V_{out}&=f(I_{D1})-f(I_{D2}),\qquad T=|V_{THP}|.
\end{aligned}
$$

At $I=0$ use the limit from conduction, $f(0)=0$. In a hard-cutoff model the absolute voltage of the off branch can float.

### Step 2 — Map input voltage to the two currents

Take a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ (input common mode $V_{DD}/2$), so $d=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$. Assume the tail supplies a constant $I_{SS}$ and that the input NMOS devices stay saturated while both conduct. The overdrive difference is $d$ and the current sum is $I_{SS}$. Squaring the overdrive sum gives $\left(\sqrt{2I_{D1}/\beta_n}+\sqrt{2I_{D2}/\beta_n}\right)^2=4I_{SS}/\beta_n-d^2$. The product of the overdrive sum and difference is $2(I_{D1}-I_{D2})/\beta_n$.

$$
\begin{aligned}
d_s&=\sqrt{2I_{SS}/\beta_n},\\
J&=I_{D1}-I_{D2}
=\frac{\beta_n}{2} d\sqrt{\frac{4I_{SS}}{\beta_n}-d^2}\qquad (|d|\le d_s),\\
I_{D1}&=(I_{SS}+J)/2,\qquad I_{D2}=(I_{SS}-J)/2 .
\end{aligned}
$$

When the sweep and bias permit full steering, put $J=\operatorname{sgn}(d)I_{SS}$ outside the interval. Exchanging the inputs exchanges the two outputs, so the curve is odd in $d$. These expressions apply subject to headroom for the assumed operating regions. The conducting NMOS may enter triode after full steering without changing the plateau if the tail still maintains its current.

### Step 3 — Find the central slope and the end levels

When both loads are saturated, the square-root terms in $f(I_{D1})-f(I_{D2})$ differ by $-\sqrt{\beta_n/\beta_p}\,d$ within the steering interval. Thus

$$
V_{out}=RJ-\sqrt{\frac{\beta_n}{\beta_p}}\,d
\qquad (|d|\le d_s,\ \text{both loads saturated}).
$$

At balance $dJ/dd=g_{m1}=\sqrt{\beta_n I_{SS}}$. With $g_{m3}=\sqrt{\beta_p I_{SS}}$ at balance, the central slope is $g_{m1}(R-1/g_{m3})$ against $d$, and twice that against $V_{in1}$. If the loads are in triode already at balance, use $g_{m1}f'(I_{SS}/2)$ with the piecewise $f$ from Step 1.

The half-circuit check for saturated loads uses $P$ as an AC virtual ground. Its incremental branch current $i$ gives $v_B=-i/g_{m3}$ and $v_A=v_B+Ri$.

<!-- diagram: diagram-01.cir -->

At full steering, the left end is $f(0)-f(I_{SS})=\sqrt{2I_{SS}/\beta_p+[(I_{SS}R-T)_+]^2}-I_{SS}R$. The right end is its negative. For $I_{SS}R\le T$ the end signs switch at $R=\sqrt{2}/g_{m3}$. The center slope becomes zero earlier, at $R=1/g_{m3}$. In the saturated-load cases with $R>1/g_{m3}$, the positive center slope and negative slope at the inside edges of the steering interval give a non-monotonic curve. The edge slope tends to $-\sqrt{\beta_n/\beta_p}$ against $d$ before changing to zero on the plateau.

### Step 4 — Sketch the illustrative cases

Take illustrative parameters $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $T=|V_{THP}|=0.80\ \mathrm{V}$ ($\lambda=0$, $\gamma=0$), $\beta_n=\beta_p=2\ \mathrm{mA/V^2}$, and $I_{SS}=0.20$ mA. Then $d_s\approx0.44721$ V, so the steering interval $V_{DD}/2\pm d_s/2$ is 1.27639–1.72361 V on the plotted axis. All three resistances keep $I_{SS}R\le0.50$ V, below $T=0.80$ V. The minimum input drain voltage $V_B=V_{DD}-T-\sqrt{2I_{SS}/\beta_p}\approx1.753$ V also exceeds the highest NMOS saturation-boundary voltage in this interval, about 1.024 V. A 0.30 V tail overdrive fits the minimum $V_P\approx0.484$ V in this interval.

For example at $V_{in1}=1.40$ V, $d=-0.20$ V and Step 2 gives $J=-0.120$ mA. Inserting these into Step 3 gives $V_{out}=+0.140$ V for $R=0.500$ kΩ. The other cases follow by changing $R$ in the same formula.

| $R$ | Center slope vs. $d$ (V/V) | Low-input end (V) | $V_{out}$ at $V_{in1}=1.40$ V |
|---|---:|---:|---:|
| 0.500 kΩ | −0.6838 | +0.3472 | +0.1400 V |
| $1/g_{m3}\approx1.581$ kΩ | 0 | +0.1310 | +0.0103 V |
| 2.500 kΩ | +0.5811 | −0.0528 | −0.1000 V |

![Differential transfer at three example resistor values](/q/R189/solution-transfer.svg)

**Common mistake:** Using the lower node $B$ as the output. The output is $A$, where the voltage rise $IR$ partly offsets the gate-voltage decrease with increasing current.
