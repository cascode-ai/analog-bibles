# Golden solution - R252

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices, take both bulks grounded with Table 2.1 parameters $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, and $2|\phi_F|=0.9\ \mathrm{V}$, use the default $V_{DD}=3\ \mathrm{V}$ and an ideal $I_{REF}$, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. Raising the source of $M_1$ weakens it, so both $V_X$ and $V_Y$ rise until $M_1$ cuts off. The diode-connected $M_2$ limits the change of X when its incremental conductance is large. The flat voltages $V_{Xf},V_{Yf}$ are set by the diode and the divider:
$$f(V_{Xf})=I_{REF}+\frac{V_{DD}-V_{Xf}}{R_1+R_2},\qquad
V_{Yf}=V_{Xf}+\frac{R_2}{R_1+R_2}(V_{DD}-V_{Xf}).$$
Here $f(V_X)=\tfrac12\beta\max(V_X-V_{TH0},0)^2$ is the grounded-source diode current of $M_2$. Cutoff is reached when $V_1+V_{TH1}(V_1)=V_{Xf}$ with $V_{SB1}=V_1$. If this boundary lies beyond the sweep, the rising branch continues through the sweep. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) causes only minor quantitative shifts in the cutoff point and plateau levels without altering the rising and flat-plateau behavior.

![Example node voltages with the output-device source swept](/q/R252/solution-voltages.svg)

## Grading notes

- +2: Gives rising $V_Y$ and rising $V_X$ before cutoff, the cutoff condition, and constant voltages afterward with $V_Y$ at the $R_1$–$R_2$ divider between $V_{DD}$ and $V_X$.
- +1: Correct cutoff and plateau with $V_X$ taken exactly constant or the flat $V_Y$ unspecified. Also give +1 when the only error is in the body-effect formula, which changes the cutoff voltage and leaves the plateau levels intact.
- 0: Gives rising $V_Y$ but misses an applicable cutoff.
- -2 (asserted as fact): Gives falling $V_Y$, makes $V_X$ track $V_1$, or puts the flat $V_Y$ at $V_{DD}$ or $V_X$ in disregard of the divider.
