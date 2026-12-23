# Golden Solution - R642

## Reference answer

$(W/L)_{3,4} \approx 6.26$ (or $6.25$ using unrounded $R = 2/g_{m1,2} \approx 546.4\ \Omega$; e.g., $W \approx 3.13\ \mu\mathrm{m}$ for $L = 0.5\ \mu\mathrm{m}$).

Derivation:
- With $R = 546\ \Omega$ and $I_{D3} = I_{D4} = I_T/2 = 0.5\ \mathrm{mA}$, $g_{m3,4} = 0.5/R = 0.5/(546\ \Omega) \approx 0.916\ \mathrm{mS}$ (unrounded $0.9158\ \mathrm{mS}$).
- Assuming $M_3$ and $M_4$ operate in saturation (ensured at DC balance since cross-coupling sets $V_{G3} = V_{D4} = V_{D3}$, i.e., $V_{DG} = 0$, provided $V_{DD}$ has adequate headroom) with $\lambda = 0$, inverting $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ gives
  $$\left(\frac{W}{L}\right)_{3,4} = \frac{g_{m3,4}^2}{2\mu_nC_{ox}I_D} = \frac{1}{4\mu_nC_{ox}I_TR^2} = \frac{(0.5/546\ \Omega)^2}{2(134\ \mu\mathrm{A/V^2})(0.5\ \mathrm{mA})} \approx 6.26.$$
- Check: at $I_D = 0.5\ \mathrm{mA}$ per device, $(W/L)_{1,2} = 100$ gives $g_{m1,2} = 3.66\ \mathrm{mS}$ and $2/g_{m1,2} = 546.4\ \Omega \approx R$ ($g_{m1,2}R \approx 2$). Because $g_m \propto \sqrt{W/L}$ at fixed current, a quarter of $g_{m1,2}$ needs $1/16$ of the aspect ratio: $100/16 = 6.25$ (within $0.13\%$ of $6.26$, the difference coming solely from rounding $R$ to $546\ \Omega$).

## Grading notes

+2: $(W/L)_{3,4} \approx 6.26$ or $6.25$ ($\pm 5\%$; or equivalent $W \approx 3.13\ \mu\mathrm{m}$ / $3.1\ \mu\mathrm{m}$ for $L = 0.5\ \mu\mathrm{m}$) derived from $g_{m3,4} = 0.5/R$ and the square-law relation with $I_D = I_T/2$ (or via exact scaling $(W/L)_{1,2}/16$). +1: correct method ($g_{m3,4} = 0.5/R$ and square-law relation at $I_D = I_T/2$) with an isolated numerical slip (other than the conceptual errors listed for −2). 0: correct $g_{m3,4} \approx 0.916\ \mathrm{mS}$ without finding the aspect ratio. −2 (asserted as fact): using the full $I_T$ per device ($\approx 3.13$), using a wrong $g_m$ formula such as $g_m = \mu_nC_{ox}(W/L)I_D$ or omitting the factor of 2 in $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$, or assuming an overdrive voltage not given in the problem.
