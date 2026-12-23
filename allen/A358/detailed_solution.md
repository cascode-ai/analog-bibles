# Detailed solution - A358

In a two-stage op amp the input-referred noise is set by the first stage: the n-channel input pair M1–M2 ($W/L = 3\ \mu\mathrm{m}/1\ \mu\mathrm{m}$) and the p-channel current-mirror loads M3–M4 ($W/L = 15\ \mu\mathrm{m}/1\ \mu\mathrm{m}$), whose noise currents flow into the same output node as the input signal current. We first refer the uncorrelated $1/f$ and thermal noise sources of M1–M4 to the differential input, then integrate the combined spectral density over 1 Hz–100 kHz.

### Step 1 — First-stage input-referred noise density

All four first-stage devices operate in saturation, each carrying $I_D = 15\ \mu\mathrm{A}$ (half the $30\ \mu\mathrm{A}$ tail current), with matched pairs $g_{m1} = g_{m2}$ and $g_{m3} = g_{m4}$. For a differential input $v_{in}$, the short-circuit signal transconductance to the first-stage output node (the M2/M4 drain) is $|G_{m1}| = g_{m1}$.

Representing each transistor's gate-referred noise voltage PSD $e_{ni}^2$ as an equivalent drain noise current PSD $i_{ni}^2 = g_{mi}^2 e_{ni}^2$:
- the noise currents of M1 and M3 are mirrored by M3–M4 with unity gain into the M2/M4 drain node;
- the noise currents of M2 and M4 inject directly into that same node.

Because the four noise sources are uncorrelated and matched ($e_{n1}^2 = e_{n2}^2$, $e_{n3}^2 = e_{n4}^2$), the total short-circuit output noise current PSD is $i_{out}^2 = 2g_{m1}^2 e_{n1}^2 + 2g_{m3}^2 e_{n3}^2$. Dividing by $G_{m1}^2 = g_{m1}^2$ gives the input-referred noise voltage PSD:

$$
e_{eq}^2 = 2e_{n1}^2\Bigl[1 + \Bigl(\frac{g_{m3}}{g_{m1}}\Bigr)^2\frac{e_{n3}^2}{e_{n1}^2}\Bigr].
$$

As stated in the problem, the second stage (M6, M7) and bias current sources (M5, M8) are neglected: second-stage noise is divided by the first-stage voltage gain squared, and tail-current noise is common-mode in a symmetric differential pair.

### Step 2 — $1/f$ noise

Write the given gate-referred flicker-noise model as $e_{ni}^2(1/f) = B/(fW_iL_i)$ with $B = KF/(2C_{ox}K')$:

$$
B_N = \frac{4\times10^{-28}}{2(24.7\times10^{-4})(110\times10^{-6})} = 7.361\times10^{-22}\ \mathrm{V^2\cdot m^2},
$$
$$
B_P = \frac{0.5\times10^{-28}}{2(24.7\times10^{-4})(50\times10^{-6})} = 2.024\times10^{-22}\ \mathrm{V^2\cdot m^2}.
$$

For M1 ($W_1L_1 = 3\ \mu\mathrm{m}\times 1\ \mu\mathrm{m} = 3\times10^{-12}\ \mathrm{m^2}$):

$$
e_{n1}^2(1/f) = \frac{7.361\times10^{-22}}{(3\times10^{-12}\ \mathrm{m^2})\,f} = \frac{2.454\times10^{-10}}{f}\ \mathrm{V^2/Hz}.
$$

Because $g_m^2 = 2K'(W/L)I_D$ and M1, M3 share the same $I_D$, both $I_D$ and the widths $W_1, W_3$ cancel in the load-noise factor, and substituting $B = KF/(2C_{ox}K')$ cancels $K'_P, K'_N$ as well:

$$
\Bigl(\frac{g_{m3}}{g_{m1}}\Bigr)^2\frac{e_{n3}^2(1/f)}{e_{n1}^2(1/f)}
= \frac{K'_PB_P}{K'_NB_N}\Bigl(\frac{L_1}{L_3}\Bigr)^2
= \frac{KF_P}{KF_N}\Bigl(\frac{L_1}{L_3}\Bigr)^2
= \frac{0.5\times10^{-28}}{4\times10^{-28}}(1)^2 = 0.125.
$$

Therefore, the input-referred $1/f$ noise spectral density is

$$
e_{eq}^2(1/f) = 2\Bigl(\frac{2.454\times10^{-10}}{f}\Bigr)(1 + 0.125) = \frac{5.521\times10^{-10}}{f}\ \mathrm{V^2/Hz} \approx \frac{5.52\times10^{-10}}{f}\ \mathrm{V^2/Hz}.
$$

### Step 3 — Thermal noise

With $e_{ni}^2(\mathrm{th}) = 8kT/(3g_{mi})$, the load factor $(g_{m3}/g_{m1})^2(e_{n3}^2/e_{n1}^2)$ simplifies to $g_{m3}/g_{m1}$, so the bracket becomes $1 + g_{m3}/g_{m1}$. At $I_D = 15\ \mu\mathrm{A}$, $g_m = \sqrt{2K'(W/L)I_D}$ gives

$$
g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(3)(15\ \mu\mathrm{A})} = 99.50\ \mu\mathrm{S} \approx 99.5\ \mu\mathrm{S},
$$
$$
g_{m3} = \sqrt{2(50\ \mu\mathrm{A/V^2})(15)(15\ \mu\mathrm{A})} = 150.0\ \mu\mathrm{S} = 150\ \mu\mathrm{S},
$$

so $g_{m3}/g_{m1} = 1.508$. Using $k = 1.380649\times10^{-23}\ \mathrm{J/K}$ and $T = 300\ \mathrm{K}$ ($kT = 4.142\times10^{-21}\ \mathrm{J}$), we have $8kT/(3g_{m1}) = 1.110\times10^{-16}\ \mathrm{V^2/Hz}$ and

$$
e_{eq}^2(\mathrm{th}) = 2\,\frac{8kT}{3g_{m1}}\Bigl(1 + \frac{g_{m3}}{g_{m1}}\Bigr)
= 2(1.110\times10^{-16})(2.508)
= 5.567\times10^{-16}\ \mathrm{V^2/Hz} \approx 5.57\times10^{-16}\ \mathrm{V^2/Hz}\quad\bigl(23.6\ \mathrm{nV/\sqrt{Hz}}\bigr).
$$

The $1/f$ corner frequency is

$$
f_c = \frac{5.521\times10^{-10}}{5.567\times10^{-16}} = 992\ \mathrm{kHz} \approx 1\ \mathrm{MHz},
$$

which lies well above the 100 kHz upper edge of the band, confirming that $1/f$ noise dominates throughout.

### Step 4 — rms noise over 1 Hz–100 kHz

Integrating the total input-referred noise PSD over $f_L = 1\ \mathrm{Hz}$ to $f_H = 100\ \mathrm{kHz}$ (retaining unrounded intermediate values):

$$
v_n^2 = \int_{f_L}^{f_H}\Bigl[\frac{5.521\times10^{-10}}{f} + 5.567\times10^{-16}\Bigr]\,df
= (5.521\times10^{-10})\ln(10^5) + (5.567\times10^{-16})(10^5 - 1),
$$
$$
v_n^2 = 6.356\times10^{-9} + 5.57\times10^{-11} = 6.412\times10^{-9}\ \mathrm{V^2},
$$
$$
v_{n,\mathrm{rms}} = \sqrt{6.412\times10^{-9}\ \mathrm{V^2}} = 80.1\ \mu\mathrm{V} \approx 80\ \mu\mathrm{V}\ \mathrm{rms}.
$$

**Sanity check and breakdown:**
- The $1/f$ component alone gives $\sqrt{6.356\times10^{-9}} = 79.7\ \mu\mathrm{V}$, whereas thermal noise alone contributes only $\sqrt{5.57\times10^{-11}} = 7.46\ \mu\mathrm{V}$ ($0.87\%$ of the total mean-square noise).
- Dropping only the M3/M4 $1/f$ term while keeping M1–M4 thermal noise gives $\sqrt{5.650\times10^{-9} + 5.57\times10^{-11}} = 75.5\ \mu\mathrm{V}$ (dropping M3/M4 from both $1/f$ and thermal noise gives $75.3\ \mu\mathrm{V}$, and M1/M2 $1/f$ alone gives $75.2\ \mu\mathrm{V}$). Thus the M3/M4 $1/f$ load contribution accounts for about $11.0\%$ of the total noise power ($11.5\%$ including M3/M4 thermal noise).
