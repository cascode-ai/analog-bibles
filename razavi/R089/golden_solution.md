# Golden Solution - R089

## Reference answer

Use a first-order square-law model with $\beta=\mu_nC_{ox}W/L$, neglecting channel-length modulation. With $u=V_{in}-V_{TH}$ and $V_{TH}=0.7$ V, the node equation is $(V_{DD}-V_{out})/R_D+(V_{in}-V_{out})/R_F=I_D$.

- Cutoff ($u\le0$): $V_{out}=(R_FV_{DD}+R_DV_{in})/(R_D+R_F)$. The positive divider slope continues through turn-on at 0.7 V.
- Saturation ($0<u\le V_{out}$): $I_D=\beta u^2/2$. The slope is $(1/R_F-g_m)(R_D\|R_F)$ with $g_m=\beta u$. A peak occurs at $V_{in}=V_{TH}+1/(\beta R_F)$ if the point lies within the saturation segment and sweep.
- At the triode boundary $V_{out}=u$, so $\beta u^2/2+u/R_D=V_{DD}/R_D+V_{TH}/R_F$. Use the positive root to check whether $V_{in}=V_{TH}+u$ is within the sweep. Beyond it, use $I_D=\beta(uV_{out}-V_{out}^2/2)$. In the example, the falling curve flattens to 0.489 V at 3 V.

![Example transfer characteristic](/q/R089/solution-01.svg)

## Grading notes

- +2 for the rising divider line up to turn-on at 0.7 V and a continuation consistent with KCL and the device regions. Include the peak, falling segment and triode boundary when the chosen parameters put them in the sweep. The final output follows from KCL at $V_{in}=V_{DD}$. A curve that keeps rising earns full credit if the region and slope tests support it.
- +1 for the correct overall curve with an applicable feature missing, such as the peak when it lies within the sweep.
- 0 for using $V_{out}=V_{DD}$ in cutoff while otherwise getting the conducting branch right.
- −2 for reversing the region inequalities or treating $R_F$ as feedback through a source resistance and setting the gain by $R_F$ alone.

