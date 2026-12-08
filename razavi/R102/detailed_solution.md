# Detailed solution - R102

### Device model

Use $|V_{THp}|=0.8\,\mathrm V$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1, with $V_{DD}=3\,\mathrm V$. Define the PMOS transconductance parameter $\beta_p=\mu_pC_{ox}(W/L)_2$. With source and bulk both tied to $V_{DD}$ ($V_{BS2}=0$), the Level 1 saturation drain current of $M_2$ for $V_{SD2}\ge V_{SG2}-|V_{THp}|>0$ is
$$|I_{D2}|=\frac{\beta_p}{2}\big(V_{SG2}-|V_{THp}|\big)^2(1+\lambda_p V_{SD2}),$$
and $|I_{D2}|=0$ for $V_{SG2}\le|V_{THp}|$.

### Apply the gate divider and KCL

The resistor current is $d/R$, with $d=3\,\mathrm V-V_X$ and $R=R_1+R_2$. Since the gate draws no DC current, the drop from the PMOS source to its gate is the drop across $R_1$, so $V_{SG2}=kd$ for $k=R_1/R$. Its source and bulk are at 3 V and $V_{SD2}=d$. When $kd>0.8$ V, $d\ge kd>kd-0.8\,\mathrm V$, satisfying the saturation criterion. Both the source-to-drain current of $M_2$ and the resistor current go into the test source. If $u=kd-0.8\,\mathrm V$, the balance gives
$$I_X=\frac dR+\frac{\beta_p}{2}[u]_+^2(1+\lambda_p d),\qquad [u]_+=\max(u,0).$$
$M_2$ turns off at $V_{X1}=3\,\mathrm V-(0.8\,\mathrm V)/k$ if $k\cdot3\,\mathrm V>0.8$ V. At equality it just touches threshold at $V_X=0$ and contributes zero current there and everywhere else.

### Check the slopes and endpoints

For $u>0$, differentiating with respect to $V_X$ gives
$$\frac{dI_X}{dV_X}=-\frac1R-\beta_pku(1+\lambda_p d)-\frac{\beta_p\lambda_p}{2}u^2.$$
The on-branch current is generally cubic in $V_X$. At turn-off the transistor current and its derivative vanish, so the curve meets the resistor line with its slope $-1/R$. All currents vanish at $V_X=3$ V. Setting $\lambda_p=0$ gives the quadratic-plus-linear approximation with the same cutoff and tangent.

### Numerical sketch

Use $R_1=R_2=10\,\mathrm{k}\Omega$ and $\beta_p=2\,\mathrm{mA/V^2}$. Then $k=0.5$ and $V_{X1}=1.400$ V. At $V_X=0$, the resistor supplies 0.150 mA and the PMOS supplies $\tfrac12(2)(0.7)^2(1+0.2\times3)=0.784$ mA. Their sum is 0.934 mA. With $\lambda_p=0$ the same starting current would be 0.640 mA.

| $V_X$ (V) | 0 | 0.500 | 1.400 | 2.000 | 3.000 |
|---|---:|---:|---:|---:|---:|
| $I_X$ (mA) | 0.934 | 0.429 | 0.080 | 0.050 | 0 |
| $M_2$ region | Saturation | Saturation | Cutoff | Cutoff | Cutoff |

![Illustrative characteristic](/q/R102/solution-01.svg)
