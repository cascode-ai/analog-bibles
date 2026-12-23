# Detailed solution - A376

Express each input step as a multiple $k$ of the input resolution $V_{in}(\min)$. Under the linear, non-slewing two-pole model, the output changes by half of its swing $V_{OH}-V_{OL}=A_v(0)V_{in}(\min)$ when the normalized unit-step response reaches $1/(2k)$. Derive the exact step response from the two-pole transfer function for the given pole ratio $m = p_2/p_1 = 2$, compare with the small-time parabolic approximation, and verify physical limits on linearity.

### Step 1 — Overdrive factors and delay condition

Define the dimensionless overdrive factor $k = V_{in}/V_{in}(\min)$ with $V_{in}(\min) = 0.642\ \mathrm{mV}$:

$$
k = \frac{V_{in}}{V_{in}(\min)}:\qquad
\frac{10\ \mathrm{mV}}{0.642\ \mathrm{mV}} = 15.576 \approx 15.58,\qquad
155.76 \approx 155.8,\qquad
1557.6 \approx 1558 .
$$

For an input step of magnitude $V_{in}$, the linear change in output voltage is $\Delta v_{out}(t) = A_v(0)V_{in}\,y(t)$, where $y(t)$ is the unit-step response of the normalized two-pole transfer function $H(s)/A_v(0)$. The propagation delay $t_p$ is the time for $\Delta v_{out}$ to reach half of the full output swing $V_{OH}-V_{OL} = A_v(0)V_{in}(\min)$:

$$
A_v(0)V_{in}\,y(t_p) = \frac{A_v(0)V_{in}(\min)}{2}\quad\Rightarrow\quad y(t_p) = \frac{V_{in}(\min)}{2V_{in}} = \frac{1}{2k} .
$$

### Step 2 — Exact two-pole step response

With two real left-half-plane poles $p_1 = -5\times 10^6\ \mathrm{rad/s}$ and $p_2 = -10\times 10^6\ \mathrm{rad/s}$ (pole magnitudes $|p_1| = 5\times 10^6\ \mathrm{s^{-1}}$, $|p_2| = 10\times 10^6\ \mathrm{s^{-1}}$, pole ratio $m = p_2/p_1 = 2$), the Laplace transform of the unit-step response is

$$
Y(s) = \frac{1}{s\,(1 + s/|p_1|)(1 + s/|p_2|)}
= \frac{1}{s} - \frac{|p_2|/(|p_2|-|p_1|)}{s+|p_1|} + \frac{|p_1|/(|p_2|-|p_1|)}{s+|p_2|} .
$$

Taking the inverse Laplace transform and introducing the dimensionless normalized time $t_n = |p_1|t$ (with $|p_2|t = m t_n = 2t_n$) gives

$$
y(t) = 1 - \frac{|p_2|e^{-|p_1|t} - |p_1|e^{-|p_2|t}}{|p_2|-|p_1|}
= 1 - 2e^{-t_n} + e^{-2t_n}
= \bigl(1 - e^{-t_n}\bigr)^2 .
$$

Setting $y(t_p) = 1/(2k)$ and taking the positive square root (since $t_n > 0 \Rightarrow 0 < 1 - e^{-t_n} < 1$):

$$
1 - e^{-t_n} = \frac{1}{\sqrt{2k}},\qquad
t_n = -\ln\!\left(1 - \frac{1}{\sqrt{2k}}\right),\qquad
t_p = \frac{t_n}{|p_1|} .
$$

Using unrounded intermediate values for $V_{in} = 10\ \mathrm{mV}$ ($2k = 31.153$):

$$
t_n = -\ln\!\left(1 - \frac{1}{\sqrt{31.153}}\right) = 0.19743 \approx 0.1974,\qquad
t_p = \frac{0.19743}{5\times 10^6\ \mathrm{s^{-1}}} = 39.49\ \mathrm{ns} \approx 39.5\ \mathrm{ns} .
$$

Similarly, for $100\ \mathrm{mV}$ ($2k = 311.53$), $t_n = 0.058325 \approx 0.05833$ and $t_p = 11.67\ \mathrm{ns} \approx 11.7\ \mathrm{ns}$; for $1\ \mathrm{V}$ ($2k = 3115.3$), $t_n = 0.018079 \approx 0.01808$ and $t_p = 3.616\ \mathrm{ns} \approx 3.62\ \mathrm{ns}$.

### Step 3 — Small-time (parabolic) approximation

Expanding the exponentials for small $t$ (where both constant and linear terms cancel because a two-pole step response has zero initial slope, $y'(0) = 0$) yields

$$
y(t) = \frac{1}{2}|p_1 p_2|\,t^2 - \frac{1}{6}|p_1 p_2|(|p_1|+|p_2|)\,t^3 + \cdots \approx \frac{1}{2}|p_1 p_2|\,t^2 .
$$

(For $m = 2$, this also follows directly from $(1 - e^{-t_n})^2 = t_n^2 - t_n^3 + \cdots \approx t_n^2 = |p_1|^2 t^2 = |p_1 p_2|t^2/2$.) Setting $\frac{1}{2}|p_1 p_2|t_p^2 = \frac{1}{2k}$ gives

$$
t_p \approx \frac{1}{\sqrt{k\,|p_1 p_2|}},\qquad |p_1 p_2| = (5\times 10^6)(10\times 10^6) = 5\times 10^{13}\ \mathrm{s^{-2}} .
$$

In normalized form, the dimensionless parabolic delay is

$$
t_{pn} = |p_1|t_p \approx \frac{1}{\sqrt{mk}} = \sqrt{\frac{m'}{k}},
$$

where $m = p_2/p_1 = 2$ (equivalently $m' = \tau_2/\tau_1 = p_1/p_2 = 0.5$ in Allen & Holberg's reciprocal pole-ratio convention). For $10\ \mathrm{mV}$:

$$
t_p \approx \frac{1}{\sqrt{15.576 \times 5\times 10^{13}\ \mathrm{s^{-2}}}} = 35.83\ \mathrm{ns} \approx 35.8\ \mathrm{ns},\qquad
t_{pn} = \frac{1}{\sqrt{2 \times 15.576}} = 0.1792 \approx 0.179 .
$$

Because $1 - e^{-t_n} < t_n$ for all $t_n > 0$ (negative cubic term), the exact response rises slightly more slowly than the parabola, so the parabolic formula always slightly underestimates $t_p$. As $k$ grows, $t_n$ decreases and the relative error shrinks as $\approx 1/(2\sqrt{2k})$ (from $-9.3\%$ at $10\ \mathrm{mV}$ to $-2.9\%$ at $100\ \mathrm{mV}$ and $-0.9\%$ at $1\ \mathrm{V}$).

### Step 4 — Summary and validity check

| $V_{in}$ | $k$ | $t_n$ (exact) | $t_p$ (exact) | $t_{pn}$ (parabolic) | $t_p$ (parabolic) |
|---|---|---|---|---|---|
| $10\ \mathrm{mV}$ | $15.58$ | $0.1974$ | $39.5\ \mathrm{ns}$ | $0.179$ | $35.8\ \mathrm{ns}$ |
| $100\ \mathrm{mV}$ | $155.8$ | $0.05833$ | $11.7\ \mathrm{ns}$ | $0.0567$ | $11.3\ \mathrm{ns}$ |
| $1\ \mathrm{V}$ | $1558$ | $0.01808$ | $3.62\ \mathrm{ns}$ | $0.0179$ | $3.58\ \mathrm{ns}$ |

The linear two-pole propagation delay scales roughly as $1/\sqrt{k}$ (far slower to decrease with overdrive than the $\sim 1/k$ scaling of a single-pole system). These results assume a linear, non-slewing response; for larger inputs a real comparator would likely be slew-rate limited (and at $1\ \mathrm{V}$ the input differential pair is completely switched), so the $100\ \mathrm{mV}$ and $1\ \mathrm{V}$ values are lower bounds.
