# Detailed solution - G369

With $R_S=200$ kΩ the noise figure is governed by the base current noise of $Q_1$ flowing through the source resistance. Flicker noise raises that current noise as $1/f$ at low frequency. Find the current noise density that makes the spot noise figure 20 dB, then solve for the frequency.

### Step 1 — Generators of the stage

Neglecting the dc drop across $R_S$ as given, the symmetric dc bias loop runs from a grounded base through $V_{BE(\text{on})}=0.7\ \mathrm V$, an emitter resistor $R_E=500\ \Omega$ carrying $I_E=I_{EE}/2$, and the tail resistor $R_{EE}=100\ \mathrm{k\Omega}$ carrying $I_{EE}$ to $-10\ \mathrm V$. The effective resistance seen by $I_{EE}$ is $R_{EE}+R_E/2=100.25\ \mathrm{k\Omega}$, so

$$
I_{EE}=\frac{10\ \mathrm V-0.7\ \mathrm V}{R_{EE}+R_E/2}=\frac{9.3\ \mathrm V}{100.25\ \mathrm{k\Omega}}=92.8\ \mu\mathrm A,\qquad
I_E=\frac{I_{EE}}{2}=46.4\ \mu\mathrm A.
$$

With $\beta=100$, each transistor carries

$$
I_C=\frac{\beta}{\beta+1}I_E=\frac{100}{101}(46.4\ \mu\mathrm A)=45.9\ \mu\mathrm A,\qquad
I_B=\frac{I_E}{\beta+1}=0.459\ \mu\mathrm A,
$$

giving a white base shot noise of $2qI_B=1.47\times10^{-25}\ \mathrm{A^2/Hz}$ and transconductance $g_m=I_C/(kT/q)=45.9\ \mu\mathrm A/26\ \mathrm{mV}=1.77\ \mathrm{mS}$ ($1/g_m=566\ \Omega$, $1/(2g_m)=283\ \Omega$).

For the equivalent input noise voltage, each half contributes base thermal noise $4kTr_b$, emitter-resistor thermal noise $4kTR_E$, and collector shot noise referred to the base as $4kT/(2g_m)$. The two collector loads $R_C=20\ \mathrm{k\Omega}$, referred through the differential gain $|A_d|\approx R_C/(R_E+1/g_m)$, add $2\cdot4kT(R_E+1/g_m)^2/R_C$. Combining both halves gives the equivalent input noise resistance

$$
R_{eq}\approx2\!\left[r_b+R_E+\frac{1}{2g_m}+\frac{(R_E+1/g_m)^2}{R_C}\right]
=2(200+500+283+57)\ \Omega=2.08\ \mathrm{k\Omega},
$$

so $\overline{v_i^2}/\Delta f\approx4kTR_{eq}=3.45\times10^{-17}\ \mathrm{V^2/Hz}$. With flicker noise, the input current generator becomes

$$
\frac{\overline{i_i^2}}{\Delta f}=2qI_B\left(1+\frac{f_a}{f}\right),\qquad f_a=10\ \mathrm{kHz}.
$$

The base current noise of $Q_2$ flows only into its grounded base through $r_{b2}$, and the flicker components reaching the output through the emitter-resistor paths are negligible, so only $Q_1$'s base current noise through $R_S$ matters.

### Step 2 — Required current noise for NF = 20 dB

NF = 20 dB means $F=100$. From

$$
F=1+\frac{\overline{v_i^2}+\overline{i_i^2}R_S^2}{4kTR_S\,\Delta f}=100,
$$

$$
\frac{\overline{i_i^2}}{\Delta f}=\frac{99\cdot4kTR_S-\overline{v_i^2}/\Delta f}{R_S^2}
=\frac{99(1.66\times10^{-20}\ \mathrm{V\cdot C})(200\ \mathrm{k\Omega})-3.45\times10^{-17}\ \mathrm{V^2/Hz}}{(200\ \mathrm{k\Omega})^2}
=\frac{3.286\times10^{-13}\ \mathrm{V^2/Hz}}{4\times10^{10}\ \Omega^2}
=8.22\times10^{-24}\ \mathrm{A^2/Hz}.
$$

The voltage generator removes only 0.01% of the numerator.

### Step 3 — Frequency

Using the unrounded intermediate values ($8.216\times10^{-24}\ \mathrm{A^2/Hz}$ and $1.470\times10^{-25}\ \mathrm{A^2/Hz}$),

$$
1+\frac{f_a}{f}=\frac{8.216\times10^{-24}\ \mathrm{A^2/Hz}}{1.470\times10^{-25}\ \mathrm{A^2/Hz}}=55.9
\quad\Longrightarrow\quad
f=\frac{10\ \mathrm{kHz}}{54.9}\approx182\ \mathrm{Hz}\ (\approx180\ \mathrm{Hz}).
$$

(Taking the approximation $I_C\approx I_E=46.4\ \mu\mathrm A$ gives $2qI_B=1.48\times10^{-25}\ \mathrm{A^2/Hz}$ and $f\approx184\ \mathrm{Hz}$, within 1%.)

Below about 180 Hz the spot noise figure exceeds 20 dB. For comparison, at frequencies far above $f_a$ where flicker noise is negligible,

$$
F_{\mathrm{HF}}=1+\frac{R_{eq}}{R_S}+\frac{2qI_B\,R_S}{4kT}
=1+\frac{2.08\ \mathrm{k\Omega}}{200\ \mathrm{k\Omega}}+\frac{(1.47\times10^{-25}\ \mathrm{A^2/Hz})(200\ \mathrm{k\Omega})}{1.66\times10^{-20}\ \mathrm{V\cdot C}}
=1+0.010+1.77=2.78\approx2.8\quad(4.4\ \mathrm{dB}),
$$

so the base current flicker noise raises the noise figure by more than 15 dB at 180 Hz.
