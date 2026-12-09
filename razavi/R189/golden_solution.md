# Golden Solution - R189

## Reference answer

Take $V_{out}=V_A-V_{A'}$ (left minus right PMOS drain), a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ (input common mode $V_{DD}/2$), and square-law devices with $\lambda=0$ and $\gamma=0$. Let $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$, $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$, $I_{SS}$ be the saturated tail current of $M_5$, and $R=R_1=R_2$. Each PMOS carries its own branch current $I$. Its gate is below $R$ and its drain output is above $R$. For saturated loads, $V_{out}=f(I_{D1})-f(I_{D2})$ with $f(I)=IR-\sqrt{2I/\beta_p}$.

- Central slope against $V_{in1}-V_{in2}$: $-g_{m1}(1/g_{m3}-R)$, with $g_{m1}=\sqrt{\beta_n I_{SS}}$, $g_{m3}=\sqrt{\beta_p I_{SS}}$.
- For $R<1/g_{m3}$ the saturated-load curve is an inverting S. At full steering it reaches $+\big(\sqrt{2I_{SS}/\beta_p}-I_{SS}R\big)$ at low $V_{in1}$ and its negative at high $V_{in1}$.
- Larger $R$ can cancel or reverse the central slope. If $IR>|V_{THP}|$, the load is in triode and the radical in $f(I)$ becomes $\sqrt{2I/\beta_p+(IR-|V_{THP}|)^2}$.

![Differential transfer at three example resistor values](/q/R189/solution-transfer.svg)

## Grading notes

- +2: Correct gate and output placement, central slope $-g_{m1}(1/g_{m3}-R)$, and flat ends at the stated saturated-load levels or an equivalent description. Other resistance ranges are a bonus.
- +1: Correct typical sketch and slope with a wrong end level, such as the plain diode-load value.
- 0: Qualitatively correct inverting S without a gain or end-level formula.
- -2 (asserted as fact):
  - Omitting $R_1$ by treating the loads as ordinary diode-connected devices or taking the output at the input NMOS drains.
  - Adding $R_1$ to $1/g_{m3}$ in the gain magnitude.
  - Claiming a non-inverting curve for small $R_1$ under the defined polarity $V_{out}=V_A-V_{A'}$.
