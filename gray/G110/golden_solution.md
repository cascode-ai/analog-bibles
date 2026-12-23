# Golden Solution - G110

## Reference answer

With $R_1 = R_2 = 0$, equal device areas, and negligible base currents, the $Q_3$–$Q_2$ current mirror sets the quiescent bias current to

$$
I_Q = I_R = \frac{0 - (-V_{CC} + V_{BE(\text{on})})}{R_3} = \frac{15\ \mathrm{V} - 0.7\ \mathrm{V}}{5\ \mathrm{k\Omega}} = 2.86\ \mathrm{mA}.
$$

In the quiescent state ($V_o = 0$), both load lines pass through $Q = (V_{ce1}, I_{c1}) = (15\ \mathrm{V}, 2.86\ \mathrm{mA})$. While both $Q_1$ and $Q_2$ are forward-active, $I_{c1} = I_Q + V_o/R_L$ and $V_{ce1} = V_{CC} - V_o$, yielding the load-line equation

$$
V_{ce1} = V_{CC} - (I_{c1} - I_Q)R_L \qquad \left(\text{slope } \frac{dI_{c1}}{dV_{ce1}} = -\frac{1}{R_L}\right).
$$

- **$R_L = 2\ \mathrm{k\Omega}$:** slope $-1/R_L = -0.5\ \mathrm{mA/V}$.
  - Upper end ($Q_1$ saturation, $V_{ce1} = 0.2\ \mathrm{V}$, $V_o = 14.8\ \mathrm{V}$): $(0.2\ \mathrm{V}, 10.26\ \mathrm{mA})$, since $I_{c1} = 2.86 + 14.8/2 = 10.26\ \mathrm{mA}$.
  - Lower end ($Q_1$ cutoff, $I_{c1} = 0$): $(20.72\ \mathrm{V}, 0)$, since $I_QR_L = 5.72\ \mathrm{V} < V_{CC} - V_{CE(\text{sat})} = 14.8\ \mathrm{V}$. The output stops at $V_o = -I_QR_L = -5.72\ \mathrm{V}$ ($Q_2$ remains active with $V_{ce2} = 9.28\ \mathrm{V}$), giving $V_{ce1} = V_{CC} + I_QR_L = 20.72\ \mathrm{V}$. The load line ends on the $V_{ce1}$ axis.
- **$R_L = 10\ \mathrm{k\Omega}$:** slope $-1/R_L = -0.1\ \mathrm{mA/V}$.
  - Upper end ($Q_1$ saturation, $V_{ce1} = 0.2\ \mathrm{V}$, $V_o = 14.8\ \mathrm{V}$): $(0.2\ \mathrm{V}, 4.34\ \mathrm{mA})$, since $I_{c1} = 2.86 + 14.8/10 = 4.34\ \mathrm{mA}$.
  - Lower end of the active load line ($Q_2$ saturation, $V_o = -V_{CC} + V_{CE(\text{sat})} = -14.8\ \mathrm{V}$, since $I_QR_L = 28.6\ \mathrm{V} > V_{CC} - V_{CE(\text{sat})} = 14.8\ \mathrm{V}$): $(29.8\ \mathrm{V}, 1.38\ \mathrm{mA})$, since $V_{ce1} = 15 - (-14.8) = 29.8\ \mathrm{V}$ and $I_{c1} = 2.86 - 1.48 = 1.38\ \mathrm{mA}$. The sloped active load line does not reach the $V_{ce1}$ axis (its unreachable linear extension would intersect the axis at $43.6\ \mathrm{V}$). If $V_i$ is overdriven further below $-14.1\ \mathrm{V}$, $Q_2$ saturates deeper with $V_o$ clamped near $-14.8\ \mathrm{V}$ and $I_{c1}$ drops nearly vertically at $V_{ce1} \approx 29.8\ \mathrm{V}$ toward $0$ as $Q_1$ turns off.

![Load lines of Q1 in the Ic–Vce plane for RL = 2 kΩ and 10 kΩ, both through Q(15 V, 2.86 mA), showing Q1 saturation, Q1 cutoff, and Q2 saturation end points](/q/G110/solution-curves.svg)

## Grading notes

- +2: correct $I_Q = 2.86\ \mathrm{mA}$, both lines through $Q(15\ \mathrm{V}, 2.86\ \mathrm{mA})$ with slopes $-0.5\ \mathrm{mA/V}$ ($2\ \mathrm{k\Omega}$) and $-0.1\ \mathrm{mA/V}$ ($10\ \mathrm{k\Omega}$), and all four active-region endpoints within ±3%: $2\ \mathrm{k\Omega}$ from $(0.2\ \mathrm{V}, 10.26\ \mathrm{mA})$ to $(20.72\ \mathrm{V}, 0)$; $10\ \mathrm{k\Omega}$ from $(0.2\ \mathrm{V}, 4.34\ \mathrm{mA})$ to $(29.8\ \mathrm{V}, 1.38\ \mathrm{mA})$. Also award +2 if $V_{BE(\text{on})}$ is neglected ($I_Q = 3.0\ \mathrm{mA}$) and the resulting endpoints are self-consistent within ±3%: $2\ \mathrm{k\Omega}$ from $(0.2\ \mathrm{V}, 10.40\ \mathrm{mA})$ to $(21.0\ \mathrm{V}, 0)$, and $10\ \mathrm{k\Omega}$ from $(0.2\ \mathrm{V}, 4.48\ \mathrm{mA})$ to $(29.8\ \mathrm{V}, 1.52\ \mathrm{mA})$. Showing the vertical drop from $(29.8\ \mathrm{V}, 1.38\ \mathrm{mA})$ to $(29.8\ \mathrm{V}, 0)$ under negative overdrive into $Q_2$ saturation is also physically valid and receives full credit.
- +1: quiescent point and slopes correct, but one endpoint is wrong or missing (e.g., extending the sloped $10\ \mathrm{k\Omega}$ line down to the $V_{ce1}$ axis at $43.6\ \mathrm{V}$, or continuing the $2\ \mathrm{k\Omega}$ line past $20.72\ \mathrm{V}$).
- 0: only the $Q$ point and slopes with no endpoints, or only the upper ($Q_1$-saturation) endpoints with both lower endpoints missing (the $Q_1$-cutoff end of the $2\ \mathrm{k\Omega}$ line and the $Q_2$-saturation end of the $10\ \mathrm{k\Omega}$ line).
- −2 (asserted as fact): quiescent point not at $V_{ce1} = V_{CC}$, slopes of the wrong sign or magnitude (e.g., $-1/(R_L + R_3)$), or load lines drawn through the origin.
