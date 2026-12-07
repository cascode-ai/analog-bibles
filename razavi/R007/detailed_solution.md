# Detailed solution - R007

**Approach:** Identify the source on each side of 1 V, apply body effect and the operating-region conditions, then assign the sign from the current arrow.

### Model and source selection

Use $\beta=\mu_nC_{ox}W/L$ and start with the unmodulated triode law. The saturation model below includes first-order channel-length modulation. The lower-potential channel terminal is the source. With the bulk grounded:

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

The long-channel relations for positive drain current and the positive magnitude of gate transconductance are:

$$\begin{aligned}
\text{Triode:}\quad&I_D=\beta\left[(V_{GS}-V_{TH})V_{DS}-\tfrac12V_{DS}^2\right],&&g_m=\beta V_{DS},\\
\text{Saturation:}\quad&I_D=\tfrac12\beta(V_{GS}-V_{TH})^2,&&g_m=\beta(V_{GS}-V_{TH}).
\end{aligned}$$

### Below 1 V: region, sign and curve shape

The $V_X$ terminal is the source. Substitution gives, with voltages in V:

$$V_{GS}=1.9-V_X,\qquad V_{DS}=1-V_X,\qquad V_{SB}=V_X,$$
$$V_{TH}=0.7+0.45\left(\sqrt{0.9+V_X}-\sqrt{0.9}\right).$$

The triode condition $V_{DS}<V_{GS}-V_{TH}$ reduces to $V_{TH}<0.9$ V. Threshold increases from $0.700$ V to $0.893375$ V, so the device is on and in triode throughout $0\le V_X<1$ V.

Current flows from the 1-V terminal toward $V_X$, opposite the arrow:

$$I_X=-\beta\left[(1.9-V_X-V_{TH})(1-V_X)-\tfrac12(1-V_X)^2\right],\qquad g_m=\beta(1-V_X).$$

For a representative substitution, at $V_X=0.5$ V the threshold is $0.80554$ V, giving $I_X/\beta=-0.17223$ V² and $g_m/\beta=0.5$ V. At $V_X=0$, the corresponding values are $-0.700$ V² and $1$ V.

Differentiating the signed current yields:

$$\frac{dI_X}{dV_X}=\beta\left[V_{GS}-V_{TH}+\frac{\gamma V_{DS}}{2\sqrt{2|\phi_F|+V_{SB}}}\right]>0.$$

Both terms decrease over this interval, so current rises toward zero with decreasing slope. Gate transconductance decreases linearly; it is distinct from this sweep slope.

### Above 1 V — Triode interval and saturation

The 1 V terminal is now the source. The gate-to-source voltage is 0.9 V, the source-to-bulk voltage is 1 V and $d=V_{DS}=V_X-1$ V. The threshold is therefore 0.8933747 V and the overdrive $u$ is fixed at about 0.0066253 V. The condition $d=u$ places the triode-to-saturation boundary at $V_X=1.0066253$ V.

In saturation the first-order CLM factor is $F=1+\lambda d$ with $\lambda=0.1\ \mathrm{V^{-1}}$. For the short upper triode interval the sketch uses the same drain-voltage factor as an interpolation. Multiplying the triode square law $\beta(ud-d^2/2)$ by $F$ gives the same current as $\beta u^2F/2$ at $d=u$. The gate derivatives at fixed drain and body voltages also match there and equal $\beta uF$. The low-$V_X$ triode branch uses the earlier unmodulated expression. At the source swap, $d=0$ on each side and $F=1$.

At 3 V, $d=2$ V and $F=1.20$. Then $I_X/\beta=2.634\times10^{-5}\ \mathrm{V^2}$ and $g_m/\beta=0.007950$ V. The slight upward slope in saturation comes from $F$ growing with $V_X$. An overdrive near 6.63 mV is too small for a quantitative strong-inversion prediction. The lower plot panels enlarge the short triode interval beside the source swap.

Without body effect, the unmodulated square law would give a 1.2 V boundary, $I_X/\beta=0.020\ \mathrm{V^2}$ and $g_m/\beta=0.200$ V. This comparison illustrates why the body-effect result is much smaller.

![Current and gate transconductance curves](/q/R007/solution-curves.svg)
