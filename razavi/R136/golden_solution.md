# Golden Solution - R136

## Reference answer

At a fixed DC input that keeps $M_1$ on, $A_v=v_{out}/v_{in}=-g_{m1}/(g_{ds1}+g_{ds2})\le0$. The plot shows the magnitude of this inverting gain. At $V_b\ge V_{DD}-|V_{TP}|=2.2\ \mathrm V$, $M_2$ is off, the output is at ground, and the gain is zero.

$M_1$ saturated and $M_2$ in triode → both saturated → $M_1$ in triode and $M_2$ saturated → $M_2$ off. The magnitude rises to the level $g_{m1}(r_{O1}parallel r_{O2})$ while both devices are saturated, then falls rapidly and continuously as $M_1$ enters triode. The width of the peak depends on the bias, conductances and sizes.

The Table 2.1 example uses $V_{in}=1.7$ V, $\beta_1=2.00$ and $\beta_2=2.00$ mA/V². The boundaries occur at 1.20000 V and 1.31359 V with gains of about 8.0000 and 8.5556 V/V in magnitude. Neglecting modulation in the DC estimate locates the peak near equality of the nominal saturation currents. If both $\lambda$ values are set to zero, the output conductance vanishes in simultaneous saturation and the linear small-signal gain is singular there.

![Magnitude of the inverting common-source gain versus bias voltage](/q/R136/solution-gain.svg)

## Grading notes

- +2 for the stated region order, inverting gain trend, finite peak and cutoff at 2.2 V. Accept signed gain or a clearly identified magnitude. Judge the peak location and width against the stated model and parameters.
- +1 for the correct shape and order with an omitted cutoff or peak explanation.
- 0 for a correct trend in just one region.
- −2 for reversing the order of the two transitions or showing nonzero gain after the load cuts off.
