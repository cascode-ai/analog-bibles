# Detailed solution - R251

### Write the two node equations

Let $\beta=\mu_n C_{ox}(W/L)$ for the two identical NMOS devices, assume an ideal current source $I_{REF}$, use the default supply $V_{DD}=3\ \mathrm{V}$, and neglect channel-length modulation ($\lambda=0$) for the first-order sketch. Only the source of $M_2$ is swept. Since its bulk is grounded, its threshold depends on $V_1$. Define the gate voltage required at the onset of conduction by
$$h(v)=v+V_{TH}(v),\qquad V_{TH}(v)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+v}-\sqrt{2|\phi_F|}).$$
When on, $M_2$ is diode-connected and saturated. KCL gives
$$I_{REF}=\frac{\beta}{2}\max(V_X-h(V_1),0)^2+\frac{V_X-V_Y}{R_2},\qquad
\frac{V_{DD}-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}=I_{D1}.$$
In the second equation $M_1$ has source and bulk at ground. With $u_1=V_X-V_{TH0}>0$, use $I_{D1}=\beta u_1^2/2$ for $V_Y\ge u_1$, and $I_{D1}=\beta(u_1V_Y-V_Y^2/2)$ for $0\le V_Y<u_1$. Set $I_{D1}=0$ if $u_1\le0$.

### Determine the slopes and the cutoff

The Y equation gives a function $V_Y=Y(V_X)$ independent of $V_1$. Differentiate it, with $g_{m1}=\partial I_{D1}/\partial V_X$ and $g_{ds1}=\partial I_{D1}/\partial V_Y$, to get
$$Y'(X)=\frac{1/R_2-g_{m1}}{1/R_1+1/R_2+g_{ds1}}.$$
In saturation $g_{m1}=\beta u_1$ and $g_{ds1}=0$. In triode $g_{m1}=\beta V_Y$ and $g_{ds1}=\beta(u_1-V_Y)$. The denominator is positive and $Y'(X)<1$. For an on diode, differentiation of the X equation gives $dV_X/dV_1=g_{m2}h'(V_1)/[g_{m2}+(1-Y'(X))/R_2]>0$, where $g_{m2}=\beta[V_X-h(V_1)]$. Thus $V_Y$ follows the sign of $1/R_2-g_{m1}$, and the diode current falls as $V_X-V_Y$ grows.

Find the candidate flat solution by setting $I_{D2}=0$:
$$V_{Xf}=V_{Yf}+R_2 I_{REF},\qquad
I_{D1}(V_{Xf},V_{Yf})=(V_{DD}-V_{Yf})/R_1+I_{REF}.$$
For $V_1\le V_{Xf}$, $M_2$ is off when $h(V_1)\ge V_{Xf}$. If $V_1$ later exceeds $V_{Xf}$, X becomes the lower-potential channel terminal of $M_2$. Its gate is also tied to X, so $V_{GS2}=0<V_{TH}(V_{Xf})$ and the plateau remains valid. The cutoff lies outside the sweep if $V_{Xf}>h(3\ \mathrm{V})\approx4.162\ \mathrm{V}$ (using an ideal $I_{REF}$ without compliance limit). At an in-range cutoff $g_{m2}\to0$, so both node-voltage slopes go to zero. With $M_2$ off, $M_1$ is in triode if it conducts and $R_2I_{REF}>V_{TH0}$, by substituting $V_{Xf}-V_{Yf}$ into its region criterion. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) only shifts the boundaries and plateau voltages slightly, without altering the $g_{m1}R_2$ trend criterion or the continued cutoff of $M_2$ after source-drain swap.

### Example and region checks

Take $\beta=2.68\ \mathrm{mA/V^2}$, $I_{REF}=100\ \mu\mathrm A$, $R_1=R_2=10\ \mathrm{k\Omega}$. At $V_1=0$, both devices have zero source-to-bulk voltage. Try the branch with both devices saturated. Substituting $I_{D1}=I_{D2}=\beta u_0^2/2$, with $u_0=V_X-V_{TH0}$, into the node equations and eliminating $V_Y$ gives
$$
(2R_1+R_2)(\beta/2)u_0^2+u_0+V_{TH0}-V_{DD}-(R_1+R_2)I_{REF}=0
\quad\Longrightarrow\quad
(40.2\ \mathrm{V}^{-1})u_0^2+u_0-4.30\ \mathrm{V}=0.
$$
The positive root is $u_0=0.31485\ \mathrm{V}$, giving $V_X(0)=1.01485\ \mathrm{V}$. Substituting into $V_Y=V_X+R_2(\beta u_0^2/2-I_{REF})$ gives $V_Y(0)=1.34324\ \mathrm{V}>u_0$, confirming saturation.

At $V_1=0.25\ \mathrm{V}$ the node equations give $V_X=1.17645\ \mathrm{V}$ and $V_Y=0.56730\ \mathrm{V}$, with $V_Y>u_1=0.47645\ \mathrm{V}$. $M_1$ reaches $V_Y=u_1$ at $V_1=0.27829\ \mathrm{V}$ and enters triode. The two current laws and their first derivatives agree at that boundary. The example has $g_{m1}R_2>1$ over the conducting sweep of $M_2$, so $V_Y$ decreases.

On the flat branch $V_{Xf}=V_{Yf}+1.00\ \mathrm{V}$ and $(3\ \mathrm{V}-V_{Yf})/(10\ \mathrm{k\Omega})+0.10\ \mathrm{mA}=\beta[(V_{Yf}+0.30\ \mathrm{V})V_{Yf}-V_{Yf}^2/2]$. Its physical root gives $(V_{Xf},V_{Yf})=(1.30478,0.30478)\ \mathrm{V}$. At cutoff, set $h(V_1)=V_{Xf}$ and substitute $V_{TH0}=0.70\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$ and $2|\phi_F|=0.90\ \mathrm{V}$. With $w=\sqrt{0.90\ \mathrm{V}+V_1}$,
$$
w^2+\gamma w=B,\qquad
B=V_{Xf}-0.70\ \mathrm{V}+0.90\ \mathrm{V}+\gamma\sqrt{0.90\ \mathrm{V}}
\approx 1.93169\ \mathrm{V}.
$$
The positive root is $w=(\sqrt{\gamma^2+4B}-\gamma)/2\approx 1.18295\ \mathrm{V}^{1/2}$, so $V_1=w^2-0.90\ \mathrm{V}\approx 0.49936\ \mathrm{V}$. Both curves join their platforms continuously with zero slope at this point.

![Example node voltages and a magnified view of the two transitions](/q/R251/solution-voltages.svg)
