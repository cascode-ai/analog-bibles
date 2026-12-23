# Detailed solution - G428

During slewing the input pair is fully switched and each output is charged or discharged by a fixed current, set by KCL at its folding node and output node. Divide that current by the effective capacitance seen at each output, then combine the two opposite slopes to obtain the differential-mode (DM) slew rate.

### Step 1 — Effective load capacitance on each output during slewing

While slewing the op amp is not in linear operation, so its inputs are not virtual grounds. After the input step is applied during the $\phi_1$ phase, the source voltages $V_{s1}$ and $V_{s2}$ remain constant ($dV_{s1}/dt = dV_{s2}/dt = 0$, acting as incremental grounds), and no dc gate current enters the MOSFET inputs. Applying KCL at the op-amp input node $V_{i1}$ (which connects to $C_1$, $C_{ia}$, and $C_2$) gives

$$
C_2\frac{d(V_{i1}-V_{o1})}{dt}+(C_1+C_{ia})\frac{dV_{i1}}{dt}=0
\;\Longrightarrow\;
\frac{dV_{i1}}{dt}=\frac{C_2}{C_2+C_1+C_{ia}}\frac{dV_{o1}}{dt}.
$$

Substituting this into KCL at output node $V_{o1}$, $I_{o1}=C_L\dfrac{dV_{o1}}{dt}+C_2\dfrac{d(V_{o1}-V_{i1})}{dt}$, shows that $C_2$ appears in series with $C_1+C_{ia}$ in parallel with $C_L$:

$$
C_{L\mathrm{eff}}=C_L+\frac{C_2(C_1+C_{ia})}{C_2+C_1+C_{ia}}=6\ \mathrm{pF}+\frac{(4)(4+2.58)}{4+4+2.58}\ \mathrm{pF}=6\ \mathrm{pF}+\frac{26.32}{10.58}\ \mathrm{pF}=8.488\ \mathrm{pF}\approx 8.49\ \mathrm{pF}.
$$

By symmetry, the same effective capacitance $C_{L\mathrm{eff}}$ loads $V_{o2}$.

### Step 2 — Quiescent currents

The tail ($M_5\parallel M_6$) carries $I_{D5}+I_{D6}=4.0$ mA, split equally as $2.0$ mA in each of $M_1$ and $M_2$. Each PMOS current source $M_{11}$, $M_{12}$ supplies $4.4$ mA to its folding node, so each PMOS cascode carries $4.4-2.0=2.4$ mA, matching the $2.4$ mA sunk by $M_3$/$M_{3A}$ and $M_4$/$M_{4A}$. No net current flows into either output.

### Step 3 — Currents during slewing

For a large positive DM input step, one input transistor takes the entire $4.0$-mA tail current and the other turns off. Taking $M_1$ on ($I_{D1}=4.0$ mA) and $M_2$ off ($I_{D2}=0$):

| Output | Input-device current | PMOS cascode current | NMOS cascode current | Net output current |
|---|---|---|---|---|
| $V_{o1}$ | $M_1$: $4.0$ mA | $M_{1A}$: $4.4-4.0=0.4$ mA | $M_{3A}$: $2.4$ mA | $2.0$ mA out (falls) |
| $V_{o2}$ | $M_2$: $0$ | $M_{2A}$: $4.4-0=4.4$ mA | $M_{4A}$: $2.4$ mA | $2.0$ mA in (rises) |

Two consistency checks verify the assumed operating regions:

1. Because $I_{D11}=4.4\ \mathrm{mA}>I_{D5}+I_{D6}=4.0\ \mathrm{mA}$, $M_{1A}$ still conducts $0.4$ mA ($>0$) and remains active rather than turning off.
2. The two output currents sum to zero ($I_{o1}+I_{o2}=-2.0+2.0=0$ mA), so the output common-mode voltage $V_{oc}=(V_{o1}+V_{o2})/2$ does not move during purely differential slewing; hence the common-mode control voltage $CMC$ and tail current $I_{D6}=2.0$ mA stay constant, consistent with all current sources remaining active.

By symmetry, an opposite DM step ($M_2$ on, $M_1$ off) gives $+2.0$ mA into $V_{o1}$ and $-2.0$ mA out of $V_{o2}$. In either direction, the slewing current per output is half the tail current:

$$
I_{\mathrm{slew}}=\frac{I_{D5}+I_{D6}}{2}=2.0\ \mathrm{mA}.
$$

### Step 4 — Differential-mode slew rate

Using the unrounded capacitance $C_{L\mathrm{eff}}=4490/529\ \mathrm{pF}\approx 8.488$ pF, each output moves at

$$
\left|\frac{dV_o}{dt}\right|=\frac{I_{\mathrm{slew}}}{C_{L\mathrm{eff}}}=\frac{2.0\ \mathrm{mA}}{8.488\ \mathrm{pF}}=0.2356\ \mathrm{V/ns}\approx 0.236\ \mathrm{V/ns},
$$

and because $V_{o1}$ and $V_{o2}$ slew in opposite directions ($V_{od}=V_{o1}-V_{o2}$), the DM output slew rate is

$$
\left|\frac{dV_{od}}{dt}\right|=\left|\frac{dV_{o1}}{dt}-\frac{dV_{o2}}{dt}\right|=2\left|\frac{dV_o}{dt}\right|=\frac{I_{\mathrm{slew}}}{C_{L\mathrm{eff}}/2}=\frac{I_{D5}+I_{D6}}{C_{L\mathrm{eff}}}=\frac{4.0\ \mathrm{mA}}{8.488\ \mathrm{pF}}\approx 0.471\ \mathrm{V/ns}\quad(471\ \mathrm{V/\mu s}).
$$
