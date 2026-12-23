# Detailed solution - A112

The resistor imposes a straight load line on the $i_D$–$v_{DS}$ plane of M1. For each input voltage, the intersection of that line with the M1 output characteristic for $v_{GS}=v_{IN}$ gives one point $(v_{IN},v_{OUT})$ of the voltage-transfer curve. We first draw the load-line construction, then compute the intersections region by region: cutoff, saturation, and triode, and finally check the effect of $\lambda$.

### Step 1 — Load line and device curves

Because the source and bulk of M1 are grounded ($v_{SB} = 0$, so $V_T = 0.7\ \mathrm{V}$ is constant with no body effect), its terminal voltages are $v_{GS} = v_{IN}$ and $v_{DS} = v_{OUT}$. Writing KVL from $V_{DD}$ through the load resistor $R$ to the drain gives the load line

$$
i_D=\frac{V_{DD}-v_{OUT}}{R}=\frac{5\ \mathrm{V}-v_{OUT}}{10\ \mathrm{k\Omega}},
$$

a straight line from $(v_{DS},i_D)=(5\ \mathrm{V},\,0)$ to $(0,\,0.5\ \mathrm{mA})$.

First neglecting $\lambda$ for the graphical construction, the MOSFET drain current for $v_{GS} \ge V_T$ is

$$
i_D=\frac{K'W}{2L}(v_{GS}-V_T)^2\ \ (v_{DS}\ge v_{GS}-V_T),\qquad
i_D=\frac{K'W}{L}\left[(v_{GS}-V_T)v_{DS}-\frac{v_{DS}^2}{2}\right]\ \ (0 \le v_{DS}<v_{GS}-V_T),
$$

with $i_D = 0$ for $v_{GS} \le V_T$. Substituting $K'W/L=(110\ \mu\mathrm{A/V^2})(2)=220\ \mu\mathrm{A/V^2}$ and $V_T = 0.7\ \mathrm{V}$ yields

$$
i_D=(110\ \mu\mathrm{A/V^2})(v_{GS}-0.7\ \mathrm{V})^2\ \ (v_{DS}\ge v_{GS}-V_T),\qquad
i_D=(220\ \mu\mathrm{A/V^2})\left[(v_{GS}-0.7\ \mathrm{V})v_{DS}-\frac{v_{DS}^2}{2}\right]\ \ (v_{DS}<v_{GS}-V_T).
$$

The saturation boundary $v_{DS}=v_{GS}-V_T$ is the parabola $i_D=(110\ \mu\mathrm{A/V^2})v_{DS}^2$.

![M1 output characteristics for vGS from 1.5 to 5 V with the 10 kΩ load line and its intersections](/q/A112/solution-loadline.svg)

Reading the intersections from right to left along the load line as $v_{IN}$ rises from $0$ to $5\ \mathrm{V}$ (or from left to right as $v_{IN}$ falls) traces the voltage-transfer curve.

### Step 2 — Cutoff: maximum output

For $v_{IN}\le V_T=0.7\ \mathrm{V}$, M1 is off and $i_D=0$. The intersection is the right endpoint of the load line at $i_D=0$, so

$$
v_{OUT}=V_{DD}=5\ \mathrm{V}.
$$

Unlike a diode-connected PMOS load, a resistor has no threshold voltage drop, so $v_{OUT}(\max)=5\ \mathrm{V}$.

### Step 3 — Saturation region

Just above threshold, $v_{OUT}$ is large ($v_{OUT} \ge v_{IN}-V_T$) and M1 is saturated. Equating the saturation current to the load-line current gives

$$
v_{OUT}=V_{DD}-R\,\frac{K'W}{2L}(v_{IN}-V_T)^2=5\ \mathrm{V}-(1.1\ \mathrm{V^{-1}})(v_{IN}-0.7\ \mathrm{V})^2.
$$

Representative points: $v_{OUT}=4.90\ \mathrm{V}$ at $v_{IN}=1\ \mathrm{V}$, $4.30\ \mathrm{V}$ at $v_{IN}=1.5\ \mathrm{V}$, and $5-1.1(1.3)^2=3.14\ \mathrm{V}$ at $v_{IN}=2\ \mathrm{V}$. M1 leaves saturation when $v_{OUT}=v_{IN}-V_T$; setting $x=v_{IN}-V_T$ gives $5-1.1x^2=x$, i.e., $1.1x^2+x-5=0$, whose positive root is $x=\frac{-1+\sqrt{1+22}}{2.2}=1.725\ \mathrm{V}$:

$$
v_{IN}=2.43\ \mathrm{V},\qquad v_{OUT}=1.73\ \mathrm{V},\qquad
\frac{dv_{OUT}}{dv_{IN}}=-2(1.1\ \mathrm{V^{-1}})(1.725\ \mathrm{V})=-3.80\ \mathrm{V/V}\approx -3.8\ \mathrm{V/V}.
$$

In saturation, $\left|dv_{OUT}/dv_{IN}\right|=2.2(v_{IN}-V_T)$ grows linearly up to $3.8\ \mathrm{V/V}$ at this boundary.

### Step 4 — Triode region: minimum output

For $v_{IN}>2.43\ \mathrm{V}$, the intersection lies to the left of the saturation parabola, so M1 is in the triode region:

$$
(220\ \mu\mathrm{A/V^2})\left[(v_{IN}-0.7\ \mathrm{V})v_{OUT}-\frac{v_{OUT}^2}{2}\right]=\frac{5\ \mathrm{V}-v_{OUT}}{10\ \mathrm{k\Omega}}.
$$

Multiplying through by $10\ \mathrm{k\Omega}$ gives the quadratic (voltages in V)

$$
1.1v_{OUT}^2-\left[2.2(v_{IN}-0.7)+1\right]v_{OUT}+5=0.
$$

Implicitly differentiating this equation yields $\frac{dv_{OUT}}{dv_{IN}}=-\frac{2.2\,v_{OUT}}{1+2.2(v_{IN}-0.7-v_{OUT})}$, which matches $-3.80\ \mathrm{V/V}$ continuously at the boundary $v_{OUT}=v_{IN}-0.7$ and decreases monotonically in magnitude as $v_{IN}$ rises further (numerator shrinks, denominator grows). Thus the saturation–triode boundary is indeed the steepest point of the entire transfer curve.

At $v_{IN}=5\ \mathrm{V}$, the quadratic becomes $1.1v_{OUT}^2-10.46v_{OUT}+5=0$; selecting the physical root satisfying $v_{OUT} < v_{IN}-V_T = 4.3\ \mathrm{V}$ gives

$$
v_{OUT}=\frac{10.46-\sqrt{10.46^2-4(1.1)(5)}}{2(1.1)}=0.505\ \mathrm{V}.
$$

Intersections across the full $0$–$5\ \mathrm{V}$ input sweep ($\lambda = 0$):

| $v_{IN}$ (V) | 0–0.7 | 1 | 1.5 | 2 | 2.43 | 2.5 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|---|---|
| $v_{OUT}$ (V) | 5 | 4.90 | 4.30 | 3.14 | 1.73 | 1.52 | 1.01 | 0.664 | 0.505 |
| Region | off | sat | sat | sat | edge | triode | triode | triode | triode |

### Step 5 — Transfer curve, output range, and $\lambda$ check

![Voltage-transfer curve of M1 with a 10 kΩ load, from 5 V down to 0.505 V](/q/A112/solution-curves.svg)

The output stays flat at $5\ \mathrm{V}$ up to $v_{IN}=0.7\ \mathrm{V}$, falls quadratically while M1 is saturated, reaches its steepest slope of about $-3.8\ \mathrm{V/V}$ at the saturation–triode boundary $(2.43\ \mathrm{V},\,1.73\ \mathrm{V})$, and then flattens in the triode region. For $0\le v_{IN}\le 5\ \mathrm{V}$:

$$
v_{OUT}(\max)=5\ \mathrm{V},\qquad v_{OUT}(\min)\approx 0.5\ \mathrm{V}\ (0.505\ \mathrm{V}).
$$

**Channel-length modulation check ($\lambda = 0.04\ \mathrm{V^{-1}}$):** Including the factor $(1+\lambda v_{DS})$ in the saturation equation gives $R\frac{K'W}{2L}(v_{IN}-V_T)^2(1+\lambda v_{OUT}) = V_{DD} - v_{OUT}$, or

$$
v_{OUT}=\frac{V_{DD}-R\frac{K'W}{2L}(v_{IN}-V_T)^2}{1+\lambda R\frac{K'W}{2L}(v_{IN}-V_T)^2}=\frac{5-1.1(v_{IN}-0.7)^2}{1+0.044(v_{IN}-0.7)^2}\ \mathrm{V}.
$$

This raises the saturation current slightly and shifts the saturated points downward—for example, $v_{OUT}=2.92\ \mathrm{V}$ instead of $3.14\ \mathrm{V}$ at $v_{IN}=2\ \mathrm{V}$, and the saturation boundary moves slightly from $(2.43\ \mathrm{V},\,1.73\ \mathrm{V})$ to $(2.38\ \mathrm{V},\,1.68\ \mathrm{V})$. Because the given triode expression omits $\lambda$, $v_{OUT}(\min)$ remains $0.505\ \mathrm{V}\approx 0.5\ \mathrm{V}$ (and even if $(1+\lambda v_{DS})$ is also retained in triode as in SPICE Level 1, $v_{OUT}(\min)=0.495\ \mathrm{V}\approx 0.50\ \mathrm{V}$).
