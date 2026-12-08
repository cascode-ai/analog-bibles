# Detailed solution - R148

Label the seven terminals of the structure, then enumerate examples that can be biased and transfer a small signal, for each way of orienting the two devices. The total depends on how variants are counted, so the counting convention is stated.

### Step 1 — Terminals and ground rules

Call the top terminal $T$ (source of the PMOS $M_2$), the middle node $X$ (the joined drains of $M_2$ and of the NMOS $M_1$) and the bottom terminal $Y$ (source of $M_1$); the gates are $G_1$, $G_2$ and the bulks $B_1$, $B_2$. The bulks can be tied to the supplies, to their own sources (no body effect) or driven by a signal. $V_b$ is a fixed bias voltage (an ac ground). Resistors, capacitors and voltage or current sources may be added; a third transistor may not.

- The source is the lower-potential diffusion terminal for the NMOS and the higher-potential one for the PMOS. Each transistor needs a DC current path from a supply to ground.
- Apply the input to the gate (via $g_m$), source (common gate) or bulk (via $g_{mb}$). Take the output at a drain or source.
- A saturated device with fixed source and gate presents $r_O$ at its drain. With its gate, drain, and bulk at AC ground, it presents $1/(g_m+g_{mb})\parallel r_O$ at its source. A diode-connected load with fixed source presents about $1/g_m$. A triode load requires $0<|V_{DS}|<V_{ov}=|V_{GS}|-|V_{TH}|$. With fixed gate and source and negligible channel-length modulation, its incremental drain resistance is $r_{\mathrm{tri}}=1/[\beta(V_{ov}-|V_{DS}|)]$, where $\beta=\mu C_{ox}W/L$.

### Step 2 — The four orientations

| Case | $M_2$ (PMOS) | $M_1$ (NMOS) | Current flow | Character |
|---|---|---|---|---|
| A (as drawn) | S = $T$, D = $X$ | D = $X$, S = $Y$ | $T\to X\to Y$ | inverter-type stack, drains joined, $T$ at $V_{DD}$ |
| A′ (both swapped) | S = $X$, D = $T$ | S = $X$, D = $Y$ | $Y\to X\to T$ | stack with sources joined: $Y$ at $V_{DD}$, $T$ at ground |
| B ($M_1$ swapped) | S = $T$, D = $X$ | S = $X$, D = $Y$ | $T\to X$ and $Y\to X$ | both currents enter $X$ |
| C ($M_2$ swapped) | S = $X$, D = $T$ | D = $X$, S = $Y$ | $X\to T$ and $X\to Y$ | both currents leave $X$ |

- In A and A′, one DC current flows through both devices, so each device can serve as the load, bias source or degeneration of the other. Unlike two NMOS devices, A′ is *not* a relabelling of A: it puts the NMOS on top and the PMOS below, both with their sources at $X$.
- In B a bias current sink or pull-down resistor sinks the sum of the two currents entering $X$. In C a bias current source or pull-up resistor supplies both currents leaving $X$ through the transistors. An ideal voltage source can balance the DC currents and also clamps $X$ at AC ground. A folded stage needs sufficient bias impedance at $X$ for signal current to reach the common-gate branch.

### Step 3 — Case A: common-source stages

$T$ at $V_{DD}$, $Y$ at ground, output at $X$.

#### (1) NMOS CS with a PMOS load.

Input $G_1$; $M_1$ is the amplifying device, and $M_2$ is the load, in one of three versions:

- *current source* ($G_2$ at $V_b$; its source $T$ is fixed, so it presents $r_{O2}$): $A_v = -g_{m1}(r_{O1}\parallel r_{O2})$;
- *diode-connected* ($G_2$ tied to $X$; bulk at $V_{DD}$ = source, so no body effect): $A_v = -g_{m1}\left(\dfrac{1}{g_{m2}}\parallel r_{O1}\parallel r_{O2}\right) \approx -\dfrac{g_{m1}}{g_{m2}} = -\sqrt{\dfrac{\mu_n(W/L)_1}{\mu_p(W/L)_2}}$ (equal currents);
- To use $M_2$ as a triode resistor, fix $G_2$ so that $0<V_{SD2}<V_{SG2}-|V_{TH2}|$. Ground is one bias choice if this inequality holds. Then $A_v\approx-g_{m1}(r_{\mathrm{tri},2}\parallel r_{O1})$.

Each follows from KCL at $X$; for the current-source load,

$$
\begin{aligned}
g_{m1}v_{in} + v_{out}\left(\frac{1}{r_{O1}} + \frac{1}{r_{O2}}\right) &= 0\\
A_v = \frac{v_{out}}{v_{in}} &= -g_{m1}(r_{O1}\parallel r_{O2}).
\end{aligned}
$$

#### (2) PMOS CS with an NMOS load.

Input $G_2$, output $X$. $M_1$ can be a current source, diode-connected load, or triode load. Triode operation requires $0<V_{DS1}<V_{GS1}-V_{TH1}$. Biasing $G_1$ at $V_{DD}$ works if that condition is met.

$$A_v = -g_{m2}(r_{O1}\parallel r_{O2}), \qquad A_v \approx -\frac{g_{m2}}{g_{m1}}, \qquad A_v = -g_{m2}(r_{\mathrm{tri},1}\parallel r_{O2}).$$

#### (3) Complementary CS (CMOS inverter used as an amplifier).

Both gates are driven by the input, biased near the trip point (for example by a large resistor from $X$ back to the gates, with capacitive coupling of the signal). A rise $v_{in}$ makes $M_1$ sink $g_{m1}v_{in}$ more, while $M_2$ ($v_{sg2} = -v_{in}$) supplies $g_{m2}v_{in}$ less. KCL at $X$:

$$
\begin{aligned}
g_{m1}v_{in} + g_{m2}v_{in} + v_{out}\left(\frac{1}{r_{O1}} + \frac{1}{r_{O2}}\right) &= 0\\
A_v &= -(g_{m1} + g_{m2})(r_{O1}\parallel r_{O2}).
\end{aligned}
$$

For the same bias current this gives more gain than (1), because both devices amplify.

### Step 4 — Case A: common-gate stages

#### (4) NMOS common gate.

Apply the input at $Y$ (the source of $M_1$) and take the output at $X$. The input source must also provide a DC path for the bias current of $M_1$. The gate is at fixed $V_b$ and the bulk is at AC ground. With zero input source resistance $R_S$, $v_s=v_{in}$. For a current-source load $M_2$, KCL with currents leaving $X$ gives

$$
-(g_{m1}+g_{mb1})v_{in}+\frac{v_{out}-v_{in}}{r_{O1}}+\frac{v_{out}}{r_{O2}}=0,
\qquad
A_v=\left(g_{m1}+g_{mb1}+\frac{1}{r_{O1}}\right)(r_{O1}\parallel r_{O2}).
$$

If $(g_{m1}+g_{mb1})r_{O1}\gg1$, the numerator reduces to $g_{m1}+g_{mb1}$. The two output resistances remain in parallel, with the effect of $r_{O1}$ set by its size relative to $r_{O2}$. With a diode-connected load and $g_{m2}\gg1/r_{O1}+1/r_{O2}$, $A_v\approx(g_{m1}+g_{mb1})/g_{m2}$. Both gains are noninverting.

#### (5) PMOS common gate.

Apply the input at $T$ (the source of $M_2$, whose bias current the input source must supply) and take the output at $X$. The gate is at fixed $V_b$ and the bulk is at AC ground. For ideal voltage drive, symmetry with (4) gives $A_v=(g_{m2}+g_{mb2}+1/r_{O2})(r_{O1}\parallel r_{O2})$ with a current-source load $M_1$. The corresponding high intrinsic gain approximation drops $1/r_{O2}$ from the numerator. A diode-connected load gives $A_v\approx(g_{m2}+g_{mb2})/g_{m1}$ under the analogous approximations.

### Step 5 — Case A′: followers and degenerated stages (sources joined at $X$)

$Y$ is the NMOS drain on the supply side and $T$ is the PMOS drain on the ground side. Both sources meet at $X$. Conventional current follows $Y\to X\to T$, with $|I_{D1}|=|I_{D2}|$ at the DC operating point. In (6)–(8) the outer drains connect directly to the rails. In (9) or (10) insert a load resistor in the output drain path.

#### (6) NMOS source follower with a PMOS follower-type load.

Input $G_1$, output $X$, $G_2$ at $V_b$. $M_2$'s $V_{SG}$ follows the output, so it presents $1/(g_{m2} + g_{mb2})$ at $X$, not a constant current. KCL at $X$, with $r_O$ neglected:

$$
\begin{aligned}
g_{m1}(v_{in} - v_{out}) - g_{mb1}v_{out} &= (g_{m2} + g_{mb2})v_{out}\\
A_v &= \frac{g_{m1}}{g_{m1} + g_{mb1} + g_{m2} + g_{mb2}} \approx \frac{g_{m1}}{g_{m1} + g_{m2}}\ \text{(bulks tied to sources)}.
\end{aligned}
$$

#### (7) PMOS source follower with an NMOS follower-type load.

Input $G_2$, output $X$, $G_1$ at $V_b$: $A_v = g_{m2}/(g_{m2} + g_{mb2} + g_{m1} + g_{mb1})$.

#### (8) Complementary (push-pull) follower.

Let $V_{in}(t)$ be the total input voltage and $V_{B1}$ and $V_{B2}$ the DC level shifts. The total gate voltages are $V_{G1}(t)=V_{in}(t)+V_{B1}$ and $V_{G2}(t)=V_{in}(t)-V_{B2}$. The shifts set the class-AB quiescent current, and both gate signal voltages equal $v_{in}$. With the output unloaded and the effect of $r_O$ neglected, KCL at $X$ gives

$$A_v = \frac{g_{m1} + g_{m2}}{g_{m1} + g_{m2} + g_{mb1} + g_{mb2}} \approx 1\ \text{(bulks tied to } X\text{)}.$$

The output can both source current (through $M_1$) and sink it (through $M_2$).

#### (9) NMOS CS degenerated by the PMOS.

Input $G_1$; output $Y$ with a load $R_D$ to $V_{DD}$; $G_2$ at $V_b$, $T$ at ground. $M_2$ is a degeneration resistance $R_S = 1/(g_{m2} + g_{mb2})$ at $X$. With $v_X$ the voltage at $X$ and $M_1$'s bulk grounded, the drain current of $M_1$ is

$$
\begin{aligned}
i &= g_{m1}(v_{in} - v_X) - g_{mb1}v_X, \qquad v_X = iR_S\\
i\left[1 + (g_{m1} + g_{mb1})R_S\right] &= g_{m1}v_{in}\\
A_v = -\frac{iR_D}{v_{in}} &= -\frac{g_{m1}R_D}{1 + (g_{m1} + g_{mb1})/(g_{m2} + g_{mb2})},
\end{aligned}
$$

which is $-g_mR_D/2$ for equal $g_m$ and no body effect.

#### (10) PMOS CS degenerated by the NMOS.

Input $G_2$; output $T$ with $R_D$ to ground; $G_1$ at $V_b$, $Y$ at $V_{DD}$. By symmetry, $A_v = -g_{m2}R_D/[1 + (g_{m2} + g_{mb2})/(g_{m1} + g_{mb1})]$.

### Step 6 — Cases B and C: folded cascodes

#### (11) Folded cascode with NMOS input (case C).

Turn $M_2$ around so that its source is $X$ and its drain $T$. $M_1$ is a CS device (input $G_1$, $Y$ grounded); $M_2$ is a common-gate cascode ($G_2$ at $V_b$). A bias current source $I_B > I_{D1}$ feeds $X$ from $V_{DD}$, and the output $T$ has a load $R_D$ to ground.

<!-- diagram: diagram-01.cir -->

Assume both devices are saturated, the bias source is ideal and channel-length modulation is negligible. Writing $I_{D1}$ and $I_{D2}$ as current magnitudes, KCL at $X$ gives $I_{D2}=I_B-I_{D1}$. A positive $v_{in}$ increases the NMOS current by $g_{m1}v_{in}$, so the PMOS delivers that much less current to the grounded load.

$$v_{out} = R_D\,\Delta I_{D2} = -g_{m1}R_Dv_{in}, \qquad A_v \approx -g_{m1}R_D .$$

#### (12) Folded cascode with PMOS input (case B).

For the mirror circuit, swap $M_1$ so that its source is at $X$ and its drain $Y$ is the output, with $R_D$ to $V_{DD}$. The PMOS $M_2$ is the CS input device ($G_2$ driven, $T$ at $V_{DD}$) and $M_1$ is the common-gate device ($G_1$ at $V_b$). The ideal bias sink at $X$ draws the sum of the device currents. With both devices saturated and channel-length modulation neglected, a positive $v_{in}$ reduces the PMOS current by $g_{m2}v_{in}$. The NMOS then draws that much more current through $R_D$, giving $A_v\approx -g_{m2}R_D$.

### Step 7 — Bulk-driven versions, invalid arrangements, and the count

#### (13) Bulk-driven family

For the bulk-driven version of (1), drive $B_1$ with $G_1$ and the source held at fixed bias, and retain the output at $X$. A PMOS current-source load gives $A_v=-g_{mb1}(r_{O1}\parallel r_{O2})$. Keep the body junctions reverse-biased. For a source-driven or two-gate input, reanalyse the circuit after changing the input port.

This count excludes isolated gate or bulk outputs and drain-to-source transfer driven solely by finite output conductance. The latter can be nonzero. For example, with the gate and bulk fixed, the drain driven by an ideal voltage source, and a resistance $R$ from the source to AC ground,

$$\frac{v_s}{v_d}=\frac{1/r_O}{g_m+g_{mb}+1/r_O+1/R}.$$

#### Counting convention

The examples cover the basic single-stage families of Chapter 3, including the standard folded cascode. Cascades such as common-drain–common-gate and common-gate–common-gate can be counted separately under a broader convention. Distinguish topologies by their input and output ports and device roles. Group the current-source, diode-connected and triode loads of a given common-source stage, and count bulk drive as one family. This gives

- 5 stages in case A: (1)–(5);
- 5 stages in case A′: (6)–(10);
- 2 folded cascodes: (11), (12);
- 1 bulk-driven family: (13).

This convention gives 13 examples. Counting the three load options separately in (1) and (2) gives 17 examples.

### Result

The stated convention gives 13 examples.

| # | Topology | Input | Output | $M_1$ (NMOS) | $M_2$ (PMOS) |
|---|---|---|---|---|---|
| 1 | NMOS CS | $G_1$ | $X$ | CS device | current-source / diode / triode load |
| 2 | PMOS CS | $G_2$ | $X$ | current-source / diode / triode load | CS device |
| 3 | CMOS inverter amplifier | $G_1 = G_2$ | $X$ | CS device | CS device |
| 4 | NMOS common gate | $Y$ | $X$ | CG device | load |
| 5 | PMOS common gate | $T$ | $X$ | load | CG device |
| 6 | NMOS follower (both swapped) | $G_1$ | $X$ | follower | follower-type load $\approx 1/(g_{m2} + g_{mb2})$ |
| 7 | PMOS follower (both swapped) | $G_2$ | $X$ | follower-type load | follower |
| 8 | Push-pull follower (both swapped) | $G_1$, $G_2$ via level shifts | $X$ | follower | follower |
| 9 | NMOS CS, PMOS degeneration (both swapped) | $G_1$ | $Y$ ($R_D$ to $V_{DD}$) | CS device | degeneration |
| 10 | PMOS CS, NMOS degeneration (both swapped) | $G_2$ | $T$ ($R_D$ to ground) | degeneration | CS device |
| 11 | Folded cascode ($M_2$ swapped, $I_B$ into $X$) | $G_1$ | $T$ | CS input device | CG cascode |
| 12 | Folded cascode ($M_1$ swapped, $I_B$ out of $X$) | $G_2$ | $Y$ | CG cascode | CS input device |
| 13 | Bulk-driven family, e.g. (1) | $B_1$ | $X$ | bulk-driven CS device | current-source load |

The CS gain is $-g_{m1}(r_{O1}\parallel r_{O2})$ with a current-source load and about $-g_{m1}/g_{m2}$ with a diode load. The inverter gain is $-(g_{m1}+g_{m2})(r_{O1}\parallel r_{O2})$. A common-gate stage with ideal voltage drive and a current-source load gives about $(g_m+g_{mb})(r_{O1}\parallel r_{O2})$ in the high intrinsic gain limit. With both bulks tied to their sources and $r_O$ neglected, the follower in (6) has about $g_{m1}/(g_{m1}+g_{m2})$ gain. With ideal current bias, both devices saturated and channel-length modulation neglected, the folded-cascode gain is about $-g_mR_D$, where $g_m$ is the input device transconductance.
