# Golden Solution - G001

## Reference answer

Use the planar abrupt-junction depletion approximation. $W_1$ and $W_2$ are the p- and n-side depletion depths and $V_j$ is the depletion-region voltage.

$$V_T=\frac{kT}{q},\qquad \psi_0=V_T\ln\frac{N_A N_D}{n_i^2}=(0.026\ \mathrm V)\ln(3.556\times10^{12})\approx0.751\ \mathrm V.$$

$$
 W_1=\sqrt{\frac{2\epsilon_{Si}V_j}{qN_A(1+N_A/N_D)}},\qquad
 W_2=\frac{N_A}{N_D}W_1,\qquad
 |\mathcal E_{\max}|=\frac{qN_AW_1}{\epsilon_{Si}}.
 $$

With $V_R=5\ \mathrm V$, $V_j=\psi_0+V_R=5.751\ \mathrm V$. The depths are $W_1\approx0.930\ \mu\mathrm m$ and $W_2\approx0.0744\ \mu\mathrm m$, for about $1.00\ \mu\mathrm m$ in total. The peak field at the metallurgical junction is $1.14\times10^5\ \mathrm{V/cm}$.

## Grading notes

+2: $\psi_0$ in 0.74–0.76 V, $W_1$ in 0.90–0.96 µm, $W_2$ in 0.072–0.077 µm, $|\mathcal{E}_{max}|$ in (1.11–1.17)×10⁵ V/cm. Using $\epsilon = 11.7\epsilon_0$ or $n_i = 1.45\times10^{10}$ is fine within these ranges. +1: all right except one arithmetic slip, or $\psi_0$ computed but neglected in the depletion widths (giving $W_1 \approx 0.87$ µm, $\mathcal{E}_{max} \approx 1.07\times10^5$ V/cm) with that simplification stated. 0: built-in potential right but depletion depths or field wrong through a slip, or only some of the quantities given. -2 (asserted as fact): depletion widths swapped (wider on the heavily doped n side), the factor 2 missing in the width formula, the field computed as $V/W$ (average field) and called the maximum, or values off by an order of magnitude from a unit error.
