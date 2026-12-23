# Detailed solution - A310

Hold the supplies fixed and use the upper-right summing source to step the output of the op amp under test. The negative-feedback servo loop supplies exactly the input voltage the op amp needs for each output level, and the resistive divider presents that microvolt-level input as a $1001\times$ larger voltage at $v_{OS}$. The ratio of the output step to the input step gives the open-loop DC gain, and taking the difference between two settings cancels input offset voltages.

### Step 1 — Measurement procedure

1. Set the two $v_{SET}$ sources in series with $V_{DD}$ and $V_{SS}$ to zero and keep them fixed, so the supplies remain at $+V_{DD}$ and $-V_{SS}$ (holding both at another constant value $V_0$ within the linear common-mode and output range is also valid: by the drawn polarities, $V_{\text{rail}+} = V_{DD} + V_0$ and $V_{\text{rail}-} = -V_{SS} + V_0$, so the total supply $V_{DD} + V_{SS}$ stays unchanged while the input common-mode level shifts by $-V_0$ relative to mid-supply).
2. Set the upper-right $v_{SET}$ to $+1\ \mathrm{V}$ (or any chosen $v_{SET,1}$ in the linear output region) and record $v_{OS}$ as $V_{OS+}$.
3. Set the upper-right $v_{SET}$ to $-1\ \mathrm{V}$ (or $v_{SET,2}$) and record $V_{OS-}$.
4. Compute $A_v = 1001\,\Delta v_{SET}/\Delta v_{OS} = 2002\ \mathrm{V}/|V_{OS+}-V_{OS-}| \approx 2000\ \mathrm{V}/|V_{OS+}-V_{OS-}|$.

### Step 2 — Negative-feedback servo forces $v_{OUT}=v_{SET}$

First verify the feedback polarity around the two-op-amp loop: an increase in $v_{OS}$ raises $v_I = v_{OS}/1001$ at the noninverting (`+`) input of the op amp under test, which increases $v_{OUT}$; through the vertical $100\ \mathrm{k\Omega}$ resistor this raises the inverting (`−`) input of the auxiliary op amp, which drives $v_{OS}$ down. The loop therefore has negative feedback with DC loop-gain magnitude

$$
|T| = \frac{10\ \Omega}{10\ \mathrm{k\Omega} + 10\ \Omega}\,A_v\,\frac{100\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega} + 100\ \mathrm{k\Omega}}\,A_{\text{aux}} = \frac{A_v A_{\text{aux}}}{2002} \gg 1.
$$

Because the auxiliary op amp's noninverting input is grounded and $|T| \gg 1$, its inverting input is held at virtual ground ($v_{-,\text{aux}} \approx 0$). The upper-right source has its negative terminal connected to the horizontal $100\ \mathrm{k\Omega}$ resistor, placing $-v_{SET}$ at that end, so KCL at the auxiliary inverting node gives

$$
\frac{v_{OUT}}{100\ \mathrm{k\Omega}} + \frac{-v_{SET}}{100\ \mathrm{k\Omega}} = 0 \;\Rightarrow\; v_{OUT} = v_{SET}.
$$

If the auxiliary op amp has an input offset $V_{\text{off,aux}}$, it shifts $v_{OUT}$ by a constant $-2V_{\text{off,aux}}$ (so $v_{OUT} = v_{SET} - 2V_{\text{off,aux}}$), which drops out when taking differences; finite $A_{\text{aux}}$ introduces only a negligible fractional gain error $1/|T| = 2002/(A_v A_{\text{aux}})$. Because the supply rails are fixed, stepping the upper-right $v_{SET}$ produces a genuine output swing relative to the supplies.

### Step 3 — Input required by the op amp under test

With open-loop DC gain $A_v$ and input offset $V_{off}$, the op amp under test (inverting input grounded, noninverting input at $v_I$) satisfies $v_{OUT} = A_v(v_I - V_{off})$, so

$$
v_I = \frac{v_{OUT}}{A_v} + V_{off} = \frac{v_{SET}}{A_v} + V_{off}.
$$

The servo loop supplies this exact input automatically and keeps the op amp in its linear region; no manual offset trimming is needed. Assuming negligible input bias current into the CMOS op amp under test, the $10\ \mathrm{k\Omega}/10\ \Omega$ divider yields $v_{OS} = \frac{10\ \mathrm{k\Omega} + 10\ \Omega}{10\ \Omega}\,v_I = 1001\,v_I$:

$$
v_{OS} = 1001\left(\frac{v_{SET}}{A_v} + V_{off}\right).
$$

### Step 4 — Offset cancellation, gain expression, and practical checks

Subtracting the two readings removes both $V_{off}$ and any constant auxiliary offset:

$$
V_{OS+} - V_{OS-} = \frac{1001\,(2\ \mathrm{V})}{A_v} \;\Rightarrow\; A_v = \frac{2002\ \mathrm{V}}{|V_{OS+}-V_{OS-}|} = 1001\,\frac{\Delta v_{OUT}}{\Delta v_{OS}} = 1001\,\frac{\Delta v_{SET}}{\Delta v_{OS}}.
$$

This measures the gain averaged over a $\pm 1\ \mathrm{V}$ output swing; smaller steps around a chosen output level give the local small-signal gain there. Connect the intended load $R_L$, $C_L$ (note that the vertical $100\ \mathrm{k\Omega}$ resistor to virtual ground loads $v_{OUT}$ in parallel with $R_L$, giving an effective DC load $R_L \parallel 100\ \mathrm{k\Omega}$, which equals $R_L$ when $R_L \ll 100\ \mathrm{k\Omega}$), and ensure the auxiliary loop is stable (configuring the auxiliary amplifier as an integrator helps). Finally, if all three $v_{SET}$ sources were moved together by the same amount, the drawn polarities would set $V_{\text{rail}+} = V_{DD} + v_{SET}$, $V_{\text{rail}-} = -V_{SS} + v_{SET}$, and $v_{OUT} = v_{SET}$, keeping $v_{OUT}$ fixed relative to the rails while shifting the input common-mode voltage by $-v_{SET}$ relative to the rails—that is the CMRR measurement of the same fixture, not an open-loop gain measurement.
