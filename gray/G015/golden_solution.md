# Golden Solution - G015

## Reference answer

$f_T\approx4.13$ MHz and the stored minority-hole charge is $Q_B\approx19.2$ pC.

Use a uniform, diffusion-dominated base. The triangular excess-hole profile gives $\tau_F=W_B^2/(2D_p)=(10^{-3}\ \mathrm{cm})^2/[2(13\ \mathrm{cm^2/s})]=38.46$ ns. At $V_T=26$ mV, $g_m=|I_C|/V_T=19.2$ mA/V.

- With $C_\mu$ neglected, $f_T=[2\pi(\tau_F+C_{je}/g_m)]^{-1}$, where $C_{je}/g_m=0.104$ ns.
- The stored charge is $Q_B=\tau_F|I_C|=(38.46\ \mathrm{ns})(0.5\ \mathrm{mA})=19.2$ pC.

## Grading notes

+2: $f_T$ in 3.9–4.3 MHz and $Q_B$ in 18–20 pC, using $\tau_F = W_B^2/(2D_p)$. +1: one of the two values with a slip, or $C_{je}$ term omitted with $f_T \approx 4.14$ MHz (negligible difference, fine). 0: one of the two quantities right and the other wrong or missing. -2 (asserted as fact): $\tau_F = W_B^2/D_p$ (giving ≈ 2.07 MHz and 38.5 pC), $f_T$ computed from $C_{je}$ alone (≈ 1.5 GHz), or unit errors of orders of magnitude.
