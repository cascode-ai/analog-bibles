# Golden Solution - G178

## Reference answer

$-0.6\ \mathrm{V} \le V_{IC} \le V_{CC} - 1.5\ \mathrm{V}$ (non-empty for $V_{CC} \ge 0.9\ \mathrm{V}$). The range extends $0.6\ \mathrm{V}$ below the negative rail ($-V_{EE} = 0$).

- The pnp emitter followers $Q_6$/$Q_7$ shift the input up by $V_{EB(on)} = |V_{BE(on),p}| = 0.7\ \mathrm{V}$: the bases of $Q_1$/$Q_2$ are at $V_{B1} = V_{B2} = V_{IC} + 0.7\ \mathrm{V}$, and their common emitter is at $V_{E1} = V_{E2} = V_{IC} + 1.4\ \mathrm{V}$.
- With a pure common-mode input (ignoring base currents), the diode-connected $Q_3$ fixes the collector of $Q_1$ at $V_{C1} = -V_{EE} + V_{BE(on),n} = 0.7\ \mathrm{V}$, and by matched-device symmetry (with finite Early voltage) the unloaded collector node of $Q_2$/$Q_4$ sits at the same voltage $V_{C2} = 0.7\ \mathrm{V}$.
- Lower limit (every pnp needs $V_{EC} \ge |V_{CE(sat),p}| = 0.1\ \mathrm{V}$):
  - $Q_1$/$Q_2$ active: $V_{E1} - V_{C1} = (V_{IC} + 1.4\ \mathrm{V}) - 0.7\ \mathrm{V} \ge 0.1\ \mathrm{V}$, so $V_{IC} \ge -0.6\ \mathrm{V}$.
  - $Q_6$/$Q_7$ (collectors at $-V_{EE} = 0\ \mathrm{V}$) active: $V_{E6} - V_{C6} = (V_{IC} + 0.7\ \mathrm{V}) - 0 \ge 0.1\ \mathrm{V}$, which gives the same $V_{IC} \ge -0.6\ \mathrm{V}$.
  - $Q_3$/$Q_4$ have $V_{CE} = 0.7\ \mathrm{V} \ge 0.1\ \mathrm{V}$ and stay active.
- Upper limit:
  - Tail source $Q_5$: $V_{CC} - (V_{IC} + 1.4\ \mathrm{V}) \ge 0.1\ \mathrm{V}$, so $V_{IC} \le V_{CC} - 1.5\ \mathrm{V}$.
  - Follower bias sources $Q_8$/$Q_9$: $V_{CC} - (V_{IC} + 0.7\ \mathrm{V}) \ge 0.1\ \mathrm{V}$, i.e. $V_{IC} \le V_{CC} - 0.8\ \mathrm{V}$, which is less restrictive.
- Without the followers, at $V_{IC} = 0$ the pair's emitters ($0.7\ \mathrm{V}$) would sit at the same voltage as its collectors ($0.7\ \mathrm{V}$, so $V_{EC1} = 0\ \mathrm{V}$, saturated), and $V_{EC1} \ge 0.1\ \mathrm{V}$ would stop the lower limit at $+0.1\ \mathrm{V}$. The $V_{EB}$ level shift from $Q_6$/$Q_7$ shifts the common-mode range down by $0.7\ \mathrm{V}$ (from $[+0.1\ \mathrm{V},\ V_{CC} - 0.8\ \mathrm{V}]$ to $[-0.6\ \mathrm{V},\ V_{CC} - 1.5\ \mathrm{V}]$), adding the missing lower-rail headroom while keeping the active (high-gain) mirror load.

## Grading notes

+2: both limits ($-0.6\ \mathrm{V}$ and $V_{CC} - 1.5\ \mathrm{V}$, $\pm 0.05\ \mathrm{V}$), each traced to the right limiting devices ($Q_1$/$Q_2$ or $Q_6$/$Q_7$, or both, at the bottom; $Q_5$ at the top). +1: both limits right with one limiting device misattributed, or the upper limit given as $V_{CC} - 0.8\ \mathrm{V}$ from $Q_8$/$Q_9$ (overlooking $Q_5$) while the lower limit is right. 0: only one limit right (either the lower limit $-0.6\ \mathrm{V}$ or the upper limit $V_{CC} - 1.5\ \mathrm{V}$, without a $-2$ conceptual error). -2 (asserted as fact): range claimed to stop above $0\ \mathrm{V}$ (e.g. $V_{IC} \ge 0.1\ \mathrm{V}$ as for a stage without followers), the followers' level shift taken in the wrong direction, or $Q_3$'s base-emitter drop ignored so that the pair's collectors are taken at $0\ \mathrm{V}$ and an erroneous lower limit (such as $V_{IC} \ge -1.3\ \mathrm{V}$) is concluded.
