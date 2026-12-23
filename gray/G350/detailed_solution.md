# Detailed solution - G350

With an ideal voltage source driving the input, the source impedance is zero, so the equivalent input noise current flows into a short and only the equivalent input noise voltage matters. We first establish the small-signal operating parameters and voltage gain of the series-resistor stage, refer every independent white noise source to the input voltage source $v_s$ (comparing the standard textbook approximation with the exact small-signal result), integrate the flat density over the sharp 20-kHz bandwidth, and evaluate the circuit's suitability for a low-impedance source.

### Step 1 — Active noise generator and small-signal parameters

Represent the entire amplifier (including the series resistor $R = 100\ \mathrm{k\Omega}$) by equivalent input noise generators $\overline{v_i^2}$ and $\overline{i_i^2}$ at the source side of $R$. With a resistive source $R_S$, the total equivalent input noise voltage combines the source thermal noise $4kTR_S$ with $\overline{v_i^2} + \overline{i_i^2}R_S^2$ (plus any correlation term). Because the input here is an ideal voltage source ($R_S = 0$), $\overline{i_i^2}$ is shorted out and the total equivalent input noise voltage is simply $\overline{v_i^2}$.

Using the hybrid-$\pi$ model (neglecting the Early effect, $r_o \to \infty$, and all capacitances) at $I_C = 0.5\ \mathrm{mA}$, $\beta = 100$, $r_b = 100\ \Omega$, $R = 100\ \mathrm{k\Omega}$, $R_L = 10\ \mathrm{k\Omega}$, and $V_T = kT/q = 26\ \mathrm{mV}$:

$$
\begin{aligned}
g_m &= \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} = 19.23\ \mathrm{mS}
\qquad \left(\frac{1}{g_m} = 52.0\ \Omega,\quad \frac{1}{2g_m} = 26.0\ \Omega\right), \\
r_\pi &= \frac{\beta}{g_m} = \frac{100}{19.23\ \mathrm{mS}} = 5.20\ \mathrm{k\Omega},
\qquad I_B = \frac{I_C}{\beta} = \frac{0.5\ \mathrm{mA}}{100} = 5.0\ \mu\mathrm{A}.
\end{aligned}
$$

The small-signal input resistance seen by $v_s$ and the voltage gain $A_v = v_o/v_s$ are

$$
R_{\mathrm{in}} = R + r_b + r_\pi = 100\ \mathrm{k\Omega} + 0.1\ \mathrm{k\Omega} + 5.20\ \mathrm{k\Omega} = 105.3\ \mathrm{k\Omega},
$$

$$
A_v = -\frac{r_\pi}{R + r_b + r_\pi}\,g_m R_L = -\frac{\beta R_L}{R + r_b + r_\pi}
= -\frac{100 \times 10\ \mathrm{k\Omega}}{105.3\ \mathrm{k\Omega}} = -9.497 \approx -9.50,
$$

confirming $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$.

### Step 2 — Spot equivalent input noise voltage density

With flicker noise neglected, the circuit contains five uncorrelated white noise sources:

1. **Series resistor $R$ thermal noise** ($\overline{v_R^2}/\Delta f = 4kTR$) and **base spreading resistance $r_b$ thermal noise** ($\overline{v_{r_b}^2}/\Delta f = 4kTr_b$), both directly in series with $v_s$:
   $$
   \frac{\overline{v_{i,R}^2}}{\Delta f} = 4kT(100\ \mathrm{k\Omega}) = 1.660\times10^{-15}\ \mathrm{V^2/Hz},
   \qquad
   \frac{\overline{v_{i,r_b}^2}}{\Delta f} = 4kT(100\ \Omega) = 1.660\times10^{-18}\ \mathrm{V^2/Hz}.
   $$
2. **Base-current shot noise** ($\overline{i_b^2}/\Delta f = 2qI_B$) connected between the internal base $B'$ and ground. With $v_s = 0$, $i_b$ develops $v_\pi = -i_b\bigl[(R + r_b) \parallel r_\pi\bigr]$, whereas $v_s$ develops $v_\pi = v_s\,\frac{r_\pi}{R + r_b + r_\pi}$. Equating the two gives an exact input-referred noise voltage $v_{i,b} = -i_b(R + r_b)$:
   $$
   \frac{\overline{v_{i,b}^2}}{\Delta f} = 2qI_B(R + r_b)^2
   = 2(1.6\times10^{-19}\ \mathrm{C})(5.0\ \mu\mathrm{A})(100.1\ \mathrm{k\Omega})^2
   = 1.6032\times10^{-14}\ \mathrm{V^2/Hz}.
   $$
3. **Collector-current shot noise** ($\overline{i_c^2}/\Delta f = 2qI_C$) connected from collector to ground (emitter). It produces output noise $v_{o,c} = -i_c R_L$. Dividing by $|A_v| = \frac{\beta R_L}{R + r_b + r_\pi}$ gives the exact input-referred voltage $v_{i,c} = i_c\,\frac{R + r_b + r_\pi}{\beta} = i_c\!\left(\frac{1}{g_m} + \frac{R + r_b}{\beta}\right)$:
   $$
   \frac{\overline{v_{i,c}^2}}{\Delta f} = 2qI_C\!\left(\frac{R + r_b + r_\pi}{\beta}\right)^2
   = 2(1.6\times10^{-19}\ \mathrm{C})(0.5\ \mathrm{mA})(1.053\ \mathrm{k\Omega})^2
   = 1.774\times10^{-16}\ \mathrm{V^2/Hz}.
   $$
   Note that in the usual short-circuit transistor noise expression, collector shot noise contributes only $2qI_C/g_m^2 = 4.33\times10^{-19}\ \mathrm{V^2/Hz}$ ($\approx 4kT/(2g_m) = 4.32\times10^{-19}\ \mathrm{V^2/Hz}$, with the 0.24% difference coming from the rounded constants $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ vs. $4qV_T = 1.664\times10^{-20}\ \mathrm{V\cdot C}$). Because $R + r_b = 100.1\ \mathrm{k\Omega} \gg r_\pi = 5.20\ \mathrm{k\Omega}$, the collector shot noise's input-current component $2qI_C/\beta^2$ flowing in $R + r_b$ (together with its correlation cross-term with $1/g_m$) makes $\overline{v_{i,c}^2}/\Delta f$ about 410 times larger than $4kT/(2g_m)$, adding $\approx 1.0\%$ to the total.
4. **Load resistor $R_L$ thermal noise** ($\overline{v_{R_L}^2}/\Delta f = 4kTR_L$) referred to the input by $A_v^2$:
   $$
   \frac{\overline{v_{i,R_L}^2}}{\Delta f} = \frac{4kT R_L}{A_v^2}
   = \frac{(1.66\times10^{-20}\ \mathrm{V\cdot C})(10\ \mathrm{k\Omega})}{(-9.497)^2}
   = 1.841\times10^{-18}\ \mathrm{V^2/Hz}.
   $$

Summing all five uncorrelated terms gives the exact spot noise voltage spectral density:

| Noise source | Expression | Density ($\mathrm{V^2/Hz}$) | Share | $R_{\mathrm{eq}}$ ($\mathrm{k\Omega}$) |
|---|---|---:|---:|---:|
| Series resistor $R$ | $4kTR$ | $1.660\times10^{-15}$ | 9.29% | 100.0 |
| Base resistance $r_b$ | $4kTr_b$ | $1.660\times10^{-18}$ | 0.01% | 0.10 |
| Base shot noise $i_b$ | $2qI_B(R+r_b)^2$ | $1.6032\times10^{-14}$ | 89.70% | 965.8 |
| Collector shot noise $i_c$ | $2qI_C[(R+r_b+r_\pi)/\beta]^2$ | $1.774\times10^{-16}$ | 0.99% | 10.69 |
| Load resistor $R_L$ | $4kTR_L/A_v^2$ | $1.841\times10^{-18}$ | 0.01% | 0.11 |
| **Total (exact)** | $\overline{v_i^2}/\Delta f$ | **$1.787\times10^{-14}$** | **100%** | **1077** |

Thus the exact spot noise density is

$$
\frac{\overline{v_i^2}}{\Delta f} = 1.787\times10^{-14}\ \mathrm{V^2/Hz} \approx 1.79\times10^{-14}\ \mathrm{V^2/Hz}
\qquad \left(133.7\ \mathrm{nV/\sqrt{Hz}},\quad R_{\mathrm{eq}} = \frac{\overline{v_i^2}/\Delta f}{4kT} \approx 1.08\ \mathrm{M\Omega}\right).
$$

**Comparison with the standard textbook approximation:** referring the simplified transistor noise generators ($\overline{v_{i,Q}^2}/\Delta f \approx 4kT(r_b + 1/2g_m)$, $\overline{i_{i,Q}^2}/\Delta f \approx 2qI_B$) through $R$ drops the $(R + r_b)/\beta$ collector-shot-noise term and the load noise:

$$
\begin{aligned}
\frac{\overline{v_i^2}}{\Delta f} &\approx 4kT\!\left(R + r_b + \frac{1}{2g_m}\right) + 2qI_B(R + r_b)^2 \\
&= 4kT(100.126\ \mathrm{k\Omega}) + 2(1.6\times10^{-19}\ \mathrm{C})(5.0\ \mu\mathrm{A})(100.1\ \mathrm{k\Omega})^2 \\
&= 1.662\times10^{-15}\ \mathrm{V^2/Hz} + 1.603\times10^{-14}\ \mathrm{V^2/Hz}
= 1.769\times10^{-14}\ \mathrm{V^2/Hz} \approx 1.77\times10^{-14}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

This differs from the exact result by only 1.0% (and using $R$ instead of $R+r_b$ gives $1.766\times10^{-14}\ \mathrm{V^2/Hz}$). In every form, the base-current shot noise flowing through $100\ \mathrm{k\Omega}$ supplies about 90% of the total noise power.

### Step 3 — Total noise in dc–20 kHz

With flicker noise and capacitances neglected, the noise spectrum is white, and the sharp cutoff at $20\ \mathrm{kHz}$ makes the equivalent noise bandwidth exactly $\Delta f = 20\ \mathrm{kHz} = 2\times10^4\ \mathrm{Hz}$. Using the unrounded exact density:

$$
\overline{v_{i,\mathrm{tot}}^2} = (1.7873\times10^{-14}\ \mathrm{V^2/Hz})(2\times10^4\ \mathrm{Hz}) = 3.575\times10^{-10}\ \mathrm{V^2} \approx 3.6\times10^{-10}\ \mathrm{V^2},
$$

$$
v_{i,\mathrm{rms}} = \sqrt{3.575\times10^{-10}\ \mathrm{V^2}} = 18.91\ \mu\mathrm{V} \approx 18.9\ \mu\mathrm{V}\ \mathrm{rms}\ (\approx 19\ \mu\mathrm{V}\ \mathrm{rms}).
$$

(The standard textbook approximation $1.769\times10^{-14}\ \mathrm{V^2/Hz}$ gives $v_{i,\mathrm{rms}} = 18.81\ \mu\mathrm{V} \approx 18.8\ \mu\mathrm{V}$ rms.)

### Step 4 — Suitability for a low-impedance source

The circuit is a very poor low-noise amplifier for a low-impedance source:

- **Dominant self-inflicted noise:** Its equivalent input noise resistance is $R_{\mathrm{eq}} \approx 1.08\ \mathrm{M\Omega}$, set by the 100-kΩ series resistor that the circuit itself inserts—primarily through the 5-µA base-current shot noise flowing in $R$ (≈ 90% of the noise power), while even the thermal noise of the 100-kΩ resistor alone corresponds to $\sqrt{4kT(100\ \mathrm{k\Omega})(20\ \mathrm{kHz})} = 5.76\ \mu\mathrm{V} \approx 5.8\ \mu\mathrm{V}$ rms. For low source impedances, the noise figure is enormous ($\mathrm{NF} \approx 43.3\ \mathrm{dB}$ at $R_S = 50\ \Omega$ and $\approx 32.6\ \mathrm{dB}$ at $R_S = 600\ \Omega$).
- **Comparison with high-$R_{\mathrm{in}}$ alternatives:** Achieving the same $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$ with an unbypassed 1-kΩ emitter resistor (≈ 0.64–0.67 µV rms) or with a low collector current (≈ 0.60–0.71 µV rms) yields roughly 27–31 times (≈ 30×) lower rms noise voltage.
- **Unnecessary high input resistance:** A low-impedance source does not require $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$ at all. Removing the 100-kΩ series resistor reduces the same common-emitter stage to $R_{\mathrm{eq}} \approx r_b + \frac{1}{2g_m} = 126\ \Omega$ (exact $128\ \Omega$, ≈ 0.206 µV rms in 20 kHz), which is more than 90 times quieter in rms voltage (nearly 40 dB lower noise power).
