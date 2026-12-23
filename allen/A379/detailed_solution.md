# Detailed solution - A379

Before the step the output is held low by M7. When the input drops to 1 V, M6 turns on hard and sources much more current than M7 can sink, and the difference charges the 10 pF load. The delay is the time this net current takes to raise the output to $V_{DD}/2 = 2$ V; the waveform then rounds off as M6 enters the triode region and settles where the two currents are equal.

### Step 1 — Initial state

With $v_{in} = V_{DD} = 4$ V for a long time, $V_{SG6} = V_{DD} - v_{in} = 0 < |V_{TP}|$, so M6 is off ($i_6 = 0$). M7 has $V_{GS7} = V_{BIAS} - V_{SS} = 1$ V $> V_{TN}$ and pulls the output down until $V_{DS7} = 0$ and its current vanishes, so

$$
v_{out}(0^-) = 0\ \mathrm{V}.
$$

### Step 2 — Currents after the step

After $v_{in}$ steps to $1$ V at $t = 0$, $V_{SG6} = V_{DD} - v_{in} = 3$ V and the overdrive of M6 is $V_{SG6} - |V_{TP}| = 2.3$ V. Define the transconductance parameters $\beta_6 = K'_P(W/L)_6 = 500\ \mu\mathrm{A/V^2}$ and $\beta_7 = K'_N(W/L)_7 = 11\ \mathrm{mA/V^2}$. While $V_{SD6} \ge V_{SG6} - |V_{TP}| = 2.3$ V, i.e. $v_{out} \le 1.7$ V, M6 is saturated:

$$
i_6 = \frac{K'_P}{2}\Bigl(\frac{W}{L}\Bigr)_6 (V_{SG6} - |V_{TP}|)^2 = \frac{(50\ \mu\mathrm{A/V^2})(10)}{2}(2.3\ \mathrm{V})^2 = 1.3225\ \mathrm{mA} \approx 1.32\ \mathrm{mA}.
$$

M7 has overdrive $V_{GS7} - V_{TN} = 0.3$ V, so while $v_{out} \ge 0.3$ V it is saturated and sinks

$$
i_7 = \frac{K'_N}{2}\Bigl(\frac{W}{L}\Bigr)_7 (V_{GS7} - V_{TN})^2 = \frac{(110\ \mu\mathrm{A/V^2})(100)}{2}(0.3\ \mathrm{V})^2 = 0.495\ \mathrm{mA},
$$

and less while $v_{out} < 0.3$ V, where it operates in the triode region.

### Step 3 — Delay to $V_{DD}/2$

Using the unrounded saturation currents, the net charging current is $i_6 - i_7 = 1.3225 - 0.495 = 0.8275\ \mathrm{mA} \approx 0.83$ mA, so the output rises almost linearly at

$$
\frac{dv_{out}}{dt} = \frac{i_6 - i_7}{C_L} = \frac{0.8275\ \mathrm{mA}}{10\ \mathrm{pF}} = 82.75\ \mathrm{V/\mu s} \approx 83\ \mathrm{V/\mu s},
$$

and crosses $V_{DD}/2 = 2$ V after

$$
t_d \approx \frac{C_L\,\Delta V}{i_6 - i_7} = \frac{(10\ \mathrm{pF})(2\ \mathrm{V})}{0.8275\ \mathrm{mA}} \approx 24.2\ \mathrm{ns} \approx 24\ \mathrm{ns}.
$$

Integrating $C_L\,dv_{out}/dt = i_6 - i_7$ exactly across all three operating segments ($0 \to 0.3$ V with M7 in triode: $3.09$ ns; $0.3 \to 1.7$ V with both saturated: $16.92$ ns; $1.7 \to 2.0$ V with M6 in triode: $3.66$ ns) gives $23.7$ ns. Including typical channel-length modulation ($\lambda_N = 0.04\ \mathrm{V^{-1}}$, $\lambda_P = 0.05\ \mathrm{V^{-1}}$) would shorten it to about $20$ ns.

### Step 4 — Shape of the response and final level

Above $v_{out} = 1.7$ V (reached at $t \approx 20.0$ ns), M6 enters the triode region ($V_{SD6} < 2.3$ V), its current falls, and the ramp rounds off into an exponential approach toward $V_{OH}$, where the triode current of M6 equals the saturation current of M7 ($495\ \mu\mathrm{A}$):

$$
i_6 = \beta_6\Bigl[(V_{SG6} - |V_{TP}|)V_{SD6} - \frac{V_{SD6}^2}{2}\Bigr] = i_7,
$$

$$
(500\ \mu\mathrm{A/V^2})\Bigl[(2.3\ \mathrm{V})V_{SD6} - \frac{V_{SD6}^2}{2}\Bigr] = 495\ \mu\mathrm{A} \implies V_{SD6} \approx 0.481\ \mathrm{V},\qquad V_{OH} = V_{DD} - V_{SD6} \approx 3.52\ \mathrm{V},
$$

selecting the physical root $V_{SD6} < 2.3$ V. Near $V_{OH}$, the triode output conductance of M6 is $g_{ds6} = \beta_6(V_{SG6} - |V_{TP}| - V_{SD6}) \approx (500\ \mu\mathrm{A/V^2})(1.82\ \mathrm{V}) = 0.91\ \mathrm{mS}$, giving an asymptotic settling time constant $\tau = C_L / g_{ds6} \approx 10\ \mathrm{pF} / 0.91\ \mathrm{mS} \approx 11$ ns.

![Output rising from 0 V almost linearly, crossing 2 V at 23.7 ns (about 24 ns) and settling at 3.52 V, after the input steps from 4 V to 1 V at t = 0](/q/A379/solution-waveform.svg)

The output stays at 0 V until the step, ramps up at about 83 V/µs, crosses the logic threshold $V_{DD}/2 = 2$ V about 24 ns after the step (23.7 ns exactly), and settles near 3.52 V.
