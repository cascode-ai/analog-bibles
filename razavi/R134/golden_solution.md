# Golden Solution - R134

## Reference answer

With the Table 2.1 channel-length modulation coefficients in both bias and small-signal calculations, $V_{in}\approx1.256\ \mathrm V$ and $A_v\approx-15.54\ \mathrm{V/V}$.

- At the saturation edge of $M_2$, $V_{SD2}=V_{SG2}-|V_{TP}|=2.2\ \mathrm V$, so $V_{out}=V_b+|V_{TP}|=0.800\ \mathrm V$.
- The gain-of-five design at $0.5\ \mathrm{mA}$ gives $\beta_2\approx0.25718\ \mathrm{mA/V^2}$. At the edge $I_D=\tfrac12\beta_2(2.2\ \mathrm V)^2(1+\lambda_p V_{SD2})\approx0.8962\ \mathrm{mA}$.
- Current balance gives $V_{ov1}=0.55585\ \mathrm V<0.800\ \mathrm V$, so $M_1$ is saturated and $V_{in}=0.7\ \mathrm V+V_{ov1}$. The local derivatives are $g_{m1}=3.225\ \mathrm{mS}$, $g_{ds1}=0.08298\ \mathrm{mS}$ and $g_{ds2}=0.12447\ \mathrm{mS}$, giving $A_v=-g_{m1}/(g_{ds1}+g_{ds2})$.

## Grading notes

- +2 for the correct edge, input and inverting gain, with a consistent design and local derivatives. Allow rounding or a clearly specified equivalent model with its own consistent design.
- +1 for the correct edge and substantially correct method with one calculation slip.
- 0 for the correct boundary alone.
- −2 for asserting the opposite PMOS boundary sign or reusing the nominal gain of 5 as the edge gain.
