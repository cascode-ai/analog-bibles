# Detailed solution - A256

Identify how each small-signal singularity of the Miller-compensated two-stage CMOS op amp depends on the load capacitance $C_L$: the output pole scales inversely with $C_L$, whereas the nulling-resistor zero, the gain-bandwidth product $GB$, and the fixed $-3\,GB$ pole do not depend on $C_L$. Then evaluate the loop-gain phase margin at $\omega = GB$.

### Step 1 — Effect of $C_L$ on each small-signal parameter

In the standard small-signal model of a Miller-compensated two-stage CMOS op amp with a series nulling resistor $R_z$ and compensation capacitor $C_c$ (where $g_{mI}$ and $g_{mII}$ are the first- and second-stage transconductances, $C_I$ is the first-stage output capacitance, and $C_{II}$ is the total second-stage output capacitance):

- **Output pole $p_2$:** Neglecting the high-frequency pole introduced by $R_z$ ($p_{R_z} \approx -1/(R_z C_I)$) corresponds to $C_I \ll C_c, C_{II}$, under which the second (output) pole is
$$
p_2 \approx -\frac{g_{mII}}{C_{II}}.
$$
With the load capacitance dominating the output node ($C_{II} \approx C_L$), increasing $C_L$ by a factor of $4$ reduces $|p_2|$ by a factor of $4$:
$$
|p_2| = \frac{2\,GB}{4} = 0.5\,GB \quad\Longrightarrow\quad p_2 = -0.5\,GB.
$$
- **Compensated LHP zero $z_1$:** From the transfer-function numerator $1 + s C_c(R_z - 1/g_{mII})$, the zero is
$$
z_1 = -\frac{1}{C_c\left(R_z - 1/g_{mII}\right)}.
$$
Because $z_1$ depends only on $C_c$, $R_z$, and $g_{mII}$ (and not on $C_L$), once $R_z$ is fixed to move the original RHP zero ($+g_{mII}/C_c = +20\,GB$) to cancel the original $p_2$ at $-2\,GB$, the zero remains fixed at
$$
z_1 = -2\,GB.
$$
- **Gain-bandwidth product and third pole:** $GB = g_{mI}/C_c$ does not involve $C_L$ and is unchanged, and the additional pole at $p_3 = -3\,GB$ is taken as fixed.

Hence the pole–zero cancellation is lost: the output pole has moved down to $p_2 = -0.5\,GB$, well below the fixed LHP zero at $z_1 = -2\,GB$.

### Step 2 — Phase margin evaluated at $\omega = GB$

With unity feedback ($F = 1$) and large dc open-loop gain $A_0$, the loop gain is $T(s) = A_v(s)$ with dominant pole $|p_1| = GB/A_0 \ll GB$:
$$
T(j\omega) \approx \frac{A_0\,(1 + j\omega/|z_1|)}{(1 + j\omega/|p_1|)(1 + j\omega/|p_2|)(1 + j\omega/|p_3|)}.
$$
Each LHP pole contributes phase lag $-\arctan(\omega/|p_i|)$, while the LHP zero contributes phase lead $+\arctan(\omega/|z_1|)$. At $\omega = GB$:

- dominant pole $p_1$: lag $\arctan(GB/|p_1|) = \arctan A_0 \approx 90^\circ$;
- output pole $p_2 = -0.5\,GB$: lag $\arctan[GB/(0.5\,GB)] = \arctan(2) \approx 63.43^\circ$;
- LHP zero $z_1 = -2\,GB$: lead $\arctan[GB/(2\,GB)] = \arctan(0.5) \approx 26.57^\circ$;
- fixed pole $p_3 = -3\,GB$: lag $\arctan[GB/(3\,GB)] = \arctan(1/3) \approx 18.43^\circ$.

Using $\Phi_M = 180^\circ + \angle T(j\omega)\big|_{\omega=GB}$ and unrounded intermediate values,
$$
\Phi_M = 180^\circ - 90^\circ - \arctan\frac{GB}{0.5\,GB} + \arctan\frac{GB}{2\,GB} - \arctan\frac{GB}{3\,GB}
= 90^\circ - 63.43^\circ + 26.57^\circ - 18.43^\circ \approx 34.7^\circ .
$$

### Step 3 — Physical interpretation and true crossover check

Before $C_L$ was increased, $z_1 = -2\,GB$ cancelled $p_2 = -2\,GB$, leaving only the dominant pole and the $-3\,GB$ pole for a phase margin of $180^\circ - 90^\circ - \arctan(1/3) \approx 71.6^\circ$. Quadrupling $C_L$ drops the phase margin evaluated at $\omega = GB$ from $71.6^\circ$ to $34.7^\circ$, because the nulling-resistor zero tracks $C_c$ rather than $C_L$.

Because $|p_2| = 0.5\,GB$ now lies below $GB$, the loop-gain magnitude actually crosses unity before $GB$. Solving
$$
|T(j\omega_u)| \approx \frac{GB}{\omega_u}\cdot\frac{\sqrt{1 + \left(\frac{\omega_u}{2\,GB}\right)^2}}{\sqrt{1 + \left(\frac{\omega_u}{0.5\,GB}\right)^2}\sqrt{1 + \left(\frac{\omega_u}{3\,GB}\right)^2}} = 1
$$
gives the true unity-gain frequency $\omega_u \approx 0.635\,GB \approx 0.64\,GB$, where the phase margin is $\Phi_M(\omega_u) \approx 43.9^\circ \approx 44^\circ$. Following the problem's stated convention of evaluating the phase at $\omega = GB$, the answer is $\Phi_M \approx 34.7^\circ$.
