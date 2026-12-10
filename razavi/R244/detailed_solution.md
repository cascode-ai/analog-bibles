# Detailed solution - R244

### Cutoff

Both gates are tied to X and both sources are grounded, so $V_{GS1}=V_{GS2}=V_X$. If $V_{DD}\le V_{TH}$, the resistor network sets both nodes to $V_{DD}$ with the devices off. The resulting $V_X\le V_{TH}$ verifies cutoff. Conversely, for $V_{DD}>V_{TH}$, cutoff would force $V_X=V_{DD}>V_{TH}$, so the devices conduct.

### Conduction and node voltages

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices (sources and bulks grounded, so $V_{SB}=0$ and $V_{TH}=0.7\ \mathrm{V}$), and adopt the first-order square-law model neglecting channel-length modulation ($\lambda=0$). Write KCL at X and Y with current through $R_2$ positive from X to Y. Subtract the equations after moving the shunt terms to the same side:
$$
\frac{V_{DD}-V_X}{R_1}=I_{D2}+\frac{V_X-V_Y}{R_2},\qquad
\frac{V_{DD}-V_Y}{R_1}+\frac{V_X-V_Y}{R_2}=I_{D1}.
$$
$$(V_Y-V_X)\left(\frac{1}{R_1}+\frac{2}{R_2}\right)=I_{D2}-I_{D1}.$$
The diode-connected $M_2$ is saturated when $V_X>V_{TH}$. Let $w=V_X-V_{TH}$. If $M_1$ were in triode, $V_Y<w<V_X$ and its current would be below the saturation value by $\beta(w-V_Y)^2/2$. The left side of the difference equation would be negative and the right side positive. Hence $M_1$ is saturated, $I_{D1}=I_{D2}$ and the difference equation enforces $V_Y=V_X$. The operating point satisfies $V_Y\ge w$ and $I_{R2}=0$.

With the shunt current zero, let $D=V_{DD}-V_{TH}$ and use KCL at X to obtain
$$\frac{V_{DD}-V_X}{R_1}=\frac{\beta}{2}(V_X-V_{TH})^2,\qquad
D=w+\frac{\beta R_1}{2}w^2,\qquad
w=\frac{\sqrt{1+2\beta R_1 D}-1}{\beta R_1}.$$
The positive root is unique for $D>0$ because $D=w+(\beta R_1/2)w^2$ increases strictly for $w\ge0$.

### Piecewise curves

$$
V_X=V_Y=
\begin{cases}
V_{DD},&0\le V_{DD}\le V_{TH},\\[2pt]
V_{TH}+\dfrac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH})}-1}{\beta R_1},&V_{DD}>V_{TH},
\end{cases}
\qquad V_{TH}=0.7\ \mathrm{V}.
$$

Differentiating the conducting branch gives

$$\frac{dV_X}{dV_{DD}}=\frac{dV_Y}{dV_{DD}}=\frac{1}{1+\beta R_1 w}=\frac{1}{\sqrt{1+2\beta R_1(V_{DD}-V_{TH})}}.$$

At threshold, both pieces have value 0.7 V and slope 1. Above threshold the slope decreases as the supply rises, so the curve continues rising at a decreasing rate.

The plot uses the illustrative value $\beta R_1=10\ \mathrm{V^{-1}}$ ($\lambda=0$) and shows $V_{DD}$ up to the textbook default $3\ \mathrm{V}$. Substituting $V_{DD}=3\ \mathrm{V}$ into the conducting expression gives $V_X=V_Y\approx1.286\ \mathrm{V}$. The result is independent of the positive value of $R_2$. Retaining Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ still makes the two sides of $(V_Y-V_X)(1/R_1+2/R_2)=I_{D2}-I_{D1}$ have opposite signs whenever $V_Y\ne V_X$, so $V_X=V_Y$ and $I_{R2}=0$ still hold strictly, with the conducting curve shifted slightly downward.

![Both node voltages versus supply voltage, with coincident curves](/q/R244/solution-node-voltages.svg)
