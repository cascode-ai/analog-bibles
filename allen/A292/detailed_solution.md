# Detailed solution - A292

Without the level shifter, Miller compensation acts on a two-pole loop and simply splits the two poles. Here the PMOS source follower MT1 adds a third node, the gate of M6, inside the Miller loop ($v_{o1}$ → MT1 → M6 → $v_{out}$ → $C_c$ → $v_{o1}$). Write the characteristic polynomial of the three-node model, follow its roots as $C_c$ grows, and read off what the gate pole does to the achievable bandwidth.

### Step 1 — Poles with $C_c=0$

The three nodes in the signal path and their uncompensated ($C_c = 0$) poles are:

- First-stage output $v_{o1}$: the cascoded output resistance $R_I=1/G_I$ is very large, so $p_{o1}=-G_I/C_I$ is the lowest pole.
- Op-amp output $v_{out}$: $p_{out}=-G_{II}/C_L$ with $G_{II}=g_{ds6}+g_{ds7}$.
- M6 gate $v_{G6}$: the follower output resistance is $1/(g_{mT1}+g_{mbT1}+g_{dsT1}+g_{dsT2})\approx 1/g_{mT1}$ (with $g_{mbT1}=0$ if MT1's body is tied to its source). The total shunt capacitance at this high-frequency node is $C_{G6}\approx C_{gs6}+C_{gd6}+C_{db,T2}+C_{sb,T1}$: because $v_{out}$ is the much lower-frequency node and is already shunted by $C_L$ near $|p_{G6}|$, $C_{gd6}$ is not Miller-multiplied by M6's DC gain $g_{m6}R_{II}$ (its low-frequency Miller coupling instead slightly lowers $p_{out}$). Thus $p_{G6}\approx -g_{mT1}/C_{G6}$, normally the highest of the three poles.

### Step 2 — Characteristic polynomial and zeros with $C_c$

Modeling the follower unilaterally, the transfer from $v_{o1}$ to $v_{G6}$ is

$$
v_{G6}=\frac{g_{mT1}}{g_{mT1}+sC_{G6}}\,v_{o1}.
$$

Writing small-signal KCL at $v_{o1}$ (with first-stage current $i_{o1}=g_{m1}v_{in}$) and at $v_{out}$ (with PMOS M6 draining $g_{m6}v_{G6}$ from $v_{out}$) with $C_c$ connected between them gives

$$
\bigl[G_I+s(C_I+C_c)\bigr]v_{o1}-sC_cv_{out}=i_{o1},
$$
$$
\left(\frac{g_{m6}g_{mT1}}{g_{mT1}+sC_{G6}}-sC_c\right)v_{o1}+\bigl[G_{II}+s(C_L+C_c)\bigr]v_{out}=0.
$$

Eliminating $v_{o1}$ yields $v_{out}/i_{o1}=N(s)/P(s)$, where the characteristic polynomial is

$$
P(s)=(g_{mT1}+sC_{G6})\left[(G_I+sC_I)(G_{II}+sC_L)+sC_c\bigl(G_I+G_{II}+s(C_I+C_L)\bigr)\right]+sC_cg_{m6}g_{mT1}.
$$

For $C_c=0$, $P(s)=(g_{mT1}+sC_{G6})(G_I+sC_I)(G_{II}+sC_L)$, recovering the three real poles of Step 1. The numerator is $N(s)=sC_c(g_{mT1}+sC_{G6})-g_{m6}g_{mT1}$. Setting $\omega_g=g_{mT1}/C_{G6}=|p_{G6}|$, its exact zeros are

$$
z_{R,L}=\frac{\omega_g}{2}\left[-1\pm\sqrt{1+\frac{4g_{m6}}{C_c\omega_g}}\right], \qquad z_L=-\omega_g-z_R.
$$

When $g_{m6}/C_c\ll\omega_g$, these simplify to a RHP zero near $+g_{m6}/C_c$ and a LHP zero near $-\omega_g$; when the gate pole is low ($g_{m6}/C_c\gtrsim\omega_g$), the RHP zero drops significantly below $g_{m6}/C_c$ and tends toward $\sqrt{g_{m6}\omega_g/C_c}$.

### Step 3 — Root locus as $C_c$ increases

Rewriting $P(s)=0$ in root-locus form with $C_c$ as the parameter shows three open-loop poles ($p_{o1}$, $p_{out}$, $p_{G6}$) and three finite open-loop zeros (at $s=0$ and at the two roots of the coefficient of $sC_c$), so all three branches terminate at finite points rather than running off to infinity:

- $p_{o1}$ moves toward the origin and becomes the dominant pole, $p_1\approx -G_IG_{II}/(g_{m6}C_c)$.
- $p_{out}$ moves out to higher frequency (pole splitting), approaching $p_{G6}$, which moves inward toward lower frequency.
- Dividing the $sC_c$ term of $P(s)$ by $sC_c$ gives the $C_c\to\infty$ limiting equation $(g_{mT1}+sC_{G6})[G_I+G_{II}+s(C_I+C_L)]+g_{m6}g_{mT1}=0$. Neglecting $G_I+G_{II}$ compared with $g_{m6}$ and $|s|(C_I+C_L)$ yields

$$
C_{G6}(C_I+C_L)s^2+g_{mT1}(C_I+C_L)s+g_{mT1}g_{m6}=0,
$$
$$
\omega_0\approx\sqrt{\frac{g_{mT1}g_{m6}}{C_{G6}(C_I+C_L)}},\qquad \mathrm{Re}\,s\approx -\frac{g_{mT1}}{2C_{G6}},\qquad
\zeta_\infty\approx\frac{1}{2}\sqrt{\frac{g_{mT1}(C_I+C_L)}{g_{m6}C_{G6}}}.
$$

(Retaining $G_I+G_{II}$ shifts the limiting real part slightly further left by $-(G_I+G_{II})/[2(C_I+C_L)]$.)

- If $\zeta_\infty < 1$, i.e. roughly $|p_{G6}|<4g_{m6}/(C_I+C_L)$, the outgoing output pole and incoming gate pole meet on the real axis at a break-away point and leave as a complex-conjugate pair. Their real part stays nearly constant around $-|p_{G6}|/2$ while their imaginary part rises toward a finite limit, so the damping ratio falls toward $\zeta_\infty$.
- If instead $|p_{G6}|\gg g_{m6}/C_L$ ($\zeta_\infty\gg 1$), the poles remain real: the gate pole barely moves and the output pole saturates near $-g_{m6}/(C_I+C_L)$, as in an ordinary two-stage op amp.

### Step 4 — Illustrative root locus and phase-margin check

Take illustrative values $G_I=10$ nS, $C_I=0.1$ pF, $G_{II}=10\ \mu$S, $C_L=10$ pF, $g_{m6}=1$ mS ($g_{m6}/C_L=100$ Mrad/s), $g_{mT1}=0.5$ mS, and $C_{G6}=10$ pF ($|p_{G6}|=50$ Mrad/s).

- At $C_c=0$, the three real poles are $-0.1$, $-1.0$, and $-50$ Mrad/s.
- As $C_c$ increases, $p_{out}$ and $p_{G6}$ meet at the break-away point $-25.54$ Mrad/s when $C_c\approx 13.6$ fF ($\approx 14$ fF), where the extra $-0.5$ Mrad/s beyond $-|p_{G6}|/2=-25.0$ Mrad/s comes from $-(G_I+G_{II})/[2(C_I+C_L)]\approx -0.50$ Mrad/s.
- At $C_c=5$ pF, the dominant pole is at $-20$ rad/s ($-G_IG_{II}/(g_{m6}C_c)$) and the complex pair is at $(-25.5\pm j65.2)$ Mrad/s ($\zeta=0.364\approx 0.36$), already close to the $C_c\to\infty$ finite limits $\omega_0\approx 70.4$ Mrad/s (exact $70.7$ Mrad/s) and $\zeta_\infty\approx 0.36$; the exact zeros are $z_R=+78.1$ Mrad/s (well below $g_{m6}/C_c=200$ Mrad/s) and $z_L=-128.1$ Mrad/s.
- With $g_{m1}=0.1$ mS, $C_c=2$ pF sets $g_{m1}/C_c=50$ Mrad/s, where underdamped peaking and the RHP zero ($+135$ Mrad/s) push unity gain to $74.7$ Mrad/s with a negative phase margin ($\mathrm{PM}\approx -19^\circ$); raising $C_c$ to $5$ pF lowers $g_{m1}/C_c$ to $20$ Mrad/s ($\omega_{ug}=22.6$ Mrad/s) and restores $\mathrm{PM}\approx +69^\circ$.

![Root locus in the s-plane: the gate pole at −50 Mrad/s and the output pole at −1.0 Mrad/s move together, meet near −25.5 Mrad/s at Cc ≈ 14 fF, and rise as a complex pair to −25.5 ± j65.2 Mrad/s at Cc = 5 pF, while the first-stage pole moves to the origin](/q/A292/solution-locus.svg)

### Step 5 — Influence on the compensation

- If $|p_{G6}|$ is well above $GB$ (several times, ideally about $10\times$), the circuit behaves like an ordinary two-stage op amp; the gate pole only adds an extra phase lag of about $\arctan(GB/|p_{G6}|)$.
- If $|p_{G6}|$ is not high enough, the non-dominant complex pair cannot be pushed beyond about $\omega_0$ and suffers reduced damping (peaking/ringing), while the RHP zero also moves lower than $g_{m6}/C_c$. Thus the achievable $GB\approx g_{m1}/C_c$ is limited by the gate pole: increasing $C_c$ restores phase margin only at the expense of lowering $GB$. To preserve $GB$, one must push $|p_{G6}|$ higher by increasing $g_{mT1}$ (more bias current or wider MT1) or reducing the M6 gate capacitance $C_{G6}$.
