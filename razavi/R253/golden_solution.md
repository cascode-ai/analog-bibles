# Golden Solution - R253

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the three identical NMOS devices, take all bulks grounded with Table 2.1 parameters $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, and $2|\phi_F|=0.9\ \mathrm{V}$, assume an ideal $I_{REF}$ fed from default $V_{DD}=3\ \mathrm{V}$, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. Let $a=\sqrt{2I_{REF}/\beta}$, $V_{X0}=V_{TH0}+a$, and let $V_{TH3}(s)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|})$ be the threshold of $M_3$ with source voltage $s$.

| Supply range | $V_X$ and $V_Y$ |
| --- | --- |
| Below $a+R_1I_{REF}$ | $V_X=V_{X0}$. Take the triode root of $(V_1-V_Y)/R_1=\beta(aV_Y-V_Y^2/2)$. |
| Up to $V_{1,on}=V_{X0}+V_{TH3}(V_{X0})+R_1I_{REF}$ | $V_X=V_{X0}$, $V_Y=V_1-R_1I_{REF}$. |
| Above $V_{1,on}$ | For $u=V_X-V_{TH0}\ge a$, $V_Y=V_X+V_{TH3}(V_X)+\sqrt{u^2-a^2}$ and $V_1=V_Y+(\beta R_1/2)u^2$. |

The triode slope of $V_Y$ rises to 1. When $M_3$ starts to supply current to X, $V_X$ starts to rise with zero initial slope, and the slope of $V_Y$ decreases from 1. Only the ranges below the default $V_{DD}=3\ \mathrm{V}$ appear in the sweep. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) keeps $V_X$ constant while $M_3$ is off and slightly lowers the saturated-$M_1$ slope of $V_Y$ to $1/(1+R_1/r_{o1})$ (about $0.973$ in the example), leaving the three-region shape unchanged.

![Piecewise node voltage curves V_X and V_Y](/q/R253/solution-node-voltages.svg)

## Grading notes

Symbolic, parameter-dependent, and correctly justified numerical examples are all acceptable.
- +2: Initially constant $V_X$, low-$V_1$ triode and then the mirror line for $V_Y$, and the $M_3$ threshold and feedback that reduce the slope of $V_Y$ below 1 while both voltages rise. Accept either weak or strong clamping and correctly justified ranges that fall beyond the sweep.
- +1: Correct clamp mechanism with the low-$V_1$ triode range missing, body effect of $M_3$ ignored, or a minor shape error after turn-on such as an incorrect onset slope or expansion coefficient.
- 0: Extends the mirror line across the sweep without justifying that $M_3$ stays off.
- -2 (if asserted as fact): $M_3$ conducts from the start, $V_X$ follows $V_1$, $V_Y$ falls, or the drain of $M_3$ is tied to $V_{DD}$.

