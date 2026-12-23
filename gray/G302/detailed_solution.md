# Detailed solution - G302

The closed-loop poles are the roots of $1+T(s)=0$, where $T(s)=f\,a(s)$ is the loop gain. As $f$ grows from $0$ to $1$, the closed-loop poles start at the open-loop poles and move along the root locus. We write the normalized characteristic equation, construct the locus from the standard rules (real-axis segments, break-away point, asymptotes), calibrate it with several computed roots, and find the $j\omega$-axis crossing to determine the onset of instability.

### Step 1 — Characteristic equation

Express the complex frequency variable $s$ in units of $2\pi\times 1\ \mathrm{MHz}$ (so coordinates denote $s/(2\pi)$ in MHz, with $s = \sigma + j\omega$ where $\sigma$ and $\omega$ are in MHz). The three negative real open-loop poles then lie at $-1$, $-3$, and $-4$, and
$$
a(s)=\frac{200}{(1+s)(1+s/3)(1+s/4)}=\frac{2400}{(s+1)(s+3)(s+4)} .
$$
With the low-frequency loop gain $T_0=a_0 f=200f$, the characteristic equation $1+T(s)=0$ becomes
$$
(s+1)(s+3)(s+4)+12T_0=s^3+8s^2+19s+12(1+T_0)=0 .
$$
As $f$ varies from $0$ to $1$, $T_0$ varies from $0$ to $200$.

### Step 2 — Locus construction

- **Real-axis segments:** a point on the real axis belongs to the negative-feedback ($180^\circ$) locus if an odd number of open-loop poles and zeros lies to its right; here that gives the intervals $(-3,-1)$ and $(-\infty,-4)$.
- **Break-away point:** the branches from $-1$ and $-3$ move toward each other and leave the real axis where $T_0(\sigma) = -(\sigma+1)(\sigma+3)(\sigma+4)/12$ is stationary, i.e., $\dfrac{d}{d\sigma}[(\sigma+1)(\sigma+3)(\sigma+4)]=0$, equivalently
$$
\frac{1}{\sigma+1}+\frac{1}{\sigma+3}+\frac{1}{\sigma+4}=0\ \Longrightarrow\ 3\sigma^2+16\sigma+19=0\ \Longrightarrow\ \sigma=\frac{-8\pm\sqrt{7}}{3}\approx -1.78\ \text{or}\ -3.55 .
$$
The root $-3.55$ lies between $-3$ and $-4$, outside the real-axis locus segments, and is discarded. The break-away point is therefore $\sigma_b = (-8+\sqrt{7})/3 \approx -1.78\ \mathrm{MHz}$, where
$$
T_0 = -\frac{(\sigma_b+1)(\sigma_b+3)(\sigma_b+4)}{12} \approx 0.176,\qquad f = \frac{T_0}{200} \approx 8.80\times 10^{-4} .
$$
Because two branches meet at $\sigma_b$, they break away perpendicularly ($\pm 90^\circ$) into the complex plane.
- **Asymptotes:** with $n=3$ poles and $m=0$ zeros, the $n-m=3$ asymptotes lie at angles $\dfrac{(2k+1)\cdot 180^\circ}{3} = \pm 60^\circ$ and $180^\circ$, radiating from the real-axis centroid
$$
\sigma_a = \frac{-1-3-4}{3} = -\frac{8}{3} \approx -2.67\ \mathrm{MHz} .
$$
- **Third branch:** starts at $-4\ \mathrm{MHz}$ and moves left along the real axis toward $-\infty$ as $T_0\to\infty$; over the requested range $f\in[0,1]$ ($T_0\in[0,200]$) it moves from $-4\ \mathrm{MHz}$ to $-16.1\ \mathrm{MHz}$.

Calibration points obtained by solving the cubic $s^3+8s^2+19s+12(1+T_0)=0$ (coordinates in MHz):

| $f$ | $T_0$ | Real root | Complex pair |
|---|---|---|---|
| $0.01$ | $2$ | $-5.79$ | $-1.10\pm j2.24$ |
| $0.03$ | $6$ | $-7.00$ | $-0.50\pm j3.43$ |
| $0.0583$ ($7/120$) | $11.67$ ($35/3$) | $-8.00$ | $\pm j4.36$ |
| $1$ | $200$ | $-16.1$ | $+4.06\pm j11.5$ |

![Full s-plane root locus in units of s/2π (MHz) for f from 0 to 1: open-loop poles at −1, −3, −4 MHz; break-away at −1.78 MHz; ±60° and 180° asymptotes from −2.67 MHz; jω-axis crossings at ±j4.36 MHz for f = 0.0583; f = 1 endpoints at −16.1 MHz and +4.06 ± j11.5 MHz](/q/G302/solution-root-locus.svg)

The locus is symmetric about the real axis; coordinates are $s/(2\pi)$ in MHz, with solid blue branches spanning the requested interval $f\in[0,1]$.

### Step 3 — Onset of instability

The complex-conjugate pair crosses into the right half-plane when the cubic has purely imaginary roots $s=\pm j\omega$ ($\omega>0$). Substituting $s=j\omega$ into $s^3+8s^2+19s+12(1+T_0)=0$ and separating real and imaginary parts gives
$$
12(1+T_0)-8\omega^2=0,\qquad 19\omega-\omega^3=0 .
$$
The imaginary-part equation yields $\omega^2=19$, i.e., $\omega=\sqrt{19}\approx 4.36\ \mathrm{MHz}$ (crossing at $\pm j4.36\ \mathrm{MHz}$ in $s/(2\pi)$). Substituting $\omega^2=19$ into the real-part equation yields
$$
12(1+T_0)=8\times 19=152\ \Longrightarrow\ T_0=\frac{35}{3}\approx 11.67,\qquad f=\frac{T_0}{a_0}=\frac{7}{120}\approx 0.0583\ (\approx 0.058) .
$$
At this threshold the third root is $-8.00\ \mathrm{MHz}$, since the sum of all three roots equals the negative of the $s^2$ coefficient ($-8$). For $f>0.0583$ the complex poles lie in the right half-plane (reaching $+4.06\pm j11.5\ \mathrm{MHz}$ at $f=1$), so the amplifier is unstable.

As a quick graphical estimate, assuming the locus follows the $60^\circ$ asymptote from $\sigma_a = -8/3\ \mathrm{MHz}$ gives a $j\omega$-axis crossing at $j\,(8/3)\tan 60^\circ = j\,(8/\sqrt{3})\approx j4.62\ \mathrm{MHz}$. Applying the magnitude condition $|T(j4.62)| = 1$ yields
$$
T_0 \approx \frac{|(j4.62+1)(j4.62+3)(j4.62+4)|}{12} = \frac{\sqrt{1+4.62^2}\sqrt{9+4.62^2}\sqrt{16+4.62^2}}{12} \approx 13.3,\qquad f = \frac{T_0}{200} \approx 0.066 ,
$$
which is close to the exact instability onset $f = 7/120 \approx 0.0583$ ($\approx 0.058$).
