# Golden Solution - grsim-04-01

## Reference answer

- **Hand analysis (base currents ignored, $V_T = 26\ \mathrm{mV}$):** Two identical diode-connected input transistors ($Q_1$, $Q_2$) and three identical output transistors ($Q_3$–$Q_5$) share $V_{BE}$, giving a mirror ratio of $3/2$. Iterating $I_{IN} = (15\ \mathrm{V} - V_{BE})/10\ \mathrm{k\Omega} = 2I_{C1}$ with $V_{BE} = V_T\ln(I_{C1}/I_S)$ yields $V_{BE} \approx 0.668\ \mathrm{V}$ ($0.6679\ \mathrm{V}$), $I_{IN} \approx 1.433\ \mathrm{mA}$ ($I_{C1} \approx 0.717\ \mathrm{mA}$ per device), and zero-Early-mismatch output current $I_{OUT0} = \frac{3}{2}I_{IN} \approx 2.150\ \mathrm{mA}$ ($2.1498\ \mathrm{mA}$) at $V_{OUT} = V_{BE}$.
  - **Output current with Early effect ($V_A = 130\ \mathrm{V}$):** Using $I_{OUT} = I_{OUT0}[1 + (V_{OUT} - V_{BE})/V_A]$ (computed with unrounded intermediates):
    - $V_{OUT} = 1\ \mathrm{V}$: $2.155\ \mathrm{mA}$
    - $V_{OUT} = 5\ \mathrm{V}$: $2.221\ \mathrm{mA}$
    - $V_{OUT} = 30\ \mathrm{V}$: $2.635\ \mathrm{mA}$
    (Using the $V_{CE}$-referenced ratio form $I_{OUT0}(1 + V_{OUT}/V_A)/(1 + V_{BE}/V_A)$ gives $2.155$, $2.221$, and $2.632\ \mathrm{mA}$, within $0.1\%$.)
  - **Output resistance:** With $r_b = 0$ and $r_\mu \to \infty$, the common base node is isolated from $V_{OUT}$ in small signal ($v_{be} = 0$), so
    $$R_o = r_{o3}\parallel r_{o4}\parallel r_{o5} = \left(\frac{\partial I_{OUT}}{\partial V_{OUT}}\right)^{-1} = \frac{V_A}{I_{OUT0}} = \frac{V_A + V_{OUT} - V_{BE}}{I_{OUT}} \approx 60.5\ \mathrm{k\Omega}$$
    (constant across $V_{OUT}$ in the forward-active region; slope $dI_{OUT}/dV_{OUT} \approx 16.54\ \mu\mathrm{A/V}$).

- **SPICE comparison (ngspice Gummel-Poon model with `IS = 5e-15`, `BF = 200`, `VAF = 130`, default $27\ ^\circ\mathrm{C}$):**
  - Because the simulator includes the five identical base currents ($5I_{C1}/\beta_F$), $I_{C1}$ and $I_{OUT}$ are reduced by the factor $1/(1 + 2.5/\beta_F) = 1/1.0125 \approx 0.9877$ ($-1.23\%$), giving $I_{OUT} = 2.129\ \mathrm{mA}$ ($1\ \mathrm{V}$), $2.195\ \mathrm{mA}$ ($5\ \mathrm{V}$), and $2.603\ \mathrm{mA}$ ($30\ \mathrm{V}$).
  - SPICE's Gummel-Poon Early factor $1/q_b = 1 - V_{BC}/V_{AF} = 1 + (V_{CE} - V_{BE})/V_{AF}$ equals $1$ for diode-connected $Q_1, Q_2$ ($V_{BC} = 0$) and matches $1 + (V_{OUT} - V_{BE})/V_A$ identically for $Q_3$–$Q_5$. The tiny $+0.03\%$ residual above $I_{OUT,\mathrm{hand}}/1.0125$ ($2.129$, $2.194$, $2.602\ \mathrm{mA}$) comes from SPICE's default $27\ ^\circ\mathrm{C}$ thermal voltage ($V_T = 25.865\ \mathrm{mV}$ vs. $26\ \mathrm{mV}$), which lowers $V_{BE}$ by $\approx 3.8\ \mathrm{mV}$ (to $0.6641\ \mathrm{V}$) and slightly increases $I_{IN}$ and $V_{OUT} - V_{BE}$. At $T = 28.57\ ^\circ\mathrm{C}$ ($V_T = 26.00\ \mathrm{mV}$), ngspice gives $2.129$, $2.194$, and $2.602\ \mathrm{mA}$ (within $0.003\%$).
  - The simulated slope $dI_{OUT}/dV_{OUT}$ is constant at $16.34\ \mu\mathrm{A/V}$ across $V_{OUT} = 1\text{–}30\ \mathrm{V}$, giving a constant $R_o = 61.2\ \mathrm{k\Omega}$ ($61.21\ \mathrm{k\Omega}$), which is $1.2\%$ higher than the hand value because finite base currents lower $I_{OUT0}$ by $1.23\%$.

## Grading notes

A correct result gives the mirror ratio $3/2$, the hand values ($I_{OUT} = 2.155$, $2.221$, $2.635\ \mathrm{mA}$ within $\pm 1.5\%$, covering both the $V_{BC}$- and $V_{CE}$-referenced Early forms and $V_{BE} \approx 0.7\ \mathrm{V}$; $R_o \approx 60\text{–}62\ \mathrm{k\Omega}$), and a SPICE simulation (if reported) that agrees within $\approx 2\%$ (specifically $I_{OUT} \approx 2.13$, $2.19$, $2.60\ \mathrm{mA}$ and $R_o \approx 61.2\ \mathrm{k\Omega}$, with the $\approx -1.2\%$ current shift and $+1.2\%$ resistance shift explained by finite base currents). A $1:1$ or $3:1$ ratio, or $R_o$ equal to a single transistor's $r_o$ ($\approx 180\ \mathrm{k\Omega}$), is wrong.
