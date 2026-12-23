# Detailed solution - A414

Three cascaded identical single-pole amplifiers produce a three-pole linear transfer function with total DC gain $A_v^3 = 5^3 = 125$ and a triple pole at $s = -1/\tau_L$. The overall propagation delay $t_p = t_1 + t_2$ is the sum of the preamplifier time $t_1$ required to reach the latch input threshold $\Delta V_i$ and the latch regeneration time $t_2$ to reach half the output swing. Throughout, normalize voltages to the full swing $V_{OH}-V_{OL}$ and time to $\tau_L$ ($t_n = t/\tau_L$).

### Step 1 — Step response of the three-stage preamplifier

Each stage has transfer function $H_1(s) = 5/(1+s\tau_L)$, so the three-stage cascade has

$$
H(s) = \frac{5^3}{(1 + s\tau_L)^3} = \frac{125}{(1 + s\tau_L)^3}.
$$

For a normalized input step $V_{\mathrm{in}}(s) = 0.05/s$, partial-fraction expansion gives

$$
V_{\mathrm{amp}}(s) = 125(0.05)\,\frac{1}{s(1+s\tau_L)^3}
= 6.25\left[\frac{1}{s} - \frac{\tau_L}{1+s\tau_L} - \frac{\tau_L}{(1+s\tau_L)^2} - \frac{\tau_L}{(1+s\tau_L)^3}\right].
$$

Using $\mathcal{L}^{-1}\!\left\{\dfrac{\tau_L}{(1+s\tau_L)^k}\right\} = \dfrac{t_n^{k-1}}{(k-1)!}\,e^{-t_n}$ for $t_n = t/\tau_L \ge 0$, the normalized preamplifier step response is

$$
v_{\mathrm{amp}}(t_n) = 6.25\left[1 - e^{-t_n}\!\left(1 + t_n + \frac{t_n^2}{2}\right)\right].
$$

### Step 2 — Time to enable the latch

The latch is enabled when $v_{\mathrm{amp}}(t_n) = 0.2$, which is $0.2/6.25 = 0.032$ ($3.2\%$) of the steady-state asymptote:

$$
1 - e^{-t_n}\!\left(1 + t_n + \frac{t_n^2}{2}\right) = 0.032.
$$

Because the left-hand side increases strictly monotonically from $0$ to $1$ for $t_n \ge 0$, there is a unique root, found numerically as

$$
t_n = \frac{t_1}{\tau_L} \approx 0.6821 \qquad (t_1 \approx 0.682\,\tau_L).
$$

For small $t_n$, Taylor expansion yields $1 - e^{-t_n}(1 + t_n + t_n^2/2) = \frac{t_n^3}{6} - \frac{t_n^4}{8} + \cdots < \frac{t_n^3}{6}$ for all $t_n > 0$. The leading cubic term gives the quick lower-bound estimate $t_n \approx (6\times 0.032)^{1/3} = 0.577$ ($\approx 0.58$); because the exact response lies strictly below $t_n^3/6$, the actual preamplifier delay is longer.

*Linearity check*: at $t_n = 0.6821$, the normalized outputs of stages 1, 2, and 3 are $0.25(1 - e^{-t_n}) \approx 0.124$, $1.25[1 - e^{-t_n}(1 + t_n)] \approx 0.187$, and $0.200$, respectively. All three stay well within the linear output swing (below half-swing $0.5$), confirming that no stage saturates before the latch is enabled.

### Step 3 — Latch delay

Once enabled at $\Delta V_i = 0.2(V_{OH}-V_{OL})$, the latch regenerates to half the output swing $0.5(V_{OH}-V_{OL})$ in time

$$
\frac{t_2}{\tau_L} = \ln\frac{V_{OH}-V_{OL}}{2\Delta V_i} = \ln\frac{0.5}{0.2} = \ln 2.5 \approx 0.9163 \qquad (t_2 \approx 0.916\,\tau_L).
$$

### Step 4 — Total normalized propagation delay

Summing the unrounded normalized delays gives

$$
\frac{t_p}{\tau_L} = \frac{t_1 + t_2}{\tau_L} \approx 0.6821 + 0.9163 = 1.598 \approx 1.60 \qquad (t_p \approx 1.60\,\tau_L).
$$

Because the three-stage preamplifier has high DC gain ($125$), it reaches $\Delta V_i = 0.2(V_{OH}-V_{OL})$ at only $3.2\%$ of its asymptotic output, cutting the total delay well below a single stage (which takes $2.53\,\tau_L$ at $\Delta V_i = 0.2(V_{OH}-V_{OL})$ and at best $2.08\,\tau_L$ at its optimal $\Delta V_i = 0.125(V_{OH}-V_{OL})$). Compared with a two-stage preamplifier at the same $\Delta V_i = 0.2(V_{OH}-V_{OL})$ ($t_1 \approx 0.712\,\tau_L$, $t_p \approx 1.63\,\tau_L$), the gain in speed at this threshold is modest because the third pole slows the initial turn-on from $O(t_n^2)$ to $O(t_n^3)$.
