# Detailed solution - G280

As in the MOS version, the output $v_o$ is wired straight back to the inverting input while $v_i$ drives the non-inverting input: this is series–shunt (voltage-mixing, voltage-sampling) feedback, analyzed with two-port $h$-parameters. The basic amplifier is the op amp followed by an $npn$ emitter follower; with an ideal current-source load and $r_o = \infty$, the follower's unloaded voltage gain is exactly $1$, so only the output resistance depends on $\beta_0$.

### Step 1 — Small-signal models and emitter-follower parameters

Model the op amp by its differential input resistance $R_i = 1\ \mathrm{M\Omega}$ between the non-inverting and inverting inputs (carrying $v_x = v_+ - v_-$) and a Thevenin output $a_v v_x$ in series with $R_o = 10\ \mathrm{k\Omega}$. For the $npn$ transistor biased at $I_C = 0.5\ \mathrm{mA}$ with $r_o = \infty$, $r_b = 0$, and $V_T = 26\ \mathrm{mV}$, the hybrid-$\pi$ parameters are

$$
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} = \frac{1}{52}\ \mathrm{S} \approx 19.23\ \mathrm{mS},\qquad
r_\pi = \frac{\beta_0}{g_m} = (52\ \Omega)\beta_0.
$$

At $\beta_0 = 100$, $r_\pi = 5.2\ \mathrm{k\Omega}$ (exact from $1/g_m = 52\ \Omega$). The collector is at ac ground ($V_{DD}$), and the ideal bias current source at the emitter is a small-signal open circuit.

### Step 2 — Feedback network, basic amplifier, and loop transmission

For series–shunt feedback, the feedback two-port connects port 2 (output $v_o$ to ground) directly by a wire to port 1 (inverting input $v_-$ to ground), so $v_{1f} = v_{2f}$ and $i_{2f} = -i_{1f}$. Its $h$-parameters are

$$
h_{11f} = \left.\frac{v_{1f}}{i_{1f}}\right|_{v_{2f}=0} = 0,\qquad
h_{22f} = \left.\frac{i_{2f}}{v_{2f}}\right|_{i_{1f}=0} = 0,\qquad
f = h_{12f} = \left.\frac{v_{1f}}{v_{2f}}\right|_{i_{1f}=0} = 1.
$$

Thus the feedback network introduces zero series input loading ($h_{11f} = 0$) and zero shunt output loading ($h_{22f} = 0$). Its forward transmission $h_{21f} = -1$ is neglected in standard two-port feedback analysis because $|h_{21f}| = 1 \ll |h_{21a}| = a_v R_i / r_{oa} \approx 6.64\times 10^6$ (at $\beta_0 = 100$).

In the basic amplifier, $h_{11f} = 0$ grounds the inverting input so $v_x = v_i$, and $h_{22f} = 0$ leaves the emitter open-circuited (loaded only by the ideal current source). Hence the small-signal emitter current is $i_e = 0$; since $i_e = (\beta_0 + 1)i_b$ and $v_{be} = i_b r_\pi$, both $i_b$ and $v_{be}$ are zero. No signal current flows in $R_o$, so $v_b = a_v v_x$ and $v_o = v_e = v_b = a_v v_x$. The open-loop basic-amplifier gain and loop transmission (loop gain) are

$$
a = a_v = 1000,\qquad T = af = a_v = 1000,
$$

both independent of $\beta_0$.

### Step 3 — Closed-loop gain

With negative series–shunt feedback ($f = 1$),

$$
\frac{v_o}{v_i} = \frac{a}{1+T} = \frac{a_v}{1+a_v} = \frac{1000}{1001} = 0.99900 \approx 0.9990,
$$

independent of $\beta_0$.

### Step 4 — Input resistance

The basic amplifier's input resistance is $r_{ia} = R_i + h_{11f} = R_i = 1\ \mathrm{M\Omega}$. Series mixing at the input multiplies it by $1 + T$:

$$
R_{in} = r_{ia}(1+T) = R_i(1+a_v) = (1\ \mathrm{M\Omega})(1001) = 1001\ \mathrm{M\Omega} = 1.001\ \mathrm{G\Omega} \approx 1.00\ \mathrm{G\Omega},
$$

independent of $\beta_0$.

### Step 5 — Output resistance

To find the basic amplifier's output resistance $r_{oa}$, set $v_i = 0$ (with $h_{11f} = 0$, $v_x = 0 \Rightarrow a_v v_x = 0$, so the base is connected to ground through $R_o$) and apply a test voltage $v_t$ at the emitter. The base current satisfies $v_b = -i_b R_o$ and $v_t = v_b - i_b r_\pi = -i_b(R_o + r_\pi)$, while the test current entering the emitter is $i_t = -i_e = -(\beta_0 + 1)i_b$. Hence the base-side resistance reflects to the emitter divided by $\beta_0 + 1$:

$$
r_{oa} = \frac{v_t}{i_t} = \frac{R_o + r_\pi}{\beta_0 + 1} = \frac{R_o + \beta_0/g_m}{\beta_0 + 1} = \frac{10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0}{\beta_0 + 1}.
$$

Shunt sampling at the output divides $r_{oa}$ by $1 + T = 1 + a_v$:

$$
R_{out} = \frac{r_{oa}}{1+T} = \frac{R_o + \beta_0/g_m}{(\beta_0+1)(1+a_v)} = \frac{10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0}{1001(\beta_0+1)}.
$$

For $\beta_0 = 100$, the unrounded basic-amplifier output resistance is

$$
r_{oa} = \frac{10\ \mathrm{k\Omega} + 5.2\ \mathrm{k\Omega}}{101} = 150.495\ \Omega \approx 150.5\ \Omega,
$$

giving

$$
R_{out} = \frac{150.495\ \Omega}{1001} = 0.1503\ \Omega \approx 0.150\ \Omega.
$$

### Sanity check

- Because $1/g_m = 52\ \Omega < R_o = 10\ \mathrm{k\Omega}$, $R_{out}$ decreases monotonically as $\beta_0$ increases, approaching $1/[g_m(1+a_v)] = 52\ \Omega / 1001 = 0.0519\ \Omega \approx 0.052\ \Omega$ as $\beta_0 \to \infty$, whereas $T$, $v_o/v_i$, and $R_{in}$ are independent of $\beta_0$ in two-port analysis.
- Retaining $h_{21f} = -1$ (exact nodal/return-ratio analysis) shifts the loop transmission by only $r_{oa}/R_i \approx 0.015\%$ (to $999.85$ at $\beta_0 = 100$) and leaves $v_o/v_i$, $R_{in}$, and $R_{out}$ unchanged to at least five significant digits.
