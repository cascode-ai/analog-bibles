# Detailed solution - A144

Use the differential half circuit: for a purely differential input the common source node is an ac ground, so each side is a common-source stage driven by $\pm v_{id}/2$ and loaded by a diode-connected PMOS of resistance about $1/g_{m3}$. The single-ended gain is half the gain of one such stage, and because both devices carry the same bias current it reduces to a ratio of process parameters and sizes.

### Step 1 — Half circuit

At dc with zero differential input ($v_1 = v_2$), symmetry of the matched pairs (M1–M2 and M3–M4) splits the tail current equally, so all four transistors carry $I_D = I_{SS}/2 = 25\ \mu\mathrm{A}$ in saturation.

When $v_{id}=v_1-v_2$ is applied symmetrically, M1's gate moves by $+v_{id}/2$ and M2's by $-v_{id}/2$. Their signal drain currents are equal and opposite, so no differential signal current flows into the tail transistor M5 and the common source node stays fixed ($v_s = 0$): it is an ac ground for differential signals, independent of M5's output resistance $r_{ds5}$. Because $v_s = 0$, the body effect of M1 and M2 does not enter the differential gain (and with the PMOS bodies tied to $V_{DD}$, $v_{bs3} = v_{bs4} = 0$ as well). Each side is then a common-source stage whose load is the diode-connected PMOS, presenting conductance $g_{m3}+g_{ds3}$ to ac ground ($V_{DD}$), in parallel with $g_{ds1}$.

### Step 2 — Single-ended gains

For side 1, KCL at $v_{o1}$ gives

$$
g_{m1}\frac{v_{id}}{2}+(g_{m3}+g_{ds1}+g_{ds3})v_{o1}=0
\quad\Rightarrow\quad
\frac{v_{o1}}{v_{id}}=-\frac{g_{m1}}{2(g_{m3}+g_{ds1}+g_{ds3})}\approx-\frac{g_{m1}}{2g_{m3}} .
$$

Side 2 receives $-v_{id}/2$ at M2's gate, so KCL at $v_{o2}$ gives the same magnitude with opposite sign:

$$
\frac{v_{o2}}{v_{id}}=+\frac{g_{m2}}{2(g_{m4}+g_{ds2}+g_{ds4})}\approx+\frac{g_{m2}}{2g_{m4}} .
$$

### Step 3 — Express in device parameters

Using the standard first-order saturation transconductance $g_m \approx \sqrt{2K'(W/L)I_D}$ (neglecting the small $1+\lambda V_{DS}$ factor since $V_{DS}$ is not given), with matched pairs $(W/L)_2=(W/L)_1$, $(W/L)_4=(W/L)_3$, and identical drain currents $I_D = I_{SS}/2$, the current cancels:

$$
\frac{v_{o2}}{v_{id}}\approx+\frac{g_{m2}}{2g_{m4}}=+\frac{1}{2}\sqrt{\frac{K'_N(W/L)_1}{K'_P(W/L)_3}}=\frac{1}{2}\sqrt{\frac{110}{50}}\sqrt{\frac{(W/L)_1}{(W/L)_3}}=0.742\sqrt{\frac{(W/L)_1}{(W/L)_3}} .
$$

For equal $W/L$ of all four transistors the gain is $v_{o2}/v_{id}\approx+0.74\ \mathrm{V/V}$ and $v_{o1}/v_{id}\approx-0.74\ \mathrm{V/V}$. To first order ($g_{ds}\ll g_m$), this value does not depend on $I_{SS}$ as long as all devices remain saturated.

### Step 4 — Effect of the output conductances

With $g_{ds}\approx\lambda I_D$ and $I_D = 25\ \mu\mathrm{A}$ (at $L = 1\ \mu\mathrm{m}$), the combined output conductance on each side is

$$
g_{ds2}+g_{ds4}=(\lambda_N+\lambda_P)I_D=(0.04+0.05)\ \mathrm{V^{-1}}\cdot 25\ \mu\mathrm{A}=2.25\ \mu\mathrm{S}.
$$

Because the common value of $W/L$ is not specified, writing $(W/L)_1=(W/L)_2=(W/L)_3=(W/L)_4=W/L$ gives $g_{m2}=\sqrt{2(110\ \mu\mathrm{A/V^2})(W/L)(25\ \mu\mathrm{A})}=74.16\sqrt{W/L}\ \mu\mathrm{S}$ and $g_{m4}=\sqrt{2(50\ \mu\mathrm{A/V^2})(W/L)(25\ \mu\mathrm{A})}=50.0\sqrt{W/L}\ \mu\mathrm{S}$, so

$$
\frac{v_{o2}}{v_{id}}=\frac{g_{m2}}{2(g_{m4}+g_{ds2}+g_{ds4})}=\frac{74.16\sqrt{W/L}\ \mu\mathrm{S}}{2\bigl(50.0\sqrt{W/L}+2.25\bigr)\ \mu\mathrm{S}}=\frac{0.742}{1+0.045/\sqrt{W/L}}.
$$

For the representative case $W/L=1$ ($W=L=1\ \mu\mathrm{m}$), $g_{m2}=74.16\ \mu\mathrm{S}$ and $g_{m4}=50.0\ \mu\mathrm{S}$, which yields (using unrounded intermediate values)

$$
\frac{v_{o2}}{v_{id}}=\frac{74.16\ \mu\mathrm{S}}{2(50.0+2.25)\ \mu\mathrm{S}}=0.710\ \mathrm{V/V}\approx 0.71\ \mathrm{V/V},
$$

and $v_{o1}/v_{id}\approx-0.71\ \mathrm{V/V}$. For larger equal $W/L$ (for example, $0.731\ \mathrm{V/V}$ at $W/L=10$), $g_{m4}$ grows as $\sqrt{W/L}$ while $g_{ds2}+g_{ds4}$ stays fixed at $2.25\ \mu\mathrm{S}$, so the gain approaches $0.742\ \mathrm{V/V}$.

The diode loads keep the gain below 1 for equal sizes; achieving a large gain would require $(W/L)_1/(W/L)_3$ to grow quadratically with the desired gain.
