# Detailed solution - G149

A finite op-amp CMRR converts a change in the op amp's common-mode input voltage into an equivalent differential input offset voltage. To find the resulting input-referred offset of the instrumentation amplifier in [Fig. 1], we model the op amp with finite differential and common-mode gains, apply KCL to the matched resistive network, and evaluate the worst-case common-mode excursion from the nulled point $V_{IC} = 0$.

### Step 1 — Circuit notation and op-amp CMRR model

Label the matched resistors in [Fig. 1] as $R_1 = 1\ \mathrm{k\Omega}$ (the two series input resistors) and $R_2 = 1\ \mathrm{M\Omega}$ (the feedback resistor and the noninverting-input resistor to ground). Let $v_{i1}$ and $v_{i2}$ denote the top (`+`) and bottom (`-`) input terminal voltages, so that the circuit's differential and common-mode inputs are

$$
v_{\mathrm{in}} = v_{i1} - v_{i2}, \qquad V_{IC} = \frac{v_{i1} + v_{i2}}{2}.
$$

At the op-amp input pins ($v_+$ and $v_-$), define the op amp's differential and common-mode voltages as $v_{id,\mathrm{oa}} = v_+ - v_-$ and $v_{ic,\mathrm{oa}} = (v_+ + v_-)/2$. With the initial offset nulled at $V_{IC} = 0$, the linear op-amp output is

$$
v_{\mathrm{out}} = A_{dm} v_{id,\mathrm{oa}} + A_{cm} v_{ic,\mathrm{oa}} = A_{dm}\!\left(v_{id,\mathrm{oa}} + \frac{A_{cm}}{A_{dm}} v_{ic,\mathrm{oa}}\right),
$$

where $\mathrm{CMRR} = |A_{dm}/A_{cm}|$. Thus, a change $\Delta V_{IC,\mathrm{oa}}$ in the op amp's common-mode input voltage produces the same output shift as an equivalent op-amp input offset voltage of magnitude

$$
|\Delta V_{OS,\mathrm{oa}}| = \left|\frac{A_{cm}}{A_{dm}}\right| |\Delta V_{IC,\mathrm{oa}}| = \frac{|\Delta V_{IC,\mathrm{oa}}|}{\mathrm{CMRR}}, \qquad \mathrm{CMRR} = \left|\frac{\partial V_{OS,\mathrm{oa}}}{\partial V_{IC,\mathrm{oa}}}\right|^{-1}.
$$

### Step 2 — Exact cancellation of the resistive-network factors

By definition, the circuit's input-referred offset voltage $V_{OS,\mathrm{in}}$ at a given common-mode input $V_{IC}$ is the differential input $v_{\mathrm{in}} = v_{i1} - v_{i2}$ required to hold $v_{\mathrm{out}} = 0$. With $v_{\mathrm{out}} = 0$ and perfectly matched resistors, both branches form identical $R_1$–$R_2$ voltage dividers to $0\ \mathrm{V}$:

$$
v_+ = v_{i2}\,\frac{R_2}{R_1 + R_2}, \qquad v_- = v_{i1}\,\frac{R_2}{R_1 + R_2}.
$$

Hence, at $v_{\mathrm{out}} = 0$,

$$
v_{ic,\mathrm{oa}} = \frac{v_+ + v_-}{2} = V_{IC}\,\frac{R_2}{R_1 + R_2}, \qquad v_{id,\mathrm{oa}} = v_+ - v_- = -V_{OS,\mathrm{in}}\,\frac{R_2}{R_1 + R_2}.
$$

Substituting these into $v_{\mathrm{out}} = A_{dm}v_{id,\mathrm{oa}} + A_{cm}v_{ic,\mathrm{oa}} = 0$ gives

$$
A_{dm}\!\left(-V_{OS,\mathrm{in}}\,\frac{R_2}{R_1 + R_2}\right) + A_{cm}\!\left(V_{IC}\,\frac{R_2}{R_1 + R_2}\right) = 0.
$$

The common divider factor $R_2/(R_1 + R_2)$ cancels algebraically from both terms (regardless of the ratio $R_2/R_1$ and even for finite $A_{dm}$), yielding the exact result

$$
V_{OS,\mathrm{in}} = \frac{A_{cm}}{A_{dm}}\,V_{IC} \quad\Longrightarrow\quad |V_{OS,\mathrm{in}}| = \frac{|V_{IC}|}{\mathrm{CMRR}}.
$$

We can also see this cancellation from a two-step referral viewpoint:

1. The resistive divider attenuates the common-mode voltage reaching the op-amp inputs by
   $$
   \frac{R_2}{R_1 + R_2} = \frac{1000}{1001} \approx 0.999001.
   $$
2. An offset voltage $\Delta V_{OS,\mathrm{oa}}$ at the op-amp input produces an output offset $(1 + R_2/R_1)\Delta V_{OS,\mathrm{oa}}$, so dividing by the ideal differential signal gain magnitude $R_2/R_1 = 1000$ refers it to the circuit input with the noise-to-signal gain ratio
   $$
   \frac{1 + R_2/R_1}{R_2/R_1} = \frac{R_1 + R_2}{R_2} = \frac{1001}{1000} = 1.001.
   $$

Because these two factors are exact reciprocals,
$$
\frac{R_2}{R_1 + R_2} \cdot \frac{R_1 + R_2}{R_2} = 1,
$$
they cancel identically rather than introducing a $0.1\%$ shift. With perfectly matched resistors, the bridge contributes no common-mode error of its own, so the closed-loop CMRR equals the op-amp CMRR identically. (By contrast, if the resistors were mismatched, the bridge itself would convert $V_{IC}$ into a differential error independent of the op amp.)

### Step 3 — Worst-case excursion and minimum CMRR

The offset was nulled at $V_{IC} = 0$, and the specified common-mode range $-10\ \mathrm{V} \le V_{IC} \le +10\ \mathrm{V}$ extends at most $|\Delta V_{IC}|_{\max} = 10\ \mathrm{V}$ in either direction from that null point. Requiring $|V_{OS,\mathrm{in}}| < 1\ \mathrm{mV}$ across the full range gives

$$
\frac{10\ \mathrm{V}}{\mathrm{CMRR}} < 1\ \mathrm{mV} \quad\Longrightarrow\quad \mathrm{CMRR} > \frac{10\ \mathrm{V}}{10^{-3}\ \mathrm{V}} = 10^4.
$$

In decibels,

$$
\mathrm{CMRR}_{\mathrm{dB}} = 20\log_{10}(10^4) = 80\ \mathrm{dB}.
$$

Therefore, the minimum required op-amp CMRR is **$10^4$ ($80\ \mathrm{dB}$)** (strictly $\mathrm{CMRR} > 10^4$ to keep $|V_{OS,\mathrm{in}}| < 1\ \mathrm{mV}$ at $V_{IC} = \pm 10\ \mathrm{V}$).
