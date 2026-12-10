# Golden solution - R259

## Reference answer

Assume matched lower and upper pairs ($M_1=M_2$ with $\beta_{12}=\mu_n C_{ox}(W/L)_{1,2}$, $M_3=M_4$ with $\beta_{34}=\mu_n C_{ox}(W/L)_{3,4}$), a fixed positive ideal $I_{REF}$, grounded bulks ($V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, $2|\phi_F|=0.9\ \mathrm{V}$ from Table 2.1), $V_{DD}=3\ \mathrm{V}$, and the first-order square-law model neglecting channel-length modulation ($\lambda=0$).

For the usual sizing $u_U=\sqrt{2I_{REF}/\beta_{34}}<V_{TH0}$, let $u_L=\sqrt{2I_{REF}/\beta_{12}}$, $X_0=V_{TH0}+u_L$, and $H(s)=s+V_{TH}(s)$ with body effect $V_{TH}(s)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|})$. While $M_3$ remains saturated, the first-order ($\lambda=0$) model gives $I_{out}=I_{REF}$ on the following branches:

| Bias range | Voltages |
|---|---|
| Just above $V_{TH0}+u_U$ | $V_A=V_B$ rises from zero and $V_X$ falls from its ideal divergence, with the lower pair in triode. |
| $H(u_L)+u_U\le V_b\le X_0+V_{TH}(X_0-u_U)$ | $V_X=X_0$ and $H(V_A)=H(V_B)=V_b-u_U$ (all four devices saturated). |
| Above the second boundary | $V_X=X_0$, $V_A$ approaches $X_0$ from below ($M_4$ in triode) and $V_B$ continues to follow $H(V_B)=V_b-u_U$. |

There is no finite solution at or below $V_{b,\min}=V_{TH0}+u_U$ for a fixed positive ideal $I_{REF}$. If $u_U>V_{TH0}$, a simultaneous-triode region can change the current transfer. Retaining Table 2.1's $\lambda=0.1\ \mathrm{V}^{-1}$ preserves the three-branch voltage behavior, while in the high-bias $M_4$-triode region the growing $V_B-V_A$ causes $I_{out}$ to rise slightly above $I_{REF}$ as $I_{out}/I_{REF}\approx(1+\lambda V_B)/(1+\lambda V_A)$ (about $+8.5\%$ at $V_b=3\ \mathrm{V}$ in the plotted example).

![Bias sweep showing output current and all three voltages](/q/R259/solution-sweep.svg)

## Grading notes

- +2: Gives the normal, low-bias and high-bias branches, including the headroom loss at low bias and the splitting of $V_A$ and $V_B$ at high bias. Accepts a correct general analysis or a usual-sizing analysis, either the ideal divergence or a finite-compliance explanation at the low end, and either constant $I_{out}=I_{REF}$ ($\lambda=0$) or a mild channel-length-modulation rise in $I_{out}$ at high bias ($\lambda=0.1\ \mathrm{V}^{-1}$).
- +1: Gives the normal branch and one edge branch correctly.
- 0: Describes only the normal branch.
- -2 (asserted as fact): Has $V_X$ follow $V_b$, treats $V_b$ as controlling $I_{out}$ directly (e.g., $I_{out}$ proportional to $V_b$, beyond a small channel-length-modulation drift), makes $V_A$ decrease, clamps $V_B$ with $V_A$ without a valid condition, or misreads the circuit connections.
