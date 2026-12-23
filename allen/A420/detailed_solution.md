# Detailed solution - A420

An ideal DAC introduces no thermal noise, harmonic distortion, or nonlinearity (zero INL/DNL); its only error is quantization, so the resulting signal-to-quantization-noise ratio gives the maximum achievable SNR. In decibels, $\mathrm{SNR} = 10\log_{10}(P_s / P_n) = 20\log_{10}(v_{s,\mathrm{rms}} / v_{n,\mathrm{rms}})$, where $P_s$ and $P_n$ are the signal and quantization-noise powers. Because the $1\ \mathrm{V}$ peak-to-peak sine occupies only one fifth of the $5\ \mathrm{V}$ full-scale range, its SNR falls below the full-scale textbook value.

### Step 1 — Quantization step and noise rms

For an ideal $N$-bit DAC with full-scale range $V_{REF} = 5\ \mathrm{V}$ and $N = 10$, the quantization step size ($1\ \mathrm{LSB}$) is

$$
\mathrm{LSB} = \frac{V_{REF}}{2^N} = \frac{5\ \mathrm{V}}{2^{10}} = \frac{5\ \mathrm{V}}{1024} = 4.8828\ \mathrm{mV} \approx 4.883\ \mathrm{mV}.
$$

A $1\ \mathrm{V}$ peak-to-peak sinusoid (appropriately dc-biased within the $0$–$5\ \mathrm{V}$ output range so no clipping occurs) spans $1\ \mathrm{V}/\mathrm{LSB} \approx 204.8$ quantization levels. Because the signal traverses many levels, the rounding quantization error $e$ is well modeled as a zero-mean random variable uniformly distributed over $[-\mathrm{LSB}/2, +\mathrm{LSB}/2]$ and uncorrelated with the signal, with probability density $p(e) = 1/\mathrm{LSB}$. Its mean-square value is

$$
v_{n,\mathrm{rms}}^2 = \frac{1}{\mathrm{LSB}}\int_{-\mathrm{LSB}/2}^{+\mathrm{LSB}/2} e^2\,de = \frac{\mathrm{LSB}^2}{12},
$$

so the rms quantization noise voltage is

$$
v_{n,\mathrm{rms}} = \frac{\mathrm{LSB}}{\sqrt{12}} = \frac{4.88281\ \mathrm{mV}}{\sqrt{12}} = 1.40955\ \mathrm{mV} \approx 1.410\ \mathrm{mV}.
$$

### Step 2 — Signal rms

A $1\ \mathrm{V}$ peak-to-peak sinusoidal signal has peak amplitude $A = V_{pp}/2 = 0.5\ \mathrm{V}$ (any dc offset required to center the sine inside $[0, V_{REF}]$ carries no ac signal power):

$$
v_{s,\mathrm{rms}} = \frac{A}{\sqrt{2}} = \frac{0.5\ \mathrm{V}}{\sqrt{2}} = 0.35355\ \mathrm{V} \approx 0.354\ \mathrm{V}.
$$

### Step 3 — Maximum SNR

Taking the power ratio $P_s/P_n = (v_{s,\mathrm{rms}}/v_{n,\mathrm{rms}})^2$ with unrounded intermediate values, the rms voltage ratio is

$$
\frac{v_{s,\mathrm{rms}}}{v_{n,\mathrm{rms}}}
= \frac{V_{pp}/(2\sqrt{2})}{(V_{REF}/2^N)/\sqrt{12}}
= \frac{V_{pp}}{V_{REF}}\cdot 2^N\sqrt{\frac{3}{2}}
= \frac{1\ \mathrm{V}}{5\ \mathrm{V}}\cdot 1024\sqrt{1.5}
= \frac{0.35355\ \mathrm{V}}{1.40955\ \mathrm{mV}}
= 250.8.
$$

Converting to decibels gives

$$
\mathrm{SNR}
= 10\log_{10}\left(\frac{v_{s,\mathrm{rms}}^2}{v_{n,\mathrm{rms}}^2}\right)
= 20\log_{10}\left(\frac{v_{s,\mathrm{rms}}}{v_{n,\mathrm{rms}}}\right)
= 20\log_{10}(250.8)
= 47.99\ \mathrm{dB} \approx 48.0\ \mathrm{dB}.
$$

### Step 4 — Check with the full-scale formula

A full-scale sine ($V_{pp} = V_{REF} = 5\ \mathrm{V}$) has maximum SNR

$$
\mathrm{SNR}_{\mathrm{FS}}
= 20\log_{10}\left(2^N\sqrt{\frac{3}{2}}\right)
= 6.0206N + 1.7609
= 61.97\ \mathrm{dB}
$$

(or $6.02(10) + 1.76 = 61.96\ \mathrm{dB}$ using the standard two-decimal textbook constants). Because the actual $1\ \mathrm{V}$ peak-to-peak signal is five times smaller in amplitude, its power is $25$ times lower, which costs $20\log_{10}(5) = 13.98\ \mathrm{dB}$:

$$
\mathrm{SNR} = 61.97 - 13.98 = 47.99\ \mathrm{dB} \approx 48.0\ \mathrm{dB}
$$

(or $61.96 - 13.98 = 47.98\ \mathrm{dB} \approx 48.0\ \mathrm{dB}$ using $6.02N + 1.76$). Using only one fifth of the full-scale range wastes $\log_2(5) = 2.32 \approx 2.3$ bits of effective resolution.
