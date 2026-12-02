# Golden Solution - R155

## Reference answer

At equilibrium each transistor carries $I_{SS}/2=0.5\ \mathrm{mA}$. With both NMOS devices in saturation and $\lambda=0$, let $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$ and $V_{ov}=V_{GS}-V_{TH}$. The saturation law gives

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
