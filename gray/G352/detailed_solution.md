# Detailed solution - G352

With an ideal voltage source, only the equivalent input noise voltage of the low-current common-emitter stage matters. Find the small-signal parameters, derive the spot input-referred noise voltage spectral density, integrate it over the 20-kHz brick-wall band, and evaluate suitability for a low-impedance source from the equivalent noise resistance.

### Step 1 — Active noise generator and small-signal parameters

For a source with resistance $R_S$, the total input-referred mean-square noise voltage spectral density is

$$
\frac{\overline{v_{i,\mathrm{tot}}^2}}{\Delta f} = 4kTR_S + \frac{\overline{v_i^2}}{\Delta f} + \frac{\overline{i_i^2}}{\Delta f}R_S^2 + 2R_S\,\mathrm{Re}\!\left(\frac{\overline{v_i i_i^*}}{\Delta f}\right).
$$

Because the stage is driven by an ideal voltage source ($R_S = 0$), the source thermal noise, the input noise current term, and the correlation term all vanish identically, leaving only $\overline{v_i^2}/\Delta f$. Thus the small input noise current of this low-current stage brings no benefit here.

For the forward-active NPN transistor biased at $I_C = 13\ \mu\mathrm{A}$ with $\beta = 50$, $r_b = 100\ \Omega$, $R_L = 10\ \mathrm{k\Omega}$, and $V_T = kT/q = 26\ \mathrm{mV}$, the hybrid-$\pi$ parameters are

$$
g_m = \frac{I_C}{V_T} = \frac{13\ \mu\mathrm{A}}{26\ \mathrm{mV}} = 0.5\ \mathrm{mS}, \qquad
r_\pi = \frac{\beta}{g_m} = \frac{50}{0.5\ \mathrm{mS}} = 100\ \mathrm{k\Omega}, \qquad
I_B = \frac{I_C}{\beta} = 0.26\ \mu\mathrm{A}.
$$

The small-signal input resistance is $R_{\mathrm{in}} = r_b + r_\pi = 100.1\ \mathrm{k\Omega} \approx 100\ \mathrm{k\Omega}$ (matching the stated value, with $r_\pi \gg r_b$), and the voltage gain magnitude is

$$
|A_v| = g_m R_L \frac{r_\pi}{r_b + r_\pi} = (0.5\ \mathrm{mS})(10\ \mathrm{k\Omega})\frac{100}{100.1} = 4.995 \approx g_m R_L = 5.
$$

(A finite noiseless output resistance $r_o$ is not specified; even if present in parallel with $R_L$, it would scale the signal current and all collector-node noise currents identically and cancel out of the input-referred noise voltage.)

### Step 2 — Spot input-referred noise voltage spectral density

Short the input ($v_s = 0$) to find $\overline{v_i^2}/\Delta f$. Neglecting flicker noise and capacitances, there are four independent white noise sources:

1. **Base resistance thermal noise** $\overline{v_{rb}^2}/\Delta f = 4kTr_b$ in series with the base, which refers directly to the input as $4kTr_b = (1.66\times10^{-20}\ \mathrm{V\cdot C})(100\ \Omega) = 1.66\times10^{-18}\ \mathrm{V^2/Hz}$.
2. **Base-current shot noise** $\overline{i_b^2}/\Delta f = 2qI_B$ across the internal base-emitter junction. With $v_s = 0$, it develops a voltage across $r_b \parallel r_\pi$ and refers to the input as $2qI_B r_b^2 = 2(1.6\times10^{-19}\ \mathrm{C})(0.26\times10^{-6}\ \mathrm{A})(100\ \Omega)^2 = 8.32\times10^{-22}\ \mathrm{V^2/Hz}$ (equivalent to $0.05\ \Omega$), which is completely negligible.
3. **Collector-current shot noise** $\overline{i_c^2}/\Delta f = 2qI_C$ at the collector. Referring it to the input through $g_m^2$ (since $r_\pi \gg r_b$) gives
   $$
   \frac{2qI_C}{g_m^2} = \frac{2q(g_m V_T)}{g_m^2} = \frac{2kT}{g_m} = 4kT\left(\frac{1}{2g_m}\right),
   $$
   with $\frac{1}{2g_m} = \frac{1}{2(0.5\ \mathrm{mS})} = 1\ \mathrm{k\Omega}$, contributing $4kT(1000\ \Omega) = 1.66\times10^{-17}\ \mathrm{V^2/Hz}$. (Evaluating $2qI_C/g_m^2$ directly with $q = 1.6\times10^{-19}\ \mathrm{C}$ gives $1.664\times10^{-17}\ \mathrm{V^2/Hz}$, a 0.24% rounding difference from $4qV_T = 1.664\times10^{-20}$ vs. $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$.)
4. **Load-resistor thermal noise** $\overline{i_L^2}/\Delta f = 4kT/R_L$ in parallel with $R_L$. Referring it to the input through $g_m^2$ gives $\frac{4kT}{g_m^2 R_L}$, whose equivalent noise resistance is
   $$
   \frac{1}{g_m^2 R_L} = \frac{1}{(0.5\ \mathrm{mS})^2(10\ \mathrm{k\Omega})} = 400\ \Omega,
   $$
   contributing $4kT(400\ \Omega) = 6.64\times10^{-18}\ \mathrm{V^2/Hz}$.

Summing the uncorrelated contributions gives the spot input-referred noise voltage spectral density:

$$
\frac{\overline{v_i^2}}{\Delta f} = 4kT\left(r_b + \frac{1}{2g_m}\right) + \frac{4kT}{g_m^2 R_L}
= (1.66\times10^{-20}\ \mathrm{V\cdot C})(100 + 1000 + 400)\ \Omega = 2.49\times10^{-17}\ \mathrm{V^2/Hz},
$$

corresponding to an equivalent noise resistance $R_{\mathrm{eq}} = 1.5\ \mathrm{k\Omega}$ and spot noise voltage $\sqrt{2.49\times10^{-17}}\ \mathrm{V}/\sqrt{\mathrm{Hz}} \approx 4.99\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$. Without the load term, $R_{\mathrm{eq}} = 1.1\ \mathrm{k\Omega}$ and $\overline{v_i^2}/\Delta f = 4kT(1100\ \Omega) = 1.826\times10^{-17}\ \mathrm{V^2/Hz}$ ($\approx 4.27\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$). (Retaining the exact divider factor $\left(\frac{r_b+r_\pi}{r_\pi}\right)^2 = 1.002$ and $2qI_B r_b^2$ changes the PSD by only 0.2%.)

### Step 3 — Total noise in dc–20 kHz

Because the spectral density is white across the sharp-cutoff (brick-wall) bandwidth $\Delta f = 20\ \mathrm{kHz} = 2\times10^4\ \mathrm{Hz}$,

$$
v_{i,\mathrm{rms}} = \sqrt{\frac{\overline{v_i^2}}{\Delta f}\,\Delta f}
= \sqrt{(2.49\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^4\ \mathrm{Hz})}
= 0.706\ \mu\mathrm{V} \approx 0.71\ \mu\mathrm{V}.
$$

For the transistor alone (using the unrounded PSD $1.826\times10^{-17}\ \mathrm{V^2/Hz}$),

$$
v_{i,\mathrm{rms,BJT}} = \sqrt{(1.826\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^4\ \mathrm{Hz})}
= 0.604\ \mu\mathrm{V} \approx 0.60\ \mu\mathrm{V}.
$$

(Evaluating $2qI_C/g_m^2$ directly gives $0.706\ \mu\mathrm{V}$ with $R_L$ and $0.605\ \mu\mathrm{V} \approx 0.60\ \mu\mathrm{V}$ without $R_L$; keeping the exact $r_b/r_\pi$ factor gives $0.707\ \mu\mathrm{V}$ and $0.606\ \mu\mathrm{V}$.)

### Step 4 — Suitability for a low-impedance source

The equivalent input noise resistance is $R_{\mathrm{eq}} = r_b + \frac{1}{2g_m} + \frac{1}{g_m^2 R_L} = 1.5\ \mathrm{k\Omega}$ ($1.1\ \mathrm{k\Omega}$ for the transistor alone). It is dominated by collector shot noise at the low bias current ($\frac{1}{2g_m} = 1\ \mathrm{k\Omega}$), and the modest gain ($g_m R_L = 5$) allows the 10-kΩ load resistor to contribute $400\ \Omega$ (27% of the total noise power). Compared with other ways of obtaining $R_{\mathrm{in}} \approx 100\ \mathrm{k\Omega}$, this performance is comparable to a 1-kΩ emitter-degenerated stage (≈ 0.64–0.67 µV) and roughly 27–31 times quieter than placing a 100-kΩ resistor in series with the base (≈ 19 µV), so the stage is usable.

However, it is not well optimized for a low-impedance source. Lowering $I_C$ reduces $I_B$ and thus lowers the input noise current spectral density $\overline{i_i^2}/\Delta f \approx 2qI_B = 8.32\times10^{-26}\ \mathrm{A^2/Hz}$, which helps only when $R_S$ is large (the optimum source resistance here is $R_{S,\mathrm{opt}} \approx \sqrt{\overline{v_i^2}/\overline{i_i^2}} \approx 17\ \mathrm{k\Omega}$). As $R_S \to 0$, only $\overline{v_i^2}$ matters, and the dominant $\frac{1}{2g_m} = \frac{V_T}{2I_C}$ term grows as $I_C$ falls (for example, with $R_S = 50\ \Omega$, $R_{\mathrm{eq}} = 1.1\text{–}1.5\ \mathrm{k\Omega}$ yields a noise figure $\mathrm{NF} \approx 10\log_{10}(1 + R_{\mathrm{eq}}/R_S) \approx 13.6\text{–}14.9\ \mathrm{dB}$). A low-impedance source does not need $R_{\mathrm{in}} \approx 100\ \mathrm{k\Omega}$; running the same transistor at $I_C = 0.5\ \mathrm{mA}$ without degeneration raises $g_m$ to $19.2\ \mathrm{mS}$, cutting $\frac{1}{2g_m}$ to $26\ \Omega$ and $\frac{1}{g_m^2 R_L}$ to $0.27\ \Omega$, so the equivalent noise resistance drops to $R_{\mathrm{eq}} \approx 126\ \Omega$ ($\overline{v_i^2}/\Delta f \approx 4kT(126\ \Omega) = 2.09\times10^{-18}\ \mathrm{V^2/Hz}$, about $0.205\ \mu\mathrm{V}$ rms in 20 kHz, roughly 3–3.5 times quieter in voltage and $\mathrm{NF} \approx 5.5\ \mathrm{dB}$ at $50\ \Omega$).
