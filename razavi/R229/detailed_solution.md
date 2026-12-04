# Detailed solution - R229

### Fix the divider from the nominal current

The gate draws no DC current, and the source is grounded. Let $\beta_{300}=(\mu_n C_{ox})_{300}(W/L)_1=(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2}$. Saturation with $\lambda=0$ and the given mobility law give
$$
V_{GS}=\alpha V_{DD},\qquad \alpha=\frac{R_2}{R_1+R_2},\qquad
I_{out}=\frac{\beta_{300}}{2}\left(\frac{T}{300\ \mathrm{K}}\right)^{-3/2}(\alpha V_{DD}-V_{TH})^2.
$$

At the nominal point, invert the square law using the positive overdrive to obtain the fixed divider ratio:
$$
\alpha=\frac{V_{TH,0}+\sqrt{2I_{out,0}/\beta_{300}}}{V_{DD,0}}
=\frac{0.7\ \mathrm{V}+\sqrt{2(0.5\ \mathrm{mA})/(13.4\ \mathrm{mA/V^2})}}{3\ \mathrm{V}}
=0.324393.
$$

### Evaluate the voltage corners at 370 K

All four corners have positive overdrive. At fixed temperature the square law is increasing in $V_{DD}$ and decreasing in $V_{TH}$, so the extreme currents occur at opposite voltage corners. The heating multiplies the current by $(370/300)^{-3/2}=0.730095$. At the low-current corner,
$$
I_{out}=\frac{13.4\ \mathrm{mA/V^2}}{2}(0.730095)
\left[(0.324393)(2.7\ \mathrm{V})-0.75\ \mathrm{V}\right]^2
=0.07749\ \mathrm{mA}.
$$

| $V_{DD}$ (V) | $V_{TH}$ (V) | Overdrive (V) | $I_{out}$ (mA) | Change from nominal (%) |
|---|---|---|---|---|
| 2.7 | 0.75 | 0.12586 | 0.07749 | −84.50 |
| 2.7 | 0.65 | 0.22586 | 0.24954 | −50.09 |
| 3.3 | 0.75 | 0.32050 | 0.50246 | +0.49 |
| 3.3 | 0.65 | 0.42050 | 0.86493 | +72.99 |

The low-current corner has the largest absolute change, $0.07749-0.50000=-0.42251\ \mathrm{mA}$. Saturation is given. To satisfy it across all these corners, the drain voltage must meet $V_{DS}\ge V_{ov}$, with the largest required $V_{ov}$ about $0.421\ \mathrm{V}$. The direct square-law calculation retains the quadratic dependence on overdrive and the multiplicative temperature factor.

If $T$ were instead an independent sweep over $300$–$370\ \mathrm{K}$, the upper current bound would occur at $300\ \mathrm{K}$ and be $0.86493/0.730095=1.18468\ \mathrm{mA}$ ($+136.9\%$). The result above uses the stated change to $370\ \mathrm{K}$.
