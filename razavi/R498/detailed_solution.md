# Detailed solution - R498

**Approach.** Compute the bias point, small-signal parameters and device capacitances, then break the loop at the gate of $M_3$. The input node (resistance $r_{O3}$, Miller-multiplied $C_{GD1}$) gives the dominant pole. Above it, the input node just follows the drain of $M_1$ through a capacitive divider, which reduces the circuit to a two-node system; with the heavy 0.5-pF load, the output node Y gives the second pole, while the drain of $M_1$ is split away to a high frequency.

### Step 1 — Bias point and small-signal parameters

Call the input node (gate of $M_1$, drain of $M_3$) A and the drain of $M_1$ (gate of $M_2$) B. With $I_{in} = 0$, the ideal bias sources fix $I_{D3} = I_3 = 10\ \mu$A and $I_{D1} = |I_{D2}| = I_1 = I_2 = 1$ mA, and all sources are tied to the rails (no body effect). Using the standard saturation square-law relations (neglecting channel-length modulation $\lambda V_{DS}$ in the dc bias and $g_m$ expressions), $|V_{ov}| = \sqrt{2|I_D|/[\mu C_{ox}(W/L)]}$, $g_m = \sqrt{2\mu C_{ox}(W/L)|I_D|}$, and $r_O = 1/(\lambda |I_D|)$:

$$
\begin{aligned}
V_{ov3} &= \sqrt{\frac{2(10\ \mu\mathrm{A})}{(134\ \mu\mathrm{A/V^2})(10)}} \approx 0.122\ \mathrm{V} \implies V_Y = V_{GS3} \approx 0.7 + 0.122 = 0.82\ \mathrm{V},\\
V_{ov1} &= \sqrt{\frac{2(1\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(100)}} \approx 0.386\ \mathrm{V} \implies V_A = V_{GS1} \approx 0.7 + 0.386 = 1.09\ \mathrm{V},\\
|V_{ov2}| &= \sqrt{\frac{2(1\ \mathrm{mA})}{(38.4\ \mu\mathrm{A/V^2})(100)}} \approx 0.722\ \mathrm{V} \implies V_B = V_{DD} - (|V_{THp}| + |V_{ov2}|) \approx 3 - (0.8 + 0.722) = 1.48\ \mathrm{V}.
\end{aligned}
$$

Checking saturation for every device: $V_{DS3} = V_A \approx 1.09\ \mathrm{V} > V_{ov3} \approx 0.122\ \mathrm{V}$, $V_{DS1} = V_B \approx 1.48\ \mathrm{V} > V_{ov1} \approx 0.386\ \mathrm{V}$, and $|V_{DS2}| = V_{DD} - V_Y \approx 2.18\ \mathrm{V} > |V_{ov2}| \approx 0.722\ \mathrm{V}$, so all three transistors are saturated.

$$
\begin{aligned}
g_{m1} &= \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(1\ \mathrm{mA})} \approx 5.18\ \mathrm{mS}, & r_{O1} &= \frac{1}{(0.1\ \mathrm{V^{-1}})(1\ \mathrm{mA})} = 10\ \mathrm{k}\Omega,\\
g_{m2} &= \sqrt{2(38.4\ \mu\mathrm{A/V^2})(100)(1\ \mathrm{mA})} \approx 2.77\ \mathrm{mS}, & r_{O2} &= \frac{1}{(0.2\ \mathrm{V^{-1}})(1\ \mathrm{mA})} = 5\ \mathrm{k}\Omega,\\
g_{m3} &= \sqrt{2(134\ \mu\mathrm{A/V^2})(10)(10\ \mu\mathrm{A})} \approx 0.164\ \mathrm{mS}, & r_{O3} &= \frac{1}{(0.1\ \mathrm{V^{-1}})(10\ \mu\mathrm{A})} = 1\ \mathrm{M}\Omega .
\end{aligned}
$$

**Loop gain** (three inverting common-source stages in cascade, so the feedback is negative):

$$T_0 = (g_{m3}r_{O3})(g_{m1}r_{O1})(g_{m2}r_{O2}) \approx 163.7\times51.77\times13.86 \approx 1.17\times10^5 .$$

### Step 2 — Capacitances and the opened loop

With $C_{GS} = \tfrac23WLC_{ox} + WC_{ov}$ and $C_{GD} = WC_{ov}$ ($C_{ox} = 3.84\ \mathrm{fF/\mu m^2}$, $L = 0.5\ \mu$m, $C_{ov,n} = 0.4\ \mathrm{fF/\mu m}$, $C_{ov,p} = 0.3\ \mathrm{fF/\mu m}$):

$$C_{GS1} = 64 + 20 = 84\ \mathrm{fF},\ C_{GD1} = 20\ \mathrm{fF};\quad C_{GS2} = 64 + 15 = 79\ \mathrm{fF},\ C_{GD2} = 15\ \mathrm{fF};\quad C_{GS3} = 6.4 + 2 = 8.4\ \mathrm{fF},\ C_{GD3} = 2\ \mathrm{fF}.$$

Break the loop at the gate of $M_3$ by applying a test voltage source $V_t$ to $M_3$'s gate and leaving a replica of $M_3$'s gate capacitance ($C_{GS3} + C_{GD3} = 10.4$ fF) at Y. (For pole calculation, setting $V_t = 0$ places $C_{GD3}$ from A to ac ground; at Y, the replica capacitance is not Miller-multiplied near the output pole $\omega_Y \gg \omega_A$ because node A's replica has already rolled off well past $\omega_A$, making $M_3$'s gain $< 1$, and $10.4\ \mathrm{fF} \ll C_L = 500\ \mathrm{fF}$.) Thus, with $V_t = 0$: A sees $r_{O3}$ and $C_{A0} = C_{GS1} + C_{GD3} = 86$ fF to ground and $C_{GD1}$ to B; B sees $r_{O1}$ and $C_{GS2} = 79$ fF to ac ground and $C_{GD2}$ to Y; Y sees $r_{O2}$ and $C_Y = C_L + C_{GS3} + C_{GD3} = 500 + 10.4 = 510.4$ fF to ground.

<!-- diagram: diagram-01.cir -->

### Step 3 — Dominant pole at the input node A

At low frequencies, $C_{GD1}$ spans $M_1$'s voltage gain $-g_{m1}r_{O1} \approx -51.77$, so it appears at A multiplied by $1 + g_{m1}r_{O1} \approx 52.77$:

$$
\begin{aligned}
C_A &= C_{GS1} + C_{GD3} + (1 + g_{m1}r_{O1})C_{GD1} \approx 84 + 2 + 52.77\times20 \approx 1141\ \mathrm{fF},\\
\omega_A &= \frac{1}{r_{O3}C_A} \approx \frac{1}{(1\ \mathrm{M}\Omega)(1.141\ \mathrm{pF})} \approx 8.76\times10^5\ \mathrm{rad/s} \approx 8.8\times10^5\ \mathrm{rad/s}\quad(\approx 140\ \mathrm{kHz}),
\end{aligned}
$$

which is independent of the load capacitance $C_L$.

### Step 4 — Reduced model for the two higher poles

For $\omega \gg \omega_A$ the current in $r_{O3}$ is negligible, and KCL at A (with $V_t = 0$) becomes a capacitive divider:

$$V_A \approx \frac{C_{GD1}}{C_{GD1} + C_{A0}}V_B = \frac{20}{106}V_B \approx 0.189\,V_B .$$

$M_1$'s drain current $g_{m1}V_A$ then acts as a shunt conductance at B (pole splitting by $C_{GD1}$), and $C_{GD1}$ in series with $C_{A0}$ adds a shunt capacitance (using unrounded intermediate values):

$$
\begin{aligned}
G_B' &= \frac{1}{r_{O1}} + g_{m1}\frac{C_{GD1}}{C_{GD1} + C_{A0}} \approx 0.100 + 0.977 = 1.077\ \mathrm{mS}\quad(R_B' \approx 929\ \Omega),\\
C_B' &= C_{GS2} + \frac{C_{GD1}C_{A0}}{C_{GD1} + C_{A0}} = 79 + \frac{20\times86}{106} \approx 95.2\ \mathrm{fF}.
\end{aligned}
$$

B ($R_B'$, $C_B'$) and Y ($r_{O2}$, $C_Y$) now form a two-node system coupled by $C_{GD2}$ and $g_{m2}$:

<!-- diagram: diagram-02.cir -->

Writing KCL at B and Y yields the characteristic polynomial $1 + as + bs^2$ with $1 + g_{m2}r_{O2} \approx 14.86$:

$$
\begin{aligned}
a &= R_B'(1 + g_{m2}r_{O2})C_{GD2} + R_B'C_B' + r_{O2}(C_{GD2} + C_Y)\\
&\approx (928.7)(14.86)(15\ \mathrm{fF}) + (928.7)(95.23\ \mathrm{fF}) + (5\ \mathrm{k}\Omega)(525.4\ \mathrm{fF})\\
&\approx 0.207 + 0.088 + 2.627 = 2.922\ \mathrm{ns},\\
b &= R_B'\,r_{O2}\left(C_B'C_{GD2} + C_B'C_Y + C_{GD2}C_Y\right)\\
&\approx (928.7)(5000)\left[(95.23)(15) + (95.23)(510.4) + (15)(510.4)\right]\times10^{-30}\ \mathrm{s^2}\\
&\approx (4.644\times10^6)(5.769\times10^{-26}) \approx 2.68\times10^{-19}\ \mathrm{s^2}.
\end{aligned}
$$

The roots are widely separated ($a^2 \gg 4b$), so

$$\omega_Y \approx \frac1a \approx \frac{1}{2.922\ \mathrm{ns}} \approx 3.4\times10^8\ \mathrm{rad/s}, \qquad \omega_B \approx \frac ab \approx \frac{2.922\times10^{-9}}{2.68\times10^{-19}} \approx 1.1\times10^{10}\ \mathrm{rad/s}$$

(the exact quadratic roots are $3.54\times10^8$ and $1.06\times10^{10}$ rad/s).

- $\omega_Y$ is essentially the output node, since $a$ is dominated by $r_{O2}(C_L + \ldots)$. The per-node estimate $1/[r_{O2}(C_L + C_{GD2} + C_{GS3} + C_{GD3})] = 1/(5\ \mathrm{k}\Omega\times0.5254\ \mathrm{pF}) \approx 3.8\times10^8$ rad/s is close; the Miller loading of $C_{GD2}$ at B lowers it slightly.
- $\omega_B$ belongs to the drain of $M_1$. A per-node Miller estimate, $1/[r_{O1}(C_{GD1} + C_{GS2} + (1 + g_{m2}r_{O2})C_{GD2})] \approx 1/(10\ \mathrm{k}\Omega\times0.322\ \mathrm{pF}) \approx 3.1\times10^8$ rad/s, would be badly wrong: through $C_{GD1}$, $M_1$ acts like a diode-connected device at high frequency and B becomes a low-impedance node.

A full three-node small-signal analysis gives $8.74\times10^5$, $3.54\times10^8$ and $1.06\times10^{10}$ rad/s, in close agreement.

### Step 5 — What this means for the loop

The loop's gain-bandwidth product, $T_0\,\omega_A \approx 1.17\times10^5\times8.74\times10^5 \approx 1.0\times10^{11}$ rad/s, lies far above the second pole at $3.54\times10^8$ rad/s. The loop gain magnitude is still about 200 at $\omega_Y$, so it crosses unity only after the phase has passed $-180^\circ$ (crossover near $5.7\times10^9$ rad/s): the three poles alone give $\mathrm{PM} \approx -25^\circ$, and including the three high-frequency RHP feedthrough zeros ($g_{m3}/C_{GD3} \approx 8.2\times10^{10}$, $g_{m2}/C_{GD2} \approx 1.8\times10^{11}$, $g_{m1}/C_{GD1} \approx 2.6\times10^{11}$ rad/s, which add $\approx 7^\circ$ of phase lag at crossover) yields $\mathrm{PM} \approx -32^\circ$ in both the full opened-loop model and an exact bilateral loop-gain analysis. The uncompensated amplifier with this load is therefore unstable.

### Result

Open-loop poles (loop broken at the gate of $M_3$):

- $\omega_A \approx 8.74\times10^5$ rad/s (Miller estimate $\approx 8.8\times10^5$ rad/s, $\approx 140$ kHz): input node A, set by $r_{O3}$ and $C_{GS1} + C_{GD3} + (1 + g_{m1}r_{O1})C_{GD1}$;
- $\omega_Y \approx 3.54\times10^8$ rad/s ($\approx 56$ MHz): output node Y, close to $1/[r_{O2}(C_L + C_{GD2} + C_{GS3} + C_{GD3})] \approx 3.8\times10^8$ rad/s;
- $\omega_B \approx 1.06\times10^{10}$ rad/s ($\approx 1.1\times10^{10}$ rad/s, $\approx 1.7$ GHz): drain of $M_1$, pushed up by pole splitting.

With $T_0 \approx 1.2\times10^5$ the loop is unstable without compensation (full model $\mathrm{PM} \approx -32^\circ$).

**Common mistake.** Computing the output pole with $1/g_{m2}$, as if $M_2$ were a source follower. $M_2$ is a PMOS common-source stage whose output is its drain, so the resistance at Y is $r_{O2} = 5$ kΩ (the ideal $I_2$ adds nothing).

**Common mistake.** Estimating the pole at the drain of $M_1$ node by node with Miller capacitances ($\approx 3.1\times10^8$ rad/s). $C_{GD1}$ couples B to the high-impedance node A, so above the dominant pole $M_1$ is effectively diode-connected and B becomes fast ($\approx 10^{10}$ rad/s).

**Common mistake.** Concluding that the large load capacitance makes the output the dominant pole and stabilizes the loop. The input node, with 1 MΩ and a Miller capacitance above 1 pF, is still dominant, and with $T_0 \approx 10^5$ the crossover lies far beyond the output pole.
