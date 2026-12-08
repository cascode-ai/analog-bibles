# Golden Solution - R105

## Reference answer

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$.

For a device with overdrive $u$ and drain-source voltage magnitude $d$, the current magnitude is zero when $u\le0$. For $u>0$ it is $\beta(ud-d^2/2)(1+\lambda d)$ when $d<u$ and $\beta u^2(1+\lambda d)/2$ otherwise. Here $\beta=\mu C_{ox}W/L$. The grounded-bulk NMOS threshold is $V_{TH}(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$ for source voltage $s$, with voltages in volts.

Let $x=V_X$, $Y$ be the voltage between $M_3$ and $M_2$, and $J$ be the upper branch current. Then $I_X=I_{D1}-J$. Find $J$ by equating $M_2$ and $M_3$ currents at $Y$, using the gate drives $V_{b1}-x$ and $3\,\mathrm V-V_{b3}$.

- Check the boundaries $Y=V_{b1}-V_{TH}(x)$ and $Y=V_{b3}+0.8\,\mathrm V$ for the upper devices, $V_{b1}=x+V_{TH}(x)$ for $M_2$ cutoff, and $x=V_{b2}-0.7\,\mathrm V$ for lower-device saturation. Mark only those reached.
- If either upper device has nonpositive overdrive, $J=0$. If $V_{b2}\le0.7$ V, only $-J$ contributes. Find any zero crossing by setting $I_{D1}=J$.

![Illustrative test current](/q/R105/solution-r105.svg)

## Grading notes

+2 points for the indicated current direction, KCL, the curve and applicable transitions, with upper-branch current balance at $Y$, including cutoff and checked voltage headroom. An explicit, self-consistent zero-modulation approximation is graded by its own curve and transitions.

+1 point for the basic curve with one relevant boundary or criterion missing.

0 points for a trend alone or an omitted active branch.

−2 points for asserting the opposite current direction or deriving the curve from an incorrect device connection.
