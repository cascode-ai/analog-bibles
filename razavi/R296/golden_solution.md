# Golden Solution - R296

## Reference answer

Label the three signal nodes as A (gate of $M_1$), X (drain of $M_1$ and gate of $M_2$), and Y (drain of $M_2$, the output node with voltage $V_Y=V_{out}$), and define $K_i=g_{mi}r_{Oi}$ for each common-source stage. The three Miller node estimates are $s_A\simeq-1/\tau_A$, $s_X\simeq-1/\tau_X$, and $s_Y\simeq-1/\tau_Y$:

$$
\begin{aligned}
\tau_A&=R_S[C_{GS1}+(1+K_1)C_{GD1}],\\
\tau_X&=r_{O1}[C_{DB1}+C_{GS2}+(1+1/K_1)C_{GD1}+(1+K_2)C_{GD2}],\\
\tau_Y&=r_{O2}[C_{DB2}+(1+1/K_2)C_{GD2}].
\end{aligned}
$$

Only the capacitors bridging two signal nodes receive Miller factors. The estimates use low-frequency stage gains and need not give the actual pole ordering.

## Grading notes

+2: three poles associated with the input (A, gate of $M_1$), interstage (X, drain of $M_1$ / gate of $M_2$), and output (Y, drain of $M_2$ / $V_{out}$) nodes with the correct resistances ($R_S$, $r_{O1}$, $r_{O2}$) and capacitances, including Miller multiplication of $C_{GD1}$ by $1 + g_{m1}r_{O1}$ at the input and of $C_{GD2}$ by $1 + g_{m2}r_{O2}$ at node X; a more accurate analysis (pole splitting, or an exact nodal analysis with its characteristic cubic) is equally acceptable if its node equations are right. +1: one capacitance term missing (e.g., $C_{DB1}$, $C_{GD1}$ at X, or $C_{GD2}$ at the output) with the rest right; also +1 when an exact nodal analysis drops a term (e.g., the $-sC_{GD1}v_g$ feed-through at node X, which must read $(g_{m1} - sC_{GD1})v_g$), so that the asserted exact cubic is wrong while the dominant-pole estimate is still right. 0: one of the three poles wrong (e.g., Miller factor omitted at one node) or only two poles given. -2 (asserted as fact): wrong node resistances (e.g., $1/g_m$ at X or $R_S\|r_{O}$ at the input), Miller multiplication ignored at both nodes, or claims a single pole.
