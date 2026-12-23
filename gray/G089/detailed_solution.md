# Detailed solution - G089

In a Widlar source, $R_2$ absorbs the difference between the two base–emitter voltages. Find the input current from $R_1$, then use KVL around the base–emitter loop with the exponential law to size $R_2$ for 5 µA. $Q_2$ is a transistor with emitter degeneration whose base is driven from the low impedance of diode-connected $Q_1$, so its output resistance is $r_{o2}$ multiplied by $1+g_{m2}(R_2\|r_{\pi2})$.

### Step 1 — Input current

$Q_1$ is diode-connected and forward-active, so (neglecting base currents) $I_{IN}=(V_{CC}-V_{BE1})/R_1$ with $V_{BE1}=V_T\ln(I_{IN}/I_S)$. Starting from $V_{BE1}^{(0)}=0.7\ \mathrm V$ gives

$$
I_{IN}^{(0)}=\frac{30\ \mathrm V-0.7\ \mathrm V}{30\ \mathrm{k\Omega}}=0.9767\ \mathrm{mA},
$$

and one iteration already converges:

$$
V_{BE1}=(26\ \mathrm{mV})\ln\frac{0.9767\ \mathrm{mA}}{5\times10^{-15}\ \mathrm A}=0.676\ \mathrm V,\qquad
I_{IN}=\frac{30\ \mathrm V-0.676\ \mathrm V}{30\ \mathrm{k\Omega}}=0.9775\ \mathrm{mA}\approx0.977\ \mathrm{mA}.
$$

$V_{BE1}$ is much smaller than $V_{CC}$, so its exact value hardly matters: 0.7 V gives the same 0.977 mA to three significant figures.

### Step 2 — Size $R_2$

The bases are common and the emitter of $Q_1$ is grounded. Neglecting base currents and dc Early effect (since $V_{CE2}$ is unspecified), KVL from the common base node to ground through the two emitters gives

$$
V_{BE1}=V_{BE2}+I_{OUT}R_2\quad\Rightarrow\quad
R_2=\frac{V_{BE1}-V_{BE2}}{I_{OUT}}=\frac{V_T}{I_{OUT}}\ln\frac{I_{IN}}{I_{OUT}},
$$

using $V_{BE}=V_T\ln(I_C/I_S)$ for each identical device. Numerically (keeping unrounded $I_{IN}=0.9775\ \mathrm{mA}$),

$$
R_2=\frac{26\ \mathrm{mV}}{5\ \mu\mathrm A}\ln\frac{0.9775\ \mathrm{mA}}{5\ \mu\mathrm A}=(5.2\ \mathrm{k\Omega})\ln(195.5)=(5.2\ \mathrm{k\Omega})(5.2755)=27.43\ \mathrm{k\Omega}\approx27.4\ \mathrm{k\Omega}.
$$

Including base currents ($I_{C1}=(I_{IN}-I_{OUT}/\beta_F)/(1+1/\beta_F)=0.9726\ \mathrm{mA}\approx0.973\ \mathrm{mA}$ and an emitter current of $I_{E2}=I_{OUT}(\beta_F+1)/\beta_F=5.025\ \mu\mathrm A$ in $R_2$) gives $27.27\ \mathrm{k\Omega}\approx27.3\ \mathrm{k\Omega}$ (applying $(\beta_F+1)/\beta_F$ to $I_{E2}$ alone gives $27.30\ \mathrm{k\Omega}\approx27.3\ \mathrm{k\Omega}$). A 195-fold current reduction thus needs only 27.4 kΩ, because $R_2$ drops just $V_T\ln(195.5)=137$ mV.

### Step 3 — Output resistance

$Q_2$ has emitter degeneration $R_2$, and its base sees only the small-signal resistance of diode-connected $Q_1$ in parallel with $R_1$, $R_B=(1/g_{m1})\|r_{\pi1}\|r_{o1}\|R_1\approx1/g_{m1}=26.6\ \Omega\ll r_{\pi2}$, effectively an ac ground. With $r_b=0$ and $r_\mu\to\infty$, the small-signal output resistance of a degenerated common-emitter stage with an ac-grounded base is

$$
R_o=r_{o2}\left[1+g_{m2}\left(R_2\,\|\,r_{\pi2}\right)\right]+\left(R_2\,\|\,r_{\pi2}\right)\approx r_{o2}\left[1+g_{m2}\left(R_2\,\|\,r_{\pi2}\right)\right],
$$

where $r_{\pi2}$ appears in parallel with $R_2$ because part of the test current returns through the base, and the additive term $R_2\|r_{\pi2}\ll r_{o2}$ is negligible ($<0.02\%$). At $I_C=I_{OUT}=5\ \mu\mathrm A$:

$$
g_{m2}=\frac{5\ \mu\mathrm A}{26\ \mathrm{mV}}=0.1923\ \mathrm{mA/V},\qquad
r_{\pi2}=\frac{\beta_0}{g_{m2}}=1.04\ \mathrm{M\Omega},\qquad
r_{o2}=\frac{V_A}{I_{OUT}}=\frac{130\ \mathrm V}{5\ \mu\mathrm A}=26\ \mathrm{M\Omega},
$$

$$
R_2\|r_{\pi2}=(27.43\ \mathrm{k\Omega})\|(1.04\ \mathrm{M\Omega})=26.73\ \mathrm{k\Omega},
$$

$$
R_o\approx(26\ \mathrm{M\Omega})\left[1+(0.1923\ \mathrm{mA/V})(26.73\ \mathrm{k\Omega})\right]=(26\ \mathrm{M\Omega})(6.140)=159.6\ \mathrm{M\Omega}\approx160\ \mathrm{M\Omega}.
$$

Including the exact base impedance $R_B=26.4\ \Omega$ and additive $R_2\|r_{\pi2}$ still yields $159.7\ \mathrm{M\Omega}\approx160\ \mathrm{M\Omega}$; using the finite-$\beta_F$ value $R_2=27.27\ \mathrm{k\Omega}$ gives $158.9\ \mathrm{M\Omega}\approx159\ \mathrm{M\Omega}$; neglecting $r_{\pi2}$ gives $163.2\ \mathrm{M\Omega}\approx163\ \mathrm{M\Omega}$. The degeneration raises the output resistance about six times above $r_{o2}$, since $g_{m2}R_2=\ln(I_{IN}/I_{OUT})=5.28\approx5.3$.
