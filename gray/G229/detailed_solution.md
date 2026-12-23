# Detailed solution - G229

For a small step input the stage operates linearly, so the output follows its small-signal step response. Use the method of zero-value time constants (ZVTC) to find the dominant time constant, verify single-pole dominance against the exact transfer function, and then compute the 10–90% rise time and the 0–300 ns output waveform.

### Step 1 — Small-signal parameters, gain, and dominant time constant

Under the square-law model in saturation with $W/L_{\text{eff}} = (100\ \mu\mathrm{m})/(1.6\ \mu\mathrm{m}) = 62.5$, the transconductance and overdrive voltage are

$$
g_m = \sqrt{2 k_n' \frac{W}{L_{\text{eff}}} I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = 1.936\ \mathrm{mA/V}, \qquad V_{OV} = \frac{2 I_D}{g_m} = 0.516\ \mathrm{V}.
$$

Since $\lambda = 0$, the transistor output resistance is $r_o \to \infty$, so the drain load is simply $R_L = 20\ \mathrm{k\Omega}$ and the low-frequency voltage gain is

$$
A_0 = -g_m R_L = -(1.9365\ \mathrm{mA/V})(20\ \mathrm{k\Omega}) = -38.73 \approx -38.7.
$$

Because $C_{sb} = C_{db} = 0$, only $C_{gs}$ and $C_{gd}$ appear in the high-frequency small-signal model:

$$
C_{gs} = \tfrac{2}{3} W L_{\text{eff}} C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 74.67\ \mathrm{fF} \approx 74.7\ \mathrm{fF}, \qquad C_{gd} = 14\ \mathrm{fF}.
$$

With the input source zeroed ($v_i = 0$), the zero-value resistance seen by $C_{gs}$ (with $C_{gd} = 0$) is $R_{gs0} = R_S = 10\ \mathrm{k\Omega}$. The zero-value resistance seen by $C_{gd}$ (with $C_{gs} = 0$) includes the Miller amplification term:

$$
R_{gd0} = R_S + R_L + g_m R_L R_S = 10\ \mathrm{k\Omega} + 20\ \mathrm{k\Omega} + (1.9365\ \mathrm{mA/V})(20\ \mathrm{k\Omega})(10\ \mathrm{k\Omega}) = 417.3\ \mathrm{k\Omega} \approx 417\ \mathrm{k\Omega}.
$$

Summing the zero-value time constants using unrounded intermediate values yields

$$
T_0 = R_{gs0} C_{gs} + R_{gd0} C_{gd} = (10\ \mathrm{k\Omega})(74.67\ \mathrm{fF}) + (417.3\ \mathrm{k\Omega})(14\ \mathrm{fF}) = 0.747\ \mathrm{ns} + 5.842\ \mathrm{ns} = 6.59\ \mathrm{ns}.
$$

Writing KCL at the gate and drain nodes gives the exact transfer function

$$
H(s) = \frac{V_o(s)}{V_i(s)} = \frac{A_0\,(1 - s C_{gd}/g_m)}{1 + b_1 s + b_2 s^2},
$$

with $b_1 = T_0 = 6.589\ \mathrm{ns}$ and $b_2 = R_S R_L C_{gs} C_{gd} = 2.09\times 10^{-19}\ \mathrm{s^2}$. Its poles lie at $p_1 = -1.525\times 10^8\ \mathrm{rad/s}$ ($\approx -1.53\times 10^8\ \mathrm{rad/s}$) and $p_2 = -3.136\times 10^{10}\ \mathrm{rad/s}$ ($\approx -3.14\times 10^{10}\ \mathrm{rad/s}$), separated by a factor of $206$ ($> 200$), while the right-half-plane zero is at $z = g_m/C_{gd} = +1.38\times 10^{11}\ \mathrm{rad/s}$. A single dominant pole with $\tau = T_0 = 6.59\ \mathrm{ns}$ therefore describes the step response accurately.

### Step 2 — 10–90% rise time

For a single dominant pole, the step response to an input step $V_{\text{step}}$ is $v_o(t) = A_0 V_{\text{step}}(1 - e^{-t/\tau})$. It reaches $10\%$ of its final value at $t_{10} = \tau\ln(1/0.9) = 0.1054\,\tau = 0.694\ \mathrm{ns}$ ($\approx 0.69\ \mathrm{ns}$) and $90\%$ at $t_{90} = \tau\ln 10 = 2.303\,\tau = 15.17\ \mathrm{ns}$ ($\approx 15.2\ \mathrm{ns}$), so

$$
t_r = t_{90} - t_{10} = \tau\ln 9 \approx 2.197\,(6.589\ \mathrm{ns}) = 14.48\ \mathrm{ns} \approx 14.5\ \mathrm{ns}
$$

(commonly approximated as $2.2\,\tau \approx 14.5\ \mathrm{ns}$). Equivalently, $t_r \approx 0.35/f_{-3\mathrm{dB}}$ with $f_{-3\mathrm{dB}} = 1/(2\pi T_0) = 24.2\ \mathrm{MHz}$ (the exact $-3\text{-dB}$ bandwidth is $24.3\ \mathrm{MHz}$). Solving the exact two-pole, one-zero step response gives $t_{10} = 0.730\ \mathrm{ns}$, $t_{90} = 15.14\ \mathrm{ns}$, and $t_r = 14.4\ \mathrm{ns}$, within $0.5\%$ of the single-pole estimate.

### Step 3 — Output waveform for a 1-mV step

Because $V_{\text{step}} = 1\ \mathrm{mV} \ll V_{OV} = 516\ \mathrm{mV}$, the small-signal linear approximation holds to within $0.1\%$. The stage inverts, so $v_o(t)$ falls exponentially from $0$ toward $-38.7\ \mathrm{mV}$:

$$
v_o(t) \approx -38.7\ \mathrm{mV}\left(1 - e^{-t/6.59\ \mathrm{ns}}\right).
$$

| $t$ (ns) | 0.694 | 5 | 10 | 15.2 | 20 | 30 | 300 |
|---|---|---|---|---|---|---|---|
| $v_o$ (mV) | −3.87 | −20.6 | −30.2 | −34.9 | −36.9 | −38.3 | −38.7 |

![Output voltage falling exponentially from 0 to −38.7 mV over 0–300 ns for a 1-mV step input, with a 0–35 ns inset showing the 10% (0.69 ns) and 90% (15.2 ns) points, tr ≈ 14.5 ns, and 1% settling at 30.3 ns](/q/G229/solution-waveform.svg)

The output settles within $1\%$ of its final value after $t = T_0\ln 100 = 30.3\ \mathrm{ns}$ ($\approx 30\ \mathrm{ns}$) and remains flat at $-38.7\ \mathrm{mV}$ for the rest of the $300\text{-ns}$ window. Because $H(s)$ is strictly proper ($R_S > 0$ limits the initial current into $C_{gs}$ and $C_{gd}$), $v_o(0^+) = 0$ with no instantaneous jump; instead, the right-half-plane zero produces a positive initial slope $\left.dv_o/dt\right|_{0^+} = V_{\text{step}}/(R_S C_{gs}) = +1.34\times 10^6\ \mathrm{V/s}$ that yields a tiny positive excursion peaking at only $+4.2\ \mu\mathrm{V}$ around $t \approx 6.5\ \mathrm{ps}$ (crossing back through zero at $t \approx 13\ \mathrm{ps}$), invisible on this scale.
