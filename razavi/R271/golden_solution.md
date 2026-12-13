# Golden Solution - R271

## Reference answer

In Fig. 5.61(b), three-terminal MOS symbols are used and $C_1$ is connected between the shared PMOS gate / $M_3$ drain (node $Y$) and the $M_1$ gate / $M_2$ drain (node $X$), so $V_Y(0^+) = V_X(0^+) = V_0$ in the $C_1$-only model. With $I_{D2}$ and $I_{D3}$ denoting the PMOS drain currents delivered into $X$ and $Y$, and $I_{D1}$ the NMOS drain current drawn from $Y$, KCL gives

$$C_1\frac{d(V_Y - V_X)}{dt} = -I_{D2}, \qquad I_{D1} = I_{D2} + I_{D3}.$$

At $t = 0^+$, all three transistors are saturated with $I_{D2} = I_{D3}$, so $\tfrac{1}{2}\beta_n(V_0 - 0.7)^2(1 + 0.1V_0) = \beta_p(2.2 - V_0)^2[1 + 0.2(3 - V_0)]$ sets $V_0 \approx 1.374\ \mathrm{V}$ (for identical dimensions, $\beta_n/\beta_p = 3.5$). Thereafter $I_{D2} > 0$ drives $V_X$ monotonically up toward $V_{DD} = 3.000\ \mathrm{V}$ while $V_Y$ falls monotonically: $M_1$ enters triode first at $V_X - V_Y = V_{Tn} = 0.7\ \mathrm{V}$, $M_2$ enters triode next at $V_X - V_Y = |V_{Tp}| = 0.8\ \mathrm{V}$, and at steady state $I_{D2} = 0$ ($V_X(\infty) = 3.000\ \mathrm{V}$) while $I_{D3} = I_{D1}$ gives $V_Y(\infty) \approx 0.343\ \mathrm{V}$ ($\approx 0.250\ \mathrm{V}$ if $\lambda = 0$). In the example ($W/L = 20$, $C_1 = 1\ \mathrm{pF}$), the two region transitions occur at $1.42\ \mathrm{ns}$ and $1.56\ \mathrm{ns}$.

![Transient voltages at X and Y](/q/R271/solution-waveforms.svg)

## Grading notes

+2: Identifies $C_1$ connected between gate nodes $Y$ and $X$, shows equal initial voltages $V_X(0^+) = V_Y(0^+)$ in the $C_1$-only model (or a physically justified startup treatment with stated parasitics or supply timing), and sketches $V_X$ rising to $V_{DD}$ while $V_Y$ falls to the $M_3$-saturation / $M_1$-triode balance ($\approx 0.343\ \mathrm{V}$ with Table 2.1 $\lambda$, or $\approx 0.250\ \mathrm{V}$ under an explicit $\lambda = 0$ approximation). +1: Correct $X$–$Y$ gate connection and steady-state levels, but incomplete transient trajectory or initial-level reasoning. 0: Only an isolated correct observation. −2: Treats $C_1$ as connected to the transistor bulks / substrate and derives the sketched response from junction/body-effect charging.
