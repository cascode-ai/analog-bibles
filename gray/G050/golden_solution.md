# Golden Solution - G050

## Reference answer

### Determine $A_0$

From $Y_{ws}=\exp(-A/A_0)$, the condition $Y_{ws}=e^{-1}\approx36.8\%$ gives $A=A_0$. Read the intersections with the $36.8\%$ level between the labeled $40\%$ and $20\%$ gridlines on the logarithmic yield axis in Fig. 1.

| Process | $A_0$ ($10^3\,\mathrm{mil^2}$) |
|---|---:|
| A | 37 |
| B | 20 |
| C | 12 |

### Plot and compare

Plot $100\exp(-A/A_0)$ as the numerical percentage against die area $A$, using a logarithmic yield axis. The model lines pass through $(0,100\%)$ and their respective $(A_0,36.8\%)$ points. For example, at $A=100{,}000\,\mathrm{mil^2}$, process B gives $Y_{ws}=\exp(-100{,}000/20{,}000)\approx0.67\%$.

| Process | $A$ ($10^3\,\mathrm{mil^2}$) | Model | Fig. 1, approx. |
|---|---:|---:|---:|
| A | 100 | 6.7% | 11% |
| B | 100 | 0.67% | 2.8% |
| C | 75 | 0.19% | 1.0% |

The model reasonably matches the measured curves near and below $A_0$. At larger areas the measured curves become less steep on the logarithmic axis, so the model underestimates the yield.

![Logarithmic yield plot for processes A, B and C, with solid model lines and dashed readings from Fig. 1.](/q/G050/solution-curves.svg)

## Grading notes

- +2. All three $A_0$ values are within ±15% of the reference readings (A 31–43, B 17–23, C 10–14, all in $10^3\,\mathrm{mil^2}$). The comparison states that the exponential agrees near and below $A_0$ and underestimates yield at large die areas, with some quantitative illustration.
- +1. The $A_0$ values are correct and the comparison is only qualitative or partly incorrect in one respect (for example, it claims good agreement everywhere except for a slight discrepancy at large areas), or one $A_0$ is off by more than 15%.
- 0. The $A_0$ values are correct with no comparison, or the comparison is correct with $A_0$ misread for two processes.
- −2. The answer asserts that $A_0$ is read at 50% or 10%, that the exponential overestimates yield at large die areas, or that the ordering is reversed with C largest.
