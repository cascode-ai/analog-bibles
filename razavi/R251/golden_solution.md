# Golden solution - R251

## Reference answer

Raising the source of the diode-connected $M_2$ raises $V_X$ while the diode conducts. $V_Y$ falls wherever $g_{m1}R_2>1$ and rises wherever $g_{m1}R_2<1$, where $g_{m1}$ is evaluated in $M_1$'s actual region.

After $M_2$ cuts off, the constant voltages $V_{Xf},V_{Yf}$ satisfy
$$V_{Xf}=V_{Yf}+R_2 I_{REF},\qquad
I_{D1}(V_{Xf},V_{Yf})=(V_{DD}-V_{Yf})/R_1+I_{REF}.$$
The cutoff occurs when $V_1+V_{TH2}(V_1)=V_{Xf}$, with the source-to-bulk voltage of $M_2$ equal to $V_1$. If the cutoff lies beyond the sweep, the curves retain their on-state branch throughout.

![Node voltages with the diode source swept](/q/R251/solution-voltages.svg)

## Grading notes

- +2: Gives rising $V_X$, the applicable trend of $V_Y$ (usually falling, with the $g_{m1}R_2$ criterion for alternate cases), correct cutoff condition including possible absence in the sweep, and the constant levels with $V_{Xf}-V_{Yf}=R_2I_{REF}$.
- +1: Correct initial trends and cutoff, with the flat levels unspecified.
- 0: Correct initial trends with the applicable cutoff missed.
- -2 (asserted as fact): Claims $M_2$ always stays on without a parameter condition, claims $V_Y$ always rises or rises where $g_{m1}R_2>1$, or places the source of $M_1$ at $V_1$.
