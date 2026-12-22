# Golden Solution - A552

## Reference answer

$Y(z) = X(z) + (1 - z^{-1})^3Q_3(z)$, so $NTF_Q(z) = (1 - z^{-1})^3$ (third-order shaping; $Q_1$ and $Q_2$ cancel).

- Each stage is a first-order loop with a non-delaying integrator $1/(1 - z^{-1})$ and feedback $z^{-1}Y_i$, so $Y_i = U_i + (1 - z^{-1})Q_i$ and the integrator output is $V_i = Y_i - Q_i$.
- Stage inputs: $U_1 = X$; $U_2 = V_1 - Y_1 = -Q_1$; $U_3 = V_2 - Y_2 = -Q_2$.
- Stage outputs: $Y_1 = X + (1 - z^{-1})Q_1$; $Y_2 = -Q_1 + (1 - z^{-1})Q_2$; $Y_3 = -Q_2 + (1 - z^{-1})Q_3$.
- Combination: $Y = Y_1 + (1 - z^{-1})Y_2 + (1 - z^{-1})^2Y_3$. The $Q_1$ and $Q_2$ terms cancel, leaving $Y = X + (1 - z^{-1})^3Q_3$.

## Grading notes

+2: $Y = X + (1 - z^{-1})^3Q_3$ (STF = 1, $Q_1$ and $Q_2$ cancelled) and $NTF_Q = (1 - z^{-1})^3$, with the stage equations shown. +1: correct NTF with an error in the signal term (e.g., an extra $z^{-1}$) or incomplete intermediate results. 0: correct stage equations and the third-order structure $(1 - z^{-1})^3Q_3$ recognized, but an algebra or sign slip during output combination leaves a residual $Q_1$ or $Q_2$ term. −2 (asserted as fact): NTF of order 1 or 2, inter-stage connections or differentiators misread, or an uncancelled $(1 - z^{-1})Q_1$ term asserted as the modulator's noise behavior without recognizing that $Q_1$ and $Q_2$ cancel.
