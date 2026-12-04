# Golden Solution - R217

## Reference answer

The maximum DC input imbalance magnitude is
$$
|V_{OS}|_{\max}\approx0.3626\sqrt{\frac{I_{SS}}{\mu_nC_{ox}W/L}}
\approx0.2564\sqrt{\frac{2I_{SS}}{\mu_nC_{ox}W/L}} .
$$

With $x=|V_{OS}|/\sqrt{I_{SS}/(\mu_nC_{ox}W/L)}$, differentiating the square-law current-steering curve at the shifted bias gives the gain ratio
$$
\frac{|A_v(V_{OS})|}{|A_v(0)|}=\frac{2-x^2}{\sqrt{4-x^2}} .
$$
Setting the ratio to 0.95 gives $x^2\approx0.13149$ in the range $0\le x^2\le2$.

## Grading notes

- +2: Gives $0.36\sqrt{I_{SS}/(\mu_nC_{ox}W/L)}$ or the equivalent $0.26\sqrt{2I_{SS}/(\mu_nC_{ox}W/L)}$ within ±5%, using the slope of the large-signal steering relation.
- +1: Correct setup with a solving error, within ±15%.
- 0: Correct expression for the slope and gain condition without solving.
- -2 if asserted as fact: Uses a linear or otherwise incorrect gain dependence, gives a value beyond the input steering range, or claims gain independence from the offset.
