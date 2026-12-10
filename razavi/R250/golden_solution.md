# Golden solution - R250

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices, take both sources and bulks grounded with $V_{TH}=0.7\ \mathrm{V}$, assume an ideal $I_{REF}$, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. Both $V_X$ and $V_Y$ increase with $V_1$. With both NMOS devices on, $V_Y$ rises faster, since $dV_Y/dV_X=1+R_2g_{m2}$, where $g_{m2}=\beta(V_X-V_{TH})$ is the transconductance of $M_2$. When $M_1$ is saturated and $R_2g_{m2}\gg1$, the slope of $V_Y$ approaches $R_2/(R_2+2R_1)$.

The crossing, if it lies in the sweep, is at
$$V_1=V_{TH}+\sqrt{2I_{REF}/\beta}+R_1I_{REF},\qquad V_X=V_Y=V_{TH}+\sqrt{2I_{REF}/\beta}.$$
Below this point $V_Y<V_X$ and above it $V_Y>V_X$. For $V_1\le V_{TH}-I_{REF}(R_1+R_2)$ both transistors are off and $V_Y=V_1+R_1I_{REF}$, $V_X=V_1+(R_1+R_2)I_{REF}$. An on-state triode branch of $M_1$ requires $V_Y<V_X-V_{TH}$. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) slightly shifts the coordinates, while the crossing $V_X=V_Y$ (zero current in $R_2$) still strictly exists and the ordering on either side is unchanged.

![Node voltages and their crossing for example parameters](/q/R250/solution-voltages.svg)

## Grading notes

- +2: Gives increasing curves, with $V_X$ changing more slowly than $V_Y$ when the diode is appreciably on, and identifies the crossing and the ordering of the nodes on either side. A correct cutoff branch may be included.
- +1: Correct trends with the crossing omitted.
- 0: Assumes constant $V_X$ and $V_Y=V_1-R_1I_{REF}$ by ignoring $R_2$.
- -2 (asserted as fact): Makes $V_Y$ decrease, has $V_X$ track $V_1$ throughout the conducting range, or connects $R_1$ to $V_{DD}$ instead of $V_1$.
