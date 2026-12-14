# Golden Solution - A001

## Reference answer

For $b_4b_3b_2b_1b_0=11010$, the most significant bit $b_4$ has weight $2^{-1}$. The three nonzero bits give

$$
D=\sum_{i=1}^{5}b_{5-i}2^{-i}
=2^{-1}+2^{-2}+2^{-4}=\frac{13}{16}=0.8125.
$$

## Grading notes

- +2 for $0.8125$ (or $13/16$ or $26/32$) obtained with the given weighting, with $b_4$ weighted by $1/2$.
- +1 for correct weights and value with a harmless slip in a side remark.
- 0 for correct weights with an incorrect sum.
- −2 for asserting $26$ (the unscaled integer value), $11/32=0.34375$ (reversed bit order), or any other value as the answer.
