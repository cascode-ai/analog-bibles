# Golden solution - R259

## Reference answer

For the usual sizing $u_U=\sqrt{2I_{REF}/\beta_{34}}<V_{TH0}$, let $u_L=\sqrt{2I_{REF}/\beta_{12}}$, $X_0=V_{TH0}+u_L$, and $H(s)=s+V_{TH}(s)$ with body effect. While the output upper device remains saturated, $I_{out}=I_{REF}$ on the following branches:

| Bias range | Voltages |
|---|---|
| Just above $V_{TH0}+u_U$ | $V_A=V_B$ rises from zero and $V_X$ falls from its ideal divergence, with the lower pair in triode. |
| $H(u_L)+u_U\le V_b\le X_0+V_{TH}(X_0-u_U)$ | $V_X=X_0$ and $H(V_A)=H(V_B)=V_b-u_U$. |
| Above the second boundary | $V_X=X_0$, $V_A$ approaches $X_0$ from below and $V_B$ continues to follow $H(V_B)=V_b-u_U$. |

There is no finite solution at or below the first limit for a fixed positive ideal $I_{REF}$. If $u_U>V_{TH0}$, a simultaneous-triode region can change the current transfer.

![Bias sweep showing output current and all three voltages](/q/R259/solution-sweep.svg)

## Grading notes

- +2: Gives the normal, low-bias and high-bias branches, including the headroom loss at low bias and the splitting of $V_A$ and $V_B$ at high bias. Accepts a correct general analysis or a usual-sizing analysis, and either the ideal divergence or a finite-compliance explanation at the low end.
- +1: Gives the normal branch and one edge branch correctly.
- 0: Describes only the normal branch.
- -2 (asserted as fact): Has $V_X$ follow $V_b$, makes $I_{out}$ proportional to $V_b$, makes $V_A$ decrease, clamps $V_B$ with $V_A$ without a valid condition, or misreads the circuit connections.
