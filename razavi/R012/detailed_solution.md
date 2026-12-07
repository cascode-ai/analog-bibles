# Detailed solution - R012

**Approach:** Use the divider to find the gate-to-source voltage, include the grounded-bulk threshold shift, and apply the saturation square law only where the channel is on.

### 1. Divider, body effect, and region

For $0\le V_X\le V_{DD}=3\ \mathrm{V}$, the lower terminal is the NMOS source. Define the divider fraction $k=R_2/(R_1+R_2)$. Neglecting gate current,

$$V_{GS}=k(V_{DD}-V_X),\qquad V_{DS}=V_{DD}-V_X,\qquad V_{SB}=V_X.$$

The source rises above the grounded bulk, so

$$V_{TH}(V_X)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_X}-\sqrt{2|\phi_F|}\right),$$

with $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V^{1/2}}$, and $2|\phi_F|=0.9\ \mathrm{V}$. The threshold grows from 0.700 V at $V_X=0$ to 0.893 V at 1 V. Since $0<k<1$, $V_{DS}\ge V_{GS}>V_{GS}-V_{TH}$ when on: there is no triode segment. $I_X$ denotes the transistor drain current, excluding the divider current.

### Current, transconductance and curvature

Use the stated Level 1 model. Define $\beta=\mu C_{ox}W/L$ and $\lambda=0.1\,\mathrm{V}^{-1}$. Here $V_T=V_{TH}(V_X)$ is the positive threshold magnitude and $u$ the overdrive. Use the conducting equations only for $u>0$:

$$u=k(V_{DD}-V_X)-V_T,\quad d=V_{DD}-V_X,\quad F=1+\lambda d,\quad
I_X=\frac{\beta}{2}u^2F,\quad g_m=\beta uF.$$

$$\eta=\frac{dV_T}{dV_X}=\frac{\gamma}{2\sqrt{0.9\,\mathrm V+V_X}}>0,\quad
\eta'=-\frac{\gamma}{4(0.9\,\mathrm V+V_X)^{3/2}}<0,$$
$$\frac{dI_X}{dV_X}=-(k+\eta)g_m-\frac{\beta\lambda u^2}{2}<0,\quad
\frac{dg_m}{dV_X}=-\beta[(k+\eta)F+\lambda u]<0,$$
$$\frac{d^2g_m}{dV_X^2}=\beta[2\lambda(k+\eta)-F\eta']>0.$$

The positive intrinsic $g_m$ is a gate-voltage partial derivative at fixed drain and body biases, distinct from the negative sweep slope. Both curves decrease with upward curvature. Current joins zero tangentially; $g_m$ is continuous with a slope change at cutoff. With the stated λ, current is not exactly quadratic in input and transconductance is not straight.

### 3. Cutoff and the all-off case

If $kV_{DD}\le V_{TH0}$, the transistor is off throughout. Otherwise the decreasing function $k(V_{DD}-V_X)-V_{TH}(V_X)$ has exactly one zero on the sweep, defined by

$$k(V_{DD}-V_{X,\mathrm{off}})=V_{TH}(V_{X,\mathrm{off}}).$$

Set $t=\sqrt{2|\phi_F|+V_{X,\mathrm{off}}}$ and take the positive root of the resulting quadratic.

$$kt^2+\gamma t=k(V_{DD}+2|\phi_F|)-V_{TH0}+\gamma\sqrt{2|\phi_F|}\equiv C.$$

$$t=\frac{\sqrt{\gamma^2+4kC}-\gamma}{2k},\qquad V_{X,\mathrm{off}}=t^2-2|\phi_F|.$$

For $V_X\ge V_{X,\mathrm{off}}$, set $I_X=g_m=0$; do not extend the squared conducting expression beyond its domain. Without body effect the root would be $V_{DD}-V_{TH0}/k$. At any positive source voltage the threshold is larger than $V_{TH0}$, so body effect brings cutoff earlier.

### Example and curves

The plot uses $R_1=R_2$ and $\beta=1\,\mathrm{mA/V^2}$. At $V_X=0$, $u=0.8\,\mathrm V$, $F=1.3$, so $I_X=(1/2)(0.8)^2(1.3)=0.416\,\mathrm{mA}$ and $g_m=1.040\,\mathrm{mS}$. Body-effect cutoff is 1.16158 V. The fixed-threshold dashed comparison isolates body effect, uses the same λ, and cuts off at 1.600 V.

![Solution curves](/q/R012/solution-curves.svg)

Size is illustrative; both quantities scale with β for the same divider ratio. Subthreshold leakage is neglected.
