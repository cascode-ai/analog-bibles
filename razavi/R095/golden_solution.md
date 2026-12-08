# Golden Solution - R095

## Reference answer

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

The divider gives $V_{SG2}=R_1V_{SD2}/(R_1+R_2)$ with $V_{SD2}=V_{DD}-V_{out}$. Since $V_{SD2}\ge V_{SG2}$, $M_2$ is saturated whenever it conducts. Solve $I_{D1}=V_{SD2}/(R_1+R_2)+|I_{D2}|$ with overdrives $V_{\mathrm{OV},1}=V_{in}-V_{TH1}$ and $V_{\mathrm{OV},2}=V_{SG2}-|V_{TH2}|$.

- $V_{in}\le V_{TH1}=0.7\,\mathrm V$ gives $V_{out}=V_{DD}$. The curve then falls.
- At $M_2$ turn-on, $V_{out,2}=V_{DD}-(1+R_2/R_1)|V_{TH2}|$ and $I_{D1}=|V_{TH2}|/R_1$. If $M_1$ is saturated,
  $$V_{in,2}=V_{TH1}+\sqrt{\frac{2|V_{TH2}|}{\beta_1R_1(1+\lambda_n V_{out,2})}}.$$
  If $M_1$ is in triode, use its triode law to find $V_{in,2}$.
- Set $V_{out}=V_{in}-V_{TH1}$ in KCL for the $M_1$ region boundary. Mark the boundaries reached in the sweep. A conducting PMOS can produce a soft clamp if it dominates the incremental load conductance.

Use cutoff for $V_{\mathrm{OV}}\le0$. With positive overdrive, use $\beta(V_{\mathrm{OV}}V_D-V_D^2/2)(1+\lambda V_D)$ for $V_D<V_{\mathrm{OV}}$ and $\tfrac12\beta V_{\mathrm{OV}}^2(1+\lambda V_D)$ otherwise, where $\beta=\mu C_{ox}W/L$ and $V_D$ is the drain voltage magnitude.

![Illustrative characteristic](/q/R095/solution-plot.svg)

## Grading notes

+2 for the divider and KCL, the initial 3 V, the boundaries actually reached, and a justified sketch with or without a soft clamp. +1 for the correct transfer with one relevant transition or region justification missing. 0 for omitting an active load branch. −2 for claiming a non-inverting response, swapping the divider ratio so as to move turn-on, or claiming that $M_2$ is in triode when on. An explicit $\lambda=0$ approximation earns the same credit when its region checks agree with its curve.
