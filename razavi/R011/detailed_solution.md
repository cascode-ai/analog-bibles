# Detailed solution - R011

**Approach:** Determine the gate voltage from the unloaded divider, check the PMOS operating region, then obtain $I_X$ and the positive intrinsic $g_m$ from the saturation model.

### 1. Divider and operating region

The upper terminal is the PMOS source for $0\le V_X\le V_{DD}=3\ \mathrm{V}$. The source and bulk coincide, so $|V_{TH}|=0.8\ \mathrm{V}$ has no body-effect shift. Define the divider fraction $k=R_1/(R_1+R_2)$, with $0<k<1$ for positive resistors. Define $I_R$ as the divider current from $V_{DD}$ toward $V_X$. With zero gate current,

$$I_R=\frac{V_{DD}-V_X}{R_1+R_2},\qquad V_{SG}=I_RR_1=k(V_{DD}-V_X),\qquad V_{SD}=V_{DD}-V_X.$$

Because $V_{SD}\ge V_{SG}$, the saturation inequality $V_{SD}\ge V_{SG}-|V_{TH}|$ is satisfied whenever $V_{SG}>|V_{TH}|$. There is no triode segment. The marked $I_X$ is the channel current, excluding $I_R$.

### 2. Conducting interval and cutoff

The conduction condition $k(V_{DD}-V_X)>|V_{TH}|$ gives

$$V_{X,\mathrm{off}}=V_{DD}-\frac{|V_{TH}|}{k}.$$

If $kV_{DD}\le|V_{TH}|$, the whole sweep is off. Otherwise the conducting interval is $0\le V_X<V_{X,\mathrm{off}}$; at and above cutoff, the ideal model gives $I_X=g_m=0$.

### Current, transconductance and curvature

Use the stated Level 1 model. Define $\beta_p=\mu C_{ox}W/L$ and $\lambda=0.2\,\mathrm{V}^{-1}$. Here $V_T=|V_{TH}|=0.8\,\mathrm V$ is the positive threshold magnitude and $u$ the overdrive. Use the conducting equations only for $u>0$:

$$u=k(V_{DD}-V_X)-V_T,\quad d=V_{DD}-V_X,\quad F=1+\lambda d,\quad
I_X=\frac{\beta_p}{2}u^2F,\quad g_m=\beta_p uF.$$

$$\frac{dI_X}{dV_X}=-kg_m-\frac{\beta_p\lambda u^2}{2},\quad
\frac{dg_m}{dV_X}=-\beta_p(kF+\lambda u),$$
$$\frac{d^2I_X}{dV_X^2}=\beta_p(k^2F+2\lambda ku)>0,\quad
\frac{d^2g_m}{dV_X^2}=2\beta_pk\lambda>0.$$

The positive intrinsic $g_m$ is a gate-voltage partial derivative at fixed drain and body biases, distinct from the negative sweep slope. Both curves decrease with upward curvature. Current joins zero tangentially; $g_m$ is continuous with a slope change at cutoff. With the stated λ, current is not exactly quadratic in input and transconductance is not straight.

### Example and curves

The plot uses $R_1=R_2$ and $\beta_p=1\,\mathrm{mA/V^2}$. At $V_X=0$, $u=0.7\,\mathrm V$ and $F=1.6$, so $I_X=(1/2)(0.7)^2(1.6)=0.392\,\mathrm{mA}$ and $g_m=1(0.7)(1.6)=1.120\,\mathrm{mS}$. Cutoff is 1.400 V.

![Solution curves](/q/R011/solution-curves.svg)

Size is illustrative; both quantities scale with β for the same divider ratio. Subthreshold leakage is neglected.
