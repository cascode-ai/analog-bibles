# Detailed solution - A408

The total propagation delay $t_p = t_1 + t_2$ is the sum of the time $t_1$ the preamplifier needs to build up the latch's starting imbalance $\Delta V_i$ and the time $t_2$ the latch needs to regenerate $\Delta V_i$ to half the output swing. Let $V_{sw} = V_{OH} - V_{OL}$ denote the full output swing; normalizing voltages to $V_{sw}$ cancels $V_{sw}$ throughout, while times are kept explicit and divided by $\tau_L$ to form normalized delays.

### Step 1 — Amplifier step response

The preamplifier has dc gain $A_{v0} = 5\ \mathrm{V/V}$ and a single-pole $-3\ \mathrm{dB}$ angular bandwidth $\omega_{-3\,\mathrm{dB}} = 1/\tau_L\ \mathrm{rad/s}$, so its first-order time constant is $\tau_a = 1/\omega_{-3\,\mathrm{dB}} = \tau_L$. Starting from zero initial output ($v_{amp}(0) = 0$) with an input step $V_{in} = 0.05\,V_{sw}$ applied at $t = 0$, the single-pole step response is

$$
v_{amp}(t) = A_{v0} V_{in}\bigl(1 - e^{-t/\tau_a}\bigr) = 5\bigl(0.05\,V_{sw}\bigr)\bigl(1 - e^{-t/\tau_L}\bigr) = 0.25\,V_{sw}\bigl(1 - e^{-t/\tau_L}\bigr),
$$

or, normalized to $V_{sw}$,

$$
\frac{v_{amp}(t)}{V_{sw}} = 0.25\bigl(1 - e^{-t/\tau_L}\bigr).
$$

### Step 2 — Time to enable the latch

The latch is enabled at $t = t_1$ when $v_{amp}(t_1) = \Delta V_i = 0.05\,V_{sw}$ (i.e., $v_{amp}(t_1)/V_{sw} = 0.05$):

$$
0.25\bigl(1 - e^{-t_1/\tau_L}\bigr) = 0.05
\quad\Rightarrow\quad
1 - e^{-t_1/\tau_L} = 0.2
\quad\Rightarrow\quad
e^{-t_1/\tau_L} = 0.8,
$$

so

$$
\frac{t_1}{\tau_L} = -\ln 0.8 = \ln\frac{5}{4} \approx 0.2231 \qquad \bigl(t_1 \approx 0.223\,\tau_L\bigr).
$$

Because only one fifth of the amplifier's final value ($0.25\,V_{sw}$) is needed, the amplifier operates in the early, nearly linear part of its exponential rise.

### Step 3 — Latch regeneration delay

Once enabled with initial imbalance $\Delta V_i = 0.05\,V_{sw}$, the latch regenerates exponentially as $\Delta V_i e^{t'/\tau_L}$ (where $t' = t - t_1$) until reaching half the output swing, $V_{sw}/2 = 0.5\,V_{sw}$. Using the given latch delay expression,

$$
\frac{t_2}{\tau_L} = \ln\!\left(\frac{V_{OH} - V_{OL}}{2\Delta V_i}\right) = \ln\!\left(\frac{0.5\,V_{sw}}{0.05\,V_{sw}}\right) = \ln 10 \approx 2.3026 \qquad \bigl(t_2 \approx 2.303\,\tau_L\bigr).
$$

### Step 4 — Total normalized propagation delay

Summing the two unrounded normalized delays gives

$$
\frac{t_p}{\tau_L} = \frac{t_1 + t_2}{\tau_L} = \ln\frac{5}{4} + \ln 10 = \ln 12.5 \approx 0.2231 + 2.3026 = 2.5257 \approx 2.53
$$

(i.e., $t_p/\tau_L \approx 2.526 \approx 2.53$, or $t_p \approx 2.53\,\tau_L$).

The latch dominates the overall delay at this early handoff threshold ($\Delta V_i = 0.05\,V_{sw}$). The amplifier quickly builds the small input step into a starting imbalance, and the latch then amplifies it exponentially to half swing.
