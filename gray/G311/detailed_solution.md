# Detailed solution - G311

Compare the steepest slope of the input sinusoid with the op amp's slew rate. If the peak input slope exceeds the slew rate, the unity-gain follower tracks the sine only where the sine is slow enough—just past its peaks—and moves in straight ramps at $\pm SR$ elsewhere. The break and rejoin points follow from matching slopes and from intersecting the linear ramp with the input sinusoid, and can be verified against the nonlinear bipolar differential-pair ODE.

### Step 1 — Polarity, slew rate, and input slope

In [Fig. 1], $Q_1$ and $Q_2$ form a PNP differential pair biased by $I_{EE}=20\ \mu\mathrm{A}$ and actively loaded by the NPN current mirror $Q_3$–$Q_4$; the second stage is the NPN emitter follower $Q_5$ (biased through the $50\text{-k}\Omega$ resistor at $\approx V_{BE6}/50\ \mathrm{k}\Omega\approx 12\ \mu\mathrm{A}$) driving the common-emitter transistor $Q_6$ loaded by $300\ \mu\mathrm{A}$. Raising the base of $Q_1$ decreases $I_{C1}=I_{C4}$ and increases $I_{C2}$, pushing net current into the base of $Q_5$ and pulling $V_o$ down. Thus, for a noninverting unity-gain negative-feedback loop, $V_o$ connects to the inverting input (base of $Q_1$) and the input signal $V_i$ drives the noninverting input (base of $Q_2$).

Neglecting base currents, a large positive error ($V_i - V_o \gg 2V_T$) steers all of $I_{EE}$ into $Q_1$ and mirrors it into $Q_4$, which sinks $I_{EE}=20\ \mu\mathrm{A}$ from the $10\text{-pF}$ Miller capacitor $C$ (the $300\ \mu\mathrm{A}$ load supplies $20\ \mu\mathrm{A}$ to $C$ and $280\ \mu\mathrm{A}$ to $Q_6$). Conversely, a large negative error steers all of $I_{EE}$ into $Q_2$, which sources $20\ \mu\mathrm{A}$ into $C$ while $Q_6$ sinks $320\ \mu\mathrm{A}$. In both directions $Q_5$ and $Q_6$ stay forward-active and hold $V_{B5}\approx -15\ \mathrm{V}+V_{BE5}+V_{BE6}$ nearly constant, so the slew rate is symmetric:
$$
SR=\frac{I_{EE}}{C}=\frac{20\ \mu\mathrm{A}}{10\ \mathrm{pF}}=2\ \mathrm{V/\mu s}.
$$
The input $V_i(t)=\hat V\sin\omega t$, with $\hat V=10\ \mathrm{V}$ and $f=45\ \mathrm{kHz}$ (period $T=1/f=22.22\ \mu\mathrm{s}\approx 22.2\ \mu\mathrm{s}$), has a peak slope of
$$
\omega\hat V=2\pi\times 45\ \mathrm{kHz}\times 10\ \mathrm{V}=2.827\ \mathrm{V/\mu s}\approx 2.83\ \mathrm{V/\mu s}>SR.
$$
The output therefore cannot follow the input near the zero crossings. For $\hat V=10\ \mathrm{V}$, the full-power bandwidth is only $f_p=SR/(2\pi\hat V)=31.8\ \mathrm{kHz}<45\ \mathrm{kHz}$.

### Step 2 — Where the output leaves the sine

While the error is small, each input transistor carries $I_{C1}=I_{C2}=I_{EE}/2=10\ \mu\mathrm{A}$, giving $g_{m1}=I_{C1}/V_T=10\ \mu\mathrm{A}/26\ \mathrm{mV}=0.385\ \mathrm{mA/V}$ and a closed-loop unity-gain pole at $\omega_u=g_{m1}/C=3.85\times 10^7\ \mathrm{rad/s}$ ($f_u=6.12\ \mathrm{MHz}\gg 45\ \mathrm{kHz}$). The loop is therefore linear and fast whenever $|dV_i/dt|<SR$, so $V_o$ tracks $V_i$ closely. Tracking fails once the sine's slope magnitude $\omega\hat V|\cos\omega t|$ rises to $SR$. Measuring the phase $\theta$ past a peak ($V_i=\pm\hat V\cos\theta$), the slope magnitude is $\omega\hat V\sin\theta$, so tracking ends at
$$
\sin\theta=\frac{SR}{\omega\hat V}=\frac{2}{2.827}=0.7074,\qquad \theta=45.0^\circ,
$$
at $V_i=\pm\hat V\cos 45.0^\circ=\pm 7.07\ \mathrm{V}$ ($7.069\ \mathrm{V}$). In time, this is $\theta/\omega=2.78\ \mu\mathrm{s}$ ($\approx T/8$) after each peak.

### Step 3 — Slewing ramp and rejoin point

Starting from $+7.069\ \mathrm{V}$ at $t_0=T/4+\theta/\omega=8.335\ \mu\mathrm{s}$ ($\approx 8.33\ \mu\mathrm{s}$), the output falls linearly at $-2\ \mathrm{V/\mu s}$:
$$
V_o(t)=7.069\ \mathrm{V}-\left(2\ \mathrm{V/\mu s}\right)(t-t_0).
$$
It meets the input sine again where $V_o(t)=10\sin(\omega t)$. Solving numerically yields $t_1=16.86\ \mu\mathrm{s}$ ($16.861\ \mu\mathrm{s}$) and $V_o=-9.98\ \mathrm{V}$ ($-9.985\ \mathrm{V}$), which is $0.19\ \mu\mathrm{s}$ ($3.2^\circ$) **after** the negative peak at $3T/4=16.67\ \mu\mathrm{s}$. The ramp therefore lasts $t_1-t_0=8.53\ \mu\mathrm{s}$ ($8.527\ \mu\mathrm{s}$) and covers $7.069-(-9.985)=17.05\ \mathrm{V}$. Because $V_o$ rejoins just past the negative peak, it then tracks the rising sine past the peak (from $3.2^\circ$ to $45.0^\circ$ past the peak, up to $-7.07\ \mathrm{V}$), before ramping up at $+2\ \mathrm{V/\mu s}$. Each half period of $T/2=11.11\ \mu\mathrm{s}$ consists of:

| Segment | Duration |
|---|---|
| Linear slewing ramp at $\mp 2\ \mathrm{V/\mu s}$ | $8.53\ \mu\mathrm{s}$ |
| Sinusoidal tracking just past the peak | $2.58\ \mu\mathrm{s}$ |

### Step 4 — Output waveform, zero-crossing lag, and nonlinear check

The output is a nearly triangular wave with rounded sinusoidal tops and bottoms:

- period $T=22.2\ \mu\mathrm{s}$;
- straight ramp slopes of $\pm 2\ \mathrm{V/\mu s}$;
- peak amplitude essentially $10\ \mathrm{V}$ ($9.98\ \mathrm{V}$ in the piecewise-linear model), since the ramp catches the sine just $0.19\ \mu\mathrm{s}$ after each input peak.

In the piecewise-linear model, the falling ramp crosses zero $7.069\ \mathrm{V}/(2\ \mathrm{V/\mu s})=3.53\ \mu\mathrm{s}$ after leaving the sine (at $t=11.87\ \mu\mathrm{s}$), so $V_o$ crosses zero $0.76\ \mu\mathrm{s}$ after $V_i$ ($T/2=11.11\ \mu\mathrm{s}$). Including the full bipolar differential-pair transfer characteristic $I_{C1}-I_{C2}=I_{EE}\tanh[(V_i-V_o)/(2V_T)]$ gives the exact single-pole large-signal ODE
$$
\frac{dV_o}{dt}=SR\tanh\!\left(\frac{V_i-V_o}{2V_T}\right).
$$
Integrating this ODE to steady state produces the same waveform with smooth transitions: peak amplitude $\pm 9.97\ \mathrm{V}$ (occurring where $V_o=V_i$ at $0.29\ \mu\mathrm{s}$ past each input peak) and zero-crossing lag $0.81\ \mu\mathrm{s}$ (in agreement with transistor-level SPICE).

![One period of Vi (10-V, 45-kHz sine, dashed) and Vo (solid, bipolar tanh model): Vo leaves the sine 45° past each peak at ±7.07 V, ramps at ∓2 V/μs, rejoins the sine just after the opposite peak at ∓9.97 V (piecewise ∓9.98 V), and lags Vi by ≈ 0.81 μs at the zero crossings](/q/G311/solution-waveforms.svg)

Finally, check supply headroom: with $\pm 10\text{-V}$ signal swings and a peak differential error $|V_i-V_o|\approx 3.15\ \mathrm{V}$ during slewing, the PNP common-emitter node stays within roughly $[-9.4,+10.6]\ \mathrm{V}$, $V_{B5}\approx -13.7\ \mathrm{V}$, and $V_o\in[-10,+10]\ \mathrm{V}$, so all transistors remain comfortably forward-active inside the $\pm 15\text{-V}$ supplies. The distortion is strictly slew-rate limiting, not supply clipping.
