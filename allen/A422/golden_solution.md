# Golden Solution - A422

## Reference answer

For a rounding quantizer with step size $\Delta$ operating without overload (no clipping), the quantization error $e = x - Q(x)$ lies in $[-\Delta/2, +\Delta/2]$. For a busy input signal (spanning many quantization levels and uncorrelated with the quantization steps), $e$ is modeled as uniformly distributed over $[-\Delta/2, +\Delta/2]$ with probability density $p(e) = 1/\Delta$ and zero mean ($\mathrm{E}[e] = 0$), so the mean-square quantization noise (variance, or normalized $1\ \Omega$ noise power) is

$$
e_{\mathrm{rms}}^2 = \frac{1}{\Delta}\int_{-\Delta/2}^{\Delta/2} e^2\,de = \frac{1}{\Delta}\left[\frac{e^3}{3}\right]_{-\Delta/2}^{\Delta/2} = \frac{\Delta^2}{12},
$$

giving the rms quantization noise

$$
e_{\mathrm{rms}} = \frac{\Delta}{\sqrt{12}} \approx 0.289\,\Delta.
$$

Time-domain version: for a linear ramp input rising by one step $\Delta$ per period $T$ (with $t = 0$ at a decision threshold), the error is a zero-mean sawtooth $e(t) = \Delta(t/T - 1/2)$ on $0 \le t < T$, and $\frac{1}{T}\int_0^T \Delta^2(t/T - 1/2)^2\,dt = \Delta^2/12$, hence $e_{\mathrm{rms}} = \Delta/\sqrt{12}$.

(For a truncating quantizer, $e$ is uniform on $[0, \Delta]$ with dc mean $\Delta/2$ and total mean-square value $\Delta^2/3$; removing the dc offset leaves the same ac variance $\Delta^2/12$ and ac rms noise $\Delta/\sqrt{12}$.)

## Grading notes

+2: an explicit uniform-distribution model on $[-\Delta/2, +\Delta/2]$ (or equivalent zero-mean sawtooth ramp model, or truncating model on $[0, \Delta]$ with the $\Delta/2$ dc mean removed), with the key modelling assumptions stated (non-overload input and busy signal / error uniformly distributed over one step), the integral cleanly evaluated to $\Delta^2/12$, and the square root taken to obtain $\Delta/\sqrt{12}$. +1: correct result $\Delta/\sqrt{12}$ with a sketchy integral or with the modelling assumptions missing. 0: the result asserted with only a plausibility argument, or the model/integral set up without completing the evaluation. −2 (asserted as fact): a wrong result such as $\Delta/\sqrt{3}$ or $\Delta/2$ for the rounding quantizer, or an integration error presented as the proof.
