# Golden Solution - G039

## Reference answer

Holes flow vertically from the $p$ emitter through the uniform $n$ epi base to the $p$ substrate collector. Use $A\approx90(75)-30(55)=5100\ \mu\mathrm m^2$ for the emitter bottom, nominal epi thickness 17 μm, and $N_D=10^{15}\ \mathrm{cm^{-3}}$. With a 3 μm emitter junction and negligible depletion widths, $W_B\approx14\ \mu\mathrm m$ and $Q_B=N_DW_B\approx1.4\times10^{12}\ \mathrm{cm^{-2}}$.

- With room-temperature estimates $D_p=10\ \mathrm{cm^2/s}$ and $n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$, $I_S=qAD_pn_i^2/Q_B\approx1.3\times10^{-14}\ \mathrm A$. Base diffusion gives $\tau_F\approx W_B^2/(2D_p)=98\ \mathrm{ns}$.
- For the junctions at zero bias, use the step-junction density $c_{j0}=\sqrt{q\epsilon_{\mathrm{Si}}N_{\mathrm{eff}}/(2\psi_0)}$ and sum $c_{j0}A$ over the separate surfaces. In a one-sided junction $N_{\mathrm{eff}}$ is the lighter doping. For two finite dopings, $N_{\mathrm{eff}}=N_AN_D/(N_A+N_D)$. The sidewall estimates use perimeter times depth, with a factor of $\pi/2$ for a quarter-cylinder.
- $C_{je0}\approx0.63\ \mathrm{pF}$ for the emitter bottom against the epi ($c_{j0}\approx1.23\times10^{-4}\ \mathrm{pF/\mu m^2}$ at $\psi_0\approx0.55\ \mathrm V$). Including the outer sidewalls gives 0.75–0.82 pF. With a separate estimate for the emitter junction along the $n^+$ contact edge, the total is about 1.3–1.6 pF.
- $C_{\mu0}\approx2.2\ \mathrm{pF}$ for the entire epi-pocket bottom ($143\times128\ \mu\mathrm m^2$, $N_A=10^{16}\ \mathrm{cm^{-3}}$ and $\psi_0\approx0.52\ \mathrm V$). Including the isolation sidewalls gives about 3.4–4.0 pF.

## Grading notes

Each of the four quantities is worth one quarter of the credit.

- $I_S$: Accept $(0.9\text{–}1.8)\times10^{-14}\ \mathrm A$ using $Q_B=N_DW_B$ and $W_B\approx12\text{–}15\ \mu\mathrm m$.
- $\tau_F$: Accept 60–130 ns from $W_B^2/(2D_p)$.
- $C_{je0}$: Accept 0.5–1.7 pF, including at least the emitter bottom. The sidewall and the edge adjoining the $n^+$ base contact are refinements.
- $C_{\mu0}$: Accept 1.8–4.5 pF. The whole pocket bottom alone (about 2.2 pF) is acceptable. Adding the isolation sidewalls (total about 3.3–4.1 pF) is a refinement. Using only the area below the emitter (about 0.5–0.7 pF) identifies the wrong junction.

+2: All four in range. +1: Three of four. 0: Two of four. −2 (asserted as fact): Uses the full 17 μm epi plus the buried layer, or the $npn$ base width, as $W_B$, uses $D_n$ of the $npn$ base to get a transit time of a few ns, identifies $C_\mu$ as the emitter–base capacitance, or gives $I_S$ off by orders of magnitude.
