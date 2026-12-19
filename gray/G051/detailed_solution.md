# Detailed Solution - G051

### Step 1 — Obtain the gross die count from Fig. 2.69

Let $N$ be the gross number of dice per wafer, and let $A$ be the area of one die. In the supplied Fig. 2.69, the horizontal and vertical axes are logarithmic. Along each line, increasing $A$ by a factor of ten reduces $N$ by about a factor of ten. The slope of $-1$ gives

$$
N\approx\frac{K}{A}, \qquad K\approx AN.
$$

The constant $K$ has units of area and represents the effective wafer area in this approximation. For example, the 4-inch line gives about $12{,}000$ dice per wafer at $A=10^3\,\mathrm{mil}^2$, so $K\approx 12{,}000\times 10^3\,\mathrm{mil}^2=1.2\times10^7\,\mathrm{mil}^2$. Reading the other lines at the same die area gives

| Wafer diameter | $N$ at $A=10^3\,\mathrm{mil}^2$ (dice per wafer) | $K$ ($\mathrm{mil}^2$) |
| --- | ---: | ---: |
| 4 inches | $12{,}000$ | $1.2\times10^7$ |
| 8 inches | $47{,}000$ | $4.7\times10^7$ |
| 12 inches | $110{,}000$ | $1.1\times10^8$ |

Use this inverse-area approximation over the plotted range. The lines are labeled by wafer diameter, and the problem leaves the diameter for each process unspecified. Use the corresponding $K$ when a diameter is known, or retain $K$ as a parameter.

### Step 2 — Count the dice that incur packaging cost and the good finished units

Let $C_w$ be the cost per wafer and $C_p$ the packaging and final-test cost per die entering those steps. The wafer-sort yield $Y_{ws}$ and the die-fabrication yield $Y_{df}$ leave $NY_{ws}Y_{df}$ dice per wafer entering packaging and final test. Each of these dice incurs $C_p$. The final-test yield $Y_{ft}$ gives the fraction of those dice that become good finished units. Thus the total cost $C_t$ and good finished count $N_g$, both per wafer, are

$$
C_t=C_w+C_pNY_{ws}Y_{df}, \qquad
N_g=NY_{ws}Y_{df}Y_{ft}.
$$

Dividing $C_t$ by $N_g$ gives the cost $C$ per good finished unit. For positive die area and nonzero yields,

$$
C=\frac{C_t}{N_g}
=\frac{C_w}{NY_{ws}Y_{df}Y_{ft}}+\frac{C_p}{Y_{ft}}.
$$

The wafer cost is spread over the dice that survive all three yield factors. In the packaging term, $NY_{ws}Y_{df}$ cancels because it counts both the dice that incur the charge and the dice to which the final-test yield applies.

### Step 3 — Divide by die area and apply the three yield models

Each good unit contains a die of area $A$. Divide its cost by $A$ and use $AN\approx K$ from Step 1 and $Y_{ws}=e^{-A/A_0}$ from the problem.

$$
\frac{C}{A}
=\frac{C_w}{AN Y_{ws}Y_{df}Y_{ft}}+\frac{C_p}{A Y_{ft}}
\approx\frac{C_w e^{A/A_0}}{K Y_{df}Y_{ft}}+\frac{C_p}{A Y_{ft}}.
$$

Part (a) gives $A_0$ by reading the die area at $Y_{ws}=e^{-1}\approx0.368$. Indeed, $e^{-A/A_0}=e^{-1}$ implies $A=A_0$. The readings are approximate. For instance, for process A, using $A_0\approx37{,}000\,\mathrm{mil}^2$ makes the exponent $A/(37{,}000\,\mathrm{mil}^2)$. For each process, use the factor below in the first term of the area-cost formula.

| Process | $A_0$ ($\mathrm{mil}^2$) | Factor $e^{A/A_0}$ for $A$ expressed in $\mathrm{mil}^2$ |
| --- | ---: | --- |
| A | $37{,}000$ | $e^{A/37{,}000}$ |
| B | $20{,}000$ | $e^{A/20{,}000}$ |
| C | $12{,}000$ | $e^{A/12{,}000}$ |

The result has units of currency per $\mathrm{mil}^2$ when $A$ and $K$ are expressed in $\mathrm{mil}^2$.

### Optional — Minimum of the area-cost model

With $C_w,C_p>0$ and the other parameters fixed, the wafer term grows exponentially while the packaging term falls as $1/A$. Differentiate the area-cost model with respect to $A$ and set the derivative equal to zero.

$$
\frac{C_w e^{A/A_0}}{K Y_{df}Y_{ft} A_0}
-\frac{C_p}{Y_{ft}A^2}=0
\quad\Longleftrightarrow\quad
A^2 e^{A/A_0}=\frac{C_p K Y_{df} A_0}{C_w}.
$$

For $A>0$, the left-hand side increases from zero without bound, and the derivative changes from negative to positive at the unique solution. Holding the other parameters fixed, increasing $C_p$ raises the right-hand side and shifts the minimum to a larger area. Increasing $A_0$ lowers the left-hand side at a fixed $A$ and raises the right-hand side, also shifting the minimum to a larger area. A minimum used for a numerical design estimate should lie within the range where the plotted approximation is used.
