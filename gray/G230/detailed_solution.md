# Detailed solution - G230

For a small step input the cascode stage operates linearly, so the output follows its small-signal step response. Sum the zero-value time constants (ZVTC) to obtain the effective time constant $T_0$, estimate the 10–90% rise time and output waveform under a single-pole approximation ($\tau = T_0$), and then check the estimate against the exact three-node transfer function because no single pole strongly dominates here.

### Step 1 — Small-signal parameters, gain, and zero-value time constants

Under the square-law model in saturation with $W/L_{\text{eff}} = (100\ \mu\mathrm{m})/(1.6\ \mu\mathrm{m}) = 62.5$, both identical NMOS devices have

$$
g_{m1} = g_{m2} = g_m = \sqrt{2 k_n' \frac{W}{L_{\text{eff}}} I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = 1.936\ \mathrm{mA/V},
$$

with $1/g_m = 516.4\ \Omega \approx 516\ \Omega$ and overdrive voltage $V_{OV} = 2I_D/g_m = 0.516\ \mathrm{V}$. Since $\lambda = 0$ and $\gamma = 0$, both output resistances are infinite ($r_{o1} = r_{o2} \to \infty$) and the body-effect transconductance of $M_2$ is zero ($g_{mb2} = 0$). Looking into the source of the common-gate transistor $M_2$ (node $x$, the drain of $M_1$) therefore presents $1/g_{m2} = 516.4\ \Omega$, and $M_2$ transfers $M_1$'s drain current unchanged to $R_L$, giving the low-frequency voltage gain

$$
A_0 = -g_{m1}R_L = -(1.9365\ \mathrm{mA/V})(20\ \mathrm{k\Omega}) = -38.73 \approx -38.7.
$$

Because $C_{sb} = C_{db} = 0$, each device contributes only $C_{gs}$ and $C_{gd}$:

$$
C_{gs} = \tfrac{2}{3} W L_{\text{eff}} C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 74.67\ \mathrm{fF} \approx 74.7\ \mathrm{fF}, \qquad C_{gd} = 14\ \mathrm{fF}.
$$

With $v_i = 0$ and all other capacitors open-circuited:
- $C_{gs1}$ connects $M_1$'s gate to ground and sees $R_{gs1,0} = R_S = 10\ \mathrm{k\Omega}$.
- $C_{gd1}$ bridges $M_1$'s gate (resistance to ground $R_{\text{left}} = R_S$) and node $x$ (resistance to ground $R_{\text{right}} = 1/g_{m2}$); driving a test current across $C_{gd1}$ gives $R_{gd1,0} = R_{\text{left}} + R_{\text{right}} + g_{m1}R_{\text{left}}R_{\text{right}} = R_S + \frac{1}{g_{m2}} + \frac{g_{m1}}{g_{m2}}R_S = 20.52\ \mathrm{k\Omega}$.
- $C_{gs2}$ connects node $x$ to ac ground ($M_2$'s gate); since $v_{g1} = 0$ and $r_{o1} \to \infty$, $M_1$ draws zero ac current, leaving $R_{gs2,0} = 1/g_{m2} = 516.4\ \Omega$.
- $C_{gd2}$ connects the output node $v_o$ to ac ground ($M_2$'s gate); since $r_{o2} \to \infty$, $R_{gd2,0} = R_L = 20\ \mathrm{k\Omega}$.

| Capacitor | $R_{j0}$ | $R_{j0}C_j$ (ns) |
|---|---|---|
| $C_{gs1}$ | $R_S = 10\ \mathrm{k\Omega}$ | 0.747 |
| $C_{gd1}$ | $R_S + \frac{1}{g_{m2}} + \frac{g_{m1}}{g_{m2}}R_S = 20.5\ \mathrm{k\Omega}$ | 0.287 |
| $C_{gs2}$ | $1/g_{m2} = 516\ \Omega$ | 0.039 |
| $C_{gd2}$ | $R_L = 20\ \mathrm{k\Omega}$ | 0.280 |

Summing using unrounded intermediate values gives

$$
T_0 = 0.7467 + 0.2872 + 0.0386 + 0.2800 = 1.352\ \mathrm{ns} \approx 1.35\ \mathrm{ns}.
$$

Because $M_1$'s gate-to-drain voltage gain is only $-g_{m1}/g_{m2} = -1$, $C_{gd1}$ is no longer strongly Miller-multiplied, and $T_0$ is almost five times smaller than in the plain common-source stage ($6.59\ \mathrm{ns}$).

### Step 2 — 10–90% rise time and exact transfer-function check

For a single-pole system with time constant $\tau = T_0$, the step response is $v_o(t) = A_0 V_{\text{step}}(1 - e^{-t/\tau})$. It reaches $10\%$ of its final value at $t_{10} = \tau\ln(1/0.9) = 0.1425\ \mathrm{ns}$ ($\approx 0.14\ \mathrm{ns}$) and $90\%$ at $t_{90} = \tau\ln 10 = 3.114\ \mathrm{ns}$ ($\approx 3.11\ \mathrm{ns}$), yielding

$$
t_r = t_{90} - t_{10} = \tau\ln 9 \approx 2.197\,(1.352\ \mathrm{ns}) = 2.97\ \mathrm{ns} \approx 3.0\ \mathrm{ns}
$$

(commonly written as $2.2\,T_0 \approx 3.0\ \mathrm{ns}$, or $0.35/f_{-3\mathrm{dB}}$ with $f_{-3\mathrm{dB}} = 1/(2\pi T_0) = 118\ \mathrm{MHz}$).

To verify the single-pole estimate, write KCL at the three nodes ($v_{g1}$, $v_x$, $v_o$). Because $r_{o2} \to \infty$, the output node decouples cleanly from the input/cascode subnetwork, giving the exact transfer function

$$
H(s) = \frac{V_o(s)}{V_i(s)} = \frac{A_0\,(1 - s C_{gd1}/g_{m1})}{(1 + s R_L C_{gd2})\left(1 + b_{1,\text{in}} s + b_{2,\text{in}} s^2\right)},
$$

where $b_{1,\text{in}} = R_S C_{gs1} + R_{gd1,0}C_{gd1} + C_{gs2}/g_{m2} = 1.072\ \mathrm{ns}$ and $b_{2,\text{in}} = (R_S/g_{m2})(C_{gs1}C_{gd1} + C_{gs1}C_{gs2} + C_{gd1}C_{gs2}) = 3.96\times 10^{-20}\ \mathrm{s^2}$. Its three poles are

$$
p_1 = -9.67\times 10^8\ \mathrm{rad/s}, \qquad p_2 = -\frac{1}{R_L C_{gd2}} = -3.57\times 10^9\ \mathrm{rad/s}, \qquad p_3 = -2.61\times 10^{10}\ \mathrm{rad/s},
$$

together with a right-half-plane zero at $z = +g_{m1}/C_{gd1} = +1.38\times 10^{11}\ \mathrm{rad/s}$. Because $p_1$ and $p_2$ are separated by only a factor of $3.7$, no single pole dominates and ZVTC underestimates the $-3\ \mathrm{dB}$ bandwidth ($118\ \mathrm{MHz}$ vs. the exact $f_{-3\mathrm{dB}} = 144\ \mathrm{MHz}$, for which $0.35/f_{-3\mathrm{dB}} = 2.43\ \mathrm{ns}$). Evaluating the exact three-pole, one-zero step response gives $t_{10} = 0.342\ \mathrm{ns}$, $t_{90} = 2.75\ \mathrm{ns}$, and $t_r = 2.41\ \mathrm{ns}$, so the exact small-signal rise time is $2.41\ \mathrm{ns}$ (vs. $2.97 \approx 3.0\ \mathrm{ns}$ from the conservative ZVTC estimate).

### Step 3 — Output waveform for a 1-mV step

Because $V_{\text{step}} = 1\ \mathrm{mV} \ll V_{OV} = 516\ \mathrm{mV}$, the small-signal linear approximation holds accurately. The stage inverts, so in the single-pole approximation

$$
v_o(t) \approx -38.7\ \mathrm{mV}\left(1 - e^{-t/1.35\ \mathrm{ns}}\right).
$$

Representative points comparing the single-pole approximation and the exact response are:

| $t$ (ns) | 0.1425 | 0.3422 | 1 | 2 | 3 | 5 | 7 | 300 |
|---|---|---|---|---|---|---|---|---|
| Single-pole $v_o$ (mV) | −3.87 | −8.66 | −20.2 | −29.9 | −34.5 | −37.8 | −38.5 | −38.7 |
| Exact $v_o$ (mV) | −0.61 | −3.87 | −18.1 | −30.7 | −35.7 | −38.3 | −38.7 | −38.7 |

The output settles within $1\%$ of $-38.7\ \mathrm{mV}$ by $t = T_0\ln 100 = 6.23\ \mathrm{ns}$ in the single-pole approximation ($5.14\ \mathrm{ns}$ exact). On the requested $0\text{–}300\ \mathrm{ns}$ axis, the waveform therefore appears as an almost vertical step down to $-38.7\ \mathrm{mV}$ followed by a flat line:

![Output voltage for a 1-mV step input over 0 to 300 ns, appearing as an almost instantaneous step down to −38.7 mV within ≈ 6–7 ns](/q/G230/solution-waveform.svg)

The expanded view over the first $15\ \mathrm{ns}$ contrasts the single-pole exponential with the exact three-pole, one-zero response. The higher-frequency poles round the initial edge (pushing $t_{10}$ from $0.14\ \mathrm{ns}$ to $0.34\ \mathrm{ns}$), while the faster exact bandwidth brings the output to $90\%$ slightly sooner ($2.75\ \mathrm{ns}$ vs. $3.11\ \mathrm{ns}$). Because $H(s)$ is strictly proper ($R_S > 0$), $v_o(0^+) = 0$; the right-half-plane zero produces only a negligible $+0.72\ \mu\mathrm{V}$ initial positive blip peaking at $t \approx 13.5\ \mathrm{ps}$ (crossing back through zero at $20.6\ \mathrm{ps}$), completely invisible on this scale:

![Expanded first 15 ns of the output waveform comparing the single-pole approximation (tr = 2.97 ns) and the exact three-pole, one-zero response (tr = 2.41 ns)](/q/G230/solution-waveform-zoom.svg)

Compared with the plain common-source stage ($t_r \approx 14.5\ \mathrm{ns}$), the cascode responds about five times faster by the ZVTC estimate (and nearly six times faster in the exact step response) while maintaining the same low-frequency gain.
