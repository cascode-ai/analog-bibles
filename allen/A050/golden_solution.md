# Golden Solution - A050

## Reference answer

Taking $V_{TS} = V_{TD} = V_T > 0$ and $\beta = K'W/L$:

Constant $v_{GS} = V_{GS} > V_T$ (overdrive $V_{ov} = V_{GS} - V_T > 0$):
- $v_{DS} \ge V_{GS} - V_T$: the drain term is off ($v_{GD} \le V_T$), $i_D = \frac{\beta}{2}(V_{GS}-V_T)^2$, constant: **saturated region** (channel pinched off at the drain end).
- $v_{DS} < V_{GS} - V_T$ (including all negative $v_{DS}$): both terms are on, $i_D = \frac{\beta}{2}[(V_{GS}-V_T)^2 - (V_{GS}-v_{DS}-V_T)^2] = \beta[(V_{GS}-V_T)v_{DS} - v_{DS}^2/2]$: **nonsaturated region**. This is a downward parabola ($d^2 i_D / dv_{DS}^2 = -\beta < 0$) through the origin with slope $\beta(V_{GS}-V_T)$ there, reaching its maximum (zero slope) exactly at $v_{DS} = V_{GS}-V_T$, where it joins the flat line smoothly.
- For $v_{DS} < 0$ the same parabola continues into the third quadrant: $i_D < 0$ and $|i_D|$ grows quadratically without limit, because the drain now acts as the source and its gate drive $v_{GD} = V_{GS} + |v_{DS}|$ keeps increasing; with $v_{GS}$ held constant there is no saturation for negative $v_{DS}$.

![iD versus vDS at constant vGS: a downward parabola through the origin for vDS below Vov, continuing to large negative current for negative vDS, and flat saturation at 0.5 beta Vov squared for vDS at or above Vov](/q/A050/solution-curves.svg)

Axes are normalized to dimensionless $v_{DS}/V_{ov}$ and $i_D/(\beta V_{ov}^2)$ with $V_{ov} = V_{GS} - V_T$, placing the saturation boundary at $v_{DS}/V_{ov} = 1$ and the saturated level at $0.5$.

Constant $v_{GD} = V_{GD} > V_T$ (overdrive $V_{ov} = V_{GD} - V_T > 0$):
- $v_{DS} \le -(V_{GD} - V_T)$: the source term is off ($v_{GS} = V_{GD} + v_{DS} \le V_T$), $i_D = -\frac{\beta}{2}(V_{GD}-V_T)^2$, constant and negative: **saturated region** with the roles of source and drain interchanged (pinch-off at the source end).
- $v_{DS} > -(V_{GD} - V_T)$: both terms are on, $i_D = \beta[(V_{GD}-V_T)v_{DS} + v_{DS}^2/2]$: **nonsaturated region**, an upward parabola ($d^2 i_D / dv_{DS}^2 = \beta > 0$) passing through the origin with slope $\beta(V_{GD}-V_T)$ and meeting the flat line with zero slope at $v_{DS} = -(V_{GD} - V_T)$; for $v_{DS} > 0$ it rises quadratically without saturating.
- For equal overdrive $V_{GD} = V_{GS}$ (or in normalized coordinates), the second sketch is the first one rotated by $180^\circ$ about the origin (point symmetry), which expresses the source–drain symmetry of the model.

![iD versus vDS at constant vGD: flat negative saturation at −0.5 beta Vov squared for vDS at or below −Vov and a rising parabola through the origin above it](/q/A050/solution-curves-vgd.svg)

Here $V_{ov} = V_{GD} - V_T$, placing the saturation boundary at $v_{DS}/V_{ov} = -1$ and the saturated level at $-0.5$.

(If $V_{TS} \ne V_{TD}$ are treated as unequal constants, both curves keep the same shape but shift horizontally by $V_{TS} - V_{TD}$ so that $i_D = 0$ at $v_{DS} = V_{TS} - V_{TD}$ rather than $0$, with region boundaries $v_{DS} = V_{GS} - V_{TD}$ and $v_{DS} = V_{TS} - V_{GD}$. Physically, when $V_{TS}$ and $V_{TD}$ differ only via the body effect, $v_{DB} = v_{SB}$ at $v_{DS} = 0$, so $V_{TD} = V_{TS}$ and $i_D(0) = 0$ still holds.)

## Grading notes

- +2: both sketches correct: for constant $v_{GS}$, saturation (flat) for $v_{DS} \ge v_{GS} - V_T$ and a single nonsaturated parabola for all smaller $v_{DS}$, continuing to large negative currents for $v_{DS} < 0$; for constant $v_{GD}$, flat negative saturation for $v_{DS} \le -(v_{GD} - V_T)$ and nonsaturation above it, growing quadratically for positive $v_{DS}$; regions labelled.
- +1: both sketches right in shape with a region boundary mislabelled, or the negative-$v_{DS}$ part of the first sketch drawn but its unbounded growth not noted.
- 0: one sketch fully correct and the other missing or wrong.
- −2 (asserted as fact): the first sketch saturating (flat) for negative $v_{DS}$, the regions swapped (saturation near the origin), $i_D$ positive for negative $v_{DS}$ in the first sketch, or the second sketch drawn identical to the first.

A text-art (ASCII) sketch is graded together with the written equations and region descriptions: if the piecewise equations, boundaries and stated behaviour are correct, an ambiguous drawing detail (e.g. a horizontal line marking the $-I_R$ level that runs past the boundary while the parabola visibly leaves it) is not a critical claim.
