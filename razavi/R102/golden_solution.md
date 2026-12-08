# Golden Solution - R102

## Reference answer

Use $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

Let $d=3\,\mathrm V-V_X$, $R=R_1+R_2$, $k=R_1/R$, $\beta_p=\mu_pC_{ox}(W/L)_2$, $|V_{THp}|=0.8\,\mathrm V$, and $[z]_+=\max(z,0)$. The divider sets $V_{SG2}=kd\le V_{SD2}=d$. Thus $M_2$ is saturated whenever it conducts, and the two branch currents flow in the indicated direction:
$$I_X=\frac dR+\frac{\beta_p}{2}[kd-0.8\,\mathrm V]_+^2(1+\lambda_p d).$$
The curve decreases to zero at 3 V. If $3\,\mathrm V\cdot k>0.8$ V, $M_2$ cuts off at $V_{X1}=3\,\mathrm V-(0.8\,\mathrm V)/k$ and the curve joins the line $d/R$ tangentially. If $3\,\mathrm V\cdot k\le0.8$ V, the resistor line applies throughout.

![Illustrative characteristic](/q/R102/solution-01.svg)

## Grading notes

+2 for the divider ratio, saturation argument, both branch currents and the applicable cutoff or justified all-resistor case, with the curve consistent with the stated model. +1 for one missing boundary or the tangent connection omitted from an otherwise correct sketch. 0 for omitting an active resistor or transistor branch, or giving the trend without correct region reasoning. −2 for asserting an increasing curve, a reversed divider that moves the cutoff, or triode operation of $M_2$ when on.
