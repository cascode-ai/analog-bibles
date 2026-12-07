# Golden Solution - R009

## Reference answer

The PMOS is off up to $V_X\approx1.9816$ V. During conduction the $V_X$ terminal is the source. With voltages in volts let
$$
d=V_X-1.9,\qquad u=V_X-1-\bigl[0.8+0.4(\sqrt{3.8-V_X}-\sqrt{0.8})\bigr],\qquad
F=1+0.2d.
$$
The saturation-to-triode boundary is $d=u$ at $V_X\approx2.4903$ V. The arrow gives positive $I_X$. With $\beta_p=\mu_p C_{ox}W/L$, the plotted continuous approximation gives
$$
(I_X/\beta_p,g_m/\beta_p)=
\begin{cases}
\bigl(\tfrac12u^2F,uF\bigr),&0<u\le d,\\
\bigl((ud-d^2/2)F,dF\bigr),&u>d .
\end{cases}
$$
The factor $F$ implements first-order CLM in saturation. The sketch also uses it on the triode branch to match the boundary. At 2.3 V the normalized values are 0.07308 V² and 0.3973 V. At 3 V this interpolation gives 0.8723 V² and 1.342 V. The unmodulated triode formula gives 0.715 V² and 1.10 V at 3 V.

![Current and gate transconductance curves](/q/R009/solution-curves.svg)

## Grading notes

+2: Identify the PMOS source, current sign and both boundaries (about 1.982 and 2.490 V). Include saturation CLM and state the triode approximation or matching convention. Both curves and the numbers must agree with the chosen model.

+1: Main regions and trends correct with one numerical or model error.

0: Only one curve or part of the operating range.

−2: Incorrect essential region, direction or trend.
