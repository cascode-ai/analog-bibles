# Detailed solution - G356

Represent the super-β differential pair by its equivalent input noise generators ($\overline{v^2}$ in series with the base of $Q_1$, and $\overline{i^2}$ from each base to ground), add the thermal noise of both source resistors $R_S$, and use Norton–Thévenin equivalence at both base ports to refer all noise sources to a single equivalent voltage in series with $v_s$.

### Step 1 — Operating point and noise generators of the super-β pair

With symmetric forward-active transistors biased by an ideal noiseless tail current source $I_{EE} = 1\ \mu\mathrm{A}$, each emitter carries $I_E = I_{EE}/2 = 0.5\ \mu\mathrm{A}$. Since $\beta_1 = \beta_2 = 5000$, $\alpha = \beta/(\beta+1) \approx 0.9998 \approx 1$, so

$$
I_C \approx 0.5\ \mu\mathrm{A}, \qquad I_B = \frac{I_C}{\beta} = 0.1\ \mathrm{nA}.
$$

The dc base-current drop across each $R_S$ is only $I_B R_S = (0.1\ \mathrm{nA})(100\ \mathrm{M\Omega}) = 10\ \mathrm{mV}$, preserving symmetric forward-active biasing. Using $kT/q = 26\ \mathrm{mV}$, the small-signal parameters of each transistor are

$$
g_m = \frac{I_C}{kT/q} = \frac{0.5\ \mu\mathrm{A}}{26\ \mathrm{mV}} \approx 19.23\ \mu\mathrm{A/V}, \qquad \frac{1}{2g_m} = 26\ \mathrm{k\Omega}, \qquad r_\pi = \frac{\beta}{g_m} = 260\ \mathrm{M\Omega}.
$$

Neglecting flicker noise, capacitive effects, and the negligible $2qI_B r_b^2$ and $2qI_C/\beta^2$ ($I_C/\beta^2 = 20\ \mathrm{fA} \ll I_B$) terms, the two devices' uncorrelated input voltage noise generators combine into one generator $\overline{v^2}$ in series with the base of $Q_1$, while each base keeps its own shunt current generator $\overline{i^2}$ to ground:

$$
\frac{\overline{v^2}}{\Delta f} = 2\cdot 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(53\ \mathrm{k\Omega}) = 8.80\times 10^{-16}\ \mathrm{V^2/Hz}, \qquad \frac{\overline{i^2}}{\Delta f} \approx 2qI_B = 3.20\times 10^{-29}\ \mathrm{A^2/Hz}.
$$

### Step 2 — Referring all noise sources to $v_s$

At the base of $Q_1$, looking back from the noiseless differential pair into the source branch gives $v_s$, the thermal noise of the left $R_S$ ($4kTR_S$), and $\overline{v^2}$ in series with $R_S$, all shunted at the base node by $Q_1$'s current generator $\overline{i^2}$. Converting the parallel combination of $\overline{i^2}$ and the $R_S$ branch into its Thévenin equivalent produces a single series voltage source (in series with $R_S$) whose mean-square noise spectral density is

$$
\frac{\overline{v_{\mathrm{th},1}^2}}{\Delta f} = 4kTR_S + \frac{\overline{i^2}}{\Delta f}R_S^2 + \frac{\overline{v^2}}{\Delta f}.
$$

Likewise, looking back from the base of $Q_2$ into the right $R_S$ (with thermal noise $4kTR_S$) in parallel with $Q_2$'s current generator $\overline{i^2}$ yields a Thévenin voltage source in series with $R_S$ of spectral density

$$
\frac{\overline{v_{\mathrm{th},2}^2}}{\Delta f} = 4kTR_S + \frac{\overline{i^2}}{\Delta f}R_S^2.
$$

Note that although $r_\pi = 260\ \mathrm{M\Omega}$ is only $2.6\,R_S$ (not much larger than $R_S$), so that each base current generator physically divides between $R_S$ and $r_\pi$, the Thévenin referral above is exact for any $r_\pi$: finite input resistance attenuates $v_s$ and the base-node noise voltages by the exact same divider factor $r_\pi/(R_S + r_\pi)$, which cancels when referring noise to $v_s$.

Because the symmetric differential pair with an ideal noiseless tail source $I_{EE}$ rejects common-mode base voltages and responds purely to the difference $v_{\mathrm{th},1} - v_{\mathrm{th},2}$ (for either a differential or single-ended collector output), any uncorrelated noise voltage on the $Q_2$ side refers to $v_s$ with the same mean-square value. Summing all uncorrelated contributions gives

$$
\frac{\overline{v_{eq}^2}}{\Delta f} = 2\cdot 4kTR_S + 2\,\frac{\overline{i^2}}{\Delta f}R_S^2 + \frac{\overline{v^2}}{\Delta f}.
$$

*(Check on $v$–$i$ correlation)*: Retaining the exact small-signal correlation between $\overline{v^2}$ and $\overline{i^2}$ arising from collector shot noise $2qI_C$ (which refers to $v_s$ with transresistance $1/g_m + (R_S + r_b)/\beta = 52\ \mathrm{k\Omega} + 20\ \mathrm{k\Omega} = 72\ \mathrm{k\Omega}$) increases the collector-shot contribution from $8.65\times 10^{-16}\ \mathrm{V^2/Hz}$ to $1.66\times 10^{-15}\ \mathrm{V^2/Hz}$—a shift of only $8\times 10^{-16}\ \mathrm{V^2/Hz}$ ($0.02\%$ of the total). Treating $\overline{v^2}$ and $\overline{i^2}$ as uncorrelated is therefore completely accurate.

### Step 3 — Numerical values

| Contribution | Expression | Value ($\mathrm{V^2/Hz}$) |
|---|---|---|
| Two source resistors | $2(1.66\times 10^{-20}\ \mathrm{V\cdot C})(100\ \mathrm{M\Omega})$ | $3.32\times 10^{-12}$ |
| Base current noise in both $R_S$ | $2(3.20\times 10^{-29}\ \mathrm{A^2/Hz})(100\ \mathrm{M\Omega})^2$ | $6.40\times 10^{-13}$ |
| Stage voltage generator | $\overline{v^2}/\Delta f$ | $8.80\times 10^{-16}$ |
| Total | $\overline{v_{eq}^2}/\Delta f$ | $3.961\times 10^{-12}\ (\approx 3.96\times 10^{-12})$ |

### Step 4 — Total noise in 1 kHz

The spectral density is white (spot noise voltage density $\sqrt{3.961\times 10^{-12}\ \mathrm{V^2/Hz}} \approx 1.99\ \mu\mathrm{V}/\sqrt{\mathrm{Hz}}$), so over $\Delta f = 1\ \mathrm{kHz}$:

$$
\overline{v_{eq}^2} = (3.961\times 10^{-12}\ \mathrm{V^2/Hz})(10^3\ \mathrm{Hz}) = 3.961\times 10^{-9}\ \mathrm{V^2}, \qquad v_{eq,\mathrm{rms}} = \sqrt{3.961\times 10^{-9}\ \mathrm{V^2}} \approx 62.9\ \mu\mathrm{V}\ (\approx 63\ \mu\mathrm{V}).
$$

The two source resistors' thermal noise supplies $3.32/3.961 \approx 84\%$ of the total noise power and the base-current shot noise in both $R_S$ supplies $0.64/3.961 \approx 16\%$; the stage's voltage generator contributes only $0.02\%$ and is negligible at this source impedance. The super-β differential pair thus adds only $10\log_{10}(3.961/3.32) \approx 0.77\ \mathrm{dB}$ ($\approx 0.8\ \mathrm{dB}$) above the thermal noise of the two source resistors.
