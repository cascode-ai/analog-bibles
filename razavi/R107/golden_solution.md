# Golden Solution - R107

## Reference answer

$R_1$ carries no dc current (it only feeds the gates), so both gates sit at $V_X$ and both transistors are diode-connected: $I_X = \tfrac12\beta_n(V_X - 0.7)^2 - \tfrac12\beta_p(2.2 - V_X)^2$ over the range where each conducts.

The drain-node KCL is $I_X+I_{D2}=I_{D1}$. Since $V_{SG2}=3-V_X$, $M_2$ conducts only for $V_X<2.2$ V, while $M_1$ conducts only for $V_X>0.7$ V.

- $0 \le V_X \le 0.7$ V: $M_1$ off; $M_2$ ($V_{SG} = V_{SD} = 3 - V_X$, saturated) supplies current into the source: $I_X = -\tfrac12\beta_p(2.2 - V_X)^2$, from $-2.42\beta_p$ at 0 V to $-1.125\beta_p$ at 0.7 V.
- $0.7 \le V_X \le 2.2$ V: both on and saturated: $I_X = \tfrac12\beta_n(V_X - 0.7)^2 - \tfrac12\beta_p(2.2 - V_X)^2$, rising; zero at $V_X = (0.7\sqrt{\beta_n} + 2.2\sqrt{\beta_p})/(\sqrt{\beta_n} + \sqrt{\beta_p})$ (1.45 V for $\beta_n = \beta_p$, where the middle segment is a straight line).
- $2.2 \le V_X \le 3$ V: $M_2$ off; $I_X = \tfrac12\beta_n(V_X - 0.7)^2$, from $1.125\beta_n$ to $2.645\beta_n$ at 3 V.
- Transition points: 0.7 V ($M_1$ turns on), 2.2 V ($M_2$ turns off), the zero crossing.

![Illustrative I_X versus V_X curve](/q/R107/solution-r107.svg)

## Grading notes

- +2 for identifying zero DC current in $R_1$ and both gates at $V_X$, showing that both transistors are diode-connected and saturated when on, giving the three segments with boundaries at 0.7 V and 2.2 V, and obtaining $I_X(0)=-\tfrac12\beta_p(2.2 \mathrm{V})^2$ and $I_X(3 \mathrm{V})=\tfrac12\beta_n(2.3 \mathrm{V})^2$.
- +1 for correct segments with a numerical value or the zero crossing omitted.
- 0 if only one transistor current is correct.
- −2 for asserting DC current in $R_1$, triode operation, or a decreasing $I_X$ as $V_X$ increases.
- Equivalent square-law or KCL derivations are accepted. For the example, use ±0.01 V for the zero crossing and ±0.005 mA for the endpoint currents.
