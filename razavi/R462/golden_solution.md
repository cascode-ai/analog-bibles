# Golden Solution - R462

## Reference answer

$\overline{V_{n,in}^2} \approx 8kT\cdot\tfrac23\left(\dfrac{1}{g_{m1}} + \dfrac{g_{m3}}{g_{m1}^2}\right) \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz}$ ($\approx 1.9\times10^{-17}\ \mathrm{V^2/Hz}$), i.e. $\approx 4.36\ \mathrm{nV/\sqrt{Hz}}$ ($\approx 4.4\ \mathrm{nV/\sqrt{Hz}}$); the second stage adds $< 0.1\%$.

- First stage: under the square-law saturation model ($g_m = 2I_D/V_{OV}$), $g_{m1} = g_{m2} = 2.81\ \mathrm{mS}$ gives $1/g_{m1} = 355.9\ \Omega$ and $g_{m3} = g_{m4} = 2(0.5\ \mathrm{mA})/0.25\ \mathrm{V} = 4\ \mathrm{mS}$ gives $g_{m3}/g_{m1}^2 = 506.6\ \Omega$ (unrounded sum $862.5\ \Omega$). With $k = 1.38\times10^{-23}\ \mathrm{J/K}$ and $T = 300\ \mathrm{K}$, $8kT\cdot\tfrac23 = 2.208\times10^{-20}\ \mathrm{J}$, giving $\overline{V_{n,in}^2} = 1.90\times10^{-17}\ \mathrm{V^2/Hz}$ ($4.36\ \mathrm{nV/\sqrt{Hz}}$). The tail device $M_7$ contributes only common-mode noise to first order.
- Second stage: with $g_{m5} = g_{m6} = 2(1\ \mathrm{mA})/0.25\ \mathrm{V} = 8\ \mathrm{mS}$, the noise of $M_5$ and $M_6$ referred to node $Y$ (gate of $M_5$) is $4kT\cdot\tfrac23\,(g_{m5}+g_{m6})/g_{m5}^2 = 2.76\times10^{-18}\ \mathrm{V^2/Hz}$. For a representative first-stage gain estimate (e.g., taking typical $\lambda_p = 0.2\ \mathrm{V^{-1}}$ and $\lambda_n = 0.1\ \mathrm{V^{-1}}$, not given in the problem, so $A_1 = g_{m1}(r_{O2}\parallel r_{O4}) = 18.73$), dividing by $A_1^2 \approx 351$ gives $7.9\times10^{-21}\ \mathrm{V^2/Hz}$ ($0.04\%$ of stage 1; even for $A_1 = 10$ it is only $0.14\%$), which is negligible.
- The NMOS mirror load $M_3$/$M_4$ contributes more than the input pair ($506.6\ \Omega$ vs. $355.9\ \Omega$) because $g_{m3} > g_{m1}$; a larger overdrive for $M_3$/$M_4$ would reduce this contribution.

## Grading notes

- +2: first-stage expression $8kT\gamma(1/g_{m1} + g_{m3}/g_{m1}^2)$ with $\gamma = 2/3$ and $g_{m3} = 4\ \mathrm{mS}$, a final noise value of 4.1–4.6 nV/√Hz ($1.7\times10^{-17}$–$2.1\times10^{-17}\ \mathrm{V^2/Hz}$), and a valid argument that the second stage is negligible (with tail $M_7$ canceling to first order).
- +1: correct expression with a minor arithmetic or rounding slip, or the second stage omitted without comment.
- 0: factor-of-2 error (e.g. $4kT$ instead of $8kT$), only the input-pair term included, or a non-conceptual slip in the load term while the input-pair term is right.
- −2 (asserted as fact): claiming the second stage dominates, weighting the load term as $1/g_{m3}$ instead of $g_{m3}/g_{m1}^2$, or counting the tail $M_7$ as a differential contributor.
