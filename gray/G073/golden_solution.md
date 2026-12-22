# Golden Solution - G073

## Reference answer

$$
A_{dm}=-\frac{g_m\left(R_C\parallel \tfrac{R_L}{2}\right)}{1+g_mR_E/2},
\qquad
A_{cm}=0.
$$

- In differential mode, the midpoints of $R_L$ and $R_E$ are at AC ground. Each half is a common-source stage with source degeneration $R_E/2$ and drain load $R_C\parallel(R_L/2)$. With body effect neglected and $\lambda=0$, its effective transconductance is $G_m=g_m/(1+g_mR_E/2)$. The half-circuit input and output are $v_{id}/2$ and $v_{od}/2$, so their ratio is $A_{dm}$.
- In common mode, both ends of each bridging resistor move together, so $R_L$ and $R_E$ carry no small-signal current. Each ideal bias current source is a small-signal open circuit. Kirchhoff's current law at the source node gives $i_d=g_mv_{gs}=0$, so $A_{cm}=0$ and the ideal common-mode rejection ratio is infinite.
- For the square-law bias model, $g_m=\sqrt{2\mu_nC_{ox}(W/L)I_{EE}}$ when each transistor carries the bias current $I_{EE}$. The MOS gates draw no small-signal current, so the input resistances are infinite.

## Grading notes

- +2 points for both correct gains supported by half-circuit reasoning, including the differential-mode drain load $R_C\parallel(R_L/2)$, source degeneration $R_E/2$, and the ideal source bias that gives $A_{cm}=0$.
- +1 point if the $A_{dm}$ expression has the correct structure with one minor slip, or if $A_{cm}=0$ is the only correct gain, even when its justification is weak or missing. The latter criterion takes precedence over the 0-point criterion.
- 0 points if only one gain is correct and neither +1 criterion applies.
- −2 points for asserting any of the following as fact. The differential half circuit uses the full $R_L$ or $R_E$. The common-mode gain has a nonzero finite value such as $-R_C/(R_E/2)$. Bipolar parameters such as $r_\pi$ or $\beta_0$ are carried over in a way that changes the MOS result.
