# Golden solution - R251

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices, take both bulks grounded with Table 2.1 parameters $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, and $2|\phi_F|=0.9\ \mathrm{V}$, use the default $V_{DD}=3\ \mathrm{V}$ and an ideal $I_{REF}$, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. Raising the source of the diode-connected $M_2$ raises $V_X$ while the diode conducts. $V_Y$ falls wherever $g_{m1}R_2>1$ and rises wherever $g_{m1}R_2<1$, where $g_{m1}$ is evaluated in $M_1$'s actual region.

After $M_2$ cuts off, the constant voltages $V_{Xf},V_{Yf}$ satisfy
$$V_{Xf}=V_{Yf}+R_2 I_{REF},\qquad
I_{D1}(V_{Xf},V_{Yf})=(V_{DD}-V_{Yf})/R_1+I_{REF}.$$
The cutoff occurs when $V_1+V_{TH2}(V_1)=V_{Xf}$, with the source-to-bulk voltage of $M_2$ equal to $V_1$. If the cutoff lies beyond the sweep, the curves retain their on-state branch throughout. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) only shifts the boundaries and plateau levels slightly without changing the $g_{m1}R_2$ trend criterion or the cutoff plateau after source-drain swap.

![Node voltages with the diode source swept](/q/R251/solution-voltages.svg)

## Grading notes

- +2: Gives rising $V_X$, the applicable trend of $V_Y$ (usually falling, with the $g_{m1}R_2$ criterion for alternate cases), correct cutoff condition including possible absence in the sweep, and the constant levels with $V_{Xf}-V_{Yf}=R_2I_{REF}$.
- +1: Correct initial trends and cutoff, with the flat levels unspecified.
- 0: Correct initial trends with the applicable cutoff missed.
- -2 (asserted as fact): Claims $M_2$ always stays on without a parameter condition, claims $V_Y$ always rises or rises where $g_{m1}R_2>1$, or places the source of $M_1$ at $V_1$.
