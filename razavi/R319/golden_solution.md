# Golden Solution - R319

## Reference answer

$$
R_{in}=\frac{R_1+r_O}{1+(g_m+g_{mb})r_O}.
$$

Gate, bulk and $V_{DD}$ are at ac ground. With a test voltage $v_X$ and current $i_X$ entering X, $v_Y=i_XR_1$ and $i_X=(g_m+g_{mb})v_X+(v_X-v_Y)/r_O$. Substitution gives the result. For a Miller derivation use the positive gain $A_v=v_Y/v_X=[1+(g_m+g_{mb})r_O]R_1/(R_1+r_O)$ and add the input conductances $g_m+g_{mb}$ and $(1-A_v)/r_O$.

## Grading notes

- +2: Correct resistance in any equivalent form. Direct KCL and the Miller derivation are equally valid.
- +1: Correct with $g_{mb}$ omitted, or correct Miller gain and split with a slip in the final combination.
- 0: Correct approach but wrong X-to-Y gain, such as $(g_m+g_{mb})R_1$ without the $r_O$ terms, leading only to an approximation.
- -2 (asserted as fact): Claim $1/(g_m+g_{mb})$, infinity, or $R_1+r_O$ as the exact general result, or use $-A_v$ as the Miller gain.
