# Golden Solution - R153

## Reference answer

Using the quiescent threshold for the small-input-swing estimate, each output ranges from $V_{out,min}\approx0.444$ V to $V_{DD}=3$ V. The resulting swings are 2.56 V peak-to-peak single-ended and 5.11 V peak-to-peak differential.

- Saturation requires $V_{out}\ge V_{in}-V_{TH}$. From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$. Neglecting $\lambda$ in the DC bias at $I_{SS}/2$, the saturation square law gives $V_{ov}=\sqrt{2(I_{SS}/2)/[\mu_n C_{ox}(W/L)]}\approx0.193$ V. Under standard grounded NMOS bulks, the body-effect equation and $V_P=V_{in,CM}-V_{ov}-V_{TH}$ give $V_P\approx0.251$ V and $V_{TH}\approx0.756$ V, so $V_{out,min}\approx V_{in,CM}-V_{TH}$ under the small-input-swing approximation of Fig. 4.11.
- With resistive loads the upper limit is $V_{DD}$ as branch current tends to zero. The differential peak-to-peak swing is $2(V_{DD}-V_{out,min})$ with the outputs swinging in opposite directions about $(V_{DD}+V_{out,min})/2\approx1.72$ V.
- Neglecting body effect gives a 0.5 V lower limit and swings of 2.5 V single-ended and 5.0 V differential, both peak-to-peak.

## Grading notes

- +2: Lower limit $V_{in,CM}-V_{TH}$ with body effect (about 0.44 V, ±0.02 V) and upper limit $V_{DD}$, giving about 2.55 V peak-to-peak single-ended or about 5.1 V peak-to-peak differential, with either convention clearly stated.
- +1: Body effect neglected (0.5 V, 2.5 V and 5.0 V) with otherwise correct reasoning, or correct limits with an arithmetic slip.
- 0: Correct limit expressions without numbers.
- -2 (asserted as fact): Taking the lower limit as $V_{in,CM}-V_{GS}$ or as the overdrive alone (e.g., 0.19 V), assigning a resistive-load upper limit below $V_{DD}$ (e.g., $V_{DD}-V_{TH}$), or calculating swing from tail headroom.
