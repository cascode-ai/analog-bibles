# Detailed solution - A433

With a single-dominant-pole op amp of very large dc gain, the closed-loop DAC behaves as a first-order linear system whose bandwidth is the feedback factor times the angular gain–bandwidth product $\omega_{GB}$. Because each switch is open when $b_i = 0$ and connected to $V_{REF}$ when $b_i = 1$, switching in more input resistors lowers the feedback factor and lengthens the closed-loop time constant. A full-scale transition from 0000 to 1111 maximizes both the output voltage step and the closed-loop time constant, so it determines the worst-case conversion time required to settle within $\pm 0.5\ \mathrm{LSB}$.

### Step 1 — Feedback factor and closed-loop bandwidth

With $V_{OS} = 0$, the non-inverting input is grounded ($v_+ = 0$). Writing KCL at the inverting input node $v_-$ for a given digital code $(b_0, b_1, b_2, b_3)$:

$$
\sum_{i=0}^{3} \frac{b_i}{R_{i+1}}(v_- - V_{REF}) + \frac{v_- - v_{out}}{R_0} = 0.
$$

Define the normalized digital input weight

$$
D = R_0 \sum_{i=0}^{3} \frac{b_i}{R_{i+1}} = \frac{b_0}{2} + \frac{b_1}{4} + \frac{b_2}{8} + \frac{b_3}{16} = \frac{k}{16},
$$

where $k = 8b_0 + 4b_1 + 2b_2 + b_3 \in \{0, 1, \dots, 15\}$. Multiplying the KCL equation by $R_0$ gives $(1 + D)v_- = D V_{REF} + v_{out}$, so

$$
v_- = \frac{D}{1 + D}V_{REF} + \frac{1}{1 + D}v_{out} = \beta D V_{REF} + \beta v_{out},
\qquad
\beta = \left.\frac{v_-}{v_{out}}\right|_{V_{REF}=0} = \frac{1}{1 + D}.
$$

The op amp has a single dominant pole $\omega_p$ and very large dc differential gain $A_0 \to \infty$ with finite angular gain–bandwidth product $\omega_{GB} = A_0\omega_p = 2\pi\,\mathrm{GB} = 2\pi\times 10^6\ \mathrm{rad/s}$:

$$
A(s) = \frac{A_0}{1 + s/\omega_p} \approx \frac{\omega_{GB}}{s}.
$$

Substituting $V_{out}(s) = -A(s)V_-(s)$ into the node equation yields the closed-loop transfer function

$$
\frac{V_{out}(s)}{V_{REF}(s)} = \frac{-D\,\beta A(s)}{1 + \beta A(s)} \approx \frac{-D}{1 + s/\omega_H},
\qquad
\omega_H = \beta\,\omega_{GB} = \frac{\omega_{GB}}{1 + D}.
$$

Thus the closed-loop DAC is a first-order system with code-dependent pole $\omega_H = \beta\,\omega_{GB}$ and time constant $\tau = 1/\omega_H = (1 + D)/\omega_{GB}$.

### Step 2 — Worst-case transition

In the time domain, $V_{out}(s) = -(\omega_{GB}/s)V_-(s)$ corresponds to $\mathrm{d}v_{out}/\mathrm{d}t = -\omega_{GB} v_-(t)$, so $v_{out}(t)$ is continuous across an instantaneous switch change at $t = 0$. After switching from a settled initial code $D_1$ (where $v_{out}(0^-) = -D_1 V_{REF}$) to a final code $D_2$, the loop settles with the final code's bandwidth $\omega_H(D_2) = \omega_{GB}/(1 + D_2)$:

$$
v_{out}(t) = -D_2 V_{REF} + (D_2 - D_1)V_{REF} e^{-\omega_H(D_2)\,t}, \qquad t \ge 0.
$$

For any nonzero code transition ($D_1 \ne D_2$), the remaining error magnitude at time $t$ is $|D_2 - D_1|\,|V_{REF}|e^{-\omega_H(D_2)\,t}$, which reaches the $\pm 0.5\ \mathrm{LSB} = \pm|V_{REF}|/32$ band at

$$
T(D_1 \to D_2) = \frac{1 + D_2}{\omega_{GB}}\ln\!\left(32\,|D_2 - D_1|\right).
$$

Both the time-constant factor $1 + D_2$ and the step magnitude $|D_2 - D_1|$ attain their maxima simultaneously for the transition from 0000 ($D_1 = 0$, $v_{out} = 0$) to 1111 ($D_2 = 15/16$, final value $v_{out}(\infty) = -15V_{REF}/16$). For this worst case, $|D_2 - D_1| = 15/16$ and $\beta = 1/(1 + 15/16) = 16/31$, so

$$
\omega_H = \frac{16}{31}\left(2\pi\times 10^6\ \mathrm{rad/s}\right) = 3.243\times 10^6\ \mathrm{rad/s},
\qquad
\tau = \frac{1}{\omega_H} = 0.308\ \mu\mathrm{s}.
$$

(For the reverse full-scale step from 1111 to 0000, all switches open so $D_2 = 0$, $\beta = 1$, and $\omega_H = \omega_{GB}$; the settling time is $\ln(30)/\omega_{GB} = 0.541\ \mu\mathrm{s}$, nearly twice as fast.)

### Step 3 — Settling to within half an LSB

For the 0000 to 1111 step, requiring the remaining error magnitude $\tfrac{15}{16}|V_{REF}|e^{-\omega_H t}$ to fall within $\tfrac{1}{2}\,\mathrm{LSB} = |V_{REF}|/32$ gives

$$
\frac{15}{16}|V_{REF}|e^{-\omega_H T} \le \frac{|V_{REF}|}{32}
\quad\Rightarrow\quad
e^{-\omega_H T} \le \frac{1}{30}
\quad\Rightarrow\quad
T = \frac{\ln 30}{\omega_H} = \frac{3.401}{3.243\times 10^6\ \mathrm{s}^{-1}} = 1.049\ \mu\mathrm{s} \approx 1.05\ \mu\mathrm{s}.
$$

The worst-case conversion time is $1.05\ \mu\mathrm{s}$, i.e., $\ln 30 \approx 3.40$ closed-loop time constants of $0.308\ \mu\mathrm{s}$. If the full-scale step magnitude is approximated as $|V_{REF}|$ instead of $\tfrac{15}{16}|V_{REF}|$ (equivalently, requiring the fractional error relative to the actual step to satisfy $e^{-\omega_H T} \le 1/2^{4+1} = 1/32$), one obtains the slightly more conservative $T = \ln(32)/\omega_H = 1.069\ \mu\mathrm{s} \approx 1.07\ \mu\mathrm{s}$. This linear settling analysis assumes the op amp does not slew; note also that $\mathrm{GB} = 1\ \mathrm{MHz}$ must be converted to angular frequency $\omega_{GB} = 2\pi\times 10^6\ \mathrm{rad/s}$, since using $10^6\ \mathrm{rad/s}$ directly would overestimate $T$ by a factor of $2\pi$.
