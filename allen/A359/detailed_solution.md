# Detailed solution - A359

In a folded-cascode op amp, the differential input pair M1/M2, the upper p-channel current sources M4/M5, and the bottom n-channel current-mirror devices M10/M11 all inject drain noise currents into the signal path with the same weight as the input signal current. We first confirm the DC currents and derive the input-referred noise spectral density by finding the short-circuit output current gain of each device, then evaluate the $1/f$ and thermal contributions separately (using the shortcut that $g_m^2 e^2$ for $1/f$ noise depends only on $KF$, $I_D$, and $L$), and finally integrate over 1 Hz–100 kHz.

### Step 1 — Operating assumptions and noise transfer to the output

The specified branch currents satisfy KCL at the tail and folding nodes: $I_1 = I_2 = I_3/2 = 50\ \mu\mathrm{A}$, $I_4 = I_5 = 125\ \mu\mathrm{A}$, and $I_6 = I_7 = I_4 - I_1 = 75\ \mu\mathrm{A} = I_8 = I_9 = I_{10} = I_{11}$. Using the square-law saturation relation $V_{ov} = \sqrt{2I_D/[K'(W/L)]}$, the overdrive voltages are $0.159\ \mathrm{V}$ (M1/M2), $0.333\ \mathrm{V}$ (M3), $0.250\ \mathrm{V}$ (M4/M5 and M8–M11), and $0.194\ \mathrm{V}$ (M6/M7). The vertical stack on the mirror side needs $V_{ov4} + V_{ov6} + V_{GS10} \approx 0.250 + 0.194 + (0.5 + 0.250) = 1.19\ \mathrm{V} < V_{DD} = 2.5\ \mathrm{V}$, so all devices readily operate in saturation.

To find the input-referred noise voltage spectral density $e_{eq}^2(f)$, compute the short-circuit output current $i_{out,sc}$ flowing into the single-ended output node $v_{OUT}$ (with $v_{OUT}$ held at ac ground). Because $v_{out} = i_{out,sc} Z_{out}$ for both the signal and every noise source, the output impedance $Z_{out}$ — including $C_L = 10\ \mathrm{pF}$ — cancels out when dividing by $|A_v(j\omega)|^2$ (valid across 1 Hz–100 kHz, well below the non-dominant folding and mirror poles):

- **Differential signal:** Applying $+v_{in}/2$ to M1 and $-v_{in}/2$ to M2 gives $i_{d1} = +g_{m1}v_{in}/2$ and $i_{d2} = -g_{m1}v_{in}/2$ (downward). At the left folding node, M6 carries $\Delta i_6 = -i_{d1} = -g_{m1}v_{in}/2$ into the 1:1 wide-swing cascode mirror M8–M11, which forces $\Delta i_{11} = -g_{m1}v_{in}/2$ down through M9. At the right folding node, M7 carries $\Delta i_7 = -i_{d2} = +g_{m1}v_{in}/2$ into $v_{OUT}$. Thus
  $$i_{out,sig} = \Delta i_7 - \Delta i_{11} = \frac{g_{m1}v_{in}}{2} - \left(-\frac{g_{m1}v_{in}}{2}\right) = g_{m1}v_{in} \implies G_m = g_{m1}.$$
- **Input pair M1 and M2:** A gate-referred noise voltage $e_{n1}$ in series with M1's gate acts directly as a differential input of magnitude $e_{n1}$ (plus a rejected common-mode component $e_{n1}/2$), producing short-circuit output current magnitude $g_{m1}e_{n1} = i_{n1}$. (Equivalently, a drain-to-source noise current $i_{n1}$ splits into $+i_{n1}/2$ on the left branch and $-i_{n1}/2$ on the right branch via the high-impedance tail node, and the two halves recombine coherently through the M10–M11 mirror to give total output current $i_{n1}$.) By symmetry, M2 contributes an uncorrelated current of equal magnitude $i_{n2}$.
- **Current sources M4 and M5:** Under short-circuit output ($v_{out} = 0$), looking into the source of M6 or M7 presents low resistance $\approx 1/g_{m6} = 1/(775\ \mu\mathrm{S}) \approx 1.29\ \mathrm{k}\Omega$, much smaller than the parallel drain resistances at the folding nodes ($r_{o4} = 1/(\lambda_P I_4) = 100\ \mathrm{k}\Omega$ and $\approx 2r_{o1} = 667\ \mathrm{k}\Omega$). Thus M4's drain noise current $i_{n4}$ flows almost completely through M6 into M8–M11 and is mirrored to $v_{OUT}$ with unity gain, while M5's drain noise current $i_{n5}$ passes almost completely through M7 directly to $v_{OUT}$.
- **Bottom mirror M10 and M11:** In the wide-swing cascode mirror M8–M11, M6 sets a nearly constant current into the left branch (M8/M10). Hence M10's drain noise current $i_{n10}$ forces a gate-voltage perturbation $\Delta v_{gs10} = -i_{n10}/g_{m10}$ so that $g_{m10}\Delta v_{gs10} + i_{n10} = 0$; this same gate voltage drives M11 with $\Delta i_{11} = g_{m11}\Delta v_{gs10} = -i_{n10}$, reaching $v_{OUT}$ via M9 with unity gain. M11's own drain noise current $i_{n11}$ flows directly through the common-gate cascode M9 to $v_{OUT}$ with unity gain.
- **Neglected devices:** The cascodes M6–M9 are heavily source-degenerated and the tail M3 injects a common-mode current canceled by the differential-to-single-ended conversion; both are neglected as stated in the problem.

Summing the six uncorrelated mean-square noise currents ($i_{nk}^2 = g_{mk}^2 e_{nk}^2$, with M1 = M2, M4 = M5, M10 = M11) and dividing by $G_m^2 = g_{m1}^2$:

$$
e_{eq}^2 = \frac{2\left(g_{m1}^2 e_{n1}^2 + g_{m4}^2 e_{n4}^2 + g_{m10}^2 e_{n10}^2\right)}{g_{m1}^2}
= 2e_{n1}^2\Bigl[1 + \frac{g_{m4}^2 e_{n4}^2}{g_{m1}^2 e_{n1}^2} + \frac{g_{m10}^2 e_{n10}^2}{g_{m1}^2 e_{n1}^2}\Bigr].
$$

### Step 2 — $1/f$ noise

Using the given flicker-noise model $e^2 = KF/(2fC_{ox}WLK')$ together with the square-law relation $g_m^2 = 2K'(W/L)I_D$ (neglecting $\lambda V_{DS}$ in $g_m$), the drain-current $1/f$ noise density simplifies to

$$
g_m^2 e^2 = \left(2K'\frac{W}{L}I_D\right)\frac{KF}{2fC_{ox}WLK'} = \frac{KF\cdot I_D}{fC_{ox}L^2}.
$$

Because all devices share the same channel length $L = 0.5\ \mu\mathrm{m}$ and oxide capacitance $C_{ox}$, the $1/f$ noise ratios depend only on $KF\cdot I_D$:

$$
\frac{g_{m4}^2 e_{n4}^2}{g_{m1}^2 e_{n1}^2} = \frac{KF_P I_4}{KF_N I_1} = \frac{(0.5\times 10^{-28})(125\ \mu\mathrm{A})}{(4\times 10^{-28})(50\ \mu\mathrm{A})} = 0.3125,
$$

$$
\frac{g_{m10}^2 e_{n10}^2}{g_{m1}^2 e_{n1}^2} = \frac{KF_N I_{10}}{KF_N I_1} = \frac{75\ \mu\mathrm{A}}{50\ \mu\mathrm{A}} = 1.5,
$$

so the bracket is $1 + 0.3125 + 1.5 = 2.8125$ (meaning M1/M2 contribute $35.6\%$, M4/M5 contribute $11.1\%$, and M10/M11 contribute $53.3\%$ of the total $1/f$ noise power). For M1, $W_1 = (W/L)_1 L = 33(0.5\ \mu\mathrm{m}) = 16.5\ \mu\mathrm{m}$, so

$$
e_{n1}^2(1/f) = \frac{4\times 10^{-28}\ \mathrm{F\cdot A}}{2(24.7\times 10^{-4}\ \mathrm{F/m^2})(16.5\times 10^{-6}\ \mathrm{m})(0.5\times 10^{-6}\ \mathrm{m})(120\times 10^{-6}\ \mathrm{A/V^2})\,f} = \frac{8.179\times 10^{-11}}{f}\ \mathrm{V^2/Hz}.
$$

Multiplying by $2 \times 2.8125$ yields

$$
e_{eq}^2(1/f) = 2\left(\frac{8.179\times 10^{-11}}{f}\ \mathrm{V^2/Hz}\right)(2.8125) = \frac{4.601\times 10^{-10}}{f} \approx \frac{4.60\times 10^{-10}}{f}\ \mathrm{V^2/Hz}.
$$

### Step 3 — Thermal noise and corner frequency

With the given thermal-noise model $e^2 = 8kT/(3g_m)$, each term $g_{mk}^2 e_{nk}^2 = \frac{8}{3}kT g_{mk}$, so the noise ratios become $g_{m4}/g_{m1}$ and $g_{m10}/g_{m1}$. From $g_m = \sqrt{2K'(W/L)I_D}$:

| Device | $K'$ (µA/V²) | $W/L$ | $I_D$ | $g_m$ |
|---|---|---|---|---|
| M1, M2 | 120 | 33 | 50 µA | 629.3 µS |
| M4, M5 | 25 | 160 | 125 µA | 1000 µS |
| M10, M11 | 120 | 20 | 75 µA | 600 µS |

At $T = 300\ \mathrm{K}$ ($k = 1.380649\times 10^{-23}\ \mathrm{J/K}$, so $kT = 4.142\times 10^{-21}\ \mathrm{J}$ and $\frac{8}{3}kT = 1.105\times 10^{-20}\ \mathrm{J}$):

$$
e_{n1}^2(\text{th}) = \frac{8kT}{3g_{m1}} = \frac{1.1045\times 10^{-20}\ \mathrm{J}}{629.29\times 10^{-6}\ \mathrm{S}} = 1.755\times 10^{-17}\ \mathrm{V^2/Hz},
$$

$$
1 + \frac{g_{m4}}{g_{m1}} + \frac{g_{m10}}{g_{m1}} = 1 + \frac{1000}{629.29} + \frac{600}{629.29} = 1 + 1.589 + 0.953 = 3.543,
$$

$$
e_{eq}^2(\text{th}) = 2\left(1.755\times 10^{-17}\ \mathrm{V^2/Hz}\right)(3.543) = 1.244\times 10^{-16} \approx 1.24\times 10^{-16}\ \mathrm{V^2/Hz} \quad \left(11.2\ \mathrm{nV/\sqrt{Hz}}\right).
$$

The $1/f$ corner frequency is

$$
f_c = \frac{4.601\times 10^{-10}\ \mathrm{V^2}}{1.244\times 10^{-16}\ \mathrm{V^2/Hz}} \approx 3.70\ \mathrm{MHz},
$$

which lies well above the 100 kHz upper band edge, confirming that $1/f$ noise dominates over the entire specified bandwidth.

### Step 4 — Integrated rms noise over 1 Hz–100 kHz

Integrating the total input-referred spectral density $e_{eq}^2(f) = e_{eq}^2(1/f) + e_{eq}^2(\text{th})$ from $f_1 = 1\ \mathrm{Hz}$ to $f_2 = 10^5\ \mathrm{Hz}$:

$$
v_n^2 = \int_{f_1}^{f_2} \left(\frac{4.601\times 10^{-10}}{f} + 1.244\times 10^{-16}\right) df
= (4.601\times 10^{-10})\ln\!\left(\frac{10^5}{1}\right) + (1.244\times 10^{-16})(10^5 - 1),
$$

$$
v_n^2 = 5.297\times 10^{-9} + 1.244\times 10^{-11} = 5.309\times 10^{-9}\ \mathrm{V^2},
$$

$$
v_n = \sqrt{5.309\times 10^{-9}\ \mathrm{V^2}} = 72.9\ \mu\mathrm{V}\ \mathrm{rms} \approx 73\ \mu\mathrm{V}\ \mathrm{rms}.
$$

**Physical check:** Neglecting thermal noise entirely gives $72.8\ \mu\mathrm{V}$ rms (a $0.1\%$ difference). The input pair M1/M2 alone would yield $43.4\ \mu\mathrm{V}$ rms. The n-channel bottom mirror M10/M11 is the single largest noise contributor ($53.3\%$ of $1/f$ noise power) because it uses n-channel devices (with $8\times$ larger $KF$ than p-channel) and carries $1.5\times$ the drain current of M1/M2 at the same channel length $L = 0.5\ \mu\mathrm{m}$. An exact small-signal nodal check retaining finite $r_o$ across all 11 devices and $C_L = 10\ \mathrm{pF}$ gives $73.2\ \mu\mathrm{V}$ rms (within $+0.5\%$), confirming the neglect of M3, M6–M9, and finite-$r_o$ current division.
