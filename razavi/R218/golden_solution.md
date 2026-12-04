# Golden Solution - R218

## Reference answer

The shared node $P$ has zero small-signal voltage increment. In the linearized circuit, interchanging the matched halves reverses the differential excitation. The shared node maps to itself, so its voltage increment equals its own negative.

Equal load resistors give equal and opposite drain-voltage increments. The resulting current increments through the equal $r_O$ values cancel in the sum of the branch currents. Equivalently, the two halves have equal Thévenin resistances as seen from $P$ and opposite small-signal source voltages.

## Grading notes

- +2: Gives a sound argument using opposite drain increments, equal Thévenin resistances, or summed KCL, and identifies the role of equal loads.
- +1: Gives a correct symmetry argument without explaining why finite $r_O$ preserves it.
- 0: Correct conclusion with a vague or partly incorrect justification.
- -2 if asserted as fact: Claims $V_P$ changes to first order because $\lambda\ne0$, or argues from drain increments in the same direction.
