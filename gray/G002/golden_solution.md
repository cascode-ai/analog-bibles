# Golden Solution - G002

## Reference answer

Use the planar abrupt-junction depletion approximation. $W_1$ and $W_2$ are the p- and n-side depletion depths and $V_j$ is the depletion-region voltage.

$$V_T=\frac{kT}{q},\qquad \psi_0=V_T\ln\frac{N_A N_D}{n_i^2}=(0.026\ \mathrm V)\ln(3.556\times10^{12})\approx0.751\ \mathrm V.$$

$$
 W_1=\sqrt{\frac{2\epsilon_{Si}V_j}{qN_A(1+N_A/N_D)}},\qquad
 W_2=\frac{N_A}{N_D}W_1,\qquad
 |\mathcal E_{\max}|=\frac{qN_AW_1}{\epsilon_{Si}}.
 $$

Take $V_D$ positive for forward bias, so $V_j=\psi_0-V_D$. The built-in potential is 0.751 V in both cases.

| Bias | Depletion-region voltage (V) | p side (µm) | n side (µm) | Peak field (V/cm) |
|---|---:|---:|---:|---:|
| Zero | 0.751 | 0.336 | 0.0269 | 4.14×10⁴ |
| 0.3 V forward | 0.451 | 0.261 | 0.0208 | 3.21×10⁴ |

## Grading notes

+2: $\psi_0$ in 0.74–0.76 V and all six values within ±4% (zero bias: 0.336 µm, 0.027 µm, 4.14×10⁴ V/cm; forward: 0.261 µm, 0.021 µm, 3.21×10⁴ V/cm). +1: one case fully right and the other with a single slip. 0: one case right and the other wrong or missing. -2 (asserted as fact): forward bias added to $\psi_0$ (widening the depletion region), widths swapped between the p and n sides, or a formula error (missing factor 2, average field reported as maximum).
