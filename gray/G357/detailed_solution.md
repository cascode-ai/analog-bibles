# Detailed solution - G357

Derive the input-referred voltage and current noise generators of one saturation-region MOS transistor (channel thermal noise referred through $g_m$, and dc gate-leakage shot noise as the gate current generator), then combine the two matched halves of the differential pair: the two uncorrelated voltage generators add in mean square into one generator in series with the first gate, while each gate keeps its own independent current generator to ground.

### Step 1 — Input-referred noise generators of one MOS transistor

In the saturation-region small-signal model (neglecting flicker noise and setting $C_{gs}=0$), a single MOSFET has two uncorrelated internal noise current sources: the drain–source channel thermal noise with spectral density $\overline{i_d^2}/\Delta f = 4kT\frac{2}{3}g_m$, and the gate-leakage shot noise $\overline{i_g^2}/\Delta f = 2qI_G$ flowing into the gate.

With the gate–source input short-circuited ($v_{gs}=0$), the equivalent input noise voltage generator $v_{i1}$ produces short-circuit drain current $g_m v_{i1}$. Equating its mean-square spectral density $g_m^2(\overline{v_{i1}^2}/\Delta f)$ to the channel thermal noise $\overline{i_d^2}/\Delta f$ gives

$$
\frac{\overline{v_{i1}^2}}{\Delta f} = \frac{\overline{i_d^2}/\Delta f}{g_m^2} = 4kT\,\frac{2}{3g_m} = 4kT\,\frac{2}{3(0.5\ \mathrm{mA/V})} = 4kT\left(\frac{4000}{3}\ \Omega\right) \approx 4kT(1333\ \Omega) \approx 2.21\times 10^{-17}\ \mathrm{V^2/Hz}.
$$

With the input open-circuited, the general input-referred noise current density of a MOSFET is $\overline{i_{i1}^2}/\Delta f = 2qI_G + (\omega C_{gs}/g_m)^2(\overline{i_d^2}/\Delta f)$. Because $C_{gs}=0$, the gate input admittance $Y_{\mathrm{in}} = j\omega C_{gs}$ is zero and the referred channel-noise term vanishes identically, leaving only the gate-leakage shot noise:

$$
\frac{\overline{i_{i1}^2}}{\Delta f} = 2qI_G.
$$

Because $\overline{v_{i1}^2}$ and $\overline{i_{i1}^2}$ originate from independent physical mechanisms (channel thermal agitation versus gate leakage), they are uncorrelated.

### Step 2 — Combining the two halves of the differential pair

Assume matched MOS transistors $M_1$ and $M_2$ biased by an ideal (noiseless, infinite-impedance) tail current source $I_{EE}$. Replace each noisy transistor by a noiseless transistor together with its own input-referred generators $(v_{i1}, i_{i1})$ at gate 1 and $(v_{i2}, i_{i2})$ at gate 2.

By KCL at the common-source node (with $i_{d1} + i_{d2} = 0$), the small-signal drain currents depend only on the differential gate voltage $v_{g1} - v_{g2}$, specifically $i_{d1} = -i_{d2} = \frac{g_m}{2}(v_{g1}-v_{g2})$ (and even with finite matched $r_o$ and finite tail resistance, the differential output $i_{d1} - i_{d2} = g_m(v_{g1} - v_{g2})$ responds strictly to $v_{g1} - v_{g2}$). Hence a series voltage generator $v_{i2}$ at the gate of $M_2$ has the exact same effect as $-v_{i2}$ in series with the gate of $M_1$. Since $v_{i1}$ and $v_{i2}$ are uncorrelated and identically distributed, their mean-square values add into one series generator $\overline{v^2}$ at the first gate:

$$
\frac{\overline{v^2}}{\Delta f} = \frac{\overline{v_{i1}^2}}{\Delta f} + \frac{\overline{v_{i2}^2}}{\Delta f} = 2\cdot 4kT\,\frac{2}{3g_m} = 4kT\left(\frac{8000}{3}\ \Omega\right) \approx 4kT(2.67\ \mathrm{k\Omega}).
$$

Substituting $4kT = 1.66\times 10^{-20}\ \mathrm{V\cdot C}$ with the unrounded equivalent noise resistance $\frac{8000}{3}\ \Omega$ yields

$$
\frac{\overline{v^2}}{\Delta f} = (1.66\times 10^{-20}\ \mathrm{V\cdot C})\left(\frac{8000}{3}\ \Omega\right) \approx 4.43\times 10^{-17}\ \mathrm{V^2/Hz},
$$

which corresponds to $\sqrt{\overline{v^2}/\Delta f} \approx 6.65\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$ ($\approx 6.7\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$), or $\overline{v^2} \approx 4.43\times 10^{-17}\,\Delta f\ \mathrm{V^2}$ in bandwidth $\Delta f$.

In contrast, each gate's current generator develops a noise voltage across whatever external impedance is connected to that specific gate, so the two current generators cannot be lumped at one input and remain separate at their own gates. Because $C_{gs}=0$ implies zero gate ac current, placing $\overline{i^2}$ at the gate of $M_1$ to the right of $\overline{v^2}$ (as drawn in [Fig. 1]) still drives the entire noise current through any external source impedance connected to the left terminal:

$$
\frac{\overline{i^2}}{\Delta f} = \frac{\overline{i_{i1}^2}}{\Delta f} = 2qI_G = 2(1.6\times 10^{-19}\ \mathrm{C})(0.1\times 10^{-15}\ \mathrm{A}) = 3.20\times 10^{-35}\ \mathrm{A^2/Hz},
$$

which corresponds to $\sqrt{\overline{i^2}/\Delta f} \approx 5.66\ \mathrm{aA}/\sqrt{\mathrm{Hz}}$ ($\approx 5.7\ \mathrm{aA}/\sqrt{\mathrm{Hz}}$), or $\overline{i^2} = 3.20\times 10^{-35}\,\Delta f\ \mathrm{A^2}$ in bandwidth $\Delta f$.

### Step 3 — Physical check and comparison with the super-β bipolar pair

For context, in the companion super-β bipolar differential pair (Gray Problem 11.11, with $I_{EE}=1\ \mu\mathrm{A}$, $\beta_1=\beta_2=5000$, $r_{b1}=r_{b2}=500\ \Omega$, and $kT/q=26\ \mathrm{mV}$, giving $I_C \approx 0.5\ \mu\mathrm{A}$, $g_m \approx 19.2\ \mu\mathrm{A/V}$, and $I_B = 0.1\ \mathrm{nA}$), the equivalent input generators are $\overline{v^2}/\Delta f \approx 8.80\times 10^{-16}\ \mathrm{V^2/Hz}$ ($\approx 29.7\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$) and $\overline{i^2}/\Delta f \approx 3.20\times 10^{-29}\ \mathrm{A^2/Hz}$ ($\approx 5.66\ \mathrm{fA}/\sqrt{\mathrm{Hz}}$). Compared with that bipolar stage, the MOS pair has a mean-square voltage noise about $20\times$ lower ($8.80\times 10^{-16}/4.43\times 10^{-17} \approx 19.9$, or $\approx 4.5\times$ lower in rms voltage), because $g_m = 0.5\ \mathrm{mA/V}$ is much larger than $19.2\ \mu\mathrm{A/V}$, and a mean-square current noise six orders of magnitude lower, because $I_G = 0.1\ \mathrm{fA}$ is $10^6$ times smaller than the $0.1\ \mathrm{nA}$ base current. In practical MOS stages, however, $1/f$ flicker noise can dominate $\overline{v^2}$ at low frequencies and nonzero $C_{gs}$ introduces an $\omega^2 C_{gs}^2$-dependent current noise term at high frequencies.
