# Detailed solution - A170

In the first-order cascode approximation ($g_{m2}r_{ds1}\gg 1$ and $R_{\mathrm{cascode}}\gg r_{ds3}$), the voltage gain is $-g_{m1}r_{ds3}$ because the effective transconductance is $G_m\approx g_{m1}$ and the load M3 dominates the output resistance. The added source lets M1 run at a larger current than M2 and M3, so $g_{m1}$ grows while $r_{ds3}$ does not change. Write the first-order gain with the separate currents, compare it with the original stage at $I_{D2}$, and then check how the drop in $r_{ds1}$ affects both the output resistance and the exact small-signal gain.

### Step 1 — Gain with the added current source

KCL at the M1–M2 node gives $I_{D1}=I_{D2}+I_{D4}$, so M2 and M3 carry $I_{D2}=I_{D1}-I_{D4}$. With $g_m=\sqrt{2K'(W/L)I_D}$ and $g_{ds}=\lambda I_D$, and with $R_{out}\approx r_{ds3}$ as before,

$$
A_v\approx-\frac{g_{m1}}{g_{ds3}}=-\frac{\sqrt{2K'_1(W_1/L_1)I_{D1}}}{\lambda_3(I_{D1}-I_{D4})}.
$$

The numerator follows M1's current, the denominator only M3's.

### Step 2 — Gain increase and the required current

The original amplifier has all currents equal to $I_{D2}$, i.e. $A_{v0}=-\sqrt{2K'_1(W_1/L_1)I_{D2}}/(\lambda_3I_{D2})$. With $I_{D2}$ held fixed, the ratio is

$$
\frac{A_v}{A_{v0}}=\sqrt{\frac{I_{D1}}{I_{D2}}}=\sqrt{1+\frac{I_{D4}}{I_{D2}}} .
$$

A factor of 10 requires $I_{D1}/I_{D2}=100$; with $I_{D2}=10\ \mu$A,

$$
I_{D1}=1\ \mathrm{mA},\qquad I_{D4}=I_{D1}-I_{D2}=99I_{D2}=990\ \mu\mathrm A .
$$

Because $g_m\propto\sqrt{I_D}$, a tenfold gain costs a hundredfold current in M1.

### Step 3 — Effect on the output resistance and exact gain

The output resistance is the load in parallel with the cascode branch:

$$
R_{out}=r_{ds3}\parallel R_{\mathrm{cascode}}, \qquad R_{\mathrm{cascode}}=r_{ds1}+r_{ds2}+g_{m2}r_{ds1}r_{ds2}.
$$

With $I_{D2}$ held fixed and $I_{D1}$ increased by $100\times$, $g_{m2}$, $r_{ds2}$, and $r_{ds3}=1/(\lambda_3I_{D2})$ are unchanged, while $r_{ds1}=1/(\lambda_1I_{D1})$ falls by $100\times$. Therefore, the cascode boosting term $g_{m2}r_{ds1}r_{ds2}$ drops by $100\times$: as long as $g_{m2}r_{ds1}\gg 1$ still holds, $R_{\mathrm{cascode}}$ drops by roughly the same factor of $100$, but once $g_{m2}r_{ds1}$ drops toward $1$, the constant $r_{ds2}$ term becomes comparable and $R_{\mathrm{cascode}}$ cannot fall below $r_{ds2}$. As long as $R_{\mathrm{cascode}}\gg r_{ds3}$, $R_{out}\approx r_{ds3}$ remains essentially unchanged; otherwise $R_{out}$ decreases. With $I_{D2}$ held at $10\ \mu\mathrm{A}$, the output resistance cannot increase.

To evaluate the realized gain accurately, however, $R_{out}$ alone is not enough because the lower $r_{ds1}$ also shunts signal current at node 1 and reduces the short-circuit transconductance $G_m$. Neglecting body effect, the exact small-signal gain is

$$
A_v=-G_m R_{out}=-g_{m1}\frac{r_{ds1}}{r_{ds1}+R_{s2}}\,r_{ds3},
$$

where

$$
G_m=g_{m1}\frac{g_{m2}+g_{ds2}}{g_{m2}+g_{ds2}+g_{ds1}},
\qquad
R_{s2}=\frac{r_{ds2}+r_{ds3}}{1+g_{m2}r_{ds2}}\approx\frac{1}{g_{m2}}+\frac{r_{ds3}}{g_{m2}r_{ds2}}.
$$

Physically, the small-signal drain current $g_{m1}v_{\mathrm{in}}$ splits at node 1 between $r_{ds1}$ to ground and the resistance $R_{s2}$ looking into the source of M2 ([Fig. 1]), and the fraction entering M2 flows out its drain into $r_{ds3}$. Thus, achieving nearly the full $10\times$ gain increase requires **both** $R_{\mathrm{cascode}}\gg r_{ds3}$ (so $R_{out}\approx r_{ds3}$) **and** $g_{m2}r_{ds1}\gg 1$ (so $G_m\approx g_{m1}$), equivalently $r_{ds1}\gg R_{s2}$. Any finite output resistance of the added current source $I_{D4}$ sits in parallel with $r_{ds1}$ and degrades both $R_{out}$ and $G_m$ further.

For example, take all $W/L=1$, $K'_n=110\ \mu\mathrm{A/V^2}$, $\lambda_1=\lambda_2=0.04\ \mathrm{V}^{-1}$, $\lambda_3=0.05\ \mathrm{V}^{-1}$, and $I_{D2}=10\ \mu\mathrm{A}$:
- Constant M2/M3 parameters: $g_{m2}=\sqrt{2(110\ \mu\mathrm{A/V^2})(1)(10\ \mu\mathrm{A})}=46.9\ \mu\mathrm{S}$ ($1/g_{m2}=21.3\ \mathrm{k}\Omega$), $r_{ds2}=2.50\ \mathrm{M}\Omega$, $r_{ds3}=2.00\ \mathrm{M}\Omega$, and $R_{s2}=(2.50+2.00)\ \mathrm{M}\Omega/(1+117.3)=38.1\ \mathrm{k}\Omega$.
- Baseline ($I_{D4}=0$, $I_{D1}=10\ \mu\mathrm{A}$): $g_{m1}=46.9\ \mu\mathrm{S}$, $r_{ds1}=2.50\ \mathrm{M}\Omega$, $g_{m2}r_{ds1}=117.3\gg 1$. Then $R_{\mathrm{cascode}}=2.50+2.50+293.2\approx 298\ \mathrm{M}\Omega$, $R_{out}=2.00\parallel 298=1.99\ \mathrm{M}\Omega$, $G_m/g_{m1}=0.992$, and $A_{v0}=-G_m R_{out}=-92.4$.
- With $I_{D4}=990\ \mu\mathrm{A}$ ($I_{D1}=1\ \mathrm{mA}$): $g_{m1}=469\ \mu\mathrm{S}$ ($10\times$), while $r_{ds1}$ falls $100\times$ to $25.0\ \mathrm{k}\Omega$. The boosting term $g_{m2}r_{ds1}r_{ds2}$ drops $100\times$ from $293\ \mathrm{M}\Omega$ to $2.93\ \mathrm{M}\Omega$, but with $r_{ds2}=2.50\ \mathrm{M}\Omega$ unchanged, $R_{\mathrm{cascode}}=0.025+2.50+2.93=5.46\ \mathrm{M}\Omega$ (down by $\approx 55\times$, not $100\times$), lowering $R_{out}$ from $1.99\ \mathrm{M}\Omega$ to $1.46\ \mathrm{M}\Omega$. At the same time, $g_{m2}r_{ds1}=1.17$ ($r_{ds1}=25.0\ \mathrm{k}\Omega$ is comparable to $1/g_{m2}=21.3\ \mathrm{k}\Omega$), so $G_m/g_{m1}$ drops from $0.992$ to $0.542$ (equivalently $r_{ds1}/(r_{ds1}+R_{s2})=25.0/(25.0+38.1)=0.397$). The exact gain rises from $-92.4$ to $-372$, an actual boost of only $372/92.4\approx 4.0\times$ ($4.03\times$) rather than $10\times$.

If the comparison is instead made at the same $I_{D1}$ (the original amplifier at 100 µA, with $I_{D2}$ then reduced to 10 µA by a 90-µA source), the ratio from Step 1 is $I_{D1}/I_{D2}=10$, giving $I_{D4}=90\ \mu\mathrm{A}$; in that reading the gain rises because $R_{out}\approx r_{ds3}=1/(\lambda_3I_{D2})$ rises tenfold.
