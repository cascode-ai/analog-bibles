# Golden Solution - R277

## Reference answer

Since $C_1$ connects X ($+$) to the tail node P ($-$) with zero initial voltage, $v_C(0^+)=V_X(0^+)-V_P(0^+)=0$ V. A cutoff plateau exists when the trial voltage $X_0$ with $M_3$ supplying all of $I_{SS}$ exceeds $P_{\rm on}$, the solution of $P_{\rm on}+V_{Tn}(P_{\rm on})=1.5$ V. Then for $0\le t\le t_1=C_1(X_0-P_{\rm on})/I_{SS}$, $V_X=X_0$ is fixed, $V_Y=V_{DD}$, and P falls linearly at $I_{SS}/C_1$. If the cutoff condition fails, find the initial point with the conducting device equations.

Once the pair conducts ($t>t_1$), $V_X$ rises toward its half-current mirror bias ($I_{SS}/2$ per branch) and $V_Y$ falls from $V_{DD}$. $M_4$ goes from triode into saturation at $V_Y=V_X+|V_{Tp}|$. With finite output conductance the two voltages converge to the same balanced bias $V_X(\infty)=V_Y(\infty)$. With $\lambda=0$ the triode solution tends to the region boundary $V_X+|V_{Tp}|$ and the saturated model does not fix Y.

![Transient voltages at X and Y](/q/R277/solution-waveforms.svg)

## Grading notes

+2: Give the cutoff criterion and sketch the plateau, turn-on and subsequent X rise and Y fall. Use the correct $M_4$ boundary and state the model for the terminal values. Accept a consistent conducting startup for the alternate sizing condition. +1: Correct plateau and trends with an incomplete condition or region description. 0: Only a limited correct condition or trend. −2: Uses an incompatible capacitor connection or reverses the main trends.
