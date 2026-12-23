# Detailed solution - G291

The phase margin is $\mathrm{PM} = 180^\circ + \angle T(jf_c)$, evaluated at the unity-loop-gain (crossover) frequency $f_c$ where $|T(jf_c)| = 1$. First obtain the low-frequency loop gain from the required closed-loop gain, then locate $f_c$ from the three-pole magnitude response, and finally sum the three pole phase contributions at $f_c$.

### Step 1 — Low-frequency loop gain

For negative feedback with low-frequency forward gain $a_0$ and frequency-independent feedback factor $f$, the low-frequency closed-loop gain is $A_0 = a_0/(1 + T_0)$, where $T_0 = a_0 f$ is the low-frequency loop gain. With $a_0 = 40{,}000$ and $A_0 = 400$:
$$
T_0 = \frac{a_0}{A_0} - 1 = \frac{40{,}000}{400} - 1 = 99,
\qquad
f = \frac{T_0}{a_0} = \frac{99}{40{,}000} = 0.002475 \approx 0.0025 .
$$
(Using the high-loop-gain approximation $f \approx 1/A_0 = 0.0025$ gives $T_0 = 100$, only $1\%$ higher.) Since $f$ is real and frequency independent, $T(jf_\mathrm{s}) = f\,a(jf_\mathrm{s})$ shares the same three negative real poles ($f_{p1} = 2\ \mathrm{kHz}$, $f_{p2} = 200\ \mathrm{kHz}$, $f_{p3} = 4\ \mathrm{MHz}$) as $a$:
$$
T(jf_\mathrm{s}) = \frac{99}{\left(1 + j\dfrac{f_\mathrm{s}}{2\ \mathrm{kHz}}\right)\left(1 + j\dfrac{f_\mathrm{s}}{200\ \mathrm{kHz}}\right)\left(1 + j\dfrac{f_\mathrm{s}}{4\ \mathrm{MHz}}\right)},
$$
where $f_\mathrm{s}$ denotes signal frequency (distinct from the feedback factor $f$).

### Step 2 — Unity-loop-gain frequency

The crossover frequency $f_c$ satisfies $|T(jf_c)| = 1$:
$$
\sqrt{1 + \left(\frac{f_c}{2\ \mathrm{kHz}}\right)^2}\sqrt{1 + \left(\frac{f_c}{200\ \mathrm{kHz}}\right)^2}\sqrt{1 + \left(\frac{f_c}{4\ \mathrm{MHz}}\right)^2} = 99 .
$$
The first pole is far below crossover, so its $-20\ \mathrm{dB/dec}$ asymptote alone would place $|T| = 1$ at $T_0 f_{p1} = 99 \times 2\ \mathrm{kHz} = 198\ \mathrm{kHz} \approx 200\ \mathrm{kHz}$. Because that lands right at the second pole $f_{p2} = 200\ \mathrm{kHz}$, the second pole also attenuates the gain (by $3\ \mathrm{dB}$ at $200\ \mathrm{kHz}$) and lowers the actual crossover frequency.

Since $f_c \gg f_{p1} = 2\ \mathrm{kHz}$ and $f_c \ll f_{p3} = 4\ \mathrm{MHz}$, we can solve analytically using the dominant two-pole magnitude approximation $(f_c/f_{p1})\sqrt{1 + (f_c/f_{p2})^2} \approx T_0$. Squaring both sides and letting $u = (f_c/f_{p2})^2$ yields the quadratic
$$
u^2 + u - \left(\frac{T_0 f_{p1}}{f_{p2}}\right)^2 = 0,
\qquad
\left(\frac{T_0 f_{p1}}{f_{p2}}\right)^2 = \left(\frac{99 \times 2}{200}\right)^2 = 0.9801 .
$$
Its positive root is $u = \bigl(-1 + \sqrt{1 + 4(0.9801)}\bigr)/2 = \bigl(-1 + \sqrt{4.9204}\bigr)/2 \approx 0.6091$, giving $f_c \approx f_{p2}\sqrt{u} \approx 156.1\ \mathrm{kHz}$. Including the small residual contributions from $f_{p1}$ and $f_{p3}$ in the exact three-pole equation gives $f_c = 155.99\ \mathrm{kHz} \approx 156.0\ \mathrm{kHz}$. Checking the three pole magnitude factors at $f_c = 156.0\ \mathrm{kHz}$:
$$
\sqrt{1 + \left(\frac{156.0}{2}\right)^2} = 78.01,\qquad
\sqrt{1 + \left(\frac{156.0}{200}\right)^2} = 1.268,\qquad
\sqrt{1 + \left(\frac{156.0}{4000}\right)^2} = 1.0008,
$$
and $99/(78.01 \times 1.268 \times 1.0008) = 1.000$, confirming $|T(jf_c)| = 1$.

### Step 3 — Phase margin and sanity checks

Each left-half-plane pole contributes $-\tan^{-1}(f_c/f_p)$ to the phase of $T$:
$$
\angle T(jf_c) = -\tan^{-1}(78.00) - \tan^{-1}(0.7800) - \tan^{-1}(0.03900) = -89.27^\circ - 37.95^\circ - 2.23^\circ = -129.45^\circ \approx -129.5^\circ .
$$
Therefore,
$$
\mathrm{PM} = 180^\circ + \angle T(jf_c) = 180^\circ - 129.45^\circ = 50.55^\circ \approx 50.5^\circ \quad (\text{about } 51^\circ).
$$
As a stability check, the $-180^\circ$ phase-crossover frequency lies well above $f_c$, at $f_{180} = \sqrt{f_{p1}f_{p2} + f_{p2}f_{p3} + f_{p3}f_{p1}} \approx 899\ \mathrm{kHz}$, where $|T(jf_{180})| \approx 0.0467$ (gain margin $\approx 26.6\ \mathrm{dB}$), so the closed-loop amplifier is comfortably stable.

Comparing common approximations:
- Taking $T_0 \approx a_0/A_0 = 100$ shifts the crossover slightly to $f_c \approx 157.1\ \mathrm{kHz}$ and gives $\mathrm{PM} \approx 50.3^\circ$.
- A cruder estimate using the $-20\ \mathrm{dB/dec}$ asymptote alone ($f_c \approx 198\ \mathrm{kHz}$, or $200\ \mathrm{kHz}$ with $T_0 \approx 100$) overestimates $f_c$ and gives $\mathrm{PM} \approx 43^\circ$ with exact arctangent phase (or $\approx 45^\circ$ with straight-line Bode phase); including the second pole's attenuation yields the more accurate value of about $50.5^\circ$.
