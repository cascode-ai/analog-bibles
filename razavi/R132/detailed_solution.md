# Detailed solution - R132

### Model and region conditions

Use the Table 2.1 Level 1 square law with the factor $1+\lambda V_{DS}$ for NMOS and $1+\lambda V_{SD}$ for PMOS, including this factor in both triode and saturation. Differentiate those same currents for the small-signal parameters. Both sources are at their respective bulk potentials.

The oxide capacitance is $C_{ox}=3.9\epsilon_0/t_{ox}$ with $t_{ox}=9$ nm. The tabulated mobilities of 350 and 100 $\mathrm{cm^2/(V\,s)}$ give $\mu_nC_{ox}\approx134.29$ and $\mu_pC_{ox}\approx38.37$, in $\mathrm{\mu A/V^2}$. Thus $\beta_1=\mu_nC_{ox}(W/L)_1\approx5.3715\ \mathrm{mA/V^2}$. The coefficients are $\lambda_n=0.1\ \mathrm{V^{-1}}$ and $\lambda_p=0.2\ \mathrm{V^{-1}}$.

Let $x=V_{out}$, $s=V_{SD2}=3\ \mathrm V-x$, $u=V_{in}-0.7\ \mathrm V$, and $U=V_{SG2}-|V_{THP}|=2.2\ \mathrm V$. The triode-load configuration uses saturated $M_1$ and triode $M_2$, so require $x\ge u>0$ and $0<s<U$. The common bias current is $I=0.5$ mA.

### Match the DC current and the small-signal gain

Let $\beta_2=\mu_p C_{ox}(W/L)_2$. The drains meet at the output, so the two current magnitudes agree.

$$
I=\frac{\beta_1u^2}{2}(1+\lambda_n x)
  =\beta_2 q(s)(1+\lambda_p s),\qquad q(s)=Us-\frac{s^2}{2}.
$$

An increase in output voltage increases $V_{DS1}$ and decreases $V_{SD2}$. Both effects add to the conductance loading the output. The PMOS gate and source are at AC ground. Differentiating at fixed gate biases for the drain conductances gives

$$
g_{m1}=\beta_1u(1+\lambda_n x)=\frac{2I}{u},\qquad
g_{ds1}=\frac{\lambda_n I}{1+\lambda_n x},
$$

$$
g_{ds2}=\beta_2[(U-s)(1+\lambda_p s)+\lambda_p q(s)],\qquad
A_v=-\frac{g_{m1}}{g_{ds1}+g_{ds2}}.
$$

### Solve for the aspect ratio and check the bias

Use the two DC equations to express $u$ and $\beta_2$ in terms of $s$. Divide the gain condition $g_{m1}=5(g_{ds1}+g_{ds2})$ by $5I$ to obtain the scalar equation below.

$$
u=\sqrt{\frac{2I}{\beta_1[1+\lambda_n(3\ \mathrm V-s)]}},\qquad
\beta_2=\frac{I}{q(s)(1+\lambda_p s)},
$$

$$
\frac{2}{5u}
=\frac{\lambda_n}{1+\lambda_n(3\ \mathrm V-s)}
 +\frac{U-s}{q(s)}+\frac{\lambda_p}{1+\lambda_p s}.
$$

Solving in the triode interval $0<s<2.2$ V gives $s=0.94674$ V, $x=2.05326$ V and $u=0.39301$ V. Thus $x>u$, confirming saturation of $M_1$, and $s<2.2$ V, confirming triode operation of $M_2$. The PMOS current gives

$$
\beta_2=\frac{0.5\ \mathrm{mA}}{(2.2s-s^2/2)(1+0.2s)}\approx0.25718\ \mathrm{mA/V^2},\qquad
\left(\frac W L\right)_2=\frac{\beta_2}{0.03837\ \mathrm{mA/V^2}}\approx6.70,
$$

where the numerical coefficients use volts. At this point $g_{m1}\approx2.5445$ mS, $g_{ds1}\approx0.04148$ mS, and $g_{ds2}\approx0.46742$ mS, so $A_v\approx-5.00$. The small-signal load is set by the slope of the triode current, which differs from the deep-triode on-resistance at this drain voltage.
