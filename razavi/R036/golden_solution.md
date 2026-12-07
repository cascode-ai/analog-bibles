# Golden Solution - R036

## Reference answer

Let $t_1$ be the rising edge after the low-input state settles. For the analytic sketch, use $V_{TH}=0.7\,\mathrm V$, omit body effect, $\lambda$, junction currents and parasitics, and define

$$\tau=\frac{C_1}{(2.3\,\mathrm V)\mu_nC_{ox}(W/L)},$$

where $\mu_nC_{ox}(W/L)$ is channel strength in $\mathrm{A/V^2}$. With $V_{in}=0$ initially, $V_X(0)=-3\,\mathrm V$. Saturation charging gives

$$V_X(t)=-3\,\mathrm V+(2.3\,\mathrm V)\frac{t}{t+2\tau}\to-0.7\,\mathrm V.$$

Thus $V_{C1}(t_1^-)\simeq0.7\,\mathrm V$. Continuity gives a +3 V bootstrap to $V_X(t_1^+)\simeq2.3\,\mathrm V$. Then $V_{GS}=0.7\,\mathrm V$ and $I_D=0$: X holds at 2.3 V in the settled ideal limit. The negative pre-edge interval requires additional junction data in a full device model.

![Charging, bootstrap and hold](/q/R036/solution-vx.svg)

## Grading notes

- +2: saturation charging from −3 toward −0.7 V, a settled +3 V jump to 2.3 V, then zero-current hold, with explicit model assumptions.
- +1: correct mechanism with one missing phase or condition.
- 0: isolated correct levels without a consistent argument.
- −2: reapply the initial capacitor voltage at the edge, or impose the old 0 V to 1.965 V post-edge rise under the settled ideal assumptions. Accept a consistent fuller model.
