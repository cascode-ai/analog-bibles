# Detailed solution - G052

The calculation uses the long-channel square-law model with the effective channel length $L_{\mathrm{eff}}$, the usual Meyer capacitance partition in saturation, and the channel-length-modulation rate supplied in Table 2.5. The given $V_{BS}=0$ means that no body-effect correction is needed. For the oxide capacitance, use the standard textbook value $\varepsilon_{ox}=3.9\varepsilon_0$.

### Step 1 — Convert the oxide data and obtain $k'$

First convert the oxide thickness:
$$
t_{ox}=42\ \text{\AA}=4.2\times10^{-9}\ \mathrm m.
$$
With $\varepsilon_0=8.854\times10^{-12}\ \mathrm{F/m}$,
$$
\varepsilon_{ox}=3.9\varepsilon_0=3.45\times10^{-11}\ \mathrm{F/m}.
$$
Therefore,
$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}
=\frac{3.45\times10^{-11}}{4.2\times10^{-9}}
=8.22\times10^{-3}\ \mathrm{F/m^2}
=8.22\ \mathrm{fF/\mu m^2}.
$$
The process transconductance parameter is
$$
k'=\mu_n C_{ox}
=(0.030\ \mathrm{m^2/V\,s})(8.22\times10^{-3}\ \mathrm{F/m^2})
=2.47\times10^{-4}\ \mathrm{A/V^2}
=247\ \mathrm{\mu A/V^2}.
$$
The substrate doping and threshold-adjust implant are not needed for these four small-signal quantities because $I_D$, $V_{BS}$, and the process data already specify the operating-point model used here.

### Step 2 — Effective length and aspect ratio

The source and drain diffuse under the gate by $L_d$ on both sides, so
$$
L_{\mathrm{eff}}=L-2L_d
=0.20-2(0.01)=0.18\ \mu\mathrm m,
\qquad
\frac{W}{L_{\mathrm{eff}}}=\frac{0.90}{0.18}=5.
$$

### Step 3 — Overdrive and transconductance

For saturation, first use the square-law relation without the optional finite-bias channel-length-modulation multiplier:
$$
I_D=\frac12 k'\frac{W}{L_{\mathrm{eff}}}V_{ov}^2,
\qquad
g_m=\frac{\partial I_D}{\partial V_{GS}}
=k'\frac{W}{L_{\mathrm{eff}}}V_{ov}.
$$
Eliminating $V_{ov}$ gives
$$
g_m=\sqrt{2k'(W/L_{\mathrm{eff}})I_D}.
$$
Substitution gives
$$
g_m=\sqrt{2(247\ \mathrm{\mu A/V^2})(5)(100\ \mathrm{\mu A})}
=497\ \mathrm{\mu A/V}
\approx0.50\ \mathrm{mA/V}.
$$
The corresponding overdrive is
$$
V_{ov}=\frac{2I_D}{g_m}
=\frac{200\ \mathrm{\mu A}}{497\ \mathrm{\mu A/V}}
\approx0.40\ \mathrm V.
$$
The saturation criterion is $V_{DS}\ge V_{ov}$. Here $1.0\ \mathrm V>0.40\ \mathrm V$, so the assumed active-region model is self-consistent.

If the factor $1+\lambda V_{DS}$ is retained in the current equation, use $\lambda=0.156\ \mathrm{V^{-1}}$ from Step 4. The factor is $1.156$, giving approximately $V_{ov}=0.375\ \mathrm V$ and $g_m=0.534\ \mathrm{mA/V}$. This is the same accepted modeling range, while the value above is the primary convention.

### Step 4 — Channel-length modulation and $r_o$

The tabulated quantity is the change in drain depletion width per drain voltage, so the normalized channel-length-modulation parameter is
$$
\lambda=\frac{|dX_d/dV_{DS}|}{L_{\mathrm{eff}}}
=\frac{0.028\ \mu\mathrm m/\mathrm V}{0.18\ \mu\mathrm m}
=0.156\ \mathrm{V^{-1}}.
$$
Using the usual small-signal approximation $g_o=\lambda I_D$,
$$
r_o=\frac{1}{g_o}=\frac{1}{\lambda I_D}
=\frac{1}{(0.156\ \mathrm{V^{-1}})(100\ \mathrm{\mu A})}
\approx64\ \mathrm{k\Omega}.
$$
If the finite-bias current is written as $I_D(1+\lambda V_{DS})$, the corresponding differential resistance is
$$
r_o=\frac{1+\lambda V_{DS}}{\lambda I_D}
=\frac{1.156}{(0.156)(100\ \mathrm{\mu A})}
\approx74\ \mathrm{k\Omega}.
$$

### Step 5 — Gate capacitances

In saturation, the Meyer charge partition assigns $\tfrac23$ of the channel capacitance to the source and zero channel capacitance to the drain. The overlap capacitance on either side is
$$
C_{\mathrm{ov}}=WC_{ol}
=(0.90\ \mu\mathrm m)(0.36\ \mathrm{fF/\mu m})
=0.324\ \mathrm{fF}.
$$
Thus
$$
C_{gs}=\frac23WL_{\mathrm{eff}}C_{ox}+C_{\mathrm{ov}}
$$
and
$$
C_{gd}=C_{\mathrm{ov}}.
$$
Numerically,
$$
\frac23(0.90)(0.18)(8.22)=0.888\ \mathrm{fF},
$$
so
$$
C_{gs}=0.888+0.324=1.21\ \mathrm{fF},
\qquad
C_{gd}=0.324\ \mathrm{fF}\approx0.32\ \mathrm{fF}.
$$

### Step 6 — Final values

$$
\boxed{g_m\approx0.50\ \mathrm{mA/V}},\qquad
\boxed{r_o\approx64\ \mathrm{k\Omega}},
$$
$$
\boxed{C_{gs}\approx1.21\ \mathrm{fF}},\qquad
\boxed{C_{gd}\approx0.32\ \mathrm{fF}}.
$$
The optional finite-bias channel-length-modulation convention gives $g_m\approx0.534\ \mathrm{mA/V}$ and $r_o\approx74\ \mathrm{k\Omega}$.
