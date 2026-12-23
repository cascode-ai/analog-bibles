# Golden Solution - R612

## Reference answer

Third harmonic at the output: $|c| \approx \dfrac{|\alpha_3|V_m^3}{4(1+\beta\alpha_1)^4}$; relative to the fundamental $a \approx \alpha_1V_m/(1+\beta\alpha_1)$: $\dfrac{|c|}{a} \approx \dfrac{|\alpha_3|V_m^2}{4\alpha_1}\cdot\dfrac{1}{(1+\beta\alpha_1)^3}$, i.e., $(1+\beta\alpha_1)^3$ below the open-loop value for the same input amplitude.
- Assume $y \approx a\cos\omega t + c\cos3\omega t$. Then $y_S = (V_m - \beta a)\cos\omega t - \beta c\cos3\omega t$.
- $y = \alpha_1y_S + \alpha_3y_S^3$; with $\cos^3\omega t = (3\cos\omega t + \cos3\omega t)/4$, the $\cos3\omega t$ coefficient is $-\alpha_1\beta c + \tfrac14\alpha_3(V_m-\beta a)^3$ (cross terms with the small $c$ neglected). Setting it equal to $c$: $c(1+\alpha_1\beta) = \tfrac14\alpha_3(V_m-\beta a)^3$.
- With $a \approx \alpha_1V_m/(1+\beta\alpha_1)$, $V_m - \beta a = V_m/(1+\beta\alpha_1)$, so $c = \dfrac{\alpha_3V_m^3}{4(1+\beta\alpha_1)^4}$. (A numerical solution of the loop equation confirms it.)
- Compared at the same output amplitude, the relative third harmonic drops by $1+\beta\alpha_1$.

## Grading notes

+2: $|c| \approx |\alpha_3|V_m^3/[4(1+\beta\alpha_1)^4]$ (signed form $c \approx \alpha_3V_m^3/[4(1+\beta\alpha_1)^4]$ also accepted; optionally also stating $\mathrm{HD3} \approx |\alpha_3|V_m^2/[4\alpha_1(1+\beta\alpha_1)^3]$), derived via self-consistent harmonic balance, closed-loop power-series expansion ($y = b_1x + b_3x^3 + \dots$), or the equivalent physical argument that the amplifier sees $V_m/(1+\beta\alpha_1)$ and the generated harmonic is further suppressed by $1+\beta\alpha_1$. +1: correct absolute magnitude $|c|$ with the derivation only sketched, or a complete derivation that gives only the relative form $\mathrm{HD3} \approx |\alpha_3|V_m^2/[4\alpha_1(1+\beta\alpha_1)^3]$ without stating the absolute amplitude $|c|$. 0: right method with an algebraic or trigonometric slip (other than the conceptual errors under -2) that leaves the power of $(1+\beta\alpha_1)$ off by one or misses the $1/4$ factor. -2 (asserted as fact): third harmonic claimed unchanged by feedback ($c = \alpha_3V_m^3/4$), an absolute amplitude suppressed only by $(1+\beta\alpha_1)$ or $(1+\beta\alpha_1)^3$ through a wrong physical argument (e.g., applying the full $V_m$ to the amplifier input or omitting feedback on the generated third harmonic), or a second harmonic claimed.
