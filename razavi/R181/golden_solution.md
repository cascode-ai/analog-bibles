# Golden solution - R181

## Reference answer

With $M_5$ saturated and the conducting input devices saturated during current steering, the output is an inverting S-curve, odd about $V_{in1}=1.5\ \mathrm{V}$. It falls from $+V_{sat}$ to $-V_{sat}$ through zero. The two plateaus begin at $V_{in1}=1.5\ \mathrm{V}\pm\sqrt{I_{SS}/(2\beta_n)}$ if those boundaries lie in the sweep and the tail can sustain $I_{SS}$.

At balance the output nodes both sit at $V_{DD}-|V_{THP}|-\sqrt{I_{SS}/\beta_p}$. The slope with respect to $\Delta V=V_{in1}-V_{in2}$ is $-g_{m1}(1/g_{m3}\parallel R_1/2)$, with $g_{m1}=\sqrt{\beta_n I_{SS}}$ and $g_{m3}=\sqrt{\beta_p I_{SS}}$. On the plotted $V_{in1}$ axis the slope is twice this value.

With $M_1$ off, define $I_R$ as the current from the left output through $R_1$ to the right. The plateau follows from

$$
V_{sat}=I_R R_1=\sqrt{\frac{2}{\beta_p}}\big(\sqrt{I_{SS}-I_R}-\sqrt{I_R}\big).
$$

For finite $R_1>0$, $0<V_{sat}<\sqrt{2I_{SS}/\beta_p}$. It approaches $I_{SS}R_1/2$ in the small-$R_1$ limit and $\sqrt{2I_{SS}/\beta_p}$ in the large-$R_1$ limit.

![Differential output versus left input, with illustrative bias and device parameters](/q/R181/solution-vout.svg)

## Grading notes

- +2: Inverting S-curve centred at equal inputs, flat once the current is fully steered and held constant, correct centre slope, and a correct expression or description of the plateau magnitude reduced by $R_1$.
- +1: Correct shape and slope, but gives the plateau exactly as $\sqrt{2I_{SS}/\beta_p}$ or exactly as $I_{SS}R_1/2$.
- 0: Correct shape only, with incorrect slope or levels (for example, using $R_1$ per side).
- -2 (asserted as fact): Gives a non-inverting curve, a line through the whole 0–3 V sweep in the fully steered regime, rail-to-rail node voltages, or a shift of the balanced output common-mode level caused by $R_1$.
