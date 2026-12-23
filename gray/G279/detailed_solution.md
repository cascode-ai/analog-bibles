# Detailed solution - G279

Take the op amp's controlled voltage source $a_v v_x$ (with $v_x = v_+ - v_- = v_i - v_o$) as the reference source. Find the return ratio $\mathcal{R}$ with $v_i = 0$, determine the asymptotic gain $A_\infty$ and direct feedthrough $d$, and apply Blackman's impedance formula at both ports. Because the MOS gate draws no low-frequency signal current, $R_o$ never carries signal current and the gate voltage always equals the controlled-source value ($a_v v_x$, or the test source $v_t$).

### Step 1 — Follower parameters

Assuming the NMOS source follower operates in saturation, the square-law transconductance is

$$
g_m = \sqrt{2k'(W/L)I_D} = \sqrt{2(180\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 4.2426\ \mathrm{mA/V} \approx 4.243\ \mathrm{mA/V}.
$$

With $g_{mb} = g_m\gamma/(2\sqrt{2|\phi_f| + V_{SB}})$ and $V_{SB} = 0$ at the operating point, the body transconductance is

$$
g_{mb} = \frac{g_m\gamma}{2\sqrt{2|\phi_f|}} = \frac{(4.2426\ \mathrm{mA/V})(0.3\ \mathrm{V^{1/2}})}{2\sqrt{0.6\ \mathrm{V}}} = 0.8216\ \mathrm{mA/V} \approx 0.822\ \mathrm{mA/V}.
$$

With the body grounded ($v_{bs} = -v_o$) and $r_o = \infty$, the follower's small-signal drain-to-source current entering the output node is $i_d = g_m v_{gs} + g_{mb} v_{bs} = g_m(v_g - v_o) - g_{mb}v_o$. The output node is also connected to the non-inverting input through $R_i = 1\ \mathrm{M\Omega}$ ($1/R_i = 0.0010\ \mathrm{mA/V}$).

### Step 2 — Return ratio

Set $v_i = 0$ and replace $a_v v_x$ by an independent test voltage $v_t$, so $v_g = v_t$. Writing KCL at the output node (ideal current source $I_D$, $r_o = \infty$, and $R_i$ tied to the grounded non-inverting input) with unrounded intermediates:

$$
g_m(v_t - v_o) = g_{mb}v_o + \frac{v_o}{R_i} \quad\Rightarrow\quad v_o = v_t\,\frac{g_m}{g_m + g_{mb} + 1/R_i} = 0.83760\,v_t .
$$

Then $v_x = v_+ - v_- = -v_o$ and the returned voltage is $v_r = a_v v_x = -a_v(0.83760)v_t$, so

$$
\mathcal{R} = -\frac{v_r}{v_t} = \frac{a_v\,g_m}{g_m + g_{mb} + 1/R_i} = 837.60 \approx 838 .
$$

### Step 3 — Closed-loop gain

As $a_v \to \infty$, keeping the gate and output voltages finite forces $v_x = v_i - v_o \to 0$, so $A_\infty = 1$. With $a_v = 0$, the gate is at ac ground ($v_g = 0$) and $v_i$ reaches the output only through $R_i$:

$$
d = \left.\frac{v_o}{v_i}\right|_{a_v=0} = \frac{1/R_i}{g_m + g_{mb} + 1/R_i} = 1.974\times10^{-4} \approx 1.97\times10^{-4}.
$$

$$
\frac{v_o}{v_i} = A_\infty\frac{\mathcal{R}}{1+\mathcal{R}} + \frac{d}{1+\mathcal{R}} = (1)\frac{837.60}{838.60} + \frac{1.974\times10^{-4}}{838.60} = 0.99881 \approx 0.9988 .
$$

### Step 4 — Input resistance (Blackman)

By Blackman's impedance formula, $R_{in} = R_{in}(a_v{=}0)\,\frac{1+\mathcal{R}(\text{short})}{1+\mathcal{R}(\text{open})}$. With $a_v = 0$ ($v_g = 0$), $v_i$ sees $R_i$ in series with the follower's grounded-gate output resistance $1/(g_m + g_{mb}) = 197.46\ \Omega$:

$$
R_{in}(a_v{=}0) = R_i + \frac{1}{g_m + g_{mb}} = 1.000197\ \mathrm{M\Omega} \approx 1.0002\ \mathrm{M\Omega}.
$$

- Input port shorted ($v_i = 0$): $\mathcal{R}(\text{short}) = 837.60$, as in Step 2.
- Input port open ($i_{in} = 0$): no current can flow in $R_i$, so the non-inverting input follows the output ($v_+ = v_- = v_o$), giving $v_x = 0$ and $\mathcal{R}(\text{open}) = 0$.

$$
R_{in} = (1.000197\ \mathrm{M\Omega})\,\frac{1 + 837.60}{1 + 0} = 838.8\ \mathrm{M\Omega} \approx 839\ \mathrm{M\Omega}.
$$

### Step 5 — Output resistance (Blackman)

By Blackman's impedance formula (with $v_i = 0$), $R_{out} = R_{out}(a_v{=}0)\,\frac{1+\mathcal{R}(\text{short})}{1+\mathcal{R}(\text{open})}$. With $a_v = 0$, the output sees the follower's $1/(g_m + g_{mb}) = 197.46\ \Omega$ in parallel with $R_i$ to the grounded input:

$$
R_{out}(a_v{=}0) = \frac{1}{g_m + g_{mb}} \parallel R_i = \frac{1}{g_m + g_{mb} + 1/R_i} = 197.42\ \Omega \approx 197.4\ \Omega.
$$

Shorting the output ($v_o = 0$, $v_i = 0$) gives $v_x = 0$, so $\mathcal{R}(\text{short}) = 0$; with the output open, $\mathcal{R}(\text{open}) = 837.60$:

$$
R_{out} = (197.42\ \Omega)\,\frac{1 + 0}{1 + 837.60} = 0.2354\ \Omega \approx 0.235\ \Omega .
$$

These results are exact. Because $R_i = 1\ \mathrm{M\Omega}$ is much larger than $1/(g_m + g_{mb}) = 197.5\ \Omega$, the feedforward path through $R_i$ is very weak: $v_o/v_i$, $R_{in}$, and $R_{out}$ agree with the series–shunt two-port results to more than six significant digits, while $\mathcal{R} = 837.6$ differs from the two-port loop gain $T = a_v g_m/(g_m + g_{mb}) = 837.8$ by only $0.020\%$ (agreeing to three significant digits, $838$) due to the $1/R_i$ loading term included in $\mathcal{R}$.
