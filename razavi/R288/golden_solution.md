# Golden Solution - R288

## Reference answer

$$
H(s)=\frac{V_Y(s)}{V_{in}(s)}=\frac{sR_{out}C_F-A}{1+s\tau},\qquad \tau=R_{out}(C_F+C_L).
$$

$$
V_Y(t)=\Delta V\left[-A+\left(A+\frac{C_F}{C_F+C_L}\right)e^{-t/\tau}\right],\qquad t\ge 0 .
$$

The output-node equation is $\frac{V_Y+AV_{in}}{R_{out}}+sC_F(V_Y-V_{in})+sC_LV_Y=0$. For a positive step, $V_Y(s)=H(s)\Delta V/s$. The initial value is $\Delta V\frac{C_F}{C_F+C_L}$, and the final value is $-A\Delta V$. The pole is $s_p=-1/\tau$ and the right-half-plane zero is $s_z=+A/(R_{out}C_F)$.

## Grading notes

+2: correct $H(s)$ (pole $-1/[R_{out}(C_F + C_L)]$, RHP zero $A/(R_{out}C_F)$) and step response with initial value $\Delta V\,C_F/(C_F+C_L)$, final value $-A\Delta V$ and $\tau = R_{out}(C_F + C_L)$. +1: correct $H(s)$ with a slip in the step-response amplitude. 0: correct $H(s)$ but no step response, or correct step response with $H(s)$ wrong by a slip. -2 (asserted as fact): zero omitted or placed in the left half plane, $C_L$ missing from the pole, or $C_L$ placed in the zero.
