# Golden Solution - R673

## Reference answer

- Strong inversion (in saturation, neglecting channel-length modulation): $g_m/I_D = \dfrac{2}{V_{GS}-V_{TH}} = \sqrt{\dfrac{2\mu C_{ox}(W/L)}{I_D}}$, falling as $1/\sqrt{I_D}$.
- Subthreshold: $g_m/I_D = \dfrac{1}{\zeta V_T}$, constant: ≈ 26 V⁻¹ for $\zeta = 1.5$ at 300 K, and at most $1/V_T \approx 39\ \mathrm{V^{-1}}$.
- They are equal when $V_{GS}-V_{TH} = 2\zeta V_T$, i.e. at $I_D = \tfrac12\mu C_{ox}\frac{W}{L}(2\zeta V_T)^2 = 2\mu C_{ox}\dfrac{W}{L}(\zeta V_T)^2$.
- Example: NMOS with $\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$, $\zeta = 1.5$, $T = 300\ \mathrm{K}$ gives an overdrive ≈ 78 mV and $I_D \approx 0.40\ \mu\mathrm{A} \times (W/L)$; with $\zeta = 1$, $0.18\ \mu\mathrm{A} \times (W/L)$.
- Remark: below this current the square law would predict a $g_m/I_D$ larger than the subthreshold value, which is not physical. The real $g_m/I_D$ levels off at $1/(\zeta V_T)$ in weak inversion. The crossing therefore marks, roughly, the moderate-inversion boundary. The highest $g_m$ per unit current is obtained in subthreshold, at the cost of a large $W/L$ (capacitance) and low speed.

## Grading notes

- +2: strong-inversion $g_m/I_D = 2/(V_{GS}-V_{TH})$ (or $\sqrt{2\mu C_{ox}(W/L)/I_D}$); subthreshold $g_m/I_D = 1/(\zeta V_T)$; and the crossing drain current $I_D = 2\mu C_{ox}(W/L)(\zeta V_T)^2$ (corresponding to $V_{GS}-V_{TH} = 2\zeta V_T$). Using $n$ instead of $\zeta$ is fine.
- +1: both $g_m/I_D$ expressions right, but the crossing is given only as the overdrive condition $V_{GS}-V_{TH} = 2\zeta V_T$ (without solving for $I_D$), or $\zeta$ is set to $1$ instead of kept symbolic (yielding $1/V_T$ and $I_D = 2\mu C_{ox}(W/L)V_T^2$).
- 0: both $g_m/I_D$ expressions right, but the crossing drain current is wrong due to an algebra slip (e.g., forgetting to square the factor of $2$ in $2\zeta V_T$ or dropping the $\frac12$ in the square law).
- −2 (asserted as fact): strong-inversion $g_m/I_D = 1/(V_{GS}-V_{TH})$ or $\propto\sqrt{I_D}$; a subthreshold $g_m/I_D$ that depends on $I_D$; or a crossing derived from such errors.
