# Golden Solution - G130

## Reference answer

With crossover distortion neglected, large $\beta_F$ ($I_{c1}\approx I_{e1}$), and $V_o = \hat V\sin\theta$ ($\theta = \omega t$, all amplitudes well below the saturation limit $V_{CC}-V_{CE(\text{sat})} = 14.8$ V): $I_{c1} = (\hat V/R_L)\sin\theta$ for $0 < \theta < \pi$ and $0$ in the second half cycle ($\pi < \theta < 2\pi$); $V_{ce1} = V_{CC} - V_o = 15 - \hat V\sin\theta$ over the whole cycle (rising above 15 V while $Q_2$ conducts); $P_{c1} = (\hat V/R_L)\sin\theta\,(15 - \hat V\sin\theta)$ for $0 < \theta < \pi$ and $0$ for $\pi < \theta < 2\pi$.
- $\hat V = 11.5$ V: $I_{c1}$ is a half-sine of peak 5.75 mA; $V_{ce1}$ swings between 3.5 V (at $\theta = 90^\circ$) and 26.5 V (at $\theta = 270^\circ$). Since $\hat V > V_{CC}/2 = 7.5$ V, $P_{c1}$ has two humps per conducting half cycle: maxima of $V_{CC}^2/(4R_L) = 28.125\ \mathrm{mW} \approx 28.1$ mW at $\sin\theta = 7.5/11.5$ ($\theta \approx 40.7^\circ$ and $139.3^\circ$) with a dip to $5.75\ \mathrm{mA} \times 3.5\ \mathrm{V} = 20.125\ \mathrm{mW} \approx 20.1$ mW at $\theta = 90^\circ$. Average $\bar P_{c1} \approx 10.9$ mW.
- $\hat V = 6$ V: $I_{c1}$ peak 3 mA; $V_{ce1}$ between 9 V and 21 V; $P_{c1}$ is a single hump peaking at $\theta = 90^\circ$ with $3\ \mathrm{mA} \times 9\ \mathrm{V} = 27$ mW. Average $\bar P_{c1} \approx 9.8$ mW.
- $\hat V = 3$ V: $I_{c1}$ peak 1.5 mA; $V_{ce1}$ between 12 V and 18 V; $P_{c1}$ is a single hump peaking at $\theta = 90^\circ$ with $1.5\ \mathrm{mA} \times 12\ \mathrm{V} = 18$ mW. Average $\bar P_{c1} \approx 6.0$ mW.
- (Average dissipation over a full cycle: $\bar P_{c1} = \hat V V_{CC}/(\pi R_L) - \hat V^2/(4R_L)$.)

![Collector current of Q1: half sines of peak 5.75, 3 and 1.5 mA during 0 to 180 degrees, zero from 180 to 360 degrees](/q/G130/solution-current.svg)

![Collector-emitter voltage of Q1: sinusoids about 15 V in antiphase with the output, with minima 3.5, 9, 12 V at 90 degrees and maxima 26.5, 21, 18 V at 270 degrees](/q/G130/solution-vce.svg)

![Instantaneous dissipation of Q1: double hump of 28.1 mW with a 20.1 mW dip for 11.5 V, single humps of 27 and 18 mW for 6 and 3 V, zero in the second half cycle](/q/G130/solution-power.svg)

## Grading notes

+2: correct waveform shapes (half-sine current, sinusoidal $V_{ce1}$ about 15 V in antiphase with the output, power zero during the off half cycle) and the key values for all three amplitudes: current peaks 5.75 / 3 / 1.5 mA, $V_{ce1}$ ranges (3.5–26.5 V / 9–21 V / 12–18 V), and power peaks 28.1 mW (double hump at $\theta \approx 40.7^\circ$ and $139.3^\circ$ with 20.1 mW dip at $\theta = 90^\circ$) / 27 mW / 18 mW, within ±3%. Averages are optional. +1: all right except missing the double-hump shape at 11.5 V (treating it as a single hump peaking at $\theta = 90^\circ$ with the correctly evaluated $P_{c1}(90^\circ) = 20.1$ mW), or a minor slip in one amplitude's values. 0: waveform shapes largely right, key numerical values mostly missing or wrong without asserting a −2 conceptual error. −2 (asserted as fact): $V_{ce1}$ shown constant or $I_{c1}$ flowing during both half cycles, power dissipation nonzero while $Q_1$ is off, or using a wrong dissipation formula (e.g., $I_{c1}V_o$ or $I_{c1}V_{CC}$ instead of $I_{c1}(V_{CC}-V_o)$, giving wrong values such as 66.1 mW or 86.3 mW for $\hat V = 11.5$ V).
