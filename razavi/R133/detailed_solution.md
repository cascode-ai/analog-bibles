# Detailed solution - R133

### Use the design from part (a)

Use the Table 2.1 Level 1 square law with the factor $1+\lambda V_{DS}$ for NMOS and $1+\lambda V_{SD}$ for PMOS, including this factor in both triode and saturation. Differentiate those same currents for the small-signal parameters. Both sources are at their respective bulk potentials.

The oxide capacitance is $C_{ox}=3.9\epsilon_0/t_{ox}$ with $t_{ox}=9$ nm. The tabulated mobilities of 350 and 100 $\mathrm{cm^2/(V\,s)}$ give $\mu_nC_{ox}\approx134.29$ and $\mu_pC_{ox}\approx38.37$, in $\mathrm{\mu A/V^2}$. Thus $\beta_1=\mu_nC_{ox}(W/L)_1\approx5.3715\ \mathrm{mA/V^2}$. The coefficients are $\lambda_n=0.1\ \mathrm{V^{-1}}$ and $\lambda_p=0.2\ \mathrm{V^{-1}}$.

Use the part (a) design $(W/L)_2=6.703$ from the same Table 2.1 Level 1 model. Here $\beta_2=\mu_p C_{ox}(W/L)_2\approx0.25718\ \mathrm{mA/V^2}$ and $\beta_1\approx5.3715\ \mathrm{mA/V^2}$. The PMOS overdrive is $V_{DD}-V_b-|V_{THP}|=2.2$ V.

### Locate the two region boundaries

At the design bias, $V_{out}\approx2.053$ V, with $M_1$ saturated and $M_2$ in triode. Increasing $V_{in}$ raises the NMOS current at fixed output. Since the sum of the output conductances is positive, the output falls to restore current balance. Write $x=V_{out}$ and $u=V_{in}-0.7\ \mathrm V$. The NMOS boundary is $x=u$. The PMOS reaches saturation when $3\ \mathrm V-x=2.2\ \mathrm V$, or $x=0.8$ V.

Test the PMOS boundary first. Its current there is $(\beta_2/2)(2.2\ \mathrm V)^2[1+\lambda_p(2.2\ \mathrm V)]\approx0.89621$ mA. Using the saturated NMOS law,

$$
u=\sqrt{\frac{2(0.89621\ \mathrm{mA})}{(5.3715\ \mathrm{mA/V^2})(1+0.1\times0.8)}}\approx0.55585\ \mathrm V.
$$

Since $u<0.8$ V, the NMOS saturation assumption holds at $V_{in}=1.25585$ V. At the design point and up to this PMOS boundary, the output decreases as $u$ increases. The NMOS is therefore still saturated throughout this interval.

### Solve for the NMOS boundary

At the next boundary use $x=u$ and the saturated PMOS law. The NMOS saturation and triode currents agree at $V_{DS1}=u$. Equating the two current magnitudes yields

$$
\frac12\beta_1x^2(1+\lambda_n x)
=\frac12\beta_2(2.2\ \mathrm V)^2[1+\lambda_p(3\ \mathrm V-x)],\qquad
V_{in}=0.7\ \mathrm V+x.
$$

The positive root in $0<x<0.8$ V is $x=0.57072$ V. Substitution gives $V_{in}=1.27072$ V and $I_D=0.92475$ mA. Since $V_{SD2}=2.42928$ V exceeds 2.2 V, the PMOS remains saturated. The two boundaries are separated by about 14.9 mV of input.

### Evaluate the gain at the boundary

Differentiate the same current laws at the DC bias. The term from the derivative of the NMOS triode square-law factor with respect to $V_{DS1}$ vanishes at $V_{DS1}=u$, so the triode and saturation derivatives agree at this boundary. With the PMOS gate and source at AC ground, output KCL is $g_{m1}v_{in}+(g_{ds1}+g_{ds2})v_{out}=0$.

$$
g_{m1}=\beta_1x(1+\lambda_n x),\quad
g_{ds1}=\frac12\lambda_n\beta_1x^2,\quad
g_{ds2}=\frac12\lambda_p\beta_2(2.2\ \mathrm V)^2,\qquad
A_v=-\frac{g_{m1}}{g_{ds1}+g_{ds2}}.
$$

These give $g_{m1}=3.24062$ mS, $g_{ds1}=0.08748$ mS and $g_{ds2}=0.12447$ mS. Therefore $A_v\approx-3.24062/(0.08748+0.12447)=-15.29\ \mathrm{V/V}$ at $V_{in}\approx1.271$ V.
