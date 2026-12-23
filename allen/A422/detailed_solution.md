# Detailed solution - A422

Model the quantization error as a random variable distributed uniformly over one quantization step, and compute its mean-square value from its probability density function (PDF). A time-domain calculation for a linear ramp input gives the same result and makes the uniformity assumption concrete.

### Step 1 — Quantization error and its range

An ideal rounding quantizer maps each input value $x$ to the nearest quantization level $Q(x)$, with adjacent levels spaced $\Delta$ apart. As long as $x$ remains within the ADC's non-overload (full-scale) range so that no clipping occurs, the quantization error

$$
e = x - Q(x)
$$

always lies in the interval $[-\Delta/2, \, +\Delta/2]$.

### Step 2 — Statistical model

If the input signal is busy (its amplitude spans many quantization levels and its instantaneous value is uncorrelated with the quantization thresholds), every value of $e$ within $[-\Delta/2, \, +\Delta/2]$ is equally likely. Under this uniform-error model, the probability density function is

$$
p(e) =
\begin{cases}
\dfrac{1}{\Delta}, & |e| \le \dfrac{\Delta}{2}, \\[6pt]
0, & |e| > \dfrac{\Delta}{2}.
\end{cases}
$$

Checking normalization and mean gives

$$
\int_{-\Delta/2}^{\Delta/2} p(e)\,de = \int_{-\Delta/2}^{\Delta/2} \frac{1}{\Delta}\,de = 1,
\qquad
\mathrm{E}[e] = \int_{-\Delta/2}^{\Delta/2} e\,p(e)\,de = 0,
$$

where the mean vanishes by symmetry of the odd integrand $e$ over $[-\Delta/2, \, +\Delta/2]$.

### Step 3 — Mean-square and rms quantization noise

The mean-square quantization error is the second moment of $e$:

$$
e_{\mathrm{rms}}^2 = \mathrm{E}[e^2] = \int_{-\Delta/2}^{\Delta/2} e^2\,p(e)\,de
= \frac{1}{\Delta}\left[\frac{e^3}{3}\right]_{-\Delta/2}^{\Delta/2}
= \frac{1}{\Delta}\cdot\frac{2}{3}\left(\frac{\Delta}{2}\right)^3
= \frac{\Delta^2}{12}.
$$

Taking the square root gives the rms quantization noise:

$$
e_{\mathrm{rms}} = \frac{\Delta}{\sqrt{12}} \approx 0.289\,\Delta.
$$

Because the mean is zero ($\mathrm{E}[e] = 0$), the mean-square value $e_{\mathrm{rms}}^2 = \Delta^2/12$ equals the variance $\sigma_e^2$ (the normalized $1\ \Omega$ quantization noise power), and the rms value $e_{\mathrm{rms}} = \Delta/\sqrt{12}$ equals the standard deviation $\sigma_e$.

### Step 4 — Time-domain check with a ramp and truncating quantizer note

Consider a slowly rising linear ramp input that increases by one quantization step $\Delta$ every period $T$ without overloading the ADC. Choosing $t = 0$ at a decision threshold (halfway between two adjacent quantization levels, where $e = -\Delta/2$), the quantization error is a periodic sawtooth repeating every $T$:

$$
e(t) = \Delta\left(\frac{t}{T} - \frac{1}{2}\right), \qquad 0 \le t < T.
$$

Its time average is zero by symmetry. Substituting $u = t/T - 1/2$ ($du = dt/T$), its time-averaged square is

$$
e_{\mathrm{rms}}^2 = \frac{1}{T}\int_0^T \Delta^2\left(\frac{t}{T} - \frac{1}{2}\right)^2 dt
= \Delta^2\int_{-1/2}^{1/2} u^2\,du
= \Delta^2\left[\frac{u^3}{3}\right]_{-1/2}^{1/2}
= \frac{\Delta^2}{12},
$$

which again yields $e_{\mathrm{rms}} = \Delta/\sqrt{12}$. This agrees with the statistical derivation because the linear sawtooth spends equal time at every error value in $[-\Delta/2, \, +\Delta/2]$.

Note on truncating quantizers: if the quantizer truncates (rounds down so $Q(x) \le x$) rather than rounds, then $e = x - Q(x)$ is uniformly distributed on $[0, \, \Delta]$. Its dc mean is $\mathrm{E}[e] = \Delta/2$ and its total mean-square error is $\mathrm{E}[e^2] = \frac{1}{\Delta}\int_0^\Delta e^2\,de = \Delta^2/3$ (total rms $\Delta/\sqrt{3}$). Subtracting the dc offset leaves a zero-mean ac quantization noise with variance $\sigma_e^2 = \mathrm{E}[e^2] - (\mathrm{E}[e])^2 = \Delta^2/3 - \Delta^2/4 = \Delta^2/12$, so its ac rms value is still $\Delta/\sqrt{12}$.
