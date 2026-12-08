# Golden Solution - R119

## Reference answer

A source follower $M_2$ with current-source load $M_1$ ($R_S = r_{O1}$) and a current source $M_3$ in its drain ($R_D = r_{O3}$):
$A_v=\dfrac{g_{m2}r_{O1}r_{O2}}{r_{O1}+r_{O2}+r_{O3}+g_{m2}r_{O1}r_{O2}}$, with $0<A_v<1$ for finite positive parameters.

- Current through $M_2$: $i = g_{m2}(v_{in} - v_{out}) + (v_D - v_{out})/r_{O2}$, $v_D = -ir_{O3}$, $v_{out} = ir_{O1}$.
- With $\epsilon=(r_{O1}+r_{O2}+r_{O3})/(g_{m2}r_{O1}r_{O2})$, the exact gain is $1/(1+\epsilon)$. For $\epsilon\ll1$, $A_v\approx1-\epsilon$. Omitting $r_{O3}$ from the exact denominator instead requires $r_{O3}\ll r_{O1}+r_{O2}+g_{m2}r_{O1}r_{O2}$.

## Grading notes

- +2 for the exact gain or an equivalent form.
- +1 for a gain approximation with its applicable condition above, or a single local algebra slip in otherwise correct work.
- 0 for a sound starting model with a substantive derivation error or an unsupported approximation.
- −2 for asserting negative gain or gain above one, or taking the output at the drain of $M_2$.
