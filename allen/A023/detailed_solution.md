# Detailed solution - A023

In forward bias the ideal pn-junction diode current is exponential in voltage, so a fixed current ratio corresponds to a fixed voltage step, independent of the operating point. Take the ratio of the currents at two forward voltages and solve for the voltage increase.

### Step 1 — Forward-bias diode equation

Using the chapter's ideal pn-diode model (ideality factor $n = 1$), the current–voltage relation is $i_D = I_s\left[\exp(v_D/V_t) - 1\right]$, where $I_s$ is the reverse saturation current and $V_t = kT/q$ is the thermal voltage. In forward bias with $v_D$ equal to several $V_t$ or more ($\exp(v_D/V_t) \gg 1$), the exponential term dominates the $-1$:

$$
i_D \approx I_s\exp\!\left(\frac{v_D}{V_t}\right).
$$

### Step 2 — Ratio of two currents

Evaluating the forward current at two voltages $v_{D1}$ and $v_{D2} = v_{D1} + \Delta v_D$ (at the same temperature, so $I_s$ and $V_t$ are unchanged), the saturation current $I_s$ cancels:

$$
\frac{i_{D2}}{i_{D1}} = \exp\!\left(\frac{v_{D2} - v_{D1}}{V_t}\right) = 10
\quad\Rightarrow\quad
\Delta v_D = v_{D2} - v_{D1} = V_t\ln 10 .
$$

### Step 3 — Numerical value at room temperature

Assuming standard room temperature ($T = 300\ \mathrm{K}$), the thermal voltage is $V_t = kT/q \approx 25.9\ \mathrm{mV}$, and $\ln 10 \approx 2.303$:

$$
\Delta v_D = (25.9\ \mathrm{mV})(2.303) \approx 59.6\ \mathrm{mV}.
$$

An increase of $59.6\ \mathrm{mV}$ (about $60\ \mathrm{mV}$ per decade) in forward voltage multiplies the current by 10 at room temperature, regardless of the starting current, provided the diode remains in the ideal exponential region ($v_D \gg V_t$, before series resistance and high-level injection become significant at large currents).
