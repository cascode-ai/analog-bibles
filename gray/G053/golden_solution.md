# Golden Solution - G053

## Reference answer

Use the saturation square-law model, with channel-length modulation applied as a local correction for $r_o$.

### Geometry and oxide capacitance

The source and drain each extend $L_d$ under the gate. With the oxide permittivity $\varepsilon_{ox}\approx3.45\times10^{-11}\ \mathrm{F/m}$ and $t_{ox}=25\ \text{Å}=2.5\ \mathrm{nm}$,
$$
L_{\mathrm{eff}}=L-2L_d=0.090\ \mu\mathrm m,\qquad
\frac{W}{L_{\mathrm{eff}}}=5.56,\qquad
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}\approx13.8\ \mathrm{fF}/\mu\mathrm m^2.
$$
Here $C_{ox}$ is the oxide capacitance per unit area, and $k'=\mu_nC_{ox}\approx539\ \mu\mathrm{A}/\mathrm V^2$.

### Transconductance and output resistance

For $V_{ov}=V_{GS}-V_T$ at the given body bias, the saturation current used for $g_m$ is $I_D=\tfrac12 k'(W/L_{\mathrm{eff}})V_{ov}^2$. Thus
$$
g_m=\sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D}
\approx0.77\ \mathrm{mA/V},\qquad
V_{ov}=\frac{2I_D}{g_m}\approx0.26\ \mathrm V< V_{DS}=1\ \mathrm V.
$$
As the drain depletion region widens, it shortens the channel and increases $I_D$. In the local approximation,
$$
\lambda=\frac{\left|dX_d/dV_{DS}\right|}{L_{\mathrm{eff}}}
=\frac{0.06\ \mu\mathrm m/\mathrm V}{0.090\ \mu\mathrm m}
\approx0.67\ \mathrm{V^{-1}},\qquad
r_o\approx\frac{1}{\lambda I_D}\approx15\ \mathrm{k\Omega}.
$$

An accepted alternative uses $I_D=\tfrac12 k'(W/L_{\mathrm{eff}})V_{ov}^2(1+\lambda V_{DS})$ throughout. This gives $V_{ov}\approx0.20\ \mathrm V$, $g_m=2I_D/V_{ov}\approx1.0\ \mathrm{mA/V}$, and $r_o=(1+\lambda V_{DS})/(\lambda I_D)\approx25\ \mathrm{k\Omega}$.

### Gate capacitances and leakage

In saturation the intrinsic channel contributes $\tfrac23 WL_{\mathrm{eff}}C_{ox}$ to $C_{gs}$ and zero to $C_{gd}$. The overlap on each side is $WC_{ol}=0.05\ \mathrm{fF}$, so
$$
C_{gs}=\frac23 WL_{\mathrm{eff}}C_{ox}+WC_{ol}\approx0.46\ \mathrm{fF},
\qquad C_{gd}=WC_{ol}=0.05\ \mathrm{fF}.
$$
Using the gate area $WL$,
$$
I_G=J_GWL=(1.2\ \mathrm{nA}/\mu\mathrm m^2)(0.050\ \mu\mathrm m^2)
=60\ \mathrm{pA}.
$$
Using the effective channel area $WL_{\mathrm{eff}}$ gives $54\ \mathrm{pA}$.

## Grading notes

- +2 points for all five quantities within the accepted values. Accept $g_m=0.73$–$0.82\ \mathrm{mA/V}$ with $r_o=14$–$17\ \mathrm{k\Omega}$, or, with the stated and consistently applied $(1+\lambda V_{DS})$ convention, $g_m=0.95$–$1.05\ \mathrm{mA/V}$ with $r_o=24$–$26\ \mathrm{k\Omega}$. Accept $C_{gs}=0.42$–$0.53\ \mathrm{fF}$ (the drawn length $L$ is also acceptable), $C_{gd}=0.05\ \mathrm{fF}$, and $I_G=50$–$65\ \mathrm{pA}$.
- +1 point for four correct quantities when the fifth has a simple omission or calculation slip, such as omitting overlap from $C_{gs}$ or making an arithmetic slip when using the channel area for $I_G$.
- 0 points if about half the quantities are correct, or if the fifth is given using an incorrect model. For example, giving $C_{gd}\approx0.26\ \mathrm{fF}$ by including one-third of the channel capacitance earns 0 points even if $0.05\ \mathrm{fF}$ is offered as an alternative.
- −2 points if the answer asserts any of these errors. It gives $I_G$ with a unit error of a factor of $10^3$ or more (e.g., $60\ \mathrm{nA}$ or $0.06\ \mathrm A$), uses triode-region equations, treats $\lambda$ as $0.06\ \mathrm{V^{-1}}$ (giving $r_o\approx167\ \mathrm{k\Omega}$), or includes the full $WLC_{ox}$ in $C_{gs}$ while also assigning part of it to $C_{gd}$.
