# Detailed solution - G049

### 1. Find the cost per good finished unit

Start with $N$ gross dice on a wafer that costs $C_w$ to fabricate. Let $Y_{ws}$, $Y_{df}$, and $Y_{ft}$ be the wafer-sort, die-fab, and final-test yields. An average of $NY_{ws}Y_{df}$ units reach packaging and final test, and $NY_{ws}Y_{df}Y_{ft}$ of them pass final test. If packaging and test cost $C_p$ per unit entering final test, the total cost per wafer's worth of units is $C_w+NY_{ws}Y_{df}C_p$. Dividing this cost by the number of good finished units gives

$$
C=\frac{C_w+NY_{ws}Y_{df}C_p}{NY_{ws}Y_{df}Y_{ft}}
=\frac{C_w}{NY_{ws}Y_{df}Y_{ft}}+\frac{C_p}{Y_{ft}}.
$$

The wafer cost is spread over the units that survive all three stages. Packaging and test are charged after the first two stages, so their cost per finished unit is scaled only by the final-test yield.

### 2. Find the die area and gross die count

For a square die with side length $s$, the area is $A_d=s^2$. This gives $A_d=(150\,\mathrm{mil})^2=22{,}500\,\mathrm{mil}^2$.

Use the 4-inch wafer line in the supplied gross-die chart. On its logarithmic axes the line drops by one decade in $N$ for each decade increase in $A_d$, so $NA_d$ is approximately constant in this range. The line passes near $N=1.24\times10^3$ at $A_d=10^4\,\mathrm{mil}^2$. Therefore,

$$
N\approx\frac{(1.24\times10^3)(10^4\,\mathrm{mil}^2)}{22{,}500\,\mathrm{mil}^2}\approx550
\quad\text{dice per wafer}.
$$

### 3. Read the three yields and calculate the costs

On the horizontal axis of Fig. 2.68, $22{,}500\,\mathrm{mil}^2$ is one quarter of the way from 20 to 30. At that position, read the three curve heights using the logarithmic yield axis. The wafer-sort yields for A, B, and C are about 48%, 29%, and 14%, respectively.

From the cost formula in step 1, the coefficient of $1/Y_{ws}$ and the packaging and test term are the same for all three processes. Using the given costs and the two 0.8 yields gives

$$
\frac{C_w}{NY_{df}Y_{ft}}\approx\frac{130\,\mathrm{USD}}{550(0.8)(0.8)}\approx0.369\,\mathrm{USD},
\qquad
\frac{C_p}{Y_{ft}}=\frac{0.40\,\mathrm{USD}}{0.8}=0.50\,\mathrm{USD}.
$$

Use each wafer-sort yield as a fraction. For example, for process A,

$$
C_A\approx\frac{0.369\,\mathrm{USD}}{0.48}+0.50\,\mathrm{USD}\approx1.27\,\mathrm{USD}.
$$

| Process | $Y_{ws}$ | Wafer cost per good unit (USD) | Total cost per good unit (USD) |
|---|---:|---:|---:|
| A | 48% | 0.77 | 1.27 |
| B | 29% | 1.27 | 1.77 |
| C | 14% | 2.64 | 3.14 |

Process C spreads the same wafer cost over fewer good units and costs about 2.5 times as much per good unit as process A. For process A, packaging and test account for about 40% of the total.
