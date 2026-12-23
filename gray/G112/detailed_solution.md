# Detailed solution - G112

The stage is class A: $Q_2$ draws a constant $I_Q$ from the negative supply, and $Q_1$ draws $I_Q$ plus a signal current whose average is zero. The supply power is therefore independent of the signal. The efficiency is the maximum unclipped load power divided by that fixed supply power. The load powers come from the clipping limits for each load.

### Step 1 — Supply power

With $R_1 = R_2 = 0$, the upper end of $R_3$ grounded, equal device areas, and negligible base currents, the $Q_3$–$Q_2$ mirror sets

$$
I_Q = I_R = \frac{0 - (-V_{CC} + V_{BE(\text{on})})}{R_3} = \frac{V_{CC} - V_{BE(\text{on})}}{R_3} = \frac{15\ \mathrm V - 0.7\ \mathrm V}{5\ \mathrm{k\Omega}} = 2.86\ \mathrm{mA}.
$$

With $V_o = 0$ in quiescence, both $Q_1$ and $Q_2$ are forward-active ($V_{CE1} = V_{CE2} = 15\ \mathrm V$). For an unclipped zero-mean sinusoid $V_o$, $Q_1$'s collector current $I_{C1} = I_Q + V_o/R_L$ averages to $I_Q$, and $Q_2$ carries $I_Q$ continuously. Excluding the reference branch ($Q_3$, $R_3$) as instructed, the two supplies deliver

$$
P_{supply} = V_{CC}I_Q + V_{CC}I_Q = 2V_{CC}I_Q = (30\ \mathrm V)(2.86\ \mathrm{mA}) = 85.8\ \mathrm{mW}.
$$

### Step 2 — Maximum load power

For a sinusoidal output centered at $V_o = 0$, the maximum unclipped amplitude $\hat V_{om}$ is the smaller of the positive swing limit ($Q_1$ saturation at $V_{CC} - V_{CE(\text{sat})} = 15\ \mathrm V - 0.2\ \mathrm V = 14.8\ \mathrm V$) and the negative swing limit ($Q_1$ cutoff when $I_{C1} = I_Q + V_o/R_L = 0$, i.e., $|V_o| = I_QR_L$, or $Q_2$ saturation at $V_{CC} - V_{CE(\text{sat})} = 14.8\ \mathrm V$):

| $R_L$ | Limiting mechanism | $\hat V_{om}$ | $P_L = \hat V_{om}^2/(2R_L)$ |
|---|---|---|---|
| 2 kΩ | $Q_1$ cuts off ($I_QR_L = 5.72\ \mathrm V < 14.8\ \mathrm V$) | 5.72 V | 8.18 mW |
| 10 kΩ | $Q_1$/$Q_2$ saturate ($I_QR_L = 28.6\ \mathrm V > 14.8\ \mathrm V$) | 14.8 V | 10.95 mW |

Evaluating $P_L = \hat V_{om}^2/(2R_L)$ gives $P_L = (5.72\ \mathrm V)^2/(4\ \mathrm{k\Omega}) = 8.180\ \mathrm{mW} \approx 8.18\ \mathrm{mW}$ for 2 kΩ and $P_L = (14.8\ \mathrm V)^2/(20\ \mathrm{k\Omega}) = 10.952\ \mathrm{mW} \approx 10.95\ \mathrm{mW}$ for 10 kΩ.

### Step 3 — Efficiency

Using the unrounded load powers,

$$
\eta = \frac{P_L}{P_{supply}}:\qquad
\eta_{2\,\mathrm{k\Omega}} = \frac{8.180\ \mathrm{mW}}{85.8\ \mathrm{mW}} = 9.53\% \approx 9.5\%,\qquad
\eta_{10\,\mathrm{k\Omega}} = \frac{10.952\ \mathrm{mW}}{85.8\ \mathrm{mW}} = 12.76\% \approx 12.8\% .
$$

Both are far below the 25% ideal limit of a class-A follower. The 2-kΩ load is limited by the bias current, and the 10-kΩ load is badly matched to $I_Q$ (its full swing needs only 1.48 mA of the 2.86 mA bias). As a power-balance check, averaging $p_{Q1} = (V_{CC}-V_o)(I_Q+V_o/R_L)$ and $p_{Q2} = (V_{CC}+V_o)I_Q$ over one cycle gives $P_{Q1} = V_{CC}I_Q - P_L$ and $P_{Q2} = V_{CC}I_Q = 42.90$ mW. For 2 kΩ, $P_{Q1} = 42.90 - 8.18 = 34.72$ mW, so $34.72 + 42.90 + 8.18 = 85.80$ mW; for 10 kΩ, $P_{Q1} = 42.90 - 10.95 = 31.95$ mW, so $31.95 + 42.90 + 10.95 = 85.80$ mW.
