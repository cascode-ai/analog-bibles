# Detailed solution - A263

Analyze the first stage under a differential input while retaining the total capacitance $C_3$ at the current-mirror node. The mirror signal path introduces a pole at $-g_{m3}/C_3$, and because only half of the differential signal current passes through the mirror (while the M2 half goes directly to the first-stage output), a zero appears at twice that frequency. Identifying $C_3$ with the gate–source capacitances of the two matched mirror transistors and requiring the pole to lie at least a decade above $GB$ yields the design criterion.

### Step 1 — Mirror-node equation

From [Fig. 1], the differential input is $v_{in} = v_{g2} - v_{g1}$ (`+` at M2's gate, `−` at M1's gate). Treat the common-source node of the matched differential pair M1–M2 ($g_{m2} = g_{m1}$) as ac ground, so $v_{gs1} = -v_{in}/2$ and $v_{gs2} = +v_{in}/2$. The drain currents (flowing from the loads into the drains) then change by $-g_{m1}v_{in}/2$ in M1 and $+g_{m1}v_{in}/2$ in M2.

At the mirror node (drain of M1, drain and gate of M3, gate of M4), the small-signal admittance to ac ground consists of the diode-connected M3 conductance $g_{m3} + g_{ds3}$, M1's output conductance $g_{ds1}$, and the total node capacitance $C_3$. Writing KCL at this node gives

$$
v_3 = \frac{g_{m1}v_{in}/2}{g_{m3} + g_{ds1} + g_{ds3} + sC_3}.
$$

### Step 2 — First-stage output and mirror pole–zero doublet

Because M4 is a PMOS device with its source at ac ground ($V_{DD}$), a rise in its gate voltage $v_3$ reduces its source-to-drain current by $g_{m4}v_3$, so M4 delivers $-g_{m4}v_3$ ($g_{m4} = g_{m3}$ for matched M3 = M4) into the first-stage output node $V_{o1}$. Simultaneously, M2 pulls $+g_{m1}v_{in}/2$ out of $V_{o1}$ (i.e., delivers $-g_{m1}v_{in}/2$ into it).

Omitting the capacitive loading of $C_c$ and M6 at $V_{o1}$ (which creates the dominant pole $p_1$ rather than the mirror doublet) so that $V_{o1}$ sees only the output conductance $g_{ds2} + g_{ds4}$ to ac ground, KCL at $V_{o1}$ yields

$$
\frac{V_{o1}(s)}{V_{in}(s)} = \frac{-g_{m1}}{2(g_{ds2} + g_{ds4})}\left[\frac{g_{m3}}{g_{m3} + g_{ds1} + g_{ds3} + sC_3} + 1\right]
= \frac{-g_{m1}}{2(g_{ds2} + g_{ds4})}\cdot\frac{sC_3 + 2g_{m3} + g_{ds1} + g_{ds3}}{sC_3 + g_{m3} + g_{ds1} + g_{ds3}}.
$$

(Equivalently, when $V_{o1}$ is loaded by $C_c$ and M6 in the full two-stage op amp, this same frequency-dependent factor enters through the first-stage effective transconductance $G_{m1}(s) = I_{o1}(s)/V_{in}(s)$.)

Since $g_{m3} \gg g_{ds1} + g_{ds3}$ in saturation,

$$
\frac{V_{o1}(s)}{V_{in}(s)} \approx \frac{-g_{m1}}{2(g_{ds2} + g_{ds4})}\cdot\frac{sC_3 + 2g_{m3}}{sC_3 + g_{m3}}.
$$

Hence the current mirror contributes a left-half-plane pole–zero doublet:

$$
p_3 \approx -\frac{g_{m3}}{C_3}, \qquad z_3 \approx -\frac{2g_{m3}}{C_3} = 2p_3.
$$

The zero arises because the M2 branch bypasses the current mirror; for $\omega \gg |p_3|$, the gain drops only by a factor of 2 rather than rolling off indefinitely, so the zero partly compensates the pole's phase lag.

### Step 3 — Capacitance at the mirror node

The mirror node connects the gates of M3 and M4 together with the drains of M1 and M3. Because M3 is diode-connected, its gate–drain capacitance $C_{gd3}$ is shorted out. Neglecting the smaller overlap and drain–bulk junction capacitances ($C_{gd1}$, $C_{gd4}$, $C_{bd1}$, $C_{bd3}$, and gate–source overlap capacitances), $C_3$ is dominated by the intrinsic gate–source capacitances of the matched saturation-region devices M3 and M4:

$$
C_3 \approx C_{gs3} + C_{gs4} = 2C_{gs3}, \qquad C_{gs3} = C_{gs4} \approx \frac{2}{3}W_3L_3C_{ox} \approx 0.67W_3L_3C_{ox}.
$$

Using the unrounded saturation factor gives $2C_{gs3} \approx \frac{4}{3}W_3L_3C_{ox} \approx 1.33W_3L_3C_{ox}$, and the mirror-pole magnitude is

$$
|p_3| = \frac{g_{m3}}{2C_{gs3}}.
$$

### Step 4 — Non-dominant design condition

For the mirror pole–zero doublet not to become dominant or noticeably degrade the phase margin, it is placed at least one decade above the unity-gain bandwidth $GB = g_{m1}/C_c$:

$$
\frac{g_{m3}}{2C_{gs3}} > 10\,GB, \qquad \text{i.e.,} \qquad
\frac{\sqrt{2K'_P(W_3/L_3)I_3}}{1.33\,W_3L_3C_{ox}} > 10\,\frac{g_{m1}}{C_c},
$$

where $g_{m3} = \sqrt{2K'_P(W_3/L_3)I_3}$, $K'_P = \mu_p C_{ox}$, $S_3 = W_3/L_3$, and $I_3 = I_5/2$.

At $\omega = GB$ with $|p_3| > 10\,GB$, the pole alone adds less than $\arctan(0.1) \approx 5.71^\circ$ of phase lag, and the accompanying zero at $2|p_3|$ offsets this by $+\arctan(0.05) \approx +2.86^\circ$, leaving a net doublet phase lag below $2.85^\circ$ ($< 3^\circ$).
