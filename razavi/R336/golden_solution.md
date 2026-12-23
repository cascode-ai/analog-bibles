# Golden Solution - R336

## Reference answer

$$\overline{V_{n,in}^2} = \frac{4kT\gamma}{g_{m1}} + 4kTR_S + \frac{4kT\gamma g_{m2}(1+g_{m1}R_S)^2}{g_{m1}^2}$$

- $M_1$ and $R_S$: gate-referred $4kT\gamma/g_{m1}$ and $4kTR_S$ (a source series voltage acts like a gate voltage).
- $M_2$: its noise current flows into the load impedance $1/g_{m2}$, giving $4kT\gamma/g_{m2}$ at the output; the voltage gain is $A_v = -g_{m1}/[g_{m2}(1+g_{m1}R_S)]$, so it refers to $4kT\gamma g_{m2}(1+g_{m1}R_S)^2/g_{m1}^2$.

## Grading notes

+2: all three terms in any algebraically equivalent form (including factored $4kT[\dots]$ or $\gamma g_{m2}(1/g_{m1} + R_S)^2$, or the corresponding RMS noise voltage density $\sqrt{\dots}$ explicitly labelled as $\mathrm{V/\sqrt{Hz}}$), with the $(1+g_{m1}R_S)^2$ degeneration factor on the $M_2$ term. +1: correct $M_1$ and $R_S$ terms, but omitting the $(1+g_{m1}R_S)^2$ factor on the $M_2$ term only (i.e., writing $4kT\gamma g_{m2}/g_{m1}^2$ by forgetting source degeneration when referring $M_2$'s noise), or another single minor algebraic slip. 0: correct method, but two terms wrong or one noise source omitted by oversight (without asserting that it is noiseless). -2 (asserted as fact): $M_2$ treated as an ideal current source with infinite impedance or explicitly asserted to be a noiseless load; the $R_S$ noise voltage divided by the voltage gain (or $A_v^2$); or asserting that $R_S$ does not affect the voltage gain ($|A_v| = g_{m1}/g_{m2}$) across the referral so that $M_1$'s or $R_S$'s output noise is divided by the wrong gain (yielding a spurious $(1+g_{m1}R_S)^{-2}$ attenuation on $M_1$ or $R_S$).
