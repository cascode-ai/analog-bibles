# Detailed Solution - G048

### Step 1 — Compare costs per completed subsystem

The single-chip option uses a 40,000-mil² die. For the two-chip option, split the area equally into two 20,000-mil² dice. Under the fabrication-cost assumptions, a two-chip subsystem uses two chips that have each passed final test. Compute the cost per good finished chip at each area, then compare one large chip with a pair of small chips.

### Step 2 — Derive the cost per good finished chip

Let $A_d$ be the die area, $C_w$ the fabrication cost per wafer, $N$ the gross die count per wafer, and $C_p$ the packaging and test cost per die sent to packaging. Let $Y_{ws}$, $Y_{df}$, and $Y_{ft}$ be the wafer-sort, die-fab, and final-test yields, respectively. An average of $NY_{ws}Y_{df}$ dice per wafer enter packaging and test, and $NY_{ws}Y_{df}Y_{ft}$ chips pass final test. Divide the costs incurred for one wafer by that final count to obtain the cost per good chip.

$$
C(A_d)
=\frac{C_w+C_pNY_{ws}Y_{df}}{NY_{ws}Y_{df}Y_{ft}}
=\frac{C_w}{NY_{ws}Y_{df}Y_{ft}}+\frac{C_p}{Y_{ft}}.
$$

With the problem's values, $C_w=\mathrm{USD}\,100$, $Y_{df}Y_{ft}=(0.9)(0.8)=0.72$, and $C_p/Y_{ft}=(\mathrm{USD}\,0.60)/0.8=\mathrm{USD}\,0.75$ per good chip. The two subsystem costs are

$$
C_1=C(40{,}000\,\mathrm{mil}^2),
\qquad
C_2=2C(20{,}000\,\mathrm{mil}^2).
$$

### Step 3 — Read the die counts and wafer-sort yields

In the supplied gross-die plot (the second figure), the 4-inch wafer line has slope about $-1$ on the log–log axes and gives about 1,200 gross dice at $A_d=10^4\,\mathrm{mil}^2$. The slope gives $N\propto 1/A_d$, so

$$
N\approx\frac{1.2\times10^7\,\mathrm{mil}^2}{A_d}.
$$

This gives about 300 dice per wafer at 40,000 mil². Halving the die area gives about 600 dice per wafer. In Fig. 2.68 (the first figure), the horizontal axis is in thousands of square mils. Read the vertical intersections at 40 and 20 with each process curve and use the labeled yield ticks as a guide. The following approximate readings are used in the cost comparison.

| Process | $Y_{ws}$ for 40,000 mil² | $Y_{ws}$ for 20,000 mil² |
|---|---:|---:|
| B | 14% | 36% |
| A | 34% | 53% |
| C | 4.7% | 17.5% |

### Step 4 — Evaluate process B, then repeat for A and C

For process B, the denominators $300(0.14)(0.72)$ and $600(0.36)(0.72)$ give about 30.24 and 155.52 good finished chips per wafer, respectively. Using the costs from Step 2 gives

$$
\begin{aligned}
C_1&=\frac{\mathrm{USD}\,100}{30.24}+\mathrm{USD}\,0.75
\approx\mathrm{USD}\,4.06,\\
C_2&=2\left[\frac{\mathrm{USD}\,100}{155.52}+\mathrm{USD}\,0.75\right]
\approx\mathrm{USD}\,2.79.
\end{aligned}
$$

Multiply the cost per small chip by two before rounding. Use the same formulas with the other yield readings from Step 3.

| Process | One 40,000-mil² chip (USD) | Pair of 20,000-mil² chips (USD) | Lower-cost choice |
|---|---:|---:|---|
| B | 4.06 | 2.79 | Two chips |
| A | 2.11 | 2.37 | One chip |
| C | 10.60 | 4.15 | Two chips |

For process A, the wafer cost saved by using smaller dice falls short of the additional USD 0.75 in packaging and test cost per completed subsystem. For B and C, the wafer-sort yield improves enough at the smaller die area to cover the extra package and test cost.
