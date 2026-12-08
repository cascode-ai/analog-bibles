# Golden Solution - R097

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

For $a=V_b-0.7\,\mathrm V>0$, $V_{out}=0$ up to $V_{in}=0.7$ V. Above this, solve $I_{D1}=I_{D2}$ using $V_{SB1}=V_{out}$ and $V_{SB2}=0$. $M_1$ saturates whenever it conducts because its drain is at $V_{DD}\ge V_{in}$.

- $M_2$ starts in triode and reaches saturation at $V_{out}=a$ if the input sweep reaches this point. The rising slope is $g_{m1}/(g_{m1}+g_{mb1}+g_{ds1}+g_{ds2})<1$.
- If $a\le0$, $M_2$ gives no DC pull-down. The output can float, and its level can depend on charge history or leakage.

![Illustrative characteristic](/q/R097/solution-plot.svg)

## Grading notes

+2 for KCL, body effect, $M_1$ saturation when on, and a justified sketch with the transitions actually reached. Include the zero-output interval when $M_2$ can pull down, or justify the floating case. +1 for a correct follower with one relevant boundary or slope effect missing. 0 for a rise without regions. −2 for asserting inversion, slope greater than one, or $M_1$ in triode. An explicit $\lambda=0$ approximation may use $1/(1+g_{mb1}/g_{m1})$ when both devices saturate.
