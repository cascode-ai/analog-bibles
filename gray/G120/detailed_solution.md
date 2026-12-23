# Detailed solution - G120

Graphically, the minimum load is the one whose load line through the quiescent point just touches the 0.2 W hyperbola; a smaller $R_L$ gives a steeper line that crosses above it. Since a straight load line is tangent to a constant-power hyperbola at its midpoint, the tangency condition is simply that the dissipation at the midpoint equals 0.2 W. Solve this for $R_L$ and check that the tangency point is reachable within the saturation and base-drive limits.

### Step 1 — Load line of $Q_1$

With $R_1=R_2=0$ and equal device areas (neglecting the base currents of the current mirror $Q_2, Q_3$), the bias current in $Q_2$ is

$$
I_Q=\frac{V_{CC}-V_{BE(\text{on})}}{R_3}=\frac{15\ \mathrm V-0.7\ \mathrm V}{5\ \mathrm{k\Omega}}=2.86\ \mathrm{mA}.
$$

Since $Q_1$'s collector is at $+V_{CC}$ and its emitter is at $V_o$, we have $V_{ce1}=V_{CC}-V_o$. Applying KCL at the output node and neglecting $Q_1$'s base current ($I_{c1}\approx I_{e1}$, valid to within 1% for $\beta_F=100$) gives $I_{c1}=I_Q+V_o/R_L$. Eliminating $V_o$ yields the load line of $Q_1$:

$$
V_{ce1}=V_{CC}-(I_{c1}-I_Q)R_L,
$$

a straight line through the quiescent point $Q\,(15\ \mathrm V,\ 2.86\ \mathrm{mA})$ with intercepts

$$
V_0=V_{CC}+I_QR_L,\qquad I_0=I_Q+\frac{V_{CC}}{R_L}.
$$

### Step 2 — Tangency condition

Along any straight load line $\frac{V_{ce1}}{V_0}+\frac{I_{c1}}{I_0}=1$, the product $I_{c1}V_{ce1}$ peaks at the midpoint $(V_0/2,\ I_0/2)$, where its slope matches the hyperbola and the dissipation equals $V_0I_0/4$. Setting this peak equal to the allowable instantaneous dissipation gives

$$
P_{\max}=\frac{V_0I_0}{4}=\frac{(V_{CC}+I_QR_L)^2}{4R_L}=0.2\ \mathrm W.
$$

Multiplying out gives a quadratic in $R_L$:

$$
I_Q^2R_L^2+\left(2V_{CC}I_Q-4P_{\max}\right)R_L+V_{CC}^2=0,
$$
$$
(8.18\times10^{-6}\ \mathrm{A^2})R_L^2-(0.7142\ \mathrm W)R_L+225\ \mathrm{V^2}=0,
$$

whose roots (computed from unrounded $I_Q=2.86\ \mathrm{mA}$) are $R_L=316.2\ \Omega\approx316\ \Omega$ and $R_L\approx87.0\ \mathrm{k\Omega}$. (If $I_{e1}=\frac{\beta_F+1}{\beta_F}I_{c1}=1.01I_{c1}$ is retained in KCL, the smaller root shifts only slightly to $312.7\ \Omega\approx313\ \Omega$.)

### Step 3 — Choose the root and check reachability

For the large root ($R_L\approx87.0\ \mathrm{k\Omega}$), the midpoint would lie at $V_0/2\approx131.9\ \mathrm V$, i.e., $V_o=V_{CC}-V_0/2\approx-117\ \mathrm V$, far beyond the $-V_{CC}+V_{CE(\text{sat})}=-14.8\ \mathrm V$ limit set by $Q_2$ saturation. On the reachable segment ($V_o\ge-14.8\ \mathrm V$, $V_{ce1}\le29.8\ \mathrm V$), the dissipation peaks at $V_o=-14.8\ \mathrm V$ with $P\approx80\ \mathrm{mW}$ (and even as $R_L\to\infty$, the maximum is $29.8\ \mathrm V\times2.86\ \mathrm{mA}\approx85\ \mathrm{mW}$). Thus the $87.0\ \mathrm{k\Omega}$ root is irrelevant.

For $R_L=316.2\ \Omega$:

$$
V_0=15\ \mathrm V+(2.86\ \mathrm{mA})(316.2\ \Omega)=15.90\ \mathrm V,\qquad I_0=2.86\ \mathrm{mA}+\frac{15\ \mathrm V}{316.2\ \Omega}=50.30\ \mathrm{mA}.
$$

The tangency point (midpoint) is $V_{ce1}=7.95\ \mathrm V$, $I_{c1}=25.15\ \mathrm{mA}\approx25.2\ \mathrm{mA}$ ($V_o=+7.05\ \mathrm V$). This current is within the drive limit $\beta_F(0.3\ \mathrm{mA})=30\ \mathrm{mA}$, and $V_o$ is well within the saturation bounds ($-14.8\ \mathrm V\le V_o\le+14.8\ \mathrm V$), so the point is reachable and $Q_1$'s dissipation does reach $0.2\ \mathrm W$.

The minimum allowable load is **$R_L\approx316\ \Omega$**. Any smaller $R_L$ gives a steeper load line through $Q$ whose reachable segment crosses above the $0.2\ \mathrm W$ hyperbola: for $262.5\ \Omega\le R_L<316\ \Omega$ the midpoint itself stays within $I_{c1}\le30\ \mathrm{mA}$ and exceeds $0.2\ \mathrm W$, while for $R_L<262.5\ \Omega$ the midpoint lies above the $30\ \mathrm{mA}$ drive limit, yet the reachable segment up to $30\ \mathrm{mA}$ still exceeds $0.2\ \mathrm W$ (already above $0.2\ \mathrm W$ at $I_{c1}=25.2\ \mathrm{mA}$ and reaching up to $0.45\ \mathrm W$ at $R_L=0$). Neglecting $I_Q$ (taking $P_{\max}=V_{CC}^2/(4R_L)$) would give the cruder value $281\ \Omega$.
