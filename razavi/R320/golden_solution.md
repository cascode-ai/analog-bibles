# Golden Solution - R320

## Reference answer

For the low-frequency estimate, neglect $g_{mb}$ and $1/r_O$. With the capacitances open for the gain calculation, $A_S=v_S/v_{in}=g_mR_S/(1+g_mR_S)$ and $A_D=v_D/v_{in}=-g_mR_D/(1+g_mR_S)$. The gate sees $(1-A_S)C_{GS}+(1-A_D)C_{GD}$, giving

$$
C_{in}\simeq
\frac{C_{GS}}{1+g_mR_S}
+C_{GD}\!\left(1+\frac{g_mR_D}{1+g_mR_S}\right).
$$

The positive source gain bootstraps $C_{GS}$, and the reduced magnitude of the negative drain gain reduces the Miller multiplication of $C_{GD}$.

## Grading notes

- +2: Both capacitance terms with the correct source and drain gain factors.
- +1: Correct $C_{GS}$ term with the undegenerated factor $1+g_mR_D$ on $C_{GD}$, or omission of $C_{GD}$ with explicit restriction to the $C_{GS}$ contribution.
- 0: Qualitative statement only that $C_{GS}$ is reduced.
- -2 (asserted as fact): Multiply $C_{GS}$ by $1+g_mR_S$, claim it is unaffected by degeneration, or divide $C_{GD}$ by the gain.
