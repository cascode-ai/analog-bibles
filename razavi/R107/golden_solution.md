# Golden Solution - R107

## Reference answer

Use the Table 2.1 model with $V_{DD}=3\,\mathrm V$ and $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$.

With zero DC gate current, there is no drop across $R_1$. The two gates equal the drain voltage $x=V_X$ and both devices are saturated whenever on. With $[z]_+=\max(z,0)$,
$$I_X=\frac{\beta_n}{2}[x-0.7\,\mathrm V]_+^2(1+\lambda_n x)-\frac{\beta_p}{2}[2.2\,\mathrm V-x]_+^2[1+\lambda_p(3\,\mathrm V-x)].$$
Only the PMOS conducts below 0.7 V, both conduct between 0.7 and 2.2 V, and only the NMOS conducts above 2.2 V. The current increases and passes through zero where the two device currents balance. The joins have continuous slopes.

![Illustrative test current](/q/R107/solution-r107.svg)

## Grading notes

+2 points for the indicated current direction, KCL, the curve and applicable transitions, with the zero DC drop across $R_1$, the three saturation/cutoff combinations, and the smooth transition points. An explicit, self-consistent zero-modulation approximation is graded by its own curve and transitions.

+1 point for the basic curve with one relevant boundary or criterion missing.

0 points for a trend alone or an omitted active branch.

−2 points for asserting the opposite current direction or deriving the curve from an incorrect device connection.
