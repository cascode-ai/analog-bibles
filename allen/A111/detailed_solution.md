# Detailed solution - A111

M1 supplies three branches: the two bandgap branches, whose currents are PTAT, and $R_4$, whose current is $V_{REF}/R_4$. Keeping the given bandgap ratio $R_2/R_1 = 9.39$ makes $V_{REF}$ temperature independent at $T_0$; then the $R_4$ current decreases with temperature because $R_4$ has a positive temperature coefficient, and that decrease cancels the rise of the PTAT branch currents. The zero-TC condition fixes $R_4/R_1$, and the target $I_{REF}$ fixes the impedance level ($R_1$).

### Step 1 — Bandgap branch currents

The top ends of $R_2$ and $R_3$ are both connected to the node $V_{REF}$, and the ideal op amp forces their bottom ends to equal potentials ($V_+ = V_-$). *(Note on [Fig. 1]: because the common-source p-channel transistor M1 is inverting, a physical implementation requires swapping the op amp's `+` and `−` input terminals relative to the textbook drawing to obtain negative feedback; following the problem statement, we assume the ideal op amp enforces the virtual short.)* Since $R_2 = R_3$, the equal voltage drops give equal branch currents, $I_1 = I_2$.

Q1 and Q2 are identical-process diode-connected substrate PNPs with grounded bases and collectors and equal emitter currents ($I_{E1} = I_1 = I_2 = I_{E2}$). Using the exponential relation $I_E \propto A_E\exp(V_{EB}/V_t)$ (with matched $\alpha_F$) and $A_{E1} = 10A_{E2}$, the emitter–base voltage difference drops across $R_1$:

$$
V_{R1} = V_{EB2} - V_{EB1} = V_t\ln\!\left(\frac{I_{E2}A_{E1}}{I_{E1}A_{E2}}\right) = V_t\ln 10,
\qquad
I_1 = I_2 = \frac{V_t\ln 10}{R_1}.
$$

At room temperature $T_0 = 300\ \mathrm{K}$ with $V_{t0} = 0.026\ \mathrm{V}$,

$$
V_{t0}\ln 10 = (0.026\ \mathrm{V})\ln 10 \approx 59.87\ \mathrm{mV},
\qquad
2V_{t0}\ln 10 \approx 0.11973\ \mathrm{V}.
$$

Because $R_1$ has zero temperature coefficient and $V_t(T) = V_{t0}(T/T_0)$, both $I_1$ and $I_2$ are strictly PTAT ($\alpha = 1$), consistent with the given $\gamma - \alpha = 2.2$.

### Step 2 — Reference voltage and its temperature slope

The node $V_{REF}$ sits $I_2 R_3 = I_1 R_2$ above the emitter of Q2:

$$
V_{REF}(T) = V_{EB2}(T) + \frac{R_2}{R_1}V_t(T)\ln 10.
$$

Differentiating the given $V_{EB}(T)$ model with respect to $T$ at $T = T_0$ (using $\frac{k}{q} = \frac{V_{t0}}{T_0}$ and $\left.\frac{d}{dT}\left(T\ln\frac{T}{T_0}\right)\right|_{T_0} = 1$):

$$
\left.\frac{dV_{EB2}}{dT}\right|_{T_0}
= -\frac{V_{G0} - V_{EB2}(T_0) + (\gamma - \alpha)V_{t0}}{T_0}
= -\frac{1.205 - 0.7 + 2.2(0.026)}{300}\ \mathrm{V/K}
= -1.874\ \mathrm{mV/K}.
$$

Therefore, the slope of $V_{REF}(T)$ at $T_0$ is

$$
\left.\frac{dV_{REF}}{dT}\right|_{T_0}
= \frac{1}{T_0}\left[\frac{R_2}{R_1}V_{t0}\ln 10 - \Big(V_{G0} + (\gamma - \alpha)V_{t0} - V_{EB2}(T_0)\Big)\right]
= \frac{V_{REF}(T_0) - \big[V_{G0} + (\gamma - \alpha)V_{t0}\big]}{T_0}.
$$

Setting $\left.\frac{dV_{REF}}{dT}\right|_{T_0} = 0$ gives the bandgap zero-TC ratio

$$
\frac{R_2}{R_1} = \frac{V_{G0} + (\gamma - \alpha)V_{t0} - V_{EB2}(T_0)}{V_{t0}\ln 10}
= \frac{0.5622\ \mathrm{V}}{0.059867\ \mathrm{V}} \approx 9.391,
$$

which matches the given design value $R_2/R_1 = 9.39$. At $R_2/R_1 = 9.39$,

$$
V_{REF}(T_0) = 0.7\ \mathrm{V} + 9.39(0.059867\ \mathrm{V}) \approx 1.2622\ \mathrm{V} \approx 1.262\ \mathrm{V},
\qquad
\left.\frac{dV_{REF}}{dT}\right|_{T_0} \approx 0
$$

(strictly $-0.16\ \mu\mathrm{V/K}$, i.e. $-0.12\ \mathrm{ppm/K}$).

### Step 3 — Total current of M1 and output current $I_{REF}$

M1's drain feeds the top node $V_{REF}$ and supplies all three branches ($R_2$, $R_3$, and $R_4$). With M1 and M2 identical and sharing the same gate and source voltages (operating in saturation with negligible channel-length modulation, as stated by the problem), M2 mirrors M1's drain current 1:1:

$$
I_{REF}(T) = I_1(T) + I_2(T) + \frac{V_{REF}(T)}{R_4(T)}
= \frac{2V_t(T)\ln 10}{R_1} + \frac{V_{REF}(T)}{R_4(T)}.
$$

### Step 4 — Zero-TC condition at $T_0$

Model $R_4(T) = R_4(T_0)\left[1 + TC_{R4}(T - T_0)\right]$ with $TC_{R4} = +1500\ \mathrm{ppm/^\circ C} = 0.0015\ \mathrm{K^{-1}}$, while $R_1$, $R_2$, and $R_3$ have zero TC. Differentiating $I_{REF}(T)$ at $T = T_0$ using $\left.\frac{d}{dT}\!\left(\frac{1}{R_4(T)}\right)\right|_{T_0} = -\frac{TC_{R4}}{R_4(T_0)}$ (hereafter writing $R_4 = R_4(T_0)$):

$$
\left.\frac{dI_{REF}}{dT}\right|_{T_0}
= \frac{2V_{t0}\ln 10}{R_1 T_0} + \frac{1}{R_4}\left.\frac{dV_{REF}}{dT}\right|_{T_0} - \frac{V_{REF}(T_0)\,TC_{R4}}{R_4} = 0.
$$

Keeping $R_2/R_1 = 9.39$ so that $\left.\frac{dV_{REF}}{dT}\right|_{T_0} = 0$, only the positive TC of $R_4$ lowers the $R_4$ branch current to cancel the PTAT rise of $I_1 + I_2$:

$$
\frac{2V_{t0}\ln 10}{R_1 T_0} - \frac{V_{REF}(T_0)\,TC_{R4}}{R_4} = 0
\quad\Rightarrow\quad
\frac{R_4}{R_1} = \frac{V_{REF}(T_0)\,TC_{R4}\,T_0}{2V_{t0}\ln 10}.
$$

Substituting the unrounded values:

$$
\frac{R_4}{R_1}
= \frac{(1.2622\ \mathrm{V})(0.0015\ \mathrm{K^{-1}})(300\ \mathrm{K})}{0.11973\ \mathrm{V}}
\approx 4.7436 \approx 4.74.
$$

(Including the tiny $-0.16\ \mu\mathrm{V/K}$ slope at $R_2/R_1 = 9.39$ gives $R_4/R_1 \approx 4.7440$, identical to three significant figures.)

### Step 5 — Resistors in terms of $I_{REF}$

From Step 4, the $R_4$ branch contributes $\frac{V_{REF}(T_0)}{R_4} = \frac{2V_{t0}\ln 10}{R_1\,TC_{R4}\,T_0} = \frac{0.11973\ \mathrm{V}}{0.45\,R_1} \approx \frac{0.26608\ \mathrm{V}}{R_1}$ (i.e. $\frac{1.2622\ \mathrm{V}}{4.7436\,R_1}$). Substituting into Step 3:

$$
I_{REF} = \frac{1}{R_1}\left(0.11973\ \mathrm{V} + \frac{1.2622\ \mathrm{V}}{4.7436}\right)
= \frac{0.11973\ \mathrm{V} + 0.26608\ \mathrm{V}}{R_1}
= \frac{0.3858\ \mathrm{V}}{R_1} \approx \frac{0.386\ \mathrm{V}}{R_1}.
$$

Hence (using unrounded intermediates, rounded to three significant figures):

$$
R_1 = \frac{0.386\ \mathrm{V}}{I_{REF}},\qquad
R_2 = R_3 = 9.39\,R_1 = \frac{3.62\ \mathrm{V}}{I_{REF}},\qquad
R_4 = 4.74\,R_1 = \frac{1.83\ \mathrm{V}}{I_{REF}}.
$$

For example, $I_{REF} = 100\ \mu\mathrm{A}$ gives $R_1 = 3.86\ \mathrm{k\Omega}$, $R_2 = R_3 = 36.2\ \mathrm{k\Omega}$, and $R_4 = 18.3\ \mathrm{k\Omega}$.

### Step 6 — Temperature-drift verification and general zero-TC family

Evaluating the full $V_{EB}(T)$ model together with the linear $R_4(T)$ model at $R_2/R_1 = 9.39$ and $R_4/R_1 = 4.744$ gives $I_{REF}$ $+0.10\%$ above its $300\ \mathrm{K}$ value at $0\ ^\circ\mathrm{C}$ ($273.15\ \mathrm{K}$) and $+0.24\%$ above it at $70\ ^\circ\mathrm{C}$ ($343.15\ \mathrm{K}$). Only second-order curvature remains; $I_{REF}(T)$ curves slightly upward on both sides of $T_0$ because the positive second derivative of $1/R_4(T) \propto [1 + TC_{R4}(T - T_0)]^{-1}$ dominates the smaller negative curvature of $V_{EB2}(T)$.

Other resistor combinations are also valid. Substituting the general expression for $\left.\frac{dV_{REF}}{dT}\right|_{T_0}$ from Step 2 into the Step 4 zero-TC equation and multiplying by $R_4 T_0$ yields

$$
2V_{t0}\ln 10\,\frac{R_4}{R_1} = V_{G0} + (\gamma - \alpha)V_{t0} - V_{REF}(T_0)\left(1 - TC_{R4}T_0\right),
$$

with $V_{REF}(T_0) = V_{EB2}(T_0) + \frac{R_2}{R_1}V_{t0}\ln 10$. For $R_4/R_1 > 0$ (given $1 - TC_{R4}T_0 = 0.55 > 0$), $V_{REF}(T_0)$ must stay below $(1.2622\ \mathrm{V})/0.55 \approx 2.295\ \mathrm{V}$, which requires $0 < R_2/R_1 < 26.64$ (i.e. $R_2/R_1 < 26.6$).
