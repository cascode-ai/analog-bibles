# Detailed solution - A355

The amplifier in [Fig. 1] is an NMOS common-source stage biased in saturation with drain resistor $R_D$. At low frequencies the gate input impedance is effectively infinite (so the equivalent input noise current is zero), and two uncorrelated thermal noise sources act at the drain node: the channel thermal noise of the MOSFET and the thermal noise of $R_D$. Express both as drain-to-ground noise current spectral densities, add their mean-square powers, and divide by $g_m^2$ to obtain the equivalent input-noise voltage spectral density (the gate voltage noise that produces the same output noise).

### Step 1 — Transconductance

Assuming the NMOS operates in saturation as an amplifier and neglecting channel-length modulation in $g_m$ (no $\lambda$ is specified), with $W/L = 150\ \mu\mathrm{m}/10\ \mu\mathrm{m} = 15$, $K'_N = 25\ \mu\mathrm{A/V^2}$, and $I_D = 20\ \mu\mathrm{A}$:

$$
g_m^2 = 2K'_N\frac{W}{L}I_D = 2(25\ \mu\mathrm{A/V^2})(15)(20\ \mu\mathrm{A}) = 1.50\times10^{-8}\ \mathrm{S^2},
$$

$$
g_m = \sqrt{1.50\times10^{-8}\ \mathrm{S^2}} \approx 122.47\ \mu\mathrm{S} \approx 122.5\ \mu\mathrm{S}.
$$

### Step 2 — Noise currents at the drain

Per unit bandwidth ($\Delta f = 1\ \mathrm{Hz}$), the MOSFET channel thermal noise (bulk effects neglected) and the thermal noise of $R_D$ (connected between the drain and ac ground $V_{DD}$) are modeled as independent drain-to-ground current sources:

$$
\frac{\overline{i_{n,M}^2}}{\Delta f} = \frac{8kT}{3}g_m,\qquad \frac{\overline{i_{n,R}^2}}{\Delta f} = \frac{4kT}{R_D}.
$$

Both noise currents flow into the same small-signal output resistance $R_{out} = R_D \parallel r_{ds}$, generating a total output noise voltage spectral density of

$$
\frac{\overline{v_{n,out}^2}}{\Delta f} = \left(\frac{8kT}{3}g_m + \frac{4kT}{R_D}\right)(R_D \parallel r_{ds})^2.
$$

Because the small-signal voltage gain has magnitude $|A_v| = g_m(R_D \parallel r_{ds})$, the factor $(R_D \parallel r_{ds})^2$ cancels identically when referring the output noise to the gate input.

### Step 3 — Referred to the input

Dividing $\overline{v_{n,out}^2}/\Delta f$ by $|A_v|^2$ (equivalently, dividing the total drain noise current spectral density by $g_m^2$):

$$
\frac{\overline{e_{eq}^2}}{\Delta f} = \frac{8kT}{3g_m} + \frac{4kT}{g_m^2 R_D}.
$$

Using $k = 1.380649\times10^{-23}\ \mathrm{J/K}$ at $T = 300\ \mathrm{K}$ gives $kT = 4.1419\times10^{-21}\ \mathrm{J}$, $8kT/3 = 1.1045\times10^{-20}\ \mathrm{J}$, and $4kT = 1.6568\times10^{-20}\ \mathrm{J}$. Evaluating each term with unrounded intermediate values:

$$
\frac{8kT}{3g_m} = \frac{1.1045\times10^{-20}\ \mathrm{J}}{122.47\ \mu\mathrm{S}} \approx 9.02\times10^{-17}\ \mathrm{V^2/Hz},
$$

$$
\frac{4kT}{g_m^2 R_D} = \frac{1.6568\times10^{-20}\ \mathrm{J}}{(1.50\times10^{-8}\ \mathrm{S^2})(100\ \mathrm{k\Omega})} \approx 1.10\times10^{-17}\ \mathrm{V^2/Hz}.
$$

(Using the 3-significant-figure value $k = 1.38\times10^{-23}\ \mathrm{J/K}$, i.e. $kT = 4.14\times10^{-21}\ \mathrm{J}$, gives $9.01\times10^{-17}\ \mathrm{V^2/Hz}$ and $1.10\times10^{-17}\ \mathrm{V^2/Hz}$, with the same rounded total below.)

### Step 4 — Total equivalent input-noise voltage

Summing the unrounded spectral densities:

$$
\frac{\overline{e_{eq}^2}}{\Delta f} = 9.018\times10^{-17} + 1.105\times10^{-17} \approx 1.01\times10^{-16}\ \mathrm{V^2/Hz},
$$

$$
e_{eq} = \sqrt{\frac{\overline{e_{eq}^2}}{\Delta f}} \approx 10.1\ \mathrm{nV/\sqrt{Hz}}.
$$

Sanity check: the MOSFET alone contributes $9.50\ \mathrm{nV/\sqrt{Hz}}$, while $R_D$'s own thermal noise ($\sqrt{4kTR_D} \approx 40.7\ \mathrm{nV/\sqrt{Hz}}$) is divided in rms voltage by $g_m R_D \approx 12.25$ (and in noise power by $(g_m R_D)^2 = 150$) to $3.32\ \mathrm{nV/\sqrt{Hz}}$. Thus $R_D$ increases the noise power by $\frac{3}{2g_m R_D} \approx 12.2\%$ relative to the MOSFET alone (accounting for $10.9\%$ of the total input-referred noise power).
