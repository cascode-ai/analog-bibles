# Golden Solution - G035

## Reference answer

### Series resistances

- $r_b\approx5.4\ \Omega$ for the extrinsic base. Use $R_i=R_{\square,b}d_i/L$ for each of the four paths from a base contact to a long emitter edge, with assumed $R_{\square,b}=100\ \Omega/\square$, $L=42\ \mu\mathrm m$, and spacings $d_i$ of about 8–11 μm. Then $r_b=(\sum_i1/R_i)^{-1}$. The additional intrinsic contribution depends on the pinched-base sheet resistance.
- For $r_c$, the two epi paths under the emitters are in parallel. Their equivalent resistance is in series with the buried layer and the epi path under the collector contact. Use $\rho=5\ \Omega\,\mathrm{cm}$ and approximate spreading from a top cross-section $W\times L$ to a bottom section $aW\times bL$ over the epi thickness $T$. Apply the spreading resistance to both vertical sections and $R_{\square,\mathrm{BL}}\ell/w$ to the buried layer ($20\ \Omega/\square$ and about $55/131$ of a square).

$$
R=\frac{\rho T\ln(a/b)}{WL(a-b)},\qquad r_c\approx \frac{151}{2}+8.4+80\approx164\ \Omega .
$$

For the $151\ \Omega$ path under one emitter, $T\approx5\ \mu\mathrm m$ and the top and bottom dimensions are about $28\times46$ and $38\times56\ \mu\mathrm m^2$. For the $80\ \Omega$ path under the collector contact, $T\approx6.5\ \mu\mathrm m$ and the dimensions are about $141\times21$ and $147\times37\ \mu\mathrm m^2$.

The estimate applies in forward-active operation. If strong conductivity modulation makes the emitter-side epi resistance negligible in saturation, about $90\ \Omega$ remains.

### Junction capacitances

Use $C_{j0}=\sum_i c_{j0,i}A_i$ at zero bias, with $c_{j0}=\sqrt{q\epsilon_{\mathrm{Si}}N_{\mathrm{eff}}/(2\psi_0)}$ for a step junction. $N_{\mathrm{eff}}$ is the light-side doping for a one-sided junction and $N_AN_D/(N_A+N_D)$ for the epi–substrate bottom. Estimate sidewall area as perimeter times depth times $\pi/2$.

| Quantity | Geometry and per-area estimate | Capacitance |
|---|---|---|
| $C_{je0}$ | Two $24\times42\ \mu\mathrm m^2$ emitters with 2.5 μm sidewalls. Total area about 3050 μm² at $1.09\times10^{-3}\ \mathrm{pF/\mu m^2}$. | 3.3 pF |
| $C_{\mu0}$ | $137\times64\ \mu\mathrm m^2$ base with a 3 μm sidewall. Total area about 10,660 μm² at $1.23\times10^{-4}\ \mathrm{pF/\mu m^2}$. | 1.3 pF |
| $C_{cs0}$ | Isolation wall, buried-layer bottom, and remaining epi bottom. Areas about 17,620, 15,435 and 11,470 μm², at $1.26\times10^{-4}$, $4.00\times10^{-4}$ and $1.21\times10^{-4}\ \mathrm{pF/\mu m^2}$, respectively. | 9.8 pF |

Rounded per-area inputs of $10^{-3}$ for the emitter junction, $10^{-4}$ for the epi-side junctions, and $3.3\times10^{-4}\ \mathrm{pF/\mu m^2}$ for the buried layer give about 3.0, 1.1 and 8.0 pF, respectively.

## Grading notes

Each of the five quantities is worth about one fifth of the credit.

- $r_b$: Accept 3–12 Ω for the extrinsic contact-to-emitter-edge contribution with four parallel paths. A separate low-current intrinsic contribution is acceptable. An answer including it in $r_b$ must state its assumed pinched-base sheet resistance, use a sound model such as $R_{\square,\mathrm{pinch}}W/(12L)$ per emitter, and compute the extrinsic contribution as above.
- $r_c$: Accept 80–300 Ω with the three components identified: epi under the emitters, buried layer and epi under the collector contact.
- Capacitances: Accept $C_{je0}$ of 2.2–4.2 pF, $C_{\mu0}$ of 0.8–1.5 pF and $C_{cs0}$ of 5.5–11 pF, with the latter including the buried-layer–substrate, remaining epi–substrate bottom and isolation-sidewall contributions.

+2: All five in range with sound geometry. +1: Four of five, or all five with one omitted capacitance contribution (such as sidewalls) putting one result just outside its range. 0: About half right. −2 (asserted as fact): Counts only one emitter, puts the emitter-side epi resistances in series, gets hundreds of ohms for $r_b$ from one incorrectly dimensioned path, ignores the buried layer and treats the epi as heavily doped in $C_{cs0}$, or uses a per-area capacitance off by an order of magnitude.
