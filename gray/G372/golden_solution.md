# Golden Solution - G372

## Reference answer

$F \approx 3.95$–$4.03$, i.e. $\mathrm{NF} \approx 6.0\ \mathrm{dB}$ (standard unity-gain approximation: $F = 3.95$, $\mathrm{NF} = 5.97\ \mathrm{dB}$; exact small-signal analysis: $F = 4.03$, $\mathrm{NF} = 6.06\ \mathrm{dB}$).

- Assume both transistors operate in the forward-active region with $r_{b1} = r_{b2} = 0$ and $r_{o1}, r_{o2} \to \infty$. At $I_{C1} = I_{C2} = 1\ \mathrm{mA}$ and $V_T = kT/q = 26\ \mathrm{mV}$, $g_{m1} = g_{m2} = I_C/V_T \approx 38.46\ \mathrm{mS}$ ($1/(2g_m) = 13\ \Omega$) and $I_{B1} = I_{B2} = I_C/\beta = 10\ \mu\mathrm{A}$.
- The common-base equivalent input noise generators at the emitter of $Q_1$ equal its common-emitter generators:
  $$\frac{\overline{v_{i1}^2}}{\Delta f} = \frac{2qI_{C1}}{g_{m1}^2} \approx 4kT\,\frac{1}{2g_{m1}} = 4kT(13\ \Omega) = 2.16\times10^{-19}\ \mathrm{V^2/Hz}, \qquad \frac{\overline{i_{i1}^2}}{\Delta f} = 2q\left(I_{B1} + \frac{I_{C1}}{\beta_1^2}\right) = 3.232\times10^{-24}\ \mathrm{A^2/Hz}.$$
- Because the common-base current gain is $\approx 1$, every noise current at $Q_1$'s collector node is referred to the emitter input nearly unchanged: the 5-kΩ load thermal noise ($4kT/R_L = 3.32\times10^{-24}\ \mathrm{A^2/Hz}$) and $Q_2$'s input noise current ($2q(I_{B2} + I_{C2}/\beta_2^2) = 3.232\times10^{-24}\ \mathrm{A^2/Hz}$); $Q_2$'s input noise voltage across $R_L = 5\ \mathrm{k\Omega}$ yields only $\overline{v_{i2}^2}/(R_L^2\,\Delta f) = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$ and is negligible in the uncorrelated approximation.
- Total equivalent input noise current PSD (unity-gain, uncorrelated approximation):
  $$\frac{\overline{i_i^2}}{\Delta f} = 2q(10 + 0.1 + 10 + 0.1)\ \mu\mathrm{A} + 3.32\times10^{-24}\ \mathrm{A^2/Hz} = 6.464\times10^{-24} + 3.32\times10^{-24} = 9.784\times10^{-24}\ \mathrm{A^2/Hz},$$
  plus $\overline{v_{i1}^2}/(R_S^2\,\Delta f) = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$ gives $9.793\times10^{-24}\ \mathrm{A^2/Hz}$.
- With source noise current PSD $4kT/R_S = 3.32\times10^{-24}\ \mathrm{A^2/Hz}$:
  $$F = 1 + \frac{9.793\times10^{-24}}{3.32\times10^{-24}} = 3.95 \implies \mathrm{NF} = 10\log_{10}(3.950) = 5.97\ \mathrm{dB} \approx 6.0\ \mathrm{dB}.$$
- Exact small-signal nodal analysis (retaining the full CB current transfer ratio $A_{i1} = \alpha_1 R_S/(R_S + r_{e1}) = 1/(1/\alpha_1 + 1/(g_{m1}R_S)) = 1/1.0152$, so $1/A_{i1}^2 = 1.0306$, together with the exact $v_i$–$i_i$ correlation of $Q_1$ and $Q_2$) gives $F = 4.033 \approx 4.03$, $\mathrm{NF} = 6.06\ \mathrm{dB}$.

## Grading notes

+2: $\mathrm{NF}$ in $5.8$–$6.2\ \mathrm{dB}$ ($F \approx 3.8$–$4.2$), with $Q_1$'s common-base noise generators properly included and both the 5-kΩ load thermal noise and $Q_2$'s base-current shot noise referred to the emitter input with unity (or exact $\approx \alpha R_S/(R_S+r_{e1})$) current gain. +1: correct noise model and referral method with a minor arithmetic/rounding slip (error $< 0.4\ \mathrm{dB}$ outside the $+2$ range) or an incomplete derivation of secondary terms. 0: either $Q_2$'s noise or the 5-kΩ load noise omitted ($\mathrm{NF} \approx 4.7$–$4.8\ \mathrm{dB}$) with otherwise correct analysis. −2 (asserted as fact): claiming that the load and $Q_2$ noise are suppressed by a large current gain (such as $\beta^2$), setting $\overline{i_{i1}^2}/\Delta f = 2qI_{C1}$, or claiming that the common-base stage is noiseless at its input.
