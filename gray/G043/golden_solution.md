# Golden Solution - G043

## Reference answer

In saturation, $r_o=L_{\mathrm{eff}}/(I_D\,dX_d/dV_{DS})$. Approximate the depletion-width slope as common at the same drain bias in the same process, and take $L_{\mathrm{eff}}\simeq L_{\mathrm{drwn}}-2L_d$ for the length ratio. With $L_d=0.3\ \mu\mathrm m$,
$$
r_{o2}\simeq r_{o1}\frac{I_{D1}}{I_{D2}}
 \frac{L_{\mathrm{drwn},2}-2L_d}{L_{\mathrm{drwn},1}-2L_d}
=(5\ \mathrm{M}\Omega)\frac{10}{30}\frac{11.4}{6.4}=2.97\ \mathrm{M}\Omega.
$$
Estimating $X_d$ in both lengths gives about $3.1\ \mathrm{M}\Omega$ with the common-slope approximation.

## Grading notes

+2: 2.8–3.2 MΩ from $r_o \propto L_{\text{eff}}/I_D$ with the same $dX_d/dV_{DS}$ (lateral diffusion subtracted, $X_d$ optional; drawn lengths used directly give 2.86 MΩ, acceptable if the approximation is stated). +1: correct scaling with a small slip giving a value just outside the range. 0: correct scaling with current but length ratio inverted or omitted (dropping the ratio gives ≈ 1.7 MΩ), with otherwise sound reasoning. −2 (asserted as fact): $r_o$ increasing with current, independent of channel length, scaling with $W$, or a result such as 15 MΩ or 8.6 MΩ from wrong scaling.
