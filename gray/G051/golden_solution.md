# Golden Solution - G051

## Reference answer

For part (b), the slope of $-1$ in the supplied log–log plot (Fig. 2.69) gives $N\approx K/A$, where $N$ is the gross die count per wafer and $K\approx AN$ depends on the wafer diameter. At $A=10^3\,\mathrm{mil}^2$, the 4-inch line gives $N\approx12{,}000$, so $K\approx1.2\times10^7\,\mathrm{mil}^2$. The 8- and 12-inch lines give $K\approx4.7\times10^7$ and $1.1\times10^8\,\mathrm{mil}^2$, respectively. Select $K$ by wafer diameter. Any process-to-diameter assignment requires a stated assumption.

The cost per wafer is $C_t=C_w+C_pNY_{ws}Y_{df}$, and the number of good finished units per wafer is $N_g=NY_{ws}Y_{df}Y_{ft}$. Here $C_w$ is the wafer cost and $C_p$ is the packaging and final-test cost per die entering those steps. With $Y_{ws}=e^{-A/A_0}$ and $0<Y_{df},Y_{ft}\le 1$, the cost per unit die area in a good finished unit is

$$
\frac{C}{A}=\frac{C_t}{A N_g}\approx
\frac{C_w e^{A/A_0}}{K Y_{df}Y_{ft}}+\frac{C_p}{A Y_{ft}}.
$$

Use the process-specific $A_0$ in the first term. Part (a) obtains it from the die area at which $Y_{ws}=e^{-1}$. The table gives approximate readings and the resulting exponential factors.

| Process | $A_0$ ($\mathrm{mil}^2$) | Factor $e^{A/A_0}$ for $A$ expressed in $\mathrm{mil}^2$ |
| --- | ---: | --- |
| A | $37{,}000$ | $e^{A/37{,}000}$ |
| B | $20{,}000$ | $e^{A/20{,}000}$ |
| C | $12{,}000$ | $e^{A/12{,}000}$ |

With $A$ and $K$ in $\mathrm{mil}^2$, $C/A$ is in currency per $\mathrm{mil}^2$.

## Grading notes

- +2 points for deriving $N\propto 1/A$ from the slope of $-1$, using a suitable $K$ (e.g., $(1.1\text{–}1.3)\times10^7\,\mathrm{mil}^2$ for a 4-inch wafer), and giving the cost per unit area in the displayed or an equivalent form with the $A_0$ for each process. The process-specific $A_0$ values can be given symbolically or as reasonable plot estimates. Accept a general $K$, one diameter used for all three processes, or a stated assignment of diameters to processes if each $K$ comes from the corresponding line. Locating the minimum is optional.
- +1 point for an otherwise correct area-cost expression that omits the division of $C_p$ by $Y_{ft}$, or for the correct general expression alone without identifying the three processes' $A_0$ values.
- 0 points for a correct cost per good unit without division by area, or for treating $N$ as constant.
- −2 points for asserting that $Y_{ws}$ multiplies the wafer-cost term, that $N\propto A$, or that the cost per unit area decreases monotonically over the entire positive-area domain of the positive-cost model.
