# Detailed solution - R470

**Approach.** Work with short-circuit output currents. For each half-circuit, find the total signal transconductance $G_m = i_{sc,out1}/(v_{in}/2)$ (slow plus fast path, in phase; this also equals the differential transconductance $(i_{sc,out1} - i_{sc,out2})/v_{in}$) and the equivalent noise current every transistor of that half delivers to $V_{out1}$ for the differential output $V_{out1} - V_{out2}$. The input-referred noise is twice one half's output noise current spectral density divided by $G_m^2$, accounting for the two independent matched halves.

### Step 1 — The signal transconductance

Label the upper input terminal (gates of $M_1$ and $M_1'$) as $V_{in1}$, the lower input terminal (gates of $M_2$ and $M_2'$) as $V_{in2}$, the $M_1$/$M_3$ drain ($M_5$ gate) as node X, and the symmetric $M_2$/$M_4$ drain ($M_6$ gate) as node Y. Let $R_1 = r_{O1}\parallel r_{O3}$ be the small-signal resistance at node X (and Y). For a differential input ($v_{in1} = +v_{in}/2$, $v_{in2} = -v_{in}/2$), both tail nodes are AC virtual grounds (so any body effect on $M_1$/$M_2$ or $M_1'$/$M_2'$ is purely common-mode and does not affect differential quantities), and the short-circuit current pushed into $V_{out1}$ is the sum of:

- **slow path:** $M_1$ (PMOS, gate at $+v_{in}/2$) pulls $g_{m1}\,v_{in}/2$ out of X, so node X moves by $v_X = -g_{m1}R_1\,v_{in}/2$; hence $M_5$ (NMOS) pulls $g_{m5}g_{m1}R_1\,v_{in}/2$ *less* out of $V_{out1}$, i.e., it pushes $+g_{m1}g_{m5}R_1\,v_{in}/2$ into $V_{out1}$;
- **fast path:** $M_2'$ (PMOS, gate at $-v_{in}/2$, drain cross-connected to $V_{out1}$, with $g_{m2'} = g_{m1'}$) pushes $+g_{m1'}\,v_{in}/2$ into $V_{out1}$.

They add in phase, giving $i_{sc,out1} = (g_{m1}g_{m5}R_1 + g_{m1'})\,v_{in}/2$ and $i_{sc,out2} = -i_{sc,out1}$. Thus the half-circuit (and differential) transconductance is

$$G_m = \frac{i_{sc,out1}}{v_{in}/2} = \frac{i_{sc,out1} - i_{sc,out2}}{v_{in}} = g_{m1}g_{m5}R_1 + g_{m1'},$$

and with $R_{out} = r_{O5}\parallel r_{O7}\parallel r_{O1'}$ (using $r_{O2'} = r_{O1'}$), $v_{out1} = G_m R_{out}\,(v_{in}/2)$ and $v_{out2} = -G_m R_{out}\,(v_{in}/2)$, so the differential voltage gain is $A_v = (v_{out1} - v_{out2})/v_{in} = G_m R_{out}$.

### Step 2 — Noise sources and how each reaches $V_{out1}$

**At the output node (direct).** $M_5$, $M_7$ and the fast-path device $M_2'$ all have their drains at $V_{out1}$:

$$\overline{I_{n,direct}^2} = 4kT\gamma\,(g_{m5} + g_{m7} + g_{m1'}).$$

(The part of $M_2'$'s noise common to both fast-pair devices cancels differentially, and the differential part sees the fast tail node as a virtual ground, so the net effect on $v_{out1} - v_{out2}$ is as if its whole noise current flowed into $V_{out1}$.)

**At node X (through the slow path).** By the same common-mode/differential-mode decomposition, $M_1$'s differential noise sees the slow tail node as a virtual ground, so $M_1$ and $M_3$ effectively inject $4kT\gamma(g_{m1} + g_{m3})$ into X for the differential output, developing $I_{nX}R_1$, which $M_5$ converts into an output current $g_{m5}R_1I_{nX}$:

$$\overline{I_{n,via\,X}^2} = 4kT\gamma\,(g_{m1} + g_{m3})\,(g_{m5}R_1)^2 .$$

**Tail sources.** Each tail's noise splits equally between the devices of its pair, so it is common-mode and cancels in a matched circuit.

<!-- diagram: diagram-01.cir -->

### Step 3 — Total output noise current of one half

The sources are uncorrelated, so

$$\overline{I_{n,out1}^2} = 4kT\gamma\left[(g_{m1} + g_{m3})(g_{m5}R_1)^2 + g_{m1'} + g_{m5} + g_{m7}\right].$$

### Step 4 — Both halves and referral to the input

The right half adds an independent noise current of the same power at $V_{out2}$, so

$$\overline{V_{n,out}^2} = 2\,\overline{I_{n,out1}^2}\,R_{out}^2 .$$

Dividing by $(G_mR_{out})^2$, $R_{out}$ cancels:

$$
\begin{aligned}
\overline{V_{n,in}^2} &= \frac{2\,\overline{I_{n,out1}^2}\,R_{out}^2}{G_m^2R_{out}^2} = \frac{2\,\overline{I_{n,out1}^2}}{G_m^2}\\
&= \frac{8kT\gamma\left[(g_{m1} + g_{m3})(g_{m5}R_1)^2 + g_{m1'} + g_{m5} + g_{m7}\right]}{\left(g_{m1}g_{m5}R_1 + g_{m1'}\right)^2}\\
&= \frac{16}{3}kT\,\frac{(g_{m1} + g_{m3})(g_{m5}R_1)^2 + g_{m1'} + g_{m5} + g_{m7}}{\left(g_{m1}g_{m5}R_1 + g_{m1'}\right)^2}, \qquad R_1 = r_{O1}\parallel r_{O3}.
\end{aligned}
$$

### Step 5 — Interpretation (low frequency)

At low frequency $g_{m1}g_{m5}R_1 \gg g_{m1'}$, since $g_{m1}R_1$ is the first-stage gain (tens). Dividing numerator and denominator by $(g_{m1}g_{m5}R_1)^2$:

$$\overline{V_{n,in}^2} \approx 8kT\gamma\left[\frac{g_{m1} + g_{m3}}{g_{m1}^2} + \frac{g_{m1'} + g_{m5} + g_{m7}}{(g_{m1}g_{m5}R_1)^2}\right].$$

The first term is the familiar noise of a PMOS pair with current-source loads, $8kT\gamma(1/g_{m1} + g_{m3}/g_{m1}^2)$; the output-node devices, *including the fast pair*, are suppressed by the square of the slow path's transconductance. At high frequencies, where $G_m \to g_{m1'}$, they would matter much more, but the question concerns the low-frequency value.

### Result

$$\overline{V_{n,in}^2} = \frac{8kT\gamma\left[(g_{m1} + g_{m3})(g_{m5}R_1)^2 + g_{m1'} + g_{m5} + g_{m7}\right]}{\left(g_{m1}g_{m5}R_1 + g_{m1'}\right)^2} = \frac{16}{3}kT\,\frac{(g_{m1} + g_{m3})(g_{m5}R_1)^2 + g_{m1'} + g_{m5} + g_{m7}}{\left(g_{m1}g_{m5}R_1 + g_{m1'}\right)^2}, \qquad R_1 = r_{O1}\parallel r_{O3},\ \gamma = \tfrac23,$$

which for $g_{m1}g_{m5}R_1 \gg g_{m1'}$ reduces to $\approx 8kT\gamma\left[\dfrac{g_{m1} + g_{m3}}{g_{m1}^2} + \dfrac{g_{m1'} + g_{m5} + g_{m7}}{(g_{m1}g_{m5}R_1)^2}\right] = \dfrac{16}{3}kT\left[\dfrac{g_{m1} + g_{m3}}{g_{m1}^2} + \dfrac{g_{m1'} + g_{m5} + g_{m7}}{(g_{m1}g_{m5}R_1)^2}\right]$. The tail current sources contribute only common-mode noise.

**Common mistake.** Using $G_m = g_{m1}g_{m5}R_1 - g_{m1'}$. The cross-connected drains make the fast path add in phase.

**Common mistake.** Referring all the output noise with only one path's gain, e.g. dividing by $g_{m1'}^2$, or forgetting $g_{m1'}$ in $G_m$. The input-referred noise uses the *total* transconductance.

**Common mistake.** Counting the tails as differential noise sources, or dropping the factor 2. Tail noise is purely common-mode, while the two halves' device noises are independent.
