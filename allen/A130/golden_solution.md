# Golden Solution - A130

## Reference answer

Circuits 5 and 6, equally: $R_{out} = 1/(g_{ds1} + g_{ds2}) = 1/(2\lambda I)$.

In circuits 5 and 6, the load is a current source (gate at a dc bias, source at a supply rail, and drain at the output), so $v_{gs} = 0$ and $v_{bs} = 0$ and the output sees only the two drain conductances in parallel: $G_{out} = g_{ds1} + g_{ds2} = 2\lambda I$. Equal $\lambda$ and equal dc bias current make the two equal. In circuits 1–4, the load transistor is diode-connected ($v_{gd} = 0$) with either its gate and drain (circuits 3 and 4) or its source (circuits 1 and 2, looking into the source as in a source follower) at the output, so its $v_{gs}$ varies with $v_{out}$, giving $R_{out} \approx 1/g_m$ (circuits 3–4) or $R_{out} \approx 1/(g_m + g_{mbs})$ (circuits 1–2), much lower than circuits 5 and 6 (typically by one to two orders of magnitude).

## Grading notes

+2: circuits 5 and 6 (both, as equal), with the $1/(g_{ds1} + g_{ds2})$ argument. +1: only one of them named, with correct reasoning that would apply to both. 0: correct reasoning but a claim that one is clearly higher than the other because of $K'$. −2 (asserted as fact): any of circuits 1–4 named, or $R_{out}$ of circuits 5/6 claimed to depend on the input-device $g_m$.
