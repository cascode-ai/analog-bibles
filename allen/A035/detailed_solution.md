# Detailed solution - A035

In Fig. P2.4-5, $R_1$ (connected between $v_{in}$ and $v_{out}$) and $R_2$ (connected between $v_{out}$ and the common reference rail) form an unloaded resistive voltage divider. Because the n-well resistance $R_1$ increases linearly with the average of its two terminal voltages, $v_{out}$ appears inside $R_1$ itself, turning the divider relation into a quadratic equation in $v_{out}$.

### Step 1 — Divider equation and voltage-dependent resistance

With the output terminal open-circuited (unloaded), KCL at node $v_{out}$ gives the standard voltage-divider relation:

$$
v_{out} = v_{in}\frac{R_2}{R_1 + R_2}
\quad\Longleftrightarrow\quad
v_{out}(R_1 + R_2) = v_{in}R_2 .
$$

Convert the voltage coefficient from parts per million per volt ($1\ \mathrm{ppm} = 10^{-6}$):

$$
K = 20\mathrm{K\ ppm/V} = 20{,}000 \times 10^{-6}\ \mathrm{V^{-1}} = 0.02\ \mathrm{V^{-1}}.
$$

Using the problem's explicit formula for $R_1$,

$$
R_1 = R_{nom}\left[1 + K\left(\frac{v_{in} + v_{out}}{2}\right)\right]
= R_{nom}\left[1 + (0.01\ \mathrm{V^{-1}})(v_{in} + v_{out})\right].
$$

### Step 2 — Self-consistent quadratic equation in $v_{out}$

Substitute $R_1$ into $v_{out}(R_1 + R_2) = v_{in}R_2$ and use $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$ to divide both sides by $R_{nom}$:

$$
v_{out}\left[2 + \frac{K}{2}(v_{in} + v_{out})\right] = v_{in}
\quad\Longrightarrow\quad
\frac{K}{2}\,v_{out}^2 + \left(2 + \frac{K}{2}v_{in}\right)v_{out} - v_{in} = 0 .
$$

Substituting $v_{in} = 2.5\ \mathrm{V}$ and $K/2 = 0.01\ \mathrm{V^{-1}}$ (with $v_{out}$ in volts):

$$
0.01\,v_{out}^2 + 2.025\,v_{out} - 2.5 = 0 .
$$

Solve using the quadratic formula and retain the physically valid positive root ($0 < v_{out} < v_{in}$; the negative root $v_{out} \approx -203.7\ \mathrm{V}$ lies outside the physical reverse-bias regime where the linear $R_1$ model holds):

$$
v_{out} = \frac{-2.025 + \sqrt{2.025^2 - 4(0.01)(-2.5)}}{2(0.01)}
= \frac{-2.025 + \sqrt{4.200625}}{0.02}
= \frac{-2.025 + 2.049543}{0.02}
\approx 1.2271\ \mathrm{V}.
$$

### Step 3 — Verification and physical interpretation

Back-substituting $v_{out} = 1.2271\ \mathrm{V}$ gives an average terminal voltage of $(2.5 + 1.2271)/2 \approx 1.8636\ \mathrm{V}$ across $R_1$, so

$$
R_1 = 10\ \mathrm{k\Omega}\left[1 + 0.01(2.5 + 1.2271)\right] = 10.3727\ \mathrm{k\Omega} \approx 10.373\ \mathrm{k\Omega},
$$

$$
v_{out} = \frac{(2.5\ \mathrm{V})(10\ \mathrm{k\Omega})}{10.3727\ \mathrm{k\Omega} + 10\ \mathrm{k\Omega}} = 1.2271\ \mathrm{V}.
$$

Compared with an ideal $10\ \mathrm{k\Omega}/10\ \mathrm{k\Omega}$ divider ($v_{out} = 1.25\ \mathrm{V}$), depletion widening of the n-well boundary at $1.86\ \mathrm{V}$ average bias increases $R_1$ by $3.73\%$ and pulls $v_{out}$ down by $22.9\ \mathrm{mV}$. Because $K v_{in} \ll 1$, a single fixed-point iteration starting from $v_{out}^{(0)} = 1.25\ \mathrm{V}$ already yields $v_{out}^{(1)} = 1.2270\ \mathrm{V}$.
