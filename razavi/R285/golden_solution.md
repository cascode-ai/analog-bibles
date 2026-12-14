# Golden Solution - R285

## Reference answer

The output jumps up by $\Delta V$, then falls toward $-A\Delta V$ with $\tau=R_{out}C_F$. At the step, the amplifier current through the finite $R_{out}$ cannot supply an impulse of charge. The charge on the Y plate of $C_F$ stays constant. Thus

$$
C_F(\Delta V_Y-\Delta V)=0.
$$

At high frequency $C_F$ gives positive feedthrough. The inverting amplifier sets the DC gain $-A$. The numerator $sR_{out}C_F-A$ vanishes at the right-half-plane zero $s_z=+A/(R_{out}C_F)$.

## Grading notes

+2: explains that the capacitor voltage (charge) cannot change instantaneously because the output is fed only through the finite $R_{out}$, so Y initially follows X by $+\Delta V$ (direct feedthrough via $C_F$), then decays toward $-A\Delta V$ with $\tau = R_{out}C_F$; links the opposite-sign feedforward path to a (right-half-plane) zero. +1: correct mechanism (capacitor coupling, finite $R_{out}$) but the zero or the subsequent decay is not discussed. 0: only says "the capacitor couples the input to the output" with no reason why the amplifier cannot prevent it. -2 (asserted as fact): claims the jump is $-A\Delta V$ or $(1+A)\Delta V$, attributes the jump to amplifier overshoot or ringing, or says the output first moves down.
