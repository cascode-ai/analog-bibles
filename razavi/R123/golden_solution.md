# Golden Solution - R123

## Reference answer

The marked capacitor voltage gives $V_Y(0)=V_{DD}-V_{C1}(0)=0$. On the conducting branch, $C_1\,dV_Y/dt=I_{D1}=I_{D2}$. As the current falls, both nodes rise and $V_Y$ flattens.

Let $f(b)$ solve $f+V_{TH}(f)=b$ with the grounded-bulk threshold. Then
$$V_X(\infty)=\min[V_{DD},f(V_{b1})],\qquad
V_Y(\infty)=\min[V_X(\infty),f(V_{b2})].$$

- For the plotted $\lambda=0$ examples, $M_1$ stays saturated. With $V_{b2}<V_{b1}$, $M_2$ limits $V_Y$ and $V_X$ ends higher. With $V_{b1}<V_{b2}$, $M_2$ stays in triode and the two limits coincide.
- At high $V_{b1}$, $M_1$ is in triode where $V_{DD}<V_{b1}-V_{TH}(V_X)$. If either gate is at or below $V_{TH0}$, $V_Y$ stays at zero. With $M_2$ off, $X$ can float once the upper channel also stops conducting.

![Two charging examples with both transistors initially on and λ = 0](/q/R123/solution-waveforms.svg)

## Grading notes

- +2 — Correct initial value, charging direction and both limiting voltages with body effect for a stated conducting case. Accept finite-$\lambda$ waveforms with the correct operating regions, and supply-limited or cutoff cases when the stated biases require them.
- +1 — One correct conducting case without its condition, or omission of body effect.
- 0 — Correct initial value and direction with incorrect limits.
- −2 — An asserted $V_Y(0)=V_{DD}$, a falling $V_Y$ in the conducting case, or a grounded $Y$.
