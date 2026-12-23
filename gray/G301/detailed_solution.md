# Detailed solution - G301

A shunt capacitor to ground at the second-stage input only lowers the dominant pole; unlike Miller compensation, it creates no feedforward path across the second stage and does not split the $500\ \mathrm{kHz}$ pole away. Both the $500\ \mathrm{kHz}$ and $10\ \mathrm{MHz}$ poles therefore remain in the loop and together set the highest unity-gain frequency compatible with a $60^\circ$ phase margin:
$$
a(j\omega)=\frac{a_0}{(1+j\omega/|p_1|)(1+j\omega/|p_2|)(1+j\omega/|p_3|)},
$$
where $|p_2|/(2\pi)=500\ \mathrm{kHz}$ and $|p_3|/(2\pi)=10\ \mathrm{MHz}$. We first find the crossover frequency $f_u$ allowed by the $60^\circ$ phase margin, then place the dominant pole $|p_1|$ so that the open-loop gain crosses $0\ \mathrm{dB}$ there, and finally compute $C$ from the node resistance $R_1 = 1.95\ \mathrm{M\Omega}$.

### Step 1 — Unity-gain frequency for a $60^\circ$ phase margin

In unity-gain feedback ($f_{\mathrm{fb}}=1$), the loop gain equals the open-loop gain, $T(j\omega)=a(j\omega)$. At crossover $f_u \gg |p_1|/(2\pi)$, the dominant pole contributes $-90^\circ$ (to within $0.0003^\circ$). Achieving $\mathrm{PM} = 60^\circ$ ($\angle a(j2\pi f_u) = -120^\circ$) allows the two non-dominant poles to contribute at most $30^\circ$ together:
$$
\tan^{-1}\!\left(\frac{f_u}{500\ \mathrm{kHz}}\right)+\tan^{-1}\!\left(\frac{f_u}{10\ \mathrm{MHz}}\right)=30^\circ .
$$
Taking the tangent of both sides with $x = f_u / (500\ \mathrm{kHz})$ (so $f_u/(10\ \mathrm{MHz}) = x/20$) gives
$$
\frac{x + x/20}{1 - x^2/20} = \tan 30^\circ = \frac{1}{\sqrt{3}}
\ \Longrightarrow\ 
x^2 + 21\sqrt{3}\,x - 20 = 0,
$$
whose positive root is $x = (\sqrt{1403} - 21\sqrt{3})/2 = 0.5418$, giving
$$
f_u = 270.9\ \mathrm{kHz} \approx 271\ \mathrm{kHz}
$$
(the $500\ \mathrm{kHz}$ pole contributes $28.45^\circ \approx 28.4^\circ$, and the $10\ \mathrm{MHz}$ pole contributes $1.55^\circ \approx 1.6^\circ$).

### Step 2 — Dominant pole (asymptotic design)

The low-frequency open-loop gain is
$$
a_0 = 10^{108/20} = 2.512 \times 10^5 .
$$
Well above $|p_1|/(2\pi)$ and below $500\ \mathrm{kHz}$, the Bode magnitude asymptote rolls off at $-20\ \mathrm{dB/dec}$:
$$
|a(j2\pi f)|_{\mathrm{asym}} = \frac{a_0 |p_1|}{\omega} = \frac{a_0\,(|p_1|/2\pi)}{f}.
$$
Setting this asymptotic magnitude to unity ($0\ \mathrm{dB}$) at $f_u = 270.9\ \mathrm{kHz}$ gives
$$
\frac{|p_1|}{2\pi} = \frac{f_u}{a_0} = \frac{270.9\ \mathrm{kHz}}{2.512 \times 10^5} = 1.078\ \mathrm{Hz} \approx 1.08\ \mathrm{Hz}.
$$

### Step 3 — Shunt capacitance

Because the added capacitance $C$ is connected in parallel to ground at the second-stage input node (small-signal resistance $R_1 = 1.95\ \mathrm{M\Omega}$), the dominant pole is the $RC$ pole of that node, $|p_1| = 1/[R_1(C_1 + C)]$, where $C_1$ is the pre-compensation node capacitance. Before compensation, the $30\ \mathrm{kHz}$ pole corresponds to only
$$
C_1 = \frac{1}{2\pi (30\ \mathrm{kHz})(1.95\ \mathrm{M\Omega})} = 2.72\ \mathrm{pF},
$$
which is negligible beside the added capacitor. Hence
$$
C \approx \frac{1}{2\pi (1.078\ \mathrm{Hz})(1.95\ \mathrm{M\Omega})} = 75.7\ \mathrm{nF} \approx 76\ \mathrm{nF}
$$
(computed with unrounded intermediate values: $75.68\ \mathrm{nF}$), and in this asymptotic design the open-loop gain reaches $0\ \mathrm{dB}$ at $271\ \mathrm{kHz}$ (about **$270\ \mathrm{kHz}$**).

### Step 4 — Exact three-pole check and comparison

At $f_u = 270.9\ \mathrm{kHz}$, the two non-dominant poles reduce the actual gain magnitude $|a|$ below the $-20\ \mathrm{dB/dec}$ asymptote by
$$
\sqrt{\left(1 + \left(\frac{270.9}{500}\right)^2\right)\left(1 + \left(\frac{270.9}{10000}\right)^2\right)} = \sqrt{(1 + 0.5418^2)(1 + 0.02709^2)} = 1.138 \approx 1.14 \quad (1.12\ \mathrm{dB}).
$$
With the asymptotic capacitance $C = 75.7\ \mathrm{nF}$, solving $|a(j2\pi f)| = 1$ therefore yields a slightly lower true $0\ \mathrm{dB}$ frequency of $243.5\ \mathrm{kHz}$ and $\mathrm{PM} = 62.6^\circ \approx 63^\circ$ (with rounded $C = 76\ \mathrm{nF}$, the true $0\ \mathrm{dB}$ frequency is $242.6\ \mathrm{kHz} \approx 243\ \mathrm{kHz}$ and $\mathrm{PM} = 62.7^\circ \approx 63^\circ$).

Requiring $|a(j2\pi f_u)| = 1$ and $\mathrm{PM} = 60^\circ$ simultaneously in the exact three-pole model raises the dominant pole by the factor $1.138$:
$$
\frac{|p_1|}{2\pi} = 1.078\ \mathrm{Hz} \times 1.138 = 1.227\ \mathrm{Hz} \approx 1.23\ \mathrm{Hz},
$$
and gives
$$
C = \frac{75.68\ \mathrm{nF}}{1.1378} = 66.5\ \mathrm{nF} \approx 67\ \mathrm{nF},
$$
with exact open-loop $0\ \mathrm{dB}$ at $270.9\ \mathrm{kHz}$ ($\approx 271\ \mathrm{kHz}$) and $\mathrm{PM} = 60.0^\circ$.

Compared with Miller compensation of the same op amp (companion problem, where the second stage has $g_m R_2 \approx 551$, giving $C \approx 6.4\ \mathrm{pF}$ asymptotic / $5.6\ \mathrm{pF}$ exact and $0\ \mathrm{dB}$ near $5.8\ \mathrm{MHz}$), shunt compensation yields a bandwidth about $21\times$ ($\approx 20\times$) lower because the $500\ \mathrm{kHz}$ pole stays in the loop, and requires a capacitance four orders of magnitude larger ($\sim 1.2 \times 10^4\times$) because it lacks the Miller multiplication factor $g_m R_2 \approx 551$ and must also place the dominant pole about $21\times$ lower.

Summary: $C \approx 75.7\ \mathrm{nF}$ ($\approx 76\ \mathrm{nF}$) by the Bode asymptotic design with asymptotic $0\ \mathrm{dB}$ at $271\ \mathrm{kHz}$ (actual $243.5\ \mathrm{kHz}$, or $242.6\ \mathrm{kHz}$ for $76\ \mathrm{nF}$), or $C \approx 66.5\ \mathrm{nF}$ ($\approx 67\ \mathrm{nF}$) with exact $0\ \mathrm{dB}$ at $271\ \mathrm{kHz}$ and $\mathrm{PM} = 60^\circ$ by the exact three-pole calculation.
