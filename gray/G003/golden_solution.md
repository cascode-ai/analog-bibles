# Golden Solution - G003

## Reference answer

Take $V_D$ positive for forward bias and let $A$ be the junction area. The depletion-region voltage of the planar abrupt junction is $\psi_0-V_D$.

$$V_T=\frac{kT}{q},\qquad \psi_0=V_T\ln\frac{N_A N_D}{n_i^2}=(0.026\ \mathrm V)\ln(3.556\times10^{12})\approx0.751\ \mathrm V.$$

$$
 C_j(V_D)=A\sqrt{\frac{q\epsilon_{Si}N_A N_D}{2(N_A+N_D)(\psi_0-V_D)}}
 =\frac{C_{j0}}{\sqrt{1-V_D/\psi_0}},\qquad C_{j0}=C_j(0).
 $$

For $A=2\times10^{-5}\ \mathrm{cm^2}$, the depletion capacitances at $V_D=0,-5,+0.3\ \mathrm V$ are $0.573,\ 0.207,\ 0.739\ \mathrm{pF}$, respectively.

## Grading notes

+2: three values within ±4% (0.573, 0.207, 0.739 pF). +1: one value off through an arithmetic slip, or the forward-bias value given with a correct remark only. 0: $C_{j0}$ right but the bias dependence wrong in one case. -2 (asserted as fact): forward bias decreasing the capacitance, a graded-junction exponent (1/3) used without reason giving clearly different values, or $C_{j0}$ off by a factor from a formula error (e.g. using only $N_D$, or missing the factor 2).
