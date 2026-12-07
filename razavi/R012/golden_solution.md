# Golden Solution - R012

## Reference answer

Both $I_X$ and intrinsic $g_m$ decrease to zero as $V_X$ rises.

Let $k=R_2/(R_1+R_2)$. With the source at $V_X$ and the bulk grounded,

$$V_{GS}=k(V_{DD}-V_X),\qquad V_{DS}=V_{DD}-V_X,\qquad V_{SB}=V_X,$$

$$V_{TH}(V_X)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_X}-\sqrt{2|\phi_F|}\right).$$

Drain voltage exceeds overdrive whenever on, so conduction is always saturated.

Use the stated Level 1 model. Define $\beta=\mu C_{ox}W/L$ and $\lambda=0.1\,\mathrm{V}^{-1}$. Here $V_T=V_{TH}(V_X)$ is the positive threshold magnitude and $u$ the overdrive. Use the conducting equations only for $u>0$:

$$u=k(V_{DD}-V_X)-V_T,\quad d=V_{DD}-V_X,\quad F=1+\lambda d,\quad
I_X=\frac{\beta}{2}u^2F,\quad g_m=\beta uF.$$

$$k(3\,\mathrm V-V_{X,\mathrm{off}})=V_T(V_{X,\mathrm{off}}),\qquad k=\frac{R_2}{R_1+R_2}.$$

If $kV_{DD}\le V_T(0)$, the whole sweep is off. Otherwise use the unique cutoff above and set $I_X=g_m=0$ thereafter. Cutoff is independent of λ. $I_X$ excludes divider current.

Both decrease with upward curvature; current joins zero tangentially, while transconductance is continuous with a slope change.

The plot uses $R_1=R_2$ and $\beta=1\,\mathrm{mA/V^2}$. At $V_X=0$, $u=0.8\,\mathrm V$, $F=1.3$, so $I_X=(1/2)(0.8)^2(1.3)=0.416\,\mathrm{mA}$ and $g_m=1.040\,\mathrm{mS}$. Body-effect cutoff is 1.16158 V. The fixed-threshold dashed comparison isolates body effect, uses the same λ, and cuts off at 1.600 V.

![Solution curves](/q/R012/solution-curves.svg)

## Grading notes

+2: Correct divider, source/body relations, saturation whenever on, current and intrinsic transconductance with the stated λ, cutoff and all-off branch. Equivalent normalized plots retain units. An identified λ=0 approximation supports a qualitative sketch but does not replace quantitative amplitudes and curvature of the stated model.

+1: Main relations correct with a minor cutoff, body-effect or condition omission.

0: Unsupported qualitative curves only.

-2: Increasing current, triode when on, inverted divider, wrong device polarity, or resistor current included in $I_X$. Do not replace intrinsic transconductance by the sweep slope.
