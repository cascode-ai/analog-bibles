# Golden Solution - R283

## Reference answer

Use zero input-source resistance, short $C_1$ as specified and retain only $C_{in}$, neglecting parasitic capacitances.

$\omega_{corner} = \dfrac{1 + (g_{m1}+g_{m2})(r_{O1}\|r_{O2})}{(R_F + r_{O1}\|r_{O2})\,C_{in}}$, i.e., $f_{corner} = \dfrac{1 + A_0}{2\pi(R_F + r_{O1}\|r_{O2})C_{in}} \approx \dfrac{1+A_0}{2\pi R_FC_{in}}$ for $R_F \gg r_{O1}\|r_{O2}$, with $A_0 = (g_{m1}+g_{m2})(r_{O1}\|r_{O2})$.

- With $C_1$ shorted, $M_2$'s source is at ac ground, so the stage is a complementary CS amplifier from X to $V_{out}$ with transconductance $g_{m1}+g_{m2}$ and output resistance $r_{O1}\|r_{O2}$, and $R_F$ feeds back from output to X.
- Resistance seen by $C_{in}$ at X: apply $v_X$, current $i_X$ through $R_F$: $i_X = (v_X - v_{out})/R_F$ and $i_X = (g_{m1}+g_{m2})v_X + v_{out}/(r_{O1}\|r_{O2})$ → $R_X = \dfrac{R_F + r_{O1}\|r_{O2}}{1 + (g_{m1}+g_{m2})(r_{O1}\|r_{O2})}$ (Miller reduction of $R_F$).
- For the ideal source, $\omega_c=1/(R_X C_{in})$. For a series source resistance $R_s$, the capacitor sees $R_s+R_X$. The output has the same corner as X for nonzero output gain. At $(g_{m1}+g_{m2})R_F=1$ the output gain vanishes and the corner remains at X.

## Grading notes

+2: corner at $1/(R_XC_{in})$ with $R_X = (R_F + r_{O1}\|r_{O2})/[1 + (g_{m1}+g_{m2})(r_{O1}\|r_{O2})]$ or, for $R_F\gg R_o$ with $R_o=r_{O1}\|r_{O2}$, the approximation $(1+A_0)/(R_FC_{in})$ (in rad/s or divided by 2π, consistently). +1: Miller idea right but $g_{m2}$ omitted (or only $g_{m1}$ used) or the $r_O$ term in the numerator dropped without stating $R_F \gg R_o$. 0: corner given as $1/(R_FC_{in})$ with a remark that the amplifier modifies it, but no expression. -2 (asserted as fact): corner $= 1/(R_FC_{in})$ as the final answer, $C_{in}$ Miller-multiplied as if it were a feedback capacitor, or the gain applied as a divisor to the frequency.
