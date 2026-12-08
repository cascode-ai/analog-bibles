# Golden Solution - R140

## Reference answer

Use square-law DC bias and the tabulated $\lambda$ values to estimate small-signal $r_O$. The design below takes 1.9 V as the maximum saturation swing under optimal bias, equivalently the swing achieved by the smallest common $W/L$. If 1.9 V is a minimum requirement, larger devices and bias with additional headroom also work, so the dimensions and biases are underdetermined.

$W/L\approx203$, $V_{b1}\approx1.083\ \mathrm V$, $V_{b2}\approx1.483\ \mathrm V$, and the inverting gain is $A_v\approx-1.3\times10^3\ \mathrm{V/V}$.

- The swing gives $V_{ov,n}+|V_{ov,p}|=0.55\ \mathrm V$. Equal currents and aspect ratios give $|V_{ov,p}|/V_{ov,n}=\sqrt{350/100}$. The overdrives are 0.1916 V and 0.3584 V, yielding $W/L\approx203$ by the square law.
- $V_{b1}=V_{TH,n}+2V_{ov,n}$ and $V_{b2}=V_{DD}-|V_{TH,p}|-2|V_{ov,p}|$.
- $r_{O,n}\approx20\ \mathrm{k\Omega}$ and $r_{O,p}\approx10\ \mathrm{k\Omega}$. The two cascode branches give $R_{out}\approx246\ \mathrm{k\Omega}$ in parallel, so $-g_{m1}R_{out}\approx-1.28\times10^3$. Retaining the smaller resistance terms and the short-circuit transconductance correction gives about $-1.36\times10^3$.

## Grading notes

- +2 for the aspect ratio near 203, both requested bias voltages and the correct inverting gain under the stated maximum-swing or minimum-size interpretation. If 1.9 V is treated as a minimum requirement, accept a justified nonuniqueness argument with a complete feasible design and its gain. $V_{b3}$ is an auxiliary bias shown in the figure.
- +1 for a correct method with one omission or one calculation slip.
- 0 for the correct aspect ratio alone.
- −2 for asserting equal overdrives, budgeting threshold drops as swing headroom, or giving a gain off by an order of magnitude.
