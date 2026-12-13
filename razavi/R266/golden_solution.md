# Golden Solution - R266

## Reference answer

Both waveforms are horizontal. $V_X=V_{DD}$ because the current into diode-connected $M_2$ returns to X through $C_1$. Its source touches only the other plate of $C_1$, so the left $R_1$ carries zero current when gate and body-junction currents are neglected.

For the right branch, use the square-law model with $\lambda\approx0$ and $\beta=\mu_n C_{\rm ox}(W/L)$. With $u=V_{DD}-V_{T0}=2.3\,\mathrm V$, the constant $V_Y$ is determined by $(V_{DD}-V_Y)/R_1=I_{D1}$:

- Saturation: $V_Y=V_{DD}-R_1\beta u^2/2$ if this value is at least $u$, equivalently $R_1\beta\le0.26465\,\mathrm{V^{-1}}$ at the stated supply and threshold.
- Triode: solve $(V_{DD}-V_Y)/R_1=\beta(uV_Y-V_Y^2/2)$ for $0\le V_Y<u$. With $R_1=10\,\mathrm{k\Omega}$ and $\beta=2.68\,\mathrm{mA/V^2}$, $V_Y=48.4\,\mathrm{mV}$.

![Constant Vₓ and Vᵧ versus time](/q/R266/solution-waveforms.svg)

## Grading notes

- +2: explains the circulating current and draws horizontal $V_X=V_{DD}$ and $V_Y$ at the load-line value. Either operating region is valid with its stated condition.
- +1: gives both flat waveforms but omits the reason that the left resistor draws no current.
- 0: recognizes possible internal capacitor discharge but varies $V_X$.
- −2: grounds the source of $M_2$, makes $V_X$ track the capacitor voltage, or draws a transient in $V_Y$ from the internal discharge loop.
