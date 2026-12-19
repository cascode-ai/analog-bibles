# Detailed solution - G050

### 1. Read $A_0$ at the $e^{-1}$ crossing

The given model relates the wafer-sort yield $Y_{ws}$, expressed as a fraction, to the die area $A$. The constant $A_0$ has the same units as $A$.

$$
Y_{ws}=\exp(-A/A_0),\qquad
\ln Y_{ws}=-\frac{A}{A_0}.
$$

At $Y_{ws}=e^{-1}=0.3679$, the logarithm is $-1$, so $A=A_0$. In Fig. 1 the yield is labeled in percent. Locate $36.8\%$ between the adjacent $40\%$ and $20\%$ gridlines. The fraction of that vertical interval measured down from $40\%$ is

$$
\frac{\ln(0.40/e^{-1})}{\ln(0.40/0.20)}\approx0.121.
$$

Draw a horizontal line at that level and project each intersection down to the area axis. The readings are approximate because the curves and gridlines have finite thickness.

| Process | Read from Fig. 1 ($10^3\,\mathrm{mil^2}$) | $A_0$ used in the model ($10^3\,\mathrm{mil^2}$) |
|---|---:|---:|
| A | 37.2 | 37 |
| B | 20.1 | 20 |
| C | 12.1 | 12 |

### 2. Calculate and plot the model yield

Convert the model fraction to a percentage by multiplying by 100. Using similar units for $A$ and $A_0$ makes the exponent dimensionless. For process B at $A=60{,}000\,\mathrm{mil^2}$,

$$
Y_{ws}=\exp\!\left(-\frac{60{,}000\,\mathrm{mil^2}}{20{,}000\,\mathrm{mil^2}}\right)
=e^{-3}\approx0.0498=4.98\%.
$$

Plot the die area on the horizontal axis and the yield in percent on a logarithmic vertical axis. Each model curve is a straight line through $(0,100\%)$ and $(A_0,36.8\%)$ because $\ln Y_{ws}=-A/A_0$. The magnitude of the slope in $\ln Y_{ws}$ is $1/A_0$, so C is steepest, followed by B and A. The lines extend to the edge of the plotting range. For C the model reaches the lower limit of $0.1\%$ at $A=A_0\ln(1000)\approx83{,}000\,\mathrm{mil^2}$. The measured trace for C in Fig. 1 ends near $76{,}000\,\mathrm{mil^2}$ at $1\%$.

![Logarithmic yield plot for processes A, B and C, with solid model lines and dashed readings from Fig. 1.](/q/G050/solution-curves.svg)

### 3. Compare with Fig. 1

| Process | $A$ ($10^3\,\mathrm{mil^2}$) | Model | Fig. 1, approx. |
|---|---:|---:|---:|
| A | 40 | 34% | 34% |
| A | 100 | 6.7% | 11% |
| B | 60 | 5.0% | 6.9% |
| B | 100 | 0.67% | 2.8% |
| C | 30 | 8.2% | 8.4% |
| C | 75 | 0.19% | 1.0% |

The model agrees reasonably well near and below $A_0$. At sufficiently large areas, the measured curves decline more slowly on the logarithmic axis and lie above the corresponding model lines. At the largest area listed for each process, the measured yields are approximately 1.6, 4.2, and 5.2 times the model predictions for A, B, and C, respectively. A spatially uniform Poisson model for yield-killing defects gives an exponential yield. Spatial variation in defect density can produce a more gradual decline like the one in Fig. 1.
