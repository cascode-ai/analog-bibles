# Golden Solution - R157

## Reference answer

Because drain voltages and load resistance are unspecified, we follow Section 4.2.2 using an ideal tail current source $I_{SS}$ and the $\lambda=0$ saturation square-law model. From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$ and $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$. Let $\Delta V=V_{in1}-V_{in2}$, $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$ and $K=4I_{SS}/\beta$. At 50 mV, $|\Delta V|<\sqrt{2I_{SS}/\beta}\approx386\ \mathrm{mV}$, so the equivalent transconductance $G_m=\partial(I_{D1}-I_{D2})/\partial(V_{in1}-V_{in2})$ obtained from the two-device saturation large-signal relation is

$$
G_m=\frac{\partial}{\partial\Delta V}
\left(\frac{\beta}{2}\Delta V\sqrt{K-\Delta V^2}\right)
=\frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}}
\approx3.61\ \mathrm{mS}.
$$

The equilibrium value is $G_m(0)=\sqrt{\beta I_{SS}}\approx3.66\ \mathrm{mS}$, so the drop is about 1.3%.

## Grading notes

- +2 for 3.61 mS within $\pm2\%$, obtained from the derivative of the large-signal relation or an equivalent local small-signal calculation at the 50 mV bias.
- +1 for giving the equilibrium value 3.66 mS while noting that the 50 mV imbalance reduces it slightly, or for a numerical slip within $\pm5\%$.
- 0 for the correct formula with incorrect numerical results outside those criteria.
- −2 for asserting that the pair's $G_m$ equals the single-device $g_m$ at full tail current (5.18 mS), drops substantially (for example below 3 mS), or increases with the imbalance.
