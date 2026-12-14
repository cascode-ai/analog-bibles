# Detailed solution - G027

Differentiate the active-region drain current of the velocity-saturated gradual-channel model with respect to $V_{GS}$ (holding $V_{DS}$ fixed, with $\lambda=0$), and compare with the square-law transconductance $g_{m0}$. Both scale linearly with $C_{ox}$, which here grows as $1/L$ because $t_{ox}=L/50$; consequently, their ratio depends only on the dimensionless parameter $V_{ov}/(\mathcal E_c L)$, which determines the 10% accuracy boundary.

### Step 1 — Active-region current with velocity saturation

Let $V_{ov}=V_{GS}-V_t$. Integrating $I_D=WC_{ox}[V_{ov}-V(y)]v_d(y)$ along the channel using the chapter drift-velocity model $v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$ gives the triode current

$$
I_D=\frac{\tfrac{1}{2}\mu_n C_{ox}\tfrac{W}{L}\left(2V_{ov}V_{DS}-V_{DS}^2\right)}{1+V_{DS}/(\mathcal E_c L)}.
$$

Its peak ($dI_D/dV_{DS}=0$), which gives the active-region current for $\lambda=0$, occurs at

$$
V_{DS(act)}=\mathcal E_c L\left(\sqrt{1+u}-1\right),\qquad u=\frac{2V_{ov}}{\mathcal E_c L},\qquad
I_D=\frac{1}{2}\mu_n C_{ox}\frac{W}{L}V_{DS(act)}^2.
$$

### Step 2 — Transconductance with and without velocity saturation

Holding $V_t$ and $L$ fixed, differentiate $V_{DS(act)}$ with respect to $V_{ov}$:

$$
\frac{dV_{DS(act)}}{dV_{ov}}
=\mathcal E_c L\cdot\frac{1}{2\sqrt{1+u}}\cdot\frac{2}{\mathcal E_c L}
=\frac{1}{\sqrt{1+u}}.
$$

Applying the chain rule to $I_D=\tfrac{1}{2}\mu_n C_{ox}(W/L)V_{DS(act)}^2$ yields

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{dI_D}{dV_{ov}}
=\mu_n C_{ox}\frac{W}{L}V_{DS(act)}\frac{dV_{DS(act)}}{dV_{ov}}
=WC_{ox}\mu_n\mathcal E_c\,\frac{\sqrt{1+u}-1}{\sqrt{1+u}}.
$$

Without velocity saturation, $I_{D0}=\tfrac{1}{2}\mu_n C_{ox}(W/L)V_{ov}^2$, so $g_{m0}=\mu_n C_{ox}(W/L)V_{ov}$. Using $u=(\sqrt{1+u}-1)(\sqrt{1+u}+1)$, the transconductance ratio simplifies to

$$
\frac{g_m}{g_{m0}}
=\frac{2}{u}\cdot\frac{\sqrt{1+u}-1}{\sqrt{1+u}}
=\frac{2}{\sqrt{1+u}\left(\sqrt{1+u}+1\right)}
\approx 1-\frac{3}{2}\frac{V_{ov}}{\mathcal E_c L}\quad(u\ll 1),
$$

which is independent of $C_{ox}$. Because $t_{ox}=L/50$, the oxide capacitance per unit area is $C_{ox}=\epsilon_{ox}/t_{ox}=50\epsilon_{ox}/L$, so $g_{m0}\propto C_{ox}/L\propto 1/L^2$.

### Step 3 — Numerical values

Use the standard $\mathrm{SiO_2}$ permittivity $\epsilon_{ox}=3.9\epsilon_0\approx 3.45\times10^{-11}\ \mathrm{F/m}$ and convert mobility to SI units: $\mu_n=450\ \mathrm{cm^2/(V\cdot s)}=0.045\ \mathrm{m^2/(V\cdot s)}$.

As a representative evaluation at $L=1\ \mu\mathrm m$: $t_{ox}=L/50=0.02\ \mu\mathrm m=200\ \text{\AA}$,

$$
C_{ox}=\frac{50(3.45\times10^{-11}\ \mathrm{F/m})}{1\times10^{-6}\ \mathrm m}=1.725\times10^{-3}\ \mathrm{F/m^2},\qquad
\mu_n C_{ox}=(0.045)(1.725\times10^{-3})=77.6\ \mu\mathrm{A/V^2},
$$

$$
\mathcal E_c L=(1.5\times10^6\ \mathrm{V/m})(1\times10^{-6}\ \mathrm m)=1.50\ \mathrm V,\qquad
u=\frac{2(0.1\ \mathrm V)}{1.50\ \mathrm V}=0.1333.
$$

Substituting into the Step 2 formulas gives

$$
\begin{aligned}
g_{m0}&=(77.63\ \mu\mathrm{A/V^2})\left(\frac{10\ \mu\mathrm m}{1\ \mu\mathrm m}\right)(0.1\ \mathrm V)=77.6\ \mu\mathrm S,\\
g_m&=(10\times10^{-6}\ \mathrm m)(1.725\times10^{-3}\ \mathrm{F/m^2})(0.045\ \mathrm{m^2/(V\cdot s)})(1.5\times10^6\ \mathrm{V/m})\frac{\sqrt{1.1333}-1}{\sqrt{1.1333}}=70.6\ \mu\mathrm S.
\end{aligned}
$$

Repeating across $L$ from $10\ \mu\mathrm m$ down to $0.4\ \mu\mathrm m$:

| $L$ ($\mu\mathrm m$) | $t_{ox}$ ($\text{\AA}$) | $\mu_n C_{ox}$ ($\mu\mathrm{A/V^2}$) | $g_m$ ($\mu\mathrm S$) | $g_{m0}$ ($\mu\mathrm S$) | $g_{m0}/g_m - 1$ |
|---|---|---|---|---|---|
| 10 | 2000 | 7.76 | 0.769 | 0.776 | 1.0% |
| 5 | 1000 | 15.5 | 3.04 | 3.11 | 2.0% |
| 2 | 400 | 38.8 | 18.5 | 19.4 | 5.0% |
| 1 | 200 | 77.6 | 70.6 | 77.6 | 9.9% |
| 0.8 | 160 | 97.0 | 108 | 121 | 12% |
| 0.5 | 100 | 155 | 260 | 311 | 20% |
| 0.4 | 80 | 194 | 390 | 485 | 24% |

### Step 4 — Channel-length range for 10% accuracy

The square-law model overestimates $g_m$, and the relative error increases as $L$ shrinks because $u=2V_{ov}/(\mathcal E_c L)$ grows. Letting $s=\sqrt{1+u}>1$, the simplified ratio $g_m/g_{m0}=2/[s(s+1)]$ allows solving the 10% boundary directly:

- Requiring $g_{m0}/g_m\le 1.10$ gives $s(s+1)=2.20$, so $s=\tfrac{-1+\sqrt{9.80}}{2}=1.0652$, $u=s^2-1=0.1348$, and
  $$
  L=\frac{2V_{ov}}{\mathcal E_c u}=\frac{0.2\ \mathrm V}{(1.5\times10^6\ \mathrm{V/m})(0.1348)}=0.989\ \mu\mathrm m\approx 0.99\ \mu\mathrm m.
  $$
- Equivalently, requiring $g_m/g_{m0}\ge 0.90$ gives $s(s+1)=2/0.90=2.222$, $s=1.0723$, $u=0.1499$, and $L\approx 0.89\ \mu\mathrm m$.

Therefore, the model without velocity saturation is accurate within 10% for $L\gtrsim 1\ \mu\mathrm m$ (down to $0.99\ \mu\mathrm m$ relative to $g_m$, or $0.89\ \mu\mathrm m$ relative to $g_{m0}$); at $L=0.4\ \mu\mathrm m$, it overestimates $g_m$ by 24%.
