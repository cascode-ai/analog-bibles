# Detailed solution - A029

Evaluate the n-channel MOS zero-bias threshold voltage $V_{T0}=\phi_{MS}-2\phi_F-Q_{b0}/C_{ox}-Q_{ss}/C_{ox}$ and body factor $\gamma=\sqrt{2q\varepsilon_{Si}N_A}/C_{ox}$ at room temperature ($T=300$ K, $V_t=kT/q=0.0259$ V, $n_i=1.45\times10^{10}\ \mathrm{cm^{-3}}$, $q=1.6\times10^{-19}$ C, $\varepsilon_0=8.854\times10^{-14}$ F/cm): compute the Fermi potentials and work-function difference from the dopings, find the oxide capacitance from $t_{ox}$, convert the depletion and interface charges into voltages through $C_{ox}$, and evaluate $\gamma$.

### Step 1 — Fermi potentials and $\phi_{MS}$

For the p-type substrate ($N_A=7\times10^{16}\ \mathrm{cm^{-3}}$) and the $\mathrm{n}^+$ silicon gate ($N_D=1\times10^{19}\ \mathrm{cm^{-3}}$),

$$
\phi_F(\text{sub})=-V_t\ln\frac{N_A}{n_i}=-(0.0259\ \mathrm V)\ln\frac{7\times10^{16}}{1.45\times10^{10}}=-0.399\ \mathrm V,
$$

$$
\phi_F(\text{gate})=+V_t\ln\frac{N_D}{n_i}=(0.0259\ \mathrm V)\ln\frac{1\times10^{19}}{1.45\times10^{10}}=0.527\ \mathrm V,
$$

$$
\phi_{MS}=\phi_F(\text{sub})-\phi_F(\text{gate})=-0.399\ \mathrm V-0.527\ \mathrm V=-0.926\ \mathrm V,\qquad -2\phi_F(\text{sub})=0.797\ \mathrm V.
$$

### Step 2 — Oxide capacitance

With $\varepsilon_{ox}=3.9\varepsilon_0$ and $t_{ox}=200\ \text{Å}=200\times10^{-8}$ cm,

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=\frac{3.9(8.854\times10^{-14}\ \mathrm{F/cm})}{200\times10^{-8}\ \mathrm{cm}}=1.727\times10^{-7}\ \mathrm{F/cm^2}.
$$

### Step 3 — Charge terms

With $\varepsilon_{Si}=11.7\varepsilon_0=1.036\times10^{-12}$ F/cm, the zero-bias depletion charge per unit area is

$$
Q_{b0}=-\sqrt{2q\varepsilon_{Si}N_A\,2|\phi_F(\text{sub})|}
=-\sqrt{2(1.6\times10^{-19}\ \mathrm C)(1.036\times10^{-12}\ \mathrm{F/cm})(7\times10^{16}\ \mathrm{cm^{-3}})(0.797\ \mathrm V)}
=-1.36\times10^{-7}\ \mathrm{C/cm^2},
$$

so $-Q_{b0}/C_{ox}=0.788$ V. The positive interface charge density ($N_{ss}=10^{10}\ \mathrm{cm^{-2}}$) gives $Q_{ss}=qN_{ss}=(1.6\times10^{-19}\ \mathrm C)(10^{10}\ \mathrm{cm^{-2}})=1.6\times10^{-9}\ \mathrm{C/cm^2}$ and $Q_{ss}/C_{ox}=0.0093$ V.

### Step 4 — Zero-bias threshold voltage

$$
V_{T0}=\phi_{MS}-2\phi_F(\text{sub})-\frac{Q_{b0}}{C_{ox}}-\frac{Q_{ss}}{C_{ox}}
=-0.926+0.797+0.788-0.0093=0.650\ \mathrm V.
$$

### Step 5 — Body factor

$$
\gamma=\frac{\sqrt{2q\varepsilon_{Si}N_A}}{C_{ox}}
=\frac{\sqrt{2(1.6\times10^{-19})(1.036\times10^{-12})(7\times10^{16})}\ \mathrm{C\,cm^{-2}V^{-1/2}}}{1.727\times10^{-7}\ \mathrm{F/cm^2}}
=\frac{1.523\times10^{-7}}{1.727\times10^{-7}}\ \mathrm{V^{1/2}}=0.882\ \mathrm{V^{1/2}}.
$$

Compared with a lighter substrate doping of $3\times10^{16}\ \mathrm{cm^{-3}}$ (where $V_{T0}\approx0.31$ V and $\gamma\approx0.58\ \mathrm{V^{1/2}}$ for the same $t_{ox}=200$ Å and $N_D=4\times10^{19}\ \mathrm{cm^{-3}}$), the heavier substrate doping raises both parameters: the depletion charge magnitude grows roughly as $\sqrt{N_A}$ (and the slightly lower gate doping shifts $\phi_{MS}$ up by $36$ mV), while $\gamma$ scales strictly as $\sqrt{N_A}$.
