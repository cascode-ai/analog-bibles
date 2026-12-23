# Golden Solution - R501

## Reference answer

The output falls linearly with slope $-I_2/C_L = -(1\ \mathrm{mA})/C_L$, i.e., a falling slew rate of magnitude $I_2/C_L = (1\ \mathrm{mA})/C_L$ (for example, $-2\ \mathrm{V/ns}$ when $C_L = 0.5\ \mathrm{pF}$).
- A large negative input current ($|I_{\mathrm{in}}| > I_3 = 10\ \mu\mathrm{A}$, exceeding what $I_3$ can supply even after $M_3$ turns off) pulls the input node down below $V_{TH1}$, turning $M_1$ off ($I_{D1} = 0$).
- With $M_1$ off, $I_1$ charges the drain of $M_1$ (node $B$, the gate of PMOS $M_2$) up toward $V_{DD}$. As its source–gate voltage $V_{SG2} = V_{DD} - V_B$ drops below $|V_{THp}|$, PMOS $M_2$ cuts off ($I_{D2} = 0$). (No compensation capacitor is present in Fig. 1; even if a capacitor $C_C$ were connected across $M_1$, it would not connect to the output node, so once $M_2$ cuts off with $V_{\mathrm{out}}$ still above ground, $C_C$ does not set the output slew rate.)
- With $M_2$ off, KCL at output node $Y$ leaves only $I_2$ discharging the total output capacitance $C_L$: $dV_{\mathrm{out}}/dt = -I_2/C_L = -(1\ \mathrm{mA})/C_L$.
- The feedback loop is already open while $M_1$ and $M_2$ are off, and $M_3$ also turns off once $V_{\mathrm{out}}$ drops below $V_{TH3}$. For orientation using typical $0.5\text{-}\mu\mathrm{m}$ NMOS parameters ($V_{THn} \approx 0.7\ \mathrm{V}$, $\mu_n C_{ox} = 134\ \mu\mathrm{A/V^2}$; not needed for the slew rate), $V_{\mathrm{out}}$ starts at $V_{GS3} \approx 0.82\ \mathrm{V}$, so with a real (non-ideal) current source $I_2$ the output can fall only about $0.8\ \mathrm{V}$ before clamping near ground.

## Grading notes

+2: $-I_2/C_L = -(1\ \mathrm{mA})/C_L$ (or magnitude $I_2/C_L = (1\ \mathrm{mA})/C_L$ with downward/falling output explicitly stated) supported by the chain $M_1$ off → its drain rises toward $V_{DD}$ → PMOS $M_2$ cuts off → $I_2$ discharges $C_L$. +1: correct expression and direction with a vague or partly incomplete mechanism, or correct mechanism with the sign/falling direction left unstated. 0: identifies $M_2$ cutting off and the output falling but substitutes the wrong current (e.g., $I_1/C_L$ or $I_3/C_L$), or gives the correct value without explaining the circuit mechanism. −2 (asserted as fact): claims the output rises, treats $M_2$ as an NMOS source follower (or claims $M_2$ turns on harder), or asserts $I_1/C_L$, $I_3/C_L$, or $I_1/C_C$ as the output slew rate from a wrong mechanism that does not recognize $M_2$ cutting off and $I_2$ discharging $C_L$.
