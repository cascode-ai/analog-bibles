# Detailed solution - A025

Evaluate the MOS threshold-voltage expression term by term at room temperature ($T = 300\ \mathrm{K}$): the Fermi potentials of the p-type substrate and $\mathrm{n}^+$ silicon gate determine the gate–substrate work-function difference $\phi_{MS}$; the unit-area oxide capacitance $C_{ox}$ converts the zero-bias depletion charge $Q_{b0}$ and positive interface charge $Q_{ss}$ into voltage terms to give the zero-bias threshold $V_{T0}$; finally, the body-effect term accounts for $V_{SB} = 2\ \mathrm{V}$.

At $T = 300\ \mathrm{K}$, use the standard silicon constants $V_t = kT/q = 0.0259\ \mathrm{V}$, $n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$, $q = 1.6\times10^{-19}\ \mathrm{C}$, $\varepsilon_0 = 8.854\times10^{-14}\ \mathrm{F/cm}$, $\varepsilon_{ox} = 3.9\varepsilon_0$, and $\varepsilon_{Si} = 11.7\varepsilon_0 = 1.036\times10^{-12}\ \mathrm{F/cm}$.

### Step 1 — Fermi potentials and $\phi_{MS}$

Using $\phi_{Fp} = -V_t\ln(N_A/n_i)$ for the p-type substrate ($N_A = 3\times10^{16}\ \mathrm{cm^{-3}}$) and Allen's non-degenerate Boltzmann formula $\phi_{Fn} = V_t\ln(N_D/n_i)$ for the $\mathrm{n}^+$ polysilicon gate ($N_D = 4\times10^{19}\ \mathrm{cm^{-3}}$, close to the degenerate half-bandgap value $\approx 0.55\text{–}0.56\ \mathrm{V}$):

$$
\phi_F(\text{substrate}) = -(0.0259\ \mathrm{V})\ln\!\left(\frac{3\times10^{16}}{1.45\times10^{10}}\right) = -0.3767\ \mathrm{V} \approx -0.377\ \mathrm{V},
$$

$$
\phi_F(\text{gate}) = (0.0259\ \mathrm{V})\ln\!\left(\frac{4\times10^{19}}{1.45\times10^{10}}\right) = 0.5630\ \mathrm{V} \approx 0.563\ \mathrm{V}.
$$

The gate–substrate work-function difference is

$$
\phi_{MS} = \phi_F(\text{substrate}) - \phi_F(\text{gate}) = -0.3767\ \mathrm{V} - 0.5630\ \mathrm{V} = -0.9397\ \mathrm{V} \approx -0.940\ \mathrm{V}.
$$

Strong inversion requires a zero-bias surface band bending of $-2\phi_F(\text{substrate}) = 2|\phi_F| = 0.7533\ \mathrm{V} \approx 0.753\ \mathrm{V}$.

### Step 2 — Oxide capacitance per unit area

Converting the oxide thickness $t_{ox} = 200\ \text{\AA} = 200\times10^{-8}\ \mathrm{cm}$ (since $1\ \text{\AA} = 10^{-8}\ \mathrm{cm}$):

$$
C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9(8.854\times10^{-14}\ \mathrm{F/cm})}{200\times10^{-8}\ \mathrm{cm}} = 1.7265\times10^{-7}\ \mathrm{F/cm^2} \approx 1.727\times10^{-7}\ \mathrm{F/cm^2}.
$$

### Step 3 — Depletion-charge and interface-charge terms

At zero source–bulk bias, the depletion charge per unit area at strong inversion is

$$
Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A(2|\phi_F|)}
= -\sqrt{2(1.6\times10^{-19}\ \mathrm{C})(1.036\times10^{-12}\ \mathrm{F/cm})(3\times10^{16}\ \mathrm{cm^{-3}})(0.7533\ \mathrm{V})}
= -8.655\times10^{-8}\ \mathrm{C/cm^2},
$$

which contributes

$$
-\frac{Q_{b0}}{C_{ox}} = \frac{8.655\times10^{-8}\ \mathrm{C/cm^2}}{1.7265\times10^{-7}\ \mathrm{F/cm^2}} = 0.5013\ \mathrm{V} \approx 0.501\ \mathrm{V}.
$$

With positive interface-ion density $N_{ss} = 10^{10}\ \mathrm{cm^{-2}}$, the fixed interface charge $Q_{ss} = qN_{ss}$ contributes

$$
\frac{Q_{ss}}{C_{ox}} = \frac{qN_{ss}}{C_{ox}} = \frac{(1.6\times10^{-19}\ \mathrm{C})(10^{10}\ \mathrm{cm^{-2}})}{1.7265\times10^{-7}\ \mathrm{F/cm^2}} = 0.0093\ \mathrm{V}.
$$

### Step 4 — Zero-bias threshold $V_{T0}$ and body-effect coefficient $\gamma$

Summing the four contributions (retaining four decimal places before rounding):

$$
V_{T0} = \phi_{MS} - 2\phi_F - \frac{Q_{b0}}{C_{ox}} - \frac{Q_{ss}}{C_{ox}}
= (-0.9397 + 0.7533 + 0.5013 - 0.0093)\ \mathrm{V} = 0.3057\ \mathrm{V} \approx 0.306\ \mathrm{V}.
$$

The body-effect coefficient is

$$
\gamma = \frac{\sqrt{2q\varepsilon_{Si}N_A}}{C_{ox}}
= \frac{\sqrt{2(1.6\times10^{-19})(1.036\times10^{-12})(3\times10^{16})}\ \mathrm{C\,cm^{-2}\,V^{-1/2}}}{1.7265\times10^{-7}\ \mathrm{F/cm^2}}
= 0.5776\ \mathrm{V^{1/2}} \approx 0.578\ \mathrm{V^{1/2}}.
$$

### Step 5 — Threshold voltage at $V_{SB} = 2\ \mathrm{V}$

Applying the threshold equation with reverse source–bulk bias $V_{SB} = 2\ \mathrm{V}$:

$$
\begin{aligned}
V_T &= V_{T0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB}} - \sqrt{2|\phi_F|}\right)\\
&= 0.3057\ \mathrm{V} + (0.5776\ \mathrm{V^{1/2}})\left(\sqrt{0.7533 + 2}\ \mathrm{V^{1/2}} - \sqrt{0.7533}\ \mathrm{V^{1/2}}\right)\\
&= 0.3057\ \mathrm{V} + (0.5776\ \mathrm{V^{1/2}})(1.6593 - 0.8679)\ \mathrm{V^{1/2}}\\
&= 0.3057\ \mathrm{V} + 0.4571\ \mathrm{V} = 0.7628\ \mathrm{V} \approx 0.763\ \mathrm{V}.
\end{aligned}
$$

The $2\ \mathrm{V}$ reverse source–bulk bias raises the threshold voltage by $0.457\ \mathrm{V}$, from $0.306\ \mathrm{V}$ to $0.763\ \mathrm{V}$. The positive interface charge shifts $V_T$ downward by only $9.3\ \mathrm{mV}$, whereas the gate–substrate work-function difference and bulk depletion charge dominate.
