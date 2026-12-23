# Detailed solution - R501

**Approach.** Follow the large-signal chain of events around the loop: a large negative input current pulls the input node down so $M_1$ turns off, $I_1$ then charges $M_1$'s drain toward $V_{DD}$, and the PMOS output device $M_2$ cuts off. KCL at output node $Y$ then leaves only the pull-down current source $I_2$ discharging the total output capacitance $C_L$, which fixes the slew rate.

### Step 1 — The circuit at rest

Call the input node (gate of $M_1$, drain of $M_3$) $A$, the drain of $M_1$ (gate of $M_2$) $B$, and the output node $Y$ ($V_{\mathrm{out}}$, as labeled in Fig. 1). At rest ($I_{\mathrm{in}} = 0$), the bias currents are $I_{D1} = I_1 = 1\ \mathrm{mA}$, $|I_{D2}| = I_2 = 1\ \mathrm{mA}$, and $I_{D3} = I_3 = 10\ \mu\mathrm{A}$, with $V_{\mathrm{out}} = V_{GS3}$.

The problem statement does not specify device model parameters, and the slew rate is independent of them. For orientation only, using the companion $0.5\text{-}\mu\mathrm{m}$ parameters ($\mu_n C_{ox} = 134\ \mu\mathrm{A/V^2}$, $V_{THn} = 0.7\ \mathrm{V}$; $\mu_p C_{ox} = 38.4\ \mu\mathrm{A/V^2}$, $V_{THp} = -0.8\ \mathrm{V}$; neglecting channel-length modulation) in the square-law saturation model $I_D = \tfrac{1}{2}\mu C_{ox}(W/L)V_{ov}^2$:

$$V_{ov1} = \sqrt{\frac{2I_1}{\mu_n C_{ox}(W/L)_1}} \approx 0.39\ \mathrm{V} \implies V_A = V_{GS1} \approx 1.09\ \mathrm{V},$$

$$|V_{ov2}| = \sqrt{\frac{2I_2}{\mu_p C_{ox}(W/L)_2}} \approx 0.72\ \mathrm{V} \implies V_B = V_{DD} - |V_{GS2}| \approx 1.48\ \mathrm{V},$$

$$V_{ov3} = \sqrt{\frac{2I_3}{\mu_n C_{ox}(W/L)_3}} = \sqrt{\frac{20\ \mu\mathrm{A}}{(134\ \mu\mathrm{A/V^2})(10)}} \approx 0.12\ \mathrm{V} \implies V_{\mathrm{out}} = V_{GS3} \approx 0.82\ \mathrm{V}.$$

All three transistors are comfortably in saturation ($V_{DS1} \approx 1.48\ \mathrm{V} > V_{ov1}$, $V_{SD2} \approx 2.18\ \mathrm{V} > |V_{ov2}|$, and $V_{DS3} \approx 1.09\ \mathrm{V} > V_{ov3}$).

At any instant, KCL at the output node $Y$ (with total node capacitance $C_L$, which includes the gate capacitance of $M_3$ and drain capacitance of $M_2$) is

$$C_L\frac{dV_{\mathrm{out}}}{dt} = I_{D2} - I_2,$$

where $I_{D2} \ge 0$ is the current that PMOS $M_2$ sources into node $Y$.

### Step 2 — $M_1$ turns off, $B$ rises, and $M_2$ cuts off

At input node $A$, KCL is $C_A\,dV_A/dt = I_3 + I_{\mathrm{in}} - I_{D3}$. Because $M_3$ is an NMOS transistor with its source at ground, the feedback can only *reduce* the current $I_{D3}$ that $M_3$ sinks from $A$ (at most down to $I_{D3} = 0$); it cannot source current into $A$ while $V_A \ge 0$. Thus, when a large negative input current ($I_{\mathrm{in}} < 0$ with $|I_{\mathrm{in}}| > I_3 = 10\ \mu\mathrm{A}$) is applied, net current leaves node $A$, pulling $V_A$ below $V_{TH1}$ so that **$M_1$ turns off** ($I_{D1} = 0$).

With $M_1$ off, nothing sinks $I_1$ at node $B$, so $I_1$ charges $B$ up toward $V_{DD}$. (Fig. 1 contains no compensation capacitor across $M_1$. Even if a compensation capacitor $C_C$ were connected between $A$ and $B$ as in the companion exercises, it is not connected to output node $Y$: while $V_A$ falls rapidly, $C_C$ initially couples the negative step onto $B$ before $I_1$ charges $B$ back up once $V_A$ stops falling, and once $M_2$ cuts off with $V_{\mathrm{out}}$ still above ground, $C_C$ does not enter the output KCL or set the output slew rate.)

Because PMOS $M_2$ has its source tied to $V_{DD}$, its source–gate voltage $V_{SG2} = V_{DD} - V_B$ shrinks as $V_B$ rises. Once $V_{SG2}$ drops below $|V_{THp}|$ (i.e., $V_B > V_{DD} - |V_{THp}|$), **$M_2$ cuts off** and $I_{D2} = 0$.

### Step 3 — Output slew rate

Substituting $I_{D2} = 0$ into KCL at node $Y$ gives

$$C_L\frac{dV_{\mathrm{out}}}{dt} = 0 - I_2 \quad\Longrightarrow\quad \frac{dV_{\mathrm{out}}}{dt} = -\frac{I_2}{C_L} = -\frac{1\ \mathrm{mA}}{C_L}.$$

The output ramps **down** linearly; the falling slew rate has magnitude $SR = I_2/C_L = (1\ \mathrm{mA})/C_L$ (signed slope $-I_2/C_L$). For example, with $C_L = 0.5\ \mathrm{pF}$:

$$SR = \frac{1\ \mathrm{mA}}{0.5\ \mathrm{pF}} = 2\times 10^9\ \mathrm{V/s} = 2\ \mathrm{V/ns} \qquad \left(\frac{dV_{\mathrm{out}}}{dt} = -2\ \mathrm{V/ns}\right).$$

Note the slewing asymmetry: for upward transitions, the active PMOS $M_2$ can source much more than $1\ \mathrm{mA}$ (up to $\sim 9\ \mathrm{mA}$ at $V_B = 0$ with the typical parameters above), whereas downward slewing is capped by the fixed pull-down current source $I_2 = 1\ \mathrm{mA}$.

### Step 4 — Feedback state and downward swing limit

The feedback loop is already broken while $M_1$ and $M_2$ are cut off. In addition, $M_3$ (whose gate is node $Y$) starts at $V_{GS3} \approx 0.82\ \mathrm{V}$ and turns off once $V_{\mathrm{out}}$ falls below $V_{THn} \approx 0.7\ \mathrm{V}$ (assuming $V_A \ge 0$). In a practical realization where $I_2$ is a real transistor current source rather than an ideal source that can pull $V_{\mathrm{out}}$ below ground, $I_2$ leaves saturation as $V_{\mathrm{out}}$ approaches ground, limiting the downward excursion to only about $0.8\ \mathrm{V}$. Once the negative input current subsides, $I_3$ charges $A$ back above $V_{TH1}$, $M_1$ turns back on, $B$ drops, $M_2$ conducts again, and the loop regains control.

### Result

$$\frac{dV_{\mathrm{out}}}{dt} = -\frac{I_2}{C_L} = -\frac{1\ \mathrm{mA}}{C_L}$$

(slew rate magnitude $I_2/C_L = (1\ \mathrm{mA})/C_L$ falling; e.g., $-2\ \mathrm{V/ns}$ for $C_L = 0.5\ \mathrm{pF}$). The event chain is: $M_1$ off → its drain $B$ rises toward $V_{DD}$ → PMOS $M_2$ cuts off → $I_2$ alone discharges $C_L$.

**Common mistake.** Using $I_1/C_L$, $I_3/C_L$, or $I_1/C_C$. $I_1$ only charges node $B$ (the gate of $M_2$), $I_3$ feeds the input node $A$, and even if a compensation capacitor $C_C$ were connected across $M_1$, it does not connect to the output node $Y$; once $M_2$ is off, the only current discharging $C_L$ at the output is $I_2$.

**Common mistake.** Concluding that the output *rises*. Turning $M_1$ off lets $I_1$ pull $B$ up toward $V_{DD}$, which turns PMOS $M_2$ *off*, so the output loses its pull-up and falls.

**Common mistake.** Treating $M_2$ as an NMOS source follower that keeps conducting. $M_2$ is a PMOS common-source device (source at $V_{DD}$), which carries zero current once its gate rises to within $|V_{THp}|$ of $V_{DD}$.
