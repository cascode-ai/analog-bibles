# Detailed solution - A275

Under the stated two-pole model with a right-half-plane (RHP) zero, the open-loop voltage gain is

$$
A(s) = \frac{A_0\left(1 - \dfrac{s}{z}\right)}{\left(1 + \dfrac{s}{|p_1|}\right)\left(1 + \dfrac{s}{|p_2|}\right)},
$$

where $p_1 < 0$ is the dominant pole, $p_2 < 0$ is the non-dominant output pole ($|p_2| = g_{m6}/C_L$), and $z = g_{m6}/C_c > 0$ is the RHP zero introduced by feedforward through $C_c$ across the inverting second stage M6. With a large dc gain $A_0 \gg 1$, $|p_1| \ll \omega_u$, so the dominant pole contributes a full $-90^\circ$ at the unity-gain frequency $f_u = 1\ \mathrm{MHz}$. Because the zero factor is $1 - j\omega/z$, the RHP zero adds phase lag ($-\arctan(\omega/z)$), not phase lead. Both $|p_2|$ and $z$ are determined by $g_{m6}$.

### Step 1 — Second-stage transconductance

Assuming p-channel output transistor M6 operates in saturation (neglecting channel-length modulation, $I_6 = \frac{1}{2}K'_P(W/L)_6(V_{SG6} - |V_{TP}|)^2$) with $(W/L)_6 = 100/1$ and $I_6 = 228\ \mu\mathrm{A}$:

$$
g_{m6} = \sqrt{2K'_P\left(\frac{W}{L}\right)_6 I_6}
= \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228\ \mu\mathrm{A})}
= 1.510\ \mathrm{mS} \approx 1.51\ \mathrm{mS}.
$$

### Step 2 — Output pole and RHP zero

Using the unrounded $g_{m6} = 1.50997\ \mathrm{mS}$ with $C_L = 20\ \mathrm{pF}$ and $C_c = 5\ \mathrm{pF}$:

$$
|p_2| = \frac{g_{m6}}{C_L} = \frac{1.510\ \mathrm{mS}}{20\ \mathrm{pF}} = 7.55\times 10^7\ \mathrm{rad/s},
\qquad
f_{p2} = \frac{|p_2|}{2\pi} = 12.02\ \mathrm{MHz} \approx 12.0\ \mathrm{MHz},
$$

$$
z = \frac{g_{m6}}{C_c} = \frac{1.510\ \mathrm{mS}}{5\ \mathrm{pF}} = 3.02\times 10^8\ \mathrm{rad/s},
\qquad
f_z = \frac{z}{2\pi} = 48.06\ \mathrm{MHz} \approx 48.1\ \mathrm{MHz}.
$$

Note the factor of $2\pi$ when converting angular frequencies ($\mathrm{rad/s}$) to cyclic frequencies ($\mathrm{Hz}$).

### Step 3 — Phase margin at 1 MHz

For $\omega \gg |p_1|$ (in particular at $\omega_u = 2\pi f_u$ with large dc gain $A_0 \gg 1$), the open-loop phase is

$$
\angle A(j\omega) = -\arctan\left(\frac{\omega}{|p_1|}\right) - \arctan\left(\frac{\omega}{|p_2|}\right) - \arctan\left(\frac{\omega}{z}\right)
\approx -90^\circ - \arctan\left(\frac{f}{f_{p2}}\right) - \arctan\left(\frac{f}{f_z}\right).
$$

Evaluating the phase margin $\Phi_M = 180^\circ + \angle A(j\omega_u)$ at $f_u = 1\ \mathrm{MHz}$:

$$
\Phi_M = 90^\circ - \arctan\left(\frac{1\ \mathrm{MHz}}{12.02\ \mathrm{MHz}}\right) - \arctan\left(\frac{1\ \mathrm{MHz}}{48.06\ \mathrm{MHz}}\right)
= 90^\circ - 4.76^\circ - 1.19^\circ = 84.05^\circ \approx 84^\circ.
$$

(Using rounded $12.0\ \mathrm{MHz}$ and $48.1\ \mathrm{MHz}$ gives $84.05^\circ$, or $84.0^\circ$ to one decimal place.)

This margin applies to the stated 1-MHz unity-gain crossover, where both $f_{p2}$ and $f_z$ lie more than a decade above $f_u$. By comparison, at this op amp's own nominal gain-bandwidth product $\mathrm{GB} = g_{m1}/(2\pi C_c) \approx 7.1\ \mathrm{MHz}$ (from the input-stage transconductance $g_{m1} \approx 224\ \mu\mathrm{S}$), evaluating the same phase expression gives $90^\circ - \arctan(7.1/12.02) - \arctan(7.1/48.06) \approx 51^\circ$.
