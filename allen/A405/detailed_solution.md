# Detailed solution - A405

Negative feedback around a single-pole op amp extends its pole frequency by the factor $1+A_0\beta$, where $\beta$ is the feedback factor. A high closed-loop gain requires a small $\beta$ and therefore yields limited bandwidth extension. Splitting the same overall gain across two cascaded stages gives each stage a much larger $\beta$, at the cost of the bandwidth shrinkage introduced by two cascaded poles.

### Step 1 — Closed-loop response of one inverting stage

Model the op amp as an ideal-terminal voltage-controlled voltage source ($R_{\mathrm{in}} = \infty$, $R_{\mathrm{out}} = 0$) with a single dominant pole at $s = -\omega_p$:

$$
A(s) = \frac{A_0}{1 + s/\omega_p}, \qquad A_0 = 1000\ \mathrm{V/V}, \qquad \omega_p = 10^4\ \mathrm{rad/s}, \qquad GB = A_0\omega_p = 10^7\ \mathrm{rad/s}.
$$

For an inverting stage with input resistor $R_1$, feedback resistor $R_2$, and grounded non-inverting input ($v_+ = 0$), we have $v_{\mathrm{out}} = -A(s)v_-$. Applying KCL at the inverting node $v_-$ gives

$$
\frac{v_- - v_{\mathrm{in}}}{R_1} + \frac{v_- - v_{\mathrm{out}}}{R_2} = 0
\quad\Longrightarrow\quad
v_- = \frac{R_2}{R_1+R_2}v_{\mathrm{in}} + \frac{R_1}{R_1+R_2}v_{\mathrm{out}}.
$$

Identifying the feedback factor $\beta = R_1/(R_1+R_2)$ (noise gain $1/\beta = 1 + R_2/R_1$) and substituting $v_- = -v_{\mathrm{out}}/A(s)$ yields the closed-loop transfer function

$$
H(s) = \frac{V_{\mathrm{out}}(s)}{V_{\mathrm{in}}(s)}
= -\frac{R_2}{R_1}\cdot\frac{A(s)\beta}{1+A(s)\beta}
= -\frac{R_2}{R_1}\cdot\frac{A_0\beta}{1+A_0\beta}\cdot\frac{1}{1+s/[\omega_p(1+A_0\beta)]}.
$$

The closed-loop pole lies at $s = -\omega_p(1+A_0\beta)$, so the single-stage $-3\ \mathrm{dB}$ angular frequency is

$$
\omega_{-3\,\mathrm{dB}} = \omega_p(1+A_0\beta) = \omega_p + GB\cdot\beta.
$$

### Step 2 — Configuration (a): single stage, $R_1 = R$, $R_2 = 25R$

Here $\beta = R/(R + 25R) = 1/26$ (noise gain $1/\beta = 26$), so

$$
A_0\beta = \frac{1000}{26} \approx 38.46, \qquad
\omega_{-3\,\mathrm{dB},a} = (10^4\ \mathrm{rad/s})\!\left(1 + \frac{1000}{26}\right) \approx 394.6\ \mathrm{krad/s} \approx 395\ \mathrm{krad/s},
$$

which corresponds to $f_{-3\,\mathrm{dB},a} = \omega_{-3\,\mathrm{dB},a}/(2\pi) \approx 62.8\ \mathrm{kHz}$. The closed-loop DC gain is

$$
H_a(0) = -25\cdot\frac{1000/26}{1 + 1000/26} = -\frac{25}{1 + 26/1000} \approx -24.37 \approx -24.4\ \mathrm{V/V}.
$$

### Step 3 — Configuration (b): two cascaded stages, $R_1 = R$, $R_2 = 5R$ each

Because the op amp has $R_{\mathrm{out}} = 0$, the input resistor of the second stage does not load the output of the first stage, and the overall transfer function is simply $H_b(s) = [H_1(s)]^2$. Each stage has $\beta = R/(R + 5R) = 1/6$ (noise gain $1/\beta = 6$), so

$$
A_0\beta = \frac{1000}{6} \approx 166.7, \qquad
\omega_1 = (10^4\ \mathrm{rad/s})\!\left(1 + \frac{1000}{6}\right) \approx 1.677\ \mathrm{Mrad/s} \approx 1.68\ \mathrm{Mrad/s}\quad (267\ \mathrm{kHz}),
$$

$$
H_1(0) = -5\cdot\frac{1000/6}{1 + 1000/6} = -\frac{5}{1 + 6/1000} \approx -4.970\ \mathrm{V/V}.
$$

The two inversions cancel, giving an overall DC gain of $H_b(0) = [H_1(0)]^2 \approx (-4.970)^2 = +24.70 \approx +24.7\ \mathrm{V/V}$—essentially the same magnitude as in (a). The cascade has two identical real poles at $s = -\omega_1$, so its magnitude response is

$$
|H_b(j\omega)| = \frac{|H_b(0)|}{\left|(1 + j\omega/\omega_1)^2\right|} = \frac{|H_b(0)|}{1 + (\omega/\omega_1)^2}.
$$

The $-3\ \mathrm{dB}$ condition $|H_b(j\omega_{-3\,\mathrm{dB},b})| = |H_b(0)|/\sqrt{2}$ requires $1 + (\omega_{-3\,\mathrm{dB},b}/\omega_1)^2 = \sqrt{2}$, yielding

$$
\omega_{-3\,\mathrm{dB},b} = \omega_1\sqrt{\sqrt{2}-1} \approx (0.6436)(1.677\ \mathrm{Mrad/s}) \approx 1.079\ \mathrm{Mrad/s} \approx 1.08\ \mathrm{Mrad/s},
$$

or $f_{-3\,\mathrm{dB},b} = \omega_{-3\,\mathrm{dB},b}/(2\pi) \approx 172\ \mathrm{kHz}$.

### Step 4 — Comparison

| Configuration | Overall DC gain | Per-stage $-3\ \mathrm{dB}$ BW | Overall $-3\ \mathrm{dB}$ BW |
|---|---|---|---|
| (a) one stage, $R_2 = 25R$ | $-24.4\ \mathrm{V/V}$ | $395\ \mathrm{krad/s}$ ($62.8\ \mathrm{kHz}$) | $395\ \mathrm{krad/s}$ ($62.8\ \mathrm{kHz}$) |
| (b) two stages, $R_2 = 5R$ each | $+24.7\ \mathrm{V/V}$ | $1.68\ \mathrm{Mrad/s}$ ($267\ \mathrm{kHz}$) | $1.08\ \mathrm{Mrad/s}$ ($172\ \mathrm{kHz}$) |

For practically the same gain magnitude (with opposite polarity), the two-stage cascade achieves

$$
\frac{\omega_{-3\,\mathrm{dB},b}}{\omega_{-3\,\mathrm{dB},a}} = \frac{1.079\ \mathrm{Mrad/s}}{0.3946\ \mathrm{Mrad/s}} \approx 2.73 \approx 2.7
$$

times the bandwidth of the single stage. Physically, each inverting stage trades **noise gain** $1/\beta = 1 + R_2/R_1$—not signal gain $R_2/R_1$—for bandwidth at the fixed $GB = A_0\omega_p = 10^7\ \mathrm{rad/s}$. Reducing $1/\beta$ from $26$ in (a) to $6$ in each stage of (b) makes each stage $\omega_1/\omega_{-3\,\mathrm{dB},a} = 1.677/0.3946 \approx 4.25$ times faster (close to the noise-gain ratio $26/6 \approx 4.33$, rather than $25/5 = 5$), and cascading two identical poles incurs only the shrinkage factor $\sqrt{\sqrt{2}-1} \approx 0.6436$, leaving the net $4.249 \times 0.6436 \approx 2.73\times$ bandwidth advantage.
