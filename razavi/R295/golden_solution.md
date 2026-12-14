# Golden Solution - R295

## Reference answer

$$
Z_{in}=\frac{1}{g_m+g_{mb}}\left(1+\frac{g_m}{sC_2}\right).
$$

The source test current $I_x$ flows through the channel and then through $C_1$ and $C_2$, giving $V_G=I_x/(sC_2)$. With the bulk grounded, the drain-to-source current is $g_m(V_G-V_S)-g_{mb}V_S=-I_x$. Solve for $V_S/I_x$. For $g_{mb}=0$, the result is $1/g_m+1/(sC_2)$.

## Grading notes

+2: the body-effect form above, or $Z_{in} = 1/g_m + 1/(C_2s)$ with the body effect explicitly neglected; plus the argument that all the test current flows through $C_1$ and $C_2$ (ideal $I_1$) so that $C_1$ drops out. +1: $1/g_m + 1/(C_2s)$ with the body effect silently ignored, or the correct result with a sketchy justification. 0: correct method with a slip (e.g., $1/g_m + 1/(C_1s)$ from mixing up the capacitors through a slip). -2 (asserted as fact): $C_1$ and $C_2$ combined in series or in parallel and that combination used as the input capacitance (losing the gate-node control, e.g. $Z_{in} = 1/g_m + (C_1+C_2)/(C_1C_2s)$); replacing the $C_1$–$C_2$ string by its series equivalent from drain to ground while keeping $v_g = v_dC_1/(C_1+C_2)$ is a valid route and earns full credit if it reaches the result. Also -2: a negative resistance claimed (as in a Colpitts structure with the gate driven), or $M_1$ misread (e.g., the input taken at the drain).
