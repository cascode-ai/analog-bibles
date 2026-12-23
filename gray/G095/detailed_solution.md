# Detailed solution - G095

The two diode-connected transistors $Q_1$ and $Q_2$ hold the base of $Q_3$ at two base–emitter drops above ground. $Q_3$ uses one of those drops for its own $V_{BE}$, so the other appears across the 700-Ω emitter resistor and sets $I_{OUT}$. Find $I_{IN}$, solve the KVL equation of the output loop, and then compute the small-signal output resistance of $Q_3$ with its emitter degeneration.

### Step 1 — Input current

All transistors are identical and operate in the forward-active region. Neglecting base currents (and the negligible DC Early effect on $Q_1$ and $Q_2$, where $V_{CE}=V_{BE}\ll V_A$), the 13.7-kΩ resistor carries $I_{IN}=I_{C1}=I_{C2}$ through $Q_2$ and $Q_1$ in series:

$$
I_{IN}=\frac{15\ \mathrm V-2V_{BE}}{13.7\ \mathrm{k\Omega}},\qquad V_{BE}=V_T\ln\frac{I_{IN}}{I_S}.
$$

Starting from $V_{BE}^{(0)}=0.7\ \mathrm V$ gives $I_{IN}^{(0)}=(15\ \mathrm V-1.4\ \mathrm V)/13.7\ \mathrm{k\Omega}=0.993\ \mathrm{mA}$. Iterating to convergence gives $V_{BE}=(26\ \mathrm{mV})\ln(0.9961\ \mathrm{mA}/5\times10^{-15}\ \mathrm A)=0.6765\ \mathrm V$ ($\approx 0.676\ \mathrm V$, $2V_{BE}=1.353\ \mathrm V$) and

$$
I_{IN}=\frac{15\ \mathrm V-1.3529\ \mathrm V}{13.7\ \mathrm{k\Omega}}=0.9961\ \mathrm{mA}\approx 0.996\ \mathrm{mA}.
$$

### Step 2 — Output current

Writing KVL from the base of $Q_3$ to ground, through the diode stack on one side and through $Q_3$ and $R_E=700\ \Omega$ on the other (neglecting base currents, so $I_{E3}\approx I_{C3}=I_{OUT}$), gives

$$
2V_{BE}(I_{IN})=V_{BE3}(I_{OUT})+I_{OUT}R_E
\quad\Rightarrow\quad
I_{OUT}R_E=V_{BE}(I_{IN})+V_T\ln\frac{I_{IN}}{I_{OUT}} .
$$

Because $I_{OUT}\approx I_{IN}$, the logarithmic term is small. Taking $V_{BE3}\approx V_{BE}(I_{IN})$ as a first guess gives $I_{OUT}^{(0)}=0.6765\ \mathrm V/700\ \Omega=0.9664\ \mathrm{mA}$ ($\approx 0.966\ \mathrm{mA}$). Substituting this estimate into the right-hand side yields

$$
I_{OUT}^{(1)}=\frac{0.6765\ \mathrm V+(26\ \mathrm{mV})\ln(0.9961/0.9664)}{700\ \Omega}=\frac{0.6772\ \mathrm V}{700\ \Omega}=0.9675\ \mathrm{mA},
$$

and one more pass confirms convergence at $I_{OUT}=0.9675\ \mathrm{mA}\approx 0.967\ \mathrm{mA}$ ($\approx 0.97\ \mathrm{mA}$, with $V_{BE3}=0.6757\ \mathrm V$).

If the emitter current $(\beta_F+1)I_{OUT}/\beta_F$ is kept in $R_E$, the result is $0.963\ \mathrm{mA}$ (and keeping all base currents gives $0.962\ \mathrm{mA}$). Taking $V_{BE}=0.7\ \mathrm V$ for all three transistors ($Q_1$, $Q_2$, and $Q_3$) gives $I_{IN}=0.993\ \mathrm{mA}$ and $I_{OUT}=0.7\ \mathrm V/700\ \Omega=1.00\ \mathrm{mA}$.

### Step 3 — Small-signal parameters

Evaluating the hybrid-$\pi$ parameters of $Q_3$ from the unrounded $I_{OUT}=0.9675\ \mathrm{mA}$ (with $r_b=0$ and $r_\mu\to\infty$):

$$
g_{m3}=\frac{I_{OUT}}{V_T}=\frac{0.9675\ \mathrm{mA}}{26\ \mathrm{mV}}=37.21\ \mathrm{mA/V},\qquad
r_{\pi3}=\frac{\beta_0}{g_{m3}}=5.375\ \mathrm{k\Omega},\qquad
r_{o3}=\frac{V_A}{I_{OUT}}=\frac{130\ \mathrm V}{0.9675\ \mathrm{mA}}=134.4\ \mathrm{k\Omega}.
$$

At the base of $Q_3$, the two diode-connected transistors $Q_1$ and $Q_2$ carry $I_{IN}=0.9961\ \mathrm{mA}$, giving $g_{m1}=g_{m2}=I_{IN}/V_T=38.31\ \mathrm{mA/V}$ and a small-signal resistance per diode of $r_d=(1/g_{m1})\|r_{\pi1}\|r_{o1}=25.97\ \Omega\approx 1/g_{m1}=26.1\ \Omega$. In parallel with $13.7\ \mathrm{k\Omega}$, the Thévenin base resistance is

$$
R_B=(2r_d)\,\|\,13.7\ \mathrm{k\Omega}=51.7\ \Omega\approx\left(\frac{2}{g_{m1}}\right)\|\,13.7\ \mathrm{k\Omega}=52.0\ \Omega\approx 52\ \Omega.
$$

### Step 4 — Output resistance

Apply a small-signal test voltage $v_t$ to the collector of $Q_3$ and let $i_t$ be the test current entering the collector. Because $Q_3$ is a three-terminal device whose emitter connects to ground through $R_E$ and whose base connects to ground through $R_B$, KCL on the transistor supernode forces the entire test current $i_t$ to return to ground through $R_E$ in parallel with $(r_{\pi3}+R_B)$:

$$
v_e = i_t\left[R_E\,\|\,(r_{\pi3}+R_B)\right] = i_t\,\frac{R_E(r_{\pi3}+R_B)}{r_{\pi3}+R_E+R_B}.
$$

Voltage division between $r_{\pi3}$ and $R_B$ gives the base–emitter voltage:

$$
v_{be3} = v_b - v_e = -v_e\,\frac{r_{\pi3}}{r_{\pi3}+R_B}.
$$

By KCL at the collector, $i_t = g_{m3}v_{be3} + i_{r_{o3}}$. Because $v_{be3}$ is negative, the controlled current source pulls current upward out of the collector, increasing the downward current through $r_{o3}$ to

$$
i_{r_{o3}} = i_t - g_{m3}v_{be3} = i_t + g_{m3}v_e\,\frac{r_{\pi3}}{r_{\pi3}+R_B}.
$$

Therefore $v_t = v_e + i_{r_{o3}}r_{o3}$, and substituting $v_e$ yields the exact output resistance:

$$
R_o = \frac{v_t}{i_t} = R_E\,\|\,(r_{\pi3}+R_B) + r_{o3}\left[1+\frac{g_{m3}R_Er_{\pi3}}{r_{\pi3}+R_E+R_B}\right].
$$

Since $R_E\|(r_{\pi3}+R_B)=620\ \Omega$ is negligible compared with $r_{o3}(1+\cdots)$, dropping that additive term gives the standard degenerated-output resistance expression, which simplifies further when $R_B\ll r_{\pi3}$:

$$
R_o \approx r_{o3}\left[1+\frac{g_{m3}R_Er_{\pi3}}{r_{\pi3}+R_E+R_B}\right] \approx r_{o3}\left[1+g_{m3}\left(R_E\,\|\,r_{\pi3}\right)\right]\quad(R_B\ll r_{\pi3}).
$$

Evaluating the exact expression with $R_B=51.7\ \Omega$ (and unrounded intermediates):

$$
R_o = 620\ \Omega + (134.4\ \mathrm{k\Omega})\left[1+\frac{(37.21\ \mathrm{mA/V})(700\ \Omega)(5.375\ \mathrm{k\Omega})}{5.375\ \mathrm{k\Omega}+700\ \Omega+51.7\ \Omega}\right] = 620\ \Omega + (134.4\ \mathrm{k\Omega})(23.85) = 3.21\ \mathrm{M\Omega}\approx 3.2\ \mathrm{M\Omega}.
$$

Neglecting $R_B$ gives $R_E\|r_{\pi3}=700\ \Omega\,\|\,5.375\ \mathrm{k\Omega}=619.3\ \Omega$ and

$$
R_o \approx (134.4\ \mathrm{k\Omega})\left[1+(37.21\ \mathrm{mA/V})(619.3\ \Omega)\right] = (134.4\ \mathrm{k\Omega})(24.05) = 3.23\ \mathrm{M\Omega}\approx 3.2\ \mathrm{M\Omega}.
$$

Including $R_B\approx 52\ \Omega$ lowers $R_o$ by only $0.8\%$ ($3.23\ \mathrm{M\Omega}\to 3.21\ \mathrm{M\Omega}$). Part of the emitter signal current returns through the base ($r_{\pi3}+R_B$), which is why $R_E\|r_{\pi3}$ (not $R_E$) multiplies $g_{m3}$; using $R_E$ alone would overestimate $R_o$ as $134.4\ \mathrm{k\Omega}[1+(37.21\ \mathrm{mA/V})(700\ \Omega)]\approx 3.63\ \mathrm{M\Omega}\approx 3.6\ \mathrm{M\Omega}$.
