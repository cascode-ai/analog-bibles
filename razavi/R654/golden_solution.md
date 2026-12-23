# Golden Solution - R654

## Reference answer

$K_{VCO}$ may vary by at most a factor of $(1.5/1)^2 = 2.25$: $K_{VCO,max}/K_{VCO,min} \le 2.25$, i.e., between $\omega_{LPF}/(9K_{PD})$ ($\zeta = 1.5$) and $\omega_{LPF}/(4K_{PD})$ ($\zeta = 1$).
- About the midpoint of the range this is $\pm 5/13 \approx \pm 38.5\%$ (about $\pm 38\%$, i.e., $1.625K_{min} \pm 0.625K_{min}$).
- Relative to the $\zeta = 1$ value, $K_{VCO}$ may drop by $5/9 \approx 55.6\%$ (about $56\%$, to $4/9 \approx 0.444\times$). Relative to the $\zeta = 1.5$ value, it may rise by $125\%$ (to $2.25\times$).

Derivation:
- Using the linearized phase-domain model, the closed-loop transfer function is $H(s) = \dfrac{K_{PD}K_{VCO}}{s^2/\omega_{LPF} + s + K_{PD}K_{VCO}} = \dfrac{\omega_{LPF}K_{PD}K_{VCO}}{s^2 + \omega_{LPF}s + \omega_{LPF}K_{PD}K_{VCO}}$.
- Thus $\omega_n = \sqrt{\omega_{LPF}K_{PD}K_{VCO}}$ and $\zeta = \tfrac{1}{2}\sqrt{\omega_{LPF}/(K_{PD}K_{VCO})} \propto K_{VCO}^{-1/2}$.
- $\zeta = 1$ gives $K_{PD}K_{VCO} = \omega_{LPF}/4$; $\zeta = 1.5$ gives $K_{PD}K_{VCO} = \omega_{LPF}/9$. Their ratio is $9/4 = 2.25$.

## Grading notes

+2: $\zeta \propto 1/\sqrt{K_{VCO}}$ (from $\zeta = \tfrac{1}{2}\sqrt{\omega_{LPF}/(K_{PD}K_{VCO})}$) and the allowed ratio $K_{VCO,max}/K_{VCO,min} = 2.25$ ($9/4$), or the equivalent range $\omega_{LPF}/(9K_{PD}) \le K_{VCO} \le \omega_{LPF}/(4K_{PD})$, or $\pm 38.5\%$ ($\approx \pm 38\%$, exact $\pm 5/13$) about the midpoint (any clearly referenced equivalent percentage, such as $-55.6\%$ / $-56\%$ from $\zeta = 1$ or $+125\%$ from $\zeta = 1.5$, is fine). +1: correct dependence and ratio/range with a slip in converting to a percentage, or quoting a percentage without stating its reference point. 0: correct $\zeta$ formula with the $K_{VCO}$ range/ratio not derived (or with an algebra slip when inverting it, e.g., failing to square $1.5$). −2 (asserted as fact): wrong scaling law such as $\zeta \propto K_{VCO}$, $\zeta \propto \sqrt{K_{VCO}}$, or $\zeta \propto 1/K_{VCO}$ (giving a ratio of $1.5$ or the wrong direction), or $\zeta$ claimed independent of $K_{VCO}$.
