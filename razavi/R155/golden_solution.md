# Golden Solution - R155

## Reference answer

Because no drain voltages or load resistance are specified, we follow Section 4.2.2 by modeling the pair with an ideal tail current source $I_{SS}$ and the $\lambda=0$ saturation square-law model. At equilibrium each transistor carries $I_{SS}/2=0.5\ \mathrm{mA}$. From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$ and $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$, so $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$. Letting $V_{ov}=V_{GS}-V_{TH}$, the saturation law gives

$$
\frac{I_{SS}}{2}=\frac{\beta}{2}V_{ov}^2
\quad\Longrightarrow\quad
V_{ov}=\sqrt{\frac{I_{SS}}{\beta}}\approx 0.273\ \mathrm{V}.
$$

## Grading notes

- +2 for 0.273 V within $\pm3\%$.
- +1 for an arithmetic slip within $\pm10\%$.
- 0 for the correct formula with an arithmetic error outside that range.
- −2 for asserting a result based on assigning the full 1 mA to each device (0.386 V), omitting the square-law factor of $1/2$ (0.193 V), or using $\mu_nC_{ox}$ incorrectly.
