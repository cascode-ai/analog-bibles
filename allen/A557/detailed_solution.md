# Detailed solution - A557

Reduce the inner loop of [Fig. 1] to a resonator, close the outer loop to get the signal and noise transfer functions, evaluate the NTF on the unit circle, and integrate $|N(f)|^2$ over the narrow band around $f_o=f_s/4$. Then apply the 12-bit criterion.

### Step 1 — Inner loop: a resonator

Let $U=X+z^{-1}Y$ be the output of the first summer (note the $+$ sign on the outer $z^{-1}$ feedback input in [Fig. 1]) and $V$ the output of the forward $z^{-1}$ block. The inner loop subtracts $z^{-1}V$ before that block:

$$
V=z^{-1}\left(U-z^{-1}V\right)
\;\Rightarrow\;
V=\frac{z^{-1}}{1+z^{-2}}\,U .
$$

Its poles at $z=\pm j$ make it a resonator at $f_s/4$, the band-pass counterpart of an integrator.

### Step 2 — Outer loop: STF and NTF

With $Y=V+Q$:

$$
Y=\frac{z^{-1}\left(X+z^{-1}Y\right)}{1+z^{-2}}+Q
\;\Rightarrow\;
Y\,\frac{1+z^{-2}-z^{-2}}{1+z^{-2}}=\frac{z^{-1}X}{1+z^{-2}}+Q ,
$$

$$
Y(z)=z^{-1}X(z)+(1+z^{-2})Q(z),\qquad \mathrm{STF}(z)=z^{-1},\quad \mathrm{NTF}(z)=1+z^{-2}.
$$

The signal passes with one sample of delay, and the noise has zeros at $z=\pm j$, i.e. at $f_s/4=f_o$.

### Step 3 — Noise spectral density

Evaluating $\mathrm{NTF}(z)$ on the unit circle $z=e^{j\theta}$ with $\theta=2\pi f/f_s$ gives $1+e^{-j2\theta}=2e^{-j\theta}\cos\theta$, so $|1+e^{-j2\theta}|=2|\cos\theta|$. Multiplying by the white quantization noise spectral density magnitude $\Delta/\sqrt{6f_s}$ yields $N(f)=(1+e^{-j4\pi f/f_s})\Delta/\sqrt{6f_s}$, with magnitude

$$
|N(f)|=\frac{\Delta}{\sqrt{6f_s}}\left|1+e^{-j4\pi f/f_s}\right|
=\frac{2\Delta}{\sqrt{6f_s}}\left|\cos\frac{2\pi f}{f_s}\right|.
$$

Near $f_o=f_s/4$, substituting $f=f_o+u$ gives $2\pi f/f_s=\pi/2+2\pi u/f_s$, which turns $\cos(2\pi f/f_s)$ into $-\sin(2\pi u/f_s)$. Because $f_B\ll f_o$, across the band $|u|\le f_B/2$ we have $2\pi|u|/f_s\ll 1$, so

$$
|N(f)|\approx\frac{2\Delta}{\sqrt{6f_s}}\,\frac{2\pi|f-f_o|}{f_s}.
$$

### Step 4 — In-band noise power and rms noise

With $u=f-f_o$ running from $-f_B/2$ to $f_B/2$, integrating $|N(f)|^2$ gives the mean-square in-band noise power $n_o^2$:

$$
n_o^2=\int_{f_1}^{f_2}|N(f)|^2\,df
\approx\frac{4\Delta^2}{6f_s}\int_{-f_B/2}^{f_B/2}\left(\frac{2\pi u}{f_s}\right)^2du
=\frac{4\Delta^2}{6f_s}\,\frac{4\pi^2}{f_s^2}\,\frac{f_B^3}{12}
=\frac{2\pi^2\Delta^2}{9}\left(\frac{f_B}{f_s}\right)^3 .
$$

Substituting $f_B/f_s=1/(2M)$ yields the mean-square noise power $n_o^2$ and the corresponding rms in-band noise $n_o$ (Allen's textbook notation writes $n_o$ for the rms value even though the problem wording loosely calls $n_o$ "noise power"):

$$
n_o^2\approx\frac{\pi^2\Delta^2}{36M^3},\qquad n_o\approx\frac{\pi\Delta}{6M^{3/2}} .
$$

This matches a first-order low-pass $\Delta\Sigma$ modulator at the same oversampling ratio $M=f_s/(2f_B)$: the band-pass $\mathrm{NTF}$ slope near $f_o$ is twice as steep ($4\pi/f_s$ vs. $2\pi/f_s$, giving a factor of $4$ in $|N|^2$), while integrating symmetrically over $[-f_B/2,f_B/2]$ instead of $[0,f_B]$ contributes a factor of $1/4$.

### Step 5 — Bandwidth for 12 bits at 100 MHz

The requirement $n_o\le\Delta/(2^{12}\sqrt{12})$ gives

$$
M^{3/2}\ge\frac{\pi}{6}\,2^{12}\sqrt{12}=\frac{\pi}{\sqrt{3}}\,2^{12}\approx 7.429\times10^3
\;\Rightarrow\;
M\ge 380.74\approx 381 ,
$$

and using the unrounded $M_{\min}\approx 380.74$,

$$
f_B=\frac{f_s}{2M}\le\frac{100\ \mathrm{MHz}}{2(380.74)}\approx 131.3\ \mathrm{kHz}\approx 131\ \mathrm{kHz}.
$$

Integrating the exact $\cos^2$ spectral density gives $n_{o,\mathrm{exact}}^2=\dfrac{\Delta^2}{6M}\left[1-\dfrac{M}{\pi}\sin\dfrac{\pi}{M}\right]$, which yields the same $131.3\ \mathrm{kHz}$ (within about $1.1\ \mathrm{ppm}$, because $\pi/M\approx 8.25\times10^{-3}\ll 1$), centred on $f_o=25\ \mathrm{MHz}$.
