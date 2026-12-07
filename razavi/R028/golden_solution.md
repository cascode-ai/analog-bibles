# Reference answer - R028

## Reference answer


The MOS source, body and both capacitor lower plates are grounded. With ideal capacitors, negligible gate leakage and a compliant current source,

$$V_G=3\,\mathrm V+\frac{I_1t}{C_2},\quad V_X(0)=1\,\mathrm V,\quad
I_X=I_1+I_D=-C_1\dot V_X.$$

Define $\beta=\mu_nC_{ox}(W/L)$ and use $\lambda=0.1\,\mathrm{V^{-1}}$. The NMOS starts and stays in triode while $V_X\ge0$:

$$I_D=\beta[(V_G-0.7\,\mathrm V)V_X-V_X^2/2](1+\lambda V_X).$$

$V_X$ falls immediately, with $I_X(0)=I_1+(1.98\,\mathrm{V^2})\beta$. At the first $V_X=0$, the channel current vanishes and $I_X=I_1$. The shape of $I_X$ before that point depends on the competition between the rising gate voltage and falling drain voltage.

For $I_1=0.1\,\mathrm{mA}$, $\beta=1\,\mathrm{mA/V^2}$ and $C_1=C_2=1\,\mathrm{pF}$, the example current decreases from $2.08\,\mathrm{mA}$ to $0.10\,\mathrm{mA}$ at $t_0\approx1.403\,\mathrm{ns}$. The waveforms after $t_0$ require a junction model and the source's compliance characteristic.

![Voltage](/q/R028/solution-voltage.svg)

![Total branch current](/q/R028/solution-current.svg)

![Zoom of the same current near the zero crossing](/q/R028/solution-current-tail.svg)

## Grading notes

- +2 for both waveforms consistent with the stated parameters, the gate ramp from 3 V, the total current $I_1+I_D$, the initial triode region and the model limits. Accept a different current shape when it follows from the chosen parameters.
- +1 for the correct mechanism with one missing condition.
- 0 for incomplete KCL or an incorrect initial region.
- −2 for claiming a floating circuit, showing a delay before the transistor conducts, or imposing an unconditional negative-voltage clamp.
