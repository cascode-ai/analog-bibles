# Golden Solution - R333

## Reference answer

$$\overline{V_{n,in}^2} = 4kT\left[\frac{\gamma}{g_m} + R_S + \frac{(1+g_mR_S)^2}{g_m^2R_D}\right]$$

- $M_1$: its drain noise current is equivalent to a gate voltage $4kT\gamma/g_m$ for any source impedance ($\lambda = 0$, no body effect).
- $R_S$: its noise voltage $4kTR_S$ in series with the source acts like a voltage at the gate (only $V_{GS}$ matters), so it is referred one-to-one.
- $R_D$: output noise $4kTR_D$; the voltage gain is $A_v = -g_mR_D/(1+g_mR_S)$, so it refers to $4kTR_D(1+g_mR_S)^2/(g_mR_D)^2$.

## Grading notes

+2: all three terms in any algebraically equivalent form (including expanded terms, $4kT[\gamma/g_m + R_S + (1/g_m + R_S)^2/R_D]$, or the corresponding RMS noise voltage density $\sqrt{\dots}$ explicitly labelled in $\mathrm{V/\sqrt{Hz}}$), with the correct degeneration factor $(1+g_mR_S)^2$ on the $R_D$ term. +1: correct $M_1$ and $R_S$ terms, but omitting the $(1+g_mR_S)^2$ degeneration factor on the $R_D$ term only (i.e., writing $4kT/(g_m^2R_D)$ by forgetting source degeneration when referring $R_D$'s noise), or another single minor algebraic slip. 0: correct method, but two terms wrong or one noise source (e.g., $R_S$) omitted by oversight (without asserting it is noiseless). -2 (asserted as fact): dividing $R_S$ noise by the voltage gain (or $A_v^2$) or multiplying it by $g_m^2$; explicitly asserting any resistor or $M_1$ is noiseless; writing the $M_1$ input-referred voltage term as $4kT\gamma g_m$; or asserting across the referral that $R_S$ does not affect the signal voltage gain ($|A_v| = g_mR_D$) so that the degenerated output noise of $M_1$ or $R_S$ is divided by the wrong gain (yielding a spurious $(1+g_mR_S)^{-2}$ attenuation on $M_1$ or $R_S$).
