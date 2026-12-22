# Detailed solution - G027

Differentiate the active-region drain current of the chapter's piecewise velocity-saturation model with respect to $V_{GS}$ (holding $V_{DS}$ fixed, with $\lambda=0$), and compare with the square-law transconductance $g_{m0}$. Both scale linearly with $C_{ox}$, which here grows as $1/L$ because $t_{ox}=L/50$; consequently, their ratio depends only on the dimensionless parameter $x=V_{ov}/(\mathcal E_c L)$, which determines the 10% accuracy boundary.

### Step 1 — Active-region current with velocity saturation

Let $V_{ov}=V_{GS}-V_t$, $K=\tfrac{1}{2}\mu_n C_{ox}(W/L)$, and $V_c=\mathcal E_c L$. Use the chapter's piecewise velocity–field model:

$$
v_d(\mathcal E)=
\begin{cases}
\dfrac{\mu_n\mathcal E}{1+\mathcal E/\mathcal E_c}, & 0\le\mathcal E\le\mathcal E_c,\\[6pt]
v_{scl}=\dfrac{\mu_n\mathcal E_c}{2}, & \mathcal E\ge\mathcal E_c.
\end{cases}
$$

Integrating $I_D=WC_{ox}[V_{ov}-V(y)]v_d(y)$ along the channel on the low-field branch gives the triode current

$$
I_D=\frac{K\left(2V_{ov}V_{DS}-V_{DS}^2\right)}{1+V_{DS}/V_c}.
$$

The drain end reaches $\mathcal E=\mathcal E_c$ first because its inversion charge is smallest. Setting the local drain current $I_{D(act)}=WC_{ox}(V_{ov}-V_{DS(act)})v_{scl}=KV_c(V_{ov}-V_{DS(act)})$ equal to the integrated expression at $V_{DS}=V_{DS(act)}$ yields the active-region onset and drain current ($\lambda=0$):

$$
V_{DS(act)}=\frac{V_c V_{ov}}{V_c+V_{ov}},\qquad
I_D=\frac{K V_{ov}^2}{1+V_{ov}/V_c}.
$$

### Step 2 — Transconductance with and without velocity saturation

Define $x=V_{ov}/V_c=V_{ov}/(\mathcal E_c L)$. Holding $V_t$ and $L$ fixed, differentiate $I_D=K V_{ov}^2/(1+V_{ov}/V_c)$ with respect to $V_{ov}$ using the quotient rule:

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{dI_D}{dV_{ov}}
=K\frac{2V_{ov}(1+x)-V_{ov}^2(1/V_c)}{(1+x)^2}
=2K V_{ov}\frac{1+x/2}{(1+x)^2}
=\mu_n C_{ox}\frac{W}{L}V_{ov}\,\frac{1+x/2}{(1+x)^2}.
$$

Without velocity saturation, $I_{D0}=KV_{ov}^2$, so $g_{m0}=\mu_n C_{ox}(W/L)V_{ov}$. The transconductance ratio is therefore

$$
\frac{g_m}{g_{m0}}
=\frac{1+x/2}{(1+x)^2}
\approx 1-\frac{3}{2}x
=1-\frac{3}{2}\frac{V_{ov}}{\mathcal E_c L}\quad(x\ll 1),
$$

which is independent of $C_{ox}$. Because $t_{ox}=L/50$, the oxide capacitance per unit area is $C_{ox}=\epsilon_{ox}/t_{ox}=50\epsilon_{ox}/L$, so $g_{m0}\propto C_{ox}/L\propto 1/L^2$.

### Step 3 — Numerical values

Use the standard $\mathrm{SiO_2}$ permittivity $\epsilon_{ox}=3.9\epsilon_0\approx 3.453\times10^{-11}\ \mathrm{F/m}$ and convert mobility to SI units: $\mu_n=450\ \mathrm{cm^2/(V\cdot s)}=0.045\ \mathrm{m^2/(V\cdot s)}$.

As a representative evaluation at $L=1\ \mu\mathrm m$: $t_{ox}=L/50=0.02\ \mu\mathrm m=200\ \text{\AA}$,

$$
C_{ox}=\frac{50(3.453\times10^{-11}\ \mathrm{F/m})}{1\times10^{-6}\ \mathrm m}=1.727\times10^{-3}\ \mathrm{F/m^2},\qquad
\mu_n C_{ox}=(0.045)(1.727\times10^{-3})=77.7\ \mu\mathrm{A/V^2},
$$

$$
V_c=\mathcal E_c L=(1.5\times10^6\ \mathrm{V/m})(1\times10^{-6}\ \mathrm m)=1.50\ \mathrm V,\qquad
x=\frac{0.1\ \mathrm V}{1.50\ \mathrm V}=0.06667.
$$

Substituting into the Step 2 formulas gives

$$
\begin{aligned}
g_{m0}&=(77.70\ \mu\mathrm{A/V^2})\left(\frac{10\ \mu\mathrm m}{1\ \mu\mathrm m}\right)(0.1\ \mathrm V)=77.7\ \mu\mathrm S,\\
g_m&=g_{m0}\frac{1+0.06667/2}{(1+0.06667)^2}=(77.70\ \mu\mathrm S)(0.9082)=70.6\ \mu\mathrm S.
\end{aligned}
$$

Repeating across $L$ from $10\ \mu\mathrm m$ down to $0.4\ \mu\mathrm m$:

| $L$ ($\mu\mathrm m$) | $t_{ox}$ ($\text{\AA}$) | $\mu_n C_{ox}$ ($\mu\mathrm{A/V^2}$) | $g_m$ ($\mu\mathrm S$) | $g_{m0}$ ($\mu\mathrm S$) | $g_{m0}/g_m - 1$ |
|---|---|---|---|---|---|
| 10 | 2000 | 7.77 | 0.769 | 0.777 | 1.0% |
| 5 | 1000 | 15.5 | 3.05 | 3.11 | 2.0% |
| 2 | 400 | 38.8 | 18.5 | 19.4 | 5.0% |
| 1 | 200 | 77.7 | 70.6 | 77.7 | 10.1% |
| 0.8 | 160 | 97.1 | 108 | 121 | 12.7% |
| 0.5 | 100 | 155 | 258 | 311 | 20.4% |
| 0.4 | 80 | 194 | 386 | 486 | 25.6% |

### Step 4 — Channel-length range for 10% accuracy

The square-law model overestimates $g_m$, and the relative error grows as $L$ shrinks because $x=V_{ov}/(\mathcal E_c L)$ increases. Solving the quadratic equation from $g_m/g_{m0}=(1+x/2)/(1+x)^2$ gives the exact 10% boundary:

- Requiring $g_{m0}/g_m\le 1.10$ gives $(1+x)^2=1.10(1+x/2)$, or $x^2+1.45x-0.10=0$, whose positive root is $x=0.06596$, so
  $$
  L=\frac{V_{ov}}{\mathcal E_c x}=\frac{0.1\ \mathrm V}{(1.5\times10^6\ \mathrm{V/m})(0.06596)}=1.011\ \mu\mathrm m\approx 1.01\ \mu\mathrm m.
  $$
- Equivalently, requiring $g_m/g_{m0}\ge 0.90$ gives $0.90x^2+1.30x-0.10=0$, whose positive root is $x=0.07321$, giving $L\approx 0.91\ \mu\mathrm m$.

Therefore, the model without velocity saturation is accurate within 10% for $L\gtrsim 1\ \mu\mathrm m$ (down to $1.01\ \mu\mathrm m$ relative to $g_m$, or $0.91\ \mu\mathrm m$ relative to $g_{m0}$); at $L=0.4\ \mu\mathrm m$, it overestimates $g_m$ by 25.6% (about 26%).
