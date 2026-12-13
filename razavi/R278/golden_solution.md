# Golden Solution - R278

## Reference answer

Y starts at P, the common source node, since $C_1$ starts with zero voltage. $M_2$ initially carries no current. Define $i_C=C_1\,d(V_Y-V_P)/dt$ from Y to P. For a matched saturated mirror with $\lambda=0$, $M_1$ carries $I_{SS}/2$, X and P are fixed, and
$$V_Y(t)=V_P+\frac{ut}{t+2C_1/(\beta_nu)},\qquad u=\sqrt{I_{SS}/\beta_n},\quad\beta_n=\mu_n C_{ox}(W/L)_n.$$
Y approaches the $M_2$ saturation boundary in this approximation. With finite $\lambda$, X and P drift slightly in the example, and Y passes into saturation and approaches X on a slower tail.

![Transient voltages at X and Y](/q/R278/solution-waveforms.svg)

## Grading notes

+2: Show Y starting at P, its initial rising tangent and triode curvature, and the finite-$\lambda$ approach to X. State the conditions for a fixed X, fixed P and equal current sharing. +1: Correct startup and early trend with an incomplete account of the tail. 0: Only a limited correct condition or trend. −2: Uses an incompatible capacitor connection or reverses the main trend.
