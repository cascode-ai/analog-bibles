# Golden Solution - R132

## Reference answer

$(W/L)_2\approx6.70$ for a saturated $M_1$ and a triode $M_2$.

Let $x=V_{out}$, $s=V_{SD2}=3\ \mathrm V-x$, $u=V_{in}-0.7\ \mathrm V$, and $U=V_{SG2}-|V_{THP}|=2.2\ \mathrm V$. The triode-load configuration uses saturated $M_1$ and triode $M_2$, so require $x\ge u>0$ and $0<s<U$. The common bias current is $I=0.5$ mA. Use the tabulated Level 1 model with channel-length modulation in both currents.

$$
I=\frac{\beta_1u^2}{2}(1+\lambda_n x)
  =\beta_2 q(s)(1+\lambda_p s),\qquad q(s)=Us-\frac{s^2}{2}.
$$

Differentiating at fixed gate bias gives the drain conductances. Dividing the required gain condition by the common current gives

$$\frac{2}{5u}=\frac{\lambda_n}{1+\lambda_n x}+\frac{U-s}{q(s)}+\frac{\lambda_p}{1+\lambda_p s}.$$

Using the DC equation for $u$ and $x=3\ \mathrm V-s$ gives $s=0.94674$ V, $x=2.05326$ V and $u=0.39301$ V. The region inequalities hold. From the PMOS current, $\beta_2=0.25718\ \mathrm{mA/V^2}$ and $\beta_2/(\mu_p C_{ox})=6.703$ with $\mu_p C_{ox}\approx38.37\ \mu\mathrm{A/V^2}$.

## Grading notes

- +2 for $(W/L)_2\approx6.70$ (±5%) with the specified current and gain verified under the tabulated model and with $M_2$ in triode.
- +1 for the correct model and region with one local calculation error, or for a consistent first-order derivation giving about 8.81 with $\lambda=0$ explicitly stated.
- 0 for sizing from the deep-triode on-resistance alone without checking the bias and incremental gain.
- −2 for using a saturation current for the triode load, using $V_{SD2}/I$ as the small-signal resistance, or using NMOS mobility for $M_2$.
