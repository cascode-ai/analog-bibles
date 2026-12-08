# Golden Solution - R104

## Reference answer

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$.

For a device with overdrive $u$ and drain-source voltage magnitude $d$, the current magnitude is zero when $u\le0$. For $u>0$ it is $\beta(ud-d^2/2)(1+\lambda d)$ when $d<u$ and $\beta u^2(1+\lambda d)/2$ otherwise. Here $\beta=\mu C_{ox}W/L$. The grounded-bulk NMOS threshold is $V_{TH}(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$ for source voltage $s$, with voltages in volts.

Write $x=V_X$ and $I_X=I_{D2}-I_{D1}$ in the indicated direction. For $M_1$ use overdrive $u_1=V_{b1}-x-V_{TH}(x)$ and drain-source voltage $3\,\mathrm V-x$. For $M_2$ use $a_2=V_{b2}-0.7\,\mathrm V$ and drain-source voltage $x$.

- $M_2$ is off if $a_2\le0$. Otherwise it enters saturation at $x=a_2$ if that boundary is reached.
- $M_1$ cuts off at $x+V_{TH}(x)=V_{b1}$ if reached. While on it is saturated for $V_{b1}\le 3\,\mathrm V+V_{TH}(x)$ and in triode otherwise.
- $I_X$ increases whenever either branch varies. The start is negative if $M_1$ is on at $x=0$, and an interior zero crossing occurs when the endpoint currents have opposite signs. After $M_1$ cuts off, a saturated $M_2$ gives a straight line of slope $\lambda_n\beta_2a_2^2/2$.

![Illustrative test current](/q/R104/solution-01.svg)

## Grading notes

+2 points for the indicated current direction, KCL, the curve and applicable transitions, with both bias cutoffs, the source body effect, and a tail consistent with the model. An explicit, self-consistent zero-modulation approximation is graded by its own curve and transitions.

+1 point for the basic curve with one relevant boundary or criterion missing.

0 points for a trend alone or an omitted active branch.

−2 points for asserting the opposite current direction or deriving the curve from an incorrect device connection.
