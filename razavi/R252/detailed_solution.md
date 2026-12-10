# Detailed solution - R252

### Node equations and the swept device

Let $\beta=\mu_n C_{ox}(W/L)$ for the two identical NMOS devices, assume an ideal current source $I_{REF}$ and default supply $V_{DD}=3\ \mathrm{V}$, take both bulks grounded, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. Only the source of $M_1$ is driven by $V_1$. The diode-connected $M_2$ has its source and bulk grounded. Its current $f$ and the Y-node current follow from KCL:
$$
f(V_X)=\tfrac12\beta\max(V_X-V_{TH0},0)^2
=I_{REF}+(V_Y-V_X)/R_2,\qquad
I_{D1}=(V_{DD}-V_Y)/R_1-(V_Y-V_X)/R_2.
$$
The first equation gives $V_Y=V_X+R_2[f(V_X)-I_{REF}]$, strictly increasing with $V_X$. For $V_Y\ge V_1$, the overdrive and drain-source voltage of $M_1$ are $u_1=V_X-h(V_1)$ and $d_1=V_Y-V_1$, with
$$
V_{TH}(v)=V_{TH0}+\gamma\big(\sqrt{2|\phi_F|+v}-\sqrt{2|\phi_F|}\big),\qquad
h(v)=v+V_{TH}(v).
$$
Use $I_{D1}=\beta u_1^2/2$ in saturation ($d_1\ge u_1>0$), $\beta(u_1d_1-d_1^2/2)$ in triode ($0\le d_1<u_1$), and zero at $u_1\le0$.

### Follow the rising branch

At fixed node voltages, increasing $V_1$ reduces $u_1$ and $d_1$, lowering the current of a conducting $M_1$. Along the X-node relation, increasing $V_X$ raises $V_Y$ and $f(V_X)$. The Y-node expression for the available current then falls, while the device current at fixed $V_1$ rises. The new balance is therefore at a larger $V_X$, and also a larger $V_Y$. When the diode is well on, $dV_Y/dV_X=1+R_2 f'(V_X)>1$, accounting for the smaller change at X.

### Locate the cutoff and plateau

Set $I_{D1}=0$. Then the series current is $(V_{DD}-V_{Xf})/(R_1+R_2)$ and the flat solution obeys
$$f(V_{Xf})=I_{REF}+\frac{V_{DD}-V_{Xf}}{R_1+R_2},\qquad
V_{Yf}=V_{Xf}+\frac{R_2}{R_1+R_2}(V_{DD}-V_{Xf}).$$
If the source sweep reaches $h(V_1)=V_{Xf}$, the on branch ends there. At cutoff $I_{D1}$ and its first derivatives vanish, so both voltages meet their plateaus continuously with zero slope. A cutoff beyond $3\ \mathrm{V}$ leaves the on branch throughout the requested sweep.

The source and drain labels need care if $V_1$ later exceeds $V_{Yf}$. Under conventional biasing with $V_{Xf}\le V_{DD}$, the divider gives $V_{Xf}\le V_{Yf}\le V_{DD}$, so when $V_1>V_{Yf}$ the lower channel terminal becomes Y and the gate satisfies $V_X-V_{Yf}\le0$, keeping $M_1$ off. Before cutoff the forward-region law is consistent: at $V_Y=V_1<V_{Yf}$ the resistor-and-diode balance supplies positive current, whereas the device at zero drain-source voltage carries none. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) causes only minor quantitative shifts in the cutoff boundary and plateau levels without changing the qualitative behavior.

### Example and region checks

Take $\beta=2.68\ \mathrm{mA/V^2}$, $I_{REF}=100\ \mu\mathrm A$ and $R_1=R_2=10\ \mathrm{k\Omega}$. The plateau diode equation becomes
$$
\tfrac12\beta u^2=0.10\ \mathrm{mA}+\frac{2.30\ \mathrm{V}-u}{20\ \mathrm{k\Omega}},\qquad u=V_{Xf}-0.70\ \mathrm{V}.
$$
Its positive root is $u=0.38234\ \mathrm{V}$, giving $(V_{Xf},V_{Yf})=(1.08234,2.04117)\ \mathrm{V}$. At cutoff, set $h(V_1)=V_{Xf}$ and substitute $V_{TH0}=0.70\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$ and $2|\phi_F|=0.90\ \mathrm{V}$. With $w=\sqrt{0.90\ \mathrm{V}+V_1}$,
$$
w^2+\gamma w=B,\qquad
B=V_{Xf}-0.70\ \mathrm{V}+0.90\ \mathrm{V}+\gamma\sqrt{0.90\ \mathrm{V}}
\approx 1.70924\ \mathrm{V}.
$$
The positive root is $w=(\sqrt{\gamma^2+4B}-\gamma)/2\approx 1.10160\ \mathrm{V}^{1/2}$, so $V_{1f}=w^2-0.90\ \mathrm{V}\approx 0.31352\ \mathrm{V}$.

At $V_1=0$, both devices have zero source-to-bulk voltage. Try the branch with both devices saturated. Substituting $I_{D1}=I_{D2}=\beta u_0^2/2$, with $u_0=V_X-V_{TH0}$, into the node equations and eliminating $V_Y$ gives
$$
(2R_1+R_2)(\beta/2)u_0^2+u_0+V_{TH0}-V_{DD}-(R_1+R_2)I_{REF}=0
\quad\Longrightarrow\quad
(40.2\ \mathrm{V}^{-1})u_0^2+u_0-4.30\ \mathrm{V}=0.
$$
The positive root is $u_0=0.31485\ \mathrm{V}$, giving $V_X(0)=1.01485\ \mathrm{V}$. Substituting into $V_Y=V_X+R_2(\beta u_0^2/2-I_{REF})$ gives $V_Y(0)=1.34324\ \mathrm{V}>u_0$, confirming saturation.

For $V_1=0.20\ \mathrm{V}$ the node equations give $(V_X,V_Y)=(1.07214,1.92787)\ \mathrm{V}$, so $u_1=0.12708\ \mathrm{V}$ and $d_1=1.72787\ \mathrm{V}$. Throughout the on interval, $u_1\le V_{Xf}-V_{TH0}=0.38234\ \mathrm{V}$, whereas $d_1\ge V_Y(0)-V_{1f}$ because $V_Y$ rises on the conducting branch. At the displayed precision this difference is $1.34324\ \mathrm{V}-0.31352\ \mathrm{V}=1.02972\ \mathrm{V}$. Thus $M_1$ is saturated throughout the illustrated rise.

![Example voltages with the onset of the plateau magnified](/q/R252/solution-voltages.svg)
