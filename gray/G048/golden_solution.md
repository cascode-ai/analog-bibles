# Golden Solution - G048

## Reference answer

Use two chips for processes B and C, and one chip for process A. The two-chip option uses two equal-area dice of 20,000 mil² each.

For a die of area $A_d$, the cost per good finished chip and the costs per completed subsystem are

$$
C(A_d)=\frac{C_w}{NY_{ws}Y_{df}Y_{ft}}+\frac{C_p}{Y_{ft}},
\qquad
C_1=C(40{,}000\,\mathrm{mil}^2),
\qquad
C_2=2C(20{,}000\,\mathrm{mil}^2).
$$

Here $C_w=\mathrm{USD}\,100$ per wafer, $N$ is the gross die count per wafer, and $C_p=\mathrm{USD}\,0.60$ per die sent to packaging and test. $Y_{ws}$ is the wafer-sort yield, $Y_{df}=0.9$ is the die-fab yield, and $Y_{ft}=0.8$ is the final-test yield. Thus $Y_{df}Y_{ft}=0.72$ and $C_p/Y_{ft}=\mathrm{USD}\,0.75$ per good chip.

The 4-inch line in the supplied gross-die plot gives $N\approx (1.2\times10^7\,\mathrm{mil}^2)/A_d$, or about 300 dice at 40,000 mil² and 600 at 20,000 mil². Using the approximate wafer-sort yields from Fig. 2.68 gives the following costs.

| Process | $Y_{ws}$ at 40,000 mil² | $Y_{ws}$ at 20,000 mil² | One chip (USD) | Two chips (USD per pair) | Lower-cost choice |
|---|---:|---:|---:|---:|---|
| B | 14% | 36% | 4.06 | 2.79 | Two chips |
| A | 34% | 53% | 2.11 | 2.37 | One chip |
| C | 4.7% | 17.5% | 10.60 | 4.15 | Two chips |

For example, substituting the process B readings gives

$$
C_1=\frac{\mathrm{USD}\,100}{300(0.14)(0.72)}+\mathrm{USD}\,0.75
\approx\mathrm{USD}\,4.06,
\qquad
C_2=2\left[\frac{\mathrm{USD}\,100}{600(0.36)(0.72)}+\mathrm{USD}\,0.75\right]
\approx\mathrm{USD}\,2.79.
$$

## Grading notes

The three cases (B, A, C) carry equal weight. Allow plot readings within ±15% of the listed yields, $N$ of 280–330 at 40,000 mil² and 560–660 at 20,000 mil², and costs within ±20% of the listed costs.

Expected choices are two chips for B and C, and one chip for A. For A, accept “about equal, with one chip slightly cheaper.” Accept two chips for A only if the stated 40,000-mil² yield is below about 0.29 and the student's cost comparison supports that choice. With the other readings held at the listed values, the break-even yield is about 0.285. Otherwise mark a two-chip answer for A incorrect.

- +2 for all three correct choices with the correct cost model. Divide wafer cost by the number of good finished chips, divide packaging and test cost by $Y_{ft}$, and count two packages for the two-chip option.
- +1 for two correct choices, or all three correct choices with the packaging and test cost left undivided by $Y_{ft}$.
- 0 for a correct method with plot readings far enough off to reverse two choices, or for completing only one case.
- −2 if the answer asserts that the two-chip option costs only one package or one die, uses the same gross die count for the half-size die, or multiplies the cost by the yields.
