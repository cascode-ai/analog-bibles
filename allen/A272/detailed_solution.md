# Detailed solution - A272

In the Miller-compensated two-stage op amp of [Fig. 1], the active current-mirror load M3–M4 combines both halves of the input differential pair M1–M2 so that the first-stage short-circuit output current is $g_{m1}v_{id}$. Above the dominant pole (and assuming the non-dominant pole and right-half-plane zero lie above the unity-gain frequency), $C_c$ dominates the first-stage output node, so $g_{m1}v_{id}$ flows through $C_c$ and the open-loop gain rolls off as $|A_v(j\omega)| \approx g_{m1}/(\omega C_c)$. Setting $|A_v(j\omega)| = 1$ gives $\omega_{GB} = g_{m1}/C_c$ in rad/s and $\mathrm{GB} = g_{m1}/(2\pi C_c)$ in Hz.

### Step 1 — Input transconductance

With all transistors in saturation, each matched input transistor M1–M2 carries half the tail current, $I_{D1} = I_5/2 = 45.7\ \mu\mathrm{A}/2 = 22.85\ \mu\mathrm{A}$. From the square-law saturation model,

$$
g_{m1}=\sqrt{2K'_N\left(\frac{W}{L}\right)_1\frac{I_5}{2}}=\sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.85\ \mu\mathrm{A})}=224.2\ \mu\mathrm{S}\approx 224\ \mu\mathrm{S}.
$$

### Step 2 — Unity-gain bandwidth

Keeping the unrounded intermediate value $g_{m1} = 224.21\ \mu\mathrm{S}$ and substituting $C_c = 5\ \mathrm{pF}$,

$$
\omega_{GB}=\frac{g_{m1}}{C_c}=\frac{224.21\ \mu\mathrm{S}}{5\ \mathrm{pF}}=4.484\times10^7\ \mathrm{rad/s}\approx 4.48\times10^7\ \mathrm{rad/s},
$$

$$
\mathrm{GB}=\frac{\omega_{GB}}{2\pi}=\frac{g_{m1}}{2\pi C_c}=\frac{4.484\times10^7\ \mathrm{rad/s}}{2\pi}=7.14\ \mathrm{MHz}\approx 7.1\ \mathrm{MHz}.
$$
