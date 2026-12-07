# Golden Solution - R006

## Reference answer

Let $\beta=\mu_n C_{ox}W/L$, $u=3-V_X-V_{TH}$ and $F=1+0.1(3-V_X)$, with voltages in volts. Here
$$V_{TH}=0.7+0.45\bigl(\sqrt{0.9+V_X}-\sqrt{0.9}\bigr).$$
The gate and drain are tied, so $V_{GS}=V_{DS}=3-V_X$. The overdrive $u$ stays positive over the sweep and the device stays saturated. Including channel-length modulation (CLM),
$$I_X/\beta=\tfrac12u^2F,\qquad g_m/\beta=uF.$$
From 0 to 1.5 V, $I_X/\beta$ falls from 3.4385 to 0.1614 V² and $g_m/\beta$ falls from 2.990 to 0.6092 V.

![Current and gate transconductance curves](/q/R006/solution-curves.svg)

## Grading notes

+2: Both decreasing curves, full saturation, body effect and the CLM factor. Accept equivalent scaling or normalization. Endpoint values are 3.4385 to 0.1614 V² for $I_X/\beta$ and 2.990 to 0.6092 V for $g_m/\beta$.

+1: Main regions and trends correct with one numerical or model error.

0: Only one curve or part of the operating range.

−2: Incorrect essential region, direction or trend.
