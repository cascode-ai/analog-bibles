# Golden Solution - R286

## Reference answer

$$
H(s)=\frac{V_Y(s)}{V_{in}(s)}=\frac{sR_{out}C_F-A}{1+s\tau},\qquad \tau=R_{out}C_F.
$$

$$
V_Y(t)=\Delta V\left[-A+\left(A+1\right)e^{-t/\tau}\right],\qquad t\ge 0 .
$$

The output-node equation is $\frac{V_Y+AV_{in}}{R_{out}}+sC_F(V_Y-V_{in})=0$. For a positive step, $V_Y(s)=H(s)\Delta V/s$. The initial value is $\Delta V$, and the final value is $-A\Delta V$. The pole is $s_p=-1/\tau$ and the right-half-plane zero is $s_z=+A/(R_{out}C_F)$.

## Grading notes

+2: correct $H(s) = (R_{out}C_Fs - A)/(1 + R_{out}C_Fs)$ (any equivalent form) with the RHP zero $A/(R_{out}C_F)$ and pole $-1/(R_{out}C_F)$, and the step response $\Delta V[-A + (1+A)e^{-t/R_{out}C_F}]$. +1: correct transfer function with a slip in the step-response coefficients (e.g., initial value right, amplitude written as $A\Delta V$). 0: transfer function right but no step response, or step response described only qualitatively. -2 (asserted as fact): a transfer function without the zero (e.g., $-A/(1 + R_{out}C_Fs)$ or a Miller-type $(1+A)C_F$ pole), a left-half-plane zero, or time constant $(1+A)R_{out}C_F$.
