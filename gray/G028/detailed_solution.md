# Detailed solution - G028

For an ideal square-law MOSFET in the active region, $\sqrt{I_D}$ is a straight line versus $V_{GS}$ above threshold, which is why Fig. 1.44*a* (for a long-channel device with $W=L=20\ \mu\mathrm m$ at $V_{DS}=5\ \mathrm V$) is plotted this way. Derive the active-region current of the $W=L=1\ \mu\mathrm m$ device using the chapter velocity-saturation gradual-channel model, evaluate $\sqrt{I_D}$ across $V_{GS}\in[0,5\ \mathrm V]$, and compare with the square-law line sharing the same $W/L=1$, $k'$, and $V_t$.

### Step 1 — Active-region current with velocity saturation

With $V_{SB}=0$, $V_t=V_{t0}=0.7\ \mathrm V$. Let $V_{ov}=V_{GS}-V_t$ and $K=\tfrac{k'}{2}(W/L)$. Below $V_t=0.7\ \mathrm V$, $I_D=0$ because subthreshold conduction is ignored. Above threshold, integrating $I_D=WC_{ox}[V_{ov}-V(y)]v_d(y)$ along the channel with the chapter drift-velocity model $v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$ (where $k'=\mu_n C_{ox}$) gives the triode current

$$
I_D=\frac{K\left(2V_{ov}V_{DS}-V_{DS}^2\right)}{1+V_{DS}/(\mathcal E_c L)}.
$$

Setting $dI_D/dV_{DS}=0$ gives $V_{DS}^2/(\mathcal E_c L)+2V_{DS}-2V_{ov}=0$, whose positive root is the saturation onset voltage, and substituting back gives the active-region current ($\lambda=0$):

$$
V_{DS(act)}=\mathcal E_c L\left(\sqrt{1+\frac{2V_{ov}}{\mathcal E_c L}}-1\right),\qquad
I_D=K V_{DS(act)}^2.
$$

For $L=1\ \mu\mathrm m$ and $\mathcal E_c=1.5\times10^6\ \mathrm{V/m}$, $\mathcal E_c L=1.50\ \mathrm V$. At the top of the sweep $V_{GS}=5\ \mathrm V$ ($V_{ov}=4.3\ \mathrm V$),

$$
V_{DS(act)}=(1.50\ \mathrm V)\left(\sqrt{1+\frac{2(4.3\ \mathrm V)}{1.50\ \mathrm V}}-1\right)=2.39\ \mathrm V<V_{DS}=5\ \mathrm V.
$$

Since $V_{DS(act)}$ grows monotonically with $V_{ov}$, the transistor operates in the active region for all $0.7\ \mathrm V<V_{GS}\le 5\ \mathrm V$.

### Step 2 — $\sqrt{I_D}$ for the short-channel and square-law models

With $k'=54\ \mu\mathrm{A/V^2}$ and $W/L=1$, $K=\tfrac{1}{2}(54\ \mu\mathrm{A/V^2})(1)=27\ \mu\mathrm{A/V^2}$, so $\sqrt{K}=\sqrt{27}\approx 5.20\ \sqrt{\mu\mathrm A}/\mathrm V$. For $V_{GS}>0.7\ \mathrm V$:

$$
\sqrt{I_D}=\left(5.20\ \frac{\sqrt{\mu\mathrm A}}{\mathrm V}\right)V_{DS(act)}\quad\text{(velocity saturation)},\qquad
\sqrt{I_D}=\left(5.20\ \frac{\sqrt{\mu\mathrm A}}{\mathrm V}\right)V_{ov}\quad\text{(square law)}.
$$

The square-law line matches the long-channel device of Fig. 1.44*a* ($W=20\ \mu\mathrm m$, $L=20\ \mu\mathrm m$, same $W/L=1$, $V_{DS}=5\ \mathrm V$, $V_t=0.7\ \mathrm V$), where $\mathcal E_c L=30\ \mathrm V\gg V_{ov}$ makes velocity saturation negligible.

As a representative evaluation at $V_{GS}=3\ \mathrm V$ ($V_{ov}=2.3\ \mathrm V$):

$$
V_{DS(act)}=(1.50\ \mathrm V)\left(\sqrt{1+\frac{2(2.3\ \mathrm V)}{1.50\ \mathrm V}}-1\right)=1.525\ \mathrm V,
$$

$$
\sqrt{I_D}=(5.196\ \sqrt{\mu\mathrm A}/\mathrm V)(1.525\ \mathrm V)=7.92\ \sqrt{\mu\mathrm A}\quad(I_D=62.8\ \mu\mathrm A),
$$

compared with $(5.196)(2.3)=11.95\ \sqrt{\mu\mathrm A}$ on the square-law line. Evaluating across $V_{GS}\in[1,5\ \mathrm V]$:

| $V_{GS}$ (V) | 1.0 | 1.5 | 2.0 | 3.0 | 4.0 | 5.0 |
|---|---|---|---|---|---|---|
| $\sqrt{I_D}$, $1\ \mu\mathrm m$ device ($\sqrt{\mu\mathrm A}$) | 1.43 | 3.41 | 5.09 | 7.92 | 10.3 | 12.4 |
| $\sqrt{I_D}$, square-law line ($\sqrt{\mu\mathrm A}$) | 1.56 | 4.16 | 6.76 | 11.95 | 17.1 | 22.3 |
| $I_D$, $1\ \mu\mathrm m$ device ($\mu\mathrm A$) | 2.04 | 11.6 | 25.9 | 62.8 | 106 | 155 |

### Step 3 — Slope and concavity of the short-channel curve

Differentiating $\sqrt{I_D}=\sqrt{K}\,V_{DS(act)}$ with respect to $V_{GS}$ using $dV_{DS(act)}/dV_{ov}=1/\sqrt{1+2V_{ov}/(\mathcal E_c L)}$ gives

$$
\frac{d\sqrt{I_D}}{dV_{GS}}=\frac{5.20\ \sqrt{\mu\mathrm A}/\mathrm V}{\sqrt{1+2V_{ov}/(\mathcal E_c L)}}.
$$

At threshold ($V_{ov}=0^+$), the slope equals the square-law slope $5.20\ \sqrt{\mu\mathrm A}/\mathrm V$ (creating a sharp corner from the zero-current cutoff segment). As $V_{ov}$ increases, the slope decreases monotonically—falling to $3.40\ \sqrt{\mu\mathrm A}/\mathrm V$ at $V_{ov}=1\ \mathrm V$ and $2.00\ \sqrt{\mu\mathrm A}/\mathrm V$ at $V_{ov}=4.3\ \mathrm V$ ($V_{GS}=5\ \mathrm V$)—so the curve is strictly concave downward ($d^2\sqrt{I_D}/dV_{GS}^2<0$).

### Step 4 — Plot and comparison with Fig. 1.44*a*

![Comparison of sqrt(ID) versus VGS for the W = L = 1 um NMOS with velocity saturation (solid) and the square-law line of Fig. 1.44(a) (dashed)](/q/G028/solution-curves.svg)

Both curves are zero below $V_t=0.7\ \mathrm V$ and depart from $V_{GS}=0.7\ \mathrm V$ with the same initial slope, but at large $V_{GS}$ the $1\ \mu\mathrm m$ curve drops far below the straight line of Fig. 1.44*a* ($12.4$ vs. $22.3\ \sqrt{\mu\mathrm A}$ at $5\ \mathrm V$, i.e., $155\ \mu\mathrm A$ vs. $499\ \mu\mathrm A$). The main difference is velocity saturation: with $\mathcal E_c L=1.50\ \mathrm V$ comparable to $V_{ov}$, carriers near the drain approach their saturated velocity, so $I_D$ grows more slowly than $V_{ov}^2$ and tends toward linear in $V_{ov}$ ($\sqrt{I_D}\propto\sqrt{V_{ov}}$). Consequently, fitting a straight line to the short-channel curve would underestimate $k'$ and shift the extrapolated threshold voltage.
