# Detailed solution - A470

With $R_{10}=R$ the upper nibble is exact, and $R_9$ only scales the lower nibble. Derive the output voltage from the three ideal inverting op-amp stages, express the INL in LSBs as a function of $R_9$ and the lower-nibble value, find the worst-case code, and solve the $\pm 0.5\,\mathrm{LSB}$ condition for $R_9$.

### Step 1 — Output with general $R_9$

Each ideal op amp has its non-inverting input grounded and negative feedback through resistor $R$, so every inverting input is a virtual ground. Applying KCL at the three summing nodes:

For the upper-left inverting summer (switches $b_4\text{–}b_7$ with $R_5\text{–}R_8 = 2R, 4R, 8R, 16R$),

$$
V_A = -R\,V_{REF}\left(\frac{b_4}{2R}+\frac{b_5}{4R}+\frac{b_6}{8R}+\frac{b_7}{16R}\right)
= -V_{REF}\left(\frac{b_4}{2}+\frac{b_5}{4}+\frac{b_6}{8}+\frac{b_7}{16}\right).
$$

For the lower inverting amplifier (input $R_{10}$ from $V_{REF}$),

$$
V_B = -\frac{R}{R_{10}}V_{REF}.
$$

For the output inverting summer (combining $V_A$ through $R_9$ and $V_B$ through switches $b_0\text{–}b_3$ with $R_1\text{–}R_4 = 2R, 4R, 8R, 16R$),

$$
\begin{aligned}
v_{out} &= -R\left[\frac{V_A}{R_9}+V_B\left(\frac{b_0}{2R}+\frac{b_1}{4R}+\frac{b_2}{8R}+\frac{b_3}{16R}\right)\right] \\
&= \frac{R}{R_{10}}V_{REF}\left(\frac{b_0}{2}+\frac{b_1}{4}+\frac{b_2}{8}+\frac{b_3}{16}\right)+\frac{R}{R_9}V_{REF}\left(\frac{b_4}{2}+\frac{b_5}{4}+\frac{b_6}{8}+\frac{b_7}{16}\right).
\end{aligned}
$$

Let $m = 8b_0 + 4b_1 + 2b_2 + b_3$ and $n = 8b_4 + 4b_5 + 2b_6 + b_7$ be the upper- and lower-nibble values (each $0\text{–}15$). Setting $R_{10}=R$ gives

$$
v_{out}=V_{REF}\left[\frac{m}{16}+\frac{R}{R_9}\cdot\frac{n}{16}\right],\qquad
v_{out,ideal}=V_{REF}\left[\frac{m}{16}+\frac{n}{256}\right].
$$

### Step 2 — INL in LSBs

With $1\,\mathrm{LSB}=V_{REF}/256$, the deviation of each actual output from its ideal value is

$$
\mathrm{INL}=\frac{v_{out}-v_{out,ideal}}{V_{REF}/256}=16n\frac{R}{R_9}-n=n\left(\frac{16R}{R_9}-1\right)\,\mathrm{LSB}.
$$

The INL is independent of the upper nibble $m$ and increases linearly in magnitude with $n$, so the worst case occurs at $n=15$ (all four LSBs equal to 1, i.e., all 16 codes of the form $b_0b_1b_2b_3\,1111$).

### Step 3 — Range of $R_9$

Requiring $|\mathrm{INL}| \le 0.5\,\mathrm{LSB}$ at $n=15$ (with $R_9 > 0$ and $R > 0$):

$$
15\left|\frac{16R}{R_9}-1\right|\le 0.5
\;\Longrightarrow\;
\frac{29}{30}\le\frac{16R}{R_9}\le\frac{31}{30}
\;\Longrightarrow\;
\frac{480}{31}R\le R_9\le\frac{480}{29}R.
$$

Numerically, $\frac{480}{31}R \approx 15.484R$ and $\frac{480}{29}R \approx 16.552R$, so to two decimal places:

$$
15.48R \le R_9 \le 16.55R
$$

relative to the nominal value $R_9 = 16R$ (asymmetric tolerance $-3.23\%/+3.45\%$, or about $-3.2\%/+3.4\%$, due to the $1/R_9$ reciprocal dependence). Checking the exact endpoints at $n=15$ confirms $\mathrm{INL} = +0.5\,\mathrm{LSB}$ at $R_9 = \frac{480}{31}R$ and $\mathrm{INL} = -0.5\,\mathrm{LSB}$ at $R_9 = \frac{480}{29}R$.
