# Detailed solution - G016

The Early effect in a uniformly doped base comes from base-width modulation: a larger $|V_{CE}|$ widens the collector–base depletion region, narrows the neutral base, and raises the minority-carrier gradient. For the $pnp$ device use the magnitudes $|I_C|$ and $|V_{CE}|$. Their local derivative at fixed $V_{BE}$ gives the output conductance.

### Step 1 — Current versus base width

In forward-active operation with a uniform base, the excess hole concentration drops approximately linearly from $\Delta p_E$ at the emitter edge of the neutral base to zero at its collector edge. The diffusion current is

$$
|I_C|\approx qAD_p\frac{\Delta p_E}{W_B}\ \propto\ \frac1{W_B}.
$$

Here $q$ is the elementary charge, $A$ the junction area, and $D_p$ the hole diffusion coefficient. Fixed $V_{BE}$ fixes $\Delta p_E$, so only $W_B$ changes with $V_{CE}$, so

$$
\frac{\partial|I_C|}{\partial|V_{CE}|}=-\frac{|I_C|}{W_B}\frac{dW_B}{d|V_{CE}|}=\frac{|I_C|}{V_A},\qquad
V_A=\frac{W_B}{\left|dW_B/dV_{CE}\right|}.
$$

Use 0.11 µm/V as the motion of the depletion edge on the base side. As $|V_{CE}|$ rises, $W_B$ shrinks at that rate. A total depletion-width rate would require knowing how much of the change occurs on the base side.

### Step 2 — Early voltage and output resistance

$$
V_A=\frac{10\ \mu\mathrm m}{0.11\ \mu\mathrm m/\mathrm V}=90.9\ \mathrm V,\qquad
r_o=\frac{V_A}{|I_C|}=\frac{90.9\ \mathrm V}{0.5\ \mathrm{mA}}=182\ \mathrm{k\Omega}.
$$

The calculation uses the given rate as constant near the bias point; it fixes the small-signal $r_o$ there.

Result: $r_o\approx182$ kΩ, with $V_A\approx91$ V.
