# Detailed solution - G376

With a current-source input, the source impedance is infinite, so only the equivalent input noise current $\overline{i_i^2}$ affects the output. We first find the small-signal parameters and input-referred noise generators of the three-stage bipolar basic amplifier, derive the shunt-shunt feedback referral formula, integrate the resulting spectral density over $0.01\ \mathrm{Hz}$–$100\ \mathrm{kHz}$, and finally verify the exact result including noise correlation through $r_b$.

### Step 1 — Small-signal parameters and noise generators of the first transistor

Each bipolar transistor operates in the forward-active region at $I_C = 1\ \mathrm{mA}$ with $\beta = 200$, $r_b = 300\ \Omega$, and $kT/q = 26\ \mathrm{mV}$:

$$
I_B = \frac{I_C}{\beta} = \frac{1\ \mathrm{mA}}{200} = 5\ \mu\mathrm{A}, \qquad
g_m = \frac{I_C}{kT/q} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = 38.46\ \mathrm{mS} \approx 38.5\ \mathrm{mS},
$$

$$
r_\pi = \frac{\beta}{g_m} = 5.2\ \mathrm{k\Omega}, \qquad
\frac{1}{2g_m} = 13\ \Omega, \qquad
R_{\mathrm{in}} = r_b + r_\pi = 5.5\ \mathrm{k\Omega}.
$$

Each intermediate stage sees a collector load $R_{c1} = R_{L1}\parallel R_{\mathrm{in}} = 5\ \mathrm{k\Omega}\parallel 5.5\ \mathrm{k\Omega} = 2.619\ \mathrm{k\Omega}$, giving an external base-to-collector voltage gain

$$
A_{v1} = -\frac{r_\pi}{r_b + r_\pi} g_m R_{c1} = -\frac{5.2}{5.5}(38.46\ \mathrm{mS})(2.619\ \mathrm{k\Omega}) = -95.2.
$$

With the output loaded by $R_{L3}\parallel R_F = 5\ \mathrm{k\Omega}\parallel 10\ \mathrm{k\Omega} = 3.333\ \mathrm{k\Omega}$, the third stage has $A_{v3,\mathrm{loaded}} = -\frac{5.2}{5.5}(38.46\ \mathrm{mS})(3.333\ \mathrm{k\Omega}) = -121.2$, so the loaded three-stage open-loop voltage gain is $A_{v,\mathrm{loaded}} = A_{v1}^2 A_{v3,\mathrm{loaded}} \approx -1.10\times10^6$ and the loop gain is $T = a f \approx 3.90\times10^5 \gg 1$ (closed-loop transresistance $R_m = v_o/i_i = -9999.97\ \Omega \approx -R_F$).

For the first transistor $Q_1$, the standard input-referred noise current generator combines base-current shot and flicker noise with collector shot noise referred through $\beta$, while the input-referred noise voltage generator is dominated by $r_b$ thermal noise and collector shot noise:

$$
\frac{\overline{i_{ia}^2}}{\Delta f} = 2qI_B\left(1+\frac{f_a}{f}\right) + \frac{2qI_C}{\beta^2}
= \left[1.60\times10^{-24}\left(1+\frac{5000\ \mathrm{Hz}}{f}\right) + 8.0\times10^{-27}\right]\mathrm{A^2/Hz},
$$

$$
\frac{\overline{v_{ia}^2}}{\Delta f} \approx 4kT\left(r_b+\frac{1}{2g_m}\right)
= (1.66\times10^{-20}\ \mathrm{V\cdot C})(313\ \Omega)
= 5.20\times10^{-18}\ \mathrm{V^2/Hz}.
$$

(Using $2qI_C/g_m^2 = 2.163\times10^{-19}\ \mathrm{V^2/Hz}$ instead of $4kT/(2g_m) = 2.158\times10^{-19}\ \mathrm{V^2/Hz}$ gives the same $5.20\times10^{-18}\ \mathrm{V^2/Hz}$ to three significant figures.) The noise of the first-stage 5-kΩ load and of $Q_2$–$Q_3$ is referred through $|A_{v1}| \approx 95$ (or through $\beta$ for collector-node currents) and contributes less than $0.01\%$ of the total, so it is negligible.

### Step 2 — Shunt-shunt feedback input noise current density

Represent the basic three-stage amplifier at $Q_1$'s external base node $b_1$ by its input-referred noise current $i_{ia}$ in shunt at $b_1$ and noise voltage $v_{ia}$ in series with the noiseless amplifier input ($v_{1,\mathrm{clean}} = v_{b1} + v_{ia}$), and represent $R_F$'s thermal noise by a parallel Norton current source $i_{RF}$ ($\overline{i_{RF}^2}/\Delta f = 4kT/R_F$). Applying KCL at $b_1$:

$$
i_i + i_{ia} + i_{RF} + \frac{v_o - (v_{1,\mathrm{clean}} - v_{ia})}{R_F} = \frac{v_{1,\mathrm{clean}}}{R_{\mathrm{in}}}.
$$

Because $v_{1,\mathrm{clean}} = -v_o/A_{v,\mathrm{loaded}}$ and $(1 + R_F/R_{\mathrm{in}})/|A_{v,\mathrm{loaded}}| = 1/T \approx 2.6\times10^{-6} \ll 1$, both $v_{1,\mathrm{clean}}$ and the base signal current $v_{1,\mathrm{clean}}/R_{\mathrm{in}}$ are negligible compared with $v_o/R_F$, giving

$$
v_o \approx -R_F\left(i_i + i_{ia} + \frac{v_{ia}}{R_F} + i_{RF}\right)
\implies i_{i,\mathrm{eq}} = i_{ia} + \frac{v_{ia}}{R_F} + i_{RF}.
$$

Under the standard textbook approximation that $i_{ia}$ and $v_{ia}$ are uncorrelated:

$$
\frac{\overline{i_i^2}}{\Delta f} = \frac{\overline{i_{ia}^2}}{\Delta f} + \frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f} + \frac{4kT}{R_F}.
$$

With $R_F = 10\ \mathrm{k\Omega}$ ($R_F^2 = 10^8\ \Omega^2$), each term evaluates to:

| Term | Spectral density |
|---|---|
| Base shot noise $2qI_B$ | $1.60\times10^{-24}\ \mathrm{A^2/Hz}$ |
| Collector shot noise $2qI_C/\beta^2$ | $8.0\times10^{-27}\ \mathrm{A^2/Hz}$ |
| $\overline{v_{ia}^2}/(R_F^2\,\Delta f)$ | $5.20\times10^{-26}\ \mathrm{A^2/Hz}$ |
| $R_F$ thermal noise $4kT/R_F$ | $1.66\times10^{-24}\ \mathrm{A^2/Hz}$ |
| White total | $3.32\times10^{-24}\ \mathrm{A^2/Hz}$ |
| Flicker $2qI_Bf_a/f$ | $(8.0\times10^{-21}\ \mathrm{A^2})/f$ |

### Step 3 — Integration over 0.01 Hz–100 kHz

Integrating the white density across $f_2 - f_1 = 10^5 - 0.01 \approx 10^5\ \mathrm{Hz}$ and the $1/f$ density logarithmically over $[f_1, f_2]$:

$$
\begin{aligned}
\text{white:}\quad &(3.320\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz}) = 3.320\times10^{-19}\ \mathrm{A^2},\\
\text{flicker:}\quad &(8.0\times10^{-21}\ \mathrm{A^2})\ln\frac{10^5\ \mathrm{Hz}}{0.01\ \mathrm{Hz}} = (8.0\times10^{-21}\ \mathrm{A^2})(16.12) = 1.289\times10^{-19}\ \mathrm{A^2},\\
\overline{i_i^2} &= 4.609\times10^{-19}\ \mathrm{A^2} \approx 4.61\times10^{-19}\ \mathrm{A^2},\qquad
i_{i,\mathrm{rms}} = 0.679\ \mathrm{nA} \approx 0.68\ \mathrm{nA}.
\end{aligned}
$$

### Step 4 — Exact correlated nodal check and physical interpretation

The uncorrelated two-port formula in Step 2 omits the correlation between $i_{ia}$ and $v_{ia}$ caused by $Q_1$'s physical noise sources. Writing $i_{ia}$ and $v_{ia}$ directly in terms of the mutually uncorrelated internal sources ($r_b$ thermal noise $v_{rb1}$, internal base noise $i_{nb1}$, and collector shot noise $i_{nc1}$),

$$
i_{ia} = i_{nb1} + \frac{i_{nc1}}{\beta}, \qquad
v_{ia} = v_{rb1} + r_b i_{nb1} + \left(\frac{1}{g_m} + \frac{r_b}{\beta}\right)i_{nc1},
$$

and substituting into $i_{i,\mathrm{eq}} = i_{ia} + v_{ia}/R_F + i_{RF}$ yields

$$
i_{i,\mathrm{eq}} = \left(1 + \frac{r_b}{R_F}\right)i_{nb1} + \left(\frac{1}{\beta} + \frac{1}{g_m R_F} + \frac{r_b}{\beta R_F}\right)i_{nc1} + \frac{v_{rb1}}{R_F} + i_{RF}.
$$

Because $i_{nb1}$ flows through $r_b$, it enters both $i_{ia}$ and $v_{ia}$, scaling the base-current noise power (both shot and flicker) by $(1 + r_b/R_F)^2 = (1.03)^2 = 1.0609$ (+6.1%), while the collector shot-noise coefficient combines coherently as $(0.005 + 0.0026 + 0.00015)^2 = (0.00775)^2$:

$$
\frac{\overline{i_i^2}}{\Delta f}\bigg|_{\mathrm{exact}} = (1.697\times10^{-24} + 1.92\times10^{-26} + 4.98\times10^{-26} + 1.66\times10^{-24})\ \mathrm{A^2/Hz} + \frac{8.487\times10^{-21}\ \mathrm{A^2}}{f}
= 3.426\times10^{-24}\ \mathrm{A^2/Hz} + \frac{8.487\times10^{-21}\ \mathrm{A^2}}{f}.
$$

Integrating over $0.01\ \mathrm{Hz}$–$100\ \mathrm{kHz}$ gives white noise $3.426\times10^{-19}\ \mathrm{A^2}$ and flicker noise $1.368\times10^{-19}\ \mathrm{A^2}$, for a total of $\overline{i_i^2} = 4.794\times10^{-19}\ \mathrm{A^2} \approx 4.79\times10^{-19}\ \mathrm{A^2}$ and $i_{i,\mathrm{rms}} = 0.692\ \mathrm{nA} \approx 0.69\ \mathrm{nA}$ (matching a full three-stage nodal analysis and SPICE simulation; later stages add $< 0.01\%$).

In either calculation, white noise supplies about 72% of the total mean-square noise—almost all of it split nearly equally between $Q_1$'s base shot noise (35%) and $R_F$'s thermal noise (36%), with collector shot noise and $r_b$ contributing only about 1.3%—while base-current flicker noise adds the remaining 28%. Compared with the MOS version of this amplifier (about 1.14 nA, dominated by gate-referred flicker noise converted through $R_F$), the bipolar amplifier is quieter over this band despite its base current noise.
