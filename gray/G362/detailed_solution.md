# Detailed solution - G362

In the standard uncorrelated-generator model, base-current flicker noise at 500 Hz adds to the base shot noise and enlarges only the equivalent input noise current. Evaluate that increase from the 1-kHz corner frequency, then apply the closed-form minimum of the spot noise figure for uncorrelated generators. A full calculation keeping correlation and the base-current noise drop across $r_b$ is checked at the end.

### Step 1 — Base-current noise and equivalent input generators at 500 Hz

The dc base current and transconductance are

$$
I_B = \frac{I_C}{\beta_F} = \frac{2\ \mathrm{mA}}{50} = 40\ \mu\mathrm{A},\qquad
g_m = \frac{I_C}{kT/q} = \frac{2\ \mathrm{mA}}{26\ \mathrm{mV}} = 76.9\ \mathrm{mS},
$$

so $1/g_m = 13\ \Omega$ and $1/(2g_m) = 6.5\ \Omega$.

The corner frequency $f_c$ is where the flicker term $K_1I_B/f$ equals the shot term $2qI_B$, so $K_1I_B = 2qI_Bf_c$ and at $f = 500\ \mathrm{Hz}$:

$$
\frac{\overline{i_b^2}}{\Delta f} = 2qI_B\left(1 + \frac{f_c}{f}\right) = 2qI_B\left(1 + \frac{1000\ \mathrm{Hz}}{500\ \mathrm{Hz}}\right) = 3\cdot 2qI_B = 3.84\times 10^{-23}\ \mathrm{A^2/Hz}.
$$

In the standard uncorrelated-generator approximation (neglecting the $i_b r_b$ and $i_c/\beta_F$ terms), the flicker noise enters only the equivalent input noise current, tripling $\overline{i_i^2}$ while $\overline{v_i^2}$ remains unchanged:

$$
\frac{\overline{v_i^2}}{\Delta f} = 4kT\left(r_b + \frac{1}{2g_m}\right) = 1.66\times 10^{-20}\,(100 + 6.5) = 1.768\times 10^{-18}\ \mathrm{V^2/Hz},
$$

$$
\frac{\overline{i_i^2}}{\Delta f} = 3\,\frac{2qI_C}{\beta_F} = 3.84\times 10^{-23}\ \mathrm{A^2/Hz}.
$$

### Step 2 — Optimum source resistance and spot noise figure

For uncorrelated generators, the spot noise figure

$$
F = 1 + \frac{\overline{v_i^2} + \overline{i_i^2}R_S^2}{4kTR_S\,\Delta f}
$$

is minimized when $dF/dR_S = 0$, i.e. $\overline{i_i^2}R_S^2 = \overline{v_i^2}$:

$$
R_{S(\mathrm{opt})} = \sqrt{\frac{\overline{v_i^2}}{\overline{i_i^2}}},\qquad
F_{\mathrm{opt}} = 1 + \frac{2\sqrt{\overline{v_i^2}\,\overline{i_i^2}}}{4kT\,\Delta f}.
$$

Using $2qI_C = 2kTg_m = (4kT/2)g_m$ without flicker noise gives the white-noise baseline:

$$
2g_m r_b = 2(76.92\ \mathrm{mS})(100\ \Omega) = 15.38,\qquad
1 + 2g_m r_b = 16.38,
$$

$$
R_{S(\mathrm{opt}),\mathrm{white}} = \frac{\sqrt{\beta_F}}{g_m}\sqrt{1 + 2g_m r_b} = 372\ \Omega,\qquad
F_{\mathrm{opt,white}} - 1 = \sqrt{\frac{1 + 2g_m r_b}{\beta_F}} = \sqrt{\frac{16.38}{50}} = 0.572,
$$

corresponding to $F_{\mathrm{opt,white}} = 1.572$ ($1.97\ \mathrm{dB}$). Tripling $\overline{i_i^2}$ divides $R_{S(\mathrm{opt})}$ by $\sqrt{3}$ and multiplies $F_{\mathrm{opt}} - 1$ by $\sqrt{3}$.

### Step 3 — Numerical values at 500 Hz

From the scaling of the white-noise result:

$$
R_{S(\mathrm{opt})} = \frac{372\ \Omega}{\sqrt{3}} \approx 215\ \Omega,\qquad
F_{\mathrm{opt}} = 1 + \sqrt{3}\,(0.5724) \approx 1.992 \approx 1.99,
$$

$$
10\log_{10}(1.992) \approx 2.99\ \mathrm{dB} \approx 3.0\ \mathrm{dB}.
$$

Direct substitution of $\overline{v_i^2}/\Delta f = 1.768\times 10^{-18}\ \mathrm{V^2/Hz}$, $\overline{i_i^2}/\Delta f = 3.84\times 10^{-23}\ \mathrm{A^2/Hz}$, and $4kT = 1.66\times 10^{-20}\ \mathrm{V\cdot C}$ gives $R_{S(\mathrm{opt})} = 214.6\ \Omega \approx 215\ \Omega$ and $F_{\mathrm{opt}} = 1.993$ ($2.99\ \mathrm{dB} \approx 3.0\ \mathrm{dB}$), agreeing to three significant digits, compared with 1.97 dB well above the flicker corner.

### Step 4 — Correlated calculation

In the full low-frequency hybrid-$\pi$ noise model, the base-current noise $\overline{i_b^2}$ (including its flicker component) is connected between the internal base and emitter and therefore flows through $r_b + R_S$, while the collector shot noise $\overline{i_c^2} = 2qI_C\Delta f$ refers to the input as $i_c[(R_S + r_b)/\beta_F + 1/g_m]$. Summing all four mutually uncorrelated physical sources ($4kTR_S$, $4kTr_b$, $\overline{i_b^2}$, $\overline{i_c^2}$) directly yields

$$
F(R_S) = 1 + \frac{r_b}{R_S} + \frac{\overline{i_b^2}/\Delta f}{4kT}\frac{(R_S + r_b)^2}{R_S} + \frac{2qI_C}{4kT\,R_S}\left(\frac{R_S + r_b}{\beta_F} + \frac{1}{g_m}\right)^2 = C_0 + \frac{C_{-1}}{R_S} + C_1 R_S,
$$

with $C_0 = 1.486$, $C_{-1} = 131.8\ \Omega$, and $C_1 = 2.329\times 10^{-3}\ \Omega^{-1}$ at 500 Hz. Minimizing gives $R_{S(\mathrm{opt})} = \sqrt{C_{-1}/C_1} = 237.9\ \Omega \approx 238\ \Omega$ and $F_{\mathrm{opt}} = C_0 + 2\sqrt{C_{-1}C_1} = 2.594 \approx 2.59$ (4.14 dB $\approx$ 4.1 dB, compared with 385 Ω and 2.51 dB without flicker noise). In either treatment, flicker noise lowers the optimum source resistance and raises the minimum spot noise figure by about 1.0–1.6 dB at 500 Hz.
