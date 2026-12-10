# Detailed solution - R250

### Express both voltages in terms of the diode node

Let $\beta=\mu_n C_{ox}(W/L)$ for the two identical NMOS transistors, take $V_{TH}=0.7\ \mathrm{V}$ from Table 2.1, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. The resistor $R_1$ returns to the swept source $V_1$. The other supply feeds the ideal current source. With grounded sources and bulks, $M_2$ is diode-connected and its current is
$$f(V_X)=\tfrac12\beta \max(V_X-V_{TH},0)^2.$$
KCL at X and Y gives, respectively,
$$
I_{REF}=f(V_X)+\frac{V_X-V_Y}{R_2},\qquad
\frac{V_1-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}=I_{D1}(V_X,V_Y).
$$
The X equation gives $(V_X-V_Y)/R_2=I_{REF}-f(V_X)$. Substituting this into the Y equation gives $(V_1-V_Y)/R_1=I_{D1}(V_X,V_Y)+f(V_X)-I_{REF}$. Rearranging the two equations yields
$$V_Y=V_X+R_2[f(V_X)-I_{REF}],\qquad
V_1=V_Y+R_1\{I_{D1}(V_X,V_Y)+f(V_X)-I_{REF}\}.$$
For the parameters of interest, solve the second equation for $V_X$ with $V_Y$ from the first. Use the appropriate $M_1$ branch:
$$
I_{D1}=
\begin{cases}
0,&u\le0,\\
\beta(uV_Y-V_Y^2/2),&0\le V_Y<u,\ u>0,\\
\tfrac12\beta u^2,&V_Y\ge u>0,
\end{cases}
\qquad u=V_X-V_{TH}.
$$
On the physical branch with $V_Y\ge0$, $V_Y(V_X)$ is increasing, and $I_{D1}$ is nondecreasing in each of its arguments. Hence the specified $V_1$ determines a unique $V_X$ and both voltages increase with $V_1$.

### Determine the regions and crossing

If $V_X\le V_{TH}$, both devices are off. Substituting zero device currents yields $V_X=V_1+I_{REF}(R_1+R_2)$ and $V_Y=V_1+I_{REF}R_1$. This branch reaches the threshold at $V_1=V_{TH}-I_{REF}(R_1+R_2)$ and appears only if that point is positive.

In the on region, $V_X-V_Y=R_2(I_{REF}-f(V_X))$. An $M_1$ triode branch requires this difference to exceed $V_{TH}$, so $I_{REF}R_2>V_{TH}$ is necessary and the branch equations decide whether it occurs. If $M_1$ is saturated, $I_{D1}=f(V_X)$ and $g_m=df/dV_X=\beta(V_X-V_{TH})$. With $I_{REF}$ fixed, differentiating the rearranged node equations gives
$$dV_Y=(1+g_mR_2)\,dV_X,\qquad dV_1=dV_Y+2g_mR_1\,dV_X.$$
The factor of two comes from the matching current changes in $I_{D1}$ and in the $R_2$ current directed from Y to X, $f(V_X)-I_{REF}$. Combining the two differentials yields
$$\frac{dV_Y}{dV_1}=
\frac{1}{1+2g_mR_1/(1+g_mR_2)},\qquad
\frac{dV_X}{dV_1}=\frac{dV_Y/dV_1}{1+g_mR_2}.$$
These expressions explain the slower rise of $V_X$, and the approximate slope $R_2/(R_2+2R_1)$ of $V_Y$ for large $g_mR_2$.

At a crossing $R_2$ carries zero current, so $f(V_X)=I_{REF}$ and $M_1$ is saturated at $V_Y=V_X$. Therefore $V_X=V_{TH}+\sqrt{2I_{REF}/\beta}$ and $V_1=V_X+R_1 I_{REF}$. The monotonic diode current and the first node equation specify the ordering on either side of this crossing, even if it lies outside the sweep. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$), both devices still share equal $V_{DS}$ at $V_X=V_Y$, so the zero-$R_2$-current crossing still strictly exists and the ordering on both sides is unchanged, with only a slight shift in coordinates.

### Example used in the plot

Use $\beta=2.68\ \mathrm{mA/V^2}$, $I_{REF}=100\ \mu\mathrm A$ and $R_1=R_2=10\ \mathrm{k\Omega}$. The cutoff and onset of triode are checked separately. The cutoff expression is $0.70\ \mathrm{V}-(20\ \mathrm{k\Omega})(0.100\ \mathrm{mA})=-1.30\ \mathrm{V}$. At $V_1=0$, try the branch with both devices saturated. Substituting $V_X=V_{TH}+u$ and $I_{D1}=f(V_X)=\beta u^2/2$ into the rearranged node equations gives
$$
(2R_1+R_2)(\beta/2)u^2+u+V_{TH}-(R_1+R_2)I_{REF}=0
\quad\Longrightarrow\quad
(40.2\ \mathrm{V}^{-1})u^2+u-1.30\ \mathrm{V}=0.
$$
The positive root is $u=0.16782\ \mathrm{V}$, so $V_X=0.86782\ \mathrm{V}$. Substituting into $V_Y=V_X+R_2(\beta u^2/2-I_{REF})$ gives $V_Y=0.24521\ \mathrm{V}>u$, confirming saturation. As $V_1$ rises, $V_X-V_Y$ decreases, so $M_1$ stays saturated. The crossing is at $V_1=0.7\ \mathrm{V}+\sqrt{2(0.100\ \mathrm{mA})/(2.68\ \mathrm{mA/V^2})}+1.00\ \mathrm{V}=1.97318\ \mathrm{V}$, where both outputs are $0.97318\ \mathrm{V}$. At $2.00\ \mathrm{V}$ they are $0.97434\ \mathrm{V}$ and $0.98290\ \mathrm{V}$, respectively.

![Example voltages from the node equations](/q/R250/solution-voltages.svg)
