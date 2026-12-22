# Detailed solution - G248

Treat each segment of the amplifier characteristic separately: in the linear segments the loop holds $S_o\approx S_i/f$ and $S_\epsilon$ is tiny; once the amplifier saturates, $S_o$ is fixed and the loop equation $S_\epsilon=S_i-fS_o$ alone sets the error. Then substitute $S_i=2\sin\omega t$ V.

### Step 1 — Breakpoints and clipping threshold

From the odd-symmetric open-loop characteristic, the first slope change ($S_{o1} = 7$ V) occurs at

$$
S_{\epsilon 1} = \frac{S_{o1}}{a_1} = \frac{7\ \mathrm{V}}{50{,}000} = 0.14\ \mathrm{mV},
$$

and the output reaches saturation ($S_{o2} = 15$ V) at

$$
S_{\epsilon 2} = S_{\epsilon 1} + \frac{S_{o2} - S_{o1}}{a_2} = 0.14\ \mathrm{mV} + \frac{8\ \mathrm{V}}{20{,}000} = 0.54\ \mathrm{mV}.
$$

The corresponding closed-loop input levels (from $S_i = S_\epsilon + fS_o$ with $f = 0.1$) are $S_{i1} = 0.14\ \mathrm{mV} + (0.1)(7\ \mathrm{V}) = 0.70014$ V (reached at $\omega t = \arcsin(0.70014/2) = 20.5^\circ$) and, at the onset of clipping,

$$
S_{i2} = S_{\epsilon 2} + fS_{o2} = 0.54\ \mathrm{mV} + (0.1)(15\ \mathrm{V}) = 1.50054\ \mathrm{V}.
$$

The input peak of 2 V exceeds $S_{i2}$, so the output clips. On the sine wave $S_i = 2\sin\omega t$ V, clipping begins and ends at

$$
\omega t = \arcsin\frac{1.50054}{2} = 48.6^\circ,\qquad 180^\circ - 48.6^\circ = 131.4^\circ,
$$

and symmetrically at 228.6° and 311.4° in the negative half cycle.

### Step 2 — Unclipped intervals ($|S_i| < 1.50054$ V)

- **First segment** ($|S_i| \le 0.70014$ V, up to $\omega t = 20.5^\circ$): $S_o = a_1 S_\epsilon = 50{,}000\,S_\epsilon$, so $S_i = S_\epsilon + fS_o = (1 + f a_1)S_\epsilon = 5001\,S_\epsilon$, giving $S_\epsilon = S_i/5001$ and $S_o = (50{,}000/5001)S_i \approx 9.998\,S_i$.
- **Second segment** ($0.70014\ \mathrm{V} \le |S_i| \le 1.50054\ \mathrm{V}$, $20.5^\circ \le \omega t \le 48.6^\circ$ in the first quarter cycle): for $S_o \ge 7$ V, the open-loop segment is

$$
S_o = 7\ \mathrm{V} + 20{,}000\,(S_\epsilon - 0.14\ \mathrm{mV}) = 20{,}000\,S_\epsilon + 4.2\ \mathrm{V}.
$$

Substituting into $S_i = S_\epsilon + fS_o$ ($f = 0.1$) gives

$$
S_i = S_\epsilon + 0.1\,(20{,}000\,S_\epsilon + 4.2\ \mathrm{V}) = 2001\,S_\epsilon + 0.42\ \mathrm{V}.
$$

By odd symmetry across both half cycles (with $S_\epsilon$ taking the same sign as $S_i$),

$$
|S_\epsilon| = \frac{|S_i| - 0.42\ \mathrm{V}}{2001}, \qquad S_o = \frac{S_i - S_\epsilon}{f}.
$$

Thus $S_o$ tracks $10S_i$ within 0.05%, and $|S_\epsilon|$ grows from 0 to 0.14 mV (kink at 20.5°) and on to 0.54 mV at the clipping point.

### Step 3 — Clipped intervals ($|S_i| > 1.50054$ V)

With the amplifier saturated, $a_3 = 0$: the output is fixed at $S_o = \pm 15$ V regardless of $S_\epsilon$, so the loop is effectively broken and

$$
S_\epsilon = S_i - fS_o = S_i \mp (0.1)(15\ \mathrm{V}) = S_i \mp 1.5\ \mathrm{V}
$$

($S_i - 1.5$ V in the positive half cycle and $S_i + 1.5$ V in the negative half cycle). At the input peaks ($S_i = \pm 2$ V) this gives $S_\epsilon = \pm(2 - 1.5) = \pm 0.5$ V, roughly a thousand times the largest unsaturated error. The error is continuous at each clipping point, where $|S_i| - 1.5\ \mathrm{V} = 0.54$ mV.

### Step 4 — Waveforms

| $\omega t$ | 20.5° | 48.6° | 90° | 131.4° |
|---|---|---|---|---|
| $S_i$ (V) | 0.700 | 1.5005 | 2.0 | 1.5005 |
| $S_o$ (V) | 7.0 | 15 | 15 | 15 |
| $S_\epsilon$ | 0.14 mV | 0.54 mV | 0.5 V | 0.54 mV |

The output follows $10S_i$ and is clipped flat at ±15 V for 82.8° of every half cycle:

![Output voltage over one period: a sinusoid of 20 V amplitude clipped flat at ±15 V between 48.6° and 131.4°](/q/G248/solution-output.svg)

The error is nearly zero (below 0.54 mV) while the loop is active, and consists of positive and negative cap-shaped pulses of ±0.5 V peak, the tops of the input sinusoid beyond ±1.5 V, during clipping:

![Error voltage over one period: near zero except for ±0.5-V cap pulses centred on the input peaks](/q/G248/solution-error.svg)

A large error signal is thus the signature of an amplifier driven out of its linear range: feedback cannot correct an output that the basic amplifier can no longer change.
