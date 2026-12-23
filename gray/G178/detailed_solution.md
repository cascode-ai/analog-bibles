# Detailed solution - G178

Follow the common-mode input $V_{IC}$ up through the level-shifting emitter followers to the differential pair's emitters, then require every transistor in the signal path and bias sources to stay in the forward-active region (out of saturation): $V_{CE} \ge V_{CE(sat),n} = 0.1\ \mathrm{V}$ for each npn and $V_{EC} \ge |V_{CE(sat),p}| = 0.1\ \mathrm{V}$ for each pnp. Write $V_{EB(on)} = |V_{BE(on),p}| = 0.7\ \mathrm{V}$, $V_{EC(sat)} = |V_{CE(sat),p}| = 0.1\ \mathrm{V}$, and $V_{BE(on),n} = 0.7\ \mathrm{V}$. Because the input stage is symmetric under a pure common-mode input ($v_{i+} = v_{i-} = V_{IC}$) and base currents are neglected, the left half represents both halves.

### Step 1 — Node voltages for a common-mode input

Each pnp emitter follower $Q_6$ ($Q_7$) conducts with its base at $V_{IC}$, so its emitter (the base of $Q_1$/$Q_2$) sits one $V_{EB(on)}$ above $V_{IC}$, and the common emitter of $Q_1$/$Q_2$ sits one $V_{EB(on)}$ above that:

$$
V_{B1} = V_{E6} = V_{IC} + V_{EB(on)} = V_{IC} + 0.7\ \mathrm{V},
$$

$$
V_{E1} = V_{B1} + V_{EB(on)} = V_{IC} + 2V_{EB(on)} = V_{IC} + 1.4\ \mathrm{V}.
$$

With equal currents in $Q_1$ and $Q_2$ (ignoring base currents), the diode-connected npn $Q_3$ fixes the collector of $Q_1$ at

$$
V_{C1} = -V_{EE} + V_{BE(on),n} = 0 + 0.7\ \mathrm{V} = 0.7\ \mathrm{V}.
$$

For the unloaded stage with matched transistors and finite Early voltages, current balance $I_{C2} = I_{C4}$ at equal base voltages ($V_{B2} = V_{B1}$, $V_{B4} = V_{B3}$) sets the collector of $Q_2$/$Q_4$ to the same voltage, $V_{C2} = V_{C4} = V_{C1} = 0.7\ \mathrm{V}$. (Even if a following stage held $V_{C2}$ elsewhere, $V_{C1}$ is rigidly fixed at $0.7\ \mathrm{V}$ by $Q_3$ and still enforces the lower limit below.) The collectors of $Q_6$ and $Q_7$ are tied to $-V_{EE} = 0$, and the emitters of $Q_5$, $Q_8$, and $Q_9$ are tied to $V_{CC}$.

### Step 2 — Lower limit

$Q_1$ (and symmetrically $Q_2$) remains forward-active while $V_{EC1} = V_{E1} - V_{C1} \ge V_{EC(sat)}$:

$$
(V_{IC} + 1.4\ \mathrm{V}) - 0.7\ \mathrm{V} \ge 0.1\ \mathrm{V} \;\Rightarrow\; V_{IC} \ge -0.6\ \mathrm{V}.
$$

$Q_6$ (and symmetrically $Q_7$) remains forward-active while $V_{EC6} = V_{E6} - V_{C6} \ge V_{EC(sat)}$:

$$
(V_{IC} + 0.7\ \mathrm{V}) - 0\ \mathrm{V} \ge 0.1\ \mathrm{V} \;\Rightarrow\; V_{IC} \ge -0.6\ \mathrm{V}.
$$

Because $V_{BE(on),n} = V_{EB(on)} = 0.7\ \mathrm{V}$, $Q_1$/$Q_2$ and $Q_6$/$Q_7$ reach the edge of saturation simultaneously at $V_{IC,\min} = -0.6\ \mathrm{V}$. Meanwhile $Q_3$ and $Q_4$ stay active with $V_{CE3} = V_{CE4} = 0.7\ \mathrm{V} \ge 0.1\ \mathrm{V}$.

### Step 3 — Upper limit

The tail current source $Q_5$ has its emitter at $V_{CC}$ and its collector at $V_{E1}$, so $V_{EC5} = V_{CC} - V_{E1} \ge V_{EC(sat)}$ requires

$$
V_{CC} - (V_{IC} + 1.4\ \mathrm{V}) \ge 0.1\ \mathrm{V} \;\Rightarrow\; V_{IC} \le V_{CC} - 1.5\ \mathrm{V}.
$$

The follower bias sources $Q_8$ and $Q_9$ have their collectors at $V_{B1} = V_{E6}$ and require $V_{EC8} = V_{CC} - (V_{IC} + 0.7\ \mathrm{V}) \ge 0.1\ \mathrm{V}$, i.e., $V_{IC} \le V_{CC} - 0.8\ \mathrm{V}$, which is less restrictive by $0.7\ \mathrm{V}$.

### Step 4 — Common-mode input range and sanity check

Combining the tightest lower and upper bounds yields

$$
-0.6\ \mathrm{V} \le V_{IC} \le V_{CC} - 1.5\ \mathrm{V}
$$

(non-empty for $V_{CC} \ge 0.9\ \mathrm{V}$), which extends $0.6\ \mathrm{V}$ below the negative rail $-V_{EE} = 0$. Checking the endpoints confirms that all devices remain out of saturation:
- At $V_{IC} = -0.6\ \mathrm{V}$: $V_{E6} = V_{B1} = +0.1\ \mathrm{V}$, $V_{E1} = +0.8\ \mathrm{V}$, and $V_{C1} = +0.7\ \mathrm{V}$, giving $V_{EC6} = V_{EC1} = 0.1\ \mathrm{V}$.
- At $V_{IC} = V_{CC} - 1.5\ \mathrm{V}$: $V_{E6} = V_{B1} = V_{CC} - 0.8\ \mathrm{V}$ and $V_{E1} = V_{CC} - 0.1\ \mathrm{V}$, giving $V_{EC5} = 0.1\ \mathrm{V}$ and $V_{EC8} = 0.8\ \mathrm{V}$.

Without the followers $Q_6$/$Q_7$, the pair's emitters would sit at $V_{IC} + 0.7\ \mathrm{V}$ while its collectors remain at $0.7\ \mathrm{V}$, giving $V_{EC1} = V_{IC}$. At $V_{IC} = 0$, $V_{E1} = V_{C1} = 0.7\ \mathrm{V}$ ($V_{EC1} = 0\ \mathrm{V}$, saturated), so $V_{EC1} \ge 0.1\ \mathrm{V}$ would restrict the range to $+0.1\ \mathrm{V} \le V_{IC} \le V_{CC} - 0.8\ \mathrm{V}$. The $V_{EB}$ level shift of $Q_6$/$Q_7$ translates the entire common-mode range down by $0.7\ \mathrm{V}$, supplying the missing lower-rail headroom while keeping the high-gain active mirror load.
