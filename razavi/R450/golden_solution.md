# Golden Solution - R450

## Reference answer

About 0.42 ns ($0.418\ \mathrm{ns}$): $\approx 0.363\ \mathrm{ns}$ of slewing with $M_2$ off, plus $\approx 0.054\ \mathrm{ns}$ while $M_2$ turns on and its current grows to $0.1\ \mathrm{mA}$.

- The 1-V (positive) differential input step far exceeds $\sqrt{2}V_{OD} = \sqrt{2I_{SS}/(\mu_nC_{ox}W/L)} = \sqrt{2(1\ \mathrm{mA})/(134\ \mu\mathrm{A/V^2}\cdot 200)} = 0.2732\ \mathrm{V}$ ($\approx 0.273\ \mathrm{V}$, where $V_{OD}$ is the equilibrium overdrive at $I_{SS}/2$), so $M_1$ takes all of $I_{SS}$ and $M_2$ is off. $M_4$ mirrors $1\ \mathrm{mA}$ into the output, which charges the series $C_1$–$C_2$ ($0.25\ \mathrm{pF}$): $dV_{out}/dt = 4\ \mathrm{V/ns}$ and node X rises at $dV_X/dt = I_{SS}/C_2 = 2\ \mathrm{V/ns}$.
- $M_2$ starts conducting when $V_{in} - V_X$ falls to $0.2732\ \mathrm{V}$: $t_1 = (1 - 0.2732)\ \mathrm{V}/(2\ \mathrm{V/ns}) = 0.3634\ \mathrm{ns} \approx 0.363\ \mathrm{ns}$ (since $V_{out} - V_X$ increases by $0.727\ \mathrm{V}$ during slewing, $M_2$ enters saturation when it turns on).
- $I_{D2} = 0.1I_{SS}$ means $I_{D1} - I_{D2} = 0.8I_{SS}$; from $I_{D1} - I_{D2} = \tfrac{1}{2}\mu_nC_{ox}\frac{W}{L}\Delta V\sqrt{4I_{SS}/(\mu_nC_{ox}W/L) - \Delta V^2}$ (or $\Delta V = V_{ov1} - V_{ov2}$), this occurs at $\Delta V = V_{in} - V_X = 0.1728\ \mathrm{V} \approx 0.173\ \mathrm{V}$.
- From $0.2732\ \mathrm{V}$ to $0.1728\ \mathrm{V}$ the net charging current into $C_1$–$C_2$ is $I_{D1} - I_{D2}$ (falling from $1\ \mathrm{mA}$ to $0.8\ \mathrm{mA}$): $t_2 = C_2\int_{0.1728}^{0.2732} d\Delta V/(I_{D1} - I_{D2}) = 0.0543\ \mathrm{ns} \approx 0.054\ \mathrm{ns}$ (approximating the current by the full $I_{SS}$ throughout would give $t_2 \approx 0.050\ \mathrm{ns}$ and total $\approx 0.414\ \mathrm{ns}$).
- Total: $t = t_1 + t_2 = 0.3634 + 0.0543 = 0.4177\ \mathrm{ns} \approx 0.42\ \mathrm{ns}$.

## Grading notes

+2: recognizes slewing ($M_2$ off, constant current $I_{SS}$ charging the series capacitance, X rising at $I_{SS}/C_2 = 2\ \mathrm{V/ns}$), uses the differential-pair characteristic to find the $\Delta V$ ($\approx 0.173\ \mathrm{V}$) at which $I_{D2} = 0.1I_{SS}$, and gives $0.40\text{–}0.44\ \mathrm{ns}$ (both exact integration giving $0.418\ \mathrm{ns} \approx 0.42\ \mathrm{ns}$ and the constant-$I_{SS}$ or average-current approximation over the short turn-on interval giving $0.414\text{–}0.42\ \mathrm{ns}$ earn +2). +1: stops at the turn-on of $M_2$ ($\approx 0.36\ \mathrm{ns}$) and presents that as the answer with otherwise correct slewing analysis, or uses the right method with a small slip. 0: slewing identified but X's slope wrong by a factor of 2 (e.g., using $I_{SS}/(C_1 + C_2)$ or the output slope for X), giving $\approx 0.2$ or $\approx 0.8\ \mathrm{ns}$. -2 (asserted as fact): a linear (small-signal) exponential settling with the time constant used for the 1-V step without considering slewing, or $M_2$ claimed to turn on immediately.
