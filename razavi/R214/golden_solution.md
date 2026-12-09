# Golden Solution - R214

## Reference answer

The saturation-limited swing is 1.78 V peak-to-peak per output, or 3.57 V peak-to-peak differential with the output common mode centered. Use $k_p=\mu_p C_{ox}(W/L)$ and the small-input-swing approximation.

$$
V_H=V_{DD}-\sqrt{2(I_{SS}/2)/k_p}\approx2.490\ \mathrm V,\qquad
V_L=V_{in,CM}-V_{TH1}(V_P)\approx0.707\ \mathrm V .
$$

The body-effect relation and $V_P=V_{in,CM}-V_{TH1}-\sqrt{2(I_{SS}/2)/k_n}$ give $V_P\approx0.434$ V and $V_{TH1}\approx0.793$ V. The midpoint is about 1.598 V. Without body effect the swings are 1.69 V and 3.38 V peak-to-peak.

## Grading notes

- +2: Limits about 0.71 V and 2.49 V including body effect (also accept about 2.51 V upper limit and 1.81/3.61 V swings if $(1+\lambda_p V_{SD3})$ from Table 2.1 is explicitly included in the $M_3$ overdrive). Accept either clearly identified 1.78 V single-ended or 3.57 V differential peak-to-peak.
- +1: Neglects body effect with otherwise correct reasoning (0.8 V lower limit and 1.69/3.38 V swings), or makes one slip.
- 0: Correct limits in symbols with no numerical results.
- -2 (asserted as fact): Uses $V_{DD}$ or $V_{DD}-|V_{THP}|$ as the upper limit, uses $V_{in,CM}-V_{GS1}$ or the tail headroom as the lower limit, or uses NMOS mobility for the PMOS overdrive.
