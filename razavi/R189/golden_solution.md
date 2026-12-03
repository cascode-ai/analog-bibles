# Golden Solution - R189

## Reference answer

Each PMOS carries its own branch current $I$. Its gate is below $R=R_1=R_2$ and its drain output is above $R$. For saturated loads, $V_{out}=f(I_{D1})-f(I_{D2})$ with $f(I)=IR-\sqrt{2I/\beta_p}$.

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
  - Claiming a non-inverting curve for small $R_1$.
