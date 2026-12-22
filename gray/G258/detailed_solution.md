# Detailed solution - G258

Take the controlled source $g_{m1}v_{be1}$ of $Q_1$ as the reference element. Compute its return ratio with the input current source zeroed (open), find the asymptotic gain $A_\infty$ and direct feedthrough $d$, and apply Blackman's formula for the port impedances. Unlike the MOS version, $r_{\pi1}$ keeps a path from the base of $Q_1$ to ground, so $R_F$ carries current even with the input open, and each base loads the preceding collector.

### Step 1 — Small-signal parameters

At $I_C = 1\ \mathrm{mA}$, $V_T = 26\ \mathrm{mV}$, $\beta = 200$, $V_A = 50\ \mathrm{V}$, and $r_b = 0$, the low-frequency hybrid-$\pi$ parameters of $Q_1$–$Q_3$ are:

$$
g_m = \frac{I_C}{V_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = 38.46\ \mathrm{mS},\qquad
r_\pi = \frac{\beta}{g_m} = 5.2\ \mathrm{k\Omega},\qquad
r_o = \frac{V_A}{I_C} = 50\ \mathrm{k\Omega}.
$$

Let $R = R_C \parallel r_o = 5\ \mathrm{k\Omega}\parallel 50\ \mathrm{k\Omega} = 4545.5\ \Omega \approx 4545\ \Omega$. The collectors of $Q_1$ and $Q_2$ are loaded by the next stage's $r_\pi$:

$$
R\parallel r_\pi = 4545.5\ \Omega\parallel 5.2\ \mathrm{k\Omega} = 2425.4\ \Omega \approx 2425\ \Omega,\qquad
g_m(R\parallel r_\pi) = 93.28 .
$$

### Step 2 — Return ratio

With $i_i = 0$ (open circuit), break the controlled source $g_{m1}v_{be1}$ and replace it with an independent test current $i_t$ flowing from the collector of $Q_1$ to ground (same direction as $g_{m1}v_{be1}$). Tracing around the three common-emitter stages:

$$
v_{c1} = -i_t(R\parallel r_\pi),\qquad
v_{c2} = -g_{m2}(R\parallel r_\pi)\,v_{c1} = +i_t\,g_{m2}(R\parallel r_\pi)^2.
$$

$Q_3$ drives $R$ in parallel with the feedback-to-ground path $R_F + r_{\pi1}$, and $r_{\pi1}$ divides $v_o$ back to the base of $Q_1$:

$$
R_3 = R\parallel(R_F+r_{\pi1}) = 4545.5\ \Omega\parallel 15.2\ \mathrm{k\Omega} = 3499.1\ \Omega \approx 3499\ \Omega,\qquad
\frac{v_{be1}}{v_o} = \frac{r_{\pi1}}{r_{\pi1}+R_F} = \frac{5.2}{15.2} = 0.3421 .
$$

Hence $v_o = -g_{m3}R_3\,v_{c2}$ (with $g_m R_3 = 134.58$), and the three inversions make the returned current $i_r = g_{m1}v_{be1}$ opposite in sign to $i_t$ (negative feedback). With $g_{m1}=g_{m2}=g_{m3}=g_m$ and unrounded intermediate values:

$$
\mathcal R = -\frac{i_r}{i_t}
= \bigl[g_m(R\parallel r_\pi)\bigr]^2\,(g_m R_3)\,\frac{r_{\pi1}}{r_{\pi1}+R_F}
= (93.28)^2(134.58)(0.3421)
= 4.006\times10^{5} \approx 4.01\times10^{5}.
$$

### Step 3 — Transresistance

As $g_{m1}\to\infty$, keeping $v_o$ finite requires finite $v_{c1}$ and hence finite $g_{m1}v_{be1}$, which forces $v_{be1}\to 0$. Then no current flows in $r_{\pi1}$ and all of $i_i$ flows through $R_F$ to the output:

$$
A_\infty = -R_F = -10\ \mathrm{k\Omega}.
$$

With $g_{m1}=0$, $v_{c1}=v_{c2}=0$, so $Q_2$ and $Q_3$ produce zero controlled current. The input current $i_i$ sees $Z_{in}(0) = r_{\pi1}\parallel(R_F+R) = 5.2\ \mathrm{k\Omega}\parallel 14.545\ \mathrm{k\Omega} = 3830.6\ \Omega \approx 3831\ \Omega$, and $R_F$, $R$ divide that base voltage to the output:

$$
d = Z_{in}(0)\,\frac{R}{R_F+R}
= 3830.6\ \Omega\times\frac{4545.5\ \Omega}{14{,}545.5\ \Omega}
= 1197.1\ \Omega \approx 1.20\ \mathrm{k\Omega}.
$$

Combining $A_\infty$, $\mathcal R$, and $d$ (using unrounded $\mathcal R = 4.0064\times10^5$):

$$
\frac{v_o}{i_i} = A_\infty\frac{\mathcal R}{1+\mathcal R} + \frac{d}{1+\mathcal R}
= (-10\ \mathrm{k\Omega})\frac{\mathcal R}{1+\mathcal R} + \frac{1197.1\ \Omega}{1+\mathcal R}
= -9999.975\ \Omega + 0.003\ \Omega
= -9999.97\ \Omega \approx -10.0\ \mathrm{k\Omega}.
$$

The loop transmission (here the return ratio) is $\mathcal R \approx 4.01\times10^{5}$ ($\approx 4.0\times10^{5}$).

### Step 4 — Input and output impedances

Apply Blackman's formula, $Z = Z(g_{m1}=0)\,\dfrac{1+\mathcal R(\text{short})}{1+\mathcal R(\text{open})}$. Shorting either port forces $v_{be1}=0$ (input shorted) or $v_o=0 \implies v_{be1}=0$ (output shorted), giving $\mathcal R(\text{short})=0$, while leaving either port open recovers the $i_i=0$ circuit with $\mathcal R(\text{open})=\mathcal R=4.0064\times10^5$:

$$
Z_{in} = \frac{r_{\pi1}\parallel(R_F+R)}{1+\mathcal R}
= \frac{3830.6\ \Omega}{1+4.0064\times10^{5}} = 9.56\ \mathrm{m\Omega},\qquad
Z_{out} = \frac{R\parallel(R_F+r_{\pi1})}{1+\mathcal R}
= \frac{3499.1\ \Omega}{1+4.0064\times10^{5}} = 8.73\ \mathrm{m\Omega}.
$$

These agree with the two-port shunt-shunt results to within $0.3\ \mathrm{ppm}$ (because forward feedthrough through $R_F$ is negligible), although $\mathcal R = 4.01\times10^5$ differs from the two-port loop gain ($T = 3.58\times10^5$) because the two methods partition the circuit differently.

### Step 5 — With a 1-kΩ source resistance

With $R_S = 1\ \mathrm{k\Omega}$ connected in parallel with $i_i$, setting $i_i = 0$ leaves $R_S$ in parallel with $r_{\pi1}$: the base node of $Q_1$ now presents $R_{b1} = r_{\pi1}\parallel R_S = 5.2\ \mathrm{k\Omega}\parallel 1\ \mathrm{k\Omega} = 838.7\ \Omega$ to ground. In the return-ratio calculation:

$$
R_3' = R\parallel(R_F+R_{b1}) = 4545.5\ \Omega\parallel 10{,}838.7\ \Omega = 3202.4\ \Omega \approx 3202\ \Omega,\qquad
\frac{v_{be1}}{v_o} = \frac{R_{b1}}{R_F+R_{b1}} = \frac{838.7}{10{,}838.7} = 0.07738,
$$

and with $g_m R_3' = 123.17$ (using unrounded intermediate values, giving $8.294\times10^4$):

$$
\mathcal R' = \bigl[g_m(R\parallel r_\pi)\bigr]^2\,(g_m R_3')\,\frac{v_{be1}}{v_o}
= (93.28)^2(123.17)(0.07738)
\approx 8.29\times10^{4}.
$$

With $g_{m1}=0$ the output sees $Z_{out}'(0) = R_3' = 3202.4\ \Omega$, and shorting the output still kills the return ($\mathcal R'(\text{short}) = 0$):

$$
Z_{out}' = \frac{R_3'}{1+\mathcal R'} = \frac{3202.4\ \Omega}{1+8.294\times10^{4}} = 38.6\ \mathrm{m\Omega} \approx 39\ \mathrm{m\Omega}.
$$

The 1-kΩ source resistance shunts the feedback divider at $Q_1$'s base, reducing the return ratio by a factor of $4.83$ (nearly $5\times$) and raising the output resistance from $8.73\ \mathrm{m\Omega}$ to $38.6\ \mathrm{m\Omega}$ ($\approx 39\ \mathrm{m\Omega}$).
