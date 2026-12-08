# Golden Solution - R131

## Reference answer

$V_{in} \approx 1.353$ V ($I_D \approx 1.17$ mA, $V_{out} \approx 0.653$ V); $A_v \approx -5.29$.

- Table 2.1 gives $\mu_n C_{ox}=\mu_n(3.9\epsilon_0/t_{ox})\approx134.29\ \mu\mathrm{A/V^2}$, hence $\beta=\mu_n C_{ox}(W/L)\approx13.429\ \mathrm{mA/V^2}$. At the boundary $V_{out}=V_{in}-V_{TH}$. Using the resistor drops gives $3\ \mathrm V=V_{ov}+\frac12\beta(R_D+R_S)V_{ov}^2$.
- The positive root is $V_{ov}\approx0.41808$ V. Then $I_D\approx1.17360$ mA and $V_{in}=V_{TH}+V_{ov}+I_DR_S$.
- $g_m=\beta V_{ov}\approx5.614$ mS and $A_v=-g_mR_D/(1+g_mR_S)\approx-5.29$.

## Grading notes

- +2 for input near 1.35 V (±0.01 V) and gain near −5.3 (±3%).
- +1 for one local error in otherwise correct work.
- 0 for the correct setup with an overdrive calculation error affecting both results.
- −2 for omitting $R_S$ from the bias calculation, giving the gain without degeneration, or asserting positive gain.
