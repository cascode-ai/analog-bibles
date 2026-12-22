# Detailed solution - G289

With a frequency-independent feedback factor $f$, the loop gain is $T(j\omega)=f\,a(j\omega)$: it has the same phase as $a(j\omega)$ and a magnitude scaled uniformly by $f$. Therefore, the open-loop Bode plots determine both answers. Since all three open-loop poles lie in the left half-plane and the phase decreases monotonically from $0^\circ$ to $-270^\circ$, instability begins when $|af|=1$ at the frequency where $\angle a=-180^\circ$, and a $60^\circ$ phase margin requires $|af|=1$ where $\angle a=-180^\circ+60^\circ=-120^\circ$.

### Step 1 — Open-loop transfer function

With low-frequency gain $a_0=200$ and three negative real poles at $1\ \mathrm{MHz}$, $2\ \mathrm{MHz}$, and $4\ \mathrm{MHz}$, denote the frequency in MHz by $x=\omega/(2\pi\times 1\ \mathrm{MHz})$ (to avoid confusion with the feedback factor $f$). Then
$$
a(jx)=\frac{200}{(1+jx)(1+jx/2)(1+jx/4)},
$$
$$
|a|_{\mathrm{dB}}=20\log_{10}200-10\log_{10}\!\left[(1+x^2)\left(1+\frac{x^2}{4}\right)\left(1+\frac{x^2}{16}\right)\right],\qquad
\angle a=-\left(\tan^{-1}x+\tan^{-1}\frac x2+\tan^{-1}\frac x4\right),
$$
where $20\log_{10}200\approx 46.0\ \mathrm{dB}$.

### Step 2 — Bode plots

The gain asymptotes are flat at $46.0\ \mathrm{dB}$ below $1\ \mathrm{MHz}$, then break to $-20\ \mathrm{dB/dec}$ at $1\ \mathrm{MHz}$, $-40\ \mathrm{dB/dec}$ at $2\ \mathrm{MHz}$ (passing through $40.0\ \mathrm{dB}$), and $-60\ \mathrm{dB/dec}$ at $4\ \mathrm{MHz}$ (passing through $28.0\ \mathrm{dB}$). Each pole contributes $-45^\circ$ at its own corner frequency and approaches $-90^\circ$ at high frequency, so the phase decreases monotonically from $0^\circ$ to $-270^\circ$. Exact values from Step 1:

| Frequency $x$ (MHz) | 0.1 | 1 | 1.63 | 2 | 3.74 | 4 | 10 | 20 |
|---|---|---|---|---|---|---|---|---|
| $\lvert a\rvert$ (dB) | 46.0 | 41.8 | 37.5 | 35.1 | 25.0 | 23.7 | 3.2 | $-14.2$ |
| $\angle a$ | $-10.0^\circ$ | $-85.6^\circ$ | $-120^\circ$ | $-135^\circ$ | $-180^\circ$ | $-184.4^\circ$ | $-231.2^\circ$ | $-250.1^\circ$ |

For example, at $x=2\ \mathrm{MHz}$, $|a|=200/\sqrt{5\cdot2\cdot1.25}=56.6$ ($35.1\ \mathrm{dB}$) and $\angle a=-(63.4^\circ+45^\circ+26.6^\circ)=-135^\circ$ (exact, since $\tan^{-1}2+\tan^{-1}(1/2)=90^\circ$).

![Open-loop gain in dB versus log frequency with asymptotes breaking at 1, 2, and 4 MHz](/q/G289/solution-gain.svg)

![Open-loop phase versus log frequency, crossing −120° at 1.63 MHz and −180° at 3.74 MHz](/q/G289/solution-phase.svg)

### Step 3 — Feedback factor that just causes instability

The phase reaches $-180^\circ$ where the imaginary part of the denominator vanishes and the real part is negative. Expanding the normalized denominator
$$
(1+s_n)\left(1+\frac{s_n}{2}\right)\left(1+\frac{s_n}{4}\right)=\frac{s_n^3+7s_n^2+14s_n+8}{8}
$$
and setting $s_n=jx$, the imaginary part $x(14-x^2)/8$ vanishes for $x>0$ at $x_{180}=\sqrt{14}\approx 3.74\ \mathrm{MHz}$ ($\omega_{180}=2\pi\sqrt{14}\ \mathrm{Mrad/s}$). There the real part is $(8-7\cdot14)/8=-11.25$, so
$$
|a(jx_{180})|=\frac{200}{11.25}=\frac{160}{9}\approx 17.8\quad(25.0\ \mathrm{dB}).
$$
The loop gain reaches unity at $-180^\circ$ when
$$
f=\frac{1}{|a(jx_{180})|}=\frac{11.25}{200}=\frac{9}{160}=0.05625\approx 0.0563 .
$$
Because the phase decreases monotonically from $0^\circ$ to $-270^\circ$, $T(j\omega)$ crosses the negative real axis only once. For $f>0.05625$, $|T(jx_{180})|>1$ and the closed-loop poles cross into the right half-plane (also confirmed by the Routh–Hurwitz condition $7\cdot 14 > 8(1+200f) \iff f < 0.05625$), so the loop becomes unstable.

### Step 4 — Feedback factor for a $60^\circ$ phase margin

A $60^\circ$ phase margin means the loop-gain unity crossover ($|T|=1$) must occur where $\angle a=-180^\circ+60^\circ=-120^\circ$. Solving
$$
\tan^{-1}x+\tan^{-1}\frac x2+\tan^{-1}\frac x4=120^\circ
$$
numerically yields $x_{120}\approx 1.634\ \mathrm{MHz}$ ($1.63\ \mathrm{MHz}$), where
$$
|a(jx_{120})|=\frac{200}{\sqrt{(1+1.634^2)(1+1.634^2/4)(1+1.634^2/16)}}\approx 74.85\quad(37.5\ \mathrm{dB}).
$$
Setting $|af|=1$ at $x_{120}$ gives
$$
f=\frac{1}{|a(jx_{120})|}\approx \frac{1}{74.85}\approx 0.0134 .
$$
As a sanity check, $f_{60^\circ}\approx 0.0134$ is well below $f_{\text{instab}}=0.05625$, leaving a gain margin of $20\log_{10}(0.05625/0.01336)\approx 12.5\ \mathrm{dB}$.

Thus $f=0.05625\approx 0.0563$ just causes instability and $f\approx 0.0134$ gives a $60^\circ$ phase margin.
