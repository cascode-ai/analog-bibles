# Detailed solution - R264

### Capacitor discharge at X

In Fig. 5.59(c), $C_1$ connects X to ground, $M_2$ has its gate and drain at X, and X also drives the gate of $M_1$. Both sources are grounded. Use $\lambda\approx0$, $\beta=\mu_n C_{\rm ox}(W/L)$ and $V_T=0.7\,\mathrm V$. With no subthreshold current, if $V_X(0)=V_0\le V_T$, the capacitor voltage stays at $V_0$ and the unloaded node Y stays at $V_{DD}$.

For $V_0>V_T$, only $M_2$ draws current from X. Its diode connection guarantees saturation while it conducts. Setting $u=V_X-V_T$ gives $C_1\,du/dt=-\beta u^2/2$. Separating variables from $u(0)=V_0-V_T$,

$$
\frac{1}{u(t)}-\frac{1}{V_0-V_T}=\frac{\beta t}{2C_1}.
$$

Therefore

$$
V_X(t)=V_T+\frac{V_0-V_T}{1+t/\tau},\qquad
\tau=\frac{2C_1}{\beta(V_0-V_T)}.
$$

The initial slope is $-\beta(V_0-V_T)^2/(2C_1)$. As $u$ decreases, the current falls quadratically, so $V_X-V_T$ tends to zero as $1/t$.

### Load line at Y

The output branch obeys $(V_{DD}-V_Y)/R_1=I_{D1}$. While $M_1$ is saturated it copies the current of $M_2$. Its saturation trial is $Y_{\rm sat}=V_{DD}-R_1\beta u^2/2$ and requires $Y_{\rm sat}\ge u$. If $Y_{\rm sat}<u$, solve the triode quadratic

$$
V_{DD}-V_Y=a(uV_Y-V_Y^2/2),\qquad a=R_1\beta.
$$

Rewriting this in standard quadratic form gives

$$
\frac{a}{2}V_Y^2-(1+au)V_Y+V_{DD}=0.
$$

Taking the smaller physical root ($0<V_Y<u$) and rationalizing the numerator to avoid subtracting nearly equal quantities yields

$$
V_Y=\frac{(1+au)-\sqrt{(1+au)^2-2aV_{DD}}}{a}=\frac{2V_{DD}}{1+au+\sqrt{(1+au)^2-2aV_{DD}}},\qquad a=R_1\beta.
$$

At the same $u$, $I_{D1}$ is smaller than $\beta u^2/2$ in triode, so the actual $V_Y=V_{DD}-R_1I_{D1}$ is higher than the saturation extrapolation. As $u$ decreases, $I_{D1}$ falls at each trial $V_Y$ and the load-line intersection rises. Any initial triode branch joins the saturation branch at $V_Y=u$, with $V_{DD}=u+R_1\beta u^2/2$. Differentiating $V_{DD}-V_Y=a(uV_Y-V_Y^2/2)$ implicitly with respect to $u$ gives

$$
\frac{dV_Y}{du}=-\frac{aV_Y}{1+a(u-V_Y)},
$$

which equals $-au$ at $V_Y=u$ and matches the saturation derivative $dY_{\rm sat}/du=-au$. Because $u(t)$ is smooth, the left and right time slopes $dV_Y/dt=(dV_Y/du)(du/dt)$ are strictly equal across the boundary (a $C^1$ smooth S-shaped transition where concavity changes from upward to downward). The final voltage loss $V_{DD}-V_Y$ falls as $1/t^2$ in saturation.

### Examples and waveforms

From Table 2.1, $\mu_n=350\,\mathrm{cm^2/(V\cdot s)}=0.035\,\mathrm{m^2/(V\cdot s)}$ and $t_{\rm ox}=9\times10^{-9}\,\mathrm m$. With $\varepsilon_{\rm ox}=3.9\varepsilon_0\approx3.45\times10^{-11}\,\mathrm{F/m}$,

$$
\mu_n C_{\rm ox}=\mu_n\frac{\varepsilon_{\rm ox}}{t_{\rm ox}}\approx 134\,\mu\mathrm{A/V^2}.
$$

Choosing an illustrative aspect ratio $W/L=20$ gives $\beta=\mu_n C_{\rm ox}(W/L)\approx 2.68\,\mathrm{mA/V^2}$. Take $C_1=10\,\mathrm{pF}$, $V_0=1.50\,\mathrm V$, and $V_{DD}=3\,\mathrm V$. Then $u(0)=0.80\,\mathrm V$ and $\tau=9.328\,\mathrm{ns}$.

- With $R_1=2\,\mathrm{k\Omega}$, $V_Y(0)=1.2848\,\mathrm V>0.80\,\mathrm V$. Saturation persists. At $t=\tau$, $u=0.40\,\mathrm V$, $V_X=1.100\,\mathrm V$ and $V_Y=2.5712\,\mathrm V$.
- The solid traces use $R_1=10\,\mathrm{k\Omega}$. The saturated trial is $-5.576\,\mathrm V$ at $t=0$, while the triode root gives $V_Y(0)=0.14651\,\mathrm V$. Solving $3\,\mathrm V=u+(13.4\,\mathrm{V^{-1}})u^2$ gives $u=0.43732\,\mathrm V$. This occurs at $t=\tau(0.80\,\mathrm V/u-1)=7.74\,\mathrm{ns}$, where $(V_X,V_Y)=(1.13732,0.43732)\,\mathrm V$. At $16\,\mathrm{ns}$, the saturation load line gives $V_Y=1.83673\,\mathrm V$.
- The dashed traces illustrate cutoff with $V_0=0.50\,\mathrm V$. They are horizontal at $0.50\,\mathrm V$ and $3.00\,\mathrm V$.

![Time plots of V_X and V_Y, including cutoff](/q/R264/solution-waveforms.svg)
