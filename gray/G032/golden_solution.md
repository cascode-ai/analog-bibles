# Golden Solution - G032

## Reference answer

Let $x$ be the depth from the surface and $N_D(x)=N_0 e^{-x/\ell}$, with surface concentration $N_0=10^{17}\ \mathrm{cm^{-3}}$ and decay length $\ell=0.5\ \mu\mathrm m$. Matching $N_D(x_j)$ to the uniform acceptor concentration $N_A=10^{15}\ \mathrm{cm^{-3}}$ gives $x_j=\ell\ln(N_0/N_A)=2.30\ \mu\mathrm m$.

The $n$-layer slices conduct in parallel. With nearly complete ionization and negligible depletion width, the sheet resistance follows from the net donor dose in the $n$ layer.

$$
\int_0^{x_j}(N_D-N_A)\,dx=N_0\ell(1-N_A/N_0)-N_A x_j\approx4.72\times10^{12}\ \mathrm{cm^{-2}}.
$$

Multiplying the dose by $q=1.6\times10^{-19}\ \mathrm C$ and $\mu_n=800\ \mathrm{cm^2/(V\,s)}$ gives the sheet conductance. Its reciprocal is $R_\square\approx1.66\ \mathrm{k}\Omega/\square$.

## Grading notes

+2: $x_j=2.30\ \mu\mathrm m$ (±0.05 μm) and $R_\square$ in 1.55–1.70 kΩ/□. Accept these conductance integrals.

- Net doping $N_D-N_A$ from the surface to $x_j$ gives 1.66 kΩ/□.
- Donors only, $N_D$, from the surface to $x_j$ give 1.58 kΩ/□.
- Donors only, $N_D$, from the surface to infinity give 1.56 kΩ/□. The extension applies only when the acceptor term is omitted.

+1: both right in method with a small slip in one value. 0: only $x_j$ right, or $R_\square$ computed as ρ/T with an average doping and a clearly different result (> ±25%). −2 (asserted as fact): junction placed at 0.5 μm (the 1/e depth), $R_\square$ off by orders of magnitude because of a wrong formula or model, or the layer treated as $p$-type. A correct method ($x_j$ right and $R_\square = [q\mu_n\int N\,dx]^{-1}$ set up correctly) with a single unit-conversion or arithmetic slip in $R_\square$ (e.g. 0.5 μm taken as $5\times10^{-6}$ cm) scores 0, however large the resulting error.

