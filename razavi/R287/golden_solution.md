# Golden Solution - R287

## Reference answer

The output jumps up by $\Delta V\,\frac{C_F}{C_F+C_L}$, then falls toward $-A\Delta V$ with $\tau=R_{out}(C_F+C_L)$. At the step, the amplifier current through the finite $R_{out}$ cannot supply an impulse of charge. The sum of the charges on the two capacitor plates connected to Y stays constant. Thus

$$
C_F(\Delta V_Y-\Delta V)+C_L\Delta V_Y=0.
$$

At high frequency $C_F$ gives positive feedthrough. The inverting amplifier sets the DC gain $-A$. The numerator $sR_{out}C_F-A$ vanishes at the right-half-plane zero $s_z=+A/(R_{out}C_F)$.

## Grading notes

+2: jump $= \Delta V\,C_F/(C_F + C_L)$ explained by the capacitive divider at $t = 0^+$ (finite $R_{out}$ cannot deliver net impulsive charge to Y), subsequent decay toward $-A\Delta V$, and the link to a (right-half-plane) zero. +1: correct mechanism and jump value but the zero not mentioned, or the zero right but the decay time constant wrong. 0: mechanism right but the jump stated as $\Delta V$ (divider ignored). -2 (asserted as fact): output claimed to go down immediately, jump $\Delta V\,C_L/(C_F + C_L)$ or $(1+A)\Delta V$, or the jump attributed to amplifier ringing.
