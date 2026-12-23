# Detailed solution - G296

The $300$-kHz pole is moved down to a dominant position $p_1'$, leaving the $2$-MHz and $25$-MHz poles as the only non-dominant poles. The $20$-dB closed-loop gain fixes the low-frequency loop gain $T_0$; then $|p_1'|$ is chosen so that the loop gain crosses unity where the remaining poles leave a $45^\circ$ phase margin. Finally, the closed-loop bandwidth follows from the compensated loop gain.

### Step 1 — Low-frequency loop gain

A $20$-dB closed-loop voltage/current gain is $A_0 = 10^{20/20} = 10$. From the negative-feedback relation $A_0 = a_0/(1+T_0)$ with $a_0 = 5000$:
$$
T_0 = \frac{a_0}{A_0} - 1 = \frac{5000}{10} - 1 = 499,\qquad f = \frac{T_0}{a_0} = \frac{499}{5000} = 0.0998 .
$$
(Approximating $f \approx 1/A_0 = 0.1$ gives $T_0 = 500$ and shifts $|p_1'|$ by only $0.2\%$.) Letting $f_{\mathrm{s}}$ denote the signal frequency (to distinguish it from the feedback factor $f$) and expressing pole magnitudes in Hz (so $j\omega/(2\pi|p_i|) = jf_{\mathrm{s}}/|p_i|$), the compensated loop gain is
$$
T(jf_{\mathrm{s}}) = \frac{499}{\left(1+j\dfrac{f_{\mathrm{s}}}{|p_1'|}\right)\left(1+j\dfrac{f_{\mathrm{s}}}{2\ \mathrm{MHz}}\right)\left(1+j\dfrac{f_{\mathrm{s}}}{25\ \mathrm{MHz}}\right)} .
$$

### Step 2 — Exact $45^\circ$ design

At the unity-loop-gain crossover $f_0 \gg |p_1'|$, the dominant pole contributes nearly $-90^\circ$. Under the $-90^\circ$ dominant-pole approximation, a $45^\circ$ phase margin requires the two non-dominant poles to contribute $45^\circ$:
$$
\tan^{-1}\frac{f_0}{2\ \mathrm{MHz}} + \tan^{-1}\frac{f_0}{25\ \mathrm{MHz}} = 45^\circ .
$$
Using $\tan(\alpha+\beta)=1$ yields $f_0^2 + (2+25)f_0 - 2\times 25 = 0$ (with $f_0$ in MHz), whose positive root is
$$
f_0 = \frac{-27 + \sqrt{27^2 + 200}}{2}\ \mathrm{MHz} = \frac{-27 + \sqrt{929}}{2}\ \mathrm{MHz} \approx 1.740\ \mathrm{MHz}\ (1.74\ \mathrm{MHz}).
$$
At $f_0 = 1.740$ MHz, the dominant-pole magnitude factor is $\sqrt{1+(f_0/|p_1'|)^2} \approx f_0/|p_1'|$, while the other two pole factors are $\sqrt{1+(1.740/2)^2} = \sqrt{1+0.870^2} \approx 1.325$ and $\sqrt{1+(1.740/25)^2} = \sqrt{1+0.0696^2} \approx 1.0024$. Setting $|T(jf_0)| = 1$ (using unrounded intermediate values):
$$
|p_1'| \approx \frac{1.740\ \mathrm{MHz} \times 1.325 \times 1.0024}{499} \approx 4.63\ \mathrm{kHz}.
$$
Because the dominant pole actually contributes $-\tan^{-1}(1.740\ \mathrm{MHz}/4.63\ \mathrm{kHz}) = -89.85^\circ$ rather than $-90^\circ$, $|p_1'| = 4.63$ kHz gives $\mathrm{PM} \approx 45.15^\circ$.

Solving the exact three-pole magnitude and phase conditions $|T(jf_0)| = 1$ and $\angle T(jf_0) = -135^\circ$ simultaneously without the $-90^\circ$ approximation allows the non-dominant poles to take the extra $0.15^\circ$ ($45.15^\circ$ combined), giving
$$
|p_1'| \approx 4.66\ \mathrm{kHz}\ (4.664\ \mathrm{kHz}),\qquad f_0 \approx 1.75\ \mathrm{MHz}\ (1.748\ \mathrm{MHz}),
$$
with $\angle T(jf_0) = -89.85^\circ - 41.15^\circ - 4.00^\circ = -135.00^\circ$ ($\mathrm{PM} = 45.00^\circ$). (With $T_0 = 500$, the exact simultaneous solution is $|p_1'| \approx 4.65$ kHz at $f_0 \approx 1.75$ MHz.)

### Step 3 — Quick asymptotic estimate and check

The standard textbook Bode-plot rule lets $|T|$ fall at $-20$ dB/dec from $T_0 = 499$ to unity at the second pole, $2$ MHz:
$$
|p_1'| = \frac{2\ \mathrm{MHz}}{499} \approx 4.01\ \mathrm{kHz}\ (\approx 4.0\ \mathrm{kHz}).
$$
(With $T_0 = 500$, this is $2\ \mathrm{MHz}/500 = 4.00$ kHz.) Because the $2$-MHz pole already attenuates $|T|$ below its asymptote near $2$ MHz, the exact unity-loop-gain crossover drops to $f_0 \approx 1.57$ MHz, where
$$
\angle T(jf_0) = -89.85^\circ - 38.13^\circ - 3.59^\circ = -131.58^\circ \approx -131.6^\circ,
$$
i.e. $\mathrm{PM} \approx 48.4^\circ$, slightly more conservative than the $45^\circ$ requirement. Either $|p_1'| \approx 4.0$ kHz (asymptotic rule) or $4.66$ kHz (exact $45^\circ$, or $4.63$ kHz under the $-90^\circ$ approximation) satisfies the specification. Compared with unity-gain compensation ($f = 1$, $T_0 = 5000$, which requires $|p_1'| \approx 400$–$463$ Hz), $|p_1'|$ here is about ten times larger because $T_0$ is ten times smaller.

### Step 4 — Bandwidth with feedback

The closed-loop transfer function
$$
A(jf_{\mathrm{s}}) = \frac{a(jf_{\mathrm{s}})}{1 + f a(jf_{\mathrm{s}})} = \frac{1}{f}\cdot\frac{T(jf_{\mathrm{s}})}{1 + T(jf_{\mathrm{s}})}
$$
stays near $A_0 = 10$ (since $1/f \approx 10.02$ and $T_0/(1+T_0) = 499/500$) while $|T| \gg 1$, and begins rolling off as $|T|$ approaches unity. Common bandwidth measures for the two designs are:

| Measure | $4.01$-kHz design ($2$ MHz/$499$) | $4.66$-kHz design (exact $45^\circ$) |
|---|---|---|
| Unity-loop-gain frequency $f_0$ | $1.57$ MHz | $1.75$ MHz |
| Single-pole closed-loop estimate $(1+T_0)\lvert p_1'\rvert$ | $2.00$ MHz | $2.33$ MHz |
| Exact closed-loop $-3$ dB bandwidth (with peaking) | $2.62$ MHz ($1.8$ dB peak) | $2.91$ MHz ($2.3$ dB peak) |

Because a $45^\circ$ ($48.4^\circ$) phase margin produces an underdamped dominant complex closed-loop pole pair ($\zeta \approx 0.42$ for $4.66$ kHz, $\zeta \approx 0.46$ for $4.01$ kHz), the closed-loop response exhibits $\approx 2.3$ dB ($1.8$ dB) of peaking, which pushes the exact $-3$ dB frequency above both $f_0$ and the single-pole estimate $(1+T_0)|p_1'|$. Nominally, the closed-loop bandwidth is therefore about $2$ MHz—the same nominal order as unity-gain compensation, because in both cases the loop-gain crossover is set near the fixed $2$-MHz non-dominant pole. Result: $|p_1'| \approx 4.66$ kHz ($\approx 4.7$ kHz; $4.0$ kHz by the quick asymptotic rule), bandwidth $\approx 2$ MHz nominal ($1.57$–$1.75$ MHz crossover, $2.6$–$2.9$ MHz exact $-3$ dB).
