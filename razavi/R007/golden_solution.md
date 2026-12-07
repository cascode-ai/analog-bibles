# Golden Solution - R007

## Reference answer

For $0\le V_X<1$ V the $V_X$ terminal is the source, the channel is in triode, and $I_X<0$ by the arrow. Let $d=1-V_X$, $u=1.9-V_X-V_{TH}(V_X)$, with
$$V_{TH}(V_{SB})=0.7+0.45\bigl(\sqrt{0.9+V_{SB}}-\sqrt{0.9}\bigr).$$
The triode expressions are $I_X/\beta=-(ud-d^2/2)$ and $g_m/\beta=d$, where $\beta=\mu_n C_{ox}W/L$. Both quantities pass through zero at 1 V.

Above 1 V the 1 V node becomes the source. Write $d=V_X-1$, $u=0.9-V_{TH}(1)\approx0.006625$ V and $F=1+0.1d$. Use the same factor on both upper branches as a continuous first-order interpolation at $d=u$:
$$
(I_X/\beta,g_m/\beta)=
\begin{cases}
\bigl((ud-d^2/2)F,dF\bigr),&0<d<u,\\
\bigl(\tfrac12u^2F,uF\bigr),&d\ge u.
\end{cases}
$$
Saturation starts at 1.006625 V. At 3 V, $I_X/\beta\approx2.634\times10^{-5}\ \mathrm{V^2}$ and $g_m/\beta\approx0.007950$ V. The tiny overdrive limits the accuracy of this square-law estimate.

![Current and gate transconductance curves](/q/R007/solution-curves.svg)

## Grading notes

+2: Correct source swap, signed reverse triode current, zero crossing, body effect and short upper triode segment. Include the slight CLM rise in saturation, or show a nearly zero segment and explain the weak-overdrive limitation. Distinguish gate transconductance from the sweep derivative.

+1: Main regions and trends correct with one numerical or model error.

0: Only one curve or part of the operating range.

−2: Incorrect essential region, direction or trend.
