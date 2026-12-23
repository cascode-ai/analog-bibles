# Detailed solution - G098

The op amp forces equal voltages across $R_1$ and $R_2$, so the ratio of the two currents is set by $R_2/R_1$. The resulting $\Delta V_{BE}$ across $R_3$ is therefore PTAT. First use the specified $I_1$ and $\Delta V_{BE}$ to find $I_2$ and $R_3$. Next show that both bias currents are PTAT, which fixes the zero-TC output voltage. Finally size $R_1$ and $R_2$ to produce that voltage.

### Step 1 — Operating region, current ratio, and $R_3$

Both $Q_1$ and $Q_2$ are diode-connected ($V_{BC}=0$), so at the active operating point ($I_1,I_2>0$) both operate in the forward-active region. Because the op amp is ideal, its input currents are zero and its input voltages are equal ($V_+=V_-$); neglecting base currents gives $I_{C1}=I_1$ (flowing through $R_1$ and $Q_1$) and $I_{C2}=I_2$ (flowing through $R_2$, $R_3$, and $Q_2$). Both $R_1$ and $R_2$ connect to $V_{OUT}$ at their top ends and to the op-amp inputs at their bottom ends, so $I_1R_1=I_2R_2$. On the $Q_2$ side the inverting input node is at $V_{BE2}+I_2R_3$, and on the $Q_1$ side the non-inverting input node is at $V_{BE1}$. Since $Q_1$ and $Q_2$ are identical ($I_{S1}=I_{S2}=I_S$),

$$
I_2R_3 = V_{BE1} - V_{BE2} = V_T\ln\frac{I_1}{I_2} = 100\ \mathrm{mV}.
$$

Solving with $V_T = 25.7\ \mathrm{mV}$ and $I_1 = 200\ \mu\mathrm{A}$:

$$
\frac{I_1}{I_2} = e^{100\ \mathrm{mV}/25.7\ \mathrm{mV}} = e^{3.8911} = 48.96 \approx 49.0,\qquad
I_2 = \frac{200\ \mu\mathrm{A}}{48.96} = 4.085\ \mu\mathrm{A} \approx 4.08\ \mu\mathrm{A},
$$

$$
R_3 = \frac{100\ \mathrm{mV}}{4.085\ \mu\mathrm{A}} = 24.48\ \mathrm{k\Omega} \approx 24.5\ \mathrm{k\Omega}.
$$

### Step 2 — The bias currents are PTAT

The ratio $I_1/I_2 = R_2/R_1$ is set by temperature-independent resistors, so $\Delta V_{BE} = V_T\ln(R_2/R_1) \propto T$ (since $V_T = kT/q \propto T$). Consequently, $I_2 = \Delta V_{BE}/R_3 \propto T$ and $I_1 = (R_2/R_1)I_2 \propto T$. Writing $I_C \propto T^{\alpha}$, both collector currents are PTAT with $\alpha = 1$.

### Step 3 — Zero-$TC_F$ output voltage

From the circuit,

$$
V_{OUT} = V_{BE1} + I_1R_1 = V_{BE1} + \frac{R_2}{R_3}\Delta V_{BE} = V_{BE1} + MV_T,
\qquad M = \frac{R_2}{R_3}\ln\frac{R_2}{R_1},
$$

where $M$ is a temperature-independent constant. Writing $I_S(T) = CT^{\gamma}\exp(-V_{G0}/V_T)$ and $I_{C1}(T) = BT^{\alpha}$ (with constants $B,C$), the base-emitter voltage is

$$
V_{BE1}(T) = V_T\ln\frac{I_{C1}}{I_S} = V_{G0} + V_T\ln\frac{B}{C} - (\gamma - \alpha)V_T\ln T.
$$

Differentiating with respect to $T$ using $dV_T/dT = V_T/T$ gives

$$
\frac{dV_{BE1}}{dT} = \frac{V_T}{T}\ln\frac{B}{C} - (\gamma - \alpha)\frac{V_T}{T}(\ln T + 1)
= \frac{V_{BE1} - V_{G0} - (\gamma - \alpha)V_T}{T},
$$

and adding $d(MV_T)/dT = MV_T/T$ yields

$$
\frac{dV_{OUT}}{dT} = \frac{V_{OUT} - V_{G0} - (\gamma - \alpha)V_T}{T}.
$$

Since $TC_F = \dfrac{1}{V_{OUT}}\dfrac{dV_{OUT}}{dT}$, achieving $TC_F = 0$ at $T = 298\ \mathrm{K}$ requires $dV_{OUT}/dT = 0$. Setting this to zero with $\alpha = 1$:

$$
V_{OUT} = V_{G0} + (\gamma - 1)V_T = 1.205\ \mathrm{V} + (3.2 - 1)(25.7\ \mathrm{mV}) = 1.2615\ \mathrm{V}.
$$

### Step 4 — $R_1$, $R_2$, and verification

At $25\ ^\circ\mathrm{C}$ with $I_1 = 200\ \mu\mathrm{A}$ and $I_S = 5\times10^{-15}\ \mathrm{A}$,

$$
V_{BE1} = V_T\ln\frac{I_1}{I_S} = (25.7\ \mathrm{mV})\ln\frac{200\ \mu\mathrm{A}}{5\times10^{-15}\ \mathrm{A}} = 0.6274\ \mathrm{V}.
$$

The remainder of the output voltage appears across $R_1$ and, equally, across $R_2$:

$$
I_1R_1 = I_2R_2 = V_{OUT} - V_{BE1} = 1.2615\ \mathrm{V} - 0.6274\ \mathrm{V} = 0.6341\ \mathrm{V},
$$

$$
R_1 = \frac{0.6341\ \mathrm{V}}{200\ \mu\mathrm{A}} = 3.171\ \mathrm{k\Omega} \approx 3.17\ \mathrm{k\Omega},\qquad
R_2 = \frac{0.6341\ \mathrm{V}}{4.085\ \mu\mathrm{A}} = 155.2\ \mathrm{k\Omega} \approx 155\ \mathrm{k\Omega}.
$$

Check: $R_2/R_3 = (I_2R_2)/(I_2R_3) = 0.6341\ \mathrm{V}/100\ \mathrm{mV} = 6.341$, and $V_{OUT} = V_{BE1} + (R_2/R_3)\Delta V_{BE} = 0.6274\ \mathrm{V} + (6.341)(100\ \mathrm{mV}) = 1.2615\ \mathrm{V}$. At this operating point, $r_{d1} = V_T/I_1 = 128.5\ \Omega$ and $r_{d2} = V_T/I_2 = 6.29\ \mathrm{k\Omega}$, so the inverting feedback factor $(R_3 + r_{d2})/(R_2 + R_3 + r_{d2}) \approx 0.165$ exceeds the non-inverting factor $r_{d1}/(R_1 + r_{d1}) \approx 0.039$, confirming net negative feedback. Evaluating $V_{OUT}(T)$ numerically from the stated device model confirms $dV_{OUT}/dT = 0$ at $298\ \mathrm{K}$ for the unrounded resistor values ($3.171\ \mathrm{k\Omega}$, $155.2\ \mathrm{k\Omega}$, $24.48\ \mathrm{k\Omega}$); with the 3-significant-figure rounded values ($R_1 = 3.17\ \mathrm{k\Omega}$, $R_2 = 155\ \mathrm{k\Omega}$, $R_3 = 24.5\ \mathrm{k\Omega}$), $V_{OUT}(298\ \mathrm{K}) \approx 1.260\ \mathrm{V}$ with a negligible residual $TC_F \approx -4.7\ \mathrm{ppm/K}$. Using $V_T = 26\ \mathrm{mV}$ instead gives $R_1 \approx 3.14\ \mathrm{k\Omega}$, $R_2 \approx 147\ \mathrm{k\Omega}$, and $R_3 \approx 23.4\ \mathrm{k\Omega}$.
