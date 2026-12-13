# Detailed solution - R282

### DC bias

Let $V_B$ be the gate–drain voltage of diode-connected $M_B$, whose source is grounded. $C_B$ blocks DC and $M_1$ gate leakage is neglected. A conducting $M_R$ carries zero DC current, so $V_X=V_B$ and $V_{DS,R}=0$. Thus $V_{GS,R}=V_G-V_B$ and $V_{GS,B}=V_{DS,B}=V_B$.

Define $K_j=\mu_j C_{d,j}(W/L)_j$, with $C_{d,j}$ the depletion-capacitance-per-area parameter in (5.64), for $j=B,R$. $V_T=kT/q$ is the thermal voltage. $V_{TH,j}$ is the effective threshold at each device's body bias.

### Zero-bias on-resistance

Expand (5.64) for $M_R$ about zero drain–source voltage. Use the DC gate–source voltage in the linear term, whose coefficient is the small-signal conductance.

$$1-e^{-V_{DS,R}/V_T}=\frac{V_{DS,R}}{V_T}
+O\left((V_{DS,R}/V_T)^2\right),\qquad
 I_{D,R}=K_RV_T e^{(V_G-V_B-V_{TH,R})/V_T}V_{DS,R}+O(V_{DS,R}^2).$$

$$R_{on,R}^{-1}=K_R V_T e^{(V_G-V_B-V_{TH,R})/V_T}.$$

### Transconductance and the relation

For $M_B$, differentiate only the gate exponential while holding $V_{DS,B}$ and body bias fixed, as required by the transconductance definition. $I_B$ is its DC current, so $g_{m,B}=I_B/V_T$ holds even when the drain factor differs from one.

$$g_{m,B}=\left.\frac{\partial I_B}{\partial V_{GS,B}}\right|_{V_{DS,B}}
=\frac{I_B}{V_T}
=K_BV_T e^{(V_B-V_{TH,B})/V_T}(1-e^{-V_B/V_T}).$$

$$R_{on,R}g_{m,B}
=\frac{K_B}{K_R}
 e^{(2V_B-V_G+V_{TH,R}-V_{TH,B})/V_T}
 (1-e^{-V_B/V_T}).$$

For $V_B\gg V_T$ the drain factor is approximately one. Equal $\mu C_d$ reduces $K_B/K_R$ to the aspect-ratio ratio. Equal effective thresholds remove the threshold difference in the exponent. The exponent vanishes when the overdrives are equal, at $V_G=2V_B+V_{TH,R}-V_{TH,B}$. This is $V_G=2V_B$ for equal thresholds.

### Example and bias sensitivity

For an example use the saturation approximation, equal $\mu C_d$, equal effective thresholds and $V_G=2V_B$. With $I_B=100\ \mathrm{nA}$, $V_T=26\ \mathrm{mV}$ and an aspect-ratio ratio of 10, $g_{m,B}=3.85\ \mu\mathrm S$ and $R_{on,R}=2.60\ \mathrm{M}\Omega$. Holding $V_B$, device parameters and thresholds fixed, lowering $V_G$ by 60 mV multiplies resistance by $e^{60/26}\approx10.05$. The size ratio controls the product. How $R_{on,R}$ alone responds to sizing $M_B$ depends on how $V_B$ and $V_G$ change with bias. Tracking $V_B$ with $V_G$ can stabilize the $M_R$ overdrive.
