# Golden Solution - G049

## Reference answer

Let $C_w$ be the cost per wafer, $C_p$ the packaging and test cost per unit entering final test, and $N$ the gross die count per wafer. The wafer-sort, die-fab, and final-test yields are $Y_{ws}$, $Y_{df}$, and $Y_{ft}$, respectively. The direct fabrication cost $C$ per good finished unit is

$$
C=\frac{C_w}{NY_{ws}Y_{df}Y_{ft}}+\frac{C_p}{Y_{ft}}.
$$

The die area is $A_d=(150\,\mathrm{mil})^2=22{,}500\,\mathrm{mil}^2$. At this area, the 4-inch line of the supplied gross-die chart gives $N\approx550$, and Fig. 2.68 gives the wafer-sort yields below. With $Y_{df}=Y_{ft}=0.8$, the cost is

$$
C\approx\frac{130\,\mathrm{USD}}{550(0.8)(0.8)Y_{ws}}+\frac{0.40\,\mathrm{USD}}{0.8}
\approx\frac{0.369\,\mathrm{USD}}{Y_{ws}}+0.50\,\mathrm{USD}.
$$

| Process | $Y_{ws}$ | Cost per good finished unit (USD) |
|---|---:|---:|
| A | 48% | 1.27 |
| B | 29% | 1.77 |
| C | 14% | 3.14 |

## Grading notes

Each process accounts for one third of the answer. With the correct cost model, accept $N$ from 480 to 600 and wafer-sort yields within ±15% relative to the original grading benchmarks of 51%, 32%, and 15% for A, B, and C, respectively. The cost tolerance is approximately ±15%, with accepted ranges of USD 1.1–1.4 (A), USD 1.5–1.9 (B), and USD 2.7–3.5 (C).

- +2 points for all three processes correct.
- +1 point for two processes correct or for all three computed correctly except that the packaging and test cost was left undivided by the final-test yield.
- 0 points for the correct cost model with two misread yields or for solving only one process.
- −2 points if the answer asserts a die area of $150\,\mathrm{mil}^2$ or $1{,}500\,\mathrm{mil}^2$, multiplies costs by yields where division is required, or reports the cost per wafer as the cost per die.
