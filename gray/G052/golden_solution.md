# Golden Solution - G052

## Reference answer

Use the standard SiO2 value $\varepsilon_{ox}=3.9\varepsilon_0$. With $t_{ox}=42\ \text{\AA}=4.2\times10^{-9}\ \mathrm m$,
$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=8.22\ \mathrm{fF/\mu m^2},
\qquad
k'=\mu_n C_{ox}=247\ \mathrm{\mu A/V^2}.
$$
Since $V_{BS}=0$, no body-effect correction is needed for this calculation. The effective channel length is
$$
L_{\mathrm{eff}}=L-2L_d=0.20-2(0.01)=0.18\ \mu\mathrm m,
\qquad \frac{W}{L_{\mathrm{eff}}}=5.
$$

Using the square-law saturation model without retaining the small-signal channel-length-modulation factor in the $g_m$ extraction,
$$
g_m=\sqrt{2k'(W/L_{\mathrm{eff}})I_D}
=\sqrt{2(247\ \mathrm{\mu A/V^2})(5)(100\ \mathrm{\mu A})}
=497\ \mathrm{\mu A/V}\approx0.50\ \mathrm{mA/V}.
$$
Then $V_{ov}=2I_D/g_m\approx0.40\ \mathrm V$, and $V_{DS}=1\ \mathrm V>V_{ov}$, confirming saturation.

The channel-length-modulation parameter and output resistance are
$$
\lambda=\frac{|dX_d/dV_{DS}|}{L_{\mathrm{eff}}}
=\frac{0.028}{0.18}=0.156\ \mathrm{V^{-1}},
\qquad
r_o=\frac{1}{\lambda I_D}\approx64\ \mathrm{k\Omega}.
$$
If the finite-bias numerator $1+\lambda V_{DS}$ is retained, $r_o\approx74\ \mathrm{k\Omega}$.

In saturation, the channel-charge contribution is $\tfrac23WL_{\mathrm{eff}}C_{ox}$ to $C_{gs}$ and zero to $C_{gd}$ in the usual Meyer partition. The overlap on each side is $WC_{ol}$:
$$
WC_{ol}=(0.9)(0.36)=0.324\ \mathrm{fF},
$$
$$
C_{gs}=\frac23(0.9)(0.18)(8.22)+0.324
=1.21\ \mathrm{fF},
\qquad
C_{gd}=0.324\ \mathrm{fF}\approx0.32\ \mathrm{fF}.
$$

## Grading notes

- Award a total of +2 when all four quantities are correct. The standard ranges are $g_m=470$–$560\ \mathrm{\mu A/V}$, $r_o=58$–$78\ \mathrm{k\Omega}$, $C_{gs}=1.10$–$1.35\ \mathrm{fF}$ with overlap included, and $C_{gd}=0.30$–$0.35\ \mathrm{fF}$.
- Award +1 when exactly three quantities are correct. Examples are omitting the $C_{gs}$ overlap term and obtaining about $0.89\ \mathrm{fF}$, or using $WL_dC_{ox}$ in place of the specified overlap capacitance and obtaining $C_{gd}\approx0.07\ \mathrm{fF}$, provided the other three quantities are correct.
- Award 0 when exactly two quantities are correct.
- Assign a score of −2 if the answer presents any of the following as correct.
    - Use of triode equations even though $V_{DS}>V_{ov}$.
    - $C_{gs}=WLC_{ox}$ with $C_{gd}$ also including half the channel capacitance.
    - $r_o=1/(\lambda I_D)\approx357\ \mathrm{k\Omega}$ from taking $\lambda=0.028\ \mathrm{V^{-1}}$ without dividing the tabulated rate by the channel length.
    - Results that are off by orders of magnitude because of unit errors.
- The drawn channel length $L=0.20\ \mathrm{\mu m}$ may be used as $L_{\mathrm{eff}}$. With this length and the approximation omitting $1+\lambda V_{DS}$, $g_m\approx471\ \mathrm{\mu A/V}$, $r_o\approx71\ \mathrm{k\Omega}$, and $C_{gs}\approx1.31\ \mathrm{fF}$. Both conventions for the $1+\lambda V_{DS}$ factor are acceptable.
- Accept $r_o\approx81.4\ \mathrm{k\Omega}$ as a special case when the solution explicitly uses the drawn length as $L_{\mathrm{eff}}=0.20\ \mathrm{\mu m}$, obtains $\lambda=(0.028\ \mathrm{\mu m/V})/(0.20\ \mathrm{\mu m})=0.14\ \mathrm{V^{-1}}$, and retains the factor in $r_o=(1+\lambda V_{DS})/(\lambda I_D)$.
