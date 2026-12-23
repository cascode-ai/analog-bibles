# Detailed solution - A276

We first determine all dc branch currents from the current-mirror ratios and check that every transistor is in saturation. Next, we analyze the small-signal behavior of the two gain stages using the Norton equivalent for the asymmetrically loaded first stage, derive the exact single-capacitor dominant pole and unity-gain bandwidth, and finally evaluate the large-signal slew rate and dc power dissipation.

Notice a key topological feature of the first stage: it is **not** a current-mirror-loaded differential pair. M2's drain goes directly to $V_{DD} = +5\ \mathrm{V}$, while M3 acts as a fixed p-channel current-source load biased by M8. Consequently, only M1's branch drives the first-stage output node $v_1$ (the M1/M3 drains connected to the gate of M5). The second stage is a p-channel common-source amplifier (M5) loaded by the n-channel current sink M6, with Miller compensation capacitor $C_c = 5\ \mathrm{pF}$ and $C_L = 0$. All devices follow the strong-inversion saturation law $i_D = \frac{K'W}{2L}(v_{GS} - V_T)^2$ (neglecting channel-length modulation in dc bias currents), with $g_m = \sqrt{2K'(W/L)I_D}$ and $g_{ds} = 1/r_{ds} = \lambda I_D$.

### Step 1 — DC currents and saturation check

The $20\ \mu\mathrm{A}$ bias current source flows through the two diode-connected reference transistors M8 (p-channel, $W/L = 2/1$) and M7 (n-channel, $W/L = 1/1$). Neglecting $\lambda$ for the dc operating point, the mirrored branch currents scale strictly with $W/L$:

| Device | Type | $W/L$ | Reference / relation | $I_D\ (\mu\mathrm{A})$ |
|---|---|---|---|---|
| M7, M8 | NMOS, PMOS | $1/1,\ 2/1$ | Bias branch | $20$ |
| M4 (tail) | NMOS | $1/1$ | Mirrors M7 ($1:1$) | $20$ |
| M3 (load) | PMOS | $1/1$ | Mirrors M8 ($1:2$) | $10$ |
| M6 (sink) | NMOS | $5/1$ | Mirrors M7 ($5:1$) | $100$ |
| M1, M2 | NMOS | $4/1,\ 4/1$ | Equal split of $I_4$ | $10$ |
| M5 (stage 2) | PMOS | $10/1$ | Set by $I_6$ | $100$ |

M3 supplies $10\ \mu\mathrm{A}$ and M1 sinks $10\ \mu\mathrm{A}$, so node $v_1$ is current-balanced. For M5 to carry M6's $100\ \mu\mathrm{A}$ with $(W/L)_5/I_5 = 10/100 = (W/L)_8/I_8 = 2/20$, its source-gate voltage matches M8 and M3:

$$
V_{OV8} = V_{OV3} = V_{OV5} = \sqrt{\frac{2I_8}{K'_P(W/L)_8}} = \sqrt{\frac{2(20\ \mu\mathrm{A})}{(8\ \mu\mathrm{A/V^2})(2)}} = 1.58\ \mathrm{V},
$$
$$
V_{SG8} = V_{SG3} = V_{SG5} = |V_{TP}| + V_{OV8} = 0.75 + 1.58 = 2.33\ \mathrm{V}.
$$

Thus $V_{D8} = V_{D3} = V_{G5} = 5\ \mathrm{V} - 2.33\ \mathrm{V} = +2.67\ \mathrm{V}$ (so $V_{SD3} = V_{SG3} = V_{SD8} = 2.33\ \mathrm{V}$, making the M8–M3 mirror self-consistent even with $\lambda_P$). Checking the remaining overdrive voltages and saturation conditions at nominal $V_{CM} = 0\ \mathrm{V}$ and $V_{out} = 0\ \mathrm{V}$:

- **M7, M4, M6**: $V_{OV7} = \sqrt{2(20\ \mu\mathrm{A})/[(24\ \mu\mathrm{A/V^2})(1)]} = 1.29\ \mathrm{V}$, $V_{GS7} = 0.75 + 1.29 = 2.04\ \mathrm{V}$, so $V_{D7} = -5 + 2.04 = -2.96\ \mathrm{V}$.
- **M1, M2**: $V_{OV1} = \sqrt{2(10\ \mu\mathrm{A})/[(24\ \mu\mathrm{A/V^2})(4)]} = 0.46\ \mathrm{V}$, $V_{GS1} = 0.75 + 0.46 = 1.21\ \mathrm{V}$, so at $V_{CM} = 0\ \mathrm{V}$ the tail node sits at $V_S = -1.21\ \mathrm{V}$.
- **Saturation check**: $V_{SD3} = 2.33\ \mathrm{V} > 1.58\ \mathrm{V}$; $V_{DS4} = 3.79\ \mathrm{V} > 1.29\ \mathrm{V}$; $V_{DS1} = 3.88\ \mathrm{V} > 0.46\ \mathrm{V}$; $V_{DS2} = 6.21\ \mathrm{V} > 0.46\ \mathrm{V}$; and at $V_{out} = 0\ \mathrm{V}$, $V_{SD5} = 5.00\ \mathrm{V} > 1.58\ \mathrm{V}$ and $V_{DS6} = 5.00\ \mathrm{V} > 1.29\ \mathrm{V}$. All eight transistors are well into saturation.

### Step 2 — First-stage small-signal gain ($G_{mI}$, $R_I$, and $A_1$)

For the matched NMOS input pair at $I_1 = I_2 = 10\ \mu\mathrm{A}$ and load M3 at $I_3 = 10\ \mu\mathrm{A}$:

$$
g_{m1} = g_{m2} = \sqrt{2K'_N(W/L)_1 I_1} = \sqrt{2(24\ \mu\mathrm{A/V^2})(4)(10\ \mu\mathrm{A})} = 43.82\ \mu\mathrm{S},
$$
$$
r_{ds1} = r_{ds2} = \frac{1}{\lambda_N I_1} = \frac{1}{(0.01\ \mathrm{V^{-1}})(10\ \mu\mathrm{A})} = 10.0\ \mathrm{M\Omega},\qquad
r_{ds3} = \frac{1}{\lambda_P I_3} = \frac{1}{(0.02\ \mathrm{V^{-1}})(10\ \mu\mathrm{A})} = 5.00\ \mathrm{M\Omega},
$$
and $r_{ds4} = 1/[(0.01\ \mathrm{V^{-1}})(20\ \mu\mathrm{A})] = 5.00\ \mathrm{M\Omega}$.

Because the drain loads of M1 and M2 are asymmetric, the cleanest exact method is the **Norton equivalent** at node $v_1$ ($A_1 = -G_{mI}R_I$):

1. **Short-circuit transconductance $G_{mI}$**: Shorting node $v_1$ to ac ground ($v_1 = 0$) puts both drains of the matched pair at ac ground. By symmetry, for a differential input $v_{g1} = +v_{in}/2$ and $v_{g2} = -v_{in}/2$, the common-source node is strictly at $v_s = 0$, so $i_{sc} = i_{d1}\big|_{v_1 = 0} = g_{m1}v_{in}/2$ and
   $$
   G_{mI} = \frac{g_{m1}}{2} = 21.91\ \mu\mathrm{S}.
   $$
2. **Exact open-circuit output resistance $R_I$**: Setting $v_{g1} = v_{g2} = 0$ and looking into node $v_1$, we see $r_{ds3}$ in parallel with the drain resistance $R_{o,M1}$ of M1. M1's source is not grounded; it sees M2 (diode-like from its source, $1/g_{m2} \parallel r_{ds2}$) in parallel with $r_{ds4}$:
   $$
   R_S = \frac{1}{g_{m2}}\parallel r_{ds2}\parallel r_{ds4} \approx \frac{1}{g_{m2}} = 22.8\ \mathrm{k\Omega}\quad(22.7\ \mathrm{k\Omega}\text{ exact}).
   $$
   With source degeneration $R_S$ (and no current mirror reflecting M2's drain current back to node $v_1$, unlike a 5-transistor OTA),
   $$
   R_{o,M1} = r_{ds1}(1 + g_{m1}R_S) + R_S \approx 2r_{ds1} = 20.0\ \mathrm{M\Omega}\quad(19.96\ \mathrm{M\Omega}\text{ exact}),
   $$
   $$
   R_I = r_{ds3}\parallel R_{o,M1} \approx r_{ds3}\parallel 2r_{ds1} = \frac{1}{g_{ds3} + g_{ds1}/2} = \frac{1}{(0.02 + 0.005)\ \mathrm{V^{-1}}\times 10\ \mu\mathrm{A}} = 4.00\ \mathrm{M\Omega}
   $$
   (exact nodal value: $3.998\ \mathrm{M\Omega}$). Thus the exact first-stage small-signal gain is
   $$
   A_1 = \frac{v_1}{v_{in}} = -G_{mI}R_I = -(21.91\ \mu\mathrm{S})(4.00\ \mathrm{M\Omega}) = -87.6\quad(-87.60\text{ exact nodal}).
   $$

*Textbook half-circuit approximation*: If one instead treats the common-source node as an ac virtual ground ($v_s \approx 0$) even while $v_1$ swings freely, M1's drain resistance drops from $2r_{ds1}$ to $r_{ds1}$, giving
$$
R_{I,\mathrm{hc}} = r_{ds1}\parallel r_{ds3} = \frac{1}{(\lambda_N + \lambda_P)(10\ \mu\mathrm{A})} = 3.33\ \mathrm{M\Omega},\qquad
A_{1,\mathrm{hc}} = -\frac{g_{m1}}{2}R_{I,\mathrm{hc}} = -73.0.
$$
Because $v_1$ actually moves $v_s$ by $v_s \approx \frac{g_{ds1}}{2g_{m1}}v_1 \approx -0.10\,v_{in}$, this virtual-ground approximation underestimates $R_I$ and $|A_1|$ by $20\%$, though it is commonly used in textbook hand calculations.

### Step 3 — Second stage, output resistance, and overall voltage gain

For M5 ($W/L = 10/1$, $I_5 = 100\ \mu\mathrm{A}$) and M6 ($W/L = 5/1$, $I_6 = 100\ \mu\mathrm{A}$):

$$
g_{m5} = \sqrt{2K'_P(W/L)_5 I_5} = \sqrt{2(8\ \mu\mathrm{A/V^2})(10)(100\ \mu\mathrm{A})} = 126.5\ \mu\mathrm{S},
$$
$$
r_{ds5} = \frac{1}{\lambda_P I_5} = 500\ \mathrm{k\Omega},\qquad
r_{ds6} = \frac{1}{\lambda_N I_6} = 1.00\ \mathrm{M\Omega}.
$$

At dc ($C_c$ open) with $v_{in} = 0$, $v_1 = 0$, so the low-frequency open-loop output resistance is simply

$$
R_{out} = R_{II} = r_{ds5}\parallel r_{ds6} = \frac{1}{(\lambda_P + \lambda_N)(100\ \mu\mathrm{A})} = \frac{1}{(0.03\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})} = 333\ \mathrm{k\Omega}\quad(333.3\ \mathrm{k\Omega}).
$$

The inverting common-source second stage has gain

$$
A_2 = \frac{v_{out}}{v_1} = -g_{m5}R_{II} = -(126.5\ \mu\mathrm{S})(333.3\ \mathrm{k\Omega}) = -42.2\quad(-42.16).
$$

Multiplying the two inverting stages gives the overall small-signal differential voltage gain (using unrounded intermediate values):

$$
\frac{v_{out}}{v_{in}} = A_1A_2 = (-87.60)(-42.16) = +3.69\times 10^3\quad(+3.70\times 10^3\text{ with }R_I = 4.00\ \mathrm{M\Omega}).
$$

(Under the virtual-ground half-circuit approximation $R_{I,\mathrm{hc}} = 3.33\ \mathrm{M\Omega}$, $A_v = (-73.03)(-42.16) = +3.08\times 10^3 \approx +3.1\times 10^3$.)

Sign check: raising the $+$ input (M1 gate) increases $i_{D1}$ and lowers node $v_1$, which increases $V_{SG5}$ and raises $v_{out}$; hence $v_{out}/v_{in} > 0$.

### Step 4 — Dominant pole $p_1$ and unity-gain bandwidth $\mathrm{GB}$

With no load capacitance ($C_L = 0$) and no parasitic capacitances specified, $C_c = 5\ \mathrm{pF}$ is the **only** capacitor in the small-signal network. Its open-circuit resistance $R_{C_c} = R_I + R_{II} + g_{m5}R_IR_{II}$ therefore yields the exact single pole of $H(s) = v_{out}(s)/v_{in}(s)$:

$$
p_1 = -\frac{1}{C_c\big(R_I + R_{II} + g_{m5}R_IR_{II}\big)}.
$$

- **Exact first-stage resistance ($R_I = 4.00\ \mathrm{M\Omega}$, $R_I + R_{II} + g_{m5}R_IR_{II} = 173.0\ \mathrm{M\Omega}$)**:
  $$
  p_1 = -\frac{1}{(5\ \mathrm{pF})(173.0\ \mathrm{M\Omega})} = -1.16\times 10^3\ \mathrm{rad/s}\quad(-184\ \mathrm{Hz}).
  $$
  Using the Miller-capacitance form $-1/[R_IC_c(1 + g_{m5}R_{II})]$ gives the same $-1.16\times 10^3\ \mathrm{rad/s}$ ($-184\ \mathrm{Hz}$); dropping the $+1$ gives $-1/(g_{m5}R_{II}R_IC_c) = -1.19\times 10^3\ \mathrm{rad/s}$ ($-189\ \mathrm{Hz}$).
- **Half-circuit approximation ($R_{I,\mathrm{hc}} = 3.33\ \mathrm{M\Omega}$, $R_I + R_{II} + g_{m5}R_IR_{II} = 144.2\ \mathrm{M\Omega}$)**:
  $$
  p_{1,\mathrm{hc}} = -\frac{1}{(5\ \mathrm{pF})(144.2\ \mathrm{M\Omega})} = -1.39\times 10^3\ \mathrm{rad/s}\quad(-221\ \mathrm{Hz})
  $$
  (or $-1/(g_{m5}R_{II}R_{I,\mathrm{hc}}C_c) = -1.42\times 10^3\ \mathrm{rad/s} \approx -226\ \mathrm{Hz}$ when $1 + g_{m5}R_{II}$ is simplified to $g_{m5}R_{II}$).

In the standard dominant-pole approximation ($p_1 \approx -1/(g_{m5}R_{II}R_IC_c)$), $R_I$ cancels out of the gain-bandwidth product, so the unity-gain bandwidth equals the first-stage short-circuit transconductance divided by $C_c$:

$$
\mathrm{GB} = |p_{1,\text{approx}}|\cdot A_v = \frac{G_{mI}}{C_c} = \frac{g_{m1}/2}{C_c} = \frac{21.91\ \mu\mathrm{S}}{5\ \mathrm{pF}} = 4.38\times 10^6\ \mathrm{rad/s} = 0.70\ \mathrm{MHz}\quad(0.697\ \mathrm{MHz}).
$$

*Sanity checks*:
- With the simplified pole $-1/(g_{m5}R_{II}R_IC_c)$, $|p_1|\cdot A_v = (1186\ \mathrm{rad/s})(3695) = (1423\ \mathrm{rad/s})(3079) = 4.38\times 10^6\ \mathrm{rad/s}$ in both models.
- With the exact single-capacitor pole, $|p_1|\cdot A_v = (1157\ \mathrm{rad/s})(3693) = 4.27\times 10^6\ \mathrm{rad/s}$ ($0.680\ \mathrm{MHz}$). Including the right-half-plane feedforward zero through $C_c$, $z_1 = g_{m5}/C_c = 2.53\times 10^7\ \mathrm{rad/s}$ ($4.03\ \mathrm{MHz}$), the exact frequency where $|H(j\omega)| = 1$ is $4.33\times 10^6\ \mathrm{rad/s}$ ($0.690\ \mathrm{MHz}$), confirming $\mathrm{GB} \approx 0.70\ \mathrm{MHz}$ to within $1\%$.

### Step 5 — Slew rate and DC power dissipation

Compensation capacitor $C_c$ is charged or discharged through the first-stage output node $v_1$:

- **Positive output slew ($v_{in} \gg 0$)**: M1 takes the entire $20\ \mu\mathrm{A}$ tail current while M2 turns off. Since M3 supplies $10\ \mu\mathrm{A}$, the net current pulled out of node $v_1$ (and from $C_c$) is $I_{1,\max} - I_3 = 20 - 10 = 10\ \mu\mathrm{A}$. Node $v_1$ drops only slightly so M5 supplies $I_6 + 10\ \mu\mathrm{A} = 110\ \mu\mathrm{A}$, and $v_{out}$ rises at $\mathrm{SR}^+ = +10\ \mu\mathrm{A}/5\ \mathrm{pF} = +2\ \mathrm{V/\mu s}$.
- **Negative output slew ($v_{in} \ll 0$)**: M1 turns off and M2 diverts all $20\ \mu\mathrm{A}$ to $V_{DD}$. M3 injects $10\ \mu\mathrm{A}$ into node $v_1$ and through $C_c$ into $v_{out}$; because $C_L = 0$ and M6 sinks $100\ \mu\mathrm{A} \gg 10\ \mu\mathrm{A}$, M5 simply backs off to $90\ \mu\mathrm{A}$ without cutting off, and $v_{out}$ falls at $\mathrm{SR}^- = -10\ \mu\mathrm{A}/5\ \mathrm{pF} = -2\ \mathrm{V/\mu s}$.

Thus the slew rate is symmetric:

$$
\mathrm{SR} = \frac{10\ \mu\mathrm{A}}{5\ \mathrm{pF}} = 2\ \mathrm{V/\mu s}.
$$

Finally, summing the dc currents drawn across the $V_{DD} - V_{SS} = 5 - (-5) = 10\ \mathrm{V}$ rails over all three branches — the bias branch (M8–$20\ \mu\mathrm{A}$–M7: $20\ \mu\mathrm{A}$), the differential pair (M3/M1 plus M2 through tail M4: $10 + 10 = 20\ \mu\mathrm{A}$), and the output stage (M5–M6: $100\ \mu\mathrm{A}$) — gives

$$
P_{diss} = (V_{DD} - V_{SS})\,(I_{\text{bias}} + I_4 + I_6) = (10\ \mathrm{V})(20 + 20 + 100)\ \mu\mathrm{A} = 1.4\ \mathrm{mW}.
$$
