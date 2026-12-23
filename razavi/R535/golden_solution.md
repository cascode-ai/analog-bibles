# Golden Solution - R535

## Reference answer

$I_{out} = \dfrac{2}{R_S^2}\left(\dfrac{1}{\sqrt{\beta_1}} - \dfrac{1}{\sqrt{\beta_2}}\right)^2 = \dfrac{2}{\mu_nC_{ox}(W/L)_1R_S^2}\left(1 - \dfrac{1}{\sqrt{K}}\right)^2$ with $K = (W/L)_2/(W/L)_1 = \beta_2/\beta_1$; a nonzero solution requires $\beta_2 > \beta_1$ ($M_2$ with the larger $W/L$; wider if the channel lengths are equal). The result is independent of $V_{DD}$, and there is no body-effect error because both NMOS sources and bulks are grounded.

Derivation:
- $M_3$ and $M_4$ are identical saturated PMOS devices sharing the same $V_{SG}$ (with $\lambda = 0$), and MOSFET gates draw no DC current, so $I_{D4} = I_{D3} = I_{D2} = I_{out}$.
- $R_S$ is connected between the gate of $M_1$ (drain of $M_4$) and the drain of $M_1$, which also drives the gate of $M_2$. All of $I_{D4} = I_{out}$ flows downward through $R_S$ into $M_1$, and both NMOS sources are grounded, giving $V_{GS1} = V_{GS2} + I_{out}R_S$.
- Square law, same $V_{TH}$ (both sources and bulks at ground): $V_{TH} + \sqrt{2I_{out}/\beta_1} = V_{TH} + \sqrt{2I_{out}/\beta_2} + I_{out}R_S$, so $\sqrt{2I_{out}}\,(1/\sqrt{\beta_1} - 1/\sqrt{\beta_2}) = I_{out}R_S$, which yields the result for $I_{out} > 0$ (requiring $\beta_2 > \beta_1$).
- Side conditions: $M_1$ has $V_{DS1} = V_{GS2}$ and stays saturated if $I_{out}R_S \le V_{TH}$; $M_2$ and $M_4$ stay saturated for $V_{DD} \ge \max(V_{GS2} - V_{TH} + |V_{GS3}|,\; V_{GS1} + |V_{GS3}| - |V_{THP}|)$. The loop also admits $I_{out} = 0$, so a start-up circuit is still needed.

## Grading notes

+2: correct loop relation $V_{GS1} = V_{GS2} + I_{out}R_S$ with equal branch currents $I_{D4} = I_{D1} = I_{R_S} = I_{out}$ (any equivalent current label such as $I_{REF}$ is acceptable), and the final $I_{out}$ expression in any equivalent form, with $\beta_2 > \beta_1$ stated or implied. Remarks on the absence of body effect, start-up, or the saturation bounds (e.g., $I_{out}R_S \le V_{TH}$ for $M_1$) are a plus. +1: correct loop relation and functional dependence on $\beta_1, \beta_2, R_S$, with a minor slip (such as dropping the factor of 2 from the square law or omitting the $\beta_2 > \beta_1$ condition). 0: correct loop equation set up but not solved, or solved with a structural algebraic error that alters the functional form of the result. -2 (asserted as fact): reversed relation $V_{GS2} = V_{GS1} + I_{out}R_S$ (so that $M_1$ must be the wider device), a result that depends on $V_{DD}$, or $R_S$ read as carrying a different current from $I_{out}$.
