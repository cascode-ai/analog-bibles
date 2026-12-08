# Golden Solution - R108

## Reference answer

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$.

With $x=V_X$, the tester supplies $I_X=I_{D1}-|I_{D2}|$. The overdrives are $a=V_{b2}-0.7\,\mathrm V$ and $b=2.2\,\mathrm V-V_{b1}$, and the drain-voltage magnitudes are $x$ and $3\,\mathrm V-x$, respectively. A device is off for nonpositive overdrive.

For conducting devices, $x=a$ is the NMOS saturation boundary and $x=c=V_{b1}+0.8\,\mathrm V$ is the PMOS saturation boundary. If $a<c$, both saturate between the boundaries. There the slope is $\lambda_n I_{10}+\lambda_p I_{20}$, with $I_{10}=\beta_n a^2/2$ and $I_{20}=\beta_p b^2/2$. If $c<a$ and both devices conduct, both are in triode between the boundaries. Mark the boundaries and zero crossing only if reached within the sweep.

![Illustrative test current](/q/R108/solution-01.svg)

## Grading notes

+2 points for the indicated current direction, KCL, the curve and applicable transitions, with both bias checks and the actual region order, with a positive slope when both devices are saturated under Table 2.1. An explicit, self-consistent zero-modulation approximation is graded by its own curve and transitions.

+1 point for the basic curve with one relevant boundary or criterion missing.

0 points for a trend alone or an omitted active branch.

−2 points for asserting the opposite current direction or deriving the curve from an incorrect device connection.
