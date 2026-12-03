# Golden solution - R193

## Reference answer

For $I_N\ge I_{SS}$ and adequate headroom, the curve is a non-inverting S centred at $V_{in1}=1.5\ \mathrm{V}$. $M_1$ feeds the right fold, so $I_{D6}=I_N-I_{D1}$, while $M_2$ feeds the left fold, giving $I_{D5}=I_N-I_{D2}$. Thus $V_{out}=V_{\mathrm{left}}-V_{\mathrm{right}}=R_D(I_{D2}-I_{D1})$.

Let $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$ and $\beta_p=\mu_pC_{ox}(W/L)_{1,2}$. In the saturated steering window $|\Delta V|\le\sqrt{2I_{SS}/\beta_p}$,
$$V_{out}=\frac{R_D\beta_p}{2}\Delta V\sqrt{4I_{SS}/\beta_p-\Delta V^2}.$$
The central slope is $g_{m1}R_D$ versus $\Delta V$ or $2g_{m1}R_D$ versus $V_{in1}$, where $g_{m1}=\sqrt{\beta_p I_{SS}}$. Full steering yields $-R_DI_{SS}$ at low $V_{in1}$ and $+R_DI_{SS}$ at high $V_{in1}$. If $I_N<I_{SS}$, cascode cutoff can limit the levels to $\pm R_DI_N$ under the conditions stated in the detailed solution.

![Non-inverting differential transfer for the saturated-sink example](/q/R193/solution-vout.svg)

## Grading notes

- +2: Non-inverting S-curve centred at equal inputs, with end levels $\pm R_DI_{SS}$ (or $\pm R_D\min(I_{SS},I_N)$ under the appropriate conditions), and central slope $g_{m1}R_D$ versus differential input or $2g_{m1}R_D$ versus $V_{in1}$. Recognizes the PMOS input pair and the crossed connection from $M_1$ to the right output. A correct analysis of the lower-$I_N$ cases is additional support.
- +1: Correct shape and levels with a reversed sign convention, while correctly identifying which physical output rises.
- 0: Correct shape alone.
- -2 (asserted as fact): Gives an inverting curve from misreading the input polarity or folding connections, asserts $\pm R_DI_N$ for the normal case even when $I_N>I_{SS}$, or presents a cascode small-signal voltage gain as an end level.
