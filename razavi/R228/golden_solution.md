# Golden Solution - R228

## Reference answer

$I_{out}$ drops from $0.5\ \mathrm{mA}$ to about $0.365\ \mathrm{mA}$, a decrease of $0.135\ \mathrm{mA}$ (27%).

At fixed divider ratio, $V_{GS}$ stays constant. With $V_{TH}$ constant and $M_1$ saturated, the overdrive stays fixed and the square-law current scales with mobility:
$$\frac{I_{out}(370\ \mathrm{K})}{I_{out}(300\ \mathrm{K})}
=\frac{\mu_n(370\ \mathrm{K})}{\mu_n(300\ \mathrm{K})}
=\left(\frac{370}{300}\right)^{-3/2}\approx0.730.$$

## Grading notes

- +2: $I_{out}\approx0.365\ \mathrm{mA}$, a decrease of 27% (±1%), with the explanation that overdrive stays fixed and $I_{out}\propto\mu_n$.
- +1: Correct ratio with a small arithmetic slip.
- 0: Correct method with the exponent misapplied in a way the answer flags as uncertain.
- -2 (if asserted as fact): Increasing current with temperature, using $T^{+3/2}$ or $(370/300)^{-1/2}$, or claiming the current stays constant.
