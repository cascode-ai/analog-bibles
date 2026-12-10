# Detailed solution - R243

### Cutoff

Both gates are tied to X and both sources are grounded, so $V_{GS1}=V_{GS2}=V_X$. If $V_{DD}\le V_{TH}$, the resistor network sets both nodes to $V_{DD}$ with the devices off. The resulting $V_X\le V_{TH}$ verifies cutoff. Conversely, for $V_{DD}>V_{TH}$, cutoff would force $V_X=V_{DD}>V_{TH}$, so the devices conduct.

### Conduction and node voltages

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical NMOS devices (sources and bulks grounded, so $V_{SB}=0$ and $V_{TH}=0.7\ \mathrm{V}$), and adopt the first-order square-law model neglecting channel-length modulation ($\lambda=0$). For $V_X>V_{TH}$, the diode-connected $M_2$ has $V_{DS2}=V_X\ge V_X-V_{TH}$ and is saturated. Let $w=V_X-V_{TH}$ and $D=V_{DD}-V_{TH}$. KCL at X and the saturation square law give
$$\frac{V_{DD}-V_X}{R_1}=\frac{\beta}{2}(V_X-V_{TH})^2,\qquad
D=w+\frac{\beta R_1}{2}w^2,\qquad
w=\frac{\sqrt{1+2\beta R_1 D}-1}{\beta R_1}.$$
The positive root applies because $V_{DD}>V_{TH}$. At Y, assume saturation and use the same $V_{GS}=V_X$. The equal branch current gives $V_Y=V_{DD}-R_1I_{D2}=V_X$, which satisfies $V_Y\ge w$. At fixed $V_X$ the resistor current decreases with $V_Y$ while the device current is nondecreasing, so this intersection is unique.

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

The plot uses the illustrative value $\beta R_1=10\ \mathrm{V^{-1}}$ ($\lambda=0$) and shows $V_{DD}$ up to the textbook default $3\ \mathrm{V}$. Substituting $V_{DD}=3\ \mathrm{V}$ into the conducting expression gives $V_X=V_Y\approx1.286\ \mathrm{V}$. Retaining Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ multiplies both saturated drain currents by $1+\lambda V_{DS}$; by identical-branch symmetry $V_X=V_Y$ still holds strictly, with the conducting curve shifted slightly downward and unchanged qualitatively.

![Both node voltages versus supply voltage, with coincident curves](/q/R243/solution-node-voltages.svg)
