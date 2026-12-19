# Detailed solution - G039

### 1. Vertical base width and emitter area

The cross-section in Fig. 2.36(a) shows a $p$ emitter, an $n$ epi base and a $p$ substrate collector. Estimate the vertical injection area from the plan view. Subtract the central base-contact region (about $30\ \mu\mathrm m$ by $55\ \mu\mathrm m$) from the emitter's outer rectangle (about $90\ \mu\mathrm m$ by $75\ \mu\mathrm m$). Then $A\approx5100\ \mu\mathrm m^2=5.1\times10^{-5}\ \mathrm{cm^2}$.

Use the Fig. 2.17 epi background $N_D=10^{15}\ \mathrm{cm^{-3}}$, the 3 μm depth of the $p$ diffusion, and a nominal epi thickness of 17 μm for this process. Neglect depletion widths. The base width is the distance from the emitter bottom to the epi–substrate junction, $W_B=t_{\mathrm{epi}}-x_j=14\ \mu\mathrm m$. The donor number per unit area (base Gummel number for this uniform-base model) is

$$
Q_B=N_DW_B=(10^{15}\ \mathrm{cm^{-3}})(14\times10^{-4}\ \mathrm{cm})=1.4\times10^{12}\ \mathrm{cm^{-2}}.
$$

### 2. Saturation current and forward transit time

Assume low injection, negligible recombination and a reverse-biased collector junction in forward-active operation. The excess hole concentration falls approximately linearly from $\Delta p(0)\approx(n_i^2/N_D)e^{V_{EB}/V_T}$ at the emitter to nearly zero at the collector. Here $V_{EB}=V_E-V_B>0$ and $V_T$ is the thermal voltage. The diffusion current $I_C\approx qAD_p\Delta p(0)/W_B$ therefore has exponential prefactor $I_S=qAD_pn_i^2/Q_B$. With nominal room-temperature $D_p=10\ \mathrm{cm^2/s}$ and $n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$,

$$
I_S=\frac{(1.6\times10^{-19}\ \mathrm C)(5.1\times10^{-5}\ \mathrm{cm^2})(10\ \mathrm{cm^2/s})(2.25\times10^{20}\ \mathrm{cm^{-6}})}{1.4\times10^{12}\ \mathrm{cm^{-2}}}
\approx1.3\times10^{-14}\ \mathrm A.
$$

The triangular profile stores excess hole charge $qAW_B\Delta p(0)/2$. Dividing it by $I_C$ gives the base transit time, the dominant term in $\tau_F$ for this wide base.

$$
\tau_F\approx\frac{W_B^2}{2D_p}=\frac{(14\times10^{-4}\ \mathrm{cm})^2}{2(10\ \mathrm{cm^2/s})}=98\ \mathrm{ns}.
$$

### 3. Emitter–base junction capacitance

Estimate the depletion capacitances at zero bias. For an abrupt junction, $\psi_0$ is the effective built-in potential, $N_A$ and $N_D$ are the acceptor and donor concentrations, and $\epsilon_{\mathrm{Si}}\approx1.04\times10^{-12}\ \mathrm{F/cm}$.

$$
c_{j0}=\sqrt{\frac{q\epsilon_{\mathrm{Si}}N_{\mathrm{eff}}}{2\psi_0}},\qquad
N_{\mathrm{eff}}=\frac{N_AN_D}{N_A+N_D},\qquad C_{j0}=\sum_i c_{j0,i}A_i .
$$

For a one-sided junction, $N_{\mathrm{eff}}$ is approximately the lighter doping. For a wall of perimeter $P$ and depth $d$, use area $Pd$ for a vertical wall or $Pd\pi/2$ for a quarter-cylinder cross-section.

- Bottom and outer walls against the epi. With $N_{\mathrm{eff}}\approx10^{15}\ \mathrm{cm^{-3}}$ and $\psi_0\approx0.55\ \mathrm V$, the model gives $c_{j0}\approx1.23\times10^{-4}\ \mathrm{pF/\mu m^2}$. The bottom contributes $(5100\ \mu\mathrm m^2)c_{j0}\approx0.63\ \mathrm{pF}$. For the outer sidewall, $P=2(90+75)\ \mu\mathrm m$ and $d=3\ \mu\mathrm m$, giving 990–1555 μm² and 0.12–0.19 pF. The subtotal is about 0.75–0.82 pF.
- Inner edge against the $n^+$ base contact. For a rough refinement, use the inner perimeter $2(30+55)\ \mu\mathrm m$, an effective depth of 2.5 μm and an effective doping of $10^{17}\ \mathrm{cm^{-3}}$ on the less heavily doped $p$ side. Taking the same effective $\psi_0$ gives $c_{j0}\approx1.23\times10^{-3}\ \mathrm{pF/\mu m^2}$. The estimated area is 425–668 μm², adding about 0.52–0.82 pF. The resulting total is about 1.3–1.6 pF. This refinement depends on the local diffusion profiles and overlap. A larger built-in potential at this more heavily doped junction would reduce the estimate because the density scales as $\psi_0^{-1/2}$.

### 4. Base–collector junction capacitance

The $n$ epi pocket meets the $p$ substrate at its bottom and the $p$ isolation diffusion along its perimeter. From the plan view use a footprint of about $143\times128\ \mu\mathrm m^2$. For the bottom, with $N_A=10^{16}\ \mathrm{cm^{-3}}$ and $N_D=10^{15}\ \mathrm{cm^{-3}}$, the two-sided formula gives $N_{\mathrm{eff}}\approx9.1\times10^{14}\ \mathrm{cm^{-3}}$. At $\psi_0\approx0.52\ \mathrm V$, $c_{j0}\approx1.21\times10^{-4}\ \mathrm{pF/\mu m^2}$ and the bottom contributes

$$
C_{\mathrm{bottom}}\approx(143\cdot128\ \mu\mathrm m^2)(1.21\times10^{-4}\ \mathrm{pF/\mu m^2})\approx2.2\ \mathrm{pF}.
$$

Along the isolation wall, take the epi as the light side and use $\psi_0\approx0.52\ \mathrm V$ as an effective estimate, giving $c_{j0}\approx1.26\times10^{-4}\ \mathrm{pF/\mu m^2}$. The wall area is $2(143+128)(17)\ \mu\mathrm m^2=9214\ \mu\mathrm m^2$ for vertical walls and about $14{,}473\ \mu\mathrm m^2$ for quarter-cylinders. These walls add about 1.17–1.83 pF, for a total $C_{\mu0}$ of about 3.4–4.0 pF.
