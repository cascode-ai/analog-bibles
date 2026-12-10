# Golden Solution - R248

## Reference answer

Take matched NMOS $M_1,M_2$ (sources/bulks grounded, $t_n=0.7\ \mathrm{V}$, $\beta_n=\mu_nC_{ox}(W/L)_n$) and matched PMOS $M_3,M_4$ (sources/bulks at $V_{DD}$, $t_p=0.8\ \mathrm{V}$, $\beta_p=\mu_pC_{ox}(W/L)_p$). The coupled mirrors form a positive-feedback loop initiated by $R_1$.

- For $0\le V_{DD}\le t_n$, $V_X=V_{DD}$ and ideal cutoff allows any $V_Y\in[0,V_{DD}]$.
- For $t_n<V_{DD}\le t_p$, $V_Y=0$ and $(V_{DD}-V_X)/R_1=\beta_n(V_X-t_n)^2/2$ (for $\lambda=0$).
- For $V_{DD}>t_p$ with $\lambda=0$ (first-order baseline), no all-saturated solution exists: $M_1$ is in triode ($0<V_Y<V_X-t_n$) and $M_4$ enters triode only when $V_X-V_Y>t_p$. With $[z]_+=\max(z,0)$,

$$
\frac{\beta_p}{2}(V_{DD}-V_Y-t_p)^2=\beta_n\left[(V_X-t_n)V_Y-\frac{V_Y^2}{2}\right],\qquad
\frac{V_{DD}-V_X}{R_1}=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2+\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
$$

For large $R_1$ under $\lambda=0$, $V_Y\approx V_X-t_n\approx(V_{DD}-t_p)/(1+\sqrt{\beta_n/\beta_p})$. Including Table 2.1 channel-length modulation ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$), $V_Y<V_X$ lowers both mirror factors so an all-saturated solution ($V_X-t_n\le V_Y<V_X$) does exist at higher $V_{DD}$: in the plotted example, all four devices saturate above $2.763\ \mathrm{V}$, giving $(V_X,V_Y)\approx(1.519,0.865)\ \mathrm{V}$ at $3\ \mathrm{V}$ versus $(1.607,0.603)\ \mathrm{V}$ under $\lambda=0$.

![Supply sweep of the two node voltages](/q/R248/solution-voltage-sweep.svg)

## Grading notes

- +2: Identifies the positive feedback of the coupled mirrors and $R_1$ startup injection, covers the $0\text{–}0.7\ \mathrm{V}$ cutoff and $0.7\text{–}0.8\ \mathrm{V}$ PMOS-off regions (with $V_Y$ undetermined or chosen in $[0,V_{DD}]$ below $0.7\ \mathrm{V}$), and gives valid conducting-region behavior above $0.8\ \mathrm{V}$: either excluding all-saturation under $\lambda=0$ with $M_1$ in triode (and $M_4$ in either applicable region), or including Table 2.1 $\lambda\ne0$ where $V_Y<V_X$ allows all four transistors to enter saturation at higher $V_{DD}$. Exact numerical values are optional.
- +1: Recognizes the higher-current positive-feedback state and sketches roughly correct curves, but omits the low-supply regions or misidentifies the triode device under the chosen model.
- 0: Identifies the $\lambda=0$ all-saturated contradiction without sketching curves.
- -2 (asserted as fact): Claims an ordinary $R_1$-set current mirror ignoring the $M_3$–$M_4$ feedback, claims $V_X=V_Y$ above $0.7\ \mathrm{V}$, or pins $V_X=V_{DD}$ while $M_4$ supplies substantial current.
