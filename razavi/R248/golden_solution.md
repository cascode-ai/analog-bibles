# Golden Solution - R248

## Reference answer

Write $t_n=0.7\ \mathrm V$ and $t_p=0.8\ \mathrm V$ for the NMOS threshold and the magnitude of the PMOS threshold. The square-law parameters are $\beta_n$ and $\beta_p$.

- For $0\le V_{DD}\le t_n$, $V_X=V_{DD}$ and the ideal model allows any $V_Y$ in $[0,V_{DD}]$.
- For $t_n<V_{DD}\le t_p$, $V_Y=0$ and $(V_{DD}-V_X)/R_1=\beta_n(V_X-t_n)^2/2$.
- For $V_{DD}>t_p$, the coupled mirrors have no all-saturated solution. $M_1$ is in triode, with $0<V_Y<V_X-t_n$. $M_4$ is in triode only when $V_X-V_Y>t_p$.

Once both mirrors conduct, raising $V_X$ makes $M_1$ pull $V_Y$ down. The lower $V_Y$ increases the source-to-gate voltage of $M_4$, which injects more current into X. This is positive feedback. $R_1$ supplies the initial current to X.

The conducting branch follows from KCL at Y and X, with $[z]_+=\max(z,0)$.

$$
I_{D3}=\frac{\beta_p}{2}(V_{DD}-V_Y-t_p)^2
=I_{D1}=\beta_n\left[(V_X-t_n)V_Y-\frac{V_Y^2}{2}\right].
$$

$$
\frac{V_{DD}-V_X}{R_1}
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2+\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
$$

In the example both nodes rise above $t_p$. For fixed $V_{DD}>t_p$ and large $R_1$, $V_X-t_n-V_Y$ tends to zero, so
$$
V_Y\ \approx\ V_X-t_n\ \approx\
\frac{V_{DD}-t_p}{1+\sqrt{\beta_n/\beta_p}}.
$$
Both curves have slope $1/(1+\sqrt{\beta_n/\beta_p})$ in this limit.

![Supply sweep of the two node voltages](/q/R248/solution-voltage-sweep.svg)

## Grading notes

- +2: Identify the positive feedback of the two mirrors and $R_1$ injection, exclude the all-saturated solution, put $M_1$ in triode with $M_4$ in either applicable region, and show $V_X$ rising above threshold with $V_Y$ low. Include the off region below 0.7 V and PMOS cutoff up to 0.8 V. Exact numbers are optional. For the first region, describing $V_Y$ as undetermined or selecting a value in $[0,V_{DD}]$ is acceptable.
- +1: Recognize the higher-current state and sketch roughly correct curves, but omit the low-supply ranges or misidentify the triode device. Including $M_4$ in triode where appropriate is acceptable.
- 0: Identify the contradiction for all devices saturated, with no curves.
- -2 (asserted as fact): Claim an ordinary all-saturated mirror set by $R_1$, take $V_X=V_Y$, or pin $V_X$ at $V_{DD}$ with substantial current from $M_4$.
