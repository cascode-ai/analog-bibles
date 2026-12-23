# Detailed solution - G110

$Q_1$ is an emitter follower whose emitter current equals the bias current $I_Q$ (sunk by $Q_2$) plus the load current $I_o$. Expressing $I_{c1}$ and $V_{ce1}$ in terms of the output voltage $V_o$ and eliminating $V_o$ gives a straight active-region load line through the quiescent point with slope $-1/R_L$. The endpoints of each active load line are set by whichever clipping limit the output reaches first. On the positive swing the limit is $Q_1$ saturating; on the negative swing it is either $Q_1$ cutting off (when $R_L$ supplies all of $Q_2$'s bias current $I_Q$ from ground, leaving $I_{c1} = 0$) or $Q_2$ saturating.

### Step 1 — Quiescent current

With $R_1 = R_2 = 0$, equal device areas, and negligible base currents, diode-connected $Q_3$ and $Q_2$ form a 1:1 current mirror. Resistor $R_3$ connects from ground ($0\ \mathrm{V}$) to the common base node, which sits one $V_{BE(\text{on})}$ above $-V_{CC}$:

$$
I_Q = I_R = \frac{0 - (-V_{CC} + V_{BE(\text{on})})}{R_3} = \frac{15\ \mathrm{V} - 0.7\ \mathrm{V}}{5\ \mathrm{k\Omega}} = 2.86\ \mathrm{mA}.
$$

### Step 2 — Equation of the load line

While both $Q_1$ and $Q_2$ operate in the forward-active region (with base currents neglected), KCL at the output node gives $I_{c1} = I_Q + I_o = I_Q + V_o/R_L$, and KVL from $+V_{CC}$ to the output gives $V_{ce1} = V_{CC} - V_o$. Eliminating $V_o$,

$$
V_{ce1} = V_{CC} - (I_{c1} - I_Q)R_L.
$$

Every load line passes through the quiescent point $Q$ where $V_o = 0$, so $V_{ce1} = 15\ \mathrm{V}$ and $I_{c1} = I_Q = 2.86\ \mathrm{mA}$. Its slope in the $I_{c1}$–$V_{ce1}$ plane is $dI_{c1}/dV_{ce1} = -1/R_L$.

### Step 3 — End points

- **Positive end ($Q_1$ saturates):** $V_{ce1} = V_{CE(\text{sat})} = 0.2\ \mathrm{V}$, so $V_o = V_{CC} - V_{CE(\text{sat})} = 14.8\ \mathrm{V}$ and $I_{c1} = I_Q + 14.8\ \mathrm{V}/R_L$.
- **Negative end:** as $V_o$ swings negative, $Q_2$ pulls the output below ground while $R_L$ supplies current $-I_o = |V_o|/R_L$ from ground into $Q_2$. Either $Q_1$ cuts off when $R_L$ supplies all of $I_Q$ ($I_o = -I_Q$, giving $V_o = -I_QR_L$ and $I_{c1} = 0$), or $Q_2$ saturates at $V_o = -V_{CC} + V_{CE(\text{sat})} = -14.8\ \mathrm{V}$ (since $R_2 = 0$). Whichever limit has the smaller $|V_o|$ occurs first.

| $R_L$ | Slope | Positive end ($V_{ce1}$, $I_{c1}$) | $I_QR_L$ | Negative limit | Negative end ($V_{ce1}$, $I_{c1}$) |
|---|---|---|---|---|---|
| 2 kΩ | −0.5 mA/V | (0.2 V, 10.26 mA) | 5.72 V | $Q_1$ cutoff | (20.72 V, 0) |
| 10 kΩ | −0.1 mA/V | (0.2 V, 4.34 mA) | 28.6 V | $Q_2$ saturation | (29.8 V, 1.38 mA) |

For $R_L = 2\ \mathrm{k\Omega}$, the positive end is $I_{c1} = 2.86\ \mathrm{mA} + 14.8\ \mathrm{V}/2\ \mathrm{k\Omega} = 10.26\ \mathrm{mA}$ at $V_{ce1} = 0.2\ \mathrm{V}$. On the negative side, $I_QR_L = 5.72\ \mathrm{V} < 14.8\ \mathrm{V}$, so $Q_2$ can pull the output down against $R_L$ only to $V_o = -5.72\ \mathrm{V}$ before $R_L$ supplies all of $I_Q$ and $Q_1$ turns off ($Q_2$ remains forward-active with $V_{ce2} = 9.28\ \mathrm{V}$). Thus the load line terminates on the $V_{ce1}$ axis at $V_{ce1} = 15\ \mathrm{V} + 5.72\ \mathrm{V} = 20.72\ \mathrm{V}$.

For $R_L = 10\ \mathrm{k\Omega}$, the positive end is $I_{c1} = 2.86\ \mathrm{mA} + 14.8\ \mathrm{V}/10\ \mathrm{k\Omega} = 4.34\ \mathrm{mA}$ at $V_{ce1} = 0.2\ \mathrm{V}$. On the negative side, $I_QR_L = 28.6\ \mathrm{V} > 14.8\ \mathrm{V}$, so $Q_2$ saturates first at $V_o = -14.8\ \mathrm{V}$ ($V_i = -14.1\ \mathrm{V}$). At that boundary, $V_{ce1} = 15\ \mathrm{V} - (-14.8\ \mathrm{V}) = 29.8\ \mathrm{V}$ and $I_{c1} = 2.86\ \mathrm{mA} - 1.48\ \mathrm{mA} = 1.38\ \mathrm{mA}$. The sloped active-region load line stops above the horizontal axis; its dotted linear extension would reach $I_{c1} = 0$ only at $V_{ce1} = 15\ \mathrm{V} + 28.6\ \mathrm{V} = 43.6\ \mathrm{V}$, which is unreachable. Note that if $V_i$ is overdriven further below $-14.1\ \mathrm{V}$, $Q_2$ saturates deeper with $V_o$ clamped near $-14.8\ \mathrm{V}$ ($V_{ce1} \approx 29.8\ \mathrm{V}$), its collector current drops from $I_Q = 2.86\ \mathrm{mA}$ toward $-I_o = 1.48\ \mathrm{mA}$, and $I_{c1}$ drops nearly vertically to $0$ as $Q_1$ turns off.

### Step 4 — Sketch

![Load lines of Q1 in the Ic–Vce plane for RL = 2 kΩ and 10 kΩ, both through Q(15 V, 2.86 mA), showing Q1 saturation, Q1 cutoff, and Q2 saturation end points](/q/G110/solution-curves.svg)

Both active-region load lines pivot about $Q(15\ \mathrm{V}, 2.86\ \mathrm{mA})$. The steeper $2\ \mathrm{k\Omega}$ line runs from $Q_1$ saturation down to $Q_1$ cutoff, so the negative swing is limited to $-5.72\ \mathrm{V}$ by the bias current $I_Q$. The flatter $10\ \mathrm{k\Omega}$ active load line is cut short at $(29.8\ \mathrm{V}, 1.38\ \mathrm{mA})$ by $Q_2$ saturation, so $Q_1$ stays on throughout the linear (unclipped) output swing and only turns off if $V_i$ is overdriven past $Q_2$ saturation.
