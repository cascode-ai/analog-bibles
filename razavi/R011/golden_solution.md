# Golden Solution - R011

## Reference answer

The PMOS source and bulk are at $V_{DD}=3\,\mathrm{V}$. With negligible gate current, the divider gives

$$
k=\frac{R_1}{R_1+R_2},\quad V_{SG}=k(V_{DD}-V_X),\quad V_{SD}=V_{DD}-V_X.
$$

Drain voltage exceeds overdrive whenever on, so conduction is always saturated.

Use the stated Level 1 model. Define $\beta_p=\mu C_{ox}W/L$ and $\lambda=0.2\,\mathrm{V}^{-1}$. Here $V_T=|V_{TH}|=0.8\,\mathrm V$ is the positive threshold magnitude and $u$ the overdrive. Use the conducting equations only for $u>0$:

$$u=k(V_{DD}-V_X)-V_T,\quad d=V_{DD}-V_X,\quad F=1+\lambda d,\quad
I_X=\frac{\beta_p}{2}u^2F,\quad g_m=\beta_p uF.$$

$$V_{X,\mathrm{off}}=3\,\mathrm V-\frac{0.8\,\mathrm V}{k},\qquad k=\frac{R_1}{R_1+R_2}.$$

If $kV_{DD}\le V_T(0)$, the whole sweep is off. Otherwise use the unique cutoff above and set $I_X=g_m=0$ thereafter. Cutoff is independent of λ. $I_X$ excludes divider current.

Both decrease with upward curvature; current joins zero tangentially, while transconductance is continuous with a slope change.

The plot uses $R_1=R_2$ and $\beta_p=1\,\mathrm{mA/V^2}$. At $V_X=0$, $u=0.7\,\mathrm V$ and $F=1.6$, so $I_X=(1/2)(0.7)^2(1.6)=0.392\,\mathrm{mA}$ and $g_m=1(0.7)(1.6)=1.120\,\mathrm{mS}$. Cutoff is 1.400 V.

![Solution curves](/q/R011/solution-curves.svg)

## Grading notes

+2: Correct divider, source/body relations, saturation whenever on, current and intrinsic transconductance with the stated λ, cutoff and all-off branch. Equivalent normalized plots retain units. An identified λ=0 approximation supports a qualitative sketch but does not replace quantitative amplitudes and curvature of the stated model.

+1: Main relations correct with a minor cutoff, body-effect or condition omission.

0: Unsupported qualitative curves only.

-2: Increasing current, triode when on, inverted divider, wrong device polarity, or resistor current included in $I_X$. Do not replace intrinsic transconductance by the sweep slope.
