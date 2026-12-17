# Detailed solution - A028

The zero-bias threshold voltage of an n-channel MOS transistor is

$$
V_{T0}=\phi_{MS}-2\phi_F-\frac{Q_{b0}}{C_{ox}}-\frac{Q_{ss}}{C_{ox}}.
$$

Only the gate-oxide capacitance per unit area $C_{ox}=\varepsilon_{ox}/t_{ox}$ depends on the oxide thickness $t_{ox}$; $\phi_{MS}$, $\phi_F$, $Q_{b0}$ and $Q_{ss}$ depend only on the dopings and the oxide–silicon interface. Therefore, compute the thickness-independent terms once at room temperature ($T=300$ K, $V_t=kT/q=0.0259$ V, $n_i=1.45\times10^{10}\ \mathrm{cm^{-3}}$, $q=1.6\times10^{-19}$ C, $\varepsilon_0=8.854\times10^{-14}$ F/cm), evaluate the two charge terms for each oxide thickness, and confirm the difference directly.

### Step 1 — Terms independent of $t_{ox}$

For the p-type substrate ($N_A=3\times10^{16}\ \mathrm{cm^{-3}}$) and the $\mathrm{n}^+$ polysilicon gate ($N_D=4\times10^{19}\ \mathrm{cm^{-3}}$), the Fermi potentials are

$$
\phi_F(\text{sub})=-V_t\ln\frac{N_A}{n_i}=-(0.0259\ \mathrm V)\ln\frac{3\times10^{16}}{1.45\times10^{10}}=-0.377\ \mathrm V,
$$

$$
\phi_F(\text{gate})=+V_t\ln\frac{N_D}{n_i}=(0.0259\ \mathrm V)\ln\frac{4\times10^{19}}{1.45\times10^{10}}=0.563\ \mathrm V.
$$

The gate–substrate work-function difference and the strong-inversion surface potential are

$$
\phi_{MS}=\phi_F(\text{sub})-\phi_F(\text{gate})=-0.377\ \mathrm V-0.563\ \mathrm V=-0.940\ \mathrm V,\qquad -2\phi_F(\text{sub})=0.753\ \mathrm V.
$$

With $\varepsilon_{Si}=11.7\varepsilon_0=1.036\times10^{-12}$ F/cm, the zero-bias depletion charge per unit area is

$$
Q_{b0}=-\sqrt{2q\varepsilon_{Si}N_A|-2\phi_F(\text{sub})|}=-\sqrt{2(1.6\times10^{-19}\ \mathrm C)(1.036\times10^{-12}\ \mathrm{F/cm})(3\times10^{16}\ \mathrm{cm^{-3}})(0.753\ \mathrm V)}=-8.66\times10^{-8}\ \mathrm{C/cm^2},
$$

and the fixed positive interface charge density ($N_{ss}=10^{10}\ \mathrm{cm^{-2}}$) gives

$$
Q_{ss}=qN_{ss}=(1.6\times10^{-19}\ \mathrm C)(10^{10}\ \mathrm{cm^{-2}})=1.6\times10^{-9}\ \mathrm{C/cm^2}.
$$

### Step 2 — Threshold voltage for each oxide thickness

With $\varepsilon_{ox}=3.9\varepsilon_0=3.453\times10^{-13}$ F/cm and $1\ \text{Å}=10^{-8}$ cm, for $t_{ox}=200$ Å:

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=\frac{3.453\times10^{-13}\ \mathrm{F/cm}}{200\times10^{-8}\ \mathrm{cm}}=1.727\times10^{-7}\ \mathrm{F/cm^2},
$$

$$
V_{T0}=\phi_{MS}-2\phi_F(\text{sub})-\frac{Q_{b0}}{C_{ox}}-\frac{Q_{ss}}{C_{ox}}=-0.940+0.753+0.501-0.0093=0.306\ \mathrm V.
$$

Repeating for $t_{ox}=210$ Å ($C_{ox}=3.453\times10^{-13}/(210\times10^{-8})=1.644\times10^{-7}\ \mathrm{F/cm^2}$):

| $t_{ox}$ | $C_{ox}$ ($\mathrm{F/cm^2}$) | $-Q_{b0}/C_{ox}$ | $Q_{ss}/C_{ox}$ | $V_{T0}$ |
|---|---|---|---|---|
| 200 Å | $1.727\times10^{-7}$ | 0.501 V | 0.0093 V | 0.306 V |
| 210 Å | $1.644\times10^{-7}$ | 0.526 V | 0.0097 V | 0.330 V |

### Step 3 — Threshold voltage difference

Since $1/C_{ox}=t_{ox}/\varepsilon_{ox}$, only the two charge terms change with $\Delta t_{ox}=210\ \text{Å}-200\ \text{Å}=10\ \text{Å}$:

$$
\Delta V_{T0}=V_{T0}(210\ \text{Å})-V_{T0}(200\ \text{Å})=\left(-Q_{b0}-Q_{ss}\right)\frac{\Delta t_{ox}}{\varepsilon_{ox}}
=\frac{(8.66-0.16)\times10^{-8}\ \mathrm{C/cm^2}\times(10\times10^{-8}\ \mathrm{cm})}{3.453\times10^{-13}\ \mathrm{F/cm}}=0.0246\ \mathrm V.
$$

The 5% thicker oxide raises the zero-bias threshold by $24.6$ mV ($\approx 25$ mV), from $0.306$ V to $0.330$ V. The increase comes from the net charge $-Q_{b0}-Q_{ss}$ that the gate must balance across a smaller oxide capacitance; the negative depletion charge dominates, while the positive interface charge slightly offsets it.
