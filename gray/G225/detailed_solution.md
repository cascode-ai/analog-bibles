# Detailed solution - G225

The circuit is a symmetric MOS differential pair with PMOS current-source loads, so the differential output $v_o = v_{d1} - v_{d2}$ depends only on the differential input. Find the dc bias and verify saturation, build the differential-mode half-circuit to obtain the low-frequency gain, identify the half-circuit capacitances, and sum their zero-value time constants.

### Step 1 — Bias point, saturation check, and small-signal parameters

$M_5$ sinks $I_{D5} = 1\ \mathrm{mA}$, which splits equally between the matched input devices, $I_{D1} = I_{D2} = 0.5\ \mathrm{mA}$, and $V_B$ is adjusted so that $M_3$ and $M_4$ supply the same $0.5\ \mathrm{mA}$ with $V_{D1} = V_{D2} = +5\ \mathrm{V}$. Because the given effective channel length $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 0.6\ \mu\mathrm{m}$ already incorporates the depletion-region channel shortening $X_d$ at the bias point, the square-law saturation equations $I_D = \tfrac{1}{2}k'(W/L_{\text{eff}})V_{ov}^2$, $g_m = \sqrt{2k'(W/L_{\text{eff}})I_D}$, and $r_o = 1/(\lambda I_D)$ apply directly.

For $M_1$ and $M_2$ ($W_1 = 100\ \mu\mathrm{m}$, $(W/L)_1 = 100/0.6 = 166.7$):

$$
g_{m1} = \sqrt{2\left(60\ \mu\mathrm{A/V^2}\right)\left(\frac{100}{0.6}\right)(0.5\ \mathrm{mA})} = 3.162\ \mathrm{mA/V}, \qquad
V_{ov1} = \frac{2I_{D1}}{g_{m1}} = 0.316\ \mathrm{V}.
$$

Since MOS gates draw zero dc current through the $20\ \mathrm{k\Omega}$ resistors, $V_{G1} = V_{G2} = 0\ \mathrm{V}$. With $\gamma = 0$, $V_{tn} = 1\ \mathrm{V}$ is independent of $V_{SB1}$, so $V_{GS1} = V_{tn} + V_{ov1} = 1.316\ \mathrm{V}$, placing the common source node at $V_{S1} = -1.316\ \mathrm{V}$ and giving $V_{DS1} = 5 - (-1.316) = 6.32\ \mathrm{V} \gg V_{ov1} = 0.316\ \mathrm{V}$. For the PMOS loads $M_3$ and $M_4$ ($W_3 = 50\ \mu\mathrm{m}$, $(W/L)_3 = 50/0.6 = 83.33$):

$$
|V_{ov3}| = \sqrt{\frac{2I_{D3}}{k_p'(W/L)_3}} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{(20\ \mu\mathrm{A/V^2})(50/0.6)}} = 0.775\ \mathrm{V}, \qquad
V_{SD3} = 10\ \mathrm{V} - 5\ \mathrm{V} = 5.0\ \mathrm{V} \gg |V_{ov3}|
$$

(corresponding to $V_B = 10\ \mathrm{V} - |V_{tp}| - |V_{ov3}| = 8.23\ \mathrm{V}$). Thus $M_1$–$M_4$ are well into saturation with several volts of margin.

The small-signal output resistances follow from $r_o = 1/(\lambda I_D)$:

$$
r_{o1} = \frac{100\ \mathrm{V}}{0.5\ \mathrm{mA}} = 200\ \mathrm{k\Omega}, \qquad
r_{o3} = \frac{50\ \mathrm{V}}{0.5\ \mathrm{mA}} = 100\ \mathrm{k\Omega}, \qquad
R_L = r_{o1} \parallel r_{o3} = \frac{200}{3}\ \mathrm{k\Omega} \approx 66.67\ \mathrm{k\Omega}.
$$

### Step 2 — Differential-mode half-circuit and low-frequency gain

The single-ended input $v_i$ on the left (with the right gate grounded through its $20\ \mathrm{k\Omega}$ resistor) decomposes into a differential input $(+v_i/2, -v_i/2)$ (so $v_{id} = v_i$) plus a common-mode input $(+v_i/2, +v_i/2)$. Because the two halves are completely symmetric, the common-mode input produces equal variations at both drains and therefore contributes zero to the differential output $v_o = v_{d1} - v_{d2}$ at all frequencies.

In differential mode, the common source node is an ac virtual ground, and the left half-circuit is a common-source stage driven by $+v_i/2$ through $R_S = 20\ \mathrm{k\Omega}$ and loaded by $R_L = r_{o1}\parallel r_{o3}$. From [Fig. 1], the `+` terminal of $v_o$ is the drain of $M_1$, so $v_{d1} = +v_o/2$ (and $v_{d2} = -v_o/2$). At low frequency the gate draws no current, so $v_{gs1} = v_i/2$ and

$$
\frac{v_o}{v_i} = \frac{v_o/2}{v_i/2} = -g_{m1}R_L = -(3.162\ \mathrm{mA/V})(66.67\ \mathrm{k\Omega}) = -210.8 \approx -211.
$$

### Step 3 — Capacitances of the differential-mode half-circuit

In the differential-mode half-circuit, the source of $M_1$, the gate ($V_B$) and source ($+10\ \mathrm{V}$) of $M_3$, and both bodies ($-10\ \mathrm{V}$ for NMOS, $+10\ \mathrm{V}$ for PMOS) are all at ac ground. Consequently $C_{sb1}$, $C_{gs3}$, and $C_{sb3}$ are shorted between ac grounds and drop out. Three capacitances remain: $C_{gs1}$ (gate to ac ground), $C_{gd1}$ (gate to drain/output), and the total output-to-ground capacitance $C_{out} = C_{db1} + C_{gd3} + C_{db3}$.

Gate capacitances of $M_1$ ($W_1 = 100\ \mu\mathrm{m}$, $L_{\text{eff}} = 0.6\ \mu\mathrm{m}$, $L_d = 0.2\ \mu\mathrm{m}$, $C_{ox} = 0.7\ \mathrm{fF/\mu m^2}$):

$$
\begin{aligned}
C_{gs1} &= \tfrac{2}{3}W_1 L_{\text{eff}} C_{ox} + W_1 L_d C_{ox} \\
&= \tfrac{2}{3}(100\ \mu\mathrm{m})(0.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) + (100\ \mu\mathrm{m})(0.2\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 28 + 14 = 42\ \mathrm{fF}, \\
C_{gd1} &= W_1 L_d C_{ox} = (100\ \mu\mathrm{m})(0.2\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 14\ \mathrm{fF}.
\end{aligned}
$$

Drain-body junction capacitance of $M_1$ ($A_{D1} = 500\ \mu\mathrm{m^2}$, $P_{D1} = 100\ \mu\mathrm{m}$): $C_{db0,1} = (500\ \mu\mathrm{m^2})(0.4\ \mathrm{fF/\mu m^2}) + (100\ \mu\mathrm{m})(0.4\ \mathrm{fF/\mu m}) = 240\ \mathrm{fF}$. With the $n^+$ drain at $+5\ \mathrm{V}$ and the $p$-body at $-10\ \mathrm{V}$, the reverse bias is $V_{DB1} = 5 - (-10) = 15\ \mathrm{V}$:

$$
C_{db1} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 15/0.6}} = \frac{240\ \mathrm{fF}}{\sqrt{26}} = 47.07\ \mathrm{fF} \approx 47.1\ \mathrm{fF}.
$$

For $M_3$ ($W_3 = 50\ \mu\mathrm{m}$, $A_{D3} = 250\ \mu\mathrm{m^2}$, $P_{D3} = 50\ \mu\mathrm{m}$), the gate is at ac ground, so $C_{gd3}$ connects directly from the output to ac ground:

$$
C_{gd3} = W_3 L_d C_{ox} = (50\ \mu\mathrm{m})(0.2\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 7\ \mathrm{fF}.
$$

Its zero-bias drain-body capacitance is $C_{db0,3} = (250\ \mu\mathrm{m^2})(0.2\ \mathrm{fF/\mu m^2}) + (50\ \mu\mathrm{m})(0.2\ \mathrm{fF/\mu m}) = 60\ \mathrm{fF}$. With the $p^+$ drain at $+5\ \mathrm{V}$ and the $n$-body at $+10\ \mathrm{V}$, the junction reverse bias is $V_{BD3} = 10 - 5 = 5\ \mathrm{V}$:

$$
C_{db3} = \frac{60\ \mathrm{fF}}{\sqrt{1 + 5/0.6}} = 19.64\ \mathrm{fF} \approx 19.6\ \mathrm{fF}, \qquad
C_{out} = C_{db1} + C_{gd3} + C_{db3} = 73.71\ \mathrm{fF} \approx 73.7\ \mathrm{fF}.
$$

### Step 4 — Zero-value time constants and the −3-dB frequency

The zero-value time-constant (ZVTC) method sets the independent input to zero, finds the driving-point resistance $R_{j0}$ seen by each capacitor $C_j$ with all other capacitors open-circuited, and estimates $\omega_{-3\mathrm{dB}} \approx 1/T_0$ where $T_0 = \sum R_{j0}C_j$.

- **$C_{gs1}$:** with $v_i = 0$, the gate sees $R_S$ to ground, so $R_{gs0} = R_S = 20\ \mathrm{k\Omega}$.
- **$C_{gd1}$:** replace $C_{gd1}$ by a test current source $i_x$ directed **from drain to gate** (extracting $i_x$ from the drain and injecting $i_x$ into the gate), so $R_{gd0} = (v_g - v_d)/i_x$. Injecting $i_x$ into the gate raises it to $v_g = i_x R_S$. At the drain, KCL gives $v_d/R_L + g_{m1}v_g + i_x = 0$, so both $i_x$ and the controlled current $g_{m1}v_{gs} = g_{m1}i_x R_S$ pull the drain down to $v_d = -i_x R_L - g_{m1}i_x R_S R_L$. Therefore

$$
R_{gd0} = \frac{v_g - v_d}{i_x} = R_S + R_L + g_{m1}R_LR_S = 20\ \mathrm{k\Omega} + 66.67\ \mathrm{k\Omega} + (3.162\ \mathrm{mA/V})(66.67\ \mathrm{k\Omega})(20\ \mathrm{k\Omega}) = 4.303\ \mathrm{M\Omega} \approx 4.30\ \mathrm{M\Omega}.
$$

- **$C_{out}$:** with $C_{gd1}$ open, $v_{gs1} = 0$, so the output node sees $R_{out0} = R_L = 66.67\ \mathrm{k\Omega}$.

| Capacitor | $C$ (fF) | $R_{j0}$ | $R_{j0}C_j$ (ns) |
|---|---|---|---|
| $C_{gs1}$ | $42.0$ | $20.0\ \mathrm{k\Omega}$ | $0.84$ |
| $C_{gd1}$ | $14.0$ | $4.30\ \mathrm{M\Omega}$ | $60.24$ |
| $C_{out}$ | $73.7$ | $66.67\ \mathrm{k\Omega}$ | $4.91$ |
| Sum $T_0$ | | | $66.00$ |

$$
f_{-3\mathrm{dB}} \approx \frac{1}{2\pi T_0} = \frac{1}{2\pi(66.00\ \mathrm{ns})} = 2.41\ \mathrm{MHz}.
$$

The Miller-multiplied $C_{gd1}$ contributes $91.3\%$ of $T_0$, so the response is strongly dominant-pole. Solving the exact two-node half-circuit transfer function (which matches a full-circuit small-signal simulation identically) gives $f_{p1} = 2.415\ \mathrm{MHz}$, $f_{p2} = 1.67\ \mathrm{GHz}$, a right-half-plane zero at $f_z = g_{m1}/(2\pi C_{gd1}) = 35.9\ \mathrm{GHz}$, and an exact $-3\text{-dB}$ frequency of $2.415\ \mathrm{MHz} \approx 2.42\ \mathrm{MHz}$, confirming the high accuracy of the ZVTC estimate.
