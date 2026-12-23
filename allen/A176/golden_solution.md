# Golden Solution - A176

## Reference answer

**Circuits 1, 2, 3, and 4** have the lowest static power dissipation ($P = V_{DD}I$ each). Circuits 5 and 6 each dissipate $2V_{DD}I$ because of the auxiliary current-bleeding (shunting) bias branch connected to the input-drain / cascode-source node.

### Basis

All six circuits share the same supply voltage $V_{DD}$ and ground rail. At dc, MOSFET gates draw zero current (bias lines $V_{BP1}$, $V_{BP2}$, $V_{BN2}$, $V_{BN1}$, and input $v_{\text{IN}}$ carry no dc current) and $v_{\text{OUT}}$ is open-circuited, so the static power dissipation of each circuit is $P = V_{DD}I_{DD}$, where $I_{DD}$ is the total dc current drawn from $V_{DD}$. Every current-source and cascode transistor carries $I$:

| Circuit | DC current path(s) from $V_{DD}$ to ground | Supply current $I_{DD}$ | Static power $P = V_{DD}I_{DD}$ |
| :---: | :--- | :---: | :---: |
| **1** | Single branch: p-source ($V_{BP1}$) → n-cascode ($V_{BN2}$) → n-input ($v_{\text{IN}}$) | $I$ | $V_{DD}I$ |
| **2** | Single branch: p-input ($v_{\text{IN}}$) → p-cascode ($V_{BP2}$) → n-sink ($V_{BN1}$) | $I$ | $V_{DD}I$ |
| **3** | Single branch: p-source ($V_{BP1}$) → p-cascode ($V_{BP2}$) → n-cascode ($V_{BN2}$) → n-input ($v_{\text{IN}}$) | $I$ | $V_{DD}I$ |
| **4** | Single branch: p-input ($v_{\text{IN}}$) → p-cascode ($V_{BP2}$) → n-cascode ($V_{BN2}$) → n-sink ($V_{BN1}$) | $I$ | $V_{DD}I$ |
| **5** | Two upper branches from $V_{DD}$ (load p-source + auxiliary p-source, both at $V_{BP1}$, each carrying $I$) merging into the n-input ($2I$) | $2I$ | $2V_{DD}I$ |
| **6** | p-input ($2I$ from $V_{DD}$) splitting into the p-cascode / load n-sink branch ($I$) and the auxiliary n-sink ($I$, both at $V_{BN1}$) | $2I$ | $2V_{DD}I$ |

- Stacking three versus four transistors in series across the same $V_{DD}$ at the same branch current $I$ yields the same static power ($\sum_k I|V_{DS,k}| = V_{DD}I$ by KVL), independent of $K'_N/K'_P$, $\lambda_P/\lambda_N$, or device polarity.
- Circuits 5 and 6 are current-bleeding (shunted) straight cascodes—not folded cascodes, since the input and cascode devices have the same channel type—where the extra bias branch doubles the input transistor's current to $2I$ (boosting $g_m$) at the cost of doubling total supply current and static power to $2V_{DD}I$.

## Grading notes

- **+2:** Identifies Circuits 1, 2, 3, and 4 as having the lowest power dissipation, with clear reasoning using $P = V_{DD}I_{DD}$ (common $V_{DD}$) that Circuits 1–4 draw $I_{DD} = I$ ($P = V_{DD}I$) while Circuits 5 and 6 draw $I_{DD} = 2I$ ($P = 2V_{DD}I$) due to the additional bias current branch.
- **+1:** Names Circuits 1–4 with minimal or missing justification, or names a subset of Circuits 1–4 while giving the correct $I$ vs. $2I$ supply-current reasoning.
- **0:** Correctly sets up $P = V_{DD}I_{DD}$ or determines supply currents for only part of the six circuits, leaving the comparison incomplete or omitting the final selection (without asserting an incorrect circuit as lowest).
- **−2:** Asserts that Circuit 5 or Circuit 6 has the lowest power dissipation, asserts that all six circuits dissipate equal power, claims that 3-transistor stacks (Circuits 1 and 2) dissipate less power than 4-transistor stacks (Circuits 3 and 4) at the same $V_{DD}$ and $I$, or inverts the supply currents ($I$ vs. $2I$).
