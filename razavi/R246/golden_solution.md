# Golden Solution - R246

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices (both bulks grounded, with Table 2.1 body-effect parameters $\gamma=0.45\ \mathrm{V^{1/2}}$ and $2|\phi_F|=2\Phi_F=0.9\ \mathrm V$), and use the first-order square-law model neglecting channel-length modulation ($\lambda=0$). For $0\le V_{DD}\le V_{TH0}=0.7\ \mathrm V$, both nodes follow the supply. In conduction, let $I_2$ be the drain current of $M_2$; the equations below give a rising $V_X$ and $V_Y<V_X$. The source-to-bulk voltage and threshold of $M_2$ are $V_{SB2}$ and $V_{TH2}$. Whether the $V_Y$ peak and the triode transition of $M_1$ occur within the illustrative $0$–$3\ \mathrm V$ range (up to the textbook default $V_{DD}=3\ \mathrm V$) depends on the parameters; both occur in the plotted example. At very large $V_{DD}$ in the ideal model, $V_Y$ approaches the positive asymptote $(R_1+R_2)/(\beta R_1R_2)$. Including Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ shifts the peak and triode boundary slightly without changing the three-region qualitative shape.

$$
V_{SB2}=R_2I_2,\qquad
V_{TH2}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB2}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{SB2}+V_{TH2}+\sqrt{2I_2/\beta},\qquad V_{DD}=V_X+R_1I_2.
$$

$$
\frac{V_{DD}-V_Y}{R_1}=
\begin{cases}
\frac{\beta}{2}V_{OV1}^2,& V_Y\ge V_{OV1},\\
\beta(V_{OV1}V_Y-V_Y^2/2),&0\le V_Y<V_{OV1},
\end{cases}
\qquad V_{OV1}=V_X-V_{TH0}.
$$

![Supply sweep of the two node voltages](/q/R246/solution-voltage-sweep.svg)

## Grading notes

- +2: Both nodes follow the supply to 0.7 V. Above it, $V_X$ rises and $V_Y<V_X$ because the grounded-source $M_1$ carries more current. Describe the possible rise, peak, and fall, and the transition of $M_1$ to triode, with the illustrated or parameter-dependent behavior (for example over the default $0$–$3\ \mathrm V$ range). Mentioning body effect and giving numerical examples are optional for grading.
- +1: $V_Y<V_X$ and falling at high supply in the relevant case, with the peak or triode transition missing.
- 0: $V_X$ correct, with $V_Y$ drawn equal or simply parallel to it.
- -2 (asserted as fact): $V_Y>V_X$, $V_Y=V_X$, or $V_X$ clamped near 0.7 V throughout.
