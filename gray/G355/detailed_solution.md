# Detailed solution - G355

Find each transistor's dc bias, derive the standard input-referred noise generators of a single bipolar transistor, and then combine the two devices of the differential pair: their independent voltage generators add in mean square into one generator in series with the base of $Q_1$, while each base keeps its own independent current generator to ground.

### Step 1 — Bias of each transistor

Assuming matched transistors $Q_1$ and $Q_2$ operating in the forward-active region, symmetry splits the tail current equally between the two emitters: $I_{E1} = I_{E2} = I_{EE}/2 = 0.5\ \mu\mathrm{A}$. Because $\beta_1 = \beta_2 = \beta = 5000 \gg 1$, $\alpha = \beta/(\beta+1) \approx 0.9998 \approx 1$, so $I_C = \alpha I_E \approx I_{EE}/2$. With $V_T = kT/q = 26\ \mathrm{mV}$ and unrounded intermediate values, each device operates at

$$
I_C \approx \frac{I_{EE}}{2} = 0.5\ \mu\mathrm{A},\qquad
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mu\mathrm{A}}{26\ \mathrm{mV}} \approx 19.23\ \mu\mathrm{A/V},\qquad
\frac{1}{2g_m} = \frac{V_T}{2I_C} = 26\ \mathrm{k\Omega},\qquad
I_B = \frac{I_C}{\beta} = \frac{0.5\ \mu\mathrm{A}}{5000} = 0.1\ \mathrm{nA}.
$$

### Step 2 — Input-referred noise generators of one transistor

In the midband hybrid-$\pi$ noise model (neglecting flicker noise and capacitive effects), a single BJT has three uncorrelated internal noise sources: base-resistance thermal noise $\overline{v_b^2}/\Delta f = 4kT r_b$, base-current shot noise $\overline{i_b^2}/\Delta f = 2qI_B$, and collector-current shot noise $\overline{i_c^2}/\Delta f = 2qI_C$.

Referring the collector shot noise to the base through $g_m$ and substituting $I_C = g_m V_T = g_m(kT/q)$ gives

$$
\frac{\overline{i_c^2}/\Delta f}{g_m^2} = \frac{2qI_C}{g_m^2} = \frac{2q(kT/q)}{g_m} = 4kT\cdot\frac{1}{2g_m}.
$$

The voltage drop of base shot noise across $r_b$ contributes $2qI_B r_b^2 = 8.0\times 10^{-24}\ \mathrm{V^2/Hz}$, which is six orders of magnitude below $4kT r_b = 8.3\times 10^{-18}\ \mathrm{V^2/Hz}$ (and $r_b/\beta = 0.1\ \Omega \ll 1/g_m = 52\ \mathrm{k\Omega}$), so it is negligible. Referring the collector shot noise to the base current through $\beta$ adds $2qI_C/\beta^2$ to the base shot noise. The single-transistor input-referred generators for $Q_1$ (and identically for $Q_2$) are therefore

$$
\frac{\overline{v_{i1}^2}}{\Delta f} = 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(0.5 + 26)\ \mathrm{k\Omega} = 4kT(26.5\ \mathrm{k\Omega}) \approx 4.40\times 10^{-16}\ \mathrm{V^2/Hz},
$$

$$
\frac{\overline{i_{i1}^2}}{\Delta f} = 2q\left(I_B + \frac{I_C}{\beta^2}\right).
$$

At this very low bias current, the $1/(2g_m)$ term ($26\ \mathrm{k\Omega}$) far exceeds $r_b$ ($0.5\ \mathrm{k\Omega}$).

### Step 3 — Combining the two halves

Replace each noisy transistor with a noiseless device and its equivalent input noise pair $(\overline{v_{i1}^2}, \overline{i_{i1}^2})$ at $Q_1$ and $(\overline{v_{i2}^2}, \overline{i_{i2}^2})$ at $Q_2$. The tail current source $I_{EE}$ is modeled as ideal and noiseless (and any tail-current noise would split equally as a common-mode current, canceling in a balanced differential output).

Because the differential stage responds to $v_{b1} - v_{b2}$ (with the common emitter acting as a small-signal virtual ground for differential signals), a voltage generator in series with the base of $Q_2$ has the same effect as an equal, inverted generator in series with the base of $Q_1$. The two generators are uncorrelated, so their mean-square values add to form a single generator in series with the base of $Q_1$:

$$
\frac{\overline{v^2}}{\Delta f} = \frac{\overline{v_{i1}^2}}{\Delta f} + \frac{\overline{v_{i2}^2}}{\Delta f} = 2\cdot 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(53\ \mathrm{k\Omega})
= (1.66\times 10^{-20}\ \mathrm{V\cdot C})(53\ \mathrm{k\Omega}) \approx 8.80\times 10^{-16}\ \mathrm{V^2/Hz},
$$

so $\overline{v^2} \approx 8.8\times 10^{-16}\,\Delta f\ \mathrm{V^2}$, corresponding to an rms voltage noise density of $\sqrt{8.80\times 10^{-16}} \approx 29.7\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$ (about $30\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$). (Evaluating $2(4kT r_b + 2qI_C/g_m^2)$ directly with the given $q = 1.6\times 10^{-19}\ \mathrm{C}$ and $kT/q = 26\ \mathrm{mV}$, for which $4qV_T = 1.664\times 10^{-20}\ \mathrm{V\cdot C}$, gives $8.82\times 10^{-16}\ \mathrm{V^2/Hz}$, differing by only $0.24\%$.)

The current generators cannot be combined onto one side in this way, because each drives the external source impedance connected to its own base. For $\beta \gg 1$, each base retains its own independent generator to ground:

$$
\frac{\overline{i^2}}{\Delta f} = 2q\left(I_B + \frac{I_C}{\beta^2}\right)
= 2(1.6\times 10^{-19}\ \mathrm{C})(0.1\ \mathrm{nA} + 20\ \mathrm{fA}) \approx 3.20\times 10^{-29}\ \mathrm{A^2/Hz},
$$

so $\overline{i^2} \approx 3.2\times 10^{-29}\,\Delta f\ \mathrm{A^2}$, corresponding to an rms current noise density of $\sqrt{3.20\times 10^{-29}} \approx 5.66\ \mathrm{fA}/\sqrt{\mathrm{Hz}}$ (about $5.7\ \mathrm{fA}/\sqrt{\mathrm{Hz}}$); the $I_C/\beta^2 = 20\ \mathrm{fA}$ term is only $0.02\%$ of $I_B$ and is negligible.

### Step 4 — Interpretation

The super-$\beta$ devices achieve an extremely small noise current because the base current is only $0.1\ \mathrm{nA}$, which suits very high-impedance signal sources. The price of the low bias current is a large noise voltage, dominated by collector shot noise through $1/(2g_m) = 26\ \mathrm{k\Omega}$ per device ($98.1\%$ of $\overline{v^2}$, versus $1.9\%$ from $r_b$). For a single-ended source resistance $R_S$ at one base (with the other base ac-grounded), the voltage- and current-noise contributions balance at $R_S = \sqrt{\overline{v^2}/\overline{i^2}} \approx 5.2\ \mathrm{M\Omega}$; for balanced source resistances $R_S$ at both bases, the two current generators contribute $2\overline{i^2} R_S^2$, balancing $\overline{v^2}$ at $R_S = \sqrt{\overline{v^2}/(2\overline{i^2})} \approx 3.7\ \mathrm{M\Omega}$ per base.
