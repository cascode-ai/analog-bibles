# Detailed solution - G035

### 1. Base resistance

Fig. 2.73 shows two emitter stripes with a base contact beside each long edge. Base current flows laterally through the extrinsic base from the contacts to those four edges. Take a nominal base sheet resistance $R_{\square,b}=100\ \Omega/\square$. A strip of length $d_i$ in the current direction and width $L$ along the emitter has resistance $R_i=R_{\square,b}d_i/L$. For $L\approx42\ \mu\mathrm m$ and a representative spacing $d_i\approx9\ \mu\mathrm m$,

$$
R_i\approx(100\ \Omega/\square)\frac{9\ \mu\mathrm m}{42\ \mu\mathrm m}=21.4\ \Omega,\qquad
r_{b,\mathrm{ext}}=\left(\sum_{i=1}^4\frac1{R_i}\right)^{-1}\approx5.4\ \Omega.
$$

Using the individual layout estimates of 7.9, 10.7, 9.1 and 8.9 μm gives the same result to this precision. The base beneath each emitter also contributes resistance. For uniform injection and contacts along both long edges, a distributed strip gives $R_{\square,\mathrm{pinch}}W/(12L)$ per emitter, where $W$ is the stripe width. The pinched-base sheet resistance is unavailable. Current crowding toward the emitter edges at high current reduces the effective intrinsic contribution, so the reported value is an extrinsic estimate.

### 2. Collector resistance

In forward-active operation the current flows down through the epi under each emitter, across the buried layer and up to the collector contact. Use nominal process values $\rho=5\ \Omega\,\mathrm{cm}$ for the lightly doped epi and $R_{\square,\mathrm{BL}}=20\ \Omega/\square$ for the buried layer.

Approximate the vertical path as a spreading section. If its dimensions vary linearly from $W,L$ at the top to $aW,bL$ at the bottom, its resistance is

$$
R=\int_0^T\frac{\rho\,dz}{WL[1+(a-1)z/T][1+(b-1)z/T]}
=\frac{\rho T\ln(a/b)}{WL(a-b)}.
$$

Here $T$ is the conducting thickness. For free spreading, a 45° estimate adds $T$ on each edge. Where the buried-layer boundary is closer, use it as a limit.

- Under the emitters, the vertical interval from the base junction to the top of the buried layer is about $9-3=6\ \mu\mathrm m$ from the profile. The zero-bias depletion depth on the epi side is $\sqrt{2\epsilon_{\mathrm{Si}}\psi_0/(qN_D)}\approx0.85\ \mu\mathrm m$ for $N_D=10^{15}\ \mathrm{cm^{-3}}$ and $\psi_0=0.55\ \mathrm V$. Use $T\approx5\ \mu\mathrm m$ for the conducting region. Take the top to be $28\times46\ \mu\mathrm m^2$ per emitter, allowing about 2 μm on each edge of the $24\times42\ \mu\mathrm m^2$ footprint, and the bottom to be $38\times56\ \mu\mathrm m^2$. With $a=38/28$ and $b=56/46$, the formula gives $151\ \Omega$ per emitter, or $r_{c1}\approx75.5\ \Omega$ for the two parallel paths.
- In the buried layer, take the effective length and width from the layout as about 55 and 131 μm, respectively. Then $r_{c2}=R_{\square,\mathrm{BL}}\ell/w\approx(20\ \Omega/\square)(55/131)=8.4\ \Omega$.
- Under the collector contact, estimate $T=9-2.5=6.5\ \mu\mathrm m$ using the nominal depth of the surface $n^+$ diffusion. Use top dimensions about $141\times21\ \mu\mathrm m^2$ including lateral diffusion and effective bottom dimensions about $147\times37\ \mu\mathrm m^2$ with the spreading bounded by the buried layer. Substitution in the same vertical-path formula gives $r_{c3}\approx80\ \Omega$.

The three parts give $r_c=r_{c1}+r_{c2}+r_{c3}\approx164\ \Omega$ (about 165 Ω). The actual value depends on bias and geometry. In saturation, if the emitter-side epi becomes strongly conductivity-modulated, the estimate with that contribution neglected is $r_{c2}+r_{c3}\approx90\ \Omega$.

### 3. Per-area capacitance at zero bias

No junction bias is specified, so estimate the depletion capacitances at zero bias. In the step-junction approximation,

$$
c_{j0}=\frac{C_{j0}}{A}=\sqrt{\frac{q\epsilon_{\mathrm{Si}}N_{\mathrm{eff}}}{2\psi_0}},\qquad
N_{\mathrm{eff}}=\frac{N_AN_D}{N_A+N_D}.
$$

where $q=1.6\times10^{-19}\ \mathrm C$, $\epsilon_{\mathrm{Si}}=1.04\times10^{-12}\ \mathrm{F/cm}$ and $\psi_0$ is the effective built-in voltage. $N_A$ and $N_D$ are the local acceptor and donor concentrations. When one side is much more heavily doped, $N_{\mathrm{eff}}$ tends to the lighter concentration. Read representative concentrations from Fig. 2.17 and use the approximate built-in voltages in the table. For example, the emitter–base row gives $c_{j0}=\sqrt{q\epsilon_{\mathrm{Si}}(10^{17}\ \mathrm{cm^{-3}})/(2\cdot0.70\ \mathrm V)}=1.09\times10^{-7}\ \mathrm{F/cm^2}=1.09\times10^{-3}\ \mathrm{pF/\mu m^2}$.

| Junction | $N_{\mathrm{eff}}$ (cm⁻³) | $\psi_0$ (V) | $c_{j0}$ (pF/μm²) |
|---|---|---|---|
| Emitter–base | $10^{17}$ (base) | 0.70 | $1.09\times10^{-3}$ |
| Collector–base | $10^{15}$ (epi) | 0.55 | $1.23\times10^{-4}$ |
| Epi–substrate bottom | $9.1\times10^{14}$ (two-sided junction) | 0.52 | $1.21\times10^{-4}$ |
| Isolation sidewall | $10^{15}$ (epi) | 0.52 | $1.26\times10^{-4}$ |
| Buried layer–substrate | $10^{16}$ (substrate) | 0.52 | $4.00\times10^{-4}$ |

### 4. Junction areas and total capacitances

Multiply each area's $c_{j0}$ by that area and add the contributions in parallel. From Fig. 2.73, estimate the bottom from the plan dimensions and the sidewall area from $A_s=P x_j\pi/2$ for a quarter-cylinder of radius equal to the junction depth $x_j$ and length equal to the perimeter $P$.

- Emitter–base. The two $24\times42\ \mu\mathrm m^2$ emitters give $A_{EB}=2(24)(42)+2[2(24+42)](2.5)\pi/2\approx3053\ \mu\mathrm m^2$. Then $C_{je0}=(3053\ \mu\mathrm m^2)(1.09\times10^{-3}\ \mathrm{pF/\mu m^2})\approx3.3\ \mathrm{pF}$.
- Collector–base. For the $137\times64\ \mu\mathrm m^2$ base with $x_j=3\ \mu\mathrm m$, $A_{CB}=(137)(64)+2(137+64)(3)\pi/2\approx10{,}662\ \mu\mathrm m^2$. The corresponding density from step 3 gives $C_{\mu0}\approx1.3\ \mathrm{pF}$.
- Collector–substrate. The nominal epi pocket is $183\times147\ \mu\mathrm m^2$ and 17 μm deep. The isolation wall follows its perimeter. The buried-layer footprint is approximately $131\times89\ \mu\mathrm m^2$ before a nominal 8 μm of lateral diffusion on each edge. Subtract its expanded area from the total pocket bottom to get the remaining epi–substrate area.

| Collector–substrate part | Area estimate (μm²) | Capacitance using step 3 (pF) |
|---|---|---|
| Isolation sidewall, $2(183+147)(17)\pi/2$ | 17,624 | 2.23 |
| Buried-layer bottom, $(131+16)(89+16)$ | 15,435 | 6.17 |
| Remaining epi bottom, $183(147)-15{,}435$ | 11,466 | 1.38 |

Thus $C_{cs0}\approx9.8\ \mathrm{pF}$. The buried-layer bottom contributes the most because the depletion region there extends into the more strongly doped substrate. As an alternative hand estimate, using $10^{-3}$, $10^{-4}$ and $3.3\times10^{-4}\ \mathrm{pF/\mu m^2}$ for the emitter junction, the epi-side junctions and the buried-layer junction, respectively, gives $C_{je0}\approx3.0\ \mathrm{pF}$, $C_{\mu0}\approx1.1\ \mathrm{pF}$ and $C_{cs0}\approx8.0\ \mathrm{pF}$.
