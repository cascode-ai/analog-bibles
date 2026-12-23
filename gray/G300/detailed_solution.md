# Detailed solution - G300

Miller compensation across the second stage creates a new dominant pole $|p_1|\approx 1/(g_m R_1 R_2 C)$ and pushes the original second pole ($500\ \mathrm{kHz}$) to such a high frequency that it can be ignored ("pole splitting"); the $10\ \mathrm{MHz}$ pole is unchanged. With unity-gain feedback ($f=1$), the loop gain equals the open-loop gain, $T(j\omega)=a(j\omega)$, so the compensated loop gain has only two relevant poles. The $10\ \mathrm{MHz}$ pole sets the unity-gain frequency allowed by the $60^\circ$ phase margin, and the dominant pole, hence $C$, is chosen to place the crossover there.

### Step 1 — Compensated open-loop gain

The low-frequency open-loop gain is
$$
a_0=10^{108/20}=2.512\times10^5 .
$$
With Miller capacitance $C$ connected across a second stage of small-signal transconductance $g_m = 6.39\ \mathrm{mA/V}$, input resistance $R_1 = 1.95\ \mathrm{M\Omega}$, and output resistance $R_2 = 86.3\ \mathrm{k\Omega}$ to ground, the second-stage voltage gain magnitude is $g_m R_2 = 551.5 \gg 1$, and the pole-splitting dominant pole is
$$
|p_1|\approx\frac{1}{R_1 C_1 + R_2 C_2 + (R_1 + R_2 + g_m R_1 R_2)C}\approx\frac{1}{g_m R_1 R_2 C},
$$
where
$$
g_m R_1 R_2=(6.39\ \mathrm{mA/V})(1.95\ \mathrm{M\Omega})(86.3\ \mathrm{k\Omega})=1.075\times10^9\ \Omega .
$$
(Omitting $R_1+R_2$ changes the coefficient of $C$ by only $0.19\%$, and the uncompensated time constants $R_1 C_1 + R_2 C_2 = \frac{1}{2\pi(30\ \mathrm{kHz})} + \frac{1}{2\pi(500\ \mathrm{kHz})} = 5.62\ \mu\mathrm{s}$ are less than $0.1\%$ of $g_m R_1 R_2 C \approx 6\text{--}7\ \mathrm{ms}$, so $|p_1|\approx 1/(g_m R_1 R_2 C)$ is accurate to better than $0.3\%$.)

The original $30\ \mathrm{kHz}$ pole is replaced by this Miller pole, the $500\ \mathrm{kHz}$ pole is split to a negligibly high frequency, and the $10\ \mathrm{MHz}$ pole $p_3$ remains:
$$
a(j\omega)\approx\frac{a_0}{(1+j\omega/|p_1|)(1+j\omega/|p_3|)} .
$$

### Step 2 — Unity-gain frequency for a $60^\circ$ phase margin

In unity-gain feedback, $T(j\omega)=a(j\omega)$. At crossover $\omega_u\gg|p_1|$, the dominant pole contributes $-90^\circ$ (to within $0.001^\circ$). A $60^\circ$ phase margin ($\angle a(j\omega_u)=-120^\circ$) allows the $10\ \mathrm{MHz}$ pole at most $30^\circ$ of phase lag:
$$
\tan^{-1}\frac{f_u}{10\ \mathrm{MHz}}=30^\circ\ \Rightarrow\ f_u=10\ \mathrm{MHz}\times\tan30^\circ=\frac{10}{\sqrt{3}}\ \mathrm{MHz}=5.774\ \mathrm{MHz}\approx 5.77\ \mathrm{MHz},
$$
so $\omega_u=2\pi f_u=3.628\times10^7\ \mathrm{rad/s}$.

### Step 3 — Asymptotic compensation capacitance

Below the $10\ \mathrm{MHz}$ pole, the Bode magnitude asymptote falls at $-20\ \mathrm{dB/dec}$, i.e., $|a(j\omega)|_{\mathrm{asym}}=a_0|p_1|/\omega$. Setting this asymptote to unity ($0\ \mathrm{dB}$) at $\omega_u$ gives $a_0|p_1|=\omega_u$:
$$
C=\frac{a_0}{g_m R_1 R_2\,\omega_u}=\frac{2.512\times10^5}{(1.075\times10^9\ \Omega)(3.628\times10^7\ \mathrm{rad/s})}=6.44\ \mathrm{pF}\approx 6.4\ \mathrm{pF},
$$
computed with unrounded intermediate values ($6.439\ \mathrm{pF}$). This places the dominant pole at $|p_1|/2\pi = 23.0\ \mathrm{Hz}$, and on the straight-line asymptote the open-loop gain reaches $0\ \mathrm{dB}$ at $5.77\ \mathrm{MHz}$ (about **$5.8\ \mathrm{MHz}$**).

### Step 4 — Exact two-pole check and model limits

At $f_u = 5.774\ \mathrm{MHz}$, the $10\ \mathrm{MHz}$ pole reduces the actual gain magnitude below the asymptote by
$$
\sqrt{1+\left(\frac{f_u}{10\ \mathrm{MHz}}\right)^2}=\sqrt{1+\tan^2 30^\circ}=\frac{2}{\sqrt{3}}\approx 1.155\quad (1.25\ \mathrm{dB}).
$$
Consequently, with the asymptotic value $C=6.44\ \mathrm{pF}$ ($6.439\ \mathrm{pF}$), solving $|a(j\omega)|=1$ yields a slightly lower true $0\ \mathrm{dB}$ frequency of $5.14\ \mathrm{MHz}$ ($5.16\ \mathrm{MHz}$ if rounded $C=6.4\ \mathrm{pF}$ is used) and a slightly larger phase margin of $\mathrm{PM} = 62.8^\circ \approx 63^\circ$.

Requiring $|a(j\omega_u)|=1$ and $\mathrm{PM}=60^\circ$ simultaneously in the two-pole model scales $C$ down by $2/\sqrt{3}$:
$$
C=\frac{6.439\ \mathrm{pF}}{1.1547}=5.58\ \mathrm{pF}\approx 5.6\ \mathrm{pF},
$$
which puts $|p_1|/2\pi = 26.5\ \mathrm{Hz}$, the exact $0\ \mathrm{dB}$ frequency at $5.77\ \mathrm{MHz}$, and $\mathrm{PM}=60.0^\circ$.

As a model-limit check, direct feedforward through $C$ across the second stage introduces a right-half-plane (RHP) zero at $f_z = g_m/(2\pi C)$, which lies at $182\ \mathrm{MHz}$ (for $C=5.58\ \mathrm{pF}$) or $158\ \mathrm{MHz}$ (for $C=6.44\ \mathrm{pF}$). Because $g_m = 6.39\ \mathrm{mA/V}$ is large (typical of a bipolar gain stage), $f_z \gg f_u$ and contributes only $\approx 1.8^\circ\text{--}2.1^\circ$ of extra phase lag near $5.77\ \mathrm{MHz}$; retaining this RHP zero explicitly while keeping the split-off pole negligible shifts the exact $60^\circ$ solution slightly to $C \approx 6.13\ \mathrm{pF}$ with $f_{0\,\mathrm{dB}} \approx 5.35\ \mathrm{MHz}$.

Summary: neglecting the high-frequency RHP zero, $C\approx 6.4\ \mathrm{pF}$ ($6.44\ \mathrm{pF}$) with asymptotic $0\ \mathrm{dB}$ near $5.8\ \mathrm{MHz}$ (actual $5.14\ \mathrm{MHz}$) by the Bode asymptotic design, or $C\approx 5.6\ \mathrm{pF}$ ($5.58\ \mathrm{pF}$) with exact $0\ \mathrm{dB}$ at $5.77\ \mathrm{MHz}$ and $\mathrm{PM}=60^\circ$ by the exact two-pole calculation.
