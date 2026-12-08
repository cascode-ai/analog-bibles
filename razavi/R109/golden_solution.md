# Golden Solution - R109

## Reference answer

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$.

$F(u,d;\beta,\lambda)$ is the Level 1 current magnitude for overdrive $u$ and drain-source voltage magnitude $d$. It is zero for $u\le0$. Otherwise use $\beta(ud-d^2/2)(1+\lambda d)$ for $d<u$ and $\beta u^2(1+\lambda d)/2$ for $d\ge u$, where $\beta=\mu C_{ox}W/L$.

Let $x=V_X$ and $a=V_b-0.7\,\mathrm V$. The test current is
$$I_X=F(a,x;\beta_n,\lambda_n)-\tfrac12\beta_p[2.2\,\mathrm V-x]_+^2[1+\lambda_p(3\,\mathrm V-x)],$$
where $[z]_+=\max(z,0)$. The PMOS is diode-connected and saturated whenever it conducts, and cuts off at 2.2 V. A positively biased NMOS enters saturation at $x=a$ if reached. With $a\le0$, only the PMOS conducts and $I_X=0$ from 2.2 V onward. With $a>0$, the curve crosses zero before PMOS cutoff. If the NMOS saturates, its PMOS-off tail has slope $\lambda_n\beta_n a^2/2$.

![Illustrative test current](/q/R109/solution-01.svg)

## Grading notes

+2 points for the indicated current direction, KCL, the curve and applicable transitions, with the diode-connected PMOS, its cutoff, and the actual NMOS region and corresponding tail. An explicit, self-consistent zero-modulation approximation is graded by its own curve and transitions.

+1 point for the basic curve with one relevant boundary or criterion missing.

0 points for a trend alone or an omitted active branch.

−2 points for asserting the opposite current direction or deriving the curve from an incorrect device connection.
