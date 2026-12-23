# Detailed solution - G366

First find the dc bias point and confirm forward-active operation, then derive the equivalent input noise voltage (combining both halves of the differential pair, their emitter resistors, and the referred collector loads) and equivalent input noise current at the base of $Q_1$, and finally compute the noise figure at $R_S=50\ \Omega$. At such a low source resistance, the voltage noise generator dominates.

### Step 1 — DC bias point and small-signal parameters

Since $R_S$ does not affect the dc bias and $I_B r_b \approx 0.09\ \mathrm{mV}$ is negligible, both bases sit at $0\ \mathrm{V}$ and both emitters sit at $V_E = -V_{BE(\text{on})} = -0.7\ \mathrm{V}$. The tail current $I_{EE} = 2I_E$ flows through the two parallel $500\ \Omega$ emitter resistors ($R_E/2 = 250\ \Omega$) in series with $R_{EE} = 100\ \mathrm{k\Omega}$ to $-10\ \mathrm{V}$:

$$
I_{EE}=\frac{10\ \mathrm{V}-0.7\ \mathrm{V}}{100\ \mathrm{k\Omega}+250\ \Omega}=92.8\ \mu\mathrm{A},\qquad
I_E=\frac{I_{EE}}{2}=46.4\ \mu\mathrm{A}.
$$

With $\beta = 100$ ($\alpha = \beta/(\beta+1) = 100/101$), the collector and base currents of each transistor are

$$
I_C=\alpha I_E=\frac{100}{101}(46.38\ \mu\mathrm{A})=45.9\ \mu\mathrm{A},\qquad
I_B=\frac{I_C}{\beta}=0.459\ \mu\mathrm{A}.
$$

Check the operating region: $V_C = 10\ \mathrm{V} - I_C R_C = 10 - (45.9\ \mu\mathrm{A})(20\ \mathrm{k\Omega}) = 9.08\ \mathrm{V} > V_B = 0\ \mathrm{V}$ and $V_{CE} = 9.08 - (-0.7) = 9.78\ \mathrm{V}$, so both $Q_1$ and $Q_2$ are firmly in the forward-active region. Using unrounded $I_C = 45.92\ \mu\mathrm{A}$ and $V_T = kT/q = 26\ \mathrm{mV}$,

$$
g_m=\frac{I_C}{V_T}=\frac{45.92\ \mu\mathrm{A}}{26\ \mathrm{mV}}=1.77\ \mathrm{mS},\qquad
\frac{1}{g_m}=566\ \Omega,\qquad
\frac{1}{2g_m}=283\ \Omega,\qquad
r_\pi=\frac{\beta}{g_m}=56.6\ \mathrm{k\Omega}.
$$

(If $\alpha \approx 1$ is used, $I_C = 46.4\ \mu\mathrm{A}$, $g_m = 1.78\ \mathrm{mS}$, and $1/(2g_m) = 280\ \Omega$; the final noise figure is unchanged to 0.1 dB.)

### Step 2 — Equivalent input noise voltage

To find $\overline{v_i^2}/\Delta f$ at the base of $Q_1$, short the input terminal to ac ground. Because the circuit is symmetric and the output $v_o = v_{c1} - v_{c2}$ is purely differential, the common-mode component of any single-ended input at $Q_1$ cancels in $v_o$, and the common tail node acts as a differential ac ground. Each half-circuit is therefore an emitter-degenerated common-emitter stage whose high-$\beta$ equivalent input voltage noise spectral density (from thermal noise of $r_b$, collector shot noise $2qI_C = 2kTg_m$ referred through $g_m^2$ to $4kT/(2g_m)$, and thermal noise of $R_E$) is

$$
\frac{\overline{v_{i,\text{half}}^2}}{\Delta f}\approx 4kT\left(r_b+\frac{1}{2g_m}+R_E\right)=4kT(200+283.1+500)\ \Omega=4kT(983.1\ \Omega),
$$

where the base shot-noise term $2qI_B(r_b+R_E)^2 = 4kT(4.3\ \Omega)$ per half is omitted as negligible ($\approx 0.4\%$ of the total). Since $v_o$ responds to the difference between the two base inputs, the uncorrelated input voltage noise generators of $Q_1$ and $Q_2$ add in mean square into a single equivalent generator at the base of $Q_1$:

$$
2\left(r_b+\frac{1}{2g_m}+R_E\right)=2(983.1\ \Omega)=1966\ \Omega.
$$

The two $20\ \mathrm{k\Omega}$ collector loads contribute uncorrelated thermal noise at $v_{c1}$ and $v_{c2}$ with total output spectral density $2\cdot 4kTR_C$. Referring them to the base of $Q_1$ via the differential voltage gain (neglecting $r_b/\beta = 2\ \Omega$ and the $1\%$ factor $(\beta+1)/\beta$),

$$
|A_d|=\frac{2R_C}{2(1/g_m+R_E)}=\frac{R_C}{1/g_m+R_E}=\frac{20\ \mathrm{k\Omega}}{566.1\ \Omega+500\ \Omega}=18.76\approx 18.8,
$$

$$
\frac{2\cdot 4kTR_C}{A_d^2}=4kT\,\frac{40\ \mathrm{k\Omega}}{18.76^2}=4kT(113.7\ \Omega)\approx 4kT(114\ \Omega).
$$

The $100\ \mathrm{k\Omega}$ tail resistor injects only a common-mode noise current into the tail node, which divides equally between the two matched halves and cancels in $v_o = v_{c1} - v_{c2}$. Summing the unrounded equivalent resistances gives

$$
\frac{\overline{v_i^2}}{\Delta f}\approx 4kT(1966.1+113.7)\ \Omega=4kT(2.08\ \mathrm{k\Omega})=3.45\times 10^{-17}\ \mathrm{V^2/Hz}.
$$

### Step 3 — Equivalent input noise current

To find $\overline{i_i^2}/\Delta f$ at the base of $Q_1$, open-circuit $Q_1$'s base while $Q_2$'s base remains grounded. $Q_1$'s base shot noise $2qI_B$ flows directly into $Q_1$'s intrinsic base (plus a negligible $2qI_C/\beta^2 = 2qI_B/\beta$ from $Q_1$'s collector shot noise), whereas $Q_2$'s base shot noise shunts to ground through $r_b$ and $Q_2$'s emitter sees the large tail resistance $R_{EE}$, so $Q_2$ contributes negligibly to $\overline{i_i^2}$. Hence

$$
\frac{\overline{i_i^2}}{\Delta f}\approx 2qI_B=2(1.6\times 10^{-19}\ \mathrm{C})(0.459\ \mu\mathrm{A})=1.47\times 10^{-25}\ \mathrm{A^2/Hz}.
$$

### Step 4 — Noise figure at $R_S=50\ \Omega$

Neglecting the tiny correlation between $v_i$ and $i_i$, the noise factor is

$$
F=1+\frac{\overline{v_i^2}/\Delta f+(\overline{i_i^2}/\Delta f)R_S^2}{4kTR_S}
=1+\frac{4kT(2080\ \Omega)+(1.47\times 10^{-25}\ \mathrm{A^2/Hz})(50\ \Omega)^2}{4kT(50\ \Omega)}
=1+\frac{2080+0.022}{50}=42.6,
$$

$$
\mathrm{NF}=10\log_{10}(42.6)=16.3\ \mathrm{dB}.
$$

The current noise generator contributes only $0.022\ \Omega$ of equivalent resistance and is negligible because $R_S = 50\ \Omega$ is far below the optimum source resistance $\sqrt{\overline{v_i^2}/\overline{i_i^2}} \approx 15.3\ \mathrm{k\Omega}$. Sensitivity to modeling assumptions is small:
- Ignoring the collector loads gives $F = 1 + 1966/50 = 40.3$ ($\mathrm{NF} = 16.1\ \mathrm{dB}$).
- Taking $\alpha \approx 1$ ($I_C = 46.4\ \mu\mathrm{A}$) gives $R_{\text{eq}} = 2.07\ \mathrm{k\Omega}$ and $F = 42.5$ ($\mathrm{NF} = 16.3\ \mathrm{dB}$, or $16.0\ \mathrm{dB}$ without collector loads).
- Exact small-signal nodal noise analysis retaining finite-$\beta$ gain/noise factors, $2qI_B(r_b+R_E)^2$, and $v_i$–$i_i$ correlation gives $R_{\text{eq}} = 2.11\ \mathrm{k\Omega}$, $F = 43.1$, and $\mathrm{NF} = 16.35\ \mathrm{dB}$, confirming the hand result to within $0.05\ \mathrm{dB}$.

The differential pair's doubled voltage noise and the two $500\ \Omega$ emitter degeneration resistors make the amplifier much noisier than the $50\ \Omega$ source.
