# Detailed solution - A039

The fractional temperature coefficient of a quantity $X(T)$ is defined as $TC_F(X) = \frac{1}{X}\frac{dX}{dT} = \frac{d(\ln X)}{dT}$. Following the silicon pn-junction diode model of Chapter 2 (Section 2.5), for forward bias $v_D = 0.7\ \mathrm{V} \gg V_t$ the diode current is

$$
i_D \approx I_s \exp\!\left(\frac{v_D}{V_t}\right), \qquad I_s(T) = K T^3 \exp\!\left(-\frac{qV_{G0}}{kT}\right),
$$

where $K$ is a temperature-independent constant, $V_t = kT/q$ is the thermal voltage, and $V_{G0} = 1.205\ \mathrm{V}$ is the extrapolated $0\ \mathrm{K}$ bandgap voltage of silicon. We evaluate both fractional temperature coefficients at standard room temperature $T = 300\ \mathrm{K}$ ($V_t = 0.0259\ \mathrm{V}$), holding the forward bias current $i_D = I_D$ constant when differentiating $v_D$.

### Step 1 — Fractional temperature coefficient of $I_s$

Taking the natural logarithm of $I_s(T)$ and differentiating with respect to $T$:

$$
\ln I_s = \ln K + 3\ln T - \frac{qV_{G0}}{kT}
\quad\Rightarrow\quad
TC_F(I_s) = \frac{1}{I_s}\frac{dI_s}{dT} = \frac{3}{T} + \frac{qV_{G0}}{kT^2} = \frac{3}{T} + \frac{V_{G0}}{T V_t}.
$$

Substituting $T = 300\ \mathrm{K}$, $V_{G0} = 1.205\ \mathrm{V}$, and $V_t = 0.0259\ \mathrm{V}$:

$$
TC_F(I_s) = \frac{3}{300\ \mathrm{K}} + \frac{1.205\ \mathrm{V}}{(300\ \mathrm{K})(0.0259\ \mathrm{V})} = 0.0100 + 0.1551 = 0.165\ \mathrm{K^{-1}}.
$$

Thus $I_s$ increases by about $16.5\ \%$ per kelvin (roughly doubling every $4\text{–}5\ \mathrm{K}$), dominated by the exponential bandgap factor rather than the $T^3$ prefactor. (Using the $300\ \mathrm{K}$ silicon bandgap $E_g/q \approx 1.12\ \mathrm{V}$ in place of $V_{G0}$ gives a slightly smaller $0.154\ \mathrm{K^{-1}}$.)

### Step 2 — Temperature derivative of $v_D$ at constant current

Inverting $i_D = I_s\exp(v_D/V_t)$ at a fixed forward current $i_D = I_D$ gives $v_D = V_t\ln(I_D/I_s)$. Because $V_t = kT/q$ satisfies $dV_t/dT = V_t/T$ and $I_s$ varies with $T$, differentiating yields

$$
\frac{dv_D}{dT} = \frac{V_t}{T}\ln\!\left(\frac{I_D}{I_s}\right) - V_t\,\frac{1}{I_s}\frac{dI_s}{dT}
= \frac{v_D}{T} - V_t\left(\frac{3}{T} + \frac{V_{G0}}{T V_t}\right)
= -\frac{V_{G0} - v_D + 3V_t}{T}.
$$

Substituting $v_D = 0.7\ \mathrm{V}$ at $T = 300\ \mathrm{K}$:

$$
\frac{dv_D}{dT} = -\frac{1.205\ \mathrm{V} - 0.7\ \mathrm{V} + 3(0.0259\ \mathrm{V})}{300\ \mathrm{K}} = -\frac{0.5827\ \mathrm{V}}{300\ \mathrm{K}} = -1.942\times 10^{-3}\ \mathrm{V/K} \approx -1.94\ \mathrm{mV/K}.
$$

### Step 3 — Fractional temperature coefficient of $v_D$

Dividing $dv_D/dT$ by $v_D = 0.7\ \mathrm{V}$:

$$
TC_F(v_D) = \frac{1}{v_D}\frac{dv_D}{dT} = \frac{-1.942\times 10^{-3}\ \mathrm{V/K}}{0.7\ \mathrm{V}} = -2.775\times 10^{-3}\ \mathrm{K^{-1}} \approx -2.77\times 10^{-3}\ \mathrm{K^{-1}}\ (\approx -2775\ \mathrm{ppm/^\circ C}).
$$

At constant bias current, the diode forward drop decreases by nearly $2\ \mathrm{mV/^\circ C}$ because the rapid rise of $I_s(T)$ forces $v_D$ downward to maintain $I_D$ constant—the negative temperature slope utilized in bandgap voltage references.
