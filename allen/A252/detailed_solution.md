# Detailed solution - A252

For a cubic denominator with widely spaced real LHP roots, each coefficient is dominated by the product of the reciprocals of the lowest poles, so each pole follows from a ratio of successive coefficients. Apply this with $R_z\ll R_I,R_{II}$ and standard two-stage op-amp gain and capacitance inequalities to simplify each coefficient, and read the zero directly from the numerator.

### Step 1 — Coefficient ratios for widely spaced poles

Let the real LHP poles be $p_1$, $p_2$, $p_4 < 0$ with $|p_1|\ll|p_2|\ll|p_4|$. Factoring and expanding the normalized cubic denominator gives

$$
1+bs+cs^2+ds^3=\Big(1+\frac{s}{|p_1|}\Big)\Big(1+\frac{s}{|p_2|}\Big)\Big(1+\frac{s}{|p_4|}\Big),
$$

so the exact Vieta relations are

$$
b=\frac{1}{|p_1|}+\frac{1}{|p_2|}+\frac{1}{|p_4|},\qquad
c=\frac{1}{|p_1||p_2|}+\frac{1}{|p_1||p_4|}+\frac{1}{|p_2||p_4|},\qquad
d=\frac{1}{|p_1||p_2||p_4|}.
$$

Because $|p_1|\ll|p_2|\ll|p_4|$, keeping only the dominant term in $b$ and $c$ yields

$$
b\approx\frac{1}{|p_1|},\qquad c\approx\frac{1}{|p_1||p_2|},\qquad d=\frac{1}{|p_1||p_2||p_4|},
$$

and therefore (with $p_k=-|p_k|$ since all coefficients $b,c,d$ are positive)

$$
p_1\approx-\frac{1}{b},\qquad p_2\approx-\frac{b}{c},\qquad p_4\approx-\frac{c}{d}.
$$

### Step 2 — Dominant pole $p_1$

Regroup the exact coefficient $b$ to isolate the Miller-multiplied compensation capacitance at the first-stage output node $V_I$:

$$
b=(1+g_{mII}R_{II})R_IC_c+C_IR_I+(C_{II}+C_c)R_{II}+R_zC_c.
$$

Comparing each remaining term with the dominant Miller term $g_{mII}R_IR_{II}C_c$ (and $(1+g_{mII}R_{II})R_IC_c$):
- $R_zC_c\ll R_IC_c$ from the given condition $R_z\ll R_I$;
- $C_IR_I\ll(1+g_{mII}R_{II})R_IC_c$ when $C_I\ll(1+g_{mII}R_{II})C_c$ (readily satisfied since $C_I\ll C_c$ and $g_{mII}R_{II}\gg1$);
- $(C_{II}+C_c)R_{II}\ll g_{mII}R_IR_{II}C_c$ when $g_{mII}R_IC_c\gg C_{II}+C_c$ (equivalently $g_{mII}R_I\gg 1+C_{II}/C_c$, which holds for a high first-stage output resistance $R_I$).

Retaining the Miller-capacitance term $(1+g_{mII}R_{II})R_IC_c$ gives the intermediate form

$$
b\approx R_IC_c+g_{mII}R_IR_{II}C_c=(1+g_{mII}R_{II})R_IC_c
\implies p_1\cong\frac{-1}{(1+g_{mII}R_{II})R_IC_c}.
$$

(Note that $R_IC_c$ itself is smaller than $g_{mII}R_IR_{II}C_c$ by $1/(g_{mII}R_{II})$ and is of similar order to the dropped $(C_{II}+C_c)R_{II}$ term; it is kept here only to display the Miller factor $1+g_{mII}R_{II}$.) Further using a high second-stage DC gain $g_{mII}R_{II}\gg1$ drops the "$1$" in $1+g_{mII}R_{II}$:

$$
b\approx g_{mII}R_{II}R_IC_c
\implies p_1\cong\frac{-1}{g_{mII}R_{II}R_IC_c}.
$$

### Step 3 — Output pole $p_2$

Factor $R_IR_{II}$ out of the exact coefficient $c$:

$$
c=R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})+R_zC_c(R_IC_I+R_{II}C_{II})
=R_IR_{II}\!\left[C_IC_{II}+C_cC_I\!\left(1+\frac{R_z}{R_{II}}\right)+C_cC_{II}\!\left(1+\frac{R_z}{R_I}\right)\right].
$$

With the given assumption $R_z\ll R_I,R_{II}$, both $R_z/R_{II}\ll1$ and $R_z/R_I\ll1$, so no capacitance assumption is needed yet to obtain

$$
c\approx R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II}).
$$

Substituting $b\approx g_{mII}R_IR_{II}C_c$ from Step 2 gives

$$
p_2\approx-\frac{b}{c}\cong\frac{-g_{mII}R_IR_{II}C_c}{R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})}
=\frac{-g_{mII}C_c}{C_IC_{II}+C_cC_I+C_cC_{II}}
=\frac{-g_{mII}/C_{II}}{1+C_I/C_c+C_I/C_{II}}.
$$

If further $C_I\ll C_c$ and $C_I\ll C_{II}$, equivalently $C_I(C_c+C_{II})\ll C_cC_{II}$, the denominator reduces to $C_cC_{II}$ and

$$
p_2\cong\frac{-g_{mII}}{C_{II}}.
$$

### Step 4 — Pole introduced by $R_z$

Using $c\approx R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})$ from Step 3 (which used $R_z\ll R_I,R_{II}$; equivalently, dividing the exact $c$ by $d$ adds $1/(R_IC_I)+1/(R_{II}C_{II})$, both negligible compared to $1/(R_zC_I)+1/(R_zC_{II})$) and $d=R_IR_{II}R_zC_IC_{II}C_c$:

$$
\frac{c}{d}\approx\frac{C_IC_{II}+C_cC_I+C_cC_{II}}{R_zC_IC_{II}C_c}
=\frac{1}{R_z}\Big(\frac{1}{C_c}+\frac{1}{C_{II}}+\frac{1}{C_I}\Big)\approx\frac{1}{R_zC_I},
$$

where the last step again uses $C_I\ll C_c,C_{II}$ (the first-stage output node $V_I$ is internal and has only small device parasitic capacitances, so $1/C_I\gg 1/C_c+1/C_{II}$). Hence

$$
p_4\cong\frac{-1}{R_zC_I}.
$$

As a self-consistency check on the pole-spacing assumption $|p_1|\ll|p_2|\ll|p_4|$: $|p_1|/|p_2|\approx C_{II}/(g_{mII}^2R_IR_{II}C_c)\ll1$, and $|p_2|/|p_4|\approx g_{mII}R_z(C_I/C_{II})\ll1$ for $C_I\ll C_c,C_{II}$ even when $R_z=(1+C_{II}/C_c)/g_{mII}$ is chosen to cancel $p_2$ (yielding $|p_2|/|p_4|\approx C_I/C_{II}+C_I/C_c\ll1$).

### Step 5 — Zero

No approximation is needed: for $R_z\neq1/g_{mII}$, the numerator vanishes when $1-s\big[(C_c/g_{mII})-R_zC_c\big]=0$, i.e.

$$
z_1=\frac{1}{C_c(1/g_{mII}-R_z)}.
$$

It lies in the right half-plane for $R_z<1/g_{mII}$, moves to infinity (is eliminated) at $R_z=1/g_{mII}$, and enters the left half-plane for $R_z>1/g_{mII}$, which is what makes the nulling resistor useful for phase-margin improvement.
