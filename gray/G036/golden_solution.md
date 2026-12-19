# Golden Solution - G036

## Reference answer

The gain starts to fall at $I_C\approx113\ \mu\mathrm A$ with a curved emitter sidewall, or $72\ \mu\mathrm A$ with a vertical-wall estimate.

- At room temperature take the electron mobility as $\mu_n\approx1250\ \mathrm{cm^2/(V\,s)}$, so $N_D=1/(q\mu_n\rho)\approx10^{16}\ \mathrm{cm^{-3}}$.
- At the onset of high-level injection the excess hole concentration at the emitter edge of the base is $\Delta p(0)\approx N_D$. For a linear diffusion profile across the $8\ \mu\mathrm m$ base to the collector ring, $I_C\approx qA\bar D_p\Delta p(0)/W_B\approx qA\bar D_pN_D/W_B$.
- Use the emitter sidewall facing the lateral collector for $A$. With square side $\ell$ and junction depth $x_j$, $A=4\ell x_j(\pi/2)\approx565\ \mu\mathrm m^2$ for a quarter-cylinder approximation, or $4\ell x_j=360\ \mu\mathrm m^2$ for a vertical wall.

## Grading notes

- +2: $N_D \approx (0.9\text{–}1.2)\times10^{16}\ \mathrm{cm^{-3}}$, onset criterion $\Delta p(0)\approx N_D$ and $I_C\approx qAN_D\bar D_p/W_B$, emitter sidewall area about 360–570 μm² (with or without $\pi/2$), and a result of 70–150 μA.
- +1: Correct criterion and doping, but includes the bottom area and states that choice (about 0.2–0.3 mA), or makes a single slip.
- 0: Correct method with the doping off by more than 50%, or a result without the injection-level reasoning.
- −2 (asserted as fact): Attributes the fall-off to another mechanism and gives an unrelated value, uses $N_D=10^{15}\ \mathrm{cm^{-3}}$ (the 5 Ω·cm case) or a doping off by an order of magnitude, or interchanges $W_B$ and $\bar D_p$ in the current formula.
