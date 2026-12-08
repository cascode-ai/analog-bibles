# Golden Solution - R088

## Reference answer

For the illustrated example, the triode-region node equation at $V_{in}=0$ gives $V_{out}(0)\approx 0.186\ \mathrm{V}$. The body-effect cutoff satisfies $V_b-V_{in,off}=V_{TH}(V_{in,off})$, giving $V_{in,off}\approx 0.664\ \mathrm{V}$ for $V_b=1.5\ \mathrm{V}$.

The common-gate transfer rises to $(V_{DD},V_{DD})=(3,3)$ V. Use the first-order square law with $\beta=\mu_nC_{ox}W/L$, neglecting channel-length modulation. Define $u=V_b-V_{in}-V_{TH}(V_{in})$, with $V_{TH}(v)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+v}-\sqrt{2|\phi_F|})$.

- While $u>0$, solve $(V_{DD}-V_{out})/R_D=(V_{out}-V_{in})/R_F+I_{D1}$. For $V_{DS}=V_{out}-V_{in}$, use $I_{D1}=\beta(uV_{DS}-V_{DS}^2/2)$ when $0\le V_{DS}<u$, or $I_{D1}=\beta u^2/2$ when $V_{DS}\ge u$.
- The triode–saturation boundary, if present, satisfies $V_{out}=V_b-V_{TH}(V_{in})$. Substitute this voltage and $I_{D1}=\beta u^2/2$ into the node equation.
- The threshold equality $u=0$ is reached in the sweep exactly when $V_{TH0}\le V_b\le V_{DD}+V_{TH}(V_{DD})$, with equality at either bound giving an endpoint. For $u\le0$, $I_{D1}=0$ and $V_{out}=(R_FV_{DD}+R_DV_{in})/(R_D+R_F)$. For $V_b\le V_{TH0}$ this divider spans the sweep. For $V_b>V_{DD}+V_{TH}(V_{DD})$ the device remains in triode, reaching $V_{DS}=0$ at the endpoint.

![Example transfer characteristic](/q/R088/solution-01.svg)

## Grading notes

- +2 for a rising KCL-based curve with body effect, the correct final point, and the applicable regions and boundaries. Use the divider slope $R_D/(R_D+R_F)$ wherever the device is off. A low initial output and a triode-to-saturation transition depend on the chosen parameters.
- +1 for the correct overall curve with one applicable feature missing or body effect omitted.
- 0 for claiming the output is fixed at $V_{DD}$ in cutoff, or for a rising curve with multiple regions mislabeled.
- −2 for asserting inversion, treating $V_{in}$ as the gate input, or drawing $R_F$ to ground or the gate.

