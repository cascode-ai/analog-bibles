# Golden Solution - A238

## Reference answer

$A_v = \dfrac{g_{m1}+g_{m2}}{g_{m1}+g_{m2}+1/R_L}$ = 0.5 V/V (with the 500-Ω load); $R_{out} = 1/(g_{m1}+g_{m2})$ = 500 Ω.

- $g_{m1} = \sqrt{2\cdot100\cdot50\cdot100}$ µS = 1 mS; $g_{m2} = \sqrt{2\cdot50\cdot100\cdot100}$ µS = 1 mS.
- Both followers drive the output in parallel: $R_{out} = 1/(2\ \mathrm{mS})$ = 500 Ω (λ = 0, no body effect).
- With $R_L$ = 500 Ω the gain is $R_L/(R_L+R_{out})$ = 0.5 (unloaded it would be 1).
- Check of the bias: at $v_{IN}$ = 0, $V_{GS1} = V_{SG2}$ = 0.7 V gives $\frac{100\cdot50}{2}(0.2)^2$ = 100 µA and $\frac{50\cdot100}{2}(0.2)^2$ = 100 µA, consistent with $v_{OUT}$ = 0.

## Grading notes

+2: $R_{out}$ = 500 Ω (excluding $R_L$) and $A_v$ = 0.5 V/V with $R_L$ = 500 Ω (the unloaded value 1 may also be mentioned), using $g_{m1} = g_{m2} = 1\ \mathrm{mS}$ in parallel. +1: correct parallel-follower model ($g_{m1}+g_{m2}$) with a single minor omission or slip: $R_{out}$ = 500 Ω right and gain given as 1 (unloaded) without addressing $R_L$; $A_v$ = 0.5 right while $R_{out}$ includes $R_L$ (250 Ω); or an arithmetic slip in only one transconductance propagated consistently to $R_{out}$ and $A_v$. 0: correct parallel-follower method ($R_{out} = 1/(g_{m1}+g_{m2})$ and $A_v = R_L/(R_L+R_{out})$), with either one of $R_{out}$ and $A_v$ wrong by a calculation slip (outside the +1 load-convention omissions), both transconductances wrong by a slip (e.g., dropping the factor of 2 in $g_m = \sqrt{2K'(W/L)I_D}$, giving $g_m \approx 0.707\ \mathrm{mS}$, $R_{out} \approx 707\ \Omega$, $A_v \approx 0.414$), or independent arithmetic slips leaving both final values wrong. −2 (asserted as fact): only one transistor's $g_m$ used ($R_{out}$ = 1 kΩ, $A_v = 1/3$), gain > 1, or the stage treated as an inverting common-source amplifier.
