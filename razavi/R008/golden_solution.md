# Golden Solution - R008

## Reference answer

For $V_X<1.9$ V the $V_X$ terminal is the source. Set $\beta=\mu_n C_{ox}W/L$ and
$$u=1-V_X-0.7-0.45\bigl(\sqrt{0.9+V_X}-\sqrt{0.9}\bigr).$$
The channel conducts only in saturation for $0\le V_X<0.245319$ V. Its current is opposite to the arrow. With $F=1+0.1(1.9-V_X)$,
$$I_X/\beta=-\tfrac12u^2F,\qquad g_m/\beta=uF.$$
At $V_X=0$ these values are −0.05355 V² and 0.3570 V. Both reach zero at cutoff and remain zero in the square-law model.

![Current and gate transconductance curves](/q/R008/solution-curves.svg)

## Grading notes

+2: Preserve the negative current sign and the narrow saturated interval. The cutoff is near 0.2453 V. With CLM the starting values are −0.05355 V² and 0.357 V after normalization. Accept equivalent scaling and a clear approximate sketch.

+1: Main regions and trends correct with one numerical or model error.

0: Only one curve or part of the operating range.

−2: Incorrect essential region, direction or trend.
