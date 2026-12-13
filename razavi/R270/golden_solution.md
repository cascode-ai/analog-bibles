# Golden Solution - R270

## Reference answer

In Fig. 5.61(a), three-terminal MOS symbols are used (all bodies tied to their supply rails) and $C_1$ is connected from the shared PMOS gate / $M_3$ drain (node $Y$) to ground, giving $V_Y(0^+) = 0\ \mathrm{V}$. At $t = 0^+$, $V_{SG2} = 3\ \mathrm{V} > |V_{Tp}| = 0.8\ \mathrm{V}$ turns $M_2$ on; because node $X$ drives only the ideal gate of $M_1$ ($I_{D2} = 0$ in the $C_1$-only model), $M_2$ operates in deep triode with $V_{SD2} = 0$, clamping $V_X(t) = V_{DD} = 3.000\ \mathrm{V}$ for $t > 0$.

For $0 \le V_Y < 2.2\ \mathrm{V}$, diode-connected $M_3$ is saturated ($V_{SG3} - |V_{Tp}| = 2.2 - V_Y$) and $M_1$ is in triode ($V_{GS1} - V_{Tn} = 2.3\ \mathrm{V} > V_Y$). With $\beta_{n,p} = \mu_{n,p}C_{ox}(W/L)$ ($\beta_n/\beta_p = 350/100 = 3.5$ for identical dimensions) and Table 2.1 channel-length modulation ($\lambda_n = 0.1\ \mathrm{V}^{-1}$, $\lambda_p = 0.2\ \mathrm{V}^{-1}$), KCL at node $Y$ gives

$$C_1\frac{dV_Y}{dt} = \frac{\beta_p}{2}(2.2 - V_Y)^2\left[1 + \lambda_p(3 - V_Y)\right] - \beta_n\left(2.3V_Y - \frac{1}{2}V_Y^2\right)(1 + \lambda_n V_Y).$$

Thus $V_Y(t)$ charges monotonically and concave-downward from $0\ \mathrm{V}$ to the equilibrium root $V_Y(\infty) \approx 0.343\ \mathrm{V}$ (or $0.250\ \mathrm{V}$ if $\lambda_n = \lambda_p = 0$ is used for hand estimation). In the representative example ($W/L = 20$, $\beta_n = 2.68\ \mathrm{mA/V^2}$, $C_1 = 1\ \mathrm{pF}$), $V_Y(0.25\ \mathrm{ns}) = 0.300\ \mathrm{V}$ and $V_Y(0.50\ \mathrm{ns}) = 0.337\ \mathrm{V}$.

![Transient voltages at X and Y](/q/R270/solution-waveforms.svg)

## Grading notes

+2: Identifies $C_1$ between the shared PMOS gate (node $Y$) and ground ($V_Y(0^+) = 0\ \mathrm{V}$), shows unloaded conducting $M_2$ holding $V_X = V_{DD} = 3\ \mathrm{V}$ (or rapidly charging parasitic $C_X$ to $V_{DD}$), and sketches $V_Y(t)$ rising monotonically from $0\ \mathrm{V}$ to the $M_3$-saturation / $M_1$-triode equilibrium ($\approx 0.343\ \mathrm{V}$ with Table 2.1 $\lambda$, or $\approx 0.250\ \mathrm{V}$ under an explicit $\lambda = 0$ hand approximation). +1: Correct gate connection and final levels ($V_X = V_{DD}$, low $V_Y$ balance), but incomplete transient shape or missing operating-region justification. 0: Only an isolated correct observation (such as $V_Y(0) = 0\ \mathrm{V}$ or steady-state KCL alone). −2: Treats $C_1$ as connected to the transistor bulk / n-well and derives junction-charging waveforms from that connection, reverses channel current directions, or lets $V_X$ settle at an intermediate mirror voltage despite zero dc load at $X$.
