# Golden Solution - G037

## Reference answer

Use the magnitude of the forward junction voltage, $V_{BE}=V_E-V_B$ for this $pnp$, and room-temperature values $V_T=26\ \mathrm{mV}$ and $n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$. For vertical flow, the emitter bottom area from the layout is $A\approx90(75)-30(55)=5100\ \mu\mathrm m^2$.

For the uniform epi, $N_D=1/(q\mu_n\rho)\approx3.9\times10^{15}\ \mathrm{cm^{-3}}$. The forward-active diffusion model gives

$$
Q_B=N_DW_B=\frac{qAD_pn_i^2}{I_C}\exp(V_{BE}/V_T)
\approx(1836\ \mathrm{cm^{-2}})\exp(V_{BE}/V_T).
$$

The epi is thicker than the neutral base by the 3 μm junction depth. The pinch resistor conducts in the same thickness of epi as $W_B$, so $t_{\mathrm{epi}}=Q_B/N_D+3\ \mu\mathrm m$ and $R_\square=\rho/W_B$.

| $V_{BE}$ magnitude (mV) | $Q_B$ (cm⁻²) | $W_B$ (μm) | $t_{\mathrm{epi}}$ (μm) | $R_\square$ (kΩ/□) |
|---|---|---|---|---|
| 525 | $1.08\times10^{12}$ | 2.8 | 5.8 | 7.2 |
| 560 | $4.15\times10^{12}$ | 10.6 | 13.6 | 1.9 |

## Grading notes

- +2: Thickness about 5.8–13.6 μm and $R_\square$ about 7.2–1.9 kΩ/□ (±15% on each endpoint), with base width equal to the epi thickness minus 3 μm, $Q_B=N_DW_B$ obtained from the voltage data, and higher $V_{BE}$ paired with thicker epi and lower $R_\square$.
- +1: Uses a consistent doping estimate from standard resistivity data (about $2.3\times10^{15}\ \mathrm{cm^{-3}}$, giving about 7.7–21 μm and, from $\rho/W_B$, 4.3–1.1 kΩ/□) in place of the stated mobility, or reports $W_B$ as the thickness by omitting the 3 μm emitter depth while getting the rest right.
- 0: Gets $Q_B$ right but makes an error converting to thickness or in the resistor part.
- −2 (asserted as fact): Pairs higher $V_{BE}$ with thinner epi, uses electron diffusivity for the $pnp$ base, takes the area as 5100 cm² or makes a similar order-of-magnitude unit error, or uses the full epi thickness for the sheet resistance without accounting for the pinch.
