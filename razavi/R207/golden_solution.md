# Golden Solution - R207

## Reference answer

Assume a symmetric circuit, output polarity $V_{out}=V_L-V_R$ (left minus right output), a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ (input common mode $V_{DD}/2$), and square-law devices with $\lambda=\gamma=0$ (a large-signal sketch simplification neglecting channel-length modulation and cascode body effect $g_{mb3}$). Let $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$, $\beta_3=\mu_nC_{ox}(W/L)_{3,4}$, $\beta_5=\mu_pC_{ox}(W/L)_{5,6}$, and $I_{SS}$ be the saturated tail current. With sufficient headroom for a constant tail current and saturated cascodes, $V_{out}$ is inverting, $V_X$ falls and $V_Y$ rises as $V_{in1}$ increases. The curves flatten at full steering, $|V_{in1}-V_{in2}|=\sqrt{2I_{SS}/\beta_n}$.

At balance, $V_{out}=0$ and $V_X=V_Y=V_{b1}-V_{THN}-\sqrt{I_{SS}/\beta_3}$.

At low $V_{in1}$ the left input device is off. Its cascode still supplies the current through $R_1$, which reduces the differential swing.

$$I_3R_1=\sqrt{\frac{2}{\beta_3}}\bigl(\sqrt{I_{SS}-I_3}-\sqrt{I_3}\bigr),\qquad
V_{out}= \sqrt{\frac{\beta_3}{\beta_5}}\,I_3R_1.$$

The high-input end exchanges $X$ and $Y$ and reverses $V_{out}$. The center slope against the differential input is $-(g_{m1}/g_{m5})(g_{m3}R_1/2)/(1+g_{m3}R_1/2)$.

![Differential output and the two cascode-source voltages](/q/R207/solution-transfer.svg)

## Grading notes

- +2: Inverting S-curve, mirror-image source voltages with the correct balance level, flat ends reduced by $R_1$ current sharing, and the correct central slope.
- +1: Correct directions and shapes, but end levels given as the full diode swing without $R_1$ sharing.
- 0: Only $V_{out}$ is correct, with $V_X$ or $V_Y$ wrong or missing.
- -2 (asserted as fact): Source voltages move in the same direction, $V_X$ swings rail to rail, $V_{out}$ is non-inverting, or $R_1$ acts as the load giving $g_{m1}R_1$.
