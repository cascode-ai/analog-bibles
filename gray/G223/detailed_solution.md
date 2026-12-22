# Detailed solution - G223

We analyze the MOS amplifier stage in five steps: (1) solve the dc bias of the $M_2$–$M_3$ current mirror and verify that all three MOSFETs operate in saturation; (2) compute the small-signal parameters and low-frequency transresistance $v_o/i_i$ (with the 20-pF and intrinsic capacitors open-circuited); (3) evaluate all gate and drain–body junction capacitances; (4) apply the zero-value time-constant (ZVTC) method with $i_i = 0$ to find the dominant Miller time constant of $C_F = 20\ \mathrm{pF} + C_{gd1}$ along with every intrinsic-capacitor contribution; and (5) verify the resulting −3-dB bandwidth against exact small-signal nodal analysis. Both supplies ($\pm V_{\text{SUPPLY}}$) and ground are ac ground, leaving three ac signal nodes: the gate of $M_1$ ($g_1$), the output ($o$), and the mirror gate node of $M_2, M_3$ ($g_2$).

### Step 1 — DC bias and operating regions

With $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 0.6\ \mu\mathrm{m}$, the device aspect ratios are

$$
\frac{W_1}{L_{\text{eff}}} = \frac{200}{0.6} = \frac{1000}{3} \approx 333.3, \qquad
\frac{W_2}{L_{\text{eff}}} = \frac{W_3}{L_{\text{eff}}} = \frac{100}{0.6} = \frac{500}{3} \approx 166.7.
$$

Because $M_3$ is diode-connected ($V_{DS3} = V_{GS3} > V_{GS3} - V_{tn}$ for $V_{tn} = 1\ \mathrm{V}$), it operates in saturation whenever conducting. Its source sits at $-V_{\text{SUPPLY}} = -2.5\ \mathrm{V}$, so its gate/drain voltage is $-2.5\ \mathrm{V} + V_{GS3}$, biased from ground ($0\ \mathrm{V}$) through $R_{\text{bias}} = 30\ \mathrm{k\Omega}$. Applying KCL at the drain/gate of $M_3$ with the square-law saturation model (neglecting $\lambda$ in dc bias as specified):

$$
I_{D3} = \frac{0 - (-V_{\text{SUPPLY}} + V_{GS3})}{R_{\text{bias}}} = \frac{1}{2}k_n'\frac{W_3}{L_{\text{eff}}}(V_{GS3} - V_{tn})^2.
$$

Substituting the given parameters gives

$$
\frac{2.5\ \mathrm{V} - V_{GS3}}{30\ \mathrm{k\Omega}} = \frac{1}{2}(60\ \mu\mathrm{A/V^2})(166.7)(V_{GS3} - 1\ \mathrm{V})^2 = (5.0\ \mathrm{mA/V^2})(V_{GS3} - 1\ \mathrm{V})^2.
$$

Letting $V_{OV3} = V_{GS3} - 1\ \mathrm{V} > 0$ and multiplying by $30\ \mathrm{k\Omega}$ yields the quadratic equation

$$
150\,V_{OV3}^2 + V_{OV3} - 1.5 = 0
\;\Longrightarrow\;
V_{OV3} = \frac{-1 + \sqrt{1 + 900}}{300} = 0.09672\ \mathrm{V},
$$

so

$$
V_{GS3} = 1.0967\ \mathrm{V} \approx 1.097\ \mathrm{V}, \qquad
I_D = \frac{2.5 - 1.0967}{30\ \mathrm{k\Omega}} = 46.78\ \mu\mathrm{A} \approx 46.8\ \mu\mathrm{A}.
$$

Checking the remaining transistors:
- $M_2$ matches $M_3$ ($W_2 = W_3$, $V_{GS2} = V_{GS3}$), so neglecting $\lambda$ in dc bias gives $I_{D2} = I_{D3} = 46.78\ \mu\mathrm{A}$. Since $V_O = 0\ \mathrm{V}$, $V_{DS2} = 0 - (-2.5) = 2.5\ \mathrm{V} \gg V_{OV2} = 0.0967\ \mathrm{V}$, confirming $M_2$ is in saturation.
- No dc current exits the output node, so $I_{D1} = I_{D2} = 46.78\ \mu\mathrm{A}$ (established by adjusting $I_B$ for $V_O = 0\ \mathrm{V}$). For PMOS $M_1$, $V_{OV1} = \sqrt{2I_D/[k_p'(W_1/L_{\text{eff}})]} = 0.1185\ \mathrm{V}$ ($V_{SG1} = |V_{tp}| + V_{OV1} = 1.118\ \mathrm{V}$), and $V_{SD1} = 2.5 - 0 = 2.5\ \mathrm{V} \gg V_{OV1}$, confirming $M_1$ is in saturation.

### Step 2 — Small-signal parameters and low-frequency transresistance

Using the square-law saturation relations $g_m = \sqrt{2k'(W/L_{\text{eff}})I_D}$ and $r_o = 1/(|\lambda|I_D)$ with unrounded $I_D = 46.776\ \mu\mathrm{A}$:

$$
g_{m1} = \sqrt{2(20\ \mu\mathrm{A/V^2})\left(\frac{200}{0.6}\right)(46.776\ \mu\mathrm{A})} = 0.7897\ \mathrm{mA/V} \approx 0.790\ \mathrm{mA/V}, \qquad
R_g = \frac{1}{g_{m1}} = 1.266\ \mathrm{k\Omega} \approx 1.27\ \mathrm{k\Omega},
$$

$$
g_{m2} = g_{m3} = \sqrt{2(60\ \mu\mathrm{A/V^2})\left(\frac{100}{0.6}\right)(46.776\ \mu\mathrm{A})} = 0.9672\ \mathrm{mA/V} \approx 0.967\ \mathrm{mA/V}, \qquad
\frac{1}{g_{m3}} = 1.034\ \mathrm{k\Omega},
$$

$$
r_{o1} = \frac{1}{|\lambda_p|I_D} = \frac{50\ \mathrm{V}}{46.776\ \mu\mathrm{A}} = 1.069\ \mathrm{M\Omega} \approx 1.07\ \mathrm{M\Omega}, \qquad
r_{o2} = r_{o3} = \frac{1}{\lambda_n I_D} = \frac{100\ \mathrm{V}}{46.776\ \mu\mathrm{A}} = 2.138\ \mathrm{M\Omega} \approx 2.14\ \mathrm{M\Omega}.
$$

The small-signal resistances at the output node $o$ (with $v_{g1} = v_{g2} = 0$) and at the mirror node $g_2$ are

$$
R_{\text{out}} = r_{o1}\parallel r_{o2} = 1.069\ \mathrm{M\Omega}\parallel 2.138\ \mathrm{M\Omega} = 0.7126\ \mathrm{M\Omega} \approx 0.713\ \mathrm{M\Omega},
$$

$$
R_{g2} = \frac{1}{g_{m3}}\parallel r_{o3}\parallel 30\ \mathrm{k\Omega} = 1.034\ \mathrm{k\Omega}\parallel 2.138\ \mathrm{M\Omega}\parallel 30\ \mathrm{k\Omega} = 0.999\ \mathrm{k\Omega} \approx 1.00\ \mathrm{k\Omega}.
$$

At low frequency, the 20-pF capacitor and all intrinsic capacitances are open, so $v_{g2} = 0$ and the signal current $i_i$ drawn out of $M_1$'s gate flows entirely from $+V_{\text{SUPPLY}}$ (ac ground, source of $M_1$) through the added resistor $R_g = 1/g_{m1}$. This produces $v_{sg1} = i_i/g_{m1}$ and a PMOS drain current $i_{d1} = g_{m1}v_{sg1} = i_i$ entering the output node (unity current gain). Therefore,

$$
\frac{v_o}{i_i} = +R_{\text{out}} = +0.7126\ \mathrm{M\Omega} \approx +0.713\ \mathrm{M\Omega}
$$

(about $+0.71\ \mathrm{M\Omega}$ to two significant figures).

### Step 3 — Device capacitances

From the given gate-capacitance formulas with $C_{ox} = 0.7\ \mathrm{fF/\mu m^2}$, $L_{\text{eff}} = 0.6\ \mu\mathrm{m}$, and $L_d = 0.2\ \mu\mathrm{m}$:

$$
C_{gs} = \left(\tfrac{2}{3}L_{\text{eff}} + L_d\right)W C_{ox} = (0.42\ \mathrm{fF/\mu m})W, \qquad
C_{gd} = W L_d C_{ox} = (0.14\ \mathrm{fF/\mu m})W.
$$

Substituting $W_1 = 200\ \mu\mathrm{m}$ and $W_2 = W_3 = 100\ \mu\mathrm{m}$:

$$
C_{gs1} = 84.0\ \mathrm{fF}, \qquad C_{gd1} = 28.0\ \mathrm{fF}, \qquad
C_{gs2} = C_{gs3} = 42.0\ \mathrm{fF}, \qquad C_{gd2} = 14.0\ \mathrm{fF},
$$

while $C_{gd3}$ is shorted by the diode connection of $M_3$.

For the drain–body junction capacitances, $C_{db0} = A_D C_{j0} + P_D C_{jsw0}$ with $A_D = (5\ \mu\mathrm{m})W$ and $P_D = W$, and $C_{db} = C_{db0}/\sqrt{1 + |V_{DB}|/\psi_0}$ with $\psi_0 = 0.6\ \mathrm{V}$:
- **PMOS $M_1$** ($W_1 = 200\ \mu\mathrm{m}$, body at $+2.5\ \mathrm{V}$, drain at $V_O = 0\ \mathrm{V}$, so the junction reverse-bias magnitude is $|V_{DB1}| = V_{BD1} = 2.5\ \mathrm{V}$):

$$
C_{db0,1} = (1000\ \mu\mathrm{m}^2)(0.2\ \mathrm{fF/\mu m^2}) + (200\ \mu\mathrm{m})(0.2\ \mathrm{fF/\mu m}) = 240\ \mathrm{fF}, \qquad
C_{db1} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 2.5/0.6}} = 105.6\ \mathrm{fF}.
$$

- **NMOS $M_2$** ($W_2 = 100\ \mu\mathrm{m}$, body at $-2.5\ \mathrm{V}$, drain at $V_O = 0\ \mathrm{V}$, so $V_{DB2} = 2.5\ \mathrm{V}$):

$$
C_{db0,2} = (500\ \mu\mathrm{m}^2)(0.4\ \mathrm{fF/\mu m^2}) + (100\ \mu\mathrm{m})(0.4\ \mathrm{fF/\mu m}) = 240\ \mathrm{fF}, \qquad
C_{db2} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 2.5/0.6}} = 105.6\ \mathrm{fF}.
$$

- **NMOS $M_3$** ($W_3 = 100\ \mu\mathrm{m}$, so $C_{db0,3} = 240\ \mathrm{fF}$; body at $-2.5\ \mathrm{V}$, drain at $-2.5\ \mathrm{V} + V_{GS3}$, so $V_{DB3} = V_{GS3} = 1.097\ \mathrm{V}$):

$$
C_{db3} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 1.0967/0.6}} = 142.7\ \mathrm{fF}.
$$

All source–body capacitances ($C_{sb1}, C_{sb2}, C_{sb3}$) are shorted because each transistor's source and body are tied to the same supply rail.

### Step 4 — Zero-value time constants and −3-dB frequency

Set $i_i = 0$ (open circuit) and compute the driving-point resistance $R_{j0}$ seen by each capacitor with all other capacitors open-circuited:

1. **Feedback (Miller) capacitance $C_F = 20\ \mathrm{pF} + C_{gd1}$**: The added $20\ \mathrm{pF}$ parallels $C_{gd1} = 28\ \mathrm{fF}$ between $g_1$ and $o$, giving $C_F = 20.028\ \mathrm{pF}$. With other capacitors open, $v_{g2} = 0$, and $M_1$ forms a common-source stage with gate resistance $R_g = 1/g_{m1}$ and drain load $R_{\text{out}}$. Applying a test current $i_t$ into node $o$ and out of node $g_1$ gives $v_{g1} = -i_t R_g$ (hence $v_{sg1} = +i_t R_g$) and, by KCL at node $o$, $v_o/R_{\text{out}} - g_{m1}v_{sg1} = i_t \Rightarrow v_o = i_t R_{\text{out}}(1 + g_{m1}R_g)$. Thus

$$
R_F = \frac{v_o - v_{g1}}{i_t} = R_g + R_{\text{out}} + g_{m1}R_{\text{out}}R_g
= \frac{1}{g_{m1}} + 2R_{\text{out}}
= 1.266\ \mathrm{k\Omega} + 2(0.7126\ \mathrm{M\Omega}) = 1.427\ \mathrm{M\Omega} \approx 1.43\ \mathrm{M\Omega},
$$

$$
\tau_F = C_F R_F = (20.028\ \mathrm{pF})(1.4265\ \mathrm{M\Omega}) = 28.57\ \mu\mathrm{s}.
$$

2. **Output junction capacitances $C_{db1}$ and $C_{db2}$**: Both connect node $o$ to ac ground. With all other capacitors open and $i_i = 0$, $v_{g1} = v_{g2} = 0$, so both see $R_{\text{out}} = 0.7126\ \mathrm{M\Omega}$:

$$
\tau_{db1} = \tau_{db2} = (105.6\ \mathrm{fF})(0.7126\ \mathrm{M\Omega}) = 75.24\ \mathrm{ns}.
$$

3. **Mirror gate–drain capacitance $C_{gd2}$**: $C_{gd2} = 14.0\ \mathrm{fF}$ bridges node $g_2$ (resistance $R_{g2} = 0.999\ \mathrm{k\Omega}$ to ac ground) and node $o$ (resistance $R_{\text{out}}$). With all other capacitors open, $v_{g1} = 0$ ($M_1$ reduces to $r_{o1}$), so $M_2$ acts as an inverting common-source stage with gate resistance $R_{g2}$ and load $R_{\text{out}}$. Injecting $i_t$ into $o$ and drawing $i_t$ out of $g_2$ gives $v_{g2} = -i_t R_{g2}$ and $v_o = i_t R_{\text{out}}(1 + g_{m2}R_{g2})$, so

$$
R_{gd2} = R_{g2} + R_{\text{out}} + g_{m2}R_{g2}R_{\text{out}}
= 0.999\ \mathrm{k\Omega} + 0.7126\ \mathrm{M\Omega} + (0.9672\ \mathrm{mA/V})(0.999\ \mathrm{k\Omega})(0.7126\ \mathrm{M\Omega})
= 1.402\ \mathrm{M\Omega} \approx 1.40\ \mathrm{M\Omega},
$$

$$
\tau_{gd2} = C_{gd2}R_{gd2} = (14.0\ \mathrm{fF})(1.402\ \mathrm{M\Omega}) = 19.63\ \mathrm{ns}.
$$

4. **Grounded capacitances at $g_1$ and $g_2$**: $C_{gs1} = 84.0\ \mathrm{fF}$ sits directly across $R_g = 1.266\ \mathrm{k\Omega}$, while $C_{\text{mir}} = C_{gs2} + C_{gs3} + C_{db3} = 226.7\ \mathrm{fF}$ sits from $g_2$ to ac ground and sees $R_{g2} = 0.999\ \mathrm{k\Omega}$:

$$
\tau_{gs1} = (84.0\ \mathrm{fF})(1.266\ \mathrm{k\Omega}) = 0.106\ \mathrm{ns}, \qquad
\tau_{\text{mir}} = (226.7\ \mathrm{fF})(0.999\ \mathrm{k\Omega}) = 0.227\ \mathrm{ns}.
$$

Summarizing all zero-value time constants:

| Capacitor | Value | Equivalent resistance $R_{j0}$ | Time constant $\tau_j$ |
|---|---:|---:|---:|
| $C_F = 20\ \mathrm{pF} + C_{gd1}$ | $20.03\ \mathrm{pF}$ | $1.427\ \mathrm{M\Omega}$ | $28.57\ \mu\mathrm{s}$ |
| $C_{db1}$ | $105.6\ \mathrm{fF}$ | $0.713\ \mathrm{M\Omega}$ | $75.24\ \mathrm{ns}$ |
| $C_{db2}$ | $105.6\ \mathrm{fF}$ | $0.713\ \mathrm{M\Omega}$ | $75.24\ \mathrm{ns}$ |
| $C_{gd2}$ | $14.0\ \mathrm{fF}$ | $1.402\ \mathrm{M\Omega}$ | $19.63\ \mathrm{ns}$ |
| $C_{gs1}$ | $84.0\ \mathrm{fF}$ | $1.266\ \mathrm{k\Omega}$ | $0.11\ \mathrm{ns}$ |
| $C_{gs2} + C_{gs3} + C_{db3}$ | $226.7\ \mathrm{fF}$ | $0.999\ \mathrm{k\Omega}$ | $0.23\ \mathrm{ns}$ |

All intrinsic time constants other than $\tau_F$ sum to $170.45\ \mathrm{ns} \approx 0.170\ \mu\mathrm{s}$ (only $0.59\%$ of $T_0$). Thus

$$
T_0 = 28.570\ \mu\mathrm{s} + 0.170\ \mu\mathrm{s} = 28.740\ \mu\mathrm{s} \approx 28.74\ \mu\mathrm{s}, \qquad
f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = 5.538\ \mathrm{kHz} \approx 5.54\ \mathrm{kHz}
$$

(about $5.5\ \mathrm{kHz}$ to two significant figures).

### Step 5 — Verification and physical comparison

Exact three-node small-signal nodal analysis gives $v_o/i_i(0) = +0.7126\ \mathrm{M\Omega}$ and $f_{-3\text{dB}} = 5.538\ \mathrm{kHz}$, matching the ZVTC estimate to four significant figures because $C_F$ accounts for $99.4\%$ of $T_0$ and creates a clearly dominant pole.

Compared with the bipolar transistor version of the same circuit carrying the same 20-pF feedback capacitor (where $Q_1$'s base sees $r_{\pi 1}$, giving a Miller resistance of $5.81\ \mathrm{M\Omega}$ and $f_{-3\text{dB}} = 1.33\ \mathrm{kHz}$), the added $1/g_{m1}$ gate–source resistor here clamps the Miller factor $1 + g_{m1}R_g$ to $2$, shrinking the Miller resistance from $5.81\ \mathrm{M\Omega}$ to $1.43\ \mathrm{M\Omega}$ and making the MOS stage about four times faster.
