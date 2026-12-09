# Golden solution - R180

## Reference answer

Using standard CMOS bulk connections (NMOS bulks at ground, PMOS bulks at $V_{DD}$), the square-law DC swing approximation ($\lambda=0$), and Table 2.1 ($C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$, $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$), the differential swing up to cutoff of either diode-connected load is about $0.645\ \mathrm{V}$ peak-to-peak ($\pm 0.323\ \mathrm{V}$). At balance each diode carries $I_{SS}/2-I_{D5}=0.10\ \mathrm{mA}$, placing both outputs at $1.972\ \mathrm{V}$.

The diodes share $I_{SS}-I_{D5}-I_{D6}=0.20\ \mathrm{mA}$. At the cutoff boundary one carries all this current while the other reaches $V_{DD}-|V_{THP}|=2.200\ \mathrm{V}$. Thus the magnitude of the output difference is $\sqrt{2(0.20\ \mathrm{mA})/\beta_p}=0.323\ \mathrm{V}$, where $\beta_p=\mu_pC_{ox}(W/L)=3.84\ \mathrm{mA/V^2}$.

The other output is $1.877\ \mathrm{V}$. At the lowest balanced input common-mode bias ($1.459\ \mathrm{V}$), the tail node is about $0.401\ \mathrm{V}$ at cutoff and both input transistors and both PMOS current sources satisfy their saturation conditions.

## Grading notes

- +2: Identifies diode cutoff at $2.2\ \mathrm{V}$ and the balanced output level near $1.97\ \mathrm{V}$, obtains about $0.6$–$0.7\ \mathrm{V}$ peak-to-peak differential under $\lambda=0$ (also accept about $0.58$–$0.60\ \mathrm{V}$ peak-to-peak if Table 2.1 $\lambda_p=0.2\ \mathrm{V^{-1}}$ is consistently retained in the DC equations), and verifies that the tail requirement is satisfied.
- +1: Gets the balanced level and diode ceiling but misses the answer by a factor of up to $1.5$ through a small slip, or gives the linearized estimate of about $0.9\ \mathrm{V}$ peak-to-peak ($\pm 0.23\ \mathrm{V}$ per output) without enforcing the diode-current budget.
- 0: Uses headroom alone (about $3.05\ \mathrm{V}$ peak-to-peak), or counts the branch with one diode off as usable swing, whether limited at PMOS compliance ($2.54\ \mathrm{V}$, about $1.33\ \mathrm{V}$ peak-to-peak differential) or continued to the rail with a PMOS current source in triode (about $\pm1.36\ \mathrm{V}$ differential).
- -2 (asserted as fact): Allows the upper output to reach the rail or PMOS compliance while both diodes conduct, omits the $0.4\ \mathrm{V}$ term in computing the minimum common-mode bias, or gives more than $3.1\ \mathrm{V}$ peak-to-peak.
