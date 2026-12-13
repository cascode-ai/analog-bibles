# Golden Solution - R282

## Reference answer

Let $V_B$ be the gate–drain voltage of diode-connected $M_B$, whose source is grounded. $C_B$ blocks DC and $M_1$ gate leakage is neglected. A conducting $M_R$ carries zero DC current, so $V_X=V_B$ and $V_{DS,R}=0$. Thus $V_{GS,R}=V_G-V_B$ and $V_{GS,B}=V_{DS,B}=V_B$.

Define $K_j=\mu_j C_{d,j}(W/L)_j$, with $C_{d,j}$ the depletion-capacitance-per-area parameter in (5.64), for $j=B,R$. $V_T=kT/q$ is the thermal voltage. $V_{TH,j}$ is the effective threshold at each device's body bias.

$$R_{on,R}^{-1}=K_R V_T e^{(V_G-V_B-V_{TH,R})/V_T}.$$

$$g_{m,B}=\left.\frac{\partial I_B}{\partial V_{GS,B}}\right|_{V_{DS,B}}
=\frac{I_B}{V_T}
=K_BV_T e^{(V_B-V_{TH,B})/V_T}(1-e^{-V_B/V_T}).$$

$$R_{on,R}g_{m,B}
=\frac{K_B}{K_R}
 e^{(2V_B-V_G+V_{TH,R}-V_{TH,B})/V_T}
 (1-e^{-V_B/V_T}).$$

For $V_B\gg V_T$ the drain factor is approximately one. Equal $\mu C_d$ reduces $K_B/K_R$ to the aspect-ratio ratio. Equal effective thresholds remove the threshold difference in the exponent. The exponent vanishes when the overdrives are equal, at $V_G=2V_B+V_{TH,R}-V_{TH,B}$. This is $V_G=2V_B$ for equal thresholds.

## Grading notes

+2: give the product with the device prefactors and overdrive difference, or an equivalent formula with its simplifying assumptions stated. +1: give only the correctly qualified aspect-ratio case. 0: obtain resistance and transconductance separately. −2: invert the aspect-ratio ratio, assert an unconditional reciprocal relation, or apply strong-inversion square law.
