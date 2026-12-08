# Golden Solution - R135

## Reference answer

At a fixed DC input that keeps $M_1$ on, $A_v=v_{out}/v_{in}=-g_{m1}/(g_{ds1}+g_{ds2})\le0$. The plot shows the magnitude of this inverting gain. At $V_b\ge V_{DD}-|V_{TP}|=2.2\ \mathrm V$, $M_2$ is off, the output is at ground, and the gain is zero.

$M_1$ saturated and $M_2$ in triode → both in triode → $M_1$ in triode and $M_2$ saturated → $M_2$ off. In the example the magnitude rises to a finite peak at the entry of $M_1$ into triode and then falls. The peak location depends on the bias, size ratio and modulation model. Either transition can be a peak. This ordering has no interval of simultaneous saturation.

The Table 2.1 example uses $V_{in}=2.2$ V, $\beta_1=2.00$ and $\beta_2=1.52$ mA/V². The boundaries occur at 0.57702 V and 0.60361 V with gains of about 3.9835 and 3.8510 V/V in magnitude. A stated $\lambda=0$ approximation is acceptable for the qualitative shape. With the same example bias it gives boundaries near 0.463 and 0.495 V with magnitudes about 8.33 and 6.33 V/V.

![Magnitude of the inverting common-source gain versus bias voltage](/q/R135/solution-gain.svg)

## Grading notes

- +2 for the stated region order, inverting gain trend, finite peak and cutoff at 2.2 V. Accept signed gain or a clearly identified magnitude. Judge the peak location and width against the stated model and parameters.
- +1 for the correct shape and order with an omitted cutoff or peak explanation.
- 0 for a correct trend in just one region.
- −2 for reversing the order of the two transitions or showing nonzero gain after the load cuts off.
