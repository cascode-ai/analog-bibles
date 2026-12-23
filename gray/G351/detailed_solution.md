# Detailed solution - G351

With an ideal voltage source driving the input, only the equivalent input noise voltage of the emitter-degenerated common-emitter stage matters. Find the small-signal parameters, derive the spot equivalent input noise voltage spectral density (both via the standard textbook approximation and via exact nodal analysis), integrate it over the 20-kHz brick-wall band, and judge suitability for a low-impedance source from the equivalent noise resistance and noise figure.

### Step 1 — Active noise generator and small-signal parameters

For a source with resistance $R_S$, the total input-referred mean-square noise voltage spectral density is

$$
\frac{\overline{v_{i,\mathrm{tot}}^2}}{\Delta f}
= 4kTR_S + \frac{\overline{v_i^2}}{\Delta f} + \frac{\overline{i_i^2}}{\Delta f}R_S^2
+ 2R_S\,\mathrm{Re}\!\left(\frac{\overline{v_i i_i^*}}{\Delta f}\right).
$$

Because the stage is driven by an ideal voltage source ($R_S = 0$), the source thermal noise, the input noise current term, and the correlation term all vanish identically, leaving only $\overline{v_i^2}/\Delta f$.

For the forward-active NPN transistor biased at $I_C = 0.5\ \mathrm{mA}$ with $\beta = 100$, $r_b = 100\ \Omega$, $R_E = 1\ \mathrm{k\Omega}$, $R_L = 10\ \mathrm{k\Omega}$, and $V_T = kT/q = 26\ \mathrm{mV}$, the hybrid-$\pi$ parameters are

$$
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} = 19.23\ \mathrm{mS}
\quad\left(\frac{1}{g_m} = 52.0\ \Omega,\ \frac{1}{2g_m} = 26.0\ \Omega\right),
$$

$$
r_\pi = \frac{\beta}{g_m} = \frac{100}{19.23\ \mathrm{mS}} = 5.20\ \mathrm{k\Omega}, \qquad
I_B = \frac{I_C}{\beta} = 5.0\ \mu\mathrm{A}.
$$

Neglecting the Early effect ($r_o$ is not specified), the small-signal input resistance and voltage gain are

$$
R_{\mathrm{in}} = r_b + r_\pi + (\beta+1)R_E = 0.1 + 5.2 + 101(1.0) = 106.3\ \mathrm{k\Omega} > 100\ \mathrm{k\Omega},
$$

$$
A_v = \frac{v_o}{v_s} = -\frac{\beta R_L}{r_b + r_\pi + (\beta+1)R_E}
= -\frac{100(10\ \mathrm{k\Omega})}{106.3\ \mathrm{k\Omega}} = -9.407 \approx -9.41,
$$

compared with the quick estimate $|A_v| \approx R_L/(R_E + 1/g_m) = 10\ \mathrm{k\Omega}/(1.052\ \mathrm{k\Omega}) = 9.506 \approx 9.51$.

### Step 2 — Spot input-referred noise voltage spectral density

#### (a) Standard textbook approximation

In the usual emitter-degeneration approximation (neglecting the load resistance, $r_b$ in the $i_b$ path, and $(R_E + r_b)/\beta$ in the $i_c$ path), the unbypassed emitter resistor $R_E$ adds its thermal noise $4kTR_E$ and the drop $2qI_BR_E^2$ of the base shot noise across it to the transistor's own voltage generator $4kT(r_b + 1/(2g_m))$:

$$
\frac{\overline{v_i^2}}{\Delta f}
\approx 4kT\!\left(r_b + \frac{1}{2g_m} + R_E\right) + 2qI_B R_E^2
= (1.66\times10^{-20}\ \mathrm{V\cdot C})(1126\ \Omega) + 2(1.6\times10^{-19}\ \mathrm{C})(5.0\times10^{-6}\ \mathrm{A})(10^3\ \Omega)^2
= 2.029\times10^{-17}\ \mathrm{V^2/Hz},
$$

corresponding to $R_{\mathrm{eq}} = (\overline{v_i^2}/\Delta f)/(4kT) = 1222\ \Omega$ and $4.50\ \mathrm{nV/\sqrt{Hz}}$. Adding the 10-kΩ load referred through the approximate gain $|A_v| \approx 9.51$ contributes $4kT(R_L/|A_v|^2) = 4kT(110.7\ \Omega) \approx 4kT(111\ \Omega) = 1.837\times10^{-18}\ \mathrm{V^2/Hz}$, raising the approximate total to $2.213\times10^{-17}\ \mathrm{V^2/Hz}$ ($R_{\mathrm{eq}} = 1333\ \Omega$, $4.70\ \mathrm{nV/\sqrt{Hz}}$).

#### (b) Exact small-signal nodal derivation

To obtain the exact density without having to track two-port correlation separately, short the input ($v_s = 0$) and solve KCL at the internal base $B'$, emitter $E$, and collector $C$ for the five mutually uncorrelated physical white noise sources: base thermal noise $v_{rb}$ ($4kTr_b$), emitter-resistor thermal noise $v_{RE}$ ($4kTR_E$), base shot noise $i_b$ from $B'$ to $E$ ($2qI_B$), collector shot noise $i_c$ from $C$ to $E$ ($2qI_C$), and load thermal noise $i_{RL}$ across $R_L$ ($4kT/R_L$). Dividing each source's output-voltage transfer function by $A_v$ gives the exact input-referred gain $H_{\mathrm{in}}$:

$$
H_{\mathrm{in}}(v_{rb}) = 1, \qquad
H_{\mathrm{in}}(v_{RE}) = -1, \qquad
H_{\mathrm{in}}(i_b) = -(R_E + r_b),
$$

$$
H_{\mathrm{in}}(i_c) = \frac{r_\pi + r_b + R_E}{\beta} = \frac{1}{g_m} + \frac{R_E + r_b}{\beta}, \qquad
H_{\mathrm{in}}(i_{RL}) = \frac{R_L}{|A_v|} = R_E + \frac{1}{g_m} + \frac{R_E + r_b}{\beta}.
$$

Crucially, because $i_c$ flows between collector and emitter rather than collector and ground, $i_c$ enters the emitter node and undergoes emitter degeneration; its input-referred resistance is only $52.0 + 11.0 = 63.0\ \Omega$, not $R_E + 1/g_m$. Summing the five uncorrelated mean-square contributions yields:

| Noise source | Expression | Spot PSD ($\mathrm{V^2/Hz}$) | Equivalent resistance $R_{\mathrm{eq}}$ ($\Omega$) |
|---|---|---|---|
| Base resistance $r_b$ | $4kTr_b$ | $1.660\times10^{-18}$ | $100.0$ |
| Emitter resistor $R_E$ | $4kTR_E$ | $1.660\times10^{-17}$ | $1000.0$ |
| Base shot noise $i_b$ | $2qI_B(R_E + r_b)^2$ | $1.936\times10^{-18}$ | $116.6$ |
| Collector shot noise $i_c$ | $2qI_C\left(\frac{1}{g_m} + \frac{R_E + r_b}{\beta}\right)^2$ | $6.350\times10^{-19}$ | $38.3$ |
| Load resistor $R_L$ | $\frac{4kT}{R_L}\left(\frac{R_L}{|A_v|}\right)^2 = \frac{4kT R_L}{|A_v|^2}$ | $1.876\times10^{-18}$ | $113.0$ |
| **Total (without $R_L$)** | — | **$2.083\times10^{-17}$** | **$1255$** |
| **Total (with $R_L$)** | — | **$2.271\times10^{-17}$** | **$1368$** |

In the two-port $(v_{i,Q}, i_{i,Q})$ view of the transistor alone, the $0.54\times10^{-18}\ \mathrm{V^2/Hz}$ ($32.5\ \Omega$) increase from the textbook no-load formula ($2.029\times10^{-17}$) to the exact no-load density ($2.083\times10^{-17}$) comes from retaining $r_b$ in $(R_E + r_b)^2$ and $(R_E + r_b)/\beta$ in $(1/g_m + (R_E + r_b)/\beta)^2$, which captures the positive correlation between $v_{i,Q}$ and $i_{i,Q}$ ($29.5\ \Omega$) together with the small $2qI_Br_b^2$ and $2qI_C(R_E/\beta)^2$ terms. (The slight difference between $4kT/(2g_m) = 4.316\times10^{-19}$ and $2qI_C/g_m^2 = 4.326\times10^{-19}\ \mathrm{V^2/Hz}$ is only $0.24\%$, arising from the rounded constants $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ and $kT/q = 26\ \mathrm{mV}$.)

### Step 3 — Total noise in dc–20 kHz

The spectral density is white, and the sharp cutoff gives a brick-wall noise bandwidth of $\Delta f = 20\ \mathrm{kHz}$:

- Standard no-load approximation:
  $$
  v_{i,\mathrm{rms}} = \sqrt{(2.029\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^{4}\ \mathrm{Hz})} = 0.637\ \mu\mathrm{V} \approx 0.64\ \mu\mathrm{V}\quad (4.50\ \mathrm{nV/\sqrt{Hz}}).
  $$
- Exact without load:
  $$
  v_{i,\mathrm{rms}} = \sqrt{(2.083\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^{4}\ \mathrm{Hz})} = 0.646\ \mu\mathrm{V} \approx 0.65\ \mu\mathrm{V}\quad (4.56\ \mathrm{nV/\sqrt{Hz}}).
  $$
- Exact with the 10-kΩ load included:
  $$
  v_{i,\mathrm{rms}} = \sqrt{(2.271\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^{4}\ \mathrm{Hz})} = 0.674\ \mu\mathrm{V} \approx 0.67\ \mu\mathrm{V}\quad (4.77\ \mathrm{nV/\sqrt{Hz}}).
  $$

Thus the total equivalent input noise voltage is $\approx 0.64\text{–}0.67\ \mu\mathrm{V}$ rms (about $4.5\text{–}4.8\ \mathrm{nV/\sqrt{Hz}}$).

### Step 4 — Suitability for a low-impedance source

The thermal noise of the 1-kΩ emitter resistor dominates (about 80%–82% of the noise density without $R_L$, and 73% with $R_L$ included), and the whole amplifier behaves like an equivalent input noise resistance of $R_{\mathrm{eq}} = (\overline{v_i^2}/\Delta f)/(4kT) \approx 1.22\text{–}1.37\ \mathrm{k\Omega}$ ($\approx 1.2\text{–}1.4\ \mathrm{k\Omega}$). In rms noise voltage this is roughly 28–30 times quieter than placing 100 kΩ in series with the base ($\approx 18.9\ \mu\mathrm{V}$ rms, nearly 800 times higher in noise power), and reasonable among ways of obtaining $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$.

For a genuinely low-impedance source with source resistance $R_S$, however, the amplifier noise still dominates. With a finite $R_S$ in series with $v_s$, $R_S$ adds directly to $r_b$ in the $i_b$, $i_c$, and $i_{RL}$ transfer gains of Step 2(b), so the exact noise figure (including both $\overline{i_i^2}$ and correlation) is $\mathrm{NF} = 10\log_{10}\!\left[1 + (\overline{v_{i,\mathrm{amp}}^2}/\Delta f)/(4kTR_S)\right]$ evaluated with $r_b \to r_b + R_S$. Comparing this against the voltage-noise-only estimate $\mathrm{NF}_{v} = 10\log_{10}\!\left[1 + (\overline{v_i^2}/\Delta f)/(4kTR_S)\right]$ with $\overline{v_i^2}/\Delta f = 2.03\text{–}2.27\times10^{-17}\ \mathrm{V^2/Hz}$:

| $R_S$ | Voltage-noise-only $\mathrm{NF}_v$ | Exact $\mathrm{NF}$ (no $R_L$ – with $R_L$) |
|---|---|---|
| $50\ \Omega$ | $14.1\text{–}14.5\ \mathrm{dB}$ | $14.2\text{–}14.6\ \mathrm{dB}$ |
| $600\ \Omega$ | $4.8\text{–}5.2\ \mathrm{dB}$ | $5.3\text{–}5.5\ \mathrm{dB}$ |

(At $R_S = 600\ \Omega$, the extra $\approx 0.35\ \mathrm{dB}$ above $\mathrm{NF}_v$ comes mainly from the base-shot-noise cross term $2(R_E + r_b)R_S\cdot 2qI_B$, equivalent to $127\ \Omega$, plus $35\ \Omega$ from $\overline{i_i^2}R_S^2$.)

A low-impedance source does not need $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$. Removing $R_E$ leaves an equivalent noise resistance of only $r_b + \frac{1}{2g_m} = 126\ \Omega$ (exact $128\ \Omega$ including $R_L$, i.e. $1.45\text{–}1.46\ \mathrm{nV/\sqrt{Hz}}$ and $0.205\text{–}0.206\ \mu\mathrm{V}$ rms in 20 kHz) — roughly 10 dB quieter (lowering the exact NF to $5.6\ \mathrm{dB}$ at $50\ \Omega$ and $1.1\ \mathrm{dB}$ at $600\ \Omega$). Hence the circuit is acceptable among high-input-resistance stages, but unbypassed emitter degeneration is not the best choice when the source impedance is low.
