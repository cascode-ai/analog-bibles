# Golden Solution - R106

## Reference answer

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$.

The grounded-bulk NMOS threshold is $V_{TH}(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$ for source voltage $s$, with voltages in volts.

$F(u,d;\beta,\lambda)$ is the Level 1 current magnitude for overdrive $u$ and drain-source voltage magnitude $d$. It is zero for $u\le0$. Otherwise use $\beta(ud-d^2/2)(1+\lambda d)$ for $d<u$ and $\beta u^2(1+\lambda d)/2$ for $d\ge u$, where $\beta=\mu C_{ox}W/L$.

Let $x=V_X$ and $P$ be the internal node voltage. Treat the drawn $I_1$ source as ideal within its compliance range. Then $I_X=I_{D1}(P)-I_1$. Use the signed $M_2$ current with $s=\min(x,P)$ as its source voltage, $d=|x-P|$, and overdrive $V_{b1}-s-V_{TH}(s)$. Solve the equality
$$I_{D1}(P)-I_1=\operatorname{sgn}(x-P)F(V_{b1}-s-V_{TH}(s),d;\beta_2,\lambda_n).$$
An active $M_2$ crosses zero at $x=P$ when $I_{D1}(P)=I_1$. An off $M_2$ can yield a zero interval if this current balance has an admissible $P$. Locate $M_1$ saturation at $P=V_{b2}-0.7\,\mathrm V$ and $M_2$ saturation at $d=V_{b1}-s-V_{TH}(s)>0$, when reached. If there is no allowed $P$ for the ideal source, that portion requires its compliance characteristic.

![Illustrative test current](/q/R106/solution-r106.svg)

## Grading notes

+2 points for the indicated current direction, KCL, the curve and applicable transitions, with the source compliance assumption, the signed branch including reverse or off operation when applicable, and the boundaries actually reached. An explicit, self-consistent zero-modulation approximation is graded by its own curve and transitions.

+1 point for the basic curve with one relevant boundary or criterion missing.

0 points for a trend alone or an omitted active branch.

−2 points for asserting the opposite current direction or deriving the curve from an incorrect device connection.
