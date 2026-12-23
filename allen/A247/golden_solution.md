# Golden Solution - A247

## Reference answer

Write the denominator as $D(s) = 1 + as + bs^2$ with $a = R_I(C_I + C_c) + R_{II}(C_{II} + C_c) + g_{mII}R_IR_{II}C_c$ and $b = R_IR_{II}(C_IC_{II} + C_cC_I + C_cC_{II})$. In terms of the poles,

$D(s) = \left(1 - \dfrac{s}{p_1}\right)\left(1 - \dfrac{s}{p_2}\right) = 1 - s\left(\dfrac{1}{p_1} + \dfrac{1}{p_2}\right) + \dfrac{s^2}{p_1p_2}$.

- Widely spaced poles ($|p_2| \gg |p_1|$): $a = -(1/p_1 + 1/p_2) \approx -1/p_1$, so $p_1 \approx -1/a$.
- Dominance of the Miller term in $a$: dividing $a$ by $g_{mII}R_IR_{II}C_c$ gives $1 + \dfrac{C_I + C_c}{g_{mII}R_{II}C_c} + \dfrac{C_{II} + C_c}{g_{mII}R_IC_c}$. When $g_{mII}R_{II} \gg 1 + C_I/C_c$ and $g_{mII}R_I \gg 1 + C_{II}/C_c$ (high-impedance nodes $R_I, R_{II}$ with $C_c$ not too small), $a \approx g_{mII}R_IR_{II}C_c$, hence $p_1 \cong \dfrac{-1}{g_{mII}R_IR_{II}C_c}$.
- From $b = 1/(p_1p_2)$, $p_2 = \dfrac{1}{bp_1} \approx -\dfrac{a}{b} \approx -\dfrac{g_{mII}R_IR_{II}C_c}{R_IR_{II}(C_IC_{II} + C_cC_I + C_cC_{II})} = \dfrac{-g_{mII}C_c}{C_IC_{II} + C_{II}C_c + C_IC_c}$.
- Consistency: $|p_2/p_1| \approx a^2/b \approx \dfrac{(g_{mII}R_I)(g_{mII}R_{II})C_c^2}{C_IC_{II} + C_{II}C_c + C_IC_c}$, which is very large for typical high-gain stages (pole splitting), confirming $|p_2| \gg |p_1|$. (If $C_{II}, C_c \gg C_I$, e.g. $C_{II} \gg C_c \gg C_I$, this reduces to $p_2 \approx -g_{mII}/C_{II}$.)

## Grading notes

+2: uses the widely-spaced-pole approximation ($p_1 \approx -1/a$, $p_2 \approx -a/b$, or the equivalent quadratic-formula expansion for $a^2 \gg 4b$) and the dominance of the $g_{mII}R_IR_{II}C_c$ term in $a$ to obtain both expressions, stating the approximations used. +1: both results with one approximation not stated, or $p_2$ obtained only in the further-simplified form $-g_{mII}/C_{II}$ with the general form missing. 0: only $p_1$ derived correctly. −2 (asserted as fact): $p_2 \approx -b/a$ or $p_1 \approx -a/b$ (inverted coefficient ratios), or $p_1 = -1/(R_IC_I)$ claimed for the compensated amplifier.
