# Detailed solution - A036

In Fig. P2.4-5, $R_1$ (between $v_{in}$ and $v_{out}$) and $R_2$ (between $v_{out}$ and the common reference rail) form an unloaded voltage divider. Compared with an n-well resistor (whose typical voltage coefficient in Problem 2.4-5 is $20{,}000\ \mathrm{ppm/V}$), the heavily doped $\mathrm{n}^+$ diffused resistor has a voltage coefficient $100$ times smaller ($200\ \mathrm{ppm/V}$). Set up the self-consistent divider equation, solve for $v_{out}$, and verify by back-substitution.

### Step 1 — Divider equation and voltage-dependent $R_1$

With the output unloaded, voltage division gives

$$
v_{out} = v_{in}\frac{R_2}{R_1 + R_2}
\quad\Longleftrightarrow\quad
v_{out}(R_1 + R_2) = v_{in}R_2 .
$$

Converting the voltage coefficient ($1\ \mathrm{ppm} = 10^{-6}$):

$$
K = 200\ \mathrm{ppm/V} = 200 \times 10^{-6}\ \mathrm{V^{-1}} = 2\times10^{-4}\ \mathrm{V^{-1}}.
$$

Substituting into the given resistance model yields

$$
R_1 = R_{nom}\left[1 + K\left(\frac{v_{in} + v_{out}}{2}\right)\right]
= R_{nom}\left[1 + (10^{-4}\ \mathrm{V^{-1}})(v_{in} + v_{out})\right].
$$

### Step 2 — Self-consistent quadratic in $v_{out}$

Using $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$ and dividing $v_{out}(R_1 + R_2) = v_{in}R_2$ by $R_{nom}$ gives

$$
\frac{K}{2}\,v_{out}^2 + \left(2 + \frac{K}{2}v_{in}\right)v_{out} - v_{in} = 0 .
$$

With $v_{in} = 2.5\ \mathrm{V}$ and $K/2 = 10^{-4}\ \mathrm{V^{-1}}$ (voltages in volts):

$$
10^{-4}\,v_{out}^2 + 2.00025\,v_{out} - 2.5 = 0 .
$$

Taking the positive physical root ($0 < v_{out} < v_{in}$) and rationalizing the numerator to avoid loss of precision when subtracting two nearly equal numbers:

$$
v_{out} = \frac{-2.00025 + \sqrt{2.00025^2 + 4(10^{-4})(2.5)}}{2(10^{-4})}
= \frac{2(2.5)}{2.00025 + \sqrt{4.0020000625}}
= \frac{5}{4.000750}
= 1.249766\ \mathrm{V} \approx 1.2498\ \mathrm{V}.
$$

Equivalently, because the nonlinearity is very weak, one fixed-point iteration from the ideal value $v_{out}^{(0)} = 1.25\ \mathrm{V}$ gives $v_{out}^{(1)} = 2.5 / [2 + 10^{-4}(2.5 + 1.25)] = 2.5 / 2.000375 = 1.249766\ \mathrm{V}$ directly.

### Step 3 — Verification and comparison

Back-substituting $v_{out} = 1.24977\ \mathrm{V}$ gives

$$
R_1 = 10\ \mathrm{k\Omega}\left[1 + 10^{-4}(2.5 + 1.24977)\right] = 10.00375\ \mathrm{k\Omega} \approx 10.004\ \mathrm{k\Omega},
\qquad
v_{out} = \frac{(2.5\ \mathrm{V})(10\ \mathrm{k\Omega})}{20.00375\ \mathrm{k\Omega}} = 1.24977\ \mathrm{V}.
$$

The output drops only $0.234\ \mathrm{mV}$ ($0.019\%$) below the ideal $1.25\ \mathrm{V}$—roughly one hundredth of the $22.9\ \mathrm{mV}$ error produced by a $20{,}000\ \mathrm{ppm/V}$ n-well resistor in the same divider. Heavily doped diffused or polysilicon resistors exhibit far narrower depletion modulation and are therefore strongly preferred over lightly doped well resistors whenever linearity is required.
